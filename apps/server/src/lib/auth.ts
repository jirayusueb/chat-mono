import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from '../infrastructure/database';
import { user } from '../infrastructure/schema/auth.schema';
import { config } from './config';

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'sqlite',

    schema: {
      user,
    },
  }),
  trustedOrigins: [config.server.corsOrigin],
  emailAndPassword: {
    enabled: true,
  },
  advanced: {
    defaultCookieAttributes: {
      sameSite: 'none',
      secure: true,
      httpOnly: true,
    },
  },
});

// Log auth configuration
console.log('Auth configuration initialized');
