import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ease } from './ui.jsx'

const NAV = [
  { id: 'beranda', label: 'Beranda', d: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10' },
  { id: 'tentang', label: 'Tentang', d: 'M12 16v-4M12 8h.01M22 12a10 10 0 11-20 0 10 10 0 0120 0z' },
  { id: 'proyek', label: 'Proyek', d: 'M16 18l6-6-6-6M8 6l-6 6 6 6' },
  { id: 'kontak', label: 'Kontak', d: 'M3 5h18v14H3zM3 6l9 7 9-7' },
]

function ThemeToggle() {
  const root = document.documentElement
  const [dark, setDark] = useState(() => root.dataset.theme === 'dark')
  const [busy, setBusy] = useState(false)

  async function toggle(event) {
    if (busy) return
    const next = dark ? 'light' : 'dark'
    const apply = () => {
      root.dataset.theme = next
      setDark(!dark)
      try { localStorage.setItem('portfolio-theme', next) } catch {}
    }

    // shortcut: switch instantly without View Transitions; add a fallback animation only if needed.
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply()
      return
    }

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const radius = Math.hypot(Math.max(x, root.clientWidth - x), Math.max(y, root.clientHeight - y))
    root.style.setProperty('--theme-origin', `${x}px ${y}px`)
    root.style.setProperty('--theme-radius', `${radius + 38}px`)
    root.classList.add('theme-transition')
    setBusy(true)
    try {
      await document.startViewTransition(() => flushSync(apply)).finished
    } catch {
      apply()
    } finally {
      root.classList.remove('theme-transition')
      setBusy(false)
    }
  }

  return (
    <button type="button" className="theme-toggle" aria-label="Mode gelap" aria-pressed={dark} aria-disabled={busy} onClick={toggle}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></> : <path d="M20.5 15.2A8.8 8.8 0 0 1 8.8 3.5a8.8 8.8 0 1 0 11.7 11.7Z" />}
      </svg>
    </button>
  )
}

// Navigasi halaman Beranda (scrollspy)
export function Nav() {
  const [active, setActive] = useState('beranda')
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <motion.nav className="nav" initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease, delay: 1 }}>
      {NAV.map((n) => (
        <a key={n.id} href={'#' + n.id} aria-label={n.label} className={active === n.id ? 'on' : ''}>
          {active === n.id && <motion.span layoutId="pill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={n.d} /></svg>
          <span>{n.label}</span>
        </a>
      ))}
      <ThemeToggle />
    </motion.nav>
  )
}

// Navigasi halaman dalam: tombol "Kembali" (pill kaca) ke bagian Proyek di Beranda
export function BackNav() {
  return (
    <motion.nav className="nav nav-back" initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease, delay: 0.5 }}>
      <Link to="/#proyek" className="on">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2.5 2 11.4h3V21h5.5v-6h3v6H19v-9.6h3L12 2.5Z" /></svg>
        <span>Kembali</span>
      </Link>
    </motion.nav>
  )
}
