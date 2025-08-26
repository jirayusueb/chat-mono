'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { SendIcon, UserIcon, BotIcon } from 'lucide-react';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp?: Date;
};

type ConversationProps = {
  messages: Message[];
  input: string;
  onInputChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading?: boolean;
  className?: string;
};

export function Conversation({
  messages,
  input,
  onInputChange,
  onSubmit,
  isLoading = false,
  className,
}: ConversationProps) {
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  });

  return (
    <div className={cn('flex h-full flex-col', className)}>
      <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
        <div className="space-y-4">
          {messages.length === 0 && (
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <h2 className="font-semibold text-2xl">Hello there!</h2>
                <p className="text-muted-foreground">
                  How can I help you today?
                </p>
              </div>
            </div>
          )}

          {messages.map((message) => (
            <Card
              key={message.id}
              className={cn(
                'w-full',
                message.role === 'user'
                  ? 'ml-auto max-w-[80%]'
                  : 'mr-auto max-w-[80%]'
              )}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage />
                    <AvatarFallback>
                      {message.role === 'user' ? (
                        <UserIcon className="h-4 w-4" />
                      ) : (
                        <BotIcon className="h-4 w-4" />
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-sm">
                      {message.role === 'user' ? 'You' : 'Assistant'}
                    </p>
                    <p className="mt-1 text-muted-foreground text-sm">
                      {message.content}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {isLoading && (
            <Card className="mr-auto max-w-[80%]">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage />
                    <AvatarFallback>
                      <BotIcon className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Assistant</p>
                    <p className="mt-1 text-muted-foreground text-sm">
                      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      Thinking...
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </ScrollArea>

      <div className="border-t p-4">
        <form className="flex gap-2" onSubmit={onSubmit}>
          <Input
            className="flex-1"
            disabled={isLoading}
            onChange={(e) => onInputChange(e.target.value)}
            placeholder="Type your message..."
            value={input}
          />
          <Button disabled={isLoading || !input.trim()} type="submit">
            <SendIcon className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
