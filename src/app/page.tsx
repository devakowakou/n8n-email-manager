import { DashboardLayout } from '@/components/dashboard-layout';
import type { Email } from '@/lib/types';

async function getEmails(): Promise<Email[]> {
  try {
    // To prevent any issues with fetch caching, we'll use no-store
    const response = await fetch('http://localhost:5678/webhook/emails', { cache: 'no-store' });

    if (!response.ok) {
      console.error('Failed to fetch emails:', response.statusText);
      return [];
    }
    const data = await response.json();
    // Assuming the API returns an array of emails in the correct format.
    // If the structure is different, this might need adjustment.
    return data.emails || data;
  } catch (error) {
    console.error('Error fetching emails:', error);
    return [];
  }
}

export default async function Home() {
  const todaysEmails = await getEmails();

  return <DashboardLayout emails={todaysEmails} />;
}
