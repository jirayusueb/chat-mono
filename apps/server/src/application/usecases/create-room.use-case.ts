import { Builder } from 'builder-pattern';
import { nanoid } from 'nanoid';
import { Room, type RoomData } from '../../domain/entities/room.entity';
import type { RoomRepository } from '../../domain/repositories/room.repository';
import { err, type Result, safeAsync } from '../../utils/result';

export type CreateRoomRequest = {
  name: string;
  description?: string;
  createdBy: string;
};

export type CreateRoomResponse = {
  id: string;
  name: string;
  description?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
};

export async function createRoomUseCase(
  request: CreateRoomRequest,
  roomRepository: RoomRepository
): Promise<Result<CreateRoomResponse, Error>> {
  const roomId = nanoid();
  const now = new Date();

  const roomData = Builder<RoomData>()
    .id(roomId)
    .name(request.name)
    .description(request.description)
    .createdBy(request.createdBy)
    .createdAt(now)
    .updatedAt(now)
    .build();

  const room = new Room(roomData);

  if (!room.isValid()) {
    return err(new Error('Invalid room data'));
  }

  const result = await safeAsync(
    roomRepository.create(room),
    () => new Error('Failed to create room')
  );

  return result.map((createdRoom) => ({
    id: createdRoom.id,
    name: createdRoom.name,
    description: createdRoom.description,
    createdBy: createdRoom.createdBy,
    createdAt: createdRoom.createdAt,
    updatedAt: createdRoom.updatedAt,
  }));
}
