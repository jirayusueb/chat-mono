import { OpenAPIGenerator } from '@orpc/openapi';
import { ZodToJsonSchemaConverter } from '@orpc/zod';
import { config } from './config';

// Create the OpenAPI generator with Zod schema converter
export const openAPIGenerator = new OpenAPIGenerator({
  schemaConverters: [new ZodToJsonSchemaConverter()],
});

// Generate OpenAPI specification
// biome-ignore lint/suspicious/noExplicitAny: oRPC router type compatibility
export async function generateOpenAPISpec(router: any) {
  return await openAPIGenerator.generate(router, {
    info: {
      title: 'Chat Mono API',
      version: '1.0.0',
      description:
        'API for the Chat Mono application with AI chat capabilities',
    },
    servers: [{ url: `${config.server.url}/rpc` }],
    security: [{ bearerAuth: [] }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http' as const,
          scheme: 'bearer' as const,
        },
      },
    },
  });
}
