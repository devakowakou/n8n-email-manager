import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-todays-emails.ts';
import '@/ai/flows/generate-automated-email-response.ts';