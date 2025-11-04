// RUTA: oh-hoteis/src/components/sections/RoomsSection.tsx
'use client';

import { motion } from 'framer-motion';
import { RoomCard } from '@/components/ui/RoomCard';

// En un proyecto real, estos datos vendrían de un CMS o una API.
const roomsData = [
  {
    id: 'suite-casal',
    name: 'Suíte Casal',
    amenities: [
      '1 Cama casal',
      'Ar condicionado',
      'Roupas de cama e Toalhas',
      'Banheiro privativo interno',
      'Frigobar, TV e Wifi',
    ],
    capacity: '2 pessoas',
    images: ['/quartos/suite-casal-1.jpg', '/quartos/suite-casal-2.jpg'],
  },
  {
    id: 'quarto-familia',
    name: 'Quarto Família',
    amenities: [
      '1 Cama casal e 2 Camas solteiro',
      'Ar condicionado e Wifi',
      'Banheiro privativo externo',
      'Roupas de cama e Toalhas',
    ],
    capacity: '4 pessoas',
    images: ['/quartos/quarto-familia-1.jpg', '/quartos/quarto-familia-2.jpg'],
  },
  // ... Añadir más cuartos aquí siguiendo la misma estructura
];

export function RoomsSection() {
  return (
    <section id="quartos" className="w-full bg-background py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-heading text-4xl font-bold sm:text-5xl">Nossos Quartos</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/80">
            Conforto e comodidade para todos os tipos de viajantes. Escolha a acomodação perfeita para sua estadia.
          </p>
        </motion.div>

        <div className="mt-16 space-y-12">
          {roomsData.map((room) => (
             <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
             >
                <RoomCard room={room} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
