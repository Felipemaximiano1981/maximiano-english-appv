const { prisma } = require('@maximiano/shared-db')
const { findAvailableSlots, createBookingEvent, cancelBookingEvent } = require('./calendar')

async function findUserByPhone(phone) {
  return prisma.user.findUnique({ where: { phone } })
}

async function upsertLead(phone, { name, interest } = {}) {
  return prisma.lead.upsert({
    where: { phone },
    update: { name: name || undefined, interest: interest || undefined },
    create: { phone, name, interest },
  })
}

async function offerSlots() {
  const slots = await findAvailableSlots({ days: 5, limit: 6 })
  return slots
}

function formatSlotsMessage(slots) {
  const lines = slots.map(
    (s, i) =>
      `${i + 1}. ${s.toLocaleString('pt-BR', {
        weekday: 'short',
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      })}`
  )
  return `Temos estes horários disponíveis:\n${lines.join('\n')}\n\nResponda com o número da opção desejada.`
}

async function confirmBooking({ phone, slot }) {
  let user = await findUserByPhone(phone)

  if (!user) {
    // Aluno ainda não tem conta na plataforma — registra como lead e cria conta mínima
    const lead = await upsertLead(phone, { interest: 'agendamento' })
    user = await prisma.user.upsert({
      where: { email: `${phone}@whatsapp.lead` },
      update: {},
      create: {
        email: `${phone}@whatsapp.lead`,
        name: lead.name || 'Aluno WhatsApp',
        phone,
      },
    })
  }

  const event = await createBookingEvent({
    summary: `Aula Maximiano English — ${user.name}`,
    description: `Aula agendada via WhatsApp para ${phone}`,
    start: slot,
    attendeeEmail: user.email.endsWith('@whatsapp.lead') ? undefined : user.email,
  })

  const booking = await prisma.booking.create({
    data: {
      userId: user.id,
      scheduledFor: slot,
      googleEventId: event.id,
      source: 'WHATSAPP',
      status: 'CONFIRMED',
    },
  })

  return booking
}

async function cancelUpcomingBooking(phone) {
  const user = await findUserByPhone(phone)
  if (!user) return null

  const booking = await prisma.booking.findFirst({
    where: { userId: user.id, status: 'CONFIRMED', scheduledFor: { gte: new Date() } },
    orderBy: { scheduledFor: 'asc' },
  })

  if (!booking) return null

  if (booking.googleEventId) {
    await cancelBookingEvent(booking.googleEventId).catch(() => {})
  }

  await prisma.booking.update({ where: { id: booking.id }, data: { status: 'CANCELLED' } })
  return booking
}

module.exports = {
  findUserByPhone,
  upsertLead,
  offerSlots,
  formatSlotsMessage,
  confirmBooking,
  cancelUpcomingBooking,
}
