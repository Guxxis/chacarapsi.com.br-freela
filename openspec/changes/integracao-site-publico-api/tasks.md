# Tasks: Integração do Site Público com a API

## T1 — Configuração base do HttpClient e modelos

**Arquivo:** `web/src/app/models.ts` (criar), `web/src/app/app.config.ts` (editar)

- Criar `web/src/app/models.ts` com interfaces `Service`, `Post`, `SiteSettings`
- Em `app.config.ts`, adicionar `provideHttpClient(withFetch())` ao array de providers
- Criar `web/src/environments/environment.ts` com `{ apiUrl: 'http://localhost:3000' }`
- Criar `web/src/environments/environment.prod.ts` com `{ apiUrl: '' }`

**Critério:** `ng build` não gera erros de tipo; `HttpClient` é injetável.

---

## T2 — ApiService

**Arquivo:** `web/src/app/api.service.ts` (criar)

- Injetar `HttpClient`
- Ler `apiUrl` de `environment.ts`
- Implementar:
  - `getSettings(): Observable<SiteSettings>` → `GET /api/settings`
  - `getServices(): Observable<Service[]>` → `GET /api/services`
  - `getPosts(): Observable<Post[]>` → `GET /api/posts`
  - `getPost(slug: string): Observable<Post>` → `GET /api/posts/${slug}`
- `catchError` em cada método: `getServices` e `getPosts` retornam `[]`; `getSettings` retorna `{}`

**Critério:** Injetar o serviço num componente e chamar `getServices()` retorna dados reais da API em execução.

---

## T3 — Navbar e Footer dinâmicos

**Arquivos:** `web/src/app/components/navbar/navbar.ts`, `web/src/app/components/footer/footer.ts`

- Injetar `ApiService`
- `settings = signal<SiteSettings>({})`
- Chamar `getSettings()` no construtor/`ngOnInit` e setar o signal
- No template da Navbar: substituir telefone/links estáticos por `{{ settings()['phone'] }}`
- No template do Footer: exibir telefone, WhatsApp, e-mail, Instagram, Facebook, LinkedIn vindos do signal
- Link WhatsApp: `href="https://wa.me/55{{ settings()['whatsapp'] }}"`

**Critério:** Alterar o valor de `phone` no painel admin → recarregar o site → valor atualizado no footer sem deploy.

---

## T4 — HomeServices conectado à API

**Arquivo:** `web/src/app/components/home-services/home-services.ts`

- Injetar `ApiService`
- `services = signal<Service[]>([])`
- `loading = signal(true)`
- No `ngOnInit`: chamar `getServices()`, setar signal com `data.slice(0, 4)`, setar `loading(false)`
- Template: `@if (loading())` → skeleton de 4 cards (`animate-pulse`); `@else` → `@for (s of services(); track s.id)`
- Importar `AsyncPipe` se usar observable, ou usar signal diretamente

**Critério:** Com a API rodando, a seção de serviços na Home exibe os serviços cadastrados no admin (máx 4).

---

## T5 — HomeBlog conectado à API

**Arquivo:** `web/src/app/components/home-blog/home-blog.ts`

- Injetar `ApiService`
- `posts = signal<Post[]>([])`
- `loading = signal(true)`
- No `ngOnInit`: chamar `getPosts()`, filtrar `published === true`, limitar a 4, setar signal
- Template: skeleton enquanto carrega; cards com título, excerpt, data e link para `/blog/{{ p.slug }}`

**Critério:** Com a API rodando, a seção de blog na Home exibe os 4 posts mais recentes publicados.

---

## T6 — Página de Serviços dinâmica (`/servicos`)

**Arquivo:** `web/src/app/pages/services/services.ts`

- A página atualmente usa `HomeServices` como componente filho — avaliar se faz sentido ter componente dedicado ou reusar
- Se `HomeServices` limita a 4, criar componente `ServicesList` sem limite, ou passar `@Input() limit` para `HomeServices`
- Solução recomendada: adicionar `@Input() limit = 0` em `HomeServices`; `0` significa sem limite
- Em `services.ts` (página): passar `[limit]="0"` para exibir todos

**Critério:** `/servicos` exibe todos os serviços cadastrados, não apenas 4.

---

## T7 — Página de Blog com lista dinâmica (`/blog`)

**Arquivo:** `web/src/app/pages/blog/blog.ts`

- Injetar `ApiService`
- `posts = signal<Post[]>([])`
- `loading = signal(true)`
- No `ngOnInit`: chamar `getPosts()`, filtrar `published === true`, setar signal
- Template: grid de cards de posts; cada card leva para `/blog/{{ p.slug }}`
- Exibir: imagem de capa (ou placeholder), título, categoria, data, excerpt

**Critério:** `/blog` lista todos os posts publicados vindos da API.

---

## T8 — Nova rota e página de leitura de post (`/blog/:slug`)

**Arquivos:** `web/src/app/pages/blog-post/` (criar), `web/src/app/app.routes.ts` (editar)

- Criar componente `BlogPost` em `web/src/app/pages/blog-post/blog-post.ts`
- Injetar `ActivatedRoute`, `ApiService`, `Router`, `Title`, `Meta`
- No `ngOnInit`: ler `params['slug']`, chamar `getPost(slug)`
  - Sucesso: setar `post` signal, atualizar `<title>` e meta description
  - Erro 404: `Router.navigate(['/blog'])`
- Template: imagem de capa, título, categoria, data, conteúdo (`[innerHTML]` ou texto)
- Em `app.routes.ts`: adicionar `{ path: 'blog/:slug', component: BlogPost }` antes do wildcard

**Critério:** Acessar `/blog/slug-de-um-post-existente` exibe o post; acessar slug inexistente redireciona para `/blog`.

---

## Ordem de execução sugerida

T1 → T2 → T3 → T4 → T5 → T6 → T7 → T8

T1 e T2 são pré-requisitos. T3–T8 são independentes entre si após T2.
