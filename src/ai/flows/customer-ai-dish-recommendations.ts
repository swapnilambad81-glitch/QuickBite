'use server';
/**
 * @fileOverview An AI Flavor Palate Assistant that recommends dishes based on customer's past orders and preferences.
 *
 * - customerAIDishRecommendations - A function that handles the dish recommendation process.
 * - CustomerAIDishRecommendationsInput - The input type for the customerAIDishRecommendations function.
 * - CustomerAIDishRecommendationsOutput - The return type for the customerAIDishRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DishOrderSchema = z.object({
  dishName: z.string().describe('The name of the dish ordered.'),
  quantity: z.number().int().positive().describe('The quantity of the dish ordered.'),
  price: z.number().positive().describe('The price of the dish.'),
});

const PastOrderSchema = z.object({
  orderId: z.string().describe('The unique identifier of the order.'),
  orderDate: z.string().datetime().describe('The date and time the order was placed.'),
  dishes: z.array(DishOrderSchema).describe('A list of dishes in this order.'),
});

const CustomerAIDishRecommendationsInputSchema = z.object({
  userId: z.string().describe('The unique identifier of the customer.'),
  pastOrders: z.array(PastOrderSchema).describe('A list of the customer\'s past orders.'),
  preferences: z
    .string()
    .optional()
    .describe('Additional food preferences provided by the customer (e.g., "spicy, vegetarian, Italian cuisine").'),
});
export type CustomerAIDishRecommendationsInput = z.infer<
  typeof CustomerAIDishRecommendationsInputSchema
>;

const RecommendedDishSchema = z.object({
  dishName: z.string().describe('The name of the recommended dish.'),
  reason: z
    .string()
    .describe('The reason for this recommendation, based on past orders and preferences.'),
});

const CustomerAIDishRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(RecommendedDishSchema)
    .describe('A list of personalized dish recommendations.'),
});
export type CustomerAIDishRecommendationsOutput = z.infer<
  typeof CustomerAIDishRecommendationsOutputSchema
>;

export async function customerAIDishRecommendations(
  input: CustomerAIDishRecommendationsInput
): Promise<CustomerAIDishRecommendationsOutput> {
  return customerAIDishRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customerAIDishRecommendationsPrompt',
  input: {schema: CustomerAIDishRecommendationsInputSchema},
  output: {schema: CustomerAIDishRecommendationsOutputSchema},
  prompt: `You are QuickBite's AI Flavor Palate Assistant, an expert culinary recommender. Your goal is to suggest new and exciting dishes or meal combinations tailored to the customer's taste.\n\nAnalyze the provided past order history and stated preferences to generate personalized dish recommendations. For each recommendation, provide a brief reason why it's a good fit.\n\nPast Orders:\n{{#if pastOrders}}\n  {{#each pastOrders}}\n    Order ID: {{this.orderId}}\n    Order Date: {{this.orderDate}}\n    Dishes:\n      {{#each this.dishes}}\n        - {{this.dishName}} (Quantity: {{this.quantity}}, Price: {{this.price}})\n      {{/each}}\n  {{/each}}\n{{else}}\n  No past orders available.\n{{/if}}\n\nCustomer Preferences:\n{{#if preferences}}\n  {{{preferences}}}\n{{else}}\n  No specific preferences provided.\n{{/if}}\n\nBased on this information, recommend up to 3 new dishes or meal combinations that the customer might enjoy. For each, provide the dish name and a clear reason for your recommendation.`,
});

const customerAIDishRecommendationsFlow = ai.defineFlow(
  {
    name: 'customerAIDishRecommendationsFlow',
    inputSchema: CustomerAIDishRecommendationsInputSchema,
    outputSchema: CustomerAIDishRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
