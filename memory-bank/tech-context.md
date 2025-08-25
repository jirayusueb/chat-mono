# Technical Context

## Technology Stack

### Core Technologies

- **Runtime**: Bun 1.2.12 (JavaScript runtime)
- **Package Manager**: Bun (built-in package manager)
- **Monorepo**: Turborepo with bun workspaces
- **Language**: TypeScript 5.8+

### Frontend Stack (apps/web)

- **Framework**: Next.js 15.3.0 with App Router
- **React**: 19.0.0 with React DOM 19.0.0
- **Styling**: Tailwind CSS v4.1.10
- **UI Components**: shadcn/ui with Radix UI primitives
- **State Management**: TanStack Query 5.80.5
- **Forms**: TanStack React Form 1.12.3
- **Validation**: Zod 4.0.2
- **Theming**: next-themes 0.4.6
- **Icons**: Lucide React 0.541.0
- **Notifications**: Sonner 2.0.7
- **AI Integration**: Assistant UI 0.10.43 + AI SDK 1.0.4
- **Markdown**: React Markdown 0.10.9

### Backend Stack (apps/server)

- **Framework**: Elysia 1.2.25
- **API**: oRPC 1.5.0 (type-safe RPC)
- **Database**: SQLite with @libsql/client 0.15.9
- **ORM**: Drizzle ORM 0.44.2
- **Authentication**: Better-Auth 1.3.4
- **CORS**: @elysiajs/cors 1.2.0
- **Validation**: Zod 4.0.2
- **AI Integration**: AI SDK 5.0.22 + Ollama AI Provider 1.2.0
- **Async Utilities**: async 3.2.6

### Development Tools

- **Linting/Formatting**: Biome 2.2.0 + Ultracite 5.2.4
- **Type Checking**: TypeScript 5.8+
- **Build Tool**: tsdown 0.12.9 for server compilation
- **Database Tools**: Drizzle Kit 0.31.2

## Architecture Patterns

### Monorepo Structure

```
chat-mono/
├── apps/
│   ├── web/          # Next.js frontend
│   └── server/       # Elysia backend
├── packages/         # Shared packages (future)
└── turbo.json        # Turborepo configuration
```

### API Communication

- **oRPC**: Type-safe RPC between frontend and backend
- **TanStack Query**: Client-side state management and caching
- **Zod**: Runtime validation and type inference

### Database Layer

- **Drizzle ORM**: Type-safe database operations
- **SQLite**: Local development database
- **Schema-first**: Database schema defined in TypeScript

### AI Integration

- **Assistant UI**: React components for AI chat interfaces
- **AI SDK**: Vercel AI SDK for streaming responses
- **Ollama Provider**: Local AI model integration
- **Streaming**: Real-time AI response streaming

## Development Environment

### Prerequisites

- Bun 1.2.12 or later
- Node.js 18+ (for some tooling)

### Key Commands

```bash
# Development
bun run dev              # Start all apps
bun run dev:web          # Start web app only
bun run dev:server       # Start server only

# Database
bun run db:push          # Push schema changes
bun run db:studio        # Open database studio
bun run db:generate      # Generate migrations
bun run db:migrate       # Run migrations

# Code Quality
bun run check            # Biome check and format
bun run check-types      # TypeScript type checking
```

## Configuration Files

- `bts.jsonc`: Better-T-Stack configuration
- `turbo.json`: Turborepo build pipeline
- `biome.json`: Biome linting/formatting rules
- `bunfig.toml`: Bun configuration
- `tsconfig.json`: TypeScript configuration

## New Features Added

### AI Chat Integration

- **Assistant UI Components**: Pre-built React components for AI chat interfaces
- **Streaming Responses**: Real-time AI response streaming
- **Markdown Rendering**: Rich text rendering for AI responses
- **Tool Integration**: Support for AI tool calls and responses
- **Thread Management**: AI conversation thread management

### Enhanced UI Components

- **Assistant UI**: Specialized components for AI interactions
- **Tool Fallback**: Graceful handling of unsupported AI tools
- **Markdown Text**: Rich text rendering with syntax highlighting
- **Thread List**: AI conversation thread management
- **Thread Component**: Main AI chat interface

### Backend AI Support

- **AI SDK Integration**: Vercel AI SDK for streaming responses
- **Ollama Provider**: Local AI model integration
- **Async Utilities**: Enhanced async operation support
- **Streaming Endpoints**: Real-time AI response endpoints
