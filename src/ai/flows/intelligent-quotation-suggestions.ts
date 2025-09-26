'use server';

/**
 * @fileOverview Provides intelligent quotation suggestions based on customer profile and past purchase history.
 *
 * - suggestProductsAndServices - A function that suggests products and services for a given customer.
 * - SuggestProductsAndServicesInput - The input type for the suggestProductsAndServices function.
 * - SuggestProductsAndServicesOutput - The return type for the suggestProductsAndServices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProductsAndServicesInputSchema = z.object({
  customerId: z.string().describe('The ID of the customer for whom to generate suggestions.'),
  customerProfile: z.string().describe('The profile of the customer including past purchase history if available.'),
});
export type SuggestProductsAndServicesInput = z.infer<typeof SuggestProductsAndServicesInputSchema>;

const SuggestProductsAndServicesOutputSchema = z.object({
  suggestedItems: z.array(
    z.object({
      name: z.string().describe('The name of the suggested product or service.'),
      description: z.string().describe('A brief description of the suggested item.'),
      unitPrice: z.number().describe('The unit price of the suggested item.'),
      unitType: z.string().describe('The unit type (e.g., pcs, hours) of the suggested item.'),
    })
  ).describe('A list of suggested products and services for the quotation.'),
});
export type SuggestProductsAndServicesOutput = z.infer<typeof SuggestProductsAndServicesOutputSchema>;

export async function suggestProductsAndServices(input: SuggestProductsAndServicesInput): Promise<SuggestProductsAndServicesOutput> {
  return suggestProductsAndServicesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProductsAndServicesPrompt',
  input: {schema: SuggestProductsAndServicesInputSchema},
  output: {schema: SuggestProductsAndServicesOutputSchema},
  prompt: `You are an AI assistant that suggests products and services for quotations based on customer profiles and past purchase history.

  Analyze the customer profile and past purchase history to identify relevant products and services that the customer might be interested in adding to their quotation.

  Customer Profile and History: {{{customerProfile}}}

  Provide a list of suggested items with their names, descriptions, unit prices, and unit types.
  Do not suggest anything that is unrelated to their history.
  If the customer has no profile then do not suggest anything.

  Format your response as a JSON object matching the schema.
  `,
});

const suggestProductsAndServicesFlow = ai.defineFlow(
  {
    name: 'suggestProductsAndServicesFlow',
    inputSchema: SuggestProductsAndServicesInputSchema,
    outputSchema: SuggestProductsAndServicesOutputSchema,
  },
  async input => {
    if (!input.customerProfile) {
      return {
        suggestedItems: []
      };
    }
    const {output} = await prompt(input);
    return output!;
  }
);
