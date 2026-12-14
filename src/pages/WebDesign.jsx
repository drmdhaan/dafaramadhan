import { motion } from 'framer-motion'
import { Arrow, Reveal, fade } from '../components/ui.jsx'
import { BackNav } from '../components/Nav.jsx'
import { firstImage } from '../lib/images.js'
import { useWorks } from '../lib/works.js'

// Screenshot (opsional): src/assets/web/album.png dan src/assets/web/portfolio.png
const albumImg = firstImage(import.meta.glob('../assets/web/album.*', { eager: true, import: 'default' }))
const portfolioImg = firstImage(import.meta.glob('../assets/web/portfolio.*', { eager: true, import: 'default' }))

// Isi `href` kalau websitenya sudah online (kosongkan kalau belum)
const LOCAL_WORKS = [
  { title: 'Web Album Kelas', img: albumImg, href: '', mock: 'album' },
  { title: 'Portfolio', img: portfolioImg, href: '', mock: 'portfolio' },
]

function Mock({ kind }) {
  if (kind === 'album') return (
    <div className="wd-mock album">
      <div className="hero-img"><b>Album <em>RPL 3.</em></b><small>Kelas RPL 3 di SMKN Situraja Angkatan Tahun 2023-2025</small></div>
      <div className="foot-box"><strong>Tentang RPL 3</strong></div>
    </div>
  )
  return (
    <div className="wd-mock folio">
      <div><small>PERSONAL PORTFOLIO</small><h4>Dafa<br />Ramadhan</h4><span className="btn-s">Jelajahi proyek</span></div>
      <i />
    </div>
  )
}

export default function WebDesign() {
  const cloud = useWorks('web')
  // Prioritas: database (Supabase) → gambar lokal / mock bawaan
  const WORKS = cloud && cloud.length ? cloud.map((w) => ({ title: w.title, img: w.imageUrl, href: w.link || '' })) : LOCAL_WORKS
  const usingLocal = !(cloud && cloud.length)
  return (
    <>
      <main className="wrap page">
        <header className="page-head">
          <motion.h1 {...fade(0)}>Web Design</motion.h1>
          <motion.p {...fade(1)}>Kumpulan proyek web yang saya rancang dan bangun.</motion.p>
        </header>

        <Reveal className="wd-panel">
          {WORKS.map((w, i) => {
            const Tag = w.href ? 'a' : 'div'
            const extra = w.href ? { href: w.href, target: '_blank', rel: 'noreferrer' } : {}
            return (
              <motion.div key={w.title} className="wd-item" whileHover="hover" initial="rest">
                <h2>{w.title}{w.href && <span className="wd-arrow"><Arrow /></span>}</h2>
                <Tag className="wd-shot" {...extra}>
                  <motion.div variants={{ rest: { y: 0 }, hover: { y: -6 } }} transition={{ duration: 0.35 }}>
                    {w.img ? <img src={w.img} alt={w.title} /> : <Mock kind={w.mock} />}
                  </motion.div>
                </Tag>
              </motion.div>
            )
          })}
        </Reveal>
        {usingLocal && !(albumImg && portfolioImg) && <p className="muted sm page-note">Tampilan sementara. Tambahkan karya web lewat halaman <code>/admin</code> (atau taruh screenshot di <code>src/assets/web/</code>).</p>}
      </main>
      <BackNav />
    </>
  )
}
