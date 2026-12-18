import "server-only";
import postgres from "postgres";

const g = globalThis as unknown as { __leadsSql?: postgres.Sql };

/** One shared connection pool. prepare:false keeps it working behind Supabase's pooler. */
export function db(): postgres.Sql {
  if (!g.__leadsSql) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set. See leads/.env.example.");
    g.__leadsSql = postgres(url, { prepare: false, max: 5, idle_timeout: 20, onnotice: () => {} });
  }
  return g.__leadsSql;
}
