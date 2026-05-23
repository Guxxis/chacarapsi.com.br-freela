# Proposta: SSR e SEO para o Site Público

## Problema

O site `web/` é uma Angular SPA que renderiza tudo no browser. Crawlers do Google veem apenas o `index.html` vazio até o JavaScript executar — o que prejudica o ranqueamento nas buscas locais (ex.: "Psicóloga em Chácara Santo Antônio SP"), que é o principal canal de aquisição da cliente.

## Solução

Habilitar Server-Side Rendering (SSR) no projeto `web/` via `@angular/ssr` (Angular Universal integrado ao Angular 17+). Com SSR, o HTML completo é enviado ao browser e ao crawler já na primeira requisição.

Complementarmente, tornar as meta tags de cada página dinâmicas (título, description, Open Graph), pois algumas páginas já usam `Title` e `Meta` com valores estáticos — basta garantir consistência e completude.

### Escopo desta mudança

- Adicionar `@angular/ssr` ao projeto `web/` com `ng add @angular/ssr`
- Criar/atualizar `server.ts` (Express para SSR) gerado pelo Angular CLI
- Ajustar `app.config.ts` para usar `provideClientHydration()` e a configuração de server
- Configurar `TransferState` para que dados carregados no servidor não sejam re-requisitados no browser
- Revisar e padronizar meta tags em todas as páginas (Home, Quem Somos, Serviços, Blog, Contato, BlogPost)
- Atualizar `Dockerfile` de `web/` para servir com Node.js (SSR) ao invés de Nginx puro

### Meta tags por página

| Página | `<title>` | `description` |
|---|---|---|
| Home | ChácaraPsi – Psicologia em Chácara Santo Antônio, SP | Psicoterapia individual, de casal e familiar. Atendimento humanizado em São Paulo. |
| Quem Somos | Quem Somos – ChácaraPsi | Conheça a equipe e a filosofia da clínica ChácaraPsi. |
| Serviços | Serviços – ChácaraPsi | Psicoterapia individual, de casal e orientação vocacional. |
| Blog | Blog – ChácaraPsi | Artigos sobre saúde mental, ansiedade, autoconhecimento e bem-estar. |
| `/blog/:slug` | `{post.title}` – ChácaraPsi | `{post.excerpt}` |
| Contato | Agende sua Consulta – ChácaraPsi | Entre em contato para agendar uma consulta presencial ou online. |

## Não está no escopo

- Sitemap XML
- robots.txt
- Schema.org / JSON-LD (rich results)
- Imagens Open Graph personalizadas
- Google Analytics / Tag Manager

## Critérios de aceite

- `curl http://localhost:4200/` retorna HTML completo com conteúdo visível (sem depender de JS)
- `curl http://localhost:4200/servicos` retorna HTML com os serviços renderizados
- Lighthouse SEO score ≥ 90 na Home
- Cada página tem `<title>` e `<meta name="description">` únicos e corretos
