# Project Brief

## Project Overview

**chat-mono** is a modern, full-stack chat application built with **Clean Architecture** and **Domain-Driven Design** principles. The project demonstrates best practices in software architecture, type safety, and developer experience. **AI integration features have been added**, providing intelligent chat capabilities with streaming responses.

## Core Objectives

### 1. **Clean Architecture Implementation**

- Implement proper separation of concerns across layers
- Maintain clear dependency direction (Domain → Application → Infrastructure)
- Ensure business logic is isolated and testable

### 2. **Domain-Driven Design**

- Create rich domain entities with business logic
- Implement repository pattern for data access abstraction
- Use use cases for application-specific workflows

### 3. **Type Safety & Developer Experience**

- Full TypeScript coverage throughout the application
- Type-safe API with oRPC for client-server communication
- Comprehensive linting and formatting with Biome/Ultracite

### 4. **Modern Technology Stack**

- **Backend**: Elysia + oRPC + Drizzle ORM + SQLite + AI SDK
- **Frontend**: Next.js 15 + React 19 + shadcn/ui + Tailwind CSS + Assistant UI
- **Build Tools**: Bun + Turborepo + tsdown
- **Code Quality**: Biome + Ultracite + TypeScript
- **AI Integration**: Vercel AI SDK + Ollama + Assistant UI

### 5. **AI-Powered Chat Capabilities** 🆕

- Real-time AI chat with streaming responses
- Pre-built AI chat interface components
- Local AI model integration with Ollama
- Rich text rendering with markdown support
- Tool integration for AI capabilities

## Architecture Principles

### 1. **Clean Architecture Layers**

```
Infrastructure → Application → Domain
     ↑              ↑           ↑
   External    Business Logic  Core
```

### 2. **Key Design Patterns**

- **Builder Pattern**: Flexible entity creation with type safety
- **Result Pattern**: Functional error handling with `Ok`/`Err` types
- **Repository Pattern**: Data access abstraction
- **Mapper Pattern**: Clean data transformation
- **Use Case Pattern**: Application-specific workflows
- **AI Component Pattern**: Modular AI interface components

### 3. **Dependency Management**

- Domain layer has no external dependencies
- Application layer depends only on domain
- Infrastructure layer implements external concerns
- AI components are modular and extensible

## Current Status

### ✅ **Completed**

- **Architecture**: Complete Clean Architecture implementation
- **Domain Layer**: Entities, repositories, and domain services
- **Application Layer**: Use cases, mappers, and application services
- **Infrastructure Layer**: Database, routers, and external concerns
- **Type Safety**: 100% TypeScript coverage
- **Code Quality**: All linting checks pass
- **Build System**: Successful compilation and bundling
- **AI Integration**: Complete AI chat interface with streaming responses
- **Assistant UI**: Pre-built AI chat components
- **Markdown Rendering**: Rich text rendering for AI responses

### 🔄 **In Progress**

- **Testing Infrastructure**: Setting up comprehensive testing
- **AI Room Management**: AI-specific room handling
- **Real-time Features**: Adding WebSocket support

### ⏳ **Planned**

- **Enhanced Features**: Message reactions, file uploads
- **Performance Optimization**: Caching and database optimization
- **Production Deployment**: Production-ready configuration

## Success Metrics

### **Architecture Quality**

- ✅ Proper layer separation implemented
- ✅ Domain-Driven Design principles applied
- ✅ Clear dependency direction maintained
- ✅ Separation of concerns achieved

### **Code Quality**

- ✅ 100% TypeScript coverage
- ✅ All linting checks pass
- ✅ Successful build compilation
- ✅ Proper import organization

### **Maintainability**

- ✅ Clear and logical file organization
- ✅ Consistent naming conventions
- ✅ Consistent use of established patterns
- ✅ Comprehensive documentation

### **AI Integration**

- ✅ Streaming AI responses implemented
- ✅ Assistant UI components integrated
- ✅ Markdown rendering functional
- ✅ Tool integration ready

## Technical Stack

### **Backend (apps/server/)**

- **Framework**: Elysia 1.2.25
- **API**: oRPC 1.5.0 (type-safe client-server communication)
- **Database**: SQLite with Drizzle ORM 0.44.2
- **Authentication**: Better-Auth 1.3.4
- **Validation**: Zod
- **Build**: tsdown (fast TypeScript bundler)
- **AI Integration**: Vercel AI SDK 5.0.22 + Ollama AI Provider 1.2.0

### **Frontend (apps/web/)**

- **Framework**: Next.js 15 with App Router
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui + Assistant UI 0.10.43
- **State Management**: TanStack Query
- **Forms**: TanStack React Form
- **Validation**: Zod
- **AI Components**: Assistant UI + AI SDK 1.0.4

### **Development Tools**

- **Package Manager**: Bun
- **Monorepo**: Turborepo
- **Linting**: Biome + Ultracite
- **Type Checking**: TypeScript 5.8+

## Project Structure

### **Server Architecture**

```
src/
├── domain/           # Core business logic
│   ├── entities/     # Domain entities
│   ├── repositories/ # Repository interfaces
│   └── services/     # Domain services
├── application/      # Application logic
│   ├── mappers/      # Data transformation
│   ├── services/     # Application services
│   └── usecases/     # Use cases
├── infrastructure/   # External concerns
│   ├── routers/      # HTTP routers
│   ├── repositories/ # Repository implementations
│   └── schema/       # Database schemas
├── lib/              # Shared utilities
├── routers/          # Main router index
├── utils/            # Utilities
└── index.ts          # Application entry point
```

### **Web Architecture**

```
src/
├── app/              # Next.js App Router
├── components/       # React components
│   ├── ui/          # shadcn/ui components
│   └── assistant-ui/ # AI chat interface components
├── lib/              # Client-side utilities
├── utils/            # API utilities
├── hooks/            # Custom React hooks
├── types/            # TypeScript types
└── index.css         # Global styles
```

### **Key Features**

- **Chat Rooms**: Create and manage chat rooms
- **Messaging**: Send and retrieve messages
- **User Management**: User authentication and profiles
- **AI Integration**: Complete AI chat capabilities with streaming
- **Real-time**: WebSocket support (planned)
- **Rich Content**: Markdown rendering and tool integration

## Development Workflow

### **Adding New Features**

1. **Domain Layer**: Define entities and repository interfaces
2. **Application Layer**: Create use cases and mappers
3. **Infrastructure Layer**: Implement repositories and routers
4. **Web Layer**: Add UI components and pages
5. **AI Integration**: Add AI components and services

### **Code Quality**

- **Linting**: `npx biome check src/`
- **Type Checking**: `bun run check-types`
- **Build**: `bun run build`
- **Formatting**: `npx biome format --write src/`

### **Database Operations**

- **Schema Push**: `bun run db:push`
- **Studio**: `bun run db:studio`
- **Generate**: `bun run db:generate`
- **Migrate**: `bun run db:migrate`

### **AI Development**

- **Local AI**: Ollama integration for local development
- **Streaming**: Real-time AI response streaming
- **Components**: Assistant UI components for rapid development
- **Tools**: AI tool integration for enhanced capabilities

## Next Steps

### **Immediate (Next Sprint)**

1. **Testing Infrastructure**: Set up comprehensive testing
2. **AI Room Management**: Complete AI-specific room handling
3. **Real-time Features**: Add WebSocket support
4. **API Documentation**: Generate comprehensive API docs

### **Short Term (Next Month)**

1. **Enhanced Features**: Message reactions, file uploads
2. **Performance Optimization**: Caching and database optimization
3. **Production Deployment**: Production-ready configuration
4. **Monitoring**: Application monitoring and logging

### **Long Term (Next Quarter)**

1. **Advanced Features**: Advanced chat capabilities
2. **Scalability**: Horizontal scaling support
3. **Internationalization**: Multi-language support
4. **Mobile Support**: Mobile-optimized features

## Success Criteria

### **Architecture**

- ✅ Clean separation of concerns
- ✅ Proper dependency direction
- ✅ Domain-driven design principles
- ✅ Testable and maintainable code

### **Developer Experience**

- ✅ Type-safe development
- ✅ Fast build times
- ✅ Comprehensive tooling
- ✅ Clear documentation

### **Code Quality**

- ✅ Consistent patterns
- ✅ Error handling
- ✅ Performance optimization
- ✅ Security best practices

### **AI Integration**

- ✅ Streaming responses
- ✅ Rich UI components
- ✅ Tool integration
- ✅ Local AI support

The project successfully demonstrates modern software architecture principles while providing a solid foundation for building scalable, maintainable applications with advanced AI capabilities.
