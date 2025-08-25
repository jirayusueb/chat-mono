import { Builder } from 'builder-pattern';
import { nanoid } from 'nanoid';
import {
  Message,
  type MessageData,
} from '../../domain/entities/message.entity';
import type { MessageRepository } from '../../domain/repositories/message.repository';
import type { RoomRepository } from '../../domain/repositories/room.repository';
import { err, type Result, safeAsync } from '../../utils/result';

export type SendMessageRequest = {
  roomId: string;
  content: string;
  userId: string;
};

export type SendMessageResponse = {
  id: string;
  content: string;
  roomId: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
};

export async function sendMessageUseCase(
  request: SendMessageRequest,
  messageRepository: MessageRepository,
  roomRepository: RoomRepository
): Promise<Result<SendMessageResponse, Error>> {
  const messageId = nanoid();
  const now = new Date();

  const messageData = Builder<MessageData>()
    .id(messageId)
    .content(request.content)
    .roomId(request.roomId)
    .userId(request.userId)
    .createdAt(now)
    .updatedAt(now)
    .build();

  const message = new Message(messageData);

  if (!message.isValid()) {
    return err(new Error('Invalid message data'));
  }

  const result = await safeAsync(
    messageRepository.create(message),
    () => new Error('Failed to send message')
  );

  if (result.isErr()) {
    return result;
  }

  await roomRepository.updateTimestamp(request.roomId);

  return result.map((createdMessage) => ({
    id: createdMessage.id,
    content: createdMessage.content,
    roomId: createdMessage.roomId,
    userId: createdMessage.userId,
    createdAt: createdMessage.createdAt,
    updatedAt: createdMessage.updatedAt,
  }));
}
