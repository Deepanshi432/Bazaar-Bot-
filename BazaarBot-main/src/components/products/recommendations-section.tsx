'use client';

import { useState, useEffect } from 'react';
import { handleRecommendations } from '@/app/actions';
import ProductCard from './product-card';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '../ui/skeleton';
import { products as mockProducts } from '@/lib/mock-data';

interface RecommendationsSectionProps {
  productId: string;
  productDescription: string;
}

type Product = {
    id: string;
    slug: string;
    name: string;
    description: string;
    price: number;
    artisan: string;
    imageUrl: string;
    'data-ai-hint'?: string;
};

// Mocking the AI output with existing products for demonstration
const getMockRecommendations = (currentProductId: string): Product[] => {
    return mockProducts.filter(p => p.id !== currentProductId).slice(0, 3);
}

export default function RecommendationsSection({ productId, productDescription }: RecommendationsSectionProps) {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchRecommendations() {
      setIsLoading(true);
      // In a real scenario, you'd use the AI. For this demo, we'll use a mock.
      // const response = await handleRecommendations({ productDescription, numberOfRecommendations: 3 });
      
      // MOCK_IMPLEMENTATION
      await new Promise(resolve => setTimeout(resolve, 1000)); // simulate network delay
      const mockRecs = getMockRecommendations(productId);
      const response = { success: true, data: mockRecs };
      // END_MOCK_IMPLEMENTATION
      
      if (response.success && response.data) {
        // Filter out the current product from recommendations if it appears
        setRecommendations(response.data.filter(p => p.id !== productId));
      } else {
        toast({
          variant: 'destructive',
          title: 'Could not fetch recommendations.',
        });
      }
      setIsLoading(false);
    }
    fetchRecommendations();
  }, [productId, productDescription, toast]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-headline font-bold text-center">You May Also Like</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading &&
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        {!isLoading &&
          recommendations.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div>
    </div>
  );
}
