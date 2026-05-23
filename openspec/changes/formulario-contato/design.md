# Design: Formulário de Contato com Envio de E-mail

## Fluxo de Dados

```
Visitante preenche formulário (Angular)
  → POST /api/contact  {name, email, phone, message}
    → Validação (express-validator)
    → Rate limit (express-rate-limit: 1 req/min por IP)
    → Nodemailer SMTP → e-mail para SMTP_TO
    → 200 { success: true }
  → Frontend exibe mensagem de sucesso
```

---

## Backend

### Dependências a instalar (`server/`)

```
npm install nodemailer express-rate-limit express-validator
npm install -D @types/nodemailer
```

### Variáveis de Ambiente (`.env`)

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu-email@gmail.com
SMTP_PASS=app-password
SMTP_TO=contato@chacarapsi.com.br
```

### `server/src/controllers/contact.controller.ts`

```typescript
export async function sendContact(req, res) {
  // 1. Validar campos via express-validator
  // 2. Montar transporter Nodemailer com env vars
  // 3. Enviar e-mail com template HTML simples
  // 4. Retornar { success: true }
  // 5. Em caso de erro SMTP: log + retornar 500
}
```

### `server/src/routes/contact.routes.ts`

```typescript
router.post('/', rateLimiter, validateContact, sendContact);
```

Rate limiter: `windowMs: 60_000, max: 1, standardHeaders: true`

### Registro em `server/src/index.ts`

```typescript
import contactRoutes from './routes/contact.routes';
app.use('/api/contact', contactRoutes);
```

### Template do E-mail (HTML inline)

```
Assunto: [ChácaraPsi] Nova mensagem de {name}

Nova mensagem recebida pelo site:

Nome:      {name}
E-mail:    {email}
Telefone:  {phone || "não informado"}
Mensagem:  {message}

Recebido em: {new Date().toLocaleString('pt-BR')}
```

---

## Frontend

### Formulário Reativo (`web/src/app/pages/contact/contact.ts`)

```typescript
form = this.fb.group({
  name:    ['', [Validators.required, Validators.minLength(2)]],
  email:   ['', [Validators.required, Validators.email]],
  phone:   [''],
  message: ['', [Validators.required, Validators.minLength(10)]],
});

status: 'idle' | 'loading' | 'success' | 'error' = 'idle';

submit() {
  if (this.form.invalid) return;
  this.status = 'loading';
  this.api.sendContact(this.form.value).subscribe({
    next: () => { this.status = 'success'; this.form.reset(); },
    error: () => { this.status = 'error'; }
  });
}
```

### Método no ApiService

```typescript
sendContact(data: ContactPayload): Observable<void> {
  return this.http.post<void>(`${this.base}/api/contact`, data);
}
```

### Estados do Botão de Envio no Template

| `status` | Botão | Mensagem |
|---|---|---|
| `idle` | "Enviar mensagem" (ativo) | — |
| `loading` | "Enviando..." (disabled) | — |
| `success` | oculto | "Mensagem enviada! Entraremos em contato em breve." |
| `error` | "Tentar novamente" | "Ocorreu um erro. Tente novamente ou nos ligue." |

### Mensagens de Validação no Template

- Nome: "Nome é obrigatório"
- E-mail: "Informe um e-mail válido"
- Mensagem: "A mensagem deve ter pelo menos 10 caracteres"
- Exibidas apenas após o campo ser tocado (`touched`)

---

## Segurança

- `express-rate-limit` previne flood de e-mails por IP
- Nenhum dado do formulário é persistido no banco (escopo desta mudança)
- Credenciais SMTP nunca no código; apenas via `.env` / Docker Secrets
