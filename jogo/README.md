# Jhonata Rodrigues: Quase em Produção

Portfólio jogável estático em React, TypeScript e TanStack Start, com três fases, versão em texto e conteúdo PT-BR/EN. Não exige backend.

## Desenvolvimento e testes

```sh
bun install
bun run dev
bun run test
```

## Build para a raiz do domínio ou preview

```sh
bun run build
```

O script executa `vite build` com `VITE_BASE_PATH=/` por padrão. Os arquivos públicos ficam em `dist/client/`; as páginas estáticas são `dist/client/index.html` e `dist/client/portfolio/index.html`.

## Build para https://jhonatarodrigues.com/jogo/

```sh
bun run build:game
```

Esse script executa `VITE_BASE_PATH=/jogo/ vite build`. Também é possível usar explicitamente:

```sh
VITE_BASE_PATH=/jogo/ bun run build
```

A saída continua em `dist/client/`, com `index.html` e `portfolio/index.html`. Publique o **conteúdo** de `dist/client/` dentro do diretório `jogo/` no document root do domínio, formando `/jogo/index.html` e `/jogo/portfolio/index.html` no servidor. Assets e links internos usam `/jogo/`, e ambas as URLs podem ser recarregadas diretamente. Não é necessário Nitro nem servidor de aplicação.

## Estrutura

- `src/game/engine.ts`: física, dano, vidas, checkpoints, inimigos e placar.
- `src/game/levels.ts`: mapas, commits com IDs estáveis e patrulhas.
- `src/game/renderer.ts`: desenho em canvas e pixel art.
- `src/lib/content.ts`: narrativa, portfólio e traduções.
