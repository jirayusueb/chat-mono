import { eq } from 'drizzle-orm';
import { userMapper } from '../../application/mappers/user.mapper';
import type { User, UserId } from '../../domain/entities/user.entity';
import type { UserRepository } from '../../domain/repositories/user.repository';
import { db } from '../database';
import { user } from '../schema/auth.schema';

export class DrizzleUserRepository implements UserRepository {
  async findById(id: UserId): Promise<User | null> {
    const userData = await db.query.user.findFirst({
      where: eq(user.id, id),
    });

    if (!userData) {
      return null;
    }

    // ✅ Use mapper instance to convert database data to entity
    return userMapper.toEntity({
      id: userData.id,
      email: userData.email,
      name: userData.name,
      createdAt: userData.createdAt,
      updatedAt: userData.updatedAt,
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    const userData = await db.query.user.findFirst({
      where: eq(user.email, email),
    });

    if (!userData) {
      return null;
    }

    // ✅ Use mapper instance to convert database data to entity
    return userMapper.toEntity({
      id: userData.id,
      email: userData.email,
      name: userData.name,
      createdAt: userData.createdAt,
      updatedAt: userData.updatedAt,
    });
  }

  async create(userEntity: User): Promise<User> {
    // ✅ Use mapper instance to convert entity to database data
    const dbData = userMapper.toDatabase(userEntity);

    const [userData] = await db.insert(user).values(dbData).returning();

    // ✅ Use mapper instance to convert database data back to entity
    return userMapper.toEntity({
      id: userData.id,
      email: userData.email,
      name: userData.name,
      createdAt: userData.createdAt,
      updatedAt: userData.updatedAt,
    });
  }

  async update(userEntity: User): Promise<User> {
    // ✅ Use mapper instance to convert entity to partial database data
    const updateData = userMapper.toPartialDatabase(userEntity);

    const [userData] = await db
      .update(user)
      .set(updateData)
      .where(eq(user.id, userEntity.id))
      .returning();

    // ✅ Use mapper instance to convert database data back to entity
    return userMapper.toEntity({
      id: userData.id,
      email: userData.email,
      name: userData.name,
      createdAt: userData.createdAt,
      updatedAt: userData.updatedAt,
    });
  }

  async delete(id: UserId): Promise<void> {
    await db.delete(user).where(eq(user.id, id));
  }
}
