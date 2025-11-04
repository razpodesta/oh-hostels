// RUTA: oh-hoteis/src/dictionaries/get-dictionary.ts
// VERSIÓN: Validada y completa

import 'server-only';
import type { Locale } from '@/config/i18n.config';

// Este objeto mapea cada 'locale' a una función de importación dinámica.
// Esto es clave para el 'code splitting': solo se carga el JSON del idioma solicitado.
const dictionaries = {
  'en-US': () => import('./en-US.json').then((module) => module.default),
  'es-ES': () => import('./es-ES.json').then((module) => module.default),
  'pt-BR': () => import('./pt-BR.json').then((module) => module.default),
};

// Esta función asíncrona busca y devuelve el diccionario correcto.
// Añadimos un 'fallback' al inglés por si un 'locale' no se encuentra,
// lo que hace nuestro código más robusto.
export const getDictionary = async (locale: Locale) => {
  const loader = dictionaries[locale] || dictionaries['en-US'];
  return loader();
};
