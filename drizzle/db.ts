import 'server-only';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

const DATABASE_URL = process.env.DATABASE_URL;

console.log('Starting SQL database');
if (!DATABASE_URL) {
  throw new Error('DATABASE_URL not configured');
}

const sql = neon(DATABASE_URL);
export default drizzle({ client: sql });
