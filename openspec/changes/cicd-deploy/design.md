# Design: CI/CD e Deploy em Produção

## Topologia de Produção

```
GitHub (main) → GitHub Actions
  → docker build + push → Docker Hub
    → SSH → Droplet Digital Ocean
      └── Docker Swarm (1 node)
            ├── traefik   (reverse proxy + SSL)
            ├── web       (Angular SSR, porta 4000)
            ├── admin     (Angular SPA via Nginx, porta 80)
            ├── server    (Node.js API, porta 3000)
            └── db        (PostgreSQL 15, volume persistente)
```

---

## GitHub Actions (`.github/workflows/deploy.yml`)

```yaml
name: Deploy to Production
on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Login Docker Hub
        uses: docker/login-action@v3
        with:
          username: ${{ secrets.DOCKER_USERNAME }}
          password: ${{ secrets.DOCKER_PASSWORD }}

      - name: Build & Push web
        uses: docker/build-push-action@v5
        with:
          context: ./web
          push: true
          tags: ${{ secrets.DOCKER_USERNAME }}/chacarapsi-web:latest

      - name: Build & Push admin
        uses: docker/build-push-action@v5
        with:
          context: ./admin
          push: true
          tags: ${{ secrets.DOCKER_USERNAME }}/chacarapsi-admin:latest

      - name: Build & Push server
        uses: docker/build-push-action@v5
        with:
          context: ./server
          push: true
          tags: ${{ secrets.DOCKER_USERNAME }}/chacarapsi-server:latest

      - name: Deploy via SSH
        uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.DO_HOST }}
          username: deploy
          key: ${{ secrets.DO_SSH_KEY }}
          script: |
            cd /opt/chacarapsi
            docker stack deploy -c swarm-stack.yml chacarapsi --with-registry-auth
```

---

## Docker Stack (`infra/swarm-stack.yml`)

```yaml
version: "3.9"
services:
  traefik:
    image: traefik:v3
    command:
      - --providers.docker.swarmMode=true
      - --entrypoints.web.address=:80
      - --entrypoints.websecure.address=:443
      - --certificatesresolvers.le.acme.email=contato@chacarapsi.com.br
      - --certificatesresolvers.le.acme.storage=/letsencrypt/acme.json
      - --certificatesresolvers.le.acme.tlschallenge=true
    ports: ["80:80", "443:443"]
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
      - letsencrypt:/letsencrypt
    deploy:
      placement:
        constraints: [node.role == manager]

  web:
    image: ${DOCKER_USER}/chacarapsi-web:latest
    deploy:
      labels:
        - traefik.enable=true
        - traefik.http.routers.web.rule=Host(`chacarapsi.com.br`)
        - traefik.http.routers.web.tls.certresolver=le
        - traefik.http.services.web.loadbalancer.server.port=4000

  admin:
    image: ${DOCKER_USER}/chacarapsi-admin:latest
    deploy:
      labels:
        - traefik.enable=true
        - traefik.http.routers.admin.rule=Host(`admin.chacarapsi.com.br`)
        - traefik.http.routers.admin.tls.certresolver=le
        - traefik.http.services.admin.loadbalancer.server.port=80

  server:
    image: ${DOCKER_USER}/chacarapsi-server:latest
    environment:
      - DATABASE_URL=postgresql://postgres:${POSTGRES_PASSWORD}@db:5432/chacarapsi
      - JWT_SECRET=${JWT_SECRET}
    deploy:
      labels:
        - traefik.enable=true
        - traefik.http.routers.api.rule=Host(`api.chacarapsi.com.br`)
        - traefik.http.routers.api.tls.certresolver=le
        - traefik.http.services.api.loadbalancer.server.port=3000

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_PASSWORD=${POSTGRES_PASSWORD}
      - POSTGRES_DB=chacarapsi
    volumes:
      - pgdata:/var/lib/postgresql/data
    deploy:
      placement:
        constraints: [node.role == manager]

volumes:
  pgdata:
  letsencrypt:
```

---

## Script de Setup do Servidor (`infra/setup.sh`)

```bash
#!/bin/bash
# Hardening inicial do Droplet Digital Ocean
apt update && apt upgrade -y
ufw allow 22/tcp && ufw allow 80/tcp && ufw allow 443/tcp && ufw enable
# Instalar Docker
curl -fsSL https://get.docker.com | sh
# Inicializar Swarm
docker swarm init
# Criar diretório de deploy
mkdir -p /opt/chacarapsi
```

---

## GitHub Secrets Necessários

| Secret | Descrição |
|---|---|
| `DOCKER_USERNAME` | Usuário Docker Hub |
| `DOCKER_PASSWORD` | Token de acesso Docker Hub |
| `DO_HOST` | IP do Droplet |
| `DO_SSH_KEY` | Chave SSH privada do usuário `deploy` |

## Variáveis de Ambiente no Swarm (`.env` em `/opt/chacarapsi/`)

```
DOCKER_USER=seu-usuario-dockerhub
POSTGRES_PASSWORD=senha-forte-aqui
JWT_SECRET=secret-longo-aqui
```

---

## Rollback

```bash
docker service update --rollback chacarapsi_web
docker service update --rollback chacarapsi_server
```
