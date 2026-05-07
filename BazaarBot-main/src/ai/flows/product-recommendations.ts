'use server';

/**
 * @fileOverview Recommends relevant artisan products to customers using AI embeddings.
 *
 * - getProductRecommendations - A function that takes a product description and returns a list of recommended products.
 * - ProductRecommendationsInput - The input type for the getProductRecommendations function.
 * - ProductRecommendationsOutput - The return type for the getProductRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const ProductRecommendationsInputSchema = z.object({
  productDescription: z.string().describe('The description of the product for which to find recommendations.'),
  numberOfRecommendations: z.number().default(3).describe('The number of product recommendations to return.'),
});
export type ProductRecommendationsInput = z.infer<typeof ProductRecommendationsInputSchema>;

const ProductRecommendationsOutputSchema = z.array(
  z.object({
    productId: z.string().describe('The ID of the recommended product.'),
    productName: z.string().describe('The name of the recommended product.'),
    productDescription: z.string().describe('The description of the recommended product.'),
    imageUrl: z.string().describe('The URL of the product image.'),
  })
);
export type ProductRecommendationsOutput = z.infer<typeof ProductRecommendationsOutputSchema>;

export async function getProductRecommendations(input: ProductRecommendationsInput): Promise<ProductRecommendationsOutput> {
  return productRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'productRecommendationsPrompt',
  input: {schema: ProductRecommendationsInputSchema},
  output: {schema: ProductRecommendationsOutputSchema},
  prompt: `You are an AI assistant that recommends artisan products based on a given product description.

  Given the following product description:
  {{productDescription}}

  Recommend {{numberOfRecommendations}} similar products. For each product, include the productId, productName, productDescription, and imageUrl.
  Return the recommendations as a JSON array of products.
  `,
});

const productRecommendationsFlow = ai.defineFlow(
  {
    name: 'productRecommendationsFlow',
    inputSchema: ProductRecommendationsInputSchema,
    outputSchema: ProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
