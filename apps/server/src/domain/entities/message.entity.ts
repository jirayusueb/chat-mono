import type { RoomId } from './room.entity';
import type { UserId } from './user.entity';

export type MessageId = string;

const MAX_MESSAGE_LENGTH = 1000;

// Message data structure for builder pattern
export type MessageData = {
  id: MessageId;
  content: string;
  roomId: RoomId;
  userId: UserId;
  createdAt: Date;
  updatedAt: Date;
};

export class Message {
  private readonly data: MessageData;

  constructor(data: MessageData) {
    this.data = data;
  }

  // Getters for easy access to data
  get id(): MessageId {
    return this.data.id;
  }

  get content(): string {
    return this.data.content;
  }

  get roomId(): RoomId {
    return this.data.roomId;
  }

  get userId(): UserId {
    return this.data.userId;
  }

  get createdAt(): Date {
    return this.data.createdAt;
  }

  get updatedAt(): Date {
    return this.data.updatedAt;
  }

  updateContent(content: string): Message {
    return new Message({
      ...this.data,
      content,
      updatedAt: new Date(),
    });
  }

  isValid(): boolean {
    return this.content.length > 0 && this.content.length <= MAX_MESSAGE_LENGTH;
  }

  canModifyBy(userId: UserId): boolean {
    return this.userId === userId;
  }

  isFromAI(): boolean {
    return this.userId === 'ai-assistant';
  }

  toData(): MessageData {
    return { ...this.data };
  }
}
