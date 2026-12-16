# Jhonata Rodrigues — Build da Vida Real

Portfólio single-page em português e inglês. React, TypeScript e Vite, com retrato e fontes locais. Sem backend, autenticação, banco de dados ou credenciais.

O código do portfólio está na raiz. O código de **Quase em Produção** fica em [`jogo/`](jogo/README.md). Cada projeto tem seu próprio `package.json`.

## Preview de desenvolvimento

```sh
npm install
npm run dev
```

A estrutura TanStack Start é mantida para o preview obrigatório do Lovable. A página compartilhada fica em `src/components/portfolio.tsx`.

## Saída estática para VPS Hostinger

```sh
npm run build
```

O comando gera `dist/index.html`, `dist/assets/`, `dist/fonts/`, `dist/images/` e favicon. O HTML já contém o conteúdo completo: não há tela de loading nem espera pelo JavaScript para mostrar a apresentação. React hidrata apenas as interações. A renderização do HTML ocorre durante a compilação; nenhum processo Node ou TanStack Start precisa rodar na VPS.

Sirva **o conteúdo de dist** na raiz pública do domínio usando o servidor estático da VPS. Não envie `src`, `node_modules` ou o projeto inteiro para a pasta pública. Os caminhos de imagens, fontes e navegação são relativos à raiz do domínio. Para conferir localmente a exportação:

```sh
npm run preview
```

Para o jogo, execute `bun run build:game` dentro de `jogo/` e sirva o conteúdo de `jogo/dist/client/` na URL `/jogo/`. As duas builds podem ser geradas localmente sem credenciais da Hostinger.

## Verificações

```sh
npm run test -- --maxWorkers=2
```

Testes cobrem a sequência local de quatro etapas, bloqueio durante execução, repetição, anúncio de conclusão e preferência por movimento reduzido. Preview e exportação estática verificados em Chromium, em 1280×1800 e 390px; retrato carregado; sem overflow horizontal ou erros de console. Os quatro repositórios e a página de repositórios GitHub responderam HTTP 200. O LinkedIn retorna 999 para consultas automatizadas; o link usa exatamente o endereço fornecido pelo proprietário.

A imagem foi otimizada para JPEG de 900×893 (~120 KiB); o efeito monocromático é apenas CSS. As ilustrações de projetos são composições abstratas em CSS, não screenshots dos apps.
