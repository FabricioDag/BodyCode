# BodyCode

O BodyCode é uma aplicação web desenvolvida para permitir
o gerenciamento e o compartilhamento de medidas corporais,
facilitando a utilização dessas informações por sistemas
externos.

O projeto foi desenvolvido como parte do curso de Análise
e Desenvolvimento de Sistemas da PUCRS.

## Funcionalidades

- Cadastro e autenticação de usuários.
- Encerramento de sessão.
- Cadastro, consulta, edição e exclusão de medidas corporais.
- Geração de códigos de compartilhamento.
- Consulta externa de medidas por meio de uma API REST.
- Revogação do compartilhamento.
- Exclusão de conta e dos dados associados.

## Tecnologias utilizadas

### Frontend

- React
- TypeScript
- Vite

### Backend

- Node.js
- Express
- TypeScript

### Banco de dados e autenticação

- Supabase
- PostgreSQL
- Supabase Auth

### Infraestrutura e DevOps

- GitHub Actions
- Docker
- Docker Compose
- GitHub Container Registry
- Render
- Cloudflare Pages

## Estrutura do projeto

O projeto utiliza uma arquitetura monorepo gerenciada
por npm Workspaces.

- `apps/web`: aplicação frontend.
- `apps/api`: API REST.
- `.github/workflows`: pipelines de integração contínua.
- `docker-compose.yml`: configuração dos containers.
- `package.json`: configuração do monorepo.

## Pré-requisitos

- Git
- Node.js 22
- npm
- Docker (opcional)
- Projeto configurado no Supabase

## Instalação

Clone o repositório:

```bash
git clone https://github.com/FabricioDag/BodyCode.git
cd BodyCode
```

Instale as dependências:

```bash
npm ci
```

## Configuração do ambiente

Configure as variáveis de ambiente necessárias para
a comunicação entre o frontend, o backend e o Supabase.

No diretório `apps/web`, crie um arquivo `.env`:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sua-chave-publica
VITE_API_URL=http://localhost:3000
```

Configure também as variáveis de ambiente exigidas
pela API de acordo com sua configuração de backend.

Credenciais privadas e chaves administrativas não
devem ser versionadas no repositório.

## Execução local

Para iniciar o frontend:

```bash
npm run dev:web
```

Para iniciar o backend, utilize outro terminal:

```bash
npm run dev:api
```

Acesse o endereço apresentado pelo Vite no terminal.

A API utiliza a porta 3000 na configuração local.

## Build

Build do frontend:

```bash
npm run build --workspace=apps/web
```

Build do backend:

```bash
npm run build --workspace=apps/api
```

Validação estática do frontend:

```bash
npm run lint --workspace=apps/web
```

## Execução utilizando Docker

Para construir e inicializar os serviços configurados:

```bash
docker compose up --build -d
```

Para verificar os containers:

```bash
docker compose ps
```

Para visualizar os logs:

```bash
docker compose logs -f
```

Para encerrar os serviços:

```bash
docker compose down
```

## Integração contínua

O projeto utiliza GitHub Actions para automatizar
a validação e a construção das aplicações.

A pipeline contempla:

- Instalação das dependências.
- Validação estática do frontend.
- Build do frontend.
- Build do backend.
- Construção e publicação da imagem Docker da API.

## Deploy

O projeto utiliza uma infraestrutura distribuída:

| Componente | Serviço |
|---|---|
| Frontend | Cloudflare Pages |
| Backend | Render |
| Banco de dados | Supabase |
| Autenticação | Supabase Auth |
| Imagens Docker | GitHub Container Registry |

## Links do projeto

- [Aplicação publicada](https://bodycode.pages.dev/)

## Entrega acadêmica

A versão correspondente à entrega da Fase 2 está
disponível na branch `entrega-fase-2`.

Data da entrega: 17/12/2026.

## Autor

Fabrício D'Agostini Machado

Análise e Desenvolvimento de Sistemas - PUCRS
