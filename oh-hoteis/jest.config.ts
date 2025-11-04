// oh-hoteis/jest.config.ts

import { Config } from 'jest';

// Usamos 'require' para importar el preset de Jest de Nx, evitando el error TS7016.
// El preset global de Nx está en la raíz del workspace (../jest.preset.js).
const nxPreset = require('../jest.preset');

const config: Config = {
  // Hereda la configuración base de Nx
  ...nxPreset,

  // Directorio raíz para la búsqueda de archivos de prueba
  // Debe ser '.' para que las rutas internas funcionen correctamente.
  rootDir: '.',

  // Nombre del proyecto
  displayName: 'oh-hoteis',

  // PATRÓN DE BÚSQUEDA CORREGIDO:
  // Esto le dice a Jest que busque en el directorio 'specs' de tu proyecto.
  testMatch: ['<rootDir>/specs/**/*.spec.ts', '<rootDir>/specs/**/*.spec.tsx'],

  // Configuración de entorno de prueba para React
  testEnvironment: 'jsdom',

  // Configuración de transformadores para TypeScript y JSX
  transform: {
    '^.+\\.[tj]sx?$': [
      '@swc/jest',
      {
        jsc: {
          transform: {
            react: {
              runtime: 'automatic',
            },
          },
        },
      },
    ],
  },

  // Configuración de módulos (para manejar alias como '@/...')
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },

  // Configuración de cobertura de código
  coverageDirectory: '../coverage/oh-hoteis',

  // Archivo de configuración que se ejecuta antes de las pruebas
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
};

export default config;
