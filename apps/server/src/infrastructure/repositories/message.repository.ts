import { desc, eq } from 'drizzle-orm';
import { messageMapper } from '../../application/mappers/message.mapper';
import type { Message, MessageId } from '../../domain/entities/message.entity';
import type { MessageRepository } from '../../domain/repositories/message.repository';
import { db } from '../database';
import { chatMessage } from '../schema/chat.schema';

export class DrizzleMessageRepository implements MessageRepository {
  async findById(id: MessageId): Promise<Message | null> {
    const messageData = await db.query.chatMessage.findFirst({
      where: eq(chatMessage.id, id),
    });

    if (!messageData) {
      return null;
    }

    // ✅ Use mapper to convert database data to entity
    return messageMapper.toEntity({
      id: messageData.id,
      content: messageData.content,
      roomId: messageData.roomId,
      userId: messageData.userId,
      createdAt: messageData.createdAt,
      updatedAt: messageData.updatedAt,
    });
  }

  async findByRoomId(roomId: string, limit = 50): Promise<Message[]> {
    const messagesData = await db.query.chatMessage.findMany({
      where: eq(chatMessage.roomId, roomId),
      orderBy: [desc(chatMessage.createdAt)],
      limit,
    });

    // ✅ Use mapper to convert array of database data to entities
    return messageMapper.toEntityArray(
      messagesData.map((messageData) => ({
        id: messageData.id,
        content: messageData.content,
        roomId: messageData.roomId,
        userId: messageData.userId,
        createdAt: messageData.createdAt,
        updatedAt: messageData.updatedAt,
      }))
    );
  }

  async create(message: Message): Promise<Message> {
    // ✅ Use mapper to convert entity to database data
    const dbData = messageMapper.toDatabase(message);

    const [messageData] = await db
      .insert(chatMessage)
      .values(dbData)
      .returning();

    // ✅ Use mapper to convert database data back to entity
    return messageMapper.toEntity({
      id: messageData.id,
      content: messageData.content,
      roomId: messageData.roomId,
      userId: messageData.userId,
      createdAt: messageData.createdAt,
      updatedAt: messageData.updatedAt,
    });
  }

  async update(message: Message): Promise<Message> {
    // ✅ Use mapper to convert entity to partial database data
    const updateData = messageMapper.toPartialDatabase(message);

    const [messageData] = await db
      .update(chatMessage)
      .set(updateData)
      .where(eq(chatMessage.id, message.id))
      .returning();

    // ✅ Use mapper to convert database data back to entity
    return messageMapper.toEntity({
      id: messageData.id,
      content: messageData.content,
      roomId: messageData.roomId,
      userId: messageData.userId,
      createdAt: messageData.createdAt,
      updatedAt: messageData.updatedAt,
    });
  }

  async delete(id: MessageId): Promise<void> {
    await db.delete(chatMessage).where(eq(chatMessage.id, id));
  }

  async getConversationContext(roomId: string, limit = 10): Promise<Message[]> {
    const messagesData = await db.query.chatMessage.findMany({
      where: eq(chatMessage.roomId, roomId),
      orderBy: [desc(chatMessage.createdAt)],
      limit,
    });

    // ✅ Use mapper to convert array of database data to entities
    return messageMapper
      .toEntityArray(
        messagesData.map((messageData) => ({
          id: messageData.id,
          content: messageData.content,
          roomId: messageData.roomId,
          userId: messageData.userId,
          createdAt: messageData.createdAt,
          updatedAt: messageData.updatedAt,
        }))
      )
      .reverse();
  }
}
