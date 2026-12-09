import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { SQLiteAuthStore } from "./auth-store.js";

test("SQLite persists a profile and session, then expires and revokes sessions", (context) => {
  const directory = mkdtempSync(join(tmpdir(), "codesathi-auth-"));
  context.after(() => rmSync(directory, { recursive: true, force: true }));
  const databasePath = join(directory, "auth.sqlite");

  const firstStore = new SQLiteAuthStore(databasePath);
  firstStore.startSession("919999999999", "Mr Sujit Sharma", "opaque-session-token", 100, 200);
  firstStore.close();

  const reopenedStore = new SQLiteAuthStore(databasePath);
  try {
    assert.deepEqual(reopenedStore.getSessionUser("opaque-session-token", 150), {
      name: "Mr Sujit Sharma",
      phone: "919999999999",
    });
    reopenedStore.revokeSession("opaque-session-token");
    assert.equal(reopenedStore.getSessionUser("opaque-session-token", 150), null);

    reopenedStore.startSession("919999999999", "Mr Sujit Sharma", "expired-session-token", 150, 200);
    assert.equal(reopenedStore.getSessionUser("expired-session-token", 200), null);
  } finally {
    reopenedStore.close();
  }
});
