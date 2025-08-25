# System Patterns

## Architecture Overview

The chat-mono project implements **Clean Architecture** with **Domain-Driven Design** principles, organized into distinct layers with clear separation of concerns and proper dependency direction. **AI integration patterns have been added** for streaming responses and intelligent chat capabilities.

## Layer Architecture

### 1. Domain Layer (`src/domain/`)

**Core business logic and entities**

#### Entities

```typescript
// Domain entities with business logic
export class User {
  constructor(private readonly data: UserData) {}

  updateName(name: string): User {
    return new User({ ...this.toData(), name, updatedAt: new Date() });
  }

  isValid(): boolean {
    return this.email.length > 0 && this.name.length > 0;
  }
}
```

#### Repository Interfaces

```typescript
// Abstract repository contracts
export type UserRepository = {
  create(user: User): Promise<User>;
  findById(id: UserId): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  update(user: User): Promise<User>;
  delete(id: UserId): Promise<void>;
};
```

#### Domain Services

```typescript
// Domain-specific business logic
export type AIService = {
  generateStreamingResponse(
    messages: Message[],
    systemPrompt?: string
  ): Promise<ReadableStream>;
};
```

### 2. Application Layer (`src/application/`)

**Application logic and orchestration**

#### Use Cases

```typescript
// Application-specific workflows
export async function createRoomUseCase(
  request: CreateRoomRequest,
  roomRepository: RoomRepository
): Promise<Result<CreateRoomResponse, Error>> {
  // Business logic implementation
  const roomData = Builder<RoomData>()
    .id(nanoid())
    .name(request.name)
    .description(request.description)
    .createdBy(request.createdBy)
    .createdAt(new Date())
    .updatedAt(new Date())
    .build();

  const room = new Room(roomData);

  if (!room.isValid()) {
    return err(new Error("Invalid room data"));
  }

  const result = await safeAsync(
    roomRepository.create(room),
    () => new Error("Failed to create room")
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
```

#### Application Services

```typescript
// Service orchestration
export class ChatService {
  constructor(
    private readonly messageRepository: MessageRepository = new DrizzleMessageRepository(),
    private readonly roomRepository: RoomRepository = new DrizzleRoomRepository()
  ) {}

  async createRoom(request: CreateRoomRequest): Promise<CreateRoomResponse> {
    const result = await createRoomUseCase(request, this.roomRepository);
    if (result.isErr()) {
      throw result.unwrapErr();
    }
    return result.unwrap();
  }
}
```

#### Mappers

```typescript
// Data transformation layer
export const userMapper = createBaseMapper<User, DatabaseUser>({
  toEntity: (data) =>
    new User({
      id: data.id,
      email: data.email,
      name: data.name,
      createdAt: new Date(data.createdAt),
      updatedAt: new Date(data.updatedAt),
    }),
  toDatabase: (entity) => ({
    id: entity.id,
    email: entity.email,
    name: entity.name,
    createdAt: entity.createdAt.getTime(),
    updatedAt: entity.updatedAt.getTime(),
  }),
});
```

### 3. Infrastructure Layer (`src/infrastructure/`)

**External concerns and implementations**

#### Repository Implementations

```typescript
// Concrete repository implementations
export class DrizzleUserRepository implements UserRepository {
  async create(user: User): Promise<User> {
    const userData = userMapper.toDatabase(user);
    const [createdUser] = await db.insert(user).values(userData).returning();
    return userMapper.toEntity(createdUser);
  }
}
```

#### Database Schema

```typescript
// Drizzle ORM schema definitions
export const user = sqliteTable("user", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
});
```

#### Routers

```typescript
// HTTP API endpoints
export const chatRouter = o.router({
  createRoom: protectedProcedure
    .input(createRoomSchema)
    .handler(async ({ input, ctx }) => {
      return await chatService.createRoom({
        name: input.name,
        description: input.description,
        createdBy: ctx.user.id,
      });
    }),
});

// AI streaming endpoints 🆕
export const aiRouter = o.router({
  chat: protectedProcedure.input(chatSchema).handler(async ({ input, ctx }) => {
    return await aiService.generateStreamingResponse(
      input.messages,
      input.systemPrompt
    );
  }),
});
```

## AI Integration Patterns 🆕

### 1. AI Configuration Pattern

**Centralized AI provider configuration**

```typescript
// AI provider configuration
export const ai = createAI({
  actions: {
    // AI actions and tools
  },
  providers: [
    ollama({
      model: "llama3.2",
      baseUrl: "http://localhost:11434",
    }),
  ],
});
```

### 2. Streaming Response Pattern

**Real-time AI response streaming**

```typescript
// Streaming AI responses
export async function generateStreamingResponse(
  messages: Message[],
  systemPrompt?: string
): Promise<ReadableStream> {
  const stream = await ai.chat({
    messages: messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    })),
    system: systemPrompt,
  });

  return stream;
}
```

### 3. Assistant UI Component Pattern

**Pre-built AI chat interface components**

```typescript
// Main AI chat interface
export function Thread() {
  return (
    <AssistantUI
      apiKey={process.env.OPENAI_API_KEY}
      threadId={threadId}
      onMessage={handleMessage}
    >
      <ThreadList />
      <ThreadInput />
    </AssistantUI>
  );
}
```

### 4. Tool Integration Pattern

**AI tool calls and responses**

```typescript
// AI tool integration
export const aiTools = {
  search: {
    description: "Search for information",
    parameters: z.object({
      query: z.string(),
    }),
    execute: async ({ query }) => {
      // Tool implementation
      return { results: [] };
    },
  },
};
```

### 5. Markdown Rendering Pattern

**Rich text rendering for AI responses**

```typescript
// Markdown text component
export function MarkdownText({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code: ({ node, inline, className, children, ...props }) => {
          return (
            <code
              className={cn("rounded bg-muted px-1 py-0.5", className)}
              {...props}
            >
              {children}
            </code>
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
```

## Key Design Patterns

### 1. Builder Pattern

**Flexible entity creation with type safety**

```typescript
// Using builder-pattern npm package
const userData = Builder<UserData>()
  .id(crypto.randomUUID())
  .email(email)
  .name(name)
  .createdAt(new Date())
  .updatedAt(new Date())
  .build();

const user = new User(userData);
```

### 2. Result Pattern

**Functional error handling**

```typescript
// Success case
const result = await safeAsync(
  repository.create(entity),
  () => new Error("Operation failed")
);

if (result.isErr()) {
  return err(result.unwrapErr());
}

return ok(result.unwrap());
```

### 3. Repository Pattern

**Data access abstraction**

```typescript
// Interface in domain layer
export type MessageRepository = {
  create(message: Message): Promise<Message>;
  findById(id: MessageId): Promise<Message | null>;
  findByRoomId(roomId: RoomId): Promise<Message[]>;
  update(message: Message): Promise<Message>;
  delete(id: MessageId): Promise<void>;
};

// Implementation in infrastructure layer
export class DrizzleMessageRepository implements MessageRepository {
  // Concrete implementation using Drizzle ORM
}
```

### 4. Mapper Pattern

**Data transformation layer**

```typescript
// Clean separation between domain and database models
export const messageMapper = createBaseMapper<Message, DatabaseMessage>({
  toEntity: (data) =>
    new Message({
      id: data.id,
      content: data.content,
      roomId: data.roomId,
      userId: data.userId,
      createdAt: new Date(data.createdAt),
      updatedAt: new Date(data.updatedAt),
    }),
  toDatabase: (entity) => ({
    id: entity.id,
    content: entity.content,
    roomId: entity.roomId,
    userId: entity.userId,
    createdAt: entity.createdAt.getTime(),
    updatedAt: entity.updatedAt.getTime(),
  }),
});
```

### 5. Use Case Pattern

**Application-specific business logic**

```typescript
// Single responsibility for each use case
export async function sendMessageUseCase(
  request: SendMessageRequest,
  messageRepository: MessageRepository,
  roomRepository: RoomRepository
): Promise<Result<SendMessageResponse, Error>> {
  // 1. Validate input
  // 2. Create domain entity
  // 3. Apply business rules
  // 4. Persist data
  // 5. Return result
}
```

### 6. AI Component Pattern 🆕

**Modular AI interface components**

```typescript
// AI component composition
export function AIChatInterface() {
  return (
    <div className="ai-chat-container">
      <ThreadList />
      <Thread />
      <ToolFallback />
    </div>
  );
}
```

## Dependency Direction

### Clean Architecture Dependencies

```
Infrastructure → Application → Domain
     ↑              ↑           ↑
   External    Business Logic  Core
```

### Import Structure

```typescript
// Infrastructure can import from Application and Domain
import { ChatService } from "../../application/services/chat.service";
import type { MessageRepository } from "../../domain/repositories/message.repository";

// Application can import from Domain only
import type { Message } from "../../domain/entities/message.entity";

// Domain has no external dependencies
export class Message {
  // Pure domain logic
}
```

### AI Integration Dependencies 🆕

```typescript
// AI components import from shared libraries
import { AssistantUI } from "@assistant-ui/react";
import { createAI } from "ai";

// AI configuration imports providers
import { ollama } from "ollama-ai-provider";
```

## Error Handling Strategy

### Result Pattern Implementation

```typescript
// Functional error handling with type safety
export type Result<T, E = Error> = Ok<T> | Err<E>;

// Usage in use cases
const result = await safeAsync(
  repository.create(entity),
  () => new Error("Database operation failed")
);

if (result.isErr()) {
  return err(result.unwrapErr());
}

return ok(result.unwrap());
```

### Service Layer Error Propagation

```typescript
// Services unwrap results and throw errors
async createRoom(request: CreateRoomRequest): Promise<CreateRoomResponse> {
  const result = await createRoomUseCase(request, this.roomRepository);
  if (result.isErr()) {
    throw result.unwrapErr(); // Convert to exception for API layer
  }
  return result.unwrap();
}
```

### AI Error Handling 🆕

```typescript
// AI error handling with fallbacks
export function ToolFallback({ error }: { error: Error }) {
  return (
    <div className="tool-error">
      <p>Tool execution failed: {error.message}</p>
      <button onClick={retry}>Retry</button>
    </div>
  );
}
```

## Data Flow Patterns

### 1. Request Flow

```
HTTP Request → Router → Service → Use Case → Repository → Database
```

### 2. Response Flow

```
Database → Repository → Use Case → Service → Router → HTTP Response
```

### 3. Error Flow

```
Error → Use Case (Result) → Service (Exception) → Router (HTTP Error)
```

### 4. AI Request Flow 🆕

```
User Input → AI Component → AI Router → AI Service → AI Provider → Streaming Response
```

### 5. AI Response Flow 🆕

```
AI Provider → AI Service → AI Router → AI Component → Markdown Rendering → UI
```

## Testing Strategy

### Unit Testing

```typescript
// Test use cases in isolation
describe("createRoomUseCase", () => {
  it("should create room successfully", async () => {
    const mockRepository = createMockRoomRepository();
    const result = await createRoomUseCase(request, mockRepository);
    expect(result.isOk()).toBe(true);
  });
});
```

### Integration Testing

```typescript
// Test repository implementations
describe("DrizzleUserRepository", () => {
  it("should create user in database", async () => {
    const repository = new DrizzleUserRepository();
    const user = await repository.create(testUser);
    expect(user.id).toBeDefined();
  });
});
```

### AI Component Testing 🆕

```typescript
// Test AI components
describe("Thread Component", () => {
  it("should render AI chat interface", () => {
    render(<Thread />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });
});
```

## Performance Considerations

### 1. Database Optimization

- Use Drizzle ORM for type-safe queries
- Implement proper indexing
- Use connection pooling

### 2. Caching Strategy

- Cache frequently accessed data
- Implement cache invalidation
- Use Redis for distributed caching

### 3. Bundle Optimization

- Use tsdown for fast compilation
- Implement tree shaking
- Optimize import paths

### 4. AI Performance 🆕

- Streaming responses for real-time feedback
- Optimize AI model loading
- Implement response caching
- Use efficient tokenization

## Security Patterns

### 1. Authentication

```typescript
// Better-Auth integration
export const auth = betterAuth({
  database: drizzleAdapter(db, { user }),
  providers: [credentials()],
});
```

### 2. Authorization

```typescript
// Protected routes with middleware
export const protectedProcedure = o.procedure.use(requireAuth);
```

### 3. Input Validation

```typescript
// Zod schema validation
export const createRoomSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
});
```

### 4. AI Security 🆕

```typescript
// AI content filtering
export const aiSecurity = {
  contentFilter: (content: string) => {
    // Implement content filtering
    return sanitizeContent(content);
  },
  rateLimit: rateLimit({
    interval: 60000,
    uniqueTokenPerInterval: 500,
  }),
};
```

## Configuration Management

### Environment Variables

```typescript
// Centralized configuration
export const config = {
  database: {
    url: process.env.DATABASE_URL || "sqlite:./dev.db",
  },
  auth: {
    secret: process.env.AUTH_SECRET || "dev-secret",
  },
  ai: {
    provider: process.env.AI_PROVIDER || "ollama",
    model: process.env.AI_MODEL || "llama3.2",
    baseUrl: process.env.AI_BASE_URL || "http://localhost:11434",
  },
};
```

### Feature Flags

```typescript
// Feature toggle system
export const features = {
  aiChat: process.env.ENABLE_AI_CHAT === "true",
  realTime: process.env.ENABLE_REAL_TIME === "true",
  streaming: process.env.ENABLE_STREAMING === "true",
};
```
