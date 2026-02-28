'use server';
import arcjetInstance from '@/lib/arcjet';
import { request } from '@arcjet/next';
import { fixedWindow } from 'arcjet';
import type { Auth } from 'better-auth';
import { headers } from 'next/headers';

export async function getSessionUserId(auth: Auth): Promise<string> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session)
    throw new Error('Not Authenticated');

  return session.user.id;
}

export async function validateUser(fingerprint: string) {
  const rateLimit = arcjetInstance.withRule(
    fixedWindow({
      mode: 'LIVE',
      window: '1m',
      max: 2,
      characteristics: [ 'fingerprint' ]
    })
  );

  const req = await request();

  const decision = await rateLimit.protect(req, { fingerprint });
  if (decision.isDenied())
    throw new Error('passed the rate limit');
}
