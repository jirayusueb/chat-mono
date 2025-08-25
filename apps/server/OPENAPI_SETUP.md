# OpenAPI + Scalar Setup

This server has been configured with OpenAPI specification generation and Scalar documentation.

## Features

- **OpenAPI Specification**: Automatically generated from oRPC router definitions
- **Scalar Documentation**: Beautiful, interactive API documentation
- **Type Safety**: Full TypeScript support with Zod schema validation
- **Real-time Generation**: OpenAPI spec is generated on-demand

## Endpoints

### OpenAPI Specification

- **URL**: `GET /openapi.json`
- **Description**: Returns the OpenAPI 3.1.1 specification in JSON format
- **Content-Type**: `application/json`

### API Documentation (Scalar)

- **URL**: `GET /docs`
- **Description**: Interactive API documentation powered by Scalar
- **Content-Type**: `text/html`

## Available API Endpoints

### Chat Completions

- **Method**: `POST`
- **Path**: `/chat/completions`
- **Description**: Generate AI chat completions using Ollama models
- **Input Schema**:
  ```json
  {
    "messages": [
      {
        "role": "user|assistant|system",
        "content": "string",
        "id": "string?",
        "name": "string?"
      }
    ],
    "model": "string?",
    "temperature": "number?",
    "max_tokens": "number?"
  }
  ```

### Health Check

- **Method**: `POST`
- **Path**: `/health/check`
- **Description**: Check server health and uptime information
- **Output Schema**:
  ```json
  {
    "status": "string",
    "timestamp": "string",
    "uptime": {
      "milliseconds": "number",
      "seconds": "number",
      "minutes": "number",
      "hours": "number"
    },
    "version": "string",
    "environment": "string"
  }
  ```

## Development

### Generate OpenAPI Specification

```bash
bun run generate:openapi
```

This generates a static `openapi.json` file in the project root.

### Start Development Server

```bash
bun run dev
```

The server will be available at `http://localhost:3000`

### Access Documentation

- OpenAPI JSON: http://localhost:3000/openapi.json
- Scalar Docs: http://localhost:3000/docs

## Configuration

The OpenAPI specification is configured in `src/lib/openapi.ts`:

```typescript
export async function generateOpenAPISpec() {
  return await openAPIGenerator.generate(appRouter, {
    info: {
      title: "Chat Mono API",
      version: "1.0.0",
      description:
        "API for the Chat Mono application with AI chat capabilities",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Development server",
      },
    ],
  });
}
```

## Adding New Endpoints

To add new endpoints that will appear in the OpenAPI documentation:

1. Define your schema using Zod:

   ```typescript
   const MyInputSchema = z.object({
     field: z.string(),
   });

   const MyOutputSchema = z.object({
     result: z.string(),
   });
   ```

2. Create your procedure with proper input/output schemas:

   ```typescript
   export const myRouter = {
     myEndpoint: publicProcedure
       .input(MyInputSchema)
       .output(MyOutputSchema)
       .handler(({ input }) => {
         // Your logic here
         return { result: "success" };
       }),
   };
   ```

3. Add to your router in `src/routers/index.ts`

The endpoint will automatically appear in the OpenAPI specification and Scalar documentation.

## Dependencies

- `@orpc/openapi`: OpenAPI specification generation
- `@orpc/zod`: Zod schema conversion for OpenAPI
- `@scalar/api-reference`: Interactive documentation UI (CDN)

## Notes

- The OpenAPI specification is generated dynamically from your oRPC router
- All schemas are automatically converted from Zod to JSON Schema
- The Scalar documentation is served as a static HTML page
- CORS is configured to allow cross-origin requests to the API
