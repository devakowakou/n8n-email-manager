import type { Email } from './types';

// This data is now fallback data and is not actively used if the API is available.
export const emails: Email[] = [
  {
    id: '1',
    sender: {
      name: 'Olivia Davis',
      email: 'olivia.davis@example.com',
      avatar: 'https://i.pravatar.cc/150?u=olivia.davis@example.com',
    },
    subject: 'Project Alpha Update',
    content: `Hi team,

Just a quick update on Project Alpha. We're on track to meet the Q3 deadline. All milestones for this month have been achieved.

I've attached the latest progress report for your review. Please let me know if you have any feedback.

Best,
Olivia`,
    date: new Date(new Date().setHours(new Date().getHours() - 1)).toISOString(),
    read: false,
  },
  {
    id: '2',
    sender: {
      name: 'Benjamin Carter',
      email: 'benjamin.carter@example.com',
      avatar: 'https://i.pravatar.cc/150?u=benjamin.carter@example.com',
    },
    subject: 'Marketing Campaign Launch',
    content: `Hello everyone,

The new marketing campaign will launch next Monday. Please ensure all your teams are prepared for the increased traffic.

The press kit is finalized and available on the shared drive.

Thanks,
Ben`,
    date: new Date(new Date().setHours(new Date().getHours() - 2)).toISOString(),
    read: false,
  },
  {
    id: '3',
    sender: {
      name: 'Sophia Williams',
      email: 'sophia.williams@example.com',
      avatar: 'https://i.pravatar.cc/150?u=sophia.williams@example.com',
    },
    subject: 'Your weekly performance report',
    content: `Hi,

Your weekly performance report is ready. You can view it in your dashboard.

Key highlights:
- User engagement is up by 15%
- New sign-ups have increased by 20%

Great work this week!

Regards,
Sophia`,
    date: new Date(new Date().setHours(new Date().getHours() - 4)).toISOString(),
    read: true,
  },
  {
    id: '4',
    sender: {
      name: 'Liam Johnson',
      email: 'liam.johnson@example.com',
      avatar: 'https://i.pravatar.cc/150?u=liam.johnson@example.com',
    },
    subject: 'Re: Question about API integration',
    content: `Following up on our conversation, I've looked into the API documentation.

It seems we need to use the v2 endpoint for the data you require. I've updated the task with the relevant details.

Let me know if you need further assistance.

Cheers,
Liam`,
    date: new Date(new Date().setHours(new Date().getHours() - 6)).toISOString(),
    read: true,
  },
  {
    id: '5',
    sender: {
      name: 'Ava Martinez',
      email: 'ava.martinez@example.com',
      avatar: 'https://i.pravatar.cc/150?u=ava.martinez@example.com',
    },
    subject: 'Team Lunch tomorrow!',
    content: `Hey team,

Just a reminder about our team lunch tomorrow at 12:30 PM at "The Corner Bistro".

Please RSVP by the end of today so I can finalize the reservation.

Looking forward to seeing you all there!

Best,
Ava`,
    date: new Date(new Date().setHours(new Date().getHours() - 8)).toISOString(),
    read: true,
  },
];
