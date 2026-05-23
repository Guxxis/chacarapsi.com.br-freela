# Design: Integração do Site Público com a API

## Visão Geral da Arquitetura

```
web/ (Angular 21 SPA/SSR)
  └── ApiService          ← ponto único de acesso à API
       ├── getSettings()  → GET /api/settings
       ├── getServices()  → GET /api/services
       ├── getPosts()     → GET /api/posts
       └── getPost(slug)  → GET /api/posts/:slug
```

O `ApiService` usa `HttpClient` e lê a URL base da API de um token de injeção de ambiente (`API_URL`), tornando a URL configurável por ambiente (dev vs. produção).

---

## Modelos TypeScript (`web/src/app/models.ts`)

Criar o arquivo com as interfaces derivadas do schema Prisma:

```typescript
export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon?: string;
  order: number;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  cover_image_url?: string;
  category?: string;
  published: boolean;
  createdAt: string;
}

export interface SiteSettings {
  [key: string]: string;
  // Chaves esperadas: phone, whatsapp, email, instagram, facebook, linkedin, address
}
```

---

## ApiService (`web/src/app/api.service.ts`)

```typescript
@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = inject(API_URL); // token injetado

  getSettings(): Observable<SiteSettings> { ... }
  getServices(): Observable<Service[]> { ... }
  getPosts(): Observable<Post[]> { ... }
  getPost(slug: string): Observable<Post> { ... }
}
```

`API_URL` é fornecido em `app.config.ts` como:
```typescript
{ provide: API_URL, useValue: 'http://localhost:3000' }
```
Em produção, o Nginx do container `web` faz proxy de `/api` → `server:3000`, então a URL pode ser `/` (relativa).

---

## Configuração (`web/src/app/app.config.ts`)

Adicionar `provideHttpClient(withFetch())` aos providers. `withFetch()` é necessário para compatibilidade com SSR (usa a Fetch API nativa ao invés de XMLHttpRequest).

---

## Rotas (`web/src/app/app.routes.ts`)

Adicionar rota lazy para a página de post individual:
```typescript
{ path: 'blog/:slug', loadComponent: () => import('./pages/blog-post/blog-post').then(m => m.BlogPost) }
```

---

## Componentes Atualizados

### `HomeServices` e `Services`
- Injetar `ApiService`
- `services = signal<Service[]>([])`
- `ngOnInit`: `this.api.getServices().subscribe(data => this.services.set(data))`
- Template: `@for (s of services(); track s.id)`
- `HomeServices` limita a 4 com `slice(0, 4)`

### `HomeBlog`
- Injetar `ApiService`
- `posts = signal<Post[]>([])`
- Filtra `published === true` e limita a 4
- Template: `@for (p of posts(); track p.id)`

### `Blog` (página `/blog`)
- Injetar `ApiService`
- Lista todos os posts publicados
- Cada card leva para `/blog/{{ p.slug }}`

### `BlogPost` (nova página `/blog/:slug`)
- Injetar `ApiService` e `ActivatedRoute`
- Lê `slug` dos params, chama `getPost(slug)`
- Se 404 (erro HTTP), redireciona para `/blog`
- Exibe: título, categoria, data, imagem de capa, conteúdo (innerHtml ou texto puro)

### `NavbarComponent` e `FooterComponent`
- Injetar `ApiService`
- `settings = signal<SiteSettings>({})`
- Exibir `settings()['phone']`, `settings()['whatsapp']`, `settings()['instagram']`, etc.
- Links de WhatsApp: `https://wa.me/55{{ settings()['whatsapp'] }}`

---

## Estados de Carregamento

Usar um signal `loading = signal(true)` em cada componente que faz request. No template, exibir skeleton simples (divs com `animate-pulse` do Tailwind) enquanto `loading()` for true.

---

## Tratamento de Erros

- Endpoints GET públicos não exigem auth; erros são improváveis mas devem ser tratados com `catchError` retornando array vazio ou objeto vazio.
- Erro 404 no `BlogPost` redireciona para `/blog` via `Router.navigate`.

---

## Variáveis de Ambiente

O `nginx.conf` do container `web` já tem configuração de proxy. A URL da API em desenvolvimento (`http://localhost:3000`) deve vir de `environment.ts`. Criar:
- `web/src/environments/environment.ts` → `apiUrl: 'http://localhost:3000'`
- `web/src/environments/environment.prod.ts` → `apiUrl: ''` (relativo, via proxy Nginx)
