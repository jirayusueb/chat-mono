'use client';


import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { UserIcon, BotIcon } from 'lucide-react';

type MessageProps = {
  role: 'user' | 'assistant';
  content: string;
  className?: string;
};

export function Message({ role, content, className }: MessageProps) {
  return (
    <Card
      className={cn(
        'w-full',
        role === 'user' ? 'ml-auto max-w-[80%]' : 'mr-auto max-w-[80%]',
        className
      )}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage />
            <AvatarFallback>
              {role === 'user' ? (
                <UserIcon className="h-4 w-4" />
              ) : (
                <BotIcon className="h-4 w-4" />
              )}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-medium text-sm">
              {role === 'user' ? 'You' : 'Assistant'}
            </p>
            <p className="mt-1 text-muted-foreground text-sm">{content}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
