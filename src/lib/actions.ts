'use server';

import { generateQuotationLineItem, GenerateQuotationLineItemOutput } from '@/ai/flows/generate-quotation-line-item';
import { z } from 'zod';

const GenerateLineItemInput = z.object({
  prompt: z.string(),
});

type GenerateLineItemResult = 
  | { success: true; data: GenerateQuotationLineItemOutput }
  | { success: false; error: string };

export async function generateLineItem(input: z.infer<typeof GenerateLineItemInput>): Promise<GenerateLineItemResult> {
  try {
    const validatedInput = GenerateLineItemInput.parse(input);
    if (!validatedInput.prompt) {
      return { success: false, error: 'Prompt cannot be empty.' };
    }
    const result = await generateQuotationLineItem({ prompt: validatedInput.prompt });
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating line item:', error);
    if (error instanceof z.ZodError) {
      return { success: false, error: 'Invalid input.' };
    }
    return { success: false, error: 'An unexpected error occurred while generating the line item.' };
  }
}
