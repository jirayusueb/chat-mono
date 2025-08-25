import { chatRouter } from '../infrastructure/routers/chat.router';
import { healthRouter } from '../infrastructure/routers/health.router';
import { o } from '../lib/orpc';

export const router = o.router({
  chat: chatRouter,
  health: healthRouter,
});
