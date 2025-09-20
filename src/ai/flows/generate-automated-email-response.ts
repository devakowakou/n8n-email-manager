'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating automated email responses.
 *
 * - generateAutomatedEmailResponse - A function that generates an automated email response based on the content of a selected email and any context provided.
 * - GenerateAutomatedEmailResponseInput - The input type for the generateAutomatedEmailResponse function.
 * - GenerateAutomatedEmailResponseOutput - The return type for the generateAutomatedEmailResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAutomatedEmailResponseInputSchema = z.object({
  emailContent: z.string().describe('The content of the email to respond to.'),
  userContext: z.string().optional().describe('Additional context provided by the user to guide the response generation.'),
});
export type GenerateAutomatedEmailResponseInput = z.infer<typeof GenerateAutomatedEmailResponseInputSchema>;

const GenerateAutomatedEmailResponseOutputSchema = z.object({
  draftResponse: z.string().describe('The generated draft email response.'),
});
export type GenerateAutomatedEmailResponseOutput = z.infer<typeof GenerateAutomatedEmailResponseOutputSchema>;

export async function generateAutomatedEmailResponse(input: GenerateAutomatedEmailResponseInput): Promise<GenerateAutomatedEmailResponseOutput> {
  return generateAutomatedEmailResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAutomatedEmailResponsePrompt',
  input: {schema: GenerateAutomatedEmailResponseInputSchema},
  output: {schema: GenerateAutomatedEmailResponseOutputSchema},
  prompt: `You are an AI email assistant. You will generate a draft email response based on the content of the email provided and any additional context given by the user.

Email Content: {{{emailContent}}}

User Context: {{{userContext}}}

Please generate a draft email response that addresses the email content and incorporates the user context, if provided.`, 
});

const generateAutomatedEmailResponseFlow = ai.defineFlow(
  {
    name: 'generateAutomatedEmailResponseFlow',
    inputSchema: GenerateAutomatedEmailResponseInputSchema,
    outputSchema: GenerateAutomatedEmailResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
