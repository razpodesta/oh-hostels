# Plano de Projeto: Website de Elite para OH Hoteis

**Versão:** 1.0
**Data:** 2025-11-03
**Status:** Iniciação

## 1. Visão Geral e Objetivos

Este documento serve como a pedra angular para a transformação digital do **OH Hoteis**. O objetivo não é apenas criar um site, mas sim uma **experiência digital de luxo** que seja tão memorável quanto a estadia no próprio hotel.

Nossos pilares são:

*   **Experiência Imersiva:** Utilizar design sofisticado, animações fluidas (`Framer Motion`) e elementos visuais de alto impacto (vídeos, imagens de alta resolução) para transportar o usuário para o destino.
*   **Performance Intocável:** Garantir tempos de carregamento quase instantâneos, uma experiência de usuário impecável em qualquer dispositivo e uma base sólida para SEO de ponta.
*   **Arquitetura de Elite:** Construir uma base de código limpa, escalável e modular, utilizando as melhores práticas de desenvolvimento com Next.js, TypeScript e Tailwind CSS.

## 2. Análise do Estado Atual

O snapshot `oh-hoteis-snapshot.txt` revela um workspace Nx recém-criado, configurado com:

*   Uma aplicação Next.js (`oh-hoteis`) utilizando o App Router.
*   Tailwind CSS para estilização.
*   Playwright para testes E2E (`oh-hoteis-e2e`).
*   TypeScript para segurança de tipos.

O estado atual é um "boilerplate" (modelo inicial), o que nos dá a liberdade de construir nossa visão a partir de uma base limpa e bem-estruturada.

## 3. Arquitetura e Estrutura de Pastas Proposta

Para garantir organização e escalabilidade, adotaremos a seguinte estrutura de pastas dentro de `oh-hoteis/src/`:

```
oh-hoteis/src/
├── app/                  # Rotas, páginas e layouts principais
│   ├── (main)/           # Grupo de rotas para a página principal
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── global.css
│   └── layout.tsx        # Layout raiz
│
├── components/           # Componentes React reutilizáveis
│   ├── layout/           # Componentes de estrutura (Header, Footer)
│   ├── sections/         # Seções da página (Hero, RoomCarousel, Map, etc.)
│   └── ui/               # Componentes de UI genéricos (Buttons, Modals, Cards)
│
├── fonts/                # Arquivos de fontes locais (se necessário)
│
├── hooks/                # Hooks personalizados (ex: useScrollPosition)
│
├── lib/                  # Funções utilitárias e lógica de negócios
│
└── styles/               # Estilos adicionais ou de bibliotecas
```

## 4. Stack Tecnológico e Dependências

A base já está configurada. As seguintes dependências serão adicionadas para potencializar a experiência:

*   **Animação:** `framer-motion`
*   **Ícones:** `lucide-react`
*   **Tema (Dark/Light):** `next-themes`
*   **Carrossel:** `embla-carousel-react` (extremamente performático e personalizável)
*   **Mapas:** `@react-google-maps/api`

**Comando de Instalação:**
```bash
pnpm add framer-motion lucide-react next-themes embla-carousel-react @react-google-maps/api```

## 5. Plano de Ação Inicial (Fase 1)

O desenvolvimento será dividido em fases. A primeira fase foca em limpar o boilerplate e construir a fundação visual e estrutural.

**Tarefa 1: Limpeza e Configuração**
-   [ ] **`oh-hoteis/src/app/global.css`:** Remover completamente os estilos boilerplate e redefinir com as diretivas base do Tailwind (`@tailwind base; @tailwind components; @tailwind utilities;`) e estilos globais mínimos (ex: `scroll-behavior`).
-   [ ] **`oh-hoteis/src/app/page.tsx`:** Limpar todo o conteúdo HTML boilerplate, deixando apenas um container principal.
-   [ ] **`oh-hoteis/src/app/layout.tsx`:** Configurar as fontes principais (ex: Poppins, Montserrat via Google Fonts), o `ThemeProvider` e a estrutura básica do `<body>`.
-   [ ] **`oh-hoteis/tailwind.config.js`:** Definir a paleta de cores primárias, fontes personalizadas (`fontFamily`), e outras configurações de tema para garantir consistência visual.

**Tarefa 2: Desenvolvimento dos Componentes de Layout**
-   [ ] Criar `oh-hoteis/src/components/layout/Header.tsx`.
-   [ ] Criar `oh-hoteis/src/components/layout/Footer.tsx`.
-   [ ] Criar `oh-hoteis/src/components/ui/ThemeToggle.tsx`.
-   [ ] Integrar `Header` e `Footer` no layout principal.

**Tarefa 3: Desenvolvimento da Seção Hero**
-   [ ] Criar `oh-hoteis/src/components/sections/HeroSection.tsx`.
-   [ ] Implementar o fundo de vídeo, texto animado e layout inicial.

## 6. Próximos Passos

Com este plano definido, nosso primeiro passo prático é executar a **Tarefa 1: Limpeza e Configuração**.

Quando estiver pronto, podemos começar a codificar o `layout.tsx` e o `tailwind.config.js` para estabelecer a identidade visual do projeto.

---


