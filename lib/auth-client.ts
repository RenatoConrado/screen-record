import { createAuthClient } from 'better-auth/react';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

if (!BASE_URL)
  throw new Error(`.env missing configuration`);

export const authClient = createAuthClient({ baseURL: BASE_URL });