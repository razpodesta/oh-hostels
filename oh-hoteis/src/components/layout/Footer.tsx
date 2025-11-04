// RUTA: oh-hoteis/src/components/layout/Footer.tsx
// VERSIÓN: Completa, refactorizada para i18n

// --- Importaciones de Núcleo y Externas ---
import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Youtube, Facebook } from 'lucide-react';

// --- Definición de Tipos ---
// Definimos la "forma" de las traducciones que este componente espera recibir.
type FooterProps = {
  dictionary: {
    footer: {
      rights_reserved: string;
      created_with: string;
    };
  };
};

// --- Datos de Configuración ---
// Mantenemos los datos de los enlaces sociales aquí para una fácil modificación.
const socialLinks = [
  { href: '#', icon: Instagram, label: 'Instagram' },
  { href: '#', icon: Youtube, label: 'Youtube' },
  { href: '#', icon: Facebook, label: 'Facebook' },
];

/**
 * Componente `Footer`
 *
 * Pie de página persistente del sitio, ahora completamente dinámico y multilingüe.
 * Consume textos de un diccionario i18n.
 *
 * @param dictionary - Objeto que contiene las traducciones para el pie de página.
 */
export function Footer({ dictionary }: FooterProps) {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 py-8 text-center md:grid-cols-3 md:text-left">
        {/* Columna 1: Logo */}
        <div className="flex justify-center md:justify-start">
          <Link href="/">
            <Image
              src="/logos/logo-open-house.png" // RECUERDA: Reemplazar con la ruta real de tu logo
              alt="Logo OH Hoteis"
              width={180}
              height={50}
              className="object-contain"
            />
          </Link>
        </div>

        {/* Columna 2: Copyright (Texto dinámico desde el diccionario) */}
        <div className="text-sm">
          <p>&copy; {new Date().getFullYear()} OH Hoteis. {dictionary.footer.rights_reserved}</p>
          <p>{dictionary.footer.created_with}</p>
        </div>

        {/* Columna 3: Redes Sociales */}
        <div className="flex justify-center gap-4 md:justify-end">
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Siga-nos no ${label}`}
              className="rounded-full bg-background p-2 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
