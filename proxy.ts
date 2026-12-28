import { NextResponse, type NextRequest } from 'next/server';
import { pieces } from '@/content/pieces';

/**
 * Unknown piece URLs (/collection/<made-up-slug>) get a real 404 status.
 *
 * With Cache Components the page's own notFound() runs after the static
 * shell has been sent with a 200, so it can only show the not-found UI (a
 * "soft 404"). Checking the slug here, before rendering starts, rewrites the
 * request to a path no route matches, which serves app/not-found.tsx with 404.
 */
const slugs = new Set(pieces.map((p) => p.slug));

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split('/')[2] ?? '';
  if (slugs.has(decodeURIComponent(slug))) return NextResponse.next();
  return NextResponse.rewrite(new URL('/_unknown-piece', request.url));
}

export const config = {
  matcher: '/collection/:slug',
};
