#!/bin/bash

# Setup script for Typhoon2.1-Gemma3-4B with Ollama

echo "🚀 Setting up Typhoon2.1-Gemma3-4B with Ollama..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Start the services
echo "📦 Starting Docker Compose services..."
docker-compose up -d ollama

# Wait for Ollama to be ready
echo "⏳ Waiting for Ollama to be ready..."
sleep 10

# Check if Ollama is responding
max_attempts=30
attempt=0
while [ $attempt -lt $max_attempts ]; do
    if curl -s http://localhost:11434/api/tags > /dev/null 2>&1; then
        echo "✅ Ollama is ready!"
        break
    fi
    echo "⏳ Waiting for Ollama... (attempt $((attempt + 1))/$max_attempts)"
    sleep 2
    attempt=$((attempt + 1))
done

if [ $attempt -eq $max_attempts ]; then
    echo "❌ Ollama failed to start within the expected time."
    exit 1
fi

# Pull the Typhoon2.1-Gemma3-4B model
echo "📥 Pulling Typhoon2.1-Gemma3-4B model..."
curl -X POST http://localhost:11434/api/pull -d '{
    "name": "typhoon2.1-gemma3-4b",
    "insecure": true
}'

# Wait for the model to be pulled
echo "⏳ Waiting for model to be downloaded..."
sleep 5

# Check if the model is available
echo "🔍 Checking if model is available..."
if curl -s http://localhost:11434/api/tags | grep -q "typhoon2.1-gemma3-4b"; then
    echo "✅ Typhoon2.1-Gemma3-4B model is ready!"
else
    echo "❌ Model not found. Please check the logs:"
    docker-compose logs ollama
    exit 1
fi

# Start LangGraph service
echo "🌐 Starting LangGraph service..."
docker-compose up -d langgraph

echo "🎉 Setup complete!"
echo ""
echo "📋 Services:"
echo "  - Ollama: http://localhost:11434"
echo "  - LangGraph API: http://localhost:8001"
echo "  - API Documentation: http://localhost:8001/docs"
echo ""
echo "🧪 Test the setup:"
echo "  curl -X POST http://localhost:8001/chat \\"
echo "    -H 'Content-Type: application/json' \\"
echo "    -d '{\"message\": \"Hello, how are you?\"}'"
echo ""
echo "📊 Check health:"
echo "  curl http://localhost:8001/health"
