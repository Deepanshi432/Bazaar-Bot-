import { products } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import RecommendationsSection from "@/components/products/recommendations-section";
import TranslationSection from "@/components/products/translation-section";
import { ShoppingCart, Star } from "lucide-react";

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-6xl py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="aspect-square w-full relative overflow-hidden rounded-lg shadow-lg">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover"
            data-ai-hint={product['data-ai-hint']}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="space-y-6">
          <div>
            <Badge variant="outline">{product.category}</Badge>
            <h1 className="text-3xl lg:text-4xl font-headline font-bold mt-2">
              {product.name}
            </h1>
            <p className="text-lg text-muted-foreground">
              by <span className="font-semibold text-primary">{product.artisan}</span>
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center text-yellow-500">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5" />
            </div>
            <span className="text-sm text-muted-foreground">(123 reviews)</span>
          </div>

          <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</p>

          <Separator />
          
          <TranslationSection textToTranslate={product.description} />

          <Button size="lg" className="w-full">
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
          <p className="text-sm text-center text-muted-foreground">
             {product.stock} pieces available
          </p>
        </div>
      </div>
      <div className="mt-12 lg:mt-16">
        <RecommendationsSection 
          productId={product.id}
          productDescription={product.description}
        />
      </div>
    </div>
  );
}
