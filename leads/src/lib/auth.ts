import "server-only";
import { cookies } from "next/headers";
import { SESSION_COOKIE, authSecret, verifySession } from "./session";

/** Second check behind proxy.ts: every server action calls this before touching data. */
export async function requireSession(): Promise<void> {
  const secret = authSecret();
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!secret || !(await verifySession(value, secret))) throw new Error("Not signed in.");
}
