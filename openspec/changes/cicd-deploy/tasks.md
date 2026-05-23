# Tasks: CI/CD e Deploy em Produção

**Pré-requisito:** Todas as mudanças anteriores concluídas e merged na `main`. Ter um Droplet Digital Ocean provisionado.

---

## T1 — Script de setup do servidor

**Arquivo:** `infra/setup.sh` (criar)

- Criar pasta `infra/` na raiz do repositório
- Escrever script `setup.sh` com:
  - `apt update && apt upgrade -y`
  - Instalar Docker via `get.docker.com`
  - Configurar UFW: permitir 22, 80, 443; ativar firewall
  - Criar usuário `deploy` com acesso ao grupo `docker`
  - `docker swarm init`
  - `mkdir -p /opt/chacarapsi`
- Tornar executável (`chmod +x`)

**Critério:** Executar o script num Droplet Ubuntu 22.04 limpo configura tudo sem erros; `docker info` mostra `Swarm: active`.

---

## T2 — Docker Stack de produção

**Arquivo:** `infra/swarm-stack.yml` (criar)

- Definir serviços: `traefik`, `web`, `admin`, `server`, `db`
- Traefik: modo Swarm, Let's Encrypt via TLS challenge, e-mail `contato@chacarapsi.com.br`
- Labels de roteamento:
  - `web` → `chacarapsi.com.br` → porta 4000
  - `admin` → `admin.chacarapsi.com.br` → porta 80
  - `server` → `api.chacarapsi.com.br` → porta 3000
- `db` restrito ao manager node; volume `pgdata` nomeado
- Volume `letsencrypt` para persistir certificados
- Usar variáveis de ambiente (`${DOCKER_USER}`, `${POSTGRES_PASSWORD}`, `${JWT_SECRET}`)

**Critério:** `docker stack deploy -c infra/swarm-stack.yml chacarapsi` no servidor sobe todos os serviços; `docker service ls` mostra todos em `1/1`.

---

## T3 — Configurar GitHub Secrets

**Ação manual (documentar em `infra/README.md`):**

- Ir em Settings → Secrets → Actions no repositório GitHub
- Adicionar:
  - `DOCKER_USERNAME` — usuário Docker Hub
  - `DOCKER_PASSWORD` — token de acesso (não a senha)
  - `DO_HOST` — IP do Droplet
  - `DO_SSH_KEY` — conteúdo da chave SSH privada (chave cujo `.pub` está no servidor)
- Criar `infra/README.md` documentando cada secret e como gerá-los

**Critério:** Todos os 4 secrets criados; o par de chaves SSH permite login no Droplet como `deploy`.

---

## T4 — GitHub Actions workflow

**Arquivo:** `.github/workflows/deploy.yml` (criar)

- Trigger: `push` na branch `main`
- Job único `build-and-deploy`:
  1. `actions/checkout@v4`
  2. `docker/login-action@v3` com `DOCKER_USERNAME` e `DOCKER_PASSWORD`
  3. Build + push de `web`, `admin`, `server` com `docker/build-push-action@v5`
  4. `appleboy/ssh-action@v1`: SSH no Droplet, executar `docker stack deploy`

**Critério:** Push para `main` dispara o workflow; Actions tab mostra job verde; `docker service ls` no servidor mostra imagens atualizadas.

---

## T5 — Primeiro deploy manual e validação

**Ação manual no servidor:**

- Copiar `infra/swarm-stack.yml` para `/opt/chacarapsi/`
- Criar `/opt/chacarapsi/.env` com `DOCKER_USER`, `POSTGRES_PASSWORD`, `JWT_SECRET`
- Executar `docker stack deploy -c swarm-stack.yml chacarapsi --with-registry-auth`
- Aguardar `docker service ls` mostrar todos os serviços ativos
- Rodar migrations: `docker exec <server-container> npx prisma migrate deploy`
- Rodar seed (se necessário): `docker exec <server-container> npx ts-node prisma/seed.ts`

**Critério:**
- `https://chacarapsi.com.br` carrega o site com certificado válido
- `https://admin.chacarapsi.com.br/login` carrega o painel
- `https://api.chacarapsi.com.br/` retorna `{ message: 'ChacaraPsi API is running...' }`

---

## T6 — Apontar DNS

**Ação no painel do registrador do domínio:**

- Criar registro `A` para `chacarapsi.com.br` → IP do Droplet
- Criar registro `A` para `admin.chacarapsi.com.br` → IP do Droplet
- Criar registro `A` para `api.chacarapsi.com.br` → IP do Droplet
- Aguardar propagação DNS (5–30 min)

**Critério:** `dig chacarapsi.com.br` retorna o IP do Droplet; SSL já válido via Traefik + Let's Encrypt.

---

## Ordem de execução

T1 → T2 (podem ser feitos localmente em paralelo)
T3 (manual, pode ser feito em paralelo)
T4 (depende de T3)
T5 (depende de T1, T2 no servidor)
T6 (pode ser feito em paralelo com T5)
