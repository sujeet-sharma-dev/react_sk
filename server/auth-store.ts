import { createHash } from "node:crypto";
import { mkdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { dirname, resolve } from "node:path";

export type AuthUser = { name: string; phone: string };

export class SQLiteAuthStore {
  private readonly database: DatabaseSync;

  constructor(databasePath: string) {
    if (databasePath !== ":memory:") {
      mkdirSync(dirname(resolve(databasePath)), { recursive: true });
    }

    this.database = new DatabaseSync(databasePath);
    this.database.exec("PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;");
    if (databasePath !== ":memory:") this.database.exec("PRAGMA journal_mode = WAL;");
    this.database.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY,
        phone TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS sessions (
        token_hash TEXT PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        expires_at INTEGER NOT NULL,
        created_at INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS sessions_expires_at_idx ON sessions(expires_at);
    `);
  }

  startSession(
    phone: string,
    name: string,
    token: string,
    now: number,
    expiresAt: number,
  ): AuthUser {
    if (expiresAt <= now) throw new RangeError("Session expiry must be in the future.");

    this.database.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(now);
    this.database.prepare(`
      INSERT INTO users (phone, name, created_at, updated_at)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(phone) DO UPDATE SET
        name = excluded.name,
        updated_at = excluded.updated_at
    `).run(phone, name, now, now);

    const user = this.database.prepare("SELECT id, name, phone FROM users WHERE phone = ?").get(phone);
    if (!user || typeof user.id !== "number" || typeof user.name !== "string" || typeof user.phone !== "string") {
      throw new Error("SQLite could not load the saved user profile.");
    }

    this.database.prepare(`
      INSERT INTO sessions (token_hash, user_id, expires_at, created_at)
      VALUES (?, ?, ?, ?)
    `).run(this.hashToken(token), user.id, expiresAt, now);

    return { name: user.name, phone: user.phone };
  }

  getSessionUser(token: string, now: number): AuthUser | null {
    const row = this.database.prepare(`
      SELECT users.name, users.phone
      FROM sessions
      JOIN users ON users.id = sessions.user_id
      WHERE sessions.token_hash = ? AND sessions.expires_at > ?
    `).get(this.hashToken(token), now);

    if (!row) return null;
    if (typeof row.name !== "string" || typeof row.phone !== "string") {
      throw new Error("SQLite returned an invalid saved user profile.");
    }
    return { name: row.name, phone: row.phone };
  }

  revokeSession(token: string): void {
    this.database.prepare("DELETE FROM sessions WHERE token_hash = ?").run(this.hashToken(token));
  }

  close(): void {
    this.database.close();
  }

  private hashToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
  }
}
