import { z } from "zod";

export const LineItemSchema = z.object({
  id: z.string().default(() => crypto.randomUUID()),
  name: z.string().min(1, "Item name is required."),
  description: z.string().optional().default(''),
  quantity: z.coerce.number().min(0.01, "Quantity must be at least 0.01."),
  unitPrice: z.coerce.number().min(0, "Unit price cannot be negative."),
});

export const QuotationSchema = z.object({
  customerId: z.string().min(1, "Customer is required."),
  quotationId: z.string().optional(),
  date: z.date(),
  dueDate: z.date(),
  lineItems: z.array(LineItemSchema).min(1, "At least one line item is required."),
  taxRate: z.coerce.number().min(0).max(100).default(7),
});

export type LineItem = z.infer<typeof LineItemSchema>;
export type Quotation = z.infer<typeof QuotationSchema>;

export type Customer = {
  id: string;
  name: string;
  email: string;
  type: 'Company' | 'Individual';
};
