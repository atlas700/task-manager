"use server";

import { getUser } from "@/auth/getUserSession";
import { db } from "@/drizzle";
import { TaskTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";

export async function createTask(taskValue) {
  const userData = await getUser();

  await db.insert(TaskTable).values({
    content: taskValue,
    userId: userData.user.id,
  });
}

export async function updateTask(taskId, taskValue) {
  await db
    .update(TaskTable)
    .set({ content: taskValue })
    .where(eq(TaskTable.id, taskId));
}

export async function deleteTask(taskId) {
  await db
    .update(TaskTable)
    .set({ isDeleted: true })
    .where(eq(TaskTable.id, taskId));
}

export async function restoreTask(taskId) {
  await db
    .update(TaskTable)
    .set({ isDeleted: false })
    .where(eq(TaskTable.id, taskId));
}

export async function dropTask(taskId) {
  await db.delete(TaskTable).where(eq(TaskTable.id, taskId));
}
