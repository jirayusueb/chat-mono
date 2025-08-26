'use client';

import {
  AssistantRuntimeProvider,
  type ChatModelAdapter,
  useLocalRuntime,
} from '@assistant-ui/react';

async function backendApi({
  messages,
  abortSignal,
}: {
  messages: { role: string; content: string }[];
  abortSignal: AbortSignal;
}) {
  const response = await fetch('http://localhost:3000/rpc/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messages: messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    }),
    signal: abortSignal,
  });

  return response.json();
}

const chatModelAdapter: ChatModelAdapter = {
  async *run({ messages, abortSignal }) {
    const stream = await backendApi({
      messages: messages as unknown as { role: string; content: string }[],
      abortSignal,
    });
    let text = '';
    for await (const part of stream) {
      text += part.choices[0]?.delta?.content || '';
      yield {
        content: [{ type: 'text', text }],
      };
    }
  },
};

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const runtime = useLocalRuntime(chatModelAdapter);

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      {children}
    </AssistantRuntimeProvider>
  );
}
