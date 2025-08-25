# Folder Structure

## Project Overview

The chat-mono project follows a **Clean Architecture** structure with **Domain-Driven Design** principles, organized into distinct layers with clear separation of concerns. **AI integration features have been added** with Assistant UI components and streaming capabilities.

## Root Structure

```
chat-mono/
├── apps/
│   ├── server/           # Backend server (Elysia + oRPC + AI)
│   └── web/              # Frontend app (Next.js + React + AI)
├── memory-bank/          # Project documentation and context
├── .cursor/              # Cursor IDE configuration
├── .ruler/               # Ruler configuration
├── .vscode/              # VS Code configuration
├── biome.json            # Biome linting and formatting config
├── bts.jsonc             # Better-T-Stack configuration
├── bun.lock              # Bun lock file
├── bunfig.toml           # Bun configuration
├── package.json          # Root package.json
├── README.md             # Project documentation
├── tsconfig.json         # Root TypeScript configuration
└── turbo.json            # Turborepo configuration
```

## Server Application Structure

### Clean Architecture Layers

```
apps/server/src/
├── domain/               # Core business logic (innermost layer)
│   ├── entities/         # Domain entities with business logic
│   │   ├── user.entity.ts
│   │   ├── room.entity.ts
│   │   └── message.entity.ts
│   ├── repositories/     # Repository interfaces (contracts)
│   │   ├── user.repository.ts
│   │   ├── room.repository.ts
│   │   └── message.repository.ts
│   └── services/         # Domain services
│       └── ai.service.ts
├── application/          # Application logic (middle layer)
│   ├── mappers/          # Data transformation layer
│   │   ├── base.mapper.ts
│   │   ├── user.mapper.ts
│   │   ├── room.mapper.ts
│   │   └── message.mapper.ts
│   ├── services/         # Application services (orchestration)
│   │   ├── chat.service.ts
│   │   └── user.service.ts
│   └── usecases/         # Application use cases
│       ├── create-room.use-case.ts
│       ├── get-rooms.use-case.ts
│       ├── send-message.use-case.ts
│       └── get-messages.use-case.ts
├── infrastructure/       # External concerns (outermost layer)
│   ├── routers/          # HTTP API endpoints
│   │   ├── chat.router.ts
│   │   └── ai.router.ts  # AI streaming endpoints
│   ├── repositories/     # Repository implementations
│   │   ├── user.repository.ts
│   │   ├── room.repository.ts
│   │   └── message.repository.ts
│   └── schema/           # Database schemas
│       ├── auth.schema.ts
│       └── chat.schema.ts
├── lib/                  # Shared utilities and configurations
│   ├── auth.ts           # Authentication configuration
│   ├── context.ts        # Request context
│   ├── orpc.ts           # oRPC configuration
│   └── ai.ts             # AI configuration and providers
├── routers/              # Main router index
│   └── index.ts
├── utils/                # Utility functions
│   └── result.ts         # Result pattern implementation
└── index.ts              # Application entry point
```

## Web Application Structure

```
apps/web/src/
├── app/                  # Next.js App Router
│   ├── dashboard/        # Dashboard pages
│   │   └── page.tsx
│   ├── login/           # Authentication pages
│   │   └── page.tsx
│   ├── favicon.ico
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/          # React components
│   ├── ui/              # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── ...
│   ├── assistant-ui/    # AI chat interface components 🆕
│   │   ├── thread.tsx           # Main AI chat interface
│   │   ├── thread-list.tsx      # AI conversation threads
│   │   ├── markdown-text.tsx    # Rich text rendering
│   │   ├── tool-fallback.tsx    # Tool error handling
│   │   └── tooltip-icon-button.tsx # Interactive buttons
│   ├── header.tsx
│   ├── loader.tsx
│   ├── mode-toggle.tsx
│   ├── providers.tsx
│   ├── sign-in-form.tsx
│   ├── sign-up-form.tsx
│   ├── theme-provider.tsx
│   └── user-menu.tsx
├── lib/                 # Client-side utilities
│   ├── auth-client.ts
│   ├── utils.ts
│   └── ai-client.ts     # AI client configuration 🆕
├── utils/               # API utilities
│   ├── orpc.ts
│   └── ai.ts            # AI utilities and hooks 🆕
├── hooks/               # Custom React hooks
│   ├── use-mobile.ts
│   ├── use-toast.ts
│   └── use-ai.ts        # AI-related hooks 🆕
├── types/               # TypeScript type definitions
│   ├── ai.ts            # AI-related types 🆕
│   └── ...
├── index.css            # Global styles
└── ...
```

## Detailed Layer Breakdown

### 1. Domain Layer (`src/domain/`)

**Purpose**: Core business logic and domain entities

#### Entities (`src/domain/entities/`)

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

#### Repository Interfaces (`src/domain/repositories/`)

```typescript
// Abstract contracts for data access
export type UserRepository = {
  create(user: User): Promise<User>;
  findById(id: UserId): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  update(user: User): Promise<User>;
  delete(id: UserId): Promise<void>;
};
```

#### Domain Services (`src/domain/services/`)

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

**Purpose**: Application logic and orchestration

#### Mappers (`src/application/mappers/`)

```typescript
// Data transformation between layers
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

#### Application Services (`src/application/services/`)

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

#### Use Cases (`src/application/usecases/`)

```typescript
// Application-specific workflows
export async function createRoomUseCase(
  request: CreateRoomRequest,
  roomRepository: RoomRepository
): Promise<Result<CreateRoomResponse, Error>> {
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

### 3. Infrastructure Layer (`src/infrastructure/`)

**Purpose**: External concerns and implementations

#### Routers (`src/infrastructure/routers/`)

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

#### Repository Implementations (`src/infrastructure/repositories/`)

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

#### Database Schema (`src/infrastructure/schema/`)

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

## AI Integration Structure 🆕

### Assistant UI Components (`apps/web/src/components/assistant-ui/`)

```
assistant-ui/
├── thread.tsx              # Main AI chat interface
├── thread-list.tsx         # AI conversation threads
├── markdown-text.tsx       # Rich text rendering
├── tool-fallback.tsx       # Tool error handling
└── tooltip-icon-button.tsx # Interactive buttons
```

### AI Configuration (`apps/server/src/lib/ai.ts`)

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

### AI Client (`apps/web/src/lib/ai-client.ts`)

```typescript
// AI client configuration
export const aiClient = createAI({
  actions: {
    // Client-side AI actions
  },
  providers: [
    // AI providers
  ],
});
```

## Key Architectural Principles

### 1. Dependency Direction

```
Infrastructure → Application → Domain
     ↑              ↑           ↑
   External    Business Logic  Core
```

### 2. Import Structure

- **Infrastructure** can import from **Application** and **Domain**
- **Application** can import from **Domain** only
- **Domain** has no external dependencies

### 3. File Naming Conventions

- **Entities**: `{name}.entity.ts`
- **Repositories**: `{name}.repository.ts`
- **Use Cases**: `{action}-{entity}.use-case.ts`
- **Mappers**: `{name}.mapper.ts`
- **Services**: `{name}.service.ts`
- **AI Components**: `{name}.tsx` (in assistant-ui/)

### 4. Layer Responsibilities

#### Domain Layer

- **Entities**: Business objects with behavior
- **Repository Interfaces**: Data access contracts
- **Domain Services**: Domain-specific business logic

#### Application Layer

- **Use Cases**: Application-specific workflows
- **Application Services**: Service orchestration
- **Mappers**: Data transformation

#### Infrastructure Layer

- **Repository Implementations**: Concrete data access
- **Routers**: HTTP API endpoints
- **Database Schema**: Data persistence definitions
- **AI Providers**: AI service integrations

## Configuration Files

### Root Level

- `biome.json`: Linting and formatting configuration
- `bts.jsonc`: Better-T-Stack project configuration
- `turbo.json`: Turborepo build configuration
- `tsconfig.json`: TypeScript configuration

### Server Level

- `drizzle.config.ts`: Database migration configuration
- `package.json`: Server dependencies and scripts

### Web Level

- `next.config.ts`: Next.js configuration
- `components.json`: shadcn/ui configuration
- `postcss.config.mjs`: PostCSS configuration
- `tailwind.config.ts`: Tailwind CSS configuration

## Development Workflow

### 1. Adding New Features

1. **Domain Layer**: Define entities and repository interfaces
2. **Application Layer**: Create use cases and mappers
3. **Infrastructure Layer**: Implement repositories and routers
4. **Web Layer**: Add UI components and pages
5. **AI Integration**: Add AI components and services

### 2. File Organization

- Keep related files together in appropriate layers
- Use consistent naming conventions
- Maintain clear separation of concerns
- Organize AI components in dedicated directories

### 3. Import Management

- Follow dependency direction strictly
- Use relative imports within layers
- Avoid circular dependencies
- Import AI components from assistant-ui directory

## Benefits of This Structure

### 1. Maintainability

- Clear separation of concerns
- Easy to locate and modify specific functionality
- Consistent patterns throughout the codebase
- Dedicated AI component organization

### 2. Testability

- Each layer can be tested independently
- Clear interfaces for mocking
- Isolated business logic
- AI components can be tested separately

### 3. Scalability

- Easy to add new features
- Clear boundaries for team collaboration
- Modular architecture supports growth
- AI integration is modular and extensible

### 4. Flexibility

- Easy to swap implementations
- Technology-agnostic domain layer
- Clear dependency management
- Multiple AI providers supported
