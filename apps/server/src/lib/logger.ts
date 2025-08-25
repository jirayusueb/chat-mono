import { logger } from '@bogeychan/elysia-logger';
import { config } from './config';

// Export the Elysia logger plugin with minimal configuration
export const elysiaLogger = logger({
  level: config.logging.level,
  base: {
    env: config.logging.environment,
    version: process.env.npm_package_version || '1.0.0',
  },
});
