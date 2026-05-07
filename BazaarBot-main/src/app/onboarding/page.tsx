import OnboardingForm from "@/components/onboarding/onboarding-form";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { UserPlus } from "lucide-react";

export default function OnboardingPage() {
  return (
    <div className="container mx-auto max-w-3xl py-8">
      <Card>
        <CardHeader className="text-center">
            <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
              <UserPlus className="h-8 w-8 text-primary" />
            </div>
           <CardTitle className="text-3xl font-headline mt-4">Welcome, Artisan!</CardTitle>
          <CardDescription className="text-lg">
            Let&apos;s tell your story and showcase your craft. Our AI will help you create a beautiful profile.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <OnboardingForm />
        </CardContent>
      </Card>
    </div>
  );
}
