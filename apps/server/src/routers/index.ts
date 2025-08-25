import { chatRouter } from '../infrastructure/routers/chat.router';
import { healthRouter } from '../infrastructure/routers/health.router';
import { o } from '../lib/orpc';

export const appRouter = o.router({
  chat: chatRouter,
  health: healthRouter,
});

export type AppRouter = typeof appRouter;
