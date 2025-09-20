'use server';

import { summarizeTodaysEmails } from '@/ai/flows/summarize-todays-emails';
import { generateAutomatedEmailResponse } from '@/ai/flows/generate-automated-email-response';
import type { Email } from '@/lib/types';

export async function getSummaryAction(emails: Email[]) {
  try {
    // The current flow mocks email data internally. In a real app, you might pass email content.
    const result = await summarizeTodaysEmails({});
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
