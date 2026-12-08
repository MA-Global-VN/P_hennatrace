/**
 * Drizzle schema (product.md §7). Owned by lane 2C: user_designs, favorites, results, trace_state, settings.
 * After editing: `npm run db:generate` → a NEW migration file in drizzle/ (never rewrite one a device has run, fact
 * metro-cache-shared-migrations), then add the tables to REQUIRED_TABLES in migrate.ts.
 */

/**
 * Placeholder export until the first table exists (a module with no export breaks `import * as schema`). Drizzle ignores
 * values that are not tables or relations. 2C deletes it.
 */
export const SCHEMA_OWNER = 'lane-2C';
