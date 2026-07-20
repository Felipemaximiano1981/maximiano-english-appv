const express = require('express')
const { sendText } = require('../services/whatsapp')
const { classifyIntent, answerLeadQuestion } = require('../services/anthropic')
const { getState, setState, clearState } = require('../services/conversationState')
const {
  upsertLead,
  offerSlots,
  formatSlotsMessage,
  confirmBooking,
  cancelUpcomingBooking,
} = require('../services/booking')

const router = express.Router()

// Verificação do webhook exigida pela Meta ao configurar o app
router.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode']
  const token = req.query['hub.verify_token']
  const challenge = req.query['hub.challenge']

  if (mode === 'subscribe' && token === process.env.META_VERIFY_TOKEN) {
    return res.status(200).send(challenge)
  }

  return res.sendStatus(403)
})

router.post('/webhook', async (req, res) => {
  // Responde 200 imediatamente para a Meta não reenviar o evento
  res.sendStatus(200)

  try {
    const entry = req.body.entry?.[0]
    const change = entry?.changes?.[0]
    const message = change?.value?.messages?.[0]
    if (!message || message.type !== 'text') return

    const phone = message.from
    const text = message.text.body

    await handleIncomingMessage(phone, text)
  } catch (err) {
    console.error('Erro ao processar mensagem do WhatsApp:', err)
  }
})

async function handleIncomingMessage(phone, text) {
  const state = getState(phone)
  const intent = await classifyIntent(text, { offeredSlots: state.offeredSlots })

  switch (intent.intent) {
    case 'schedule': {
      const slots = await offerSlots()
      if (slots.length === 0) {
        await sendText(phone, 'No momento não encontrei horários livres nos próximos dias. Nossa equipe vai te chamar em breve.')
        return
      }
      setState(phone, { offeredSlots: slots })
      await sendText(phone, formatSlotsMessage(slots))
      break
    }

    case 'pick_slot': {
      const slots = state.offeredSlots
      const choice = intent.slot_choice
      if (!slots || !choice || !slots[choice - 1]) {
        await sendText(phone, 'Não entendi qual horário você quer. Pode responder com o número da opção?')
        return
      }
      const booking = await confirmBooking({ phone, slot: slots[choice - 1] })
      clearState(phone)
      await sendText(
        phone,
        `Prontinho! Sua aula foi confirmada para ${booking.scheduledFor.toLocaleString('pt-BR')}. Até lá! 🎉`
      )
      break
    }

    case 'cancel': {
      const cancelled = await cancelUpcomingBooking(phone)
      if (!cancelled) {
        await sendText(phone, 'Não encontrei nenhuma aula futura agendada para esse número.')
      } else {
        await sendText(phone, 'Sua próxima aula foi cancelada. Quer marcar um novo horário?')
      }
      break
    }

    case 'lead_question': {
      await upsertLead(phone, { interest: intent.reply_hint })
      const answer = await answerLeadQuestion(text)
      await sendText(phone, answer)
      break
    }

    default: {
      await sendText(
        phone,
        'Oi! Eu sou o assistente da Maximiano English School 🇬🇧. Posso te ajudar a agendar uma aula ou tirar dúvidas sobre nossos cursos e planos. O que você precisa?'
      )
    }
  }
}

module.exports = router
