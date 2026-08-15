import {
  pgTable,
  integer,
  uuid,
  timestamp,
  varchar,
  boolean,
  text,
  primaryKey,
} from 'drizzle-orm/pg-core';

import { relations } from 'drizzle-orm';

export const snippetsTable = pgTable('snippets', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: varchar('title', { length: 255 }).notNull(),
  code: text('code').notNull(),
  language: varchar('language', { length: 50 }).notNull(),
  userId: uuid('user_id').notNull(),
  description: text('description'),
  isPublic: boolean('is_public').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const usersTable = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  username: varchar('username', { length: 25 }).notNull().unique(),
  passwordHash: text('password_hash').notNull(),
});

export const snippetsToCollabroators = pgTable('snippets_to_collaborators', {
  snippetId: uuid('snippet_id')
    .references(() => snippetsTable.id, { onDelete: 'cascade' })
    .notNull(),
});

export const usersToCollaborators = pgTable('users_to_collaborators', {
  usersId: uuid('user_id')
    .references(() => usersTable.id, { onDelete: 'cascade' })
    .notNull(),
});
