import { streamText } from 'ai';
import { ollama } from 'ollama-ai-provider-v2';
import { z } from 'zod';
import { publicProcedure } from '../../lib/orpc';

const ChatCompletionsInputSchema = z.object({
  messages: z.array(z.any()),
  threadId: z.string().optional(),
});

export const chatRouter = {
  completions: publicProcedure
    .input(ChatCompletionsInputSchema)
    .output(z.any()) // Stream response
    .handler(({ input }) => {
      const messages = input.messages;
      const result = streamText({
        model: ollama('qwen3:4b'),
        messages,
      });

      return result.toUIMessageStreamResponse();
    }),
};
