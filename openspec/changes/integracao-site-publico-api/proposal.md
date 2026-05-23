# Proposta: Integração do Site Público com a API

## Problema

O site público (`web/`) foi construído com componentes Angular funcionais, mas todos usam dados estáticos hardcoded. A API REST (`server/`) já expõe endpoints completos para serviços, posts e configurações do site — porém nenhum componente do frontend os consome. O resultado é um site desconectado do CMS que a cliente administrará pelo painel admin.

## Solução

Conectar cada seção do site público ao endpoint correspondente da API, tornando os dados gerenciáveis via painel admin sem alterar código.

### Escopo desta mudança

| Componente / Página | Endpoint consumido | O que muda |
|---|---|---|
| `HomeServices` | `GET /api/services` | Exibe os 4 primeiros serviços ordenados |
| `HomeBlog` | `GET /api/posts` | Exibe os 4 posts publicados mais recentes |
| `Services` (`/servicos`) | `GET /api/services` | Lista completa de serviços dinâmica |
| `Blog` (`/blog`) | `GET /api/posts` | Lista paginada de posts publicados |
| Nova rota `/blog/:slug` | `GET /api/posts/:slug` | Página de leitura de post individual |
| `NavbarComponent` e `FooterComponent` | `GET /api/settings` | Telefone, WhatsApp, e-mail, redes sociais |

### O que é criado/alterado

- `web/src/app/api.service.ts` — serviço Angular com `HttpClient` (criado do zero)
- `web/src/app/app.config.ts` — adicionar `provideHttpClient()`
- `web/src/app/app.routes.ts` — adicionar rota `/blog/:slug`
- `web/src/app/pages/blog-post/` — novo componente de leitura de post
- 5 componentes existentes atualizados para consumir a API

## Não está no escopo

- SSR / Angular Universal (mudança separada)
- Formulário de contato (mudança separada)
- Paginação com query params na URL
- Cache ou estratégia de prefetch avançada
- Tratamento de rich text / markdown no conteúdo do post

## Critérios de aceite

- Dados dos serviços e posts aparecem no site vindos da API (visível em `docker compose up`)
- Telefone e WhatsApp no rodapé vêm da chave `phone` e `whatsapp` de `/api/settings`
- Acessar `/blog/slug-inexistente` retorna 404 ou redireciona para `/blog`
- Nenhum dado estático hardcoded permanece nos componentes afetados
