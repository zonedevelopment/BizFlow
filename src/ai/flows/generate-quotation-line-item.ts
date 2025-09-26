'use server';
/**
 * @fileOverview Generates a detailed line item for a quotation based on a user prompt.
 *
 * - generateQuotationLineItem - A function that generates a quotation line item.
 * - GenerateQuotationLineItemInput - The input type for the generateQuotationLineItem function.
 * - GenerateQuotationLineItemOutput - The return type for the generateQuotationLineItem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuotationLineItemInputSchema = z.object({
  prompt: z.string().describe('A description of the desired product or service for the quotation line item.'),
});
export type GenerateQuotationLineItemInput = z.infer<typeof GenerateQuotationLineItemInputSchema>;

const GenerateQuotationLineItemOutputSchema = z.object({
  name: z.string().describe('The suggested name for the quotation line item.'),
  description: z.string().describe('A detailed description of the product or service.'),
  unitPrice: z.number().describe('The suggested unit price for the product or service.'),
});
export type GenerateQuotationLineItemOutput = z.infer<typeof GenerateQuotationLineItemOutputSchema>;

export async function generateQuotationLineItem(input: GenerateQuotationLineItemInput): Promise<GenerateQuotationLineItemOutput> {
  return generateQuotationLineItemFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuotationLineItemPrompt',
  input: {schema: GenerateQuotationLineItemInputSchema},
  output: {schema: GenerateQuotationLineItemOutputSchema},
  prompt: `You are an expert in generating quotation line items. Based on the user's prompt, create a detailed line item with a suggested name, description, and unit price.

Prompt: {{{prompt}}}

Consider all details and provide a professional and accurate suggestion for the line item, especially the price, be reasonable. Return the results in JSON format.`,
});

const generateQuotationLineItemFlow = ai.defineFlow(
  {
    name: 'generateQuotationLineItemFlow',
    inputSchema: GenerateQuotationLineItemInputSchema,
    outputSchema: GenerateQuotationLineItemOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
