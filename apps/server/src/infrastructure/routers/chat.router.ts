import { convertToModelMessages, streamText } from 'ai';
import { ollama } from 'ollama-ai-provider';
import { z } from 'zod';
import { chatService } from '../../application/services/chat.service';
import { protectedProcedure, publicProcedure } from '../../lib/orpc';

const DEFAULT_MESSAGE_LIMIT = 50;
const MAX_MESSAGE_LIMIT = 100;

export const chatRouter = {
  // Room management
  getRooms: protectedProcedure.handler(async () => {
    return await chatService.getRooms();
  }),

  getRoom: protectedProcedure
    .input(z.object({ roomId: z.string() }))
    .handler(async ({ input }) => {
      const room = await chatService.getRoomById(input.roomId);

      if (!room) {
        throw new Error('Room not found');
      }

      return room;
    }),

  createRoom: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1, 'Room name is required'),
        description: z.string().optional(),
      })
    )
    .handler(async ({ input, context }) => {
      const userId = context.session?.user?.id;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      return await chatService.createRoom({
        name: input.name,
        description: input.description,
        createdBy: userId,
      });
    }),

  // Message management
  getMessages: protectedProcedure
    .input(
      z.object({
        roomId: z.string(),
        limit: z
          .number()
          .min(1)
          .max(MAX_MESSAGE_LIMIT)
          .default(DEFAULT_MESSAGE_LIMIT),
        cursor: z.string().optional(),
      })
    )
    .handler(async ({ input }) => {
      return await chatService.getMessages({
        roomId: input.roomId,
        limit: input.limit,
      });
    }),

  sendMessage: protectedProcedure
    .input(
      z.object({
        roomId: z.string(),
        content: z.string().min(1, 'Message content is required'),
      })
    )
    .handler(async ({ input, context }) => {
      const userId = context.session?.user?.id;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      return await chatService.sendMessage({
        roomId: input.roomId,
        content: input.content,
        userId,
      });
    }),

  completions: publicProcedure
    .input(
      z.object({
        messages: z.array(
          z.object({
            role: z.enum(['user', 'assistant', 'system']),
            parts: z.array(
              z.object({
                type: z.enum(['text']),
                text: z.string(),
              })
            ),
            metadata: z.record(z.string(), z.unknown()).optional(),
          })
        ),
      })
    )
    .handler(({ input }) => {
      const messages = input.messages;

      const result = streamText({
        // biome-ignore lint/suspicious/noExplicitAny: Ollama model type compatibility
        model: ollama('hf.co/scb10x/typhoon2.1-gemma3-4b-gguf:Q4_K_M') as any,
        messages: convertToModelMessages(messages),
      });

      return result.toUIMessageStreamResponse();
    }),
};
