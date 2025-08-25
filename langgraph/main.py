from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import os
import asyncio
from langchain_community.llms import Ollama
from langgraph.graph import StateGraph, END
from langgraph.prebuilt import ToolNode
from langchain_core.tools import tool
from langchain_core.messages import HumanMessage, AIMessage
import json

app = FastAPI(title="Typhoon2.1-Gemma3-4B LangGraph API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Ollama with Typhoon2.1-Gemma3-4B
OLLAMA_BASE_URL = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
MODEL_NAME = "typhoon2.1-gemma3-4b"

# Initialize the LLM
llm = Ollama(
    model=MODEL_NAME,
    base_url=OLLAMA_BASE_URL,
    temperature=0.7,
    top_p=0.9,
    repeat_penalty=1.1
)

# Define tools
@tool
def search_web(query: str) -> str:
    """Search the web for current information."""
    # This is a placeholder - you can integrate with actual search APIs
    return f"Search results for: {query}"

@tool
def calculate(expression: str) -> str:
    """Calculate mathematical expressions."""
    try:
        # Safe evaluation of mathematical expressions
        allowed_names = {
            k: v for k, v in __builtins__.items()
            if k in ['abs', 'round', 'min', 'max', 'sum', 'pow']
        }
        allowed_names.update({
            'abs': abs, 'round': round, 'min': min, 'max': max,
            'sum': sum, 'pow': pow
        })
        result = eval(expression, {"__builtins__": {}}, allowed_names)
        return f"Result: {result}"
    except Exception as e:
        return f"Error calculating {expression}: {str(e)}"

# Define the state schema
class AgentState(BaseModel):
    messages: List[Dict[str, Any]]
    current_step: str = "thinking"
    tools_used: List[str] = []
    final_answer: Optional[str] = None

# Define the graph nodes
def thinking_node(state: AgentState) -> AgentState:
    """Node for thinking about the user's request."""
    messages = [HumanMessage(content=msg["content"]) for msg in state.messages if msg["role"] == "user"]

    # Get the last user message
    last_message = messages[-1].content if messages else ""

    # Simple decision logic - you can make this more sophisticated
    if any(keyword in last_message.lower() for keyword in ["calculate", "math", "compute"]):
        state.current_step = "use_calculator"
    elif any(keyword in last_message.lower() for keyword in ["search", "find", "look up"]):
        state.current_step = "search_web"
    else:
        state.current_step = "respond"

    return state

def calculator_node(state: AgentState) -> AgentState:
    """Node for using the calculator tool."""
    try:
        # Extract mathematical expression from the last message
        last_message = state.messages[-1]["content"]

        # Simple extraction - you can make this more sophisticated
        import re
        math_pattern = r'(\d+[\+\-\*\/\^\(\)\s\d]+)'
        matches = re.findall(math_pattern, last_message)

        if matches:
            expression = matches[0].strip()
            result = calculate(expression)
            state.tools_used.append("calculator")
            state.messages.append({
                "role": "assistant",
                "content": f"I calculated {expression} = {result}"
            })

        state.current_step = "respond"
    except Exception as e:
        state.messages.append({
            "role": "assistant",
            "content": f"Sorry, I couldn't process the calculation: {str(e)}"
        })
        state.current_step = "respond"

    return state

def search_node(state: AgentState) -> AgentState:
    """Node for using the search tool."""
    try:
        last_message = state.messages[-1]["content"]
        result = search_web(last_message)
        state.tools_used.append("search")
        state.messages.append({
            "role": "assistant",
            "content": f"Search results: {result}"
        })
        state.current_step = "respond"
    except Exception as e:
        state.messages.append({
            "role": "assistant",
            "content": f"Sorry, I couldn't search for that: {str(e)}"
        })
        state.current_step = "respond"

    return state

def respond_node(state: AgentState) -> AgentState:
    """Node for generating the final response."""
    try:
        # Prepare messages for the LLM
        messages = []
        for msg in state.messages:
            if msg["role"] == "user":
                messages.append(HumanMessage(content=msg["content"]))
            elif msg["role"] == "assistant":
                messages.append(AIMessage(content=msg["content"]))

        # Generate response using Typhoon2.1-Gemma3-4B
        response = llm.invoke(messages[-1].content if messages else "Hello!")

        state.final_answer = response
        state.messages.append({
            "role": "assistant",
            "content": response
        })
        state.current_step = "end"
    except Exception as e:
        state.final_answer = f"Sorry, I encountered an error: {str(e)}"
        state.messages.append({
            "role": "assistant",
            "content": state.final_answer
        })
        state.current_step = "end"

    return state

# Build the graph
def build_graph():
    workflow = StateGraph(AgentState)

    # Add nodes
    workflow.add_node("thinking", thinking_node)
    workflow.add_node("use_calculator", calculator_node)
    workflow.add_node("search_web", search_node)
    workflow.add_node("respond", respond_node)

    # Add edges
    workflow.add_edge("thinking", "use_calculator")
    workflow.add_edge("thinking", "search_web")
    workflow.add_edge("thinking", "respond")
    workflow.add_edge("use_calculator", "respond")
    workflow.add_edge("search_web", "respond")
    workflow.add_edge("respond", END)

    # Set entry point
    workflow.set_entry_point("thinking")

    return workflow.compile()

# Initialize the graph
graph = build_graph()

# API Models
class ChatRequest(BaseModel):
    message: str
    conversation_id: Optional[str] = None

class ChatResponse(BaseModel):
    response: str
    conversation_id: str
    tools_used: List[str]
    model: str = MODEL_NAME

# API Endpoints
@app.get("/")
async def root():
    return {
        "message": "Typhoon2.1-Gemma3-4B LangGraph API",
        "model": MODEL_NAME,
        "status": "running"
    }

@app.get("/health")
async def health_check():
    try:
        # Test if Ollama is responding
        import httpx
        async with httpx.AsyncClient() as client:
            response = await client.get(f"{OLLAMA_BASE_URL}/api/tags")
            if response.status_code == 200:
                return {"status": "healthy", "ollama": "connected"}
            else:
                return {"status": "unhealthy", "ollama": "not responding"}
    except Exception as e:
        return {"status": "unhealthy", "error": str(e)}

@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        # Initialize state
        state = AgentState(
            messages=[{"role": "user", "content": request.message}],
            conversation_id=request.conversation_id or "default"
        )

        # Run the graph
        result = await graph.ainvoke(state)

        return ChatResponse(
            response=result.final_answer or "No response generated",
            conversation_id=result.conversation_id,
            tools_used=result.tools_used,
            model=MODEL_NAME
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/models")
async def list_models():
    try:
        import httpx
        async with httpx.AsyncClient() as client:
            response = await client.get(f"{OLLAMA_BASE_URL}/api/tags")
            if response.status_code == 200:
                return response.json()
            else:
                return {"error": "Could not fetch models"}
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
