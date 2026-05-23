# Tasks: Formulário de Contato com Envio de E-mail

## T1 — Instalar dependências e configurar variáveis de ambiente

**Arquivo:** `server/package.json`, `server/.env`

- Instalar no `server/`: `nodemailer`, `express-rate-limit`, `express-validator`, `@types/nodemailer`
- Adicionar ao `server/.env`:
  ```
  SMTP_HOST=smtp.gmail.com
  SMTP_PORT=587
  SMTP_USER=
  SMTP_PASS=
  SMTP_TO=contato@chacarapsi.com.br
  ```

**Critério:** `npm install` no `server/` sem erros; variáveis visíveis no processo via `process.env`.

---

## T2 — Controller de contato no backend

**Arquivo:** `server/src/controllers/contact.controller.ts` (criar)

- Criar função `sendContact(req, res)`
- Usar `validationResult(req)` para checar erros de validação; retornar 400 com lista de erros se inválido
- Montar `transporter` Nodemailer com `SMTP_*` env vars
- `transporter.sendMail()` com template HTML inline (nome, e-mail, telefone, mensagem, data/hora)
- Em caso de erro SMTP: `console.error` + resposta 500 `{ error: 'Falha ao enviar mensagem' }`
- Sucesso: 200 `{ success: true }`

**Critério:** Testar com `curl -X POST localhost:3000/api/contact -d '{"name":"Teste","email":"a@b.com","message":"mensagem longa"}'` envia e-mail e retorna 200.

---

## T3 — Rota, validação e rate limit

**Arquivo:** `server/src/routes/contact.routes.ts` (criar), `server/src/index.ts` (editar)

- Criar rota `POST /` com:
  - `rateLimit({ windowMs: 60_000, max: 1 })` como middleware
  - `body('name').notEmpty().trim()`
  - `body('email').isEmail().normalizeEmail()`
  - `body('message').isLength({ min: 10 })`
  - Controller `sendContact`
- Em `index.ts`: `app.use('/api/contact', contactRoutes)`

**Critério:** Segunda requisição no mesmo minuto retorna 429; campo `email` inválido retorna 400 com mensagem.

---

## T4 — Formulário reativo no frontend

**Arquivo:** `web/src/app/pages/contact/contact.ts` e `contact.html`

- Importar `ReactiveFormsModule`, `FormBuilder`, `Validators`
- Criar `form` com campos: `name` (required, minLength 2), `email` (required, email), `phone`, `message` (required, minLength 10)
- Propriedade `status: 'idle' | 'loading' | 'success' | 'error' = 'idle'`
- Método `submit()`: checar `form.invalid`, setar `loading`, chamar `ApiService.sendContact()`
- Adicionar método `sendContact` ao `ApiService` (se não veio da mudança anterior)
- Template: exibir mensagens de validação por campo (apenas quando `touched`); estados do botão; mensagem de sucesso/erro

**Critério:** Formulário com campos válidos envia para a API e exibe confirmação; campos inválidos mostram erros inline.

---

## Ordem de execução

T1 → T2 → T3 (backend) em paralelo com T4 (frontend)
