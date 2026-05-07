'use server';

/**
 * @fileOverview An AI agent for generating marketing content for artisans.
 *
 * - generateMarketingContent - A function that generates tailored marketing content.
 * - GenerateMarketingContentInput - The input type for the generateMarketingContent function.
 * - GenerateMarketingContentOutput - The return type for the generateMarketingContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMarketingContentInputSchema = z.object({
  productName: z.string().describe('The name of the artisan product.'),
  productDescription: z.string().describe('A detailed description of the product.'),
  artisanStory: z.string().describe('The story of the artisan who created the product.'),
  targetAudience: z.string().describe('The target audience for the product.'),
  marketingContentType: z
    .string()
    .describe(
      'The type of marketing content to generate, e.g., social media post, product description, promotional content.'
    ),
});
export type GenerateMarketingContentInput = z.infer<typeof GenerateMarketingContentInputSchema>;

const GenerateMarketingContentOutputSchema = z.object({
  marketingContent: z.string().describe('The generated marketing content.'),
  trendingDesignSuggestions: z
    .string()
    .describe('Suggestions for trending designs related to the product.'),
  pricingStrategySuggestions: z
    .string()
    .describe('Suggestions for pricing strategies for the product.'),
});
export type GenerateMarketingContentOutput = z.infer<typeof GenerateMarketingContentOutputSchema>;

export async function generateMarketingContent(
  input: GenerateMarketingContentInput
): Promise<GenerateMarketingContentOutput> {
  return generateMarketingContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMarketingContentPrompt',
  input: {schema: GenerateMarketingContentInputSchema},
  output: {schema: GenerateMarketingContentOutputSchema},
  prompt: `You are an expert marketing assistant for artisan products.

  Based on the product, artisan story, target audience, and requested content type, generate compelling marketing content.
  Also, provide trending design suggestions and pricing strategies to help the artisan effectively promote their products.

  Product Name: {{{productName}}}
  Product Description: {{{productDescription}}}
  Artisan Story: {{{artisanStory}}}
  Target Audience: {{{targetAudience}}}
  Content Type: {{{marketingContentType}}}

  Output the marketing content, trending design suggestions, and pricing strategy suggestions in a clear and concise manner.
  `,
});

const generateMarketingContentFlow = ai.defineFlow(
  {
    name: 'generateMarketingContentFlow',
    inputSchema: GenerateMarketingContentInputSchema,
    outputSchema: GenerateMarketingContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
