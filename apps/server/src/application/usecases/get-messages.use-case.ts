import type { MessageRepository } from '../../domain/repositories/message.repository';
import { type Result, safeAsync } from '../../utils/result';

export type GetMessagesRequest = {
  roomId: string;
  limit?: number;
};

export type GetMessagesResponse = {
  id: string;
  content: string;
  roomId: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
};

export async function getMessagesUseCase(
  request: GetMessagesRequest,
  messageRepository: MessageRepository
): Promise<Result<GetMessagesResponse[], Error>> {
  const result = await safeAsync(
    messageRepository.findByRoomId(request.roomId, request.limit),
    () => new Error('Failed to get messages')
  );

  return result.map((messages) =>
    messages.map((message) => ({
      id: message.id,
      content: message.content,
      roomId: message.roomId,
      userId: message.userId,
      createdAt: message.createdAt,
      updatedAt: message.updatedAt,
    }))
  );
}
