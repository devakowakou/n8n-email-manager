'use client';

import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import type { Email } from '@/lib/types';

interface EmailListProps {
  items: Email[];
  selected: string | null;
  onSelect: (email: Email) => void;
}

export function EmailList({ items, selected, onSelect }: EmailListProps) {
  return (
    <nav className="p-2">
      <ul className="flex flex-col gap-1">
        {items.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => onSelect(item)}
              className={cn(
                'flex w-full flex-col items-start gap-1 rounded-md p-3 text-left transition-colors hover:bg-muted',
                selected === item.id ? 'bg-muted' : ''
              )}
            >
              <div className="flex w-full items-center justify-between">
                <p className={cn(
                  'font-semibold',
                  !item.read ? 'text-foreground' : 'text-muted-foreground'
                )}>{item.sender.name}</p>
                <time className={cn(
                  'text-xs',
                  !item.read ? 'font-bold text-foreground' : 'text-muted-foreground'
                )}>
                  {formatDistanceToNow(new Date(item.date), { addSuffix: true })}
                </time>
              </div>
              <p className={cn(
                  'text-sm font-medium',
                  !item.read ? 'text-foreground' : 'text-muted-foreground'
                )}>{item.subject}</p>
              <p className="line-clamp-2 text-xs text-muted-foreground">
                {item.content.substring(0, 100)}
              </p>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
