# ONG / Vue 3

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

Plataforma de ONG/captação em Vue 3 + Tailwind: campanhas com meta de arrecadação, doação única/recorrente, transparência, e gestão (campanhas, doações, doadores, projetos) com dashboard de arrecadação. i18n pt-BR/en/es, PWA, dark mode.

## Destaques

- Campanhas com barra de meta de arrecadação
- Doação única e recorrente
- Doadores, projetos e voluntários
- Dashboard: arrecadação, recorrentes, meta%
- i18n pt-BR/en/es, PWA, dark mode

## Telas em destaque

- Campanhas: Meta e progresso
- Doar: Única ou recorrente
- Doadores: Histórico e recorrência
- Dashboard: Arrecadação por causa

## Stack

- Vue 3
- TypeScript
- Vite 6
- Tailwind CSS v4
- Pinia
- Vue Router 4
- ApexCharts
- VeeValidate

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `gestor@ong.org` / `demo123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.

## Estrutura do projeto

```
src/
├── assets/  styles
├── components/  app, layout, ngo, ui
├── composables/
├── data/
├── i18n/  locales
├── lib/
├── router/
├── stores/
├── views/  app, public
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias, com as mesmas telas e a mesma identidade visual. Todas são gratuitas:

- React 19: https://github.com/danilo62x/ngo-react
- Angular 19: https://github.com/danilo62x/ngo-angular
- Laravel 11: https://github.com/danilo62x/ngo-laravel
- HTML estático: https://github.com/danilo62x/ngo-html

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
