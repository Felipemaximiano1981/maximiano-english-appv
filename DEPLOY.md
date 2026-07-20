# Deploy gratuito — passo a passo

Ordem recomendada: banco → agente WhatsApp → site. O agente precisa existir antes do site
porque o webhook da Meta e o Google OAuth exigem uma URL pública para configurar.

## 0. Subir o código para o GitHub

Os deploys abaixo (Vercel e Render) puxam direto de um repositório Git. Se ainda não fez:

```bash
git init
git add .
git commit -m "Setup inicial da plataforma Maximiano English"
```

Depois crie um repositório vazio no GitHub e faça o push (`git remote add origin ...`,
`git push -u origin main`).

## 1. Banco de dados — Neon (grátis)

1. Crie uma conta em [neon.tech](https://neon.tech) e um projeto novo.
2. Copie a **connection string** (formato `postgresql://usuario:senha@host/dbname?sslmode=require`).
3. Guarde esse valor — ele vai em `DATABASE_URL` no Render **e** na Vercel (mesmo banco para os dois apps).
4. Rode as migrações localmente contra o Neon antes do primeiro deploy:
   ```bash
   echo 'DATABASE_URL="<sua-connection-string>"' > packages/shared-db/.env
   npm install
   npm run prisma:migrate
   ```

## 2. Agente de WhatsApp — Render (grátis)

1. Em [render.com](https://render.com), **New +** → **Blueprint** → conecte o repositório do GitHub.
2. O Render vai detectar o `render.yaml` da raiz automaticamente e propor o serviço
   `maximiano-whatsapp-agent`.
3. Preencha as env vars marcadas como `sync: false` no `render.yaml`:
   - `DATABASE_URL` (a mesma do Neon)
   - `META_WHATSAPP_TOKEN`, `META_PHONE_NUMBER_ID`, `META_APP_SECRET` (do painel Meta for Developers → WhatsApp → API Setup)
   - `META_VERIFY_TOKEN` (você escolhe uma string qualquer, ex: `maximiano-verify-2026`)
   - `ANTHROPIC_API_KEY` (console.anthropic.com)
   - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`, `GOOGLE_CALENDAR_ID` (passo 2.1 abaixo)
4. Deploy. Ao terminar, o Render dá uma URL pública, ex: `https://maximiano-whatsapp-agent.onrender.com`.
5. No painel da Meta (WhatsApp → Configuration → Webhook):
   - **Callback URL**: `https://maximiano-whatsapp-agent.onrender.com/webhook`
   - **Verify token**: o mesmo valor de `META_VERIFY_TOKEN`
   - Assine o campo `messages`.

> O plano free do Render "dorme" depois de ~15 min sem tráfego. A primeira mensagem depois
> de um tempo parado demora alguns segundos a mais para responder — normal nesse tier.

### 2.1 Gerar o `GOOGLE_REFRESH_TOKEN`

O bot usa um único calendário (o da escola/professor), então basta gerar o token uma vez:

1. No [Google Cloud Console](https://console.cloud.google.com), crie um projeto, ative a
   **Google Calendar API** e crie credenciais OAuth 2.0 do tipo "Desktop app" (gera
   `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET`).
2. Use o [OAuth 2.0 Playground](https://developers.google.com/oauthplayground):
   - No ícone de engrenagem, marque "Use your own OAuth credentials" e cole seu Client ID/Secret.
   - Em "Select & authorize APIs", escolha `https://www.googleapis.com/auth/calendar`.
   - Autorize com a conta Google dona do calendário e clique em "Exchange authorization code for tokens".
   - Copie o **Refresh token** gerado.
3. `GOOGLE_CALENDAR_ID` normalmente é `primary`, ou o email do calendário se for um calendário secundário.

## 3. Site — Vercel (grátis)

1. Em [vercel.com](https://vercel.com), **Add New** → **Project** → importe o mesmo repositório.
2. Em **Root Directory**, selecione `apps/web` (a Vercel detecta o monorepo pelo
   `workspaces` do `package.json` raiz e instala tudo corretamente).
3. Framework preset: Next.js (detectado automaticamente pelo `vercel.json`).
4. Env vars (Project Settings → Environment Variables), usando os `.env.local.example` de
   `apps/web` como referência:
   - `DATABASE_URL` (a mesma do Neon)
   - `NEXT_PUBLIC_FIREBASE_*` (console do Firebase, plano Spark gratuito)
   - `NEXTAUTH_URL` = a URL final da Vercel (ex: `https://maximiano-english.vercel.app`)
   - `NEXTAUTH_SECRET` = gere com `openssl rand -base64 32`
   - `GOOGLE_ID` / `GOOGLE_SECRET` (pode reaproveitar ou criar outro OAuth client — este é
     para login social dos alunos, diferente do client usado pelo bot no passo 2.1)
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`,
     `STRIPE_PRICE_PREMIUM`, `STRIPE_PRICE_PRO` (dashboard Stripe, modo teste é grátis)
5. Deploy.
6. No dashboard do Stripe, crie um webhook apontando para
   `https://<seu-projeto>.vercel.app/api/stripe/webhook`, evento `checkout.session.completed`,
   e cole o **signing secret** gerado em `STRIPE_WEBHOOK_SECRET` na Vercel.

## Checklist final

- [ ] Neon: banco criado, migrado, connection string salva
- [ ] Render: agente no ar, webhook da Meta configurado e verificado
- [ ] Google: refresh token gerado, calendário compartilhado com a conta usada no OAuth
- [ ] Vercel: site no ar, `NEXTAUTH_URL` batendo com o domínio final
- [ ] Stripe: webhook configurado, preços dos planos Premium/Pro criados no dashboard
- [ ] Teste ponta a ponta: mandar "quero agendar uma aula" no WhatsApp do número de teste da Meta e confirmar que o `Booking` aparece no dashboard do aluno no site
