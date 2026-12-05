import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import leadsHandler from './api/leads.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dist = path.join(__dirname, 'dist')
const port = Number(process.env.PORT || 3000)

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', 1)

app.use(express.json({ limit: '25kb' }))
app.use(express.urlencoded({ extended: false, limit: '25kb' }))

app.use((req, res, next) => {
  const host = req.hostname.toLowerCase()
  if (host === 'www.kreateyo.com') {
    return res.redirect(301, `https://kreateyo.com${req.originalUrl}`)
  }
  return next()
})

app.get('/health', (req, res) => {
  res.status(200).json({ ok: true, service: 'kreateyo' })
})

app.all('/api/leads', (req, res, next) => {
  Promise.resolve(leadsHandler(req, res)).catch(next)
})

app.use(
  express.static(dist, {
    extensions: ['html'],
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache')
      } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
      }
    },
  }),
)

app.use((req, res) => {
  res.status(404).type('text/plain').send('Not found')
})

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error)
  if (req.path.startsWith('/api/')) {
    console.error('api adapter:', error?.message || error)
    return res.status(400).json({ ok: false, error: 'Bad request' })
  }
  console.error('server:', error?.message || error)
  return res.status(500).type('text/plain').send('Server error')
})

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`Kreateyo listening on port ${port}`)
})

const shutdown = () => {
  server.close(() => process.exit(0))
}
process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
