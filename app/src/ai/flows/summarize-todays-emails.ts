'use server';

/**
 * @fileOverview Summarizes a list of emails into a single summary.
 *
 * - summarizeTodaysEmails - A function that triggers the email summarization process.
 * - SummarizeTodaysEmailsInput - The input type for the summarizeTodaysEmails function.
 * - SummarizeTodaysEmailsOutput - The return type for the summarizeTodaysEmails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { Email } from '@/lib/types';

const EmailSchema = z.object({
  id: z.string(),
  sender: z.object({
    name: z.string(),
    email: z.string(),
    avatar: z.string(),
  }),
  subject: z.string(),
  content: z.string(),
  date: z.string(),
  read: z.boolean(),
});

const SummarizeTodaysEmailsInputSchema = z.object({
  emails: z.array(EmailSchema).describe('An array of email objects to be summarized.'),
});
export type SummarizeTodaysEmailsInput = z.infer<typeof SummarizeTodaysEmailsInputSchema>;

const SummarizeTodaysEmailsOutputSchema = z.object({
  summary: z.string().describe('A summary of all emails provided.'),
});
export type SummarizeTodaysEmailsOutput = z.infer<typeof SummarizeTodaysEmailsOutputSchema>;

export async function summarizeTodaysEmails(input: SummarizeTodaysEmailsInput): Promise<SummarizeTodaysEmailsOutput> {
  return summarizeTodaysEmailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeTodaysEmailsPrompt',
  input: {schema: SummarizeTodaysEmailsInputSchema},
  output: {schema: SummarizeTodaysEmailsOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing emails.

  Please provide a concise summary of the emails provided below. Focus on key topics and required actions.
  
  Emails:
  {{#each emails}}
  - From: {{sender.name}}
    Subject: {{subject}}
    Content: {{content}}
  {{/each}}
  `,
});

const summarizeTodaysEmailsFlow = ai.defineFlow(
  {
    name: 'summarizeTodaysEmailsFlow',
    inputSchema: SummarizeTodaysEmailsInputSchema,
    outputSchema: SummarizeTodaysEmailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
