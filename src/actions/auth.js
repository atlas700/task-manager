"use server";

import {
  comparePasswords,
  createUserSession,
  generateSalt,
  hashPassword,
} from "@/auth/hashPassword";
import { db } from "@/drizzle";
import { SessionTable, UserTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function signUp(data) {
  const existingUser = await db.query.UserTable.findFirst({
    where: eq(UserTable.email, data.email),
  });

  if (existingUser) {
    return "Unable to create an account, this email address is already existed";
  }

  const salt = generateSalt();
  const hashedPassword = await hashPassword(data.password, salt);

  const [newUser] = await db
    .insert(UserTable)
    .values({
      email: data.email,
      password: hashedPassword,
      salt: salt,
      name: data.name,
    })
    .returning();

  await createUserSession(newUser);
}

export async function signIn(data) {
  const existingUser = await db.query.UserTable.findFirst({
    where: eq(UserTable.email, data.email),
  });

  if (existingUser == null) {
    return "Unable to log you in, you didn't have an account";
  }

  const isCorrectPassword = await comparePasswords(
    data.password,
    existingUser.password,
    existingUser.salt
  );

  if (!isCorrectPassword) {
    return "Unable to log you in, password is not correct";
  }

  await createUserSession(existingUser);
}

export async function logout() {
  const myCookies = await cookies();

  const sessionId = myCookies.get("session-id")?.value;

  if (sessionId == null) {
    return;
  }

  await db.delete(SessionTable).where(eq(SessionTable.sessionId, sessionId));

  myCookies.delete("session-id");

  redirect("/")
}
