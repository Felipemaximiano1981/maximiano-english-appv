require('dotenv').config()
const express = require('express')
const webhookRouter = require('./routes/webhook')

const app = express()
app.use(express.json())

app.get('/health', (req, res) => res.json({ status: 'ok' }))
app.use('/', webhookRouter)

const port = process.env.PORT || 3001
app.listen(port, () => {
  console.log(`Agente WhatsApp Maximiano English rodando na porta ${port}`)
})
