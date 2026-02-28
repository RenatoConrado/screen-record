import arcjetInstance from '@/lib/arcjet';
import { auth } from '@/lib/auth';
import { findIp } from '@arcjet/ip';
import { ArcjetDecision, slidingWindow, validateEmail } from 'arcjet';
import type { NextRequest } from 'next/server';

const emailValidation = arcjetInstance.withRule(
  validateEmail({
    mode: 'LIVE',
    deny: [ 'DISPOSABLE', 'INVALID', 'NO_MX_RECORDS' ]
  })
);

const rateLimit = arcjetInstance.withRule(
  slidingWindow({
    mode: 'LIVE',
    interval: '1m',
    max: 4,
    characteristics: [ 'fingerprint' ]
  })
);

const DEFAULT_IP = '127.0.0.1';
const SIGN_IN = 'api/auth/sign-in';

export async function AuthorizeRequest(req: NextRequest): Promise<ArcjetDecision> {
  const session = await auth.api.getSession({ headers: req.headers });

  let userId;
  if (session?.user.id)
    userId = session.user.id;
  else
    userId = findIp(req) || DEFAULT_IP;

  const urlPath = req.nextUrl.pathname;
  if (!urlPath.startsWith(SIGN_IN)) {
    const { email } = await req.clone().json();

    if (typeof email === 'string')
      return emailValidation.protect(req, { email });
  }

  return rateLimit.protect(req, { fingerprint: userId });
}
