import { relations } from "drizzle-orm";
import {
  boolean,
  pgTable,
  text,
  uuid,
  varchar,
  timestamp,
} from "drizzle-orm/pg-core";

export const TaskTable = pgTable("task_table", {
  id: uuid().primaryKey().defaultRandom(),
  content: text().notNull(),
  isDeleted: boolean().notNull().default(false),
  createdAt: timestamp({ withTimezone: true }).defaultNow(),
  userId: text().notNull(),
});

export const UserTable = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  name: varchar().notNull(),
  email: text().notNull().unique(),
  password: text().notNull(),
  salt: text().notNull(),
});

export const UserRelations = relations(UserTable, ({ many }) => {
  return {
    sessions: many(SessionTable),
  };
});

export const SessionTable = pgTable("sessions", {
  sessionId: text().notNull(),
  userId: uuid().references(() => UserTable.id, { onDelete: "cascade" }),
});

export const SessionRelations = relations(SessionTable, ({ one }) => {
  return {
    user: one(UserTable, {
      fields: [SessionTable.userId],
      references: [UserTable.id],
    }),
  };
});
