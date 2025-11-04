// RUTA: oh-hoteis/src/app/[lang]/layout.tsx
// VERSIÓN: Corregida para Next.js 15, usando async/await para `params`.

import { Inter, Playfair_Display } from 'next/font/google';
import { i18n } from '@/config/i18n.config';
import type { Locale } from '@/config/i18n.config';
import { getDictionary } from '@/dictionaries/get-dictionary';
import { Providers } from '@/components/layout/Providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import '../global.css';

const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const fontHeading = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export const metadata = {
  title: {
    template: '%s | OH Hoteis',
    default: 'OH Hoteis | Sua Próxima Estadia de Luxo',
  },
  description: 'Descubra destinos incríveis e hospede-se com conforto e sofisticação em nossas unidades exclusivas.',
};

// --- CORRECCIÓN 1: La función ahora es `async` ---
export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {
  // --- CORRECCIÓN 2: Usamos `await` para desestructurar `params` ---
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return (
    // --- CORRECCIÓN 3: Usamos la variable `lang` ya extraída ---
    <html lang={lang} suppressHydrationWarning>
      <head />
      <body
        className={`${fontSans.variable} ${fontHeading.variable} font-sans antialiased`}
      >
        <Providers>
          <div className="flex min-h-screen flex-col bg-background text-foreground">
            <Header dictionary={dictionary} />
            <main className="flex-grow">{children}</main>
            <Footer dictionary={dictionary} />
          </div>
        </Providers>
      </body>
    </html>
  );
}
