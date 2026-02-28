// https://www.better-auth.com/docs/integrations/next#create-api-route
import { auth } from '@/lib/auth';
import { toNextJsHandler } from 'better-auth/next-js';
import type { NextRequest } from 'next/server';
import { AuthorizeRequest } from './authorization';

const authHandlers = toNextJsHandler(auth.handler);

export const { GET } = authHandlers;

export async function POST(req: NextRequest): Promise<Response> {
  const decision = await AuthorizeRequest(req);

  if (!decision.isDenied())
    return authHandlers.POST(req);

  if (decision.reason.isEmail())
    throw new Error('Email validation Error');
  else if (decision.reason.isRateLimit())
    throw new Error('Rate Limite Error');
  else if (decision.reason.isShield())
    throw new Error('Shield Error');
  else
    throw new Error('Unknown Error', { cause: decision });
}
