'use client';

import { useState } from 'react';
import { handleTranslation } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Languages } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface TranslationSectionProps {
  textToTranslate: string;
}

export default function TranslationSection({ textToTranslate }: TranslationSectionProps) {
  const [targetLanguage, setTargetLanguage] = useState('es');
  const [translatedText, setTranslatedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleTranslate = async () => {
    if (!textToTranslate || !targetLanguage) return;
    setIsLoading(true);
    const response = await handleTranslation({ text: textToTranslate, targetLanguage });
    setIsLoading(false);
    if (response.success && response.data) {
      setTranslatedText(response.data.translatedText);
    } else {
      toast({
        variant: 'destructive',
        title: 'Translation Failed',
        description: response.error,
      });
    }
  };

  const languages = [
    {code: 'en', name: 'English'},
    { code: 'hi', name: 'Hindi' },
    { code: 'bn', name: 'Bengali' },
    { code: 'te', name: 'Telugu' },
    { code: 'mr', name: 'Marathi' },
    { code: 'ta', name: 'Tamil' },
    { code: 'ur', name: 'Urdu' },
    { code: 'gu', name: 'Gujarati' },
    { code: 'kn', name: 'Kannada' },
    { code: 'or', name: 'Odia' },
    { code: 'pa', name: 'Punjabi' },
    { code: 'ml', name: 'Malayalam' },
    { code: 'as', name: 'Assamese' },
    { code: 'mai', name: 'Maithili' },
    { code: 'sa', name: 'Sanskrit' },
    { code: 'kok', name: 'Konkani' },
    { code: 'ne', name: 'Nepali' },
    { code: 'sd', name: 'Sindhi' },
    { code: 'doi', name: 'Dogri' },
    { code: 'mni', name: 'Manipuri (Meitei)' },
    { code: 'brx', name: 'Bodo' },
    { code: 'sat', name: 'Santhali' },
  ];
  
  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold mb-2">Description</h3>
        <p className="text-muted-foreground leading-relaxed">
          {translatedText || textToTranslate}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 items-center rounded-lg border p-3 bg-card">
        <div className="flex-1 w-full">
          <Select onValueChange={setTargetLanguage} defaultValue={targetLanguage}>
            <SelectTrigger>
              <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.code} value={lang.code}>
                  {lang.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleTranslate} disabled={isLoading} className='w-full sm:w-auto'>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Languages className="mr-2 h-4 w-4" />
          )}
          Translate
        </Button>
      </div>
    </div>
  );
}
