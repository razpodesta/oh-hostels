// RUTA: oh-hoteis/src/components/ui/HotelCard.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import type { Hotel } from '@/lib/types';
import type { Locale } from '@/config/i18n.config';

// --- Tipos de Props ---
// El componente necesita saber los datos del hotel y el idioma actual
// para construir el enlace correcto.
type HotelCardProps = {
  hotel: Hotel;
  lang: Locale;
};

/**
 * Componente HotelCard
 *
 * Muestra una tarjeta de presentación para un hotel en la página del portal.
 * Incluye una imagen, nombre, ubicación y eslogan.
 * Al hacer clic, navega a la página de detalles de ese hotel en el idioma actual.
 */
export function HotelCard({ hotel, lang }: HotelCardProps) {
  // Para la imagen de la tarjeta, usamos la primera imagen del primer cuarto.
  // Si no hay imágenes, usamos un placeholder para evitar errores.
  const imageUrl = hotel.rooms[0]?.images[0] || '/logos/placeholder.jpg'; // Asegúrate de tener un placeholder

  return (
    // Envolvemos el Link en un motion.div para animar la aparición de la tarjeta.
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <Link
        href={`/${lang}/hoteis/${hotel.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-lg bg-secondary shadow-lg transition-shadow hover:shadow-2xl"
      >
        <div className="relative h-64 w-full overflow-hidden">
          <Image
            src={imageUrl}
            alt={`Foto de ${hotel.name}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="flex flex-grow flex-col p-6">
          <h3 className="font-heading text-2xl font-bold text-primary">
            {hotel.name}
          </h3>
          <div className="mt-2 flex items-center gap-2 text-sm text-foreground/80">
            <MapPin size={16} />
            <span>{hotel.location}</span>
          </div>
          <p className="mt-4 flex-grow text-foreground/90">{hotel.tagline}</p>
          <div className="mt-6 font-bold text-primary transition-colors group-hover:text-primary/80">
            Conhecer a unidade &rarr;
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
