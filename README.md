# Chat Mono

A modern chat application built with Better-T-Stack, featuring Ollama integration with Typhoon2.1-Gemma3-4B Thai language model and LangGraph for advanced conversational AI.

## Features

- 💬 **Real-time Chat**: WebSocket-based real-time messaging
- 🔐 **Authentication**: Secure user authentication and authorization
- 🗄️ **Database**: SQLite with Drizzle ORM for data persistence
- 🎨 **Modern UI**: Beautiful, responsive interface with dark/light mode
- 🤖 **AI Integration**: Ollama with Typhoon2.1-Gemma3-4B Thai language model
- 🧠 **LangGraph**: Advanced conversation workflows with tool integration
- 🐳 **Docker**: Containerized deployment with Docker Compose

## Tech Stack

### Backend

- **Framework**: Elysia (Bun)
- **Database**: SQLite with Drizzle ORM
- **Authentication**: Lucia Auth
- **API**: oRPC for type-safe client-server communication

### Frontend

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: React hooks and context
- **Real-time**: WebSocket connections

### AI Services

- **Model**: Typhoon2.1-Gemma3-4B (Thai language model)
- **Runtime**: Ollama for local model inference
- **Workflow**: LangGraph for conversation orchestration
- **Tools**: Calculator and search integration

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/) (v1.0.0 or higher)
- [Docker](https://docker.com/) and Docker Compose
- Node.js 18+ (for some development tools)

### 1. Clone and Install

```bash
git clone <repository-url>
cd chat-mono
bun install
```

### 2. Setup Database

```bash
# Push the database schema
bun run db:push

# (Optional) Open database studio
bun run db:studio
```

### 3. Setup AI Services

```bash
# Setup Ollama and LangGraph with Typhoon2.1-Gemma3-4B
bun run ollama:setup
```

### 4. Start Development

```bash
# Start all services (web, server, AI)
bun run dev

# Or start individual services
bun run dev:web      # Frontend only
bun run dev:server   # Backend only
bun run ai:start     # AI services only
```

## Project Structure

```
chat-mono/
├── apps/
│   ├── server/          # Backend API (Elysia)
│   └── web/             # Frontend (Next.js)
├── langgraph/           # LangGraph AI service
├── docker-compose.yml   # AI services orchestration
├── setup-ollama.sh      # AI setup script
└── package.json         # Root package with scripts
```

## Available Scripts

### Development

- `bun run dev` - Start all apps in development mode
- `bun run dev:web` - Start only the web app
- `bun run dev:server` - Start only the server

### Database

- `bun run db:push` - Push schema changes to database
- `bun run db:studio` - Open database studio
- `bun run db:generate` - Generate Drizzle files
- `bun run db:migrate` - Run database migrations

### AI Services

- `bun run ollama:setup` - Setup Ollama with Typhoon2.1-Gemma3-4B
- `bun run ai:start` - Start all AI services
- `bun run ai:stop` - Stop all AI services
- `bun run ai:logs` - View AI service logs

### Code Quality

- `bun run lint` - Run linting
- `bun run format` - Format code
- `bun run type-check` - Check TypeScript types

## AI Integration

### Typhoon2.1-Gemma3-4B Model

This project integrates the [Typhoon2.1-Gemma3-4B](https://huggingface.co/scb10x/typhoon2.1-gemma3-4b-gguf) Thai language model:

- **Parameters**: 4 billion
- **Context Length**: 128K tokens
- **Language**: Thai (with English support)
- **License**: Gemma license

### LangGraph Workflow

The AI service uses LangGraph for advanced conversation management:

1. **Thinking Node**: Analyzes user input and routes to appropriate tools
2. **Calculator Node**: Handles mathematical calculations
3. **Search Node**: Performs web searches (extensible)
4. **Respond Node**: Generates responses using Typhoon2.1-Gemma3-4B

### API Endpoints

- `http://localhost:8001/` - Service information
- `http://localhost:8001/health` - Health check
- `http://localhost:8001/chat` - Chat endpoint
- `http://localhost:8001/docs` - API documentation

## Services

| Service   | Port  | Description           |
| --------- | ----- | --------------------- |
| Web App   | 3000  | Next.js frontend      |
| Server    | 3001  | Elysia backend API    |
| Ollama    | 11434 | Local model inference |
| LangGraph | 8001  | AI workflow service   |

## Development

### Adding Features

You can add additional features using the Better-T-Stack CLI:

```bash
bunx create-better-t-stack add
```

Available addons:

- **Documentation**: Starlight, Fumadocs
- **Linting**: Biome, Oxlint, Ultracite
- **Other**: Ruler, Turborepo, PWA, Tauri, Husky

### Environment Variables

Create `.env` files in the respective app directories:

```bash
# apps/server/.env
DATABASE_URL="file:./db.sqlite"
AUTH_SECRET="your-secret-here"

# apps/web/.env.local
NEXT_PUBLIC_API_URL="http://localhost:3001"
```

## Deployment

### Local with Docker

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f
```

### Production

1. Build the applications:

   ```bash
   bun run build
   ```

2. Deploy using your preferred platform (Vercel, Railway, etc.)

3. Set up the AI services on your server with Docker Compose

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License. The Typhoon2.1-Gemma3-4B model is licensed under the Gemma license.
