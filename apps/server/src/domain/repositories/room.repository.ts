import type { Room, RoomId } from '../entities/room.entity';

export type RoomRepository = {
  findById(id: RoomId): Promise<Room | null>;
  findAll(): Promise<Room[]>;
  create(room: Room): Promise<Room>;
  update(room: Room): Promise<Room>;
  delete(id: RoomId): Promise<void>;
  updateTimestamp(id: RoomId): Promise<void>;
};
