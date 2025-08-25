export const config = {
  // Server configuration
  server: {
    url: process.env.SELF_URL || 'http://localhost:3000',
    port: Number.parseInt(process.env.PORT || '3000', 10),
    corsOrigin: process.env.CORS_ORIGIN || '',
  },

  // Database configuration
  database: {
    url: process.env.DATABASE_URL || 'file:local.db',
  },

  // Logging configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    environment: process.env.NODE_ENV || 'development',
  },
} as const;
