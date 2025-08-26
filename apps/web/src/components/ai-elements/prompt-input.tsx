'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SendIcon } from 'lucide-react';

type PromptInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
};

export function PromptInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
  placeholder = 'Type your message...',
  className,
}: PromptInputProps) {
  return (
    <div className={className}>
      <form className="flex gap-2" onSubmit={onSubmit}>
        <Input
          className="flex-1"
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          value={value}
        />
        <Button disabled={disabled || !value.trim()} type="submit">
          <SendIcon className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
