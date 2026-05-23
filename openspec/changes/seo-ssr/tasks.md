# Tasks: SSR e SEO para o Site Público

**Pré-requisito:** A mudança `integracao-site-publico-api` deve estar concluída (HttpClient e ApiService configurados).

---

## T1 — Adicionar Angular SSR ao projeto web/

**Arquivo:** `web/` (gerado pelo CLI), `web/angular.json`, `web/server.ts`

- Executar: `cd web && ng add @angular/ssr`
- O CLI vai:
  - Criar `web/server.ts`
  - Criar `web/src/app/app.config.server.ts`
  - Atualizar `angular.json` com targets `build:server` e `prerender`
- Verificar que `npm run build` gera `dist/web/browser/` e `dist/web/server/`

**Critério:** `npm run build` no `web/` conclui sem erros e cria pasta `dist/web/server/`.

---

## T2 — Atualizar app.config.ts com provideClientHydration

**Arquivo:** `web/src/app/app.config.ts`

- Adicionar `provideClientHydration(withEventReplay())` aos providers
- Garantir que `provideHttpClient(withFetch())` está presente (vem da mudança anterior)
- Resultado esperado:
  ```typescript
  providers: [
    provideRouter(routes),
    provideHttpClient(withFetch()),
    provideClientHydration(withEventReplay()),
  ]
  ```

**Critério:** `ng serve` e `ng build` sem erros de hidratação no console.

---

## T3 — Criar SeoService

**Arquivo:** `web/src/app/seo.service.ts` (criar)

- Injectable `providedIn: 'root'`
- Injetar `Title` e `Meta` do `@angular/platform-browser`
- Método `set(config: { title: string; description: string; ogTitle?: string })`
  - `Title.setTitle(config.title + ' – ChácaraPsi')`
  - `Meta.updateTag` para `description`, `og:title`, `og:description`, `og:type`

**Critério:** Injetar `SeoService` e chamar `set()` num componente altera o `<title>` visível na aba do browser.

---

## T4 — Aplicar SeoService em todas as páginas

**Arquivos:** todos os page components em `web/src/app/pages/`

Injetar `SeoService` e chamar no `ngOnInit` (ou constructor) de cada página:

- `home.ts` → `{ title: 'ChácaraPsi', description: 'Psicoterapia individual, de casal e familiar em São Paulo.' }`
- `about.ts` → `{ title: 'Quem Somos', description: 'Conheça a equipe e a filosofia da clínica ChácaraPsi.' }`
- `services.ts` → `{ title: 'Serviços', description: 'Psicoterapia individual, de casal e orientação vocacional.' }`
- `blog.ts` → `{ title: 'Blog', description: 'Artigos sobre saúde mental, ansiedade e autoconhecimento.' }`
- `contact.ts` → `{ title: 'Agende sua Consulta', description: 'Entre em contato para agendar uma consulta.' }`
- `blog-post.ts` → chamar `set()` após receber os dados do post: `{ title: post.title, description: post.excerpt ?? '' }`
- Remover os `this.titleSvc.setTitle()` e `this.meta.updateTag()` diretos que já existem, substituindo pelo `SeoService`

**Critério:** Cada página tem `<title>` único; inspecionar via `curl` o HTML da página SSR mostra o `<title>` correto no `<head>`.

---

## T5 — Atualizar Dockerfile de web/ para SSR

**Arquivo:** `web/Dockerfile`

- Stage 1 (build): `npm run build` (gera browser + server)
- Stage 2 (serve): imagem `node:22-alpine`, copiar `dist/web` e `node_modules`, `EXPOSE 4000`, `CMD ["node", "dist/web/server/server.mjs"]`
- Atualizar `docker-compose.yml`: port mapping `"4200:4000"` para o serviço `web`

**Critério:** `docker compose up web` sobe o container; `curl http://localhost:4200/` retorna HTML completo com conteúdo visível.

---

## Ordem de execução

T1 → T2 → T3 → T4 → T5
