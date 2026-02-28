import arcjetInstance from '@/lib/arcjet';
import { Routes } from '@/utils/constants';
import { createMiddleware } from '@arcjet/next';
import { detectBot, shield } from 'arcjet';
import { headers } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { auth } from './lib/auth';

export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session)
    return NextResponse.redirect(new URL(`/${Routes.signIn}`, request.url));

  return NextResponse.next();
}

const validate = arcjetInstance
  .withRule(shield({ mode: 'LIVE' }))
  .withRule(detectBot({ mode: 'LIVE', allow: [ 'CATEGORY:SEARCH_ENGINE', 'GOOGLE_CRAWLER' ] }));

export default createMiddleware(validate);

export const config = {
  matcher: [ '/((?!api|_next/static|_next/image|sign-in|favicon.ico|assets|healthz).*)' ]
};
