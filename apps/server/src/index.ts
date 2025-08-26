import { cors } from '@elysiajs/cors';
import { OpenAPIHandler } from '@orpc/openapi/fetch';
import { router } from '@/routers';
import 'dotenv/config';
import { Elysia } from 'elysia';
import logixlysia from 'logixlysia';
import { auth } from './lib/auth';
import { config } from './lib/config';
import { createContext } from './lib/context';
import { generateOpenAPISpec } from './lib/openapi';

const handler = new OpenAPIHandler(router);

const METHOD_NOT_ALLOWED_STATUS = 405;

export const app = new Elysia({
  name: 'chat-mono-server',
})
  .use(
    logixlysia({
      config: {
        showStartupMessage: true,
        startupMessageFormat: 'simple',
        timestamp: {
          translateTime: 'yyyy-mm-dd HH:MM:ss',
        },
        ip: true,
        logFilePath: './logs/example.log',
        customLogFormat:
          '🦊 {now} {level} {duration} {method} {pathname} {status} {message} {ip} {epoch}',
      },
    })
  )
  .use(
    cors({
      origin: config.server.corsOrigin,
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      credentials: true,
    })
  )
  .all('/api/auth/*', (context) => {
    const { request } = context;

    if (['POST', 'GET'].includes(request.method)) {
      return auth.handler(request);
    }

    context.error(METHOD_NOT_ALLOWED_STATUS);
  })
  .all('/rpc*', async (context) => {
    const { response } = await handler.handle(context.request, {
      prefix: '/rpc',
      context: await createContext({ context }),
    });

    return response ?? new Response('Not Found', { status: 404 });
  })
  .get('/spec.json', async () => {
    const spec = await generateOpenAPISpec(router);

    return new Response(JSON.stringify(spec, null, 2), {
      headers: { 'Content-Type': 'application/json' },
    });
  })
  .get('/docs', () => {
    const html = `
    <!doctype html>
    <html>
      <head>
        <title>Chat Mono API Documentation</title>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="https://orpc.unnoq.com/icon.svg" />
      </head>
      <body>
        <div id="app"></div>

        <script src="https://cdn.jsdelivr.net/npm/@scalar/api-reference"></script>
        <script>
          Scalar.createApiReference('#app', {
            url: '/spec.json',
            authentication: {
              securitySchemes: {
                bearerAuth: {
                  token: 'default-token',
                },
              },
            },
          })
        </script>
      </body>
    </html>
  `;
    return new Response(html, {
      headers: { 'Content-Type': 'text/html' },
    });
  })
  .get('/', () => 'OK')
  .listen(config.server.port, () => {
    console.log(
      `Server started on port ${config.server.port} in ${config.logging.environment} mode`
    );
  });

export type AppRouter = typeof router;
