# BodyCode - API

API REST responsável pelas operações de backend
e pela integração do BodyCode com sistemas externos.

## Tecnologias

- Node.js
- Express
- TypeScript
- Supabase
- PostgreSQL

## Responsabilidades

- Comunicação com o banco de dados.
- Processamento das regras de negócio do backend.
- Validação dos códigos de compartilhamento.
- Disponibilização de medidas corporais para
  sistemas externos.
- Controle da validade do compartilhamento.

## Execução

A partir da raiz do monorepo:

```bash
npm ci
npm run dev:api
```

## Build

```bash
npm run build --workspace=apps/api
```

## Execução da versão compilada

```bash
npm run start --workspace=apps/api
```

## Containerização

A API possui um Dockerfile para construção
de sua imagem Docker.

A imagem é publicada no GitHub Container Registry
como parte do processo de distribuição.

## Deploy

A API é hospedada no Render.

## Documentação

Para instruções completas de instalação e configuração,
consulte o [README principal](../../README.md).
