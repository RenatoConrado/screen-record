import 'server-only';
import db from '@/drizzle/db';
import { schema } from '@/drizzle/schema';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { nextCookies } from 'better-auth/next-js';

const GOOGLE_ID = process.env.GOOGLE_AUTH_ID,
  GOOGLE_SECRET = process.env.GOOGLE_AUTH_SECRET,
  BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

if (!GOOGLE_ID || !GOOGLE_SECRET || !BASE_URL)
  throw new Error('.env missing configuration');

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: 'pg', schema: schema }),
  socialProviders: {
    google: { clientId: GOOGLE_ID, clientSecret: GOOGLE_SECRET }
  },
  plugins: [nextCookies()],
  baseURL: BASE_URL
});
