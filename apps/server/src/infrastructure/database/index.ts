import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import { config } from '../../lib/config';
import { user } from '../schema/auth.schema';
import { chatMessage, chatRoom } from '../schema/chat.schema';

console.log('Initializing database connection:', config.database.url);

const client = createClient({
  url: config.database.url,
});

export const db = drizzle(client, {
  schema: {
    user,
    chatRoom,
    chatMessage,
  },
});

console.log('Database connection established successfully');
