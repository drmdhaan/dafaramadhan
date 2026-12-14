import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal, fade } from '../components/ui.jsx'
import { BackNav } from '../components/Nav.jsx'
import { sortedImages } from '../lib/images.js'
import { useWorks } from '../lib/works.js'

// Taruh gambar desain di src/assets/harian/ (01.png, 02.jpg, ...). Urutan = urutan nama file.
const real = sortedImages(import.meta.glob('../assets/harian/*.{png,jpg,jpeg,webp,gif}', { eager: true, import: 'default' }))

// Tampilan sementara (sebelum gambar asli dimasukkan): rasio lebar/tinggi + warna mengikuti desain Figma
const PLACEHOLDERS = [
  [1.08, '#161616', "Don't forget me"], [1.2, '#0a0a0a', 'GEOGLAZE'], [1.4, '#111827', 'Music player UI'],
  [1.9, '#1d4ed8', 'Server Recruitments'], [0.85, '#ffc400', 'How are you feeling today?'], [1.05, '#e6f3fc', 'Wanderer'],
  [1.3, '#d9eefc', 'Papercut'], [0.8, '#2b2b3a', 'ASTE'], [1.1, '#0a1a6b', 'Compass'],
  [0.78, '#5b7088', 'Karna bersamamu'], [0.74, '#a18aa8', 'Desember.'], [0.85, '#1a1d6e', 'Night sail'],
  [0.8, '#cfd3d8', 'Focus'], [0.93, '#05070f', 'Planet?'], [1.0, '#3a3a45', 'Light'],
  [1.0, '#6a1fb3', 'Graffiti'], [1.9, '#1e56c8', 'KAZE Share Event'], [1.0, '#1a3fb0', 'KZ logo'],
  [2.1, '#4a4fc2', 'Better luck next time'], [0.62, '#c9ad6a', 'Idul Fitri'],
]
const isLight = (hex) => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) > 150 }
const localItems = real.length ? real.map((r, i) => ({ key: r.path, url: r.url, alt: `Desain harian ${i + 1}` })) : PLACEHOLDERS.map(([ratio, bg, label]) => ({ key: label, ratio, bg, label, dark: isLight(bg) }))

export default function DesignHarian() {
  const [open, setOpen] = useState(null)
  const cloud = useWorks('harian')
  // Prioritas: database (Supabase) → folder lokal → placeholder
  const items = cloud && cloud.length ? cloud.map((w) => ({ key: w.id, url: w.imageUrl, alt: w.title, ratio: w.width && w.height ? w.width / w.height : undefined })) : localItems
  const usingPlaceholder = !(cloud && cloud.length) && !real.length
  useEffect(() => {
    if (open === null) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <main className="wrap page">
        <header className="page-head">
          <motion.h1 {...fade(0)}>Design Harian</motion.h1>
          <motion.p {...fade(1)}>Poster, tipografi, dan eksperimen visual dari latihan desain sehari-hari.</motion.p>
        </header>

        <div className="masonry">
          {items.map((it, i) => (
            <Reveal key={it.key} y={24} delay={(i % 3) * 0.06} className="m-item">
              <motion.button type="button" className="m-card" whileHover={{ y: -4 }} onClick={() => it.url && setOpen(i)} aria-label={it.alt || it.label}
                style={it.url ? (it.ratio ? { aspectRatio: it.ratio } : undefined) : { aspectRatio: it.ratio, background: it.bg }}>
                {it.url ? <img src={it.url} alt={it.alt} loading="lazy" /> : <span className="ph-label" style={it.dark ? { color: '#101f42', textShadow: 'none' } : undefined}>{it.label}</span>}
              </motion.button>
            </Reveal>
          ))}
        </div>
        {usingPlaceholder && <p className="muted sm page-note">Gambar sementara. Tambahkan desainmu lewat halaman <code>/admin</code> (atau taruh di <code>src/assets/harian/</code>).</p>}
      </main>

      <AnimatePresence>
        {open !== null && items[open]?.url && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} role="dialog" aria-modal="true">
            <motion.img src={items[open].url} alt={items[open].alt} initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.94 }} onClick={(e) => e.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>
      <BackNav />
    </>
  )
}
