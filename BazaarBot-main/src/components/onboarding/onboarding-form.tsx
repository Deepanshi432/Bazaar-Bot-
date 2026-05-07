'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { handleOnboarding } from '@/app/actions';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  artisanStory: z.string().min(50, 'Please tell us a bit more about your story.'),
  productDetails: z.string().min(50, 'Please describe your products in detail.'),
});

type OnboardingResult = {
  storySummary: string;
  generatedProductDescriptions: string;
};

export default function OnboardingForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OnboardingResult | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      artisanStory: '',
      productDetails: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await handleOnboarding(values);
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
      toast({
        title: 'Success!',
        description: 'Your AI-generated content is ready.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: response.error,
      });
    }
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="artisanStory"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg">Your Story</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us about your journey, your inspiration, and what makes your craft special..."
                    className="min-h-[150px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="productDetails"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg">About Your Products</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe the materials you use, your techniques, and the story behind your products..."
                    className="min-h-[150px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Generate with AI
          </Button>
        </form>
      </Form>

      {isLoading && (
         <div className="mt-8 text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-2 text-muted-foreground">Our AI is crafting your story...</p>
         </div>
      )}

      {result && (
        <Card className="mt-8 bg-primary/5">
          <CardHeader>
            <CardTitle className="font-headline text-primary">AI-Generated Content</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">Your Story Summary</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.storySummary}</p>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold text-lg mb-2">Product Description Ideas</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.generatedProductDescriptions}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
