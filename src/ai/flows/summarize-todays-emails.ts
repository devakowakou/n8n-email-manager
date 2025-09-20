'use server';

/**
 * @fileOverview Summarizes all emails received today into a single summary.
 *
 * - summarizeTodaysEmails - A function that triggers the email summarization process.
 * - SummarizeTodaysEmailsInput - The input type for the summarizeTodaysEmails function (currently empty).
 * - SummarizeTodaysEmailsOutput - The return type for the summarizeTodaysEmails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeTodaysEmailsInputSchema = z.object({});
export type SummarizeTodaysEmailsInput = z.infer<typeof SummarizeTodaysEmailsInputSchema>;

const SummarizeTodaysEmailsOutputSchema = z.object({
  summary: z.string().describe('A summary of all emails received today.'),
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

  Please provide a concise summary of the emails received today. Focus on key topics and required actions.
  Emails:
  {{emails}}`,
});

const summarizeTodaysEmailsFlow = ai.defineFlow(
  {
    name: 'summarizeTodaysEmailsFlow',
    inputSchema: SummarizeTodaysEmailsInputSchema,
    outputSchema: SummarizeTodaysEmailsOutputSchema,
  },
  async input => {
    // Assume emails are fetched and passed in the input. For now, it's mocked.
    const emails = 'Email 1: Subject - Meeting reschedule, Sender - John, Content - Please reschedule the meeting to tomorrow.\nEmail 2: Subject - Project update, Sender - Alice, Content - Project is on track, will deliver on time.';
    const {output} = await prompt({...input, emails});
    return output!;
  }
);
