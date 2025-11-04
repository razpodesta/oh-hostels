// RUTA: oh-hoteis/src/app/[lang]/page.tsx
// VERSIÓN: Corregida para Next.js 15, usando async/await para `params`.

import { hotels } from '@/lib/hotels-data';
import type { Locale } from '@/config/i18n.config';
import { HotelCard } from '@/components/ui/HotelCard';

type HomePageProps = {
  params: {
    lang: Locale;
  };
};

// --- CORRECCIÓN 1: La función ahora es `async` ---
export default async function HomePage({ params }: HomePageProps) {
  // --- CORRECCIÓN 2: Usamos `await` para desestructurar `params` ---
  const { lang } = await params;

  return (
    <main>
      <section className="bg-background py-20 text-center sm:py-24">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-5xl font-bold text-primary md:text-6xl">
            Qual o seu próximo destino?
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/80">
            Do sul ao nordeste, seu lugar é aqui. Explore nossas unidades exclusivas.
          </p>
        </div>
      </section>

      <section className="bg-secondary py-20 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {hotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} lang={lang} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
