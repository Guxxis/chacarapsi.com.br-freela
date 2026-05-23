# Proposta: CI/CD e Deploy em Produção

## Problema

O projeto roda localmente via `docker compose up`, mas não existe pipeline de entrega nem infraestrutura de produção configurada. O deploy para `chacarapsi.com.br` é manual. Cada atualização de conteúdo ou correção requer intervenção técnica direta no servidor.

## Solução

Configurar um pipeline completo GitHub Actions → Docker Hub → Docker Swarm (Digital Ocean), tornando o deploy automático a cada push na branch `main`.

A infraestrutura de produção usará **Docker Swarm** num único Droplet Digital Ocean (1 vCPU / 2GB RAM é suficiente para o MVP), com **Traefik** como reverse proxy provendo SSL automático via Let's Encrypt.

### Escopo desta mudança

**CI/CD (`.github/workflows/`):**
- `deploy.yml`: disparado em push para `main`
  1. Build e push das imagens `web`, `admin`, `server` para Docker Hub
  2. SSH no Droplet e execução de `docker stack deploy`

**Infraestrutura (documentação + scripts):**
- `infra/swarm-stack.yml`: Docker Stack file de produção (substitui `docker-compose.yml` em prod)
  - Serviços: `traefik`, `web`, `admin`, `server`, `db`
  - Labels Traefik para roteamento de domínios e SSL
- `infra/setup.sh`: script idempotente de hardening inicial do servidor (UFW, SSH keys, Docker, Swarm init)

**Domínios e roteamento Traefik:**
| Domínio | Serviço |
|---|---|
| `chacarapsi.com.br` | `web` (site público) |
| `admin.chacarapsi.com.br` | `admin` (painel) |
| `api.chacarapsi.com.br` | `server` (API) |

**Secrets e variáveis:**
- GitHub Secrets: `DOCKER_USERNAME`, `DOCKER_PASSWORD`, `DO_SSH_KEY`, `DO_HOST`
- Docker Secrets (Swarm): `DATABASE_URL`, `JWT_SECRET`, `SMTP_*`

## Não está no escopo

- Multi-node Swarm (scale horizontal)
- Backup automatizado do banco
- Monitoramento / alertas (Grafana, Uptime Robot)
- CDN para assets estáticos
- Preview deployments para PRs

## Critérios de aceite

- Push para `main` dispara o workflow e o site atualiza em `chacarapsi.com.br` em menos de 5 minutos
- HTTPS funciona com certificado válido (Let's Encrypt) em todos os 3 domínios
- Banco de dados persiste dados entre redeploys (volume Docker nomeado)
- Rollback possível via `docker service update --rollback`
