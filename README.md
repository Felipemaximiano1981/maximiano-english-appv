# Maximiano English — Plataforma + Agente WhatsApp

Monorepo com dois sistemas que compartilham o mesmo banco de dados:

- **`apps/web`** — plataforma Next.js 14 (site, cursos, dashboard do aluno, pagamentos via Stripe, login via NextAuth).
- **`apps/whatsapp-agent`** — bot Node/Express que atende no WhatsApp (Meta Cloud API), usa Anthropic para entender a intenção da mensagem e agenda aulas consultando o Google Calendar.
- **`packages/shared-db`** — schema Prisma único (`User`, `Course`, `Lesson`, `Booking`, `Lead`) usado pelos dois apps, então uma aula marcada pelo WhatsApp aparece no dashboard do aluno e vice-versa.

> Para colocar tudo no ar de graça (Neon + Render + Vercel), siga o [DEPLOY.md](DEPLOY.md).

## Estrutura

```
apps/
  web/               # Next.js
  whatsapp-agent/     # Express + Meta WhatsApp + Google Calendar + Anthropic
packages/
  shared-db/          # Prisma schema + client compartilhado
```

## Pré-requisitos

- Node.js 18+
- Um banco Postgres (local ou hospedado, ex: Supabase/Neon/Railway)
- Conta Meta for Developers com WhatsApp Cloud API configurada
- Projeto Google Cloud com Calendar API habilitada + refresh token OAuth2
- Chave de API da Anthropic
- Conta Stripe (para os planos pagos)
- Projeto Firebase (usado pelo `apps/web` para auth social auxiliar/storage)

## Instalação

```bash
npm install
cp packages/shared-db/.env.example packages/shared-db/.env
cp apps/web/.env.local.example apps/web/.env.local
cp apps/whatsapp-agent/.env.example apps/whatsapp-agent/.env
```

Preencha o `DATABASE_URL` (mesmo valor nos três arquivos) e as demais credenciais.

Depois, gere o client do Prisma e rode as migrações:

```bash
npm run prisma:generate
npm run prisma:migrate
```

## Rodando localmente

Site (Next.js) em `http://localhost:3000`:

```bash
npm run dev:web
```

Agente de WhatsApp em `http://localhost:3001` (exponha com um túnel como `ngrok` para configurar o webhook na Meta):

```bash
npm run dev:agent
```

## Configurando o webhook da Meta

1. Suba `apps/whatsapp-agent` publicamente (ex: `ngrok http 3001`).
2. No painel do WhatsApp Cloud API, aponte o webhook para `https://<seu-tunel>/webhook`.
3. Use o mesmo valor de `META_VERIFY_TOKEN` do `.env` no campo "Verify Token" da Meta.
4. Assine o campo `messages`.

## Como as duas partes se conectam

- `apps/whatsapp-agent` grava diretamente no Postgres compartilhado (`packages/shared-db`) ao confirmar um agendamento (`Booking` com `source: WHATSAPP`).
- `apps/web` lê os mesmos dados no dashboard do aluno (`app/dashboard/page.tsx`), então uma aula marcada pelo WhatsApp aparece automaticamente no site.
- Contatos do WhatsApp que ainda não têm conta viram registros em `Lead`, e o bot cria uma conta mínima em `User` ao confirmar o primeiro agendamento.

## Limitações conhecidas (escopo inicial)

- O estado da conversa do WhatsApp (quais horários foram oferecidos) fica em memória no processo do bot — reiniciar o processo limpa conversas em andamento. Para produção com múltiplas instâncias, trocar por Redis ou uma tabela no banco.
- Não há testes automatizados ainda.
- `apps/web` não roda `npm install` automaticamente — rode manualmente antes do primeiro `npm run dev:web`.
