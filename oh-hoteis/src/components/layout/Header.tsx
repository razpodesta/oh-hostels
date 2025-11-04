// RUTA: oh-hoteis/src/components/layout/Header.tsx
// VERSIÓN: Completa, refactorizada para i18n

'use client';

// --- Importaciones de Núcleo y Externas ---
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

// --- Importaciones de Componentes Internos ---
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

// --- Definición de Tipos ---
// Definimos la "forma" de las traducciones que este componente espera recibir.
// Esto garantiza que siempre le pasemos los datos correctos desde la página.
type HeaderProps = {
  dictionary: {
    header: {
      rooms: string;
      location: string;
      information: string;
      book_now: string;
    };
  };
};

/**
 * Componente `Header`
 *
 * Encabezado principal del sitio, completamente dinámico y multilingüe.
 * Características de élite:
 * - Transparente al inicio, con fondo sólido y desenfocado al hacer scroll.
 * - Menú móvil animado (off-canvas).
 * - Consume textos de un diccionario i18n para soportar múltiples idiomas.
 * - Incluye interruptor de tema y selector de idioma.
 */
export function Header({ dictionary }: HeaderProps) {
  // Estado para controlar la visibilidad del menú móvil.
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Estado para detectar si el usuario ha hecho scroll.
  const [hasScrolled, setHasScrolled] = useState(false);

  // Los enlaces de navegación se construyen dinámicamente usando el diccionario.
  const navLinks = [
    { href: '#quartos', label: dictionary.header.rooms },
    { href: '#localizacao', label: dictionary.header.location },
    { href: '#informacoes', label: dictionary.header.information },
  ];

  // Efecto para añadir un listener de scroll a la ventana.
  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    // Limpieza: se remueve el listener cuando el componente se desmonta.
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Efecto para bloquear el scroll del body cuando el menú móvil está abierto.
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        hasScrolled
          ? 'bg-background/80 shadow-md backdrop-blur-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logos/logo-open-house.png" // RECUERDA: Reemplazar con la ruta real de tu logo
            alt="Logo OH Hoteis"
            width={150}
            height={40}
            priority
            className="object-contain"
          />
        </Link>

        {/* Navegación para Escritorio */}
        <nav className="hidden items-center gap-6 md:flex">
          <ul className="flex gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-medium text-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <ThemeToggle />
          <LanguageSwitcher />

          <Link
            href="#reservar"
            className="rounded-md bg-primary px-4 py-2 font-bold text-primary-foreground transition-transform hover:scale-105"
          >
            {dictionary.header.book_now}
          </Link>
        </nav>

        {/* Controles para Móvil */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsMenuOpen(true)}
            className="p-2"
            aria-label="Abrir menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* Menú Desplegable Móvil (Off-canvas) */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/60 md:hidden"
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-background p-6"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex justify-end">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2"
                  aria-label="Fechar menu"
                >
                  <X size={28} />
                </button>
              </div>
              <nav className="mt-8 flex flex-col items-center gap-8">
                <ul className="flex flex-col gap-8 text-center">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="text-2xl font-bold text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="#reservar"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full rounded-lg bg-primary py-3 text-center text-xl font-bold text-primary-foreground"
                >
                  {dictionary.header.book_now}
                </Link>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
