// RUTA: oh-hoteis/src/components/sections/AmenitiesSection.tsx
// VERSIÓN: Definitiva, com correção de tipo para o mapa de ícones.

'use client';

import { motion } from 'framer-motion';
// --- CORREÇÃO 1: Importar ícones explicitamente ---
// Em vez de importar tudo com '*', importamos apenas os componentes de ícone
// que sabemos que vamos usar, além do tipo LucideIcon.
import {
  Waves,
  Coffee,
  MapPin,
  BedDouble,
  PawPrint,
  Sparkles,
  Mountain,
  Flame,
  HelpCircle, // Importamos também nosso ícone de fallback
  type LucideIcon,
} from 'lucide-react';
import type { Amenity } from '@/lib/types';

/**
 * Propiedades que espera el componente AmenitiesSection.
 * @param amenities - Un array de objetos de tipo Amenity.
 */
type AmenitiesSectionProps = {
  amenities: Amenity[];
};

// --- CORREÇÃO 2: Construir o mapa manualmente ---
// Criamos um objeto onde as chaves são strings (que correspondem ao `iconName`
// dos nossos dados) e os valores são os componentes de ícone importados.
// Isso garante 100% de segurança de tipos.
const iconMap: { [key: string]: LucideIcon } = {
  Waves,
  Coffee,
  MapPin,
  BedDouble,
  PawPrint,
  Sparkles,
  Mountain,
  Flame,
};

// --- Variantes de Animação (Framer Motion) ---
const gridContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
} as const;

const amenityItemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
} as const;

/**
 * Componente `AmenitiesSection`
 *
 * Muestra una cuadrícula animada de las comodidades de un hotel.
 * Está diseñado como un Client Component que recibe los datos como props,
 * lo que lo hace reutilizable y compatible con React Server Components.
 */
export function AmenitiesSection({ amenities }: AmenitiesSectionProps) {
  return (
    <section id="informacoes" className="w-full bg-secondary py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6"
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {amenities.map((amenity, index) => {
            // --- LÓGICA DE RENDERIZADO DINÁMICO (Agora 100% seguro) ---
            // Usamos o `amenity.iconName` (string) para buscar o componente no `iconMap`.
            // Se não for encontrado, usamos o componente `HelpCircle` importado como fallback.
            const IconComponent = iconMap[amenity.iconName] || HelpCircle;

            return (
              <motion.div
                key={index}
                className="flex flex-col items-center text-center text-secondary-foreground"
                variants={amenityItemVariants}
              >
                <div className="rounded-full bg-background p-4">
                  <IconComponent className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-bold">{amenity.title}</h3>
                <p className="mt-1 text-sm text-secondary-foreground/80">
                  {amenity.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
