import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/infrastructure/schema',
  out: './src/infrastructure/database/migrations',
  dialect: 'turso',
  dbCredentials: {
    url: process.env.DATABASE_URL || '',
  },
});
