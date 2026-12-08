/**
 * Data layer (product.md §7): SQLite via expo-sqlite + Drizzle — infrastructure from A010, no tables yet.
 * Lane 2C adds schema.ts tables, drizzle/ migrations, REQUIRED_TABLES (migrate.ts), row types (types.ts) and repos/.
 * Repositories are synchronous and take the database first:
 * `const favs = useLive(() => listFavorites(db), [], ['favorites'])` re-renders on writes.
 * Jest: import the repo files directly with `makeTestDb()` (this index opens the real database).
 * Named re-exports only — Metro's inline requires make each a lazy getter, an `export *` loads its module (and
 * everything it imports) the first time the barrel is touched (A010 perf4).
 */
export { db, DB_NAME } from './client';
export { ensureMigrated, assertSchema, REQUIRED_TABLES } from './migrate';
export { useLive, useTablesVersion, markTablesChanged, suspendLiveUpdates, type LiveTable } from './useLive';
export type { AppDb, DbOrTx, Patch } from './types';
