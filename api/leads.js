/* global Buffer, process */
import { resolveMx } from 'node:dns/promises'
import { neon } from '@neondatabase/serverless'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const MAX_BODY_BYTES = 20_000
const MAX_MESSAGE = 5_000
const DEFAULT_EXPORT_LIMIT = 5_000
const MAX_EXPORT_LIMIT = 20_000

const sendJson = (res, status, payload) => {
  res.status(status)
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(payload))
}

const clean = (value, max = 500) => {
  const text = value == null ? '' : String(value).trim()
  return text.slice(0, max)
}

const parseBody = (req) => {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body
  if (Buffer.isBuffer(req.body)) return JSON.parse(req.body.toString('utf8') || '{}')
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}')
  return {}
}

const csvCell = (value) => {
  let text =
    value == null
      ? ''
      : typeof value === 'object'
        ? JSON.stringify(value)
        : String(value)
  // Neutralise spreadsheet formula injection from user-entered text.
  if (/^[=+\-@]/.test(text)) text = `'${text}`
  return `"${text.replace(/"/g, '""')}"`
}

const getSql = () => {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not configured')
  return neon(process.env.DATABASE_URL)
}

const domainAcceptsMail = async (domain) => {
  let timer
  try {
    const rows = await Promise.race([
      resolveMx(domain),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(Object.assign(new Error('DNS timeout'), { code: 'ETIMEOUT' })), 2500)
      }),
    ])
    return Array.isArray(rows) && rows.some((row) => row.exchange && row.exchange !== '.')
  } catch (error) {
    if (error?.code === 'ENOTFOUND' || error?.code === 'ENODATA') return false
    // Temporary resolver trouble should not reject a real lead.
    return true
  } finally {
    clearTimeout(timer)
  }
}

const setCors = (req, res) => {
  const origin = process.env.ALLOWED_ORIGIN
  if (!origin) return
  res.setHeader('Access-Control-Allow-Origin', origin)
  res.setHeader('Vary', 'Origin')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
}

const isAuthorizedExport = (req) => {
  const expected = process.env.ADMIN_EXPORT_TOKEN
  if (!expected) return false
  const header = req.headers.authorization || ''
  const bearer = header.replace(/^Bearer\s+/i, '').trim()
  const queryToken = typeof req.query?.token === 'string' ? req.query.token : ''
  return bearer === expected || queryToken === expected
}

export default async function handler(req, res) {
  setCors(req, res)

  if (req.method === 'OPTIONS') return res.status(204).end()

  if (req.method === 'POST') {
    let body
    try {
      body = parseBody(req)
    } catch {
      return sendJson(res, 400, { ok: false, error: 'Invalid JSON body' })
    }

    const rawSize = Buffer.byteLength(JSON.stringify(body), 'utf8')
    if (rawSize > MAX_BODY_BYTES) {
      return sendJson(res, 413, { ok: false, error: 'Request too large' })
    }

    // Honeypot: a real browser leaves this empty.
    if (clean(body.website)) return sendJson(res, 200, { ok: true })

    const email = clean(body.email, 254).toLowerCase()
    if (!EMAIL_RE.test(email)) {
      return sendJson(res, 400, { ok: false, error: 'A valid email is required' })
    }
    const domain = email.slice(email.lastIndexOf('@') + 1)
    if (!(await domainAcceptsMail(domain))) {
      return sendJson(res, 422, { ok: false, error: 'Email domain cannot receive mail' })
    }

    const metadata = { ...body }
    const known = [
      'name',
      'email',
      'company',
      'revenue',
      'plan',
      'timeline',
      'message',
      'page',
      'source',
      'website',
    ]
    known.forEach((key) => delete metadata[key])

    const source = clean(body.source, 80) || 'website'
    const name = clean(body.name, 120)
    const company = clean(body.company, 160)
    const revenue = clean(body.revenue, 80)
    const plan = clean(body.plan, 80)
    const timeline = clean(body.timeline, 80)
    const message = clean(body.message, MAX_MESSAGE)
    const page = clean(body.page, 500)

    try {
      const sql = getSql()
      const rows = await sql`
        insert into leads (source, name, email, company, revenue, plan, timeline, message, page, metadata)
        values (
          ${source},
          ${name},
          ${email},
          ${company},
          ${revenue},
          ${plan},
          ${timeline},
          ${message},
          ${page},
          ${JSON.stringify(metadata)}::jsonb
        )
        returning id, created_at
      `
      return sendJson(res, 201, { ok: true, id: rows[0]?.id, created_at: rows[0]?.created_at })
    } catch (error) {
      console.error('leads api insert:', error?.message || error)
      return sendJson(res, 500, { ok: false, error: 'Could not save the lead' })
    }
  }

  if (req.method === 'GET') {
    if (!isAuthorizedExport(req)) {
      return sendJson(res, 401, { ok: false, error: 'Unauthorized' })
    }

    const requested = Number.parseInt(String(req.query?.limit || ''), 10)
    const limit = Number.isFinite(requested)
      ? Math.min(Math.max(requested, 1), MAX_EXPORT_LIMIT)
      : DEFAULT_EXPORT_LIMIT
    const status = clean(req.query?.status, 40)

    try {
      const sql = getSql()
      const rows = status
        ? await sql`
            select id, created_at, source, name, email, company, revenue, plan, timeline,
                   message, page, status, metadata
            from leads
            where status = ${status}
            order by created_at desc
            limit ${limit}
          `
        : await sql`
            select id, created_at, source, name, email, company, revenue, plan, timeline,
                   message, page, status, metadata
            from leads
            order by created_at desc
            limit ${limit}
          `

      const columns = [
        'id',
        'created_at',
        'source',
        'name',
        'email',
        'company',
        'revenue',
        'plan',
        'timeline',
        'message',
        'page',
        'status',
        'metadata',
      ]
      const lines = [
        columns.join(','),
        ...rows.map((row) =>
          columns.map((column) => csvCell(row[column])).join(','),
        ),
      ]
      const date = new Date().toISOString().slice(0, 10)

      res.status(200)
      res.setHeader('Content-Type', 'text/csv; charset=utf-8')
      res.setHeader('Content-Disposition', `attachment; filename="kreateyo-leads-${date}.csv"`)
      res.setHeader('Cache-Control', 'no-store')
      res.end(`${lines.join('\n')}\n`)
      return
    } catch (error) {
      console.error('leads api export:', error?.message || error)
      return sendJson(res, 500, { ok: false, error: 'Could not export leads' })
    }
  }

  res.setHeader('Allow', 'GET, POST, OPTIONS')
  return sendJson(res, 405, { ok: false, error: 'Method not allowed' })
}
