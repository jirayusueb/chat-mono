'use client';

import {
  AssistantRuntimeProvider,
  type ChatModelAdapter,
  useLocalRuntime,
} from '@assistant-ui/react';
import { Thread } from '@/components/assistant-ui/thread';
import { ThreadList } from '@/components/assistant-ui/thread-list';
import { client } from '@/utils/orpc';

const chatModelAdapter: ChatModelAdapter = {
  async run({ messages, abortSignal }) {
    const result = await client.chat.completions(
      {
        messages: messages.map((m) => ({
          role: m.role,
          parts: [],
        })),
      },
      {
        signal: abortSignal,
      }
    );

    const data = await result.json();

    return {
      content: [
        {
          type: 'text',
          text: data.text,
        },
      ],
    };
  },
};

export default function ChatPage() {
  const runtime = useLocalRuntime(chatModelAdapter);

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div className="grid h-dvh grid-cols-[200px_1fr] gap-x-2 px-4 py-4">
        <ThreadList />
        <Thread />
      </div>
    </AssistantRuntimeProvider>
  );
}
