"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_MAX_AGE, authSecret, createSession, sameString } from "@/lib/session";

export async function loginAction(_prev: { error?: string } | undefined, form: FormData) {
  const password = process.env.APP_PASSWORD ?? "";
  const secret = authSecret();
  if (!password || !secret) {
    return { error: "Set APP_PASSWORD and AUTH_SECRET (16+ characters) in the environment first." };
  }
  if (!sameString(String(form.get("password") ?? ""), password)) {
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return { error: "Wrong password." };
  }
  (await cookies()).set(SESSION_COOKIE, await createSession(secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  const next = String(form.get("next") ?? "/");
  // Only same-site paths, never "//evil.com".
  redirect(next.startsWith("/") && !next.startsWith("//") ? next : "/");
}
