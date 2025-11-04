// RUTA: oh-hoteis/middleware.ts
// VERSIÓN: Corregida para manejar correctamente el redireccionamiento de la ruta raíz.

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { i18n } from '@/config/i18n.config';
import { match as matchLocale } from '@formatjs/intl-localematcher';
import Negotiator from 'negotiator';

function getLocale(request: NextRequest): string {
  const negotiatorHeaders: Record<string, string> = {};
  request.headers.forEach((value, key) => (negotiatorHeaders[key] = value));

  const locales: string[] = [...i18n.locales];
  const languages = new Negotiator({ headers: negotiatorHeaders }).languages();
  const locale = matchLocale(languages, locales, i18n.defaultLocale);
  return locale;
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const pathnameIsMissingLocale = i18n.locales.every(
    (locale: string) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );

  if (pathnameIsMissingLocale) {
    const locale = getLocale(request);

    // --- CORRECCIÓN CLAVE AQUÍ ---
    // Si el pathname es la raíz ('/'), el nuevo path debe ser solo `/${locale}`.
    // Para cualquier otra ruta (ej: '/about'), el nuevo path será `/${locale}/about`.
    // Esto evita la barra extra al final (ej: '/pt-BR/') que causa el 404.
    const newPath = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`;

    return NextResponse.redirect(new URL(newPath, request.url));
  }

  // Si ya tiene un locale, no hacemos nada.
  return undefined;
}

export const config = {
  // El matcher no necesita cambios, sigue siendo correcto.
  matcher: [
    '/((?!api|_next/static|_next/image|assets|favicon.ico|sw.js|logos|videos|quartos).*)',
  ],
};
