import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema'

// ❌ Prevent usage in client components
if (typeof window !== "undefined") {
  throw new Error("❌ db.js cannot be imported in client components");
}

const sql = neon(process.env.DRIZZLE_DATABASE_URL);
export const db = drizzle(sql,{schema});