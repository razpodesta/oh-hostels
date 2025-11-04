// RUTA: oh-hoteis/src/lib/hotels-data.ts
// VERSIÓN: Refactorizada para que los iconos sean strings serializables.

import type { Hotel } from './types';

// Los iconos ya no se importan aquí, ya que solo pasamos sus nombres como strings.
// El componente cliente se encargará de importar y renderizar el componente de icono real.

export const hotels: Hotel[] = [
  {
    id: 'ohc',
    slug: 'open-house-canasvieiras',
    name: 'Open House Canasvieiras',
    location: 'Florianópolis, SC',
    tagline: 'Desfrute da comodidade de hospedar frente mar',
    heroVideo: '/videos/hero-open-house.mp4',
    bookingLink: 'https://www.booking.com/hotel/br/open-house-canasvieiras.pt-br.html',
    rooms: [
      {
        id: 'ohc-suite-casal',
        name: 'Suíte Casal',
        amenities: ['1 Cama casal', 'Ar condicionado', 'Roupas de cama e Toalhas', 'Banheiro privativo interno', 'Frigobar, TV e Wifi'],
        capacity: '2 pessoas',
        images: ['/quartos/suite-casal-1.jpg', '/quartos/suite-casal-2.jpg'],
      },
      {
        id: 'ohc-quarto-familia',
        name: 'Quarto Família',
        amenities: ['1 Cama casal e 2 Camas solteiro', 'Ar condicionado e Wifi', 'Banheiro privativo externo', 'Roupas de cama e Toalhas'],
        capacity: '4 pessoas',
        images: ['/quartos/quarto-familia-1.jpg', '/quartos/quarto-familia-2.jpg'],
      },
    ],
    amenities: [
      { iconName: 'Waves', title: 'Frente para o mar', description: 'A poucos passos da praia' },
      { iconName: 'Coffee', title: 'Café da manhã', description: 'Incluído na hospedagem' },
      { iconName: 'MapPin', title: 'Localização', description: 'Privilegiada e de fácil acesso' },
      { iconName: 'BedDouble', title: 'Acomodações', description: 'Econômicas e confortáveis' },
      { iconName: 'PawPrint', title: 'Pet Friendly', description: 'Seu pet é bem-vindo' },
      { iconName: 'Sparkles', title: 'Camareira', description: 'Limpeza e organização diária' },
    ],
    mapCoordinates: { lat: -27.4334, lng: -48.4556 },
    address: 'Rua das Gaivotas, 123, Canasvieiras, Florianópolis - SC',
  },
  {
    id: 'vcg',
    slug: 'villa-chales-gramado',
    name: 'Villa Chalés Gramado',
    location: 'Gramado, RS',
    tagline: 'Sua fuga romântica na Serra Gaúcha',
    heroVideo: '/videos/hero-gramado.mp4',
    bookingLink: 'https://www.booking.com/hotel/br/villa-chales-gramado.pt-br.html',
    rooms: [
      {
        id: 'vcg-chale-luxo',
        name: 'Chalé Luxo com Lareira',
        amenities: ['1 Cama queen size', 'Lareira', 'Cozinha compacta', 'Banheira de hidromassagem', 'Wifi e TV a cabo'],
        capacity: '2 pessoas',
        images: ['/quartos/chale-gramado-1.jpg', '/quartos/chale-gramado-2.jpg'],
      },
    ],
    amenities: [
      { iconName: 'Mountain', title: 'Vista para a Serra', description: 'Paisagens deslumbrantes' },
      { iconName: 'Flame', title: 'Ambiente Aconchegante', description: 'Ideal para casais' },
      { iconName: 'Coffee', title: 'Café da manhã colonial', description: 'Sabores da região' },
      { iconName: 'MapPin', title: 'Perto do Centro', description: 'A 5 min da Rua Coberta' },
    ],
    mapCoordinates: { lat: -29.3775, lng: -50.8752 },
    address: 'Av. das Hortênsias, 456, Centro, Gramado - RS',
  },
  // TODO: Adicionar os dados para o Pelourinho Boutique Hotel
];
