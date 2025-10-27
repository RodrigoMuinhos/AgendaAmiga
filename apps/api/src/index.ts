import express from 'express'
import cors from 'cors'


const app = express()
app.use(express.json())


const PORT = Number(process.env.PORT ?? 3333)
const HOST = process.env.HOST ?? '0.0.0.0'
const CORS_ORIGIN = process.env.CORS_ORIGIN ?? '*'


app.use(cors({ origin: CORS_ORIGIN }))


app.get('/healthz', (_req, res) => {
  res.json({ ok: true, service: '@rvr/api', ts: new Date().toISOString() })
})


app.get('/', (_req, res) => {
  res.type('text/plain').send('API OK')
})


app.listen(PORT, HOST, () => {
  console.log(`[API] Online em http://${HOST}:${PORT}`)
})
