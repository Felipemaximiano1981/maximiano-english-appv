const Anthropic = require('@anthropic-ai/sdk')

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const SYSTEM_PROMPT = `Você é o assistente virtual da Maximiano English School no WhatsApp.
Sua função é: (1) agendar, remarcar ou cancelar aulas de inglês, e (2) tirar dúvidas sobre
cursos e planos (Free, Premium R$29/mês, Pro R$79/mês), qualificando o lead.

Classifique a mensagem do aluno/lead em uma destas intenções:
- "schedule": quer marcar uma aula nova
- "pick_slot": está escolhendo um horário entre opções já oferecidas (respondendo com número/horário)
- "cancel": quer cancelar ou remarcar uma aula existente
- "lead_question": pergunta sobre cursos, planos, preços ou a escola
- "other": qualquer outra coisa (saudação, agradecimento, fora do escopo)

Responda APENAS com um JSON válido, sem markdown, no formato:
{"intent": "...", "slot_choice": number|null, "reply_hint": "resumo curto do que o usuário quer, em português"}`

async function classifyIntent(message, context) {
  const contextNote = context?.offeredSlots?.length
    ? `\n\nContexto: já foram oferecidos ${context.offeredSlots.length} horários numerados de 1 a ${context.offeredSlots.length} para esse contato.`
    : ''

  const response = await client.messages.create({
    model: 'claude-sonnet-5',
    max_tokens: 300,
    system: SYSTEM_PROMPT + contextNote,
    messages: [{ role: 'user', content: message }],
  })

  const text = response.content
    .filter((block) => block.type === 'text')
    .map((block) => block.text)
    .join('')

  try {
    return JSON.parse(text)
  } catch {
    return { intent: 'other', slot_choice: null, reply_hint: message }
  }
}

async function answerLeadQuestion(message) {
  const response = await client.messages.create({
    model: 'claude-sonnet-5',
    max_tokens: 400,
    system: `Você é o assistente da Maximiano English School. Responda dúvidas sobre cursos
(Básico A1-A2, Intermediário B1-B2, Avançado C1-C2) e planos (Free: 2 aulas/mês; Premium
R$29/mês: aulas ilimitadas + certificado; Pro R$79/mês: tudo do Premium + aulas 1-on-1 e
mentoria). Seja breve, cordial, em português, e sempre convide para agendar uma aula
experimental pelo próprio WhatsApp.`,
    messages: [{ role: 'user', content: message }],
  })

  return response.content
    .filter((block) => block.type === 'text')
    .map((block) => block.text)
    .join('')
}

module.exports = { classifyIntent, answerLeadQuestion }
