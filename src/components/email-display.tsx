'use client';

import { useTransition, useEffect } from 'react';
import { format } from 'date-fns';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Sparkles, Trash2, MailReply } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { generateResponseAction } from '@/lib/actions';
import type { Email } from '@/lib/types';
import { ScrollArea } from './ui/scroll-area';

interface EmailDisplayProps {
  email: Email | null;
}

const responseFormSchema = z.object({
  context: z.string().optional(),
  response: z.string().min(1, 'Response cannot be empty.'),
});

type ResponseFormValues = z.infer<typeof responseFormSchema>;

export function EmailDisplay({ email }: EmailDisplayProps) {
  const { toast } = useToast();
  const [isGenerating, startGeneratingTransition] = useTransition();

  const form = useForm<ResponseFormValues>({
    resolver: zodResolver(responseFormSchema),
    defaultValues: {
      context: '',
      response: '',
    },
  });
  
  useEffect(() => {
    form.reset();
  }, [email, form]);

  if (!email) {
    return null;
  }

  const handleGenerateResponse = () => {
    const userContext = form.getValues('context') || '';
    startGeneratingTransition(async () => {
      const { response, error } = await generateResponseAction(email.content, userContext);
      if (error) {
        toast({ title: 'Error', description: error, variant: 'destructive' });
      } else if (response) {
        form.setValue('response', response);
        toast({ title: 'Success', description: 'AI response generated.' });
      }
    });
  };

  const onSubmit = (data: ResponseFormValues) => {
    // This would call an n8n webhook/API in a real app
    toast({
      title: 'Email Sent!',
      description: 'Your response has been sent successfully.',
    });
    form.reset();
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center p-4">
        <div className="flex items-center gap-4">
          <Avatar>
            <AvatarImage src={email.sender.avatar} alt={email.sender.name} />
            <AvatarFallback>{email.sender.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="grid gap-0.5">
            <p className="font-semibold">{email.sender.name}</p>
            <p className="text-sm text-muted-foreground">{email.sender.email}</p>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
                {format(new Date(email.date), "PPpp")}
            </span>
            <Button variant="ghost" size="icon" disabled>
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Delete</span>
            </Button>
        </div>
      </div>
      <Separator />
      <ScrollArea className="flex-1">
        <div className="p-6">
            <h2 className="font-headline text-2xl font-bold">{email.subject}</h2>
            <div className="prose prose-sm dark:prose-invert mt-4 max-w-none whitespace-pre-wrap">
                {email.content}
            </div>
        </div>
      </ScrollArea>
      <Separator />
      <div className="bg-card p-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="response"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center justify-between">
                    <span>Reply</span>
                    <span className="text-xs text-muted-foreground">
                      Replying to {email.sender.name}
                    </span>
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Type your response here..."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col gap-4 md:flex-row">
              <div className="flex-1">
                <FormField
                    control={form.control}
                    name="context"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-xs">AI Context (Optional)</FormLabel>
                            <FormControl>
                                <Textarea
                                placeholder="Add context to guide the AI, e.g., 'Politely decline the meeting.'"
                                className="min-h-[40px] text-xs"
                                {...field}
                                />
                            </FormControl>
                        </FormItem>
                    )}
                />
              </div>
              <div className="flex items-end gap-2">
                <Button
                  type="button"
                  onClick={handleGenerateResponse}
                  disabled={isGenerating}
                  variant="outline"
                  className="w-full md:w-auto"
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  {isGenerating ? 'Generating...' : 'Generate with AI'}
                </Button>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 md:w-auto">
                  <MailReply className="mr-2 h-4 w-4" />
                  Send
                </Button>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
