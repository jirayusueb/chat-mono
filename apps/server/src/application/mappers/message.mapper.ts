import { Builder } from 'builder-pattern';
import {
  Message,
  type MessageData,
  type MessageId,
} from '../../domain/entities/message.entity';
import type { RoomId } from '../../domain/entities/room.entity';
import type { UserId } from '../../domain/entities/user.entity';
import { type BaseMapper, createBaseMapper } from './base.mapper';

// Database message data structure
export type DatabaseMessage = {
  id: MessageId;
  content: string;
  roomId: RoomId;
  userId: UserId;
  createdAt: Date;
  updatedAt: Date;
};

// Convert database data to domain entity
export function mapToEntity(dbMessage: DatabaseMessage): Message {
  const messageData = Builder<MessageData>()
    .id(dbMessage.id)
    .content(dbMessage.content)
    .roomId(dbMessage.roomId)
    .userId(dbMessage.userId)
    .createdAt(dbMessage.createdAt)
    .updatedAt(dbMessage.updatedAt)
    .build();

  return new Message(messageData);
}

// Convert domain entity to database data
export function mapToDatabase(message: Message): DatabaseMessage {
  return {
    id: message.id,
    content: message.content,
    roomId: message.roomId,
    userId: message.userId,
    createdAt: message.createdAt,
    updatedAt: message.updatedAt,
  };
}

// Convert partial database data to domain entity (for updates)
export function mapToEntityFromPartial(
  dbMessage: Partial<DatabaseMessage>,
  existingMessage?: Message
): Message {
  const messageData = Builder<MessageData>()
    .id(dbMessage.id || existingMessage?.id || '')
    .content(dbMessage.content || existingMessage?.content || '')
    .roomId(dbMessage.roomId || existingMessage?.roomId || '')
    .userId(dbMessage.userId || existingMessage?.userId || '')
    .createdAt(dbMessage.createdAt || existingMessage?.createdAt || new Date())
    .updatedAt(dbMessage.updatedAt || existingMessage?.updatedAt || new Date())
    .build();

  return new Message(messageData);
}

// Convert array of database messages to domain entities
export function mapToEntityArray(dbMessages: DatabaseMessage[]): Message[] {
  return dbMessages.map((dbMessage) => mapToEntity(dbMessage));
}

// Convert domain entity to partial database data for updates
export function mapToPartialDatabase(
  message: Message
): Partial<DatabaseMessage> {
  return {
    content: message.content,
    updatedAt: message.updatedAt,
  };
}

// Create message mapper instance implementing BaseMapper
export const messageMapper: BaseMapper<Message, DatabaseMessage> =
  createBaseMapper(mapToEntity, mapToDatabase, mapToPartialDatabase);
