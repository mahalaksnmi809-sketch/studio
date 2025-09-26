
'use server';

import { suggestCategory } from '@/ai/flows/smart-category-suggestions';
import { z } from 'zod';
import { CATEGORIES } from '@/lib/constants';

const SuggestionInputSchema = z.string().min(3, { message: 'Description must be at least 3 characters.' });

export async function getCategorySuggestion(
  description: string
): Promise<{ data?: string; error?: string }> {
  const validation = SuggestionInputSchema.safeParse(description);
  if (!validation.success) {
    return { error: validation.error.errors[0].message };
  }

  try {
    const { suggestedCategory } = await suggestCategory({ transactionDescription: description });

    const normalizedSuggestion = CATEGORIES.find(category =>
        suggestedCategory.toLowerCase().includes(category.toLowerCase().split(/[\s&]+/)[0])
      );

    return { data: normalizedSuggestion || 'General' };
  } catch (error) {
    console.error('Error getting category suggestion:', error);
    return { error: 'Failed to get suggestion from AI. Please try again.' };
  }
}
