'use server';

/**
 * @fileOverview AI-powered category suggestions for transactions.
 *
 * This file defines a Genkit flow that suggests transaction categories based on the transaction description.
 *
 * @exports {
 *   suggestCategory: (input: SuggestCategoryInput) => Promise<SuggestCategoryOutput>;
 *   SuggestCategoryInput: z.infer<typeof SuggestCategoryInputSchema>;
 *   SuggestCategoryOutput: z.infer<typeof SuggestCategoryOutputSchema>;
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCategoryInputSchema = z.object({
  transactionDescription: z
    .string()
    .describe('The description of the transaction.'),
});
export type SuggestCategoryInput = z.infer<typeof SuggestCategoryInputSchema>;

const SuggestCategoryOutputSchema = z.object({
  suggestedCategory: z
    .string()
    .describe('The AI-suggested category for the transaction.'),
});
export type SuggestCategoryOutput = z.infer<typeof SuggestCategoryOutputSchema>;

export async function suggestCategory(input: SuggestCategoryInput): Promise<SuggestCategoryOutput> {
  return suggestCategoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCategoryPrompt',
  input: {schema: SuggestCategoryInputSchema},
  output: {schema: SuggestCategoryOutputSchema},
  prompt: `Based on the following transaction description, suggest a relevant category.

Transaction Description: {{{transactionDescription}}}

Category:`,
});

const suggestCategoryFlow = ai.defineFlow(
  {
    name: 'suggestCategoryFlow',
    inputSchema: SuggestCategoryInputSchema,
    outputSchema: SuggestCategoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
