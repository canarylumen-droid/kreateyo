import { CONTACT_EMAIL, WEB3FORMS_KEY } from './site.js'
import { buildLeadMailto } from './emailDrafts.js'

const FORM_SUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const API_ENDPOINT =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) || '/api/leads'

async function tryApi(fields, subject) {
  const response = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...fields, subject }),
  })
  if (!response.ok) return false
  const payload = await response.json().catch(() => null)
  return Boolean(payload && payload.ok)
}

const toFormData = (fields, subject) => {
  const data = new FormData()
  Object.entries(fields).forEach(([key, value]) => {
    data.append(key, value == null ? '' : String(value))
  })
  data.append('_subject', subject)
  data.append('_template', 'table')
  data.append('_captcha', 'false')
  if (fields.email) data.append('_replyto', fields.email)
  return data
}

async function tryFormSubmit(fields, subject) {
  const response = await fetch(FORM_SUBMIT_ENDPOINT, {
    method: 'POST',
    body: toFormData(fields, subject),
    headers: { Accept: 'application/json' },
    keepalive: true,
  })
  const raw = await response.text()
  let payload = null
  try {
    payload = JSON.parse(raw)
  } catch {
    payload = null
  }
  return Boolean(
    response.ok &&
      payload &&
      (payload.success === true || payload.success === 'true') &&
      !/activation/i.test(payload.message || '')
  )
}

async function tryWeb3Forms(fields, subject) {
  const data = new FormData()
  data.append('access_key', WEB3FORMS_KEY)
  Object.entries(fields).forEach(([key, value]) => {
    data.append(key, value == null ? '' : String(value))
  })
  data.append('subject', subject)
  const response = await fetch(WEB3FORMS_ENDPOINT, { method: 'POST', body: data })
  const payload = await response.json()
  return Boolean(payload && payload.success)
}

/**
 * Lead delivery chain:
 *   1. /api/leads (Vercel + Neon) when deployed with the database
 *   2. FormSubmit relay (email)
 *   3. Web3Forms relay (email)
 *   4. Pre-filled mailto draft so a lead is never silently lost
 * FormSubmit needs one activation email per recipient address. Web3Forms
 * uses the access key in site.js.
 */
export async function submitLead({ fields, subject, template = 'audit' }) {
  const mailto = buildLeadMailto({ fields, subject, template })

  try {
    if (await tryApi(fields, subject)) {
      // Database is the source of truth; FormSubmit is a best-effort email ping.
      // Do not make the UI wait for the optional notification.
      tryFormSubmit(fields, subject).catch(() => {})
      return { ok: true }
    }
  } catch {
    // static host or API offline — fall through to the relay providers
  }

  try {
    if (await tryFormSubmit(fields, subject)) return { ok: true }
  } catch {
    // fall through to the next provider
  }

  try {
    if (await tryWeb3Forms(fields, subject)) return { ok: true }
  } catch {
    // fall through to mailto
  }

  return { ok: false, mailto, message: 'Form providers unavailable' }
}
