'use server';

/**
 * @fileOverview This file defines the Genkit flow for artisan onboarding.
 *
 * - artisanOnboarding - A function that orchestrates the artisan onboarding process.
 * - ArtisanOnboardingInput - The input type for the artisanOnboarding function, capturing artisan story and product details.
 * - ArtisanOnboardingOutput - The return type for the artisanOnboarding function, providing a summary of the artisan's story and generated product descriptions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ArtisanOnboardingInputSchema = z.object({
  artisanStory: z.string().describe('The artisan\'s life story and background.'),
  productDetails: z.string().describe('Detailed information about the artisan\'s products, including materials, techniques, and inspiration.'),
});
export type ArtisanOnboardingInput = z.infer<typeof ArtisanOnboardingInputSchema>;

const ArtisanOnboardingOutputSchema = z.object({
  storySummary: z.string().describe('A concise summary of the artisan\'s life story.'),
  generatedProductDescriptions: z.string().describe('AI-generated product descriptions based on the provided product details.'),
});
export type ArtisanOnboardingOutput = z.infer<typeof ArtisanOnboardingOutputSchema>;

export async function artisanOnboarding(input: ArtisanOnboardingInput): Promise<ArtisanOnboardingOutput> {
  return artisanOnboardingFlow(input);
}

const summarizeStoryPrompt = ai.definePrompt({
  name: 'summarizeStoryPrompt',
  input: {schema: ArtisanOnboardingInputSchema},
  output: {schema: z.object({storySummary: z.string()})},
  prompt: `Summarize the following artisan story in a concise and engaging manner:\n\n{{{artisanStory}}}`,
});

const generateProductDescriptionsPrompt = ai.definePrompt({
  name: 'generateProductDescriptionsPrompt',
  input: {schema: ArtisanOnboardingInputSchema},
  output: {schema: z.object({generatedProductDescriptions: z.string()})},
  prompt: `Generate compelling and creative product descriptions based on these details:\n\n{{{productDetails}}}`, 
});


const artisanOnboardingFlow = ai.defineFlow(
  {
    name: 'artisanOnboardingFlow',
    inputSchema: ArtisanOnboardingInputSchema,
    outputSchema: ArtisanOnboardingOutputSchema,
  },
  async input => {
    const [storySummaryResult, productDescriptionsResult] = await Promise.all([
      summarizeStoryPrompt(input),
      generateProductDescriptionsPrompt(input),
    ]);

    return {
      storySummary: storySummaryResult.output!.storySummary,
      generatedProductDescriptions: productDescriptionsResult.output!.generatedProductDescriptions,
    };
  }
);
