'use client';

import { useState, useEffect } from 'react';
import type { Email } from '@/lib/types';
import { EmailList } from '@/components/email-list';
import { EmailDisplay } from '@/components/email-display';
import { SummaryCard } from '@/components/summary-card';
import { Separator } from '@/components/ui/separator';
import { Logo } from '@/components/icons';

interface DashboardLayoutProps {
  emails: Email[];
}

export function DashboardLayout({ emails }: DashboardLayoutProps) {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);

  useEffect(() => {
    if (emails && emails.length > 0) {
      setSelectedEmail(emails[0]);
    }
  }, [emails]);

  const handleSelectEmail = (email: Email) => {
    // Mark email as read
    const updatedEmail = { ...email, read: true };
    setSelectedEmail(updatedEmail);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b bg-card px-4 py-2">
        <div className="flex items-center gap-2">
          <Logo className="h-6 w-6 text-primary" />
          <h1 className="font-headline text-xl font-semibold tracking-tighter">MailSummarizer</h1>
        </div>
      </header>
      <div className="grid flex-1 md:grid-cols-[260px_1fr] lg:grid-cols-[320px_1fr]">
        <aside className="hidden h-[calc(100vh-3.5rem)] flex-col border-r bg-card md:flex">
          <div className="flex h-full max-h-full flex-col">
            <div className="p-4">
              <SummaryCard emails={emails} />
            </div>
            <Separator />
            <div className="flex-1 overflow-auto">
              <EmailList items={emails} selected={selectedEmail?.id} onSelect={handleSelectEmail} />
            </div>
          </div>
        </aside>
        <main className="flex h-[calc(100vh-3.5rem)] flex-col bg-background">
          {selectedEmail ? (
            <EmailDisplay email={selectedEmail} />
          ) : (
            <div className="flex h-full items-center justify-center p-8 text-center text-muted-foreground">
              <p>Select an email to view its content.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
