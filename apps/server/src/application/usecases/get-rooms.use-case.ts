import type { RoomRepository } from '../../domain/repositories/room.repository';
import { type Result, safeAsync } from '../../utils/result';

export type GetRoomsResponse = {
  id: string;
  name: string;
  description?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
};

export async function getRoomsUseCase(
  roomRepository: RoomRepository
): Promise<Result<GetRoomsResponse[], Error>> {
  const result = await safeAsync(
    roomRepository.findAll(),
    () => new Error('Failed to get rooms')
  );

  return result.map((rooms) =>
    rooms.map((room) => ({
      id: room.id,
      name: room.name,
      description: room.description,
      createdBy: room.createdBy,
      createdAt: room.createdAt,
      updatedAt: room.updatedAt,
    }))
  );
}
