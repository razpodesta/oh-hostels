// RUTA: oh-hoteis/src/components/ui/RoomCard.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, BedDouble, Users } from 'lucide-react';

// Tipamos las propiedades que recibirá el componente para asegurar la consistencia.
interface RoomCardProps {
  room: {
    name: string;
    amenities: string[];
    capacity: string;
    images: string[];
  };
}

// Variantes de animación para la transición de las imágenes en el carrusel.
const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
  }),
};

export function RoomCard({ room }: RoomCardProps) {
  // 'page' representa el índice de la imagen actual en el carrusel.
  // 'direction' nos ayuda a determinar si la animación debe ser hacia la izquierda o derecha.
  const [[page, direction], setPage] = useState([0, 0]);

  const imageIndex = page % room.images.length;

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  return (
    <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-lg bg-secondary/50 p-4 md:grid-cols-2 md:gap-12 md:p-8">
      {/* Columna de Información */}
      <div className="flex flex-col">
        <h3 className="font-heading text-3xl font-bold text-primary">
          {room.name}
        </h3>
        <ul className="mt-4 space-y-2">
          {room.amenities.map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              <BedDouble className="h-5 w-5 text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-center gap-2 rounded-md bg-accent p-2 text-accent-foreground">
          <Users className="h-5 w-5" />
          <span className="font-semibold">{room.capacity}</span>
        </div>
      </div>

      {/* Columna del Carrusel de Imágenes */}
      <div className="relative h-80 w-full overflow-hidden rounded-md">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={page}
            className="absolute h-full w-full"
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
          >
            <Image
              src={room.images[imageIndex]}
              alt={`Imagem de ${room.name} ${imageIndex + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Botones de Navegación */}
        <button
          className="absolute top-1/2 left-2 z-10 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/80"
          onClick={() => paginate(-1)}
          aria-label="Imagem anterior"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          className="absolute top-1/2 right-2 z-10 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/80"
          onClick={() => paginate(1)}
          aria-label="Próxima imagem"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
