import type { UserId } from './user.entity';

export type RoomId = string;

const MAX_ROOM_NAME_LENGTH = 100;

// Room data structure for builder pattern
export type RoomData = {
  id: RoomId;
  name: string;
  description: string | undefined;
  createdBy: UserId;
  createdAt: Date;
  updatedAt: Date;
};

export class Room {
  private readonly data: RoomData;

  constructor(data: RoomData) {
    this.data = data;
  }

  // Getters for easy access to data
  get id(): RoomId {
    return this.data.id;
  }

  get name(): string {
    return this.data.name;
  }

  get description(): string | undefined {
    return this.data.description;
  }

  get createdBy(): UserId {
    return this.data.createdBy;
  }

  get createdAt(): Date {
    return this.data.createdAt;
  }

  get updatedAt(): Date {
    return this.data.updatedAt;
  }

  updateName(name: string): Room {
    return new Room({
      ...this.data,
      name,
      updatedAt: new Date(),
    });
  }

  updateDescription(description: string): Room {
    return new Room({
      ...this.data,
      description,
      updatedAt: new Date(),
    });
  }

  isValid(): boolean {
    return this.name.length > 0 && this.name.length <= MAX_ROOM_NAME_LENGTH;
  }

  canModifyBy(userId: UserId): boolean {
    return this.createdBy === userId;
  }

  toData(): RoomData {
    return { ...this.data };
  }
}
