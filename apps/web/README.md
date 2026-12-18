# BodyCode - Frontend

Aplicação web responsável pela interface do usuário
e pela interação com os serviços do BodyCode.

## Tecnologias

- React
- TypeScript
- Vite
- Supabase Auth

## Responsabilidades

- Cadastro e autenticação de usuários.
- Gerenciamento de medidas corporais.
- Gerenciamento do compartilhamento de dados.
- Comunicação com o backend.
- Gerenciamento da conta do usuário.

## Execução

A partir da raiz do monorepo:

```bash
npm ci
npm run dev:web
```

## Build

```bash
npm run build --workspace=apps/web
```

Os arquivos resultantes da compilação são
disponibilizados no diretório `dist`.

## Validação

```bash
npm run lint --workspace=apps/web
```

## Deploy

A aplicação frontend é hospedada no Cloudflare Pages.

## Documentação

Para instruções completas de instalação e configuração,
consulte o [README principal](../../README.md).
