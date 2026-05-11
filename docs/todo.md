# Roadmap do Projeto (To-Do)

Este documento guia o que precisa ser construído em todo o ciclo de desenvolvimento do MVP. Marque com `[x]` as tarefas concluídas.

## 🛠️ Infraestrutura e Setup
- [x] Configuração do repositório (Git) e estrutura base de pastas
- [x] Setup do Workspace (Concurrently para Front + Back)
- [x] Configuração de Linters (ESLint, Prettier, Husky)
- [x] Criação da pasta `docs/` e arquivos de contexto

## 🎨 Frontend (Angular 17+ & TailwindCSS)
**Arquitetura Base**
- [x] Configuração do Tailwind (Cores, Fontes, Tokens baseados no mockup)
- [x] Quebrar layout base em componentes Standalone (Navbar, Hero, Footer, etc)
- [ ] Configuração do Angular Router (Rotas do site)

**Páginas (UI/UX)**
- [ ] **Home (`/`)**: Refinar responsividade e animações.
- [ ] **Quem Somos (`/sobre`)**: Criar componente de página e preencher com textos-base.
- [ ] **Serviços (`/servicos`)**: Criar listagem dinâmica de tratamentos.
- [ ] **Contato (`/contato`)**: Criar formulário reativo com validações.
- [ ] **Blog (`/blog`)**: Interface visual dos artigos (Opcional no MVP?).

**Integrações Front**
- [ ] Conectar formulário de contato com o Backend.
- [ ] Consumir itens do carrossel na Home (4 serviços/produtos e 4 posts do blog).
- [ ] Construir página de Blog (leitura de posts).
- [ ] Componentizar dados gerais do site (telefone, email, redes sociais) para virem da API.

## ⚙️ Backend (Node.js & Express)
**Arquitetura Base**
- [ ] Configurar servidor Express com middlewares de segurança (Helmet, CORS).
- [ ] Configurar conexão com o Banco de Dados (PostgreSQL).
- [ ] Estruturar pastas (Routes, Controllers, Models, Services).
- [ ] Configurar autenticação (JWT) para as rotas administrativas.

**Painel Administrativo (CMS Customizado)**
- [ ] **Blog:** CRUD completo para criação e edição de postagens (com suporte a Rich Text e Imagens).
- [ ] **Produtos/Serviços:** CRUD completo para cadastro, edição de informações e fotos.
- [ ] **Informações Gerais:** Endpoint de atualização rápida de contatos, redes sociais e endereço do site.

**Endpoints Públicos (APIs do Site)**
- [ ] `POST /api/contact`: Receber formulários de contato e enviar e-mail.
- [ ] `GET /api/public/home`: Retornar combo de 4 serviços e 4 posts recentes para popular o carrossel.
- [ ] `GET /api/public/posts`: Retornar lista de posts paginada e leitura individual.
- [ ] `GET /api/public/services`: Retornar lista completa de produtos/serviços.
- [ ] `GET /api/public/settings`: Retornar configurações gerais (telefones, endereços, redes sociais).

## 🚀 Deploy e Entrega
- [ ] Revisão de SEO (Meta tags, Titles, Open Graph images).
- [ ] Auditoria de Performance e Acessibilidade (Lighthouse).
- [ ] Setup do Banco de Dados em produção (Cloud).
- [ ] CI/CD Pipeline (GitHub Actions).
- [ ] Deploy Front (Vercel/Netlify ou Nginx/VPS).
- [ ] Deploy Back (Render/Railway ou Docker/VPS).
- [ ] Apontamento de DNS (`chacarapsi.com.br`).
