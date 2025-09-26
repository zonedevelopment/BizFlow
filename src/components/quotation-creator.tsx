'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import type { Quotation } from '@/lib/types';
import { QuotationSchema } from '@/lib/types';
import { dummyCustomers } from '@/lib/placeholder-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { DatePicker } from '@/components/ui/date-picker';
import { formatCurrency } from '@/lib/utils';
import { Loader2, PlusCircle, Sparkles, Trash2, Download } from 'lucide-react';
import React from 'react';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { generateLineItem } from '@/lib/actions';
import type { GenerateQuotationLineItemOutput } from '@/ai/flows/generate-quotation-line-item';

export default function QuotationCreator() {
  const { toast } = useToast();
  const [isAiModalOpen, setIsAiModalOpen] = React.useState(false);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [aiPrompt, setAiPrompt] = React.useState('');
  const [generatedItem, setGeneratedItem] = React.useState<GenerateQuotationLineItemOutput | null>(null);

  const form = useForm<Quotation>({
    resolver: zodResolver(QuotationSchema),
    defaultValues: {
      customerId: '',
      date: new Date(),
      dueDate: new Date(new Date().setDate(new Date().getDate() + 30)),
      lineItems: [],
      taxRate: 7,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'lineItems',
  });

  const watchedLineItems = form.watch('lineItems');
  const watchedTaxRate = form.watch('taxRate');

  const { subtotal, taxAmount, total } = React.useMemo(() => {
    const subtotal = watchedLineItems.reduce(
      (acc, item) => acc + (item.quantity || 0) * (item.unitPrice || 0),
      0
    );
    const taxAmount = subtotal * (watchedTaxRate / 100);
    const total = subtotal + taxAmount;
    return { subtotal, taxAmount, total };
  }, [watchedLineItems, watchedTaxRate]);

  function onSubmit(data: Quotation) {
    console.log(data);
    toast({
      title: "Quotation Submitted",
      description: "The quotation has been successfully created (in console).",
    });
    form.reset();
  }

  const handleGenerateItem = async () => {
    if (!aiPrompt) return;
    setIsGenerating(true);
    setGeneratedItem(null);
    const result = await generateLineItem({ prompt: aiPrompt });
    if (result.success) {
      setGeneratedItem(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: result.error,
      });
    }
    setIsGenerating(false);
  };
  
  const addGeneratedItemToQuote = () => {
    if (!generatedItem) return;
    append({
        name: generatedItem.name,
        description: generatedItem.description,
        quantity: 1,
        unitPrice: generatedItem.unitPrice
    });
    closeAiModal();
  }

  const closeAiModal = () => {
    setIsAiModalOpen(false);
    setAiPrompt('');
    setGeneratedItem(null);
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="flex items-center justify-end gap-2">
            <Button variant="outline" type="button">
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
            <Button type="submit">Save Quotation</Button>
          </div>
          
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
            <div className="space-y-6 lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Customer & Dates</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="customerId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Customer</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a customer" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {dummyCustomers.map((customer) => (
                              <SelectItem key={customer.id} value={customer.id}>
                                <div className="flex items-center">
                                  {customer.name}
                                  <span className="ml-2 text-xs text-muted-foreground">({customer.type})</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className='grid grid-cols-2 gap-4'>
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Quotation Date</FormLabel>
                          <DatePicker date={field.value} setDate={field.onChange} />
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="dueDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Due Date</FormLabel>
                          <DatePicker 
                            date={field.value} 
                            setDate={field.onChange} 
                            disabled={(date) => date < form.getValues("date")}
                          />
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Line Items</CardTitle>
                  <CardDescription>Add products and services to the quotation.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[200px]">Item</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead className="w-[100px] text-right">Qty</TableHead>
                          <TableHead className="w-[120px] text-right">Unit Price</TableHead>
                          <TableHead className="w-[120px] text-right">Total</TableHead>
                          <TableHead className="w-[50px]"></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {fields.map((field, index) => (
                          <TableRow key={field.id}>
                            <TableCell>
                              <FormField control={form.control} name={`lineItems.${index}.name`} render={({ field }) => <Input {...field} placeholder="Item Name" />} />
                            </TableCell>
                            <TableCell>
                              <FormField control={form.control} name={`lineItems.${index}.description`} render={({ field }) => <Input {...field} placeholder="Description" />} />
                            </TableCell>
                            <TableCell>
                              <FormField control={form.control} name={`lineItems.${index}.quantity`} render={({ field }) => <Input type="number" {...field} className="text-right" placeholder="1" />} />
                            </TableCell>
                            <TableCell>
                              <FormField control={form.control} name={`lineItems.${index}.unitPrice`} render={({ field }) => <Input type="number" {...field} className="text-right" placeholder="0.00" />} />
                            </TableCell>
                            <TableCell className="text-right font-medium">
                              {formatCurrency((watchedLineItems[index]?.quantity || 0) * (watchedLineItems[index]?.unitPrice || 0))}
                            </TableCell>
                            <TableCell>
                              <Button variant="ghost" size="icon" onClick={() => remove(index)}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
                <CardFooter className="justify-start gap-2 border-t pt-6">
                    <Button type="button" variant="outline" onClick={() => append({ name: '', description: '', quantity: 1, unitPrice: 0 })}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Item
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setIsAiModalOpen(true)}>
                        <Sparkles className="mr-2 h-4 w-4 text-accent" />
                        Add with AI
                    </Button>
                </CardFooter>
              </Card>
            </div>

            <div className="space-y-6 lg:col-span-1">
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-medium">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Tax</span>
                    <div className="flex w-24 items-center">
                      <FormField
                        control={form.control}
                        name="taxRate"
                        render={({ field }) => (
                          <Input type="number" {...field} className="mr-2 h-8 w-16 text-right" />
                        )}
                      /> %
                    </div>
                  </div>
                   <div className="flex justify-between">
                    <span></span>
                    <span className="font-medium">{formatCurrency(taxAmount)}</span>
                  </div>
                  <div className="border-t pt-4 text-lg font-bold flex justify-between">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </Form>

      <Dialog open={isAiModalOpen} onOpenChange={closeAiModal}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Generate Line Item with AI</DialogTitle>
            <DialogDescription>Describe the product or service you want to add, and let AI do the rest.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {!generatedItem ? (
                <>
                <Textarea 
                    placeholder="e.g., 'A modern logo design for a coffee shop brand'" 
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    rows={3}
                />
                <Button onClick={handleGenerateItem} disabled={isGenerating || !aiPrompt} className="w-full">
                    {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Generate
                </Button>
                </>
            ) : (
                <Card>
                    <CardHeader>
                        <CardTitle>{generatedItem.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <p className="text-sm text-muted-foreground">{generatedItem.description}</p>
                        <p className="text-lg font-bold text-primary">{formatCurrency(generatedItem.unitPrice)}</p>
                    </CardContent>
                </Card>
            )}
          </div>
          {generatedItem && (
            <DialogFooter>
                <Button variant="outline" onClick={() => setGeneratedItem(null)}>Try Again</Button>
                <Button onClick={addGeneratedItemToQuote}>Add to Quotation</Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
