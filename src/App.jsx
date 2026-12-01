import { useEffect, useState } from 'react'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Problem from './components/Problem'
import Services from './components/Services'
import Audiences from './components/Audiences'
import December from './components/December'
import Integrations from './components/Integrations'
import OurWork from './components/OurWork'
import Testimonials from './components/Testimonials'
import Engagements from './components/Engagements'
import Protocol from './components/Protocol'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'
import CookieConsent from './components/CookieConsent'
import LegalPage from './components/LegalPage'
import CustomCursor from './components/CustomCursor'

const getInitialTheme = () => {
  try {
    const forced = new URLSearchParams(window.location.search).get('theme')
    if (forced === 'dark' || forced === 'light') return forced
    const shared = window.kreateyoTheme?.getTheme?.()
    if (shared === 'dark' || shared === 'light') return shared
    const saved = localStorage.getItem('theme')
    const userChoice = localStorage.getItem('kreateyo_theme_choice') === '1'
    if (userChoice && (saved === 'dark' || saved === 'light')) return saved
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  } catch {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  }
}

const getLegalRoute = () => {
  const hash = typeof window !== 'undefined' ? window.location.hash : ''
  if (hash === '#/privacy') return 'privacy'
  if (hash === '#/terms') return 'terms'
  if (hash === '#/security') return 'security'
  return null
}

const App = () => {
  const [theme, setThemeState] = useState(getInitialTheme)
  const [legalRoute, setLegalRoute] = useState(getLegalRoute)

  const changeTheme = (next) => {
    if (next !== 'dark' && next !== 'light') return
    setThemeState(next)
    if (window.kreateyoTheme?.setTheme) {
      window.kreateyoTheme.setTheme(next, { persist: true })
    } else {
      document.documentElement.classList.toggle('dark', next === 'dark')
      try {
        localStorage.setItem('theme', next)
        localStorage.setItem('kreateyo_theme_choice', '1')
      } catch {
        // storage can be unavailable in private mode
      }
    }
  }

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme === 'dark' ? 'dark' : 'light'
  }, [theme])

  useEffect(() => {
    const onTheme = (event) => {
      const next = event.detail?.theme
      if (next === 'dark' || next === 'light') setThemeState(next)
    }
    window.addEventListener('kreateyo:theme', onTheme)
    return () => window.removeEventListener('kreateyo:theme', onTheme)
  }, [])

  useEffect(() => {
    const onHash = () => {
      setLegalRoute(getLegalRoute())
      if (window.location.hash.startsWith('#/')) {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Deep links like /#pricing need to be resolved after the landing page renders.
  useEffect(() => {
    const hash = window.location.hash
    if (!hash || hash.startsWith('#/')) return
    try {
      const target = document.querySelector(hash)
      if (target) requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: 'instant' }))
    } catch {
      // ignore malformed fragments
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-paper text-ink antialiased">
      <Toaster
        position="bottom-right"
        gutter={10}
        containerStyle={{ zIndex: 10000 }}
        toastOptions={{
          duration: 5500,
          style: {
            background: 'var(--surface)',
            color: 'var(--ink)',
            border: '1px solid var(--line)',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            letterSpacing: '0.02em',
            borderRadius: '10px',
          },
          success: {
            iconTheme: { primary: '#10b981', secondary: '#ffffff' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#ffffff' },
          },
        }}
      />

      {legalRoute ? (
        <LegalPage type={legalRoute} theme={theme} setTheme={changeTheme} />
      ) : (
        <>
          <Navbar theme={theme} setTheme={changeTheme} />

          <main>
            <Hero />
            <TrustedBy />
            <Problem />
            <Services />
            <Audiences />
            <December />
            <Integrations />
            <OurWork />
            <Testimonials />
            <Engagements />
            <Protocol />
            <FAQ />
            <CTA />
            <ContactUs />
          </main>

          <Footer />
        </>
      )}

      <CookieConsent />
      <CustomCursor />
    </div>
  )
}

export default App
