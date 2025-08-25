import { desc, eq } from 'drizzle-orm';
import { roomMapper } from '../../application/mappers/room.mapper';
import type { Room, RoomId } from '../../domain/entities/room.entity';
import type { RoomRepository } from '../../domain/repositories/room.repository';
import { db } from '../database';
import { chatRoom } from '../schema/chat.schema';

export class DrizzleRoomRepository implements RoomRepository {
  async findById(id: RoomId): Promise<Room | null> {
    const roomData = await db.query.chatRoom.findFirst({
      where: eq(chatRoom.id, id),
    });

    if (!roomData) {
      return null;
    }

    // ✅ Use mapper to convert database data to entity
    return roomMapper.toEntity({
      id: roomData.id,
      name: roomData.name,
      description: roomData.description,
      createdBy: roomData.createdBy,
      createdAt: roomData.createdAt,
      updatedAt: roomData.updatedAt,
    });
  }

  async findAll(): Promise<Room[]> {
    const roomsData = await db.query.chatRoom.findMany({
      orderBy: [desc(chatRoom.updatedAt)],
    });

    // ✅ Use mapper to convert array of database data to entities
    return roomMapper.toEntityArray(
      roomsData.map((roomData) => ({
        id: roomData.id,
        name: roomData.name,
        description: roomData.description,
        createdBy: roomData.createdBy,
        createdAt: roomData.createdAt,
        updatedAt: roomData.updatedAt,
      }))
    );
  }

  async create(room: Room): Promise<Room> {
    // ✅ Use mapper to convert entity to database data
    const dbData = roomMapper.toDatabase(room);

    const [roomData] = await db.insert(chatRoom).values(dbData).returning();

    // ✅ Use mapper to convert database data back to entity
    return roomMapper.toEntity({
      id: roomData.id,
      name: roomData.name,
      description: roomData.description,
      createdBy: roomData.createdBy,
      createdAt: roomData.createdAt,
      updatedAt: roomData.updatedAt,
    });
  }

  async update(room: Room): Promise<Room> {
    // ✅ Use mapper to convert entity to partial database data
    const updateData = roomMapper.toPartialDatabase(room);

    const [roomData] = await db
      .update(chatRoom)
      .set(updateData)
      .where(eq(chatRoom.id, room.id))
      .returning();

    // ✅ Use mapper to convert database data back to entity
    return roomMapper.toEntity({
      id: roomData.id,
      name: roomData.name,
      description: roomData.description,
      createdBy: roomData.createdBy,
      createdAt: roomData.createdAt,
      updatedAt: roomData.updatedAt,
    });
  }

  async delete(id: RoomId): Promise<void> {
    await db.delete(chatRoom).where(eq(chatRoom.id, id));
  }

  async updateTimestamp(id: RoomId): Promise<void> {
    await db
      .update(chatRoom)
      .set({ updatedAt: new Date() })
      .where(eq(chatRoom.id, id));
  }
}
