# Design: SSR e SEO para o Site Público

## Como o Angular SSR Funciona no Projeto

```
Request → Node.js server.ts (Express + Angular SSR)
            → Renderiza componente Angular no servidor
            → Retorna HTML completo com <head> + conteúdo
            → Browser hidrata o HTML (não re-renderiza)
            → TransferState evita double-fetch da API
```

O Angular CLI gera automaticamente o `server.ts` com `ng add @angular/ssr`. O `Dockerfile` de `web/` precisa ser atualizado para servir com Node.js em vez de Nginx puro.

---

## Instalação e Configuração

### Comando

```bash
cd web && ng add @angular/ssr
```

Isso:
1. Adiciona `@angular/ssr` e `express` às dependências
2. Cria `web/server.ts` (servidor Express que usa `CommonEngine`)
3. Atualiza `angular.json` com target `server` e `prerender`
4. Cria `web/src/app/app.config.server.ts`

### `app.config.ts` — adicionar `provideClientHydration()`

```typescript
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withFetch()),
    provideClientHydration(withEventReplay()),
  ],
};
```

`withEventReplay()` garante que eventos do usuário feitos antes da hidratação não se percam.

---

## TransferState para Evitar Double-Fetch

Nos componentes que fazem chamadas HTTP (ApiService), usar `isPlatformBrowser` + `TransferState`:

```typescript
// No ApiService: wrapping opcional via TransferState
// Alternativa mais simples: usar httpClient com withFetch() que já é compatível com SSR
// e os requests feitos no servidor não são repetidos no browser se usarmos TransferState key.
```

Abordagem recomendada para o MVP: usar o padrão automático do `HttpClient` com `withFetch()` (já definido na mudança `integracao-site-publico-api`). O Angular SSR já trata o `TransferState` para `HttpClient` automaticamente quando `provideClientHydration()` está ativo.

---

## Meta Tags Dinâmicas

### Serviço `SeoService` (`web/src/app/seo.service.ts`)

```typescript
@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(private title: Title, private meta: Meta) {}

  set(config: { title: string; description: string; ogTitle?: string }) {
    this.title.setTitle(`${config.title} – ChácaraPsi`);
    this.meta.updateTag({ name: 'description', content: config.description });
    this.meta.updateTag({ property: 'og:title', content: config.ogTitle ?? config.title });
    this.meta.updateTag({ property: 'og:description', content: config.description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
  }
}
```

### Configuração por Página

Cada page component chama `this.seo.set(...)` no `ngOnInit`. Para `BlogPost`, chamado após receber o post da API.

---

## Dockerfile Atualizado (`web/Dockerfile`)

```dockerfile
# Stage 1 - Build
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build   # gera dist/web/browser + dist/web/server

# Stage 2 - Serve com Node.js (SSR)
FROM node:22-alpine
WORKDIR /app
COPY --from=build /app/dist/web /app/dist/web
COPY --from=build /app/node_modules /app/node_modules
EXPOSE 4000
CMD ["node", "dist/web/server/server.mjs"]
```

Porta 4000 (padrão do Angular SSR). O `docker-compose.yml` e o Swarm stack devem apontar para 4000.

---

## Impacto no `docker-compose.yml`

```yaml
web:
  build: ./web
  ports:
    - "4200:4000"   # mapear 4200 externo → 4000 interno (Node SSR)
```

---

## Checklist de Meta Tags por Página

Todos os page components devem injetar `SeoService` e chamar `set()` com:

| Página | title | description |
|---|---|---|
| Home | ChácaraPsi | Psicoterapia individual, de casal e familiar em São Paulo. |
| Quem Somos | Quem Somos | Conheça a equipe e a filosofia da clínica ChácaraPsi. |
| Serviços | Serviços | Psicoterapia individual, de casal e orientação vocacional. |
| Blog | Blog | Artigos sobre saúde mental, ansiedade e autoconhecimento. |
| BlogPost | `{post.title}` | `{post.excerpt}` |
| Contato | Agende sua Consulta | Entre em contato para agendar uma consulta. |
