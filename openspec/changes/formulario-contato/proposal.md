# Proposta: Formulário de Contato com Envio de E-mail

## Problema

A página `/contato` existe no frontend mas o formulário não tem funcionalidade: nenhum endpoint de contato existe no backend e nenhum sistema de envio de e-mail está configurado. A cliente precisa receber os agendamentos e mensagens dos visitantes diretamente no e-mail.

## Solução

Criar o endpoint `POST /api/contact` no backend (sem autenticação, público) que valida os dados recebidos e envia um e-mail de notificação para o endereço cadastrado nas configurações do site. Conectar o formulário Angular reativo na página de contato a este endpoint.

### Escopo desta mudança

**Backend (`server/`):**
- Novo controller `contact.controller.ts`
- Nova rota `contact.routes.ts` registrada em `index.ts`
- Envio de e-mail via **Nodemailer** com transporte SMTP configurável por variáveis de ambiente
- Validação básica dos campos (nome, e-mail, mensagem obrigatórios)
- Rate limiting simples para evitar spam (1 envio por IP por minuto)

**Frontend (`web/`):**
- Formulário reativo Angular com validações (`ReactiveFormsModule`)
- Estados: idle → loading → success / error
- Feedback visual ao usuário após envio

### Payload do formulário

```json
{
  "name": "string (obrigatório)",
  "email": "string, e-mail válido (obrigatório)",
  "phone": "string (opcional)",
  "message": "string, mín 10 chars (obrigatório)"
}
```

### Template do e-mail recebido

Assunto: `[ChácaraPsi] Nova mensagem de contato – {name}`
Corpo: nome, e-mail, telefone, mensagem do visitante + data/hora.

## Não está no escopo

- Auto-resposta para o visitante
- Integração com CRM ou planilha
- Armazenamento de leads no banco de dados
- CAPTCHA

## Critérios de aceite

- Submeter o formulário com dados válidos envia e-mail para o endereço configurado em `SMTP_TO`
- Campos obrigatórios vazios ou e-mail inválido exibem mensagens de erro no formulário
- Após envio bem-sucedido, formulário exibe mensagem de confirmação
- Enviar mais de 1 vez por minuto no mesmo IP retorna 429
