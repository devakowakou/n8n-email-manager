import { DashboardLayout } from '@/components/dashboard-layout';
import type { Email } from '@/lib/types';
import { emails as fallbackEmails } from '@/lib/data';

// Helper function to parse sender string
function parseSender(sender: string): { name: string; email: string } {
  const match = sender.match(/(.*)<(.*)>/);
  if (match) {
    // Handles names with quotes, e.g., "n8n.io" <hello@info.n8n.io>
    return { name: match[1].trim().replace(/"/g, ''), email: match[2].trim() };
  }
  // Handles cases where there's only an email or a name
  return { name: sender, email: sender };
}

async function getEmails(): Promise<Email[]> {
  try {
    const response = await fetch('http://localhost:5678/webhook/emails', { cache: 'no-store' });

    if (!response.ok) {
      console.error('Failed to fetch emails, using fallback data:', response.statusText);
      return fallbackEmails;
    }

    const data = await response.json();
    
    if (!data.emails || !Array.isArray(data.emails)) {
      console.error('API response is not in the expected format, using fallback data.');
      return fallbackEmails;
    }

    // Transform the API data to match the application's Email type
    return data.emails.map((item: any) => {
      const { name, email } = parseSender(item.expediteur);
      return {
        id: item.id,
        sender: {
          name: name,
          email: email,
          avatar: `https://i.pravatar.cc/150?u=${email}`, // Generate avatar from email
        },
        subject: item.objet,
        content: item.contenu,
        date: item.dateReception,
        read: !item.isUnread,
      };
    });
  } catch (error) {
    console.error('Error fetching emails, using fallback data:', error);
    // In case of any error (e.g., network error, JSON parsing error), return fallback data
    return fallbackEmails;
  }
}

export default async function Home() {
  const todaysEmails = await getEmails();

  return <DashboardLayout emails={todaysEmails} />;
}
