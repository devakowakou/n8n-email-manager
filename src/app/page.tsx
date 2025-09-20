import { DashboardLayout } from '@/components/dashboard-layout';
import { emails } from '@/lib/data';

export default function Home() {
  // In a real application, you would fetch this data from an API or a local file.
  const todaysEmails = emails;

  return <DashboardLayout emails={todaysEmails} />;
}
