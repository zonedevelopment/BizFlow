import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Receipt } from "lucide-react";

export default function InvoicesPage() {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Invoices</CardTitle>
        <CardDescription>Generate and manage invoices, track payments.</CardDescription>
      </CardHeader>
      <CardContent>
         <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 mb-4">
              <Receipt className="h-8 w-8 text-accent" />
          </div>
          <h3 className="text-xl font-semibold text-foreground">Feature Coming Soon</h3>
          <p className="mt-2 text-muted-foreground">
            Invoice generation from quotations or manually will be available here.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
