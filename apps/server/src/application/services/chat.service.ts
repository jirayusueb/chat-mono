import type { MessageRepository } from '../../domain/repositories/message.repository';
import type { RoomRepository } from '../../domain/repositories/room.repository';
import { DrizzleMessageRepository } from '../../infrastructure/repositories/message.repository';
import { DrizzleRoomRepository } from '../../infrastructure/repositories/room.repository';
import {
  type CreateRoomRequest,
  type CreateRoomResponse,
  createRoomUseCase,
} from '../usecases/create-room.use-case';
import {
  type GetMessagesRequest,
  type GetMessagesResponse,
  getMessagesUseCase,
} from '../usecases/get-messages.use-case';
import {
  type GetRoomsResponse,
  getRoomsUseCase,
} from '../usecases/get-rooms.use-case';
import {
  type SendMessageRequest,
  type SendMessageResponse,
  sendMessageUseCase,
} from '../usecases/send-message.use-case';

export class ChatService {
  private readonly messageRepository: MessageRepository;
  private readonly roomRepository: RoomRepository;

  constructor(
    messageRepository: MessageRepository = new DrizzleMessageRepository(),
    roomRepository: RoomRepository = new DrizzleRoomRepository()
  ) {
    this.messageRepository = messageRepository;
    this.roomRepository = roomRepository;
    console.log('ChatService initialized');
  }

  // Room operations
  async createRoom(request: CreateRoomRequest): Promise<CreateRoomResponse> {
    console.log('Creating new room:', request.name);

    const result = await createRoomUseCase(request, this.roomRepository);

    return result.match({
      ok: (room) => {
        console.log('Room created successfully:', {
          roomId: room.id,
          roomName: room.name,
        });
        return room;
      },
      err: (error) => {
        console.error('Failed to create room:', error.message);
        throw error;
      },
    });
  }

  async getRooms(): Promise<GetRoomsResponse[]> {
    console.log('Fetching all rooms');

    const result = await getRoomsUseCase(this.roomRepository);

    return result.match({
      ok: (rooms) => {
        console.log('Rooms fetched successfully:', { count: rooms.length });
        return rooms;
      },
      err: (error) => {
        console.error('Failed to get rooms:', error.message);
        throw error;
      },
    });
  }

  async getRoomById(roomId: string): Promise<GetRoomsResponse | null> {
    console.log('Fetching room by ID:', roomId);

    const result = await this.getRooms();
    const room = result.find((r) => r.id === roomId) || null;

    if (room) {
      console.log('Room found:', roomId);
    } else {
      console.log('Room not found:', roomId);
    }

    return room;
  }

  // Message operations
  async getMessages(
    request: GetMessagesRequest
  ): Promise<GetMessagesResponse[]> {
    console.log('Fetching messages for room:', request.roomId);

    const result = await getMessagesUseCase(request, this.messageRepository);

    return result.match({
      ok: (messages) => {
        console.log('Messages fetched successfully:', {
          roomId: request.roomId,
          count: messages.length,
        });
        return messages;
      },
      err: (error) => {
        console.error('Failed to get messages:', {
          roomId: request.roomId,
          error: error.message,
        });
        throw error;
      },
    });
  }

  async sendMessage(request: SendMessageRequest): Promise<SendMessageResponse> {
    console.log('Sending message:', {
      roomId: request.roomId,
      userId: request.userId,
    });

    const result = await sendMessageUseCase(
      request,
      this.messageRepository,
      this.roomRepository
    );

    return result.match({
      ok: (sentMessage) => {
        console.log('Message sent successfully:', {
          messageId: sentMessage.id,
          roomId: request.roomId,
          userId: request.userId,
        });
        return sentMessage;
      },
      err: (error) => {
        console.error('Failed to send message:', {
          roomId: request.roomId,
          userId: request.userId,
          error: error.message,
        });
        throw error;
      },
    });
  }
}

// Default service instance
export const chatService = new ChatService();
