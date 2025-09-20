'use client';

import { useState, useTransition } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import { getSummaryAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import type { Email } from '@/lib/types';
import { Skeleton } from './ui/skeleton';

interface SummaryCardProps {
  emails: Email[];
}

export function SummaryCard({ emails }: SummaryCardProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGenerateSummary = () => {
    startTransition(async () => {
      const { summary: newSummary, error } = await getSummaryAction(emails);
      if (error) {
        toast({
          title: 'Error',
          description: error,
          variant: 'destructive',
        });
      } else {
        setSummary(newSummary);
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-lg">Today's Summary</CardTitle>
        <CardDescription>An AI-generated summary of your emails.</CardDescription>
      </CardHeader>
      <CardContent>
        {isPending ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ) : summary ? (
          <p className="text-sm">{summary}</p>
        ) : (
          <p className="text-sm text-muted-foreground">Click the button to generate a summary of today's emails.</p>
        )}
        <Button onClick={handleGenerateSummary} disabled={isPending} className="mt-4 w-full" variant="secondary">
          <FileText className="mr-2 h-4 w-4" />
          {isPending ? 'Generating...' : 'Generate Summary'}
        </Button>
      </CardContent>
    </Card>
  );
}
