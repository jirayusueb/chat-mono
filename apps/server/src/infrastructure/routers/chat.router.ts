import { streamText } from 'ai';
import { ollama } from 'ollama-ai-provider';
import { z } from 'zod';
import { publicProcedure } from '../../lib/orpc';

const MessageSchema = z.object({
  id: z.string().optional(),
  role: z.enum(['user', 'assistant', 'system']),
  content: z.string(),
  name: z.string().optional(),
});

const ChatCompletionsInputSchema = z.object({
  messages: z.array(MessageSchema),
  model: z
    .string()
    .optional()
    .default('hf.co/scb10x/typhoon2.1-gemma3-4b-gguf:Q4_K_M'),
  temperature: z.number().min(0).max(2).optional().default(0.7),
  max_tokens: z.number().positive().optional(),
});

export const chatRouter = {
  completions: publicProcedure
    .input(ChatCompletionsInputSchema)
    .output(z.any()) // Stream response
    .handler(({ input }) => {
      const result = streamText({
        // biome-ignore lint/suspicious/noExplicitAny: Ollama model type compatibility
        model: ollama(input.model) as any,
        messages: input.messages.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
        temperature: input.temperature,
      });

      return result.toUIMessageStreamResponse();
    }),
};
