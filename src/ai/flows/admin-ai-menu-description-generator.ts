'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating compelling and keyword-rich menu descriptions
 * for new menu items based on key ingredients and a desired tone.
 *
 * - adminAIMenuDescriptionGenerator - A function that handles the menu description generation process.
 * - AdminAIMenuDescriptionGeneratorInput - The input type for the adminAIMenuDescriptionGenerator function.
 * - AdminAIMenuDescriptionGeneratorOutput - The return type for the adminAIMenuDescriptionGenerator function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AdminAIMenuDescriptionGeneratorInputSchema = z.object({
  ingredients: z
    .array(z.string())
    .describe('A list of key ingredients for the menu item.'),
  tone: z
    .string()
    .describe("The desired tone for the description (e.g., 'spicy', 'comforting', 'exotic')."),
});
export type AdminAIMenuDescriptionGeneratorInput = z.infer<
  typeof AdminAIMenuDescriptionGeneratorInputSchema
>;

const AdminAIMenuDescriptionGeneratorOutputSchema = z.object({
  description: z
    .string()
    .describe('A compelling and keyword-rich menu description.'),
});
export type AdminAIMenuDescriptionGeneratorOutput = z.infer<
  typeof AdminAIMenuDescriptionGeneratorOutputSchema
>;

export async function adminAIMenuDescriptionGenerator(
  input: AdminAIMenuDescriptionGeneratorInput
): Promise<AdminAIMenuDescriptionGeneratorOutput> {
  return adminAIMenuDescriptionGeneratorFlow(input);
}

const adminAIMenuDescriptionGeneratorPrompt = ai.definePrompt({
  name: 'adminAIMenuDescriptionGeneratorPrompt',
  input: { schema: AdminAIMenuDescriptionGeneratorInputSchema },
  output: { schema: AdminAIMenuDescriptionGeneratorOutputSchema },
  prompt: `You are an expert copywriter for a restaurant, tasked with creating compelling, keyword-rich, and appetizing menu descriptions.

Generate a menu description for a new item using the following information:
Ingredients: {{{ingredients}}}
Desired Tone: {{{tone}}}

Make sure the description is enticing, highlights the key ingredients, and matches the requested tone. Keep it concise, around 2-3 sentences.`,
});

const adminAIMenuDescriptionGeneratorFlow = ai.defineFlow(
  {
    name: 'adminAIMenuDescriptionGeneratorFlow',
    inputSchema: AdminAIMenuDescriptionGeneratorInputSchema,
    outputSchema: AdminAIMenuDescriptionGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await adminAIMenuDescriptionGeneratorPrompt(input);
    return output!;
  }
);
