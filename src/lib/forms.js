import { CONTACT_EMAIL, WEB3FORMS_KEY } from './site'

const FORM_SUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

export const buildMailto = (subject, lines) => {
  const body = lines.join('\n')
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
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
 * Client-side form delivery with two providers and a mailto fallback.
 * FormSubmit allows CORS and needs one activation email per recipient address.
 * Web3Forms uses the access key in site.js. If both services fail, the caller
 * gets a pre-filled mailto draft so a lead is never silently lost.
 */
export async function submitLead({ fields, subject }) {
  const lines = Object.entries(fields)
    .filter(([, value]) => value != null && String(value).trim() !== '')
    .map(([key, value]) => `${key.replace(/_/g, ' ')}: ${value}`)
  const mailto = buildMailto(subject, lines)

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
