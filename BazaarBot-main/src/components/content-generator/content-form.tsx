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
import { handleContentGeneration } from '@/app/actions';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  productName: z.string().min(3, 'Product name is required.'),
  productDescription: z.string().min(20, 'Please provide a more detailed description.'),
  artisanStory: z.string().min(20, 'Please tell us a bit about the artisan.'),
  targetAudience: z.string().min(3, 'Target audience is required.'),
  marketingContentType: z.string({ required_error: 'Please select a content type.' }),
});

type ContentResult = {
  marketingContent: string;
  trendingDesignSuggestions: string;
  pricingStrategySuggestions: string;
};

export default function ContentForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ContentResult | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName: '',
      productDescription: '',
      artisanStory: '',
      targetAudience: 'Art lovers and collectors',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await handleContentGeneration(values);
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
      toast({
        title: 'Content Generated!',
        description: 'Your new marketing content is ready.',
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
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="productName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Handwoven Wool Scarf" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="productDescription"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product Description</FormLabel>
                <FormControl>
                  <Textarea placeholder="Describe the product's features, materials, and uniqueness." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="artisanStory"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Artisan Story</FormLabel>
                <FormControl>
                  <Textarea placeholder="A brief story about the creator." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="targetAudience"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Target Audience</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Eco-conscious buyers, gift shoppers" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="marketingContentType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Content Type</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a type of content to generate" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Social Media Post">Social Media Post</SelectItem>
                    <SelectItem value="Email Newsletter">Email Newsletter</SelectItem>
                    <SelectItem value="Product Page Description">Product Page Description</SelectItem>
                    <SelectItem value="Blog Post">Blog Post</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate Content
          </Button>
        </form>
      </Form>

       {isLoading && (
         <div className="mt-8 text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-2 text-muted-foreground">Generating content with AI magic...</p>
         </div>
      )}

      {result && (
        <Card className="mt-8 bg-primary/5">
          <CardHeader>
            <CardTitle className="font-headline text-primary">AI-Generated Marketing Suite</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">Marketing Content</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.marketingContent}</p>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold text-lg mb-2">Trending Design Suggestions</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.trendingDesignSuggestions}</p>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold text-lg mb-2">Pricing Strategy Suggestions</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.pricingStrategySuggestions}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
