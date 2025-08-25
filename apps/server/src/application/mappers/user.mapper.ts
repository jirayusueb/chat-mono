import { Builder } from 'builder-pattern';
import {
  User,
  type UserData,
  type UserId,
} from '../../domain/entities/user.entity';
import { type BaseMapper, createBaseMapper } from './base.mapper';

// Database user data structure
export type DatabaseUser = {
  id: UserId;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
};

// Convert database data to domain entity
export function mapToEntity(dbUser: DatabaseUser): User {
  const userData = Builder<UserData>()
    .id(dbUser.id)
    .email(dbUser.email)
    .name(dbUser.name)
    .createdAt(dbUser.createdAt)
    .updatedAt(dbUser.updatedAt)
    .build();

  return new User(userData);
}

// Convert domain entity to database data
export function mapToDatabase(user: User): DatabaseUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

// Convert partial database data to domain entity (for updates)
export function mapToEntityFromPartial(
  dbUser: Partial<DatabaseUser>,
  existingUser?: User
): User {
  const userData = Builder<UserData>()
    .id(dbUser.id || existingUser?.id || '')
    .email(dbUser.email || existingUser?.email || '')
    .name(dbUser.name || existingUser?.name || '')
    .createdAt(dbUser.createdAt || existingUser?.createdAt || new Date())
    .updatedAt(dbUser.updatedAt || existingUser?.updatedAt || new Date())
    .build();

  return new User(userData);
}

// Convert array of database users to domain entities
export function mapToEntityArray(dbUsers: DatabaseUser[]): User[] {
  return dbUsers.map((dbUser) => mapToEntity(dbUser));
}

// Convert domain entity to partial database data for updates
export function mapToPartialDatabase(user: User): Partial<DatabaseUser> {
  return {
    email: user.email,
    name: user.name,
    updatedAt: user.updatedAt,
  };
}

// Create user mapper instance implementing BaseMapper
export const userMapper: BaseMapper<User, DatabaseUser> = createBaseMapper(
  mapToEntity,
  mapToDatabase,
  mapToPartialDatabase
);
