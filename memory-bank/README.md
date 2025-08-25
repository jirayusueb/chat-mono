# Memory Bank

This directory contains comprehensive documentation for the chat-mono project, providing context, patterns, and progress tracking for development.

## Documentation Structure

### Core Documentation

- **[project-brief.md](./project-brief.md)** - High-level project overview, objectives, and current status
- **[tech-context.md](./tech-context.md)** - Technology stack, dependencies, and development environment
- **[folder-structure.md](./folder-structure.md)** - Detailed project structure and architectural organization
- **[system-patterns.md](./system-patterns.md)** - Design patterns, architectural principles, and implementation details

### Progress Tracking

- **[progress.md](./progress.md)** - Current project status, completed features, and remaining work
- **[active-context.md](./active-context.md)** - Current focus areas and recent changes

### Product Context

- **[product-context.md](./product-context.md)** - Product vision, user experience goals, and feature requirements

## Recent Updates (Latest)

### AI Integration Features Added 🆕

The project has been enhanced with comprehensive AI integration capabilities:

#### New Dependencies

- **Frontend**: Assistant UI 0.10.43, AI SDK 1.0.4, React Markdown 0.10.9
- **Backend**: Vercel AI SDK 5.0.22, Ollama AI Provider 1.2.0, async 3.2.6

#### New Components

- **Assistant UI Components**: Complete AI chat interface components
  - `thread.tsx` - Main AI chat interface
  - `thread-list.tsx` - AI conversation threads
  - `markdown-text.tsx` - Rich text rendering
  - `tool-fallback.tsx` - Tool error handling
  - `tooltip-icon-button.tsx` - Interactive buttons

#### New Features

- **Streaming AI Responses**: Real-time AI chat with streaming responses
- **Local AI Integration**: Ollama provider for local AI model processing
- **Markdown Rendering**: Rich text rendering for AI responses
- **Tool Integration**: Support for AI tool calls and responses
- **Thread Management**: AI conversation thread management

#### Architecture Updates

- **AI Configuration Pattern**: Centralized AI provider configuration
- **Streaming Response Pattern**: Real-time AI response streaming
- **AI Component Pattern**: Modular AI interface components
- **AI Error Handling**: Graceful handling of AI service failures

## Key Architectural Principles

### Clean Architecture

- **Domain Layer**: Core business logic and entities
- **Application Layer**: Application logic and orchestration
- **Infrastructure Layer**: External concerns and implementations

### AI Integration

- **Modular Design**: AI components are separate and extensible
- **Streaming Support**: Real-time AI response streaming
- **Provider Flexibility**: Support for multiple AI providers
- **Tool Integration**: Extensible AI tool system

## Development Workflow

### Adding New Features

1. **Domain Layer**: Define entities and repository interfaces
2. **Application Layer**: Create use cases and mappers
3. **Infrastructure Layer**: Implement repositories and routers
4. **Web Layer**: Add UI components and pages
5. **AI Integration**: Add AI components and services

### Code Quality

- **Linting**: `npx biome check src/`
- **Type Checking**: `bun run check-types`
- **Build**: `bun run build`
- **Formatting**: `npx biome format --write src/`

## Current Status

### ✅ Completed

- **Clean Architecture**: Complete implementation with proper layer separation
- **Domain-Driven Design**: Entities, repositories, and domain services
- **Type Safety**: 100% TypeScript coverage
- **Code Quality**: All linting checks pass
- **AI Integration**: Complete AI chat interface with streaming responses
- **Assistant UI**: Pre-built AI chat components
- **Markdown Rendering**: Rich text rendering for AI responses

### 🔄 In Progress

- **Testing Infrastructure**: Setting up comprehensive testing
- **AI Room Management**: AI-specific room handling
- **Real-time Features**: WebSocket support

### ⏳ Planned

- **Enhanced Features**: Message reactions, file uploads
- **Performance Optimization**: Caching and database optimization
- **Production Deployment**: Production-ready configuration

## Quick Reference

### Key Commands

```bash
# Development
bun run dev              # Start all apps
bun run dev:web          # Start web app only
bun run dev:server       # Start server only

# Database
bun run db:push          # Push schema changes
bun run db:studio        # Open database studio

# Code Quality
bun run check            # Biome check and format
bun run check-types      # TypeScript type checking
```

### Technology Stack

- **Backend**: Elysia + oRPC + Drizzle ORM + SQLite + AI SDK
- **Frontend**: Next.js 15 + React 19 + shadcn/ui + Tailwind CSS + Assistant UI
- **Build Tools**: Bun + Turborepo + tsdown
- **Code Quality**: Biome + Ultracite + TypeScript
- **AI Integration**: Vercel AI SDK + Ollama + Assistant UI

## Contributing

When updating this memory bank:

1. **Update relevant files** based on the type of change
2. **Maintain consistency** across all documentation files
3. **Use clear formatting** with proper markdown structure
4. **Include examples** where appropriate
5. **Update status indicators** (✅ 🔄 ⏳) as needed

## File Maintenance

This memory bank should be updated whenever:

- New features are added
- Architecture changes are made
- Dependencies are updated
- Project status changes
- New patterns are implemented
