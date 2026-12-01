const WAITLIST_KEY = 'kreateyo_waitlist'
const CONSENT_KEY = 'kreateyo_cookie_consent'
const LAST_EMAIL_KEY = 'kreateyo_last_email'

export const saveLastEmail = (email) => {
  const normalized = String(email || '').trim().toLowerCase()
  if (!normalized) return ''
  try {
    localStorage.setItem(LAST_EMAIL_KEY, normalized)
  } catch {
    // storage can be unavailable in private mode
  }
  return normalized
}

export const getLastEmail = () => {
  try {
    const direct = localStorage.getItem(LAST_EMAIL_KEY)
    if (direct) return direct
    const entries = getWaitlist()
    return entries.length ? entries[entries.length - 1].email || '' : ''
  } catch {
    return ''
  }
}

export const getDeviceMeta = () => {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : ''
  const device = /Mobi|Android|iPhone|iPod/i.test(ua)
    ? 'mobile'
    : /Tablet|iPad/i.test(ua)
      ? 'tablet'
      : 'desktop'

  let browser = 'unknown'
  if (/Edg\//i.test(ua)) browser = 'Edge'
  else if (/OPR\//i.test(ua)) browser = 'Opera'
  else if (/Chrome\//i.test(ua)) browser = 'Chrome'
  else if (/Safari\//i.test(ua)) browser = 'Safari'
  else if (/Firefox\//i.test(ua)) browser = 'Firefox'

  return {
    device,
    browser,
    os: navigator.platform || 'unknown',
    screen: `${window.screen?.width || 0}x${window.screen?.height || 0}`,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    dpr: window.devicePixelRatio || 1,
    language: navigator.language || 'unknown',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown',
    referrer: document.referrer || 'direct',
    page: `${location.pathname}${location.hash || ''}`,
    joinedAt: new Date().toISOString(),
  }
}

export const getWaitlist = () => {
  try {
    const raw = localStorage.getItem(WAITLIST_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const saveWaitlistEntry = (email, meta = {}) => {
  const entries = getWaitlist()
  const normalized = String(email).trim().toLowerCase()
  if (!normalized) return { saved: false, count: entries.length }

  const exists = entries.some((entry) => entry.email === normalized)
  if (!exists) {
    entries.push({ email: normalized, ...meta })
    try {
      localStorage.setItem(WAITLIST_KEY, JSON.stringify(entries.slice(-500)))
    } catch {
      // storage can be unavailable in private mode — submission still goes out
    }
  }
  saveLastEmail(normalized)

  return { saved: !exists, count: getWaitlist().length }
}

export const getWaitlistCount = () => getWaitlist().length

export const getConsent = () => {
  try {
    const raw = localStorage.getItem(CONSENT_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const saveConsent = (value) => {
  const payload = { value, timestamp: new Date().toISOString() }
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(payload))
  } catch {
    // ignore storage failures
  }
  return payload
}
