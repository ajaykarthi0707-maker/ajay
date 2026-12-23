import "server-only";
import { Pool, type QueryResultRow } from "pg";

// One pool per server process. In development, Next.js hot-reloads modules,
// so the pool is kept on globalThis to avoid opening a new pool on every edit.
const globalForDb = globalThis as typeof globalThis & { __portfolioPool?: Pool };

function createPool(): Pool {
  // Credentials come from .env.local (loaded by Next.js on the server only).
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set. Add it to .env.local (see .env.example).");
  }

  const pool = new Pool({
    connectionString,
    max: 5,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  });

  // An idle client losing its connection (e.g. the container restarting)
  // must not crash the server; the pool replaces it on the next query.
  pool.on("error", (err) => {
    console.error("[db] idle client error:", err.message);
  });

  return pool;
}

export function getPool(): Pool {
  globalForDb.__portfolioPool ??= createPool();
  return globalForDb.__portfolioPool;
}

// Errors meaning "the database is not reachable right now" (container starting,
// restarting, or Docker Desktop still booting), as opposed to a bad query.
const TRANSIENT_CODES = new Set([
  "ECONNREFUSED", // nothing listening on the port yet
  "ECONNRESET", // connection dropped mid-handshake
  "57P01", // admin_shutdown: server is shutting down
  "57P03", // cannot_connect_now: server is still starting up
]);

function isTransient(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = (err as { code?: unknown }).code;
  if (typeof code === "string" && TRANSIENT_CODES.has(code)) return true;
  // Node reports "localhost" failures as an AggregateError (IPv6 + IPv4 attempts).
  const inner = (err as { errors?: unknown }).errors;
  return Array.isArray(inner) && inner.length > 0 && inner.every(isTransient);
}

const RETRY_DELAYS_MS = [250, 750, 1500]; // at most ~2.5s extra, then give up

export async function query<T extends QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  for (let attempt = 0; ; attempt++) {
    try {
      const result = await getPool().query<T>(text, params);
      return result.rows;
    } catch (err) {
      // SQL errors (bad column, constraint, syntax) are never retried.
      if (!isTransient(err) || attempt >= RETRY_DELAYS_MS.length) throw err;
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt]));
    }
  }
}
