'use server';

import {
  artisanOnboarding,
  type ArtisanOnboardingInput,
} from '@/ai/flows/artisan-onboarding';
import {
  generateMarketingContent,
  type GenerateMarketingContentInput,
} from '@/ai/flows/generate-marketing-content';
import {
  getProductRecommendations,
  type ProductRecommendationsInput,
} from '@/ai/flows/product-recommendations';
import {
  translateContent,
  type TranslateContentInput,
} from '@/ai/flows/translate-artisan-content';

export async function handleOnboarding(input: ArtisanOnboardingInput) {
  try {
    const result = await artisanOnboarding(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to process onboarding data.' };
  }
}

export async function handleContentGeneration(
  input: GenerateMarketingContentInput
) {
  try {
    const result = await generateMarketingContent(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate content.' };
  }
}

export async function handleRecommendations(
  input: ProductRecommendationsInput
) {
  try {
    const result = await getProductRecommendations(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get recommendations.' };
  }
}

export async function handleTranslation(input: TranslateContentInput) {
  try {
    const result = await translateContent(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to translate content.' };
  }
}
