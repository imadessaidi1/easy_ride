import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { supportedLocales, defaultLocale } from '@easy-ride/i18n';

const PUBLIC_FILE = /\.(.*)$/;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith('/_next') || pathname.startsWith('/api') || PUBLIC_FILE.test(pathname)) {
    return NextResponse.next();
  }

  const segments = pathname.split('/').filter(Boolean);
  const locale = segments[0];

  if (locale && supportedLocales.includes(locale as any)) {
    return NextResponse.next();
  }

  const cookieLocale = request.cookies.get('lang')?.value;
  const browserLocale = request.headers.get('accept-language')?.split(',')[0]?.split('-')[0];
  const resolvedLocale =
    (cookieLocale && supportedLocales.includes(cookieLocale as any) && cookieLocale) ||
    (browserLocale && supportedLocales.includes(browserLocale as any) && browserLocale) ||
    defaultLocale;

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = `/${resolvedLocale}${pathname.startsWith('/') ? '' : '/'}${pathname}`;
  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: ['/((?!_next|favicon.ico).*)']
};
