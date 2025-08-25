import 'dotenv/config';
import { cors } from '@elysiajs/cors';
import { RPCHandler } from '@orpc/server/fetch';
import { Elysia } from 'elysia';
import { auth } from './lib/auth';
import { config } from './lib/config';
import { createContext } from './lib/context';
import { elysiaLogger } from './lib/logger';
import { appRouter } from './routers';

const handler = new RPCHandler(appRouter);

const METHOD_NOT_ALLOWED_STATUS = 405;

export const app = new Elysia()
  .use(elysiaLogger)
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
  .get('/', () => 'OK')
  .listen(config.server.port, () => {
    console.log(
      `Server started on port ${config.server.port} in ${config.logging.environment} mode`
    );
  });

export type AppRouter = typeof appRouter;
