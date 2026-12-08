import type { Config } from 'drizzle-kit';

// Schema and migrations are owned by lane 2C (src/db/schema.ts, drizzle/**).
export default {
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'sqlite',
  driver: 'expo',
} satisfies Config;
