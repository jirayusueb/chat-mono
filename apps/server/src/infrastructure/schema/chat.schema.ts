import { relations, sql } from 'drizzle-orm';
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { user } from './auth.schema';

export const chatRoom = sqliteTable('chat_room', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  createdBy: text('createdBy')
    .notNull()
    .references(() => user.id),
  createdAt: integer('createdAt', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`),
  updatedAt: integer('updatedAt', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`),
});

export const chatMessage = sqliteTable('chat_message', {
  id: text('id').primaryKey(),
  content: text('content').notNull(),
  roomId: text('roomId')
    .notNull()
    .references(() => chatRoom.id),
  userId: text('userId')
    .notNull()
    .references(() => user.id),
  createdAt: integer('createdAt', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`),
  updatedAt: integer('updatedAt', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`),
});

export const chatRoomRelations = relations(chatRoom, ({ many, one }) => ({
  messages: many(chatMessage),
  creator: one(user, {
    fields: [chatRoom.createdBy],
    references: [user.id],
  }),
}));

export const chatMessageRelations = relations(chatMessage, ({ one }) => ({
  room: one(chatRoom, {
    fields: [chatMessage.roomId],
    references: [chatRoom.id],
  }),
  user: one(user, {
    fields: [chatMessage.userId],
    references: [user.id],
  }),
}));
