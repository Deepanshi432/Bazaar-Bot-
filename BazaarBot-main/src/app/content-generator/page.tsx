import ContentForm from "@/components/content-generator/content-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { PenSquare } from "lucide-react";

export default function ContentGeneratorPage() {
  return (
    <div className="container mx-auto max-w-3xl py-8">
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
              <PenSquare className="h-8 w-8 text-primary" />
            </div>
          <CardTitle className="text-3xl font-headline mt-4">AI Marketing Assistant</CardTitle>
          <CardDescription className="text-lg">
            Generate compelling marketing content for your products in just a few clicks.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ContentForm />
        </CardContent>
      </Card>
    </div>
  );
}
