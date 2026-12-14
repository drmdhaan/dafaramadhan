import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import Home from './pages/Home.jsx'
import DesignHarian from './pages/DesignHarian.jsx'
import WebDesign from './pages/WebDesign.jsx'
import Admin from './pages/Admin.jsx'

// Alamat halaman admin dibuat rahasia lewat env (VITE_ADMIN_PATH).
// Di web yang sudah di-deploy, kalau env kosong halaman admin DIMATIKAN (tidak jatuh ke /admin).
// Saat `npm run dev`, kosong = /admin supaya mudah dicoba.
const raw = (import.meta.env.VITE_ADMIN_PATH || '').trim().replace(/^\/*/, '')
const ADMIN_PATH = raw ? '/' + raw : import.meta.env.DEV ? '/admin' : null
if (import.meta.env.DEV) console.info('[admin] alamat halaman admin:', ADMIN_PATH, raw ? '' : '(VITE_ADMIN_PATH belum terbaca dari .env)')

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const { pathname, hash } = useLocation()

  // Pindah halaman → mulai dari atas (kecuali ada #hash)
  useEffect(() => { if (!hash) window.scrollTo(0, 0) }, [pathname, hash])

  return (
    <>
      <motion.div className="progress" style={{ scaleX }} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/design-harian" element={<DesignHarian />} />
        <Route path="/web-design" element={<WebDesign />} />
        {ADMIN_PATH && <Route path={ADMIN_PATH} element={<Admin />} />}
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}