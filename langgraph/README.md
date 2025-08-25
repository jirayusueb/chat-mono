# Typhoon2.1-Gemma3-4B LangGraph Service

This service integrates the [Typhoon2.1-Gemma3-4B](https://huggingface.co/scb10x/typhoon2.1-gemma3-4b-gguf) Thai language model with LangGraph for advanced conversational AI capabilities.

## Features

- 🇹🇭 **Thai Language Support**: Powered by Typhoon2.1-Gemma3-4B, a 4B parameter Thai language model
- 🧠 **LangGraph Integration**: Stateful conversation management with workflow orchestration
- 🛠️ **Tool Integration**: Built-in calculator and search tools (extensible)
- 🔄 **Conversation Memory**: Maintains context across multiple interactions
- 🚀 **FastAPI Backend**: Modern, async API with automatic documentation

## Architecture

```
User Request → LangGraph Workflow → Tool Selection → Typhoon2.1-Gemma3-4B → Response
```

### Workflow Nodes

1. **Thinking Node**: Analyzes user input and decides which tools to use
2. **Calculator Node**: Handles mathematical calculations
3. **Search Node**: Performs web searches (placeholder implementation)
4. **Respond Node**: Generates final response using Typhoon2.1-Gemma3-4B

## Quick Start

### 1. Setup with Docker Compose

```bash
# Make the setup script executable
chmod +x setup-ollama.sh

# Run the setup script
./setup-ollama.sh
```

### 2. Manual Setup

```bash
# Start Ollama service
docker-compose up -d ollama

# Wait for Ollama to be ready, then pull the model
curl -X POST http://localhost:11434/api/pull -d '{
    "name": "typhoon2.1-gemma3-4b",
    "insecure": true
}'

# Start LangGraph service
docker-compose up -d langgraph
```

### 3. Test the API

```bash
# Health check
curl http://localhost:8001/health

# Send a chat message
curl -X POST http://localhost:8001/chat \
  -H 'Content-Type: application/json' \
  -d '{"message": "สวัสดีครับ คุณเป็นอย่างไรบ้าง?"}'

# Mathematical calculation
curl -X POST http://localhost:8001/chat \
  -H 'Content-Type: application/json' \
  -d '{"message": "ช่วยคำนวณ 15 + 27 ให้หน่อย"}'
```

## API Endpoints

### `GET /`

Returns service information and status.

### `GET /health`

Health check endpoint that verifies Ollama connectivity.

### `POST /chat`

Main chat endpoint for interacting with the model.

**Request Body:**

```json
{
  "message": "Your message here",
  "conversation_id": "optional-conversation-id"
}
```

**Response:**

```json
{
  "response": "Model response",
  "conversation_id": "conversation-id",
  "tools_used": ["calculator", "search"],
  "model": "typhoon2.1-gemma3-4b"
}
```

### `GET /models`

Lists available models in Ollama.

## Configuration

### Environment Variables

- `OLLAMA_BASE_URL`: Ollama service URL (default: `http://localhost:11434`)
- `PYTHONPATH`: Python path for the application

### Model Configuration

The Typhoon2.1-Gemma3-4B model is configured with:

- Temperature: 0.7
- Top-p: 0.9
- Repeat penalty: 1.1

## Development

### Local Development

```bash
# Install dependencies
pip install -r requirements.txt

# Run the service
python main.py
```

### Adding New Tools

1. Define a new tool function with the `@tool` decorator:

```python
@tool
def your_tool(param: str) -> str:
    """Description of what your tool does."""
    # Tool implementation
    return "Tool result"
```

2. Add a new node to handle the tool:

```python
def your_tool_node(state: AgentState) -> AgentState:
    # Tool logic
    return state
```

3. Update the graph in `build_graph()`:

```python
workflow.add_node("your_tool", your_tool_node)
workflow.add_edge("thinking", "your_tool")
workflow.add_edge("your_tool", "respond")
```

4. Update the thinking logic to route to your tool when appropriate.

## Model Information

- **Model**: Typhoon2.1-Gemma3-4B
- **Parameters**: 4 billion
- **Context Length**: 128K tokens
- **Language**: Thai (with English support)
- **License**: Gemma license
- **Source**: [Hugging Face](https://huggingface.co/scb10x/typhoon2.1-gemma3-4b-gguf)

## Troubleshooting

### Common Issues

1. **Ollama not responding**: Check if Docker is running and the Ollama container is healthy
2. **Model not found**: Ensure the model was pulled successfully
3. **Port conflicts**: Verify ports 11434 and 8001 are available

### Logs

```bash
# View Ollama logs
docker-compose logs ollama

# View LangGraph logs
docker-compose logs langgraph

# Follow logs in real-time
docker-compose logs -f
```

## License

This project uses the Typhoon2.1-Gemma3-4B model which is licensed under the Gemma license. Please refer to the [model card](https://huggingface.co/scb10x/typhoon2.1-gemma3-4b-gguf) for more details.
