# Contexto do Backend - Chácara Psi

Este documento define as diretrizes, arquitetura e modelagem de dados para a construção do backend do site Chácara Psi. O objetivo principal do backend é fornecer uma API para o site (frontend) e servir como um CMS (Content Management System) simples e sob medida para o administrador gerenciar o conteúdo do site.

## 1. Requisitos Principais
Conforme alinhado anteriormente, o admin precisará gerenciar:
*   **Blog**: Publicar, editar e excluir artigos.
*   **Serviços**: Editar informações das páginas de produtos/serviços.
*   **Configurações Gerais**: Atualizar telefone, endereço, redes sociais e textos base do site.

## 2. Stack Tecnológica Proposta
*   **Linguagem**: TypeScript / Node.js
*   **Framework Web**: Express.js
*   **Banco de Dados**: PostgreSQL (já configurado no `docker-compose.yml`).
*   **ORM**: Prisma ORM (Excelente tipagem com TypeScript e migrações fáceis)
*   **Autenticação**: JWT (JSON Web Tokens) para a área administrativa.
*   **Upload de Arquivos (Imagens)**: Multer + Armazenamento local (volume do Docker)

## 3. Modelagem de Dados Inicial (Rascunho)

### Tabela: `User` (Administradores)
*   `id` (UUID)
*   `name` (String)
*   `email` (String, Unique)
*   `password_hash` (String)
*   `created_at`, `updated_at`

### Tabela: `Post` (Artigos do Blog)
*   `id` (UUID)
*   `title` (String)
*   `slug` (String, Unique) - ex: "como-lidar-com-ansiedade"
*   `content` (Text/Rich Text HTML)
*   `excerpt` (String) - Resumo para a home/listagem
*   `cover_image_url` (String) - Imagem de capa
*   `category` (String) - ex: "Ansiedade", "Relacionamentos"
*   `published` (Boolean) - Rascunho vs Publicado
*   `created_at`, `updated_at`

### Tabela: `Service` (Serviços Oferecidos)
*   `id` (UUID)
*   `title` (String)
*   `slug` (String, Unique)
*   `description` (Text)
*   `icon` (String) - Nome do ícone do Material Symbols
*   `order` (Int) - Ordem de exibição
*   `created_at`, `updated_at`

### Tabela: `SiteSetting` (Configurações Gerais)
Pode ser estruturada como Chave-Valor para maior flexibilidade.
*   `key` (String, Unique) - ex: `phone`, `address`, `instagram_url`, `hero_text`
*   `value` (Text)

## 4. Estrutura da API (Endpoints Principais)

### Públicos (Frontend consome)
*   `GET /api/posts` (Lista posts, com paginação)
*   `GET /api/posts/:slug` (Detalhes do post)
*   `GET /api/services` (Lista serviços)
*   `GET /api/settings` (Retorna configurações gerais)

### Privados (Painel Admin consome - Requer JWT)
*   `POST /api/auth/login`
*   `CRUD /api/admin/posts`
*   `CRUD /api/admin/services`
*   `PUT /api/admin/settings`
*   `POST /api/upload` (Upload de imagens)

---

## ❓ Perguntas para Definir o Contexto (Precisamos decidir antes de codar):

1.  **Framework Node.js**: Qual a sua preferência? Express puro (mais leve), NestJS (arquitetura mais robusta estilo Angular) ou outro?
2.  **ORM**: Podemos seguir com o Prisma ORM? Ele acelera muito o desenvolvimento.
3.  **Upload de Imagens**: Para as capas do blog e afins, prefere salvar na própria máquina (usando volumes do Docker) ou prefere já integrar um serviço gratuito como o Cloudinary (ideal para não perder imagens se o container for destruído)?
4.  **Editor de Texto do Blog**: O front admin vai precisar enviar HTML formatado (negrito, links, etc). O backend deve apenas aceitar a string de HTML ou prefere usar algum formato específico como Markdown?
