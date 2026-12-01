const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MX_CACHE_KEY = 'kreateyo_mx_cache'
const MX_TTL = 6 * 60 * 60 * 1000

export const normalizeEmail = (email) => String(email || '').trim().toLowerCase()

export const isValidEmailSyntax = (email) => EMAIL_RE.test(normalizeEmail(email))

const readCache = () => {
  try {
    const raw = sessionStorage.getItem(MX_CACHE_KEY)
    const parsed = raw ? JSON.parse(raw) : null
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

const writeCache = (cache) => {
  try {
    sessionStorage.setItem(MX_CACHE_KEY, JSON.stringify(cache))
  } catch {
    // storage can be unavailable in private mode
  }
}

/**
 * Fast domain check using Google Public DNS over HTTPS.
 * It catches typos and domains that cannot receive mail. It cannot prove that
 * a specific mailbox exists, so the API may still reject undeliverable mail.
 */
export const domainHasMx = async (email, { timeout = 3500 } = {}) => {
  const normalized = normalizeEmail(email)
  const domain = normalized.slice(normalized.lastIndexOf('@') + 1)
  if (!domain) return false

  const cache = readCache()
  const cached = cache[domain]
  if (cached && Date.now() - cached.ts < MX_TTL) return Boolean(cached.ok)

  if (typeof navigator !== 'undefined' && navigator.onLine === false) return true

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)
  try {
    const response = await fetch(
      `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`,
      {
        signal: controller.signal,
        headers: { Accept: 'application/dns-json' },
      },
    )
    if (!response.ok) return true
    const data = await response.json()
    if (data?.Status !== 0) {
      cache[domain] = { ok: false, ts: Date.now() }
      writeCache(cache)
      return false
    }
    const answers = Array.isArray(data.Answer) ? data.Answer : []
    const mx = answers.filter((answer) => answer.type === 15)
    const acceptsMail = mx.some((answer) => {
      const target = String(answer.data || '').trim().split(/\s+/).pop()
      return target && target !== '.'
    })
    cache[domain] = { ok: acceptsMail, ts: Date.now() }
    writeCache(cache)
    return acceptsMail
  } catch {
    // Fail open on DNS/network trouble: the form relay and server still check.
    return true
  } finally {
    clearTimeout(timer)
  }
}

export const validateEmail = async (email, options) => {
  const normalized = normalizeEmail(email)
  if (!isValidEmailSyntax(normalized)) {
    return { ok: false, reason: 'syntax', email: normalized }
  }
  const mx = await domainHasMx(normalized, options)
  return mx
    ? { ok: true, email: normalized }
    : { ok: false, reason: 'domain', email: normalized }
}
