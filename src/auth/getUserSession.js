import { db } from "@/drizzle";
import { SessionTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";

export async function getUser() {
  const myCookies = await cookies();

  const sessionId = myCookies.get("session-id")?.value;

  const user = await db.query.SessionTable.findFirst({
    where: eq(SessionTable.sessionId, sessionId),
    with: {
      user: true,
    },
  });

  return user;
}
