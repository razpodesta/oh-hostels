// RUTA: oh-hoteis/src/components/sections/HeroSection.tsx
// VERSIÓN: Refactorizada para ser un componente dinámico y multilingüe

'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Link from 'next/link';

// --- Definición de Tipos ---
// Definimos las propiedades que este componente espera recibir.
// Ahora es reutilizable para cualquier hotel y cualquier idioma.
type HeroSectionProps = {
  heroVideo: string;
  dictionary: {
    hero: {
      tagline_line1: string;
      tagline_line2: string;
      sub_tagline: string;
    };
  };
};

// --- Variantes de Animación (Framer Motion) ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.5,
    },
  },
} as const;

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
} as const;

/**
 * Componente `HeroSection`
 *
 * Una sección de bienvenida cinematográfica y reutilizable que muestra un video de fondo
 * y un eslogan, ambos recibidos como propiedades.
 *
 * @param heroVideo - La ruta al archivo de video de fondo (ej: '/videos/hero-open-house.mp4').
 * @param dictionary - El objeto de traducciones para los textos del eslogan.
 */
export function HeroSection({ heroVideo, dictionary }: HeroSectionProps) {
  return (
    <section id="inicio" className="relative flex h-screen w-full items-center justify-center">
      {/* Contenedor del Video de Fondo (fuente dinámica) */}
      <div className="absolute top-0 left-0 h-full w-full overflow-hidden">
        <video
          key={heroVideo} // La 'key' es crucial para que React reemplace el video si cambia
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
          Seu navegador não suporta o formato de vídeo.
        </video>
      </div>

      {/* Superposición (Overlay) para legibilidad */}
      <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-t from-black/50 to-black/20" />

      {/* Contenido Principal (textos dinámicos desde el diccionario) */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center text-white"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={itemVariants}
          className="font-heading text-5xl font-bold leading-tight drop-shadow-lg md:text-7xl lg:text-8xl"
        >
          {dictionary.hero.tagline_line1}
          <br />
          {dictionary.hero.tagline_line2}
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="mt-4 max-w-xl text-lg text-gray-200 drop-shadow-md md:text-xl"
        >
          {dictionary.hero.sub_tagline}
        </motion.p>
      </motion.div>

      {/* Indicador de Scroll */}
      <motion.div
        className="absolute bottom-10 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, duration: 0.8 }}
      >
        <Link href="#quartos" aria-label="Rolar para a próxima seção">
          <ArrowDown
            size={40}
            className="animate-bounce text-white drop-shadow-lg"
          />
        </Link>
      </motion.div>
    </section>
  );
}
