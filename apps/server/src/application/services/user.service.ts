import { Builder } from 'builder-pattern';
import {
  User,
  type UserData,
  type UserId,
} from '../../domain/entities/user.entity';
import type { UserRepository } from '../../domain/repositories/user.repository';

export class UserService {
  private readonly userRepository: UserRepository;

  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
  }

  async createUser(email: string, name: string): Promise<User> {
    // ✅ Application layer creates entities using builder pattern
    const userData = Builder<UserData>()
      .id(crypto.randomUUID())
      .email(email)
      .name(name)
      .createdAt(new Date())
      .updatedAt(new Date())
      .build();

    const user = new User(userData);

    // Validate business rules
    if (!user.isValid()) {
      throw new Error('Invalid user data');
    }

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Save to repository
    return await this.userRepository.create(user);
  }

  async getUserById(id: UserId): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  async updateUserName(id: UserId, newName: string): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }

    // ✅ Entity handles its own updates
    const updatedUser = user.updateName(newName);

    if (!updatedUser.isValid()) {
      throw new Error('Invalid user data');
    }

    return await this.userRepository.update(updatedUser);
  }

  async updateUserEmail(id: UserId, newEmail: string): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }

    // Check if email is already taken
    const existingUser = await this.userRepository.findByEmail(newEmail);
    if (existingUser && existingUser.id !== id) {
      throw new Error('Email already in use');
    }

    // ✅ Entity handles its own updates
    const updatedUser = user.updateEmail(newEmail);

    if (!updatedUser.isValid()) {
      throw new Error('Invalid user data');
    }

    return await this.userRepository.update(updatedUser);
  }

  async deleteUser(id: UserId): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }

    await this.userRepository.delete(id);
  }
}
