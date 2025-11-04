// RUTA: oh-hoteis/src/lib/types.ts
// VERSIÓN: Refactorizada para usar un `iconName` en lugar de un `LucideIcon`.

export interface Room {
  id: string;
  name: string;
  amenities: string[];
  capacity: string;
  images: string[];
}

export interface Amenity {
  // --- CORRECCIÓN AQUÍ ---
  iconName: keyof typeof import('lucide-react'); // Guardamos el nombre del icono como string
  title: string;
  description: string;
}

export interface Hotel {
  id: string;
  slug: string;
  name: string;
  location: string;
  tagline: string;
  heroVideo: string;
  rooms: Room[];
  amenities: Amenity[];
  mapCoordinates: {
    lat: number;
    lng: number;
  };
  address: string;
  bookingLink: string;
}
