'use server';

import { summarizeTodaysEmails } from '@/ai/flows/summarize-todays-emails';
import { generateAutomatedEmailResponse } from '@/ai/flows/generate-automated-email-response';
import type { Email } from '@/lib/types';

export async function getSummaryAction(emails: Email[]) {
  try {
    if (!emails || emails.length === 0) {
      return { summary: 'No emails to summarize.', error: null };
    }
    const result = await summarizeTodaysEmails({ emails });
    return { summary: result.summary, error: null };
  } catch (error) {
    console.error(error);
    return { summary: null, error: 'Failed to generate summary.' };
  }
}

export async function generateResponseAction(emailContent: string, userContext: string) {
  try {
    const result = await generateAutomatedEmailResponse({ emailContent, userContext });
    return { response: result.draftResponse, error: null };
  } catch (error) {
    console.error(error);
    return { response: null, error: 'Failed to generate response.' };
  }
}
