# Tarefas: Módulo Administrativo e Autenticação

## 1. Backend: Usuário Padrão (Seed)
- [x] Criar script `seed.ts` no `server/prisma`.
- [x] Adicionar um admin inicial com e-mail e senha criptografada (bcrypt).
- [x] Configurar no `package.json` o comando de seed do Prisma e executá-lo. (Corrigido para Prisma v7 com driver adapter)

## 2. Admin Frontend: Configuração e Auth
- [x] Inicializar projeto `admin` (Angular 21 + TailwindCSS).
- [x] Instalar dependências (`npm install`).
- [x] Criar `AuthService` para realizar a comunicação com `/api/auth/login` e salvar o JWT no localStorage.
- [x] Criar `AuthGuard` para bloquear acesso a rotas do painel sem o token.
- [x] Criar `AuthInterceptor` para injetar o header `Authorization: Bearer <token>`.
- [x] Criar a estrutura base de rotas no `app.routes.ts`.

## 3. Infraestrutura: Docker
- [x] Corrigir `server/Dockerfile` (Compilação TS + Prisma Generate).
- [x] Corrigir `server/tsconfig.json` (Remover prisma do build).
- [x] Criar `admin/Dockerfile` e `admin/nginx.conf`.
- [x] Adicionar serviço `admin` ao `docker-compose.yml`.
- [x] Configurar `DATABASE_URL` no `docker-compose.yml` para comunicação interna.

## 4. Frontend: Telas Administrativas (Tailwind + Standalone)
- [x] Criar componente `Login`.
- [x] Criar `AdminLayout` contendo Sidebar/Header.
- [x] Criar `Dashboard` (tela inicial com atalhos).
- [x] Criar Serviços HTTP (Posts, Services, Settings) no Angular (ApiService).
- [x] Criar Interface de Gerenciamento de Configurações (Settings).
- [x] Criar Interface de Gerenciamento de Serviços (CRUD).
- [x] Criar Interface de Gerenciamento de Posts (Markdown CRUD).

## 5. Finalização
- [/] Testar todos os endpoints (Login, criação, edição, deleção e upload de imagem) via UI.
- [ ] Validar SEO e Breadcrumbs.
