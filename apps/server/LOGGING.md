# Logging Setup

This server uses `@bogeychan/elysia-logger` for comprehensive logging throughout the application.

## Features

- **Automatic Request Logging**: All HTTP requests and responses are automatically logged
- **Error Tracking**: Errors are captured with full stack traces
- **Performance Monitoring**: Request duration and performance metrics
- **Structured Logging**: JSON format in production, pretty-printed in development
- **Environment-aware**: Different log levels and formats based on environment

## Configuration

The logging is configured in `src/lib/logger.ts` and uses the following environment variables:

- `LOG_LEVEL`: Log level (default: 'info')
- `NODE_ENV`: Environment (default: 'development')

## Usage

### Automatic Logging

The Elysia logger plugin automatically logs:

- All incoming HTTP requests
- Request/response details
- Error responses
- Performance metrics

### Manual Logging

For manual logging in your code, use `console.log` and `console.error`:

```typescript
// Info logging
console.log("Operation completed successfully");

// Error logging
console.error("Operation failed:", error.message);

// Structured logging
console.log("User action:", { userId: "123", action: "login" });
```

## Log Levels

- `error`: Errors that need immediate attention
- `warn`: Warning conditions
- `info`: General information
- `debug`: Detailed debugging information
- `trace`: Very detailed debugging information

## Development vs Production

### Development

- Pretty-printed logs with colors
- More verbose output
- Human-readable format

### Production

- JSON structured logs
- Optimized for log aggregation
- Minimal overhead

## Example Output

### Development

```
[12:34:56.789] INFO: GET /api/users (200) - 45ms
[12:34:57.123] ERROR: Database connection failed
```

### Production

```json
{
  "level": 30,
  "time": 1640991296789,
  "pid": 1234,
  "hostname": "server",
  "req": {
    "id": "req-1",
    "method": "GET",
    "url": "/api/users",
    "headers": { "user-agent": "curl/7.68.0" }
  },
  "res": {
    "statusCode": 200,
    "headers": { "content-type": "application/json" }
  },
  "responseTime": 45
}
```

## Integration with Result Pattern

The logging works seamlessly with the Result pattern used throughout the application:

```typescript
const result = await createRoomUseCase(request, this.roomRepository);

return result.match({
  ok: (room) => {
    console.log("Room created successfully:", {
      roomId: room.id,
      roomName: room.name,
    });
    return room;
  },
  err: (error) => {
    console.error("Failed to create room:", error.message);
    throw error;
  },
});
```
