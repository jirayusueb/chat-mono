import { Builder } from 'builder-pattern';
import {
  Room,
  type RoomData,
  type RoomId,
} from '../../domain/entities/room.entity';
import type { UserId } from '../../domain/entities/user.entity';
import { type BaseMapper, createBaseMapper } from './base.mapper';

// Database room data structure (matches Drizzle schema)
export type DatabaseRoom = {
  id: RoomId;
  name: string;
  description: string | null; // Drizzle returns null for optional fields
  createdBy: UserId;
  createdAt: Date;
  updatedAt: Date;
};

// Convert database data to domain entity
export function mapToEntity(dbRoom: DatabaseRoom): Room {
  const roomData = Builder<RoomData>()
    .id(dbRoom.id)
    .name(dbRoom.name)
    .description(dbRoom.description || undefined) // Convert null to undefined
    .createdBy(dbRoom.createdBy)
    .createdAt(dbRoom.createdAt)
    .updatedAt(dbRoom.updatedAt)
    .build();

  return new Room(roomData);
}

// Convert domain entity to database data
export function mapToDatabase(room: Room): DatabaseRoom {
  return {
    id: room.id,
    name: room.name,
    description: room.description || null, // Convert undefined to null for database
    createdBy: room.createdBy,
    createdAt: room.createdAt,
    updatedAt: room.updatedAt,
  };
}

// Convert partial database data to domain entity (for updates)
export function mapToEntityFromPartial(
  dbRoom: Partial<DatabaseRoom>,
  existingRoom?: Room
): Room {
  const roomData = Builder<RoomData>()
    .id(dbRoom.id || existingRoom?.id || '')
    .name(dbRoom.name || existingRoom?.name || '')
    .description(dbRoom.description || existingRoom?.description || undefined)
    .createdBy(dbRoom.createdBy || existingRoom?.createdBy || '')
    .createdAt(dbRoom.createdAt || existingRoom?.createdAt || new Date())
    .updatedAt(dbRoom.updatedAt || existingRoom?.updatedAt || new Date())
    .build();

  return new Room(roomData);
}

// Convert array of database rooms to domain entities
export function mapToEntityArray(dbRooms: DatabaseRoom[]): Room[] {
  return dbRooms.map((dbRoom) => mapToEntity(dbRoom));
}

// Convert domain entity to partial database data for updates
export function mapToPartialDatabase(room: Room): Partial<DatabaseRoom> {
  return {
    name: room.name,
    description: room.description || null, // Convert undefined to null for database
    updatedAt: room.updatedAt,
  };
}

// Create room mapper instance implementing BaseMapper
export const roomMapper: BaseMapper<Room, DatabaseRoom> = createBaseMapper(
  mapToEntity,
  mapToDatabase,
  mapToPartialDatabase
);
