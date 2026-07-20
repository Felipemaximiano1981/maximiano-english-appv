const { google } = require('googleapis')

function getCalendarClient() {
  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  )

  oauth2Client.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN })

  return google.calendar({ version: 'v3', auth: oauth2Client })
}

const WORK_START_HOUR = 8
const WORK_END_HOUR = 20
const SLOT_MINUTES = 60

// Retorna até `limit` horários livres de 1h nos próximos `days` dias úteis (08h-20h).
async function findAvailableSlots({ days = 5, limit = 6 } = {}) {
  const calendar = getCalendarClient()
  const calendarId = process.env.GOOGLE_CALENDAR_ID || 'primary'

  const now = new Date()
  const timeMax = new Date(now)
  timeMax.setDate(timeMax.getDate() + days)

  const { data } = await calendar.freebusy.query({
    requestBody: {
      timeMin: now.toISOString(),
      timeMax: timeMax.toISOString(),
      items: [{ id: calendarId }],
    },
  })

  const busy = (data.calendars?.[calendarId]?.busy || []).map((b) => ({
    start: new Date(b.start),
    end: new Date(b.end),
  }))

  const slots = []
  const cursor = new Date(now)
  cursor.setMinutes(0, 0, 0)
  cursor.setHours(cursor.getHours() + 1)

  while (slots.length < limit && cursor < timeMax) {
    const hour = cursor.getHours()
    const isWeekday = cursor.getDay() !== 0 && cursor.getDay() !== 6

    if (isWeekday && hour >= WORK_START_HOUR && hour < WORK_END_HOUR) {
      const slotEnd = new Date(cursor.getTime() + SLOT_MINUTES * 60000)
      const overlaps = busy.some((b) => cursor < b.end && slotEnd > b.start)

      if (!overlaps && cursor > now) {
        slots.push(new Date(cursor))
      }
    }

    cursor.setHours(cursor.getHours() + 1)
  }

  return slots
}

async function createBookingEvent({ summary, description, start, attendeeEmail }) {
  const calendar = getCalendarClient()
  const calendarId = process.env.GOOGLE_CALENDAR_ID || 'primary'
  const end = new Date(start.getTime() + SLOT_MINUTES * 60000)

  const { data } = await calendar.events.insert({
    calendarId,
    requestBody: {
      summary,
      description,
      start: { dateTime: start.toISOString() },
      end: { dateTime: end.toISOString() },
      attendees: attendeeEmail ? [{ email: attendeeEmail }] : undefined,
    },
  })

  return data
}

async function cancelBookingEvent(eventId) {
  const calendar = getCalendarClient()
  const calendarId = process.env.GOOGLE_CALENDAR_ID || 'primary'
  await calendar.events.delete({ calendarId, eventId })
}

module.exports = { findAvailableSlots, createBookingEvent, cancelBookingEvent }
