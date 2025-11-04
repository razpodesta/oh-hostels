// RUTA: oh-hoteis/tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  // Habilitamos el modo oscuro basado en una clase en el elemento <html>
  darkMode: ['class'],
  content: [
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    // Extendemos el tema por defecto de Tailwind en lugar de sobreescribirlo.
    extend: {
      // Definimos nuestra paleta de colores de lujo.
      // Usamos variables CSS para que los colores puedan cambiar con el tema.
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
      },
      // Definimos las fuentes personalizadas que usaremos.
      fontFamily: {
        // Fuente principal para el cuerpo del texto
        sans: ['var(--font-sans)', 'sans-serif'],
        // Fuente elegante para los títulos
        heading: ['var(--font-heading)', 'serif'],
      },
      // Definimos breakpoints y otras propiedades personalizadas si es necesario.
      borderRadius: {
        lg: `var(--radius)`,
        md: `calc(var(--radius) - 2px)`,
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [],
};
