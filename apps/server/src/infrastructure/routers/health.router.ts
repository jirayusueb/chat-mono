import { z } from 'zod';
import { publicProcedure } from '../../lib/orpc';

const startTime = Date.now();
const MILLISECONDS_PER_SECOND = 1000;
const MILLISECONDS_PER_MINUTE = 60_000;
const MILLISECONDS_PER_HOUR = 3_600_000;

export const healthRouter = {
  // Basic health check
  check: publicProcedure
    .output(
      z.object({
        status: z.string(),
        timestamp: z.string(),
        uptime: z.object({
          milliseconds: z.number(),
          seconds: z.number(),
          minutes: z.number(),
          hours: z.number(),
        }),
        version: z.string(),
        environment: z.string(),
      })
    )
    .handler(() => {
      const uptime = Date.now() - startTime;
      return {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: {
          milliseconds: uptime,
          seconds: Math.floor(uptime / MILLISECONDS_PER_SECOND),
          minutes: Math.floor(uptime / MILLISECONDS_PER_MINUTE),
          hours: Math.floor(uptime / MILLISECONDS_PER_HOUR),
        },
        version: process.env.npm_package_version || '1.0.0',
        environment: process.env.NODE_ENV || 'development',
      };
    }),
};
