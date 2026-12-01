(() => {
  const STORAGE_KEY = 'theme'
  const CHOICE_KEY = 'kreateyo_theme_choice'
  const TZ_KEY = 'kreateyo_tz'
  const TZ_TTL = 12 * 60 * 60 * 1000
  const DAY_START = 7
  const NIGHT_START = 19
  const root = document.documentElement

  const readSaved = () => {
    try {
      const choice = localStorage.getItem(CHOICE_KEY)
      const value = localStorage.getItem(STORAGE_KEY)
      return choice === '1' && (value === 'dark' || value === 'light') ? value : null
    } catch {
      return null
    }
  }

  const readForced = () => {
    try {
      const value = new URLSearchParams(window.location.search).get('theme')
      return value === 'dark' || value === 'light' ? value : null
    } catch {
      return null
    }
  }

  const readCachedTz = () => {
    try {
      const raw = localStorage.getItem(TZ_KEY)
      if (!raw) return null
      const parsed = JSON.parse(raw)
      if (!parsed?.tz || Date.now() - Number(parsed.ts) > TZ_TTL) return null
      return parsed.tz
    } catch {
      return null
    }
  }

  const saveTz = (tz) => {
    try {
      localStorage.setItem(TZ_KEY, JSON.stringify({ tz, ts: Date.now() }))
    } catch {
      // storage can be unavailable in private mode
    }
  }

  const deviceTz = () => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || ''
    } catch {
      return ''
    }
  }

  const validTz = (tz) => {
    if (!tz) return false
    try {
      new Intl.DateTimeFormat('en-US', { timeZone: tz }).format()
      return true
    } catch {
      return false
    }
  }

  const hourIn = (tz) => {
    if (!validTz(tz)) return new Date().getHours()
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        hour: '2-digit',
        hourCycle: 'h23',
      }).formatToParts(new Date())
      const hour = Number(parts.find((part) => part.type === 'hour')?.value)
      return Number.isFinite(hour) ? hour : new Date().getHours()
    } catch {
      return new Date().getHours()
    }
  }

  const themeForHour = (hour) => (hour >= DAY_START && hour < NIGHT_START ? 'light' : 'dark')

  const updateButtons = () => {
    const dark = root.classList.contains('dark')
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode')
      button.setAttribute('title', dark ? 'Light mode' : 'Dark mode')
      button.setAttribute('aria-pressed', String(dark))
      const sun = button.querySelector('[data-theme-icon="sun"]')
      const moon = button.querySelector('[data-theme-icon="moon"]')
      if (sun) sun.hidden = !dark
      if (moon) moon.hidden = dark
    })
  }

  const applyTheme = (theme, { persist = false } = {}) => {
    const dark = theme === 'dark'
    root.classList.toggle('dark', dark)
    root.classList.toggle('light', !dark)
    root.style.colorScheme = dark ? 'dark' : 'light'

    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute('content', dark ? '#060608' : '#f1ebdf'))

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme)
        localStorage.setItem(CHOICE_KEY, '1')
      } catch {
        // storage can be unavailable in private mode
      }
    }

    updateButtons()
    window.dispatchEvent(new CustomEvent('kreateyo:theme', { detail: { theme } }))
    return theme
  }

  const setTheme = (theme, options = {}) => {
    if (theme !== 'dark' && theme !== 'light') return root.classList.contains('dark') ? 'dark' : 'light'
    return applyTheme(theme, { persist: options.persist !== false })
  }

  const toggleTheme = () => setTheme(root.classList.contains('dark') ? 'light' : 'dark')

  window.kreateyoTheme = {
    getTheme: () => (root.classList.contains('dark') ? 'dark' : 'light'),
    setTheme,
    toggle: toggleTheme,
    apply: applyTheme,
  }

  // Apply before first paint: saved choice → forced preview → day/night from
  // the cached IP timezone (or the device timezone while the IP lookup runs).
  const initialTz = readCachedTz() || deviceTz()
  const initialTheme =
    readForced() || readSaved() || themeForHour(hourIn(initialTz))
  applyTheme(initialTheme)

  try {
    if (new URLSearchParams(window.location.search).get('static') === '1') {
      root.classList.add('static-preview')
    }
  } catch {
    // ignore malformed query strings
  }

  const bindToggles = () => {
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      if (button.dataset.themeBound === '1') return
      button.dataset.themeBound = '1'
      button.addEventListener('click', (event) => {
        event.preventDefault()
        toggleTheme()
      })
    })
    updateButtons()
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindToggles, { once: true })
  } else {
    bindToggles()
  }

  // If the visitor has not made an explicit choice, correct the day/night theme
  // with their IP timezone. The result is cached locally for 12 hours.
  if (!readForced() && !readSaved() && !readCachedTz()) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 4000)
    fetch('https://ipwho.is/', {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const tz = data && data.success !== false && data.timezone?.id
        if (!tz || !validTz(tz)) return
        saveTz(tz)
        if (!readSaved() && !readForced()) {
          applyTheme(themeForHour(hourIn(tz)))
        }
      })
      .catch(() => {
        // device timezone fallback already applied
      })
      .finally(() => clearTimeout(timer))
  }
})()
