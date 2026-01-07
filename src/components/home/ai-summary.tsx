'use client';

import { useState, useTransition } from 'react';
import { Sparkles, LoaderCircle } from 'lucide-react';
import { getAiSummary } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

interface AiSummaryProps {
  videoUrl: string;
}

export function AiSummary({ videoUrl }: AiSummaryProps) {
  const [summary, setSummary] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGenerateSummary = () => {
    startTransition(async () => {
      const result = await getAiSummary({ videoUrl });
      if ('error' in result) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      } else {
        setSummary(result.summary);
      }
    });
  };

  return (
    <div className="space-y-4">
      <h3 className="font-headline text-lg font-semibold">AI-Powered Summary</h3>
      {summary ? (
        <Card className="bg-background/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <Sparkles className="text-primary" />
              <span>Content Summary</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-foreground/80">{summary}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col items-start gap-4 rounded-lg border p-6 text-left">
          <p className="text-sm text-muted-foreground">
            Want a quick overview? Generate a concise summary of the video's content to decide if you want to download it.
          </p>
          <Button onClick={handleGenerateSummary} disabled={isPending}>
            {isPending ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              <Sparkles className="mr-2" />
            )}
            {isPending ? 'Generating...' : 'Generate Summary'}
          </Button>
        </div>
      )}
    </div>
  );
}
