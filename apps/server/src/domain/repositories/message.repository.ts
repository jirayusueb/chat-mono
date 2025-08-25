import type { Message, MessageId } from '../entities/message.entity';
import type { RoomId } from '../entities/room.entity';

export type MessageRepository = {
  findById(id: MessageId): Promise<Message | null>;
  findByRoomId(roomId: RoomId, limit?: number): Promise<Message[]>;
  create(message: Message): Promise<Message>;
  update(message: Message): Promise<Message>;
  delete(id: MessageId): Promise<void>;
  getConversationContext(roomId: RoomId, limit?: number): Promise<Message[]>;
};
