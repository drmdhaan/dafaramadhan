import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Arrow, Reveal, ease, fade } from '../components/ui.jsx'
import { Nav } from '../components/Nav.jsx'
import { firstImage } from '../lib/images.js'

// Taruh foto di src/assets/profile.png (atau .jpg/.webp) — otomatis terdeteksi
const photo = Object.values(import.meta.glob('../assets/profile.*', { eager: true, import: 'default' }))[0]
// Cover kartu proyek (opsional): src/assets/cover/harian.png dan src/assets/cover/web.png
const coverHarian = firstImage(import.meta.glob('../assets/cover/harian.*', { eager: true, import: 'default' }))
const coverWeb = firstImage(import.meta.glob('../assets/cover/web.*', { eager: true, import: 'default' }))
const EMAIL = 'dafaramadhan430@gmail.com'
const ROLES = ['Web Developer', 'Web Designer', 'Graphic Designer']

const PROJECTS = [
  { to: '/design-harian', theme: 'navy', tag: 'DESAIN GRAFIS / POSTER', title: 'Design Harian', sub: 'Poster, tipografi, dan eksplorasi visual', cover: coverHarian, mock: 'harian' },
  { to: '/web-design', theme: 'sky', tag: 'WEB DESIGN / UI', title: 'Web Design', sub: 'Website, landing page, dan desain antarmuka', cover: coverWeb, mock: 'web' },
]

const toolIcons = import.meta.glob('../assets/tools/*.svg', { eager: true, import: 'default' })
const TOOLS = [
  ['JavaScript', 'Interaksi web', 'javascript'],
  ['TypeScript', 'JavaScript dengan tipe statis', 'typescript'],
  ['Node.js', 'JavaScript di sisi server', 'nodejs'],
  ['React', 'Antarmuka web', 'react'],
  ['Vite', 'Server pengembangan & build', 'vite'],
  ['Tailwind CSS', 'Styling berbasis utilitas', 'tailwindcss'],
  ['SQLite', 'Basis data lokal', 'sqlite'],
  ['discord.js', 'Pengembangan bot Discord', 'discordjs'],
  ['Figma', 'UI & prototipe', 'figma'],
  ['Canva', 'Desain konten visual', 'canva'],
  ['Alight Motion', 'Animasi & editing video', 'alight-motion'],
  ['CorelDRAW', 'Desain vektor & ilustrasi', 'coreldraw'],
]

function Mock({ kind }) {
  if (kind === 'harian') return (
    <div className="mini-sheet">
      <b>Design Harian</b><small>Kumpulan design yang saya buat sehari-hari</small>
      <div className="mini-mosaic"><i /><i /><i /><i /><i /><i /><i /><i /></div>
    </div>
  )
  return (
    <div className="mini-sheet wide">
      <b>Web Design</b><small>Disinilah saya memulai karir sebagai web design</small>
      <div className="mini-two"><i /><i /></div>
    </div>
  )
}

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [roleText, setRoleText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const { hash } = useLocation()

  // Datang dari tombol "Kembali" → langsung ke bagian yang dituju
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60)
    return () => clearTimeout(t)
  }, [hash])

  useEffect(() => {
    const currentRole = ROLES[roleIndex]
    const delay = roleText === currentRole && !isDeleting ? 1400 : isDeleting ? 45 : 95
    const timeout = setTimeout(() => {
      if (roleText === currentRole && !isDeleting) {
        setIsDeleting(true)
      } else if (!roleText && isDeleting) {
        setIsDeleting(false)
        setRoleIndex((index) => (index + 1) % ROLES.length)
      } else {
        setRoleText(currentRole.slice(0, roleText.length + (isDeleting ? -1 : 1)))
      }
    }, delay)
    return () => clearTimeout(timeout)
  }, [isDeleting, roleIndex, roleText])

  return (
    <>
      {/* HERO */}
      <section id="beranda" className="wrap hero">
        <div className="hero-text">
          <motion.p className="eyebrow" {...fade(0)}>PERSONAL PORTFOLIO</motion.p>
          <motion.p className="hello" {...fade(1)}>Halo, saya</motion.p>
          <motion.p className="roles" {...fade(2)} aria-label={ROLES[roleIndex]}>
            <span aria-hidden="true">{roleText}</span><span className="typing-cursor" aria-hidden="true" />
          </motion.p>
          <h1>
            {['Dafa', 'Ramadhan'].map((w, i) => (
              <span className="mask" key={w}>
                <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease, delay: 0.3 + i * 0.12 }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="lead" {...fade(5)}>Saya membuat poster, merancang antarmuka, dan membangun situs web.</motion.p>
          <motion.div className="actions" {...fade(6)}>
            <motion.a href="#proyek" className="btn dark" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>Jelajahi proyek&nbsp;<Arrow /></motion.a>
            <motion.a href="#tentang" className="btn light" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>Tentang saya</motion.a>
          </motion.div>
        </div>

        <motion.div className="portrait" initial={{ opacity: 0, scale: 0.94, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.3 }}>
          <small>DAFA / PERSONAL</small>
          <i className="p-streaks" aria-hidden="true" />
          <motion.i className="p-ring" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} />
          <motion.div className="photo" animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
            {photo ? <img src={photo} alt="Dafa Ramadhan" /> : <div className="ph">DR</div>}
          </motion.div>
          <motion.div className="caption" whileHover={{ y: -4 }}>
            <span>Ide sederhana. Langkah nyata.</span>
          </motion.div>
        </motion.div>
        <p className="count">01 — SELAMAT DATANG</p>
      </section>

      {/* TENTANG */}
      <section id="tentang" className="soft">
        <div className="wrap about">
          <Reveal>
            <p className="eyebrow">01 / TENTANG SAYA</p>
            <h2 className="big">Di balik<br />setiap karya.</h2>
          </Reveal>
          <Reveal delay={0.15}>
            <h3>Saya Dafa Ramadhan.</h3>
            <p className="muted">Saya percaya bahwa karya yang baik dimulai dari rasa ingin tahu. Portofolio ini menjadi ruang untuk merangkum proses belajar, ide, dan eksplorasi saya.</p>
            <div className="chips">
              {['Rasa ingin tahu', 'Kolaborasi', 'Bertumbuh'].map((c, i) => (
                <motion.span key={c} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1, type: 'spring', stiffness: 300, damping: 18 }} whileHover={{ y: -3 }}>{c}</motion.span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROYEK */}
      <section id="proyek" className="wrap section">
        <Reveal className="head">
          <div><p className="eyebrow">02 / PROYEK</p><h2>Proyek lintas disiplin.</h2><p className="muted">Kumpulan desain grafis harian dan eksplorasi antarmuka web.</p></div>
          <p className="eyebrow gray">2 KATEGORI</p>
        </Reveal>
        <div className="grid">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <motion.div whileHover="hover" initial="rest">
                <Link to={p.to} className="card">
                  <motion.div className={'thumb ' + p.theme} variants={{ rest: { y: 0 }, hover: { y: -6 } }} transition={{ duration: 0.35, ease }}>
                    <small className="tag">{p.tag}</small>
                    {p.cover ? <img className="cover" src={p.cover} alt={p.title} /> : <Mock kind={p.mock} />}
                  </motion.div>
                  <div className="meta">
                    <div><h3>{p.title}</h3><p className="muted sm">{p.sub}</p></div>
                    <motion.span className="arrow" variants={{ rest: { x: 0, y: 0 }, hover: { x: 6, y: -6 } }}><Arrow /></motion.span>
                  </div>
                </Link>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TOOLS */}
      <section className="soft">
        <div className="wrap section tools">
          <Reveal className="head">
            <div><p className="eyebrow">03 / TOOLS</p><h2>Di balik proses kreatif.</h2><p className="muted">Untuk merancang, membangun, dan menyempurnakan ide.</p></div>
          </Reveal>
          <div className="tgrid">
            {TOOLS.map(([n, d, icon], i) => (
              <Reveal key={n} delay={(i % 4) * 0.09} y={28}>
                <motion.div className="tool" whileHover={{ y: -8, boxShadow: '0 16px 30px -12px rgba(16,31,66,.25)' }}>
                  <img className="tool-icon" src={toolIcons[`../assets/tools/${icon}.svg`]} alt="" />
                  <div className="tool-copy"><h4>{n}</h4><p className="muted sm">{d}</p></div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAK */}
      <section id="kontak" className="wrap contact-wrap" aria-labelledby="kontak-heading">
        <Reveal>
          <div className="contact">
            <div><p className="eyebrow light">04 / KONTAK</p><h2 id="kontak-heading">Punya ide menarik?<br />Mari mulai percakapan.</h2></div>
            <div>
              <p>Untuk pertanyaan atau kolaborasi desain dan web, kirim email ke:</p>
              <motion.a href={'mailto:' + EMAIL} className="btn light" whileHover={{ y: -3, scale: 1.03 }} whileTap={{ scale: 0.97 }}>{EMAIL}</motion.a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="wrap foot"><b>Dafa Ramadhan.</b><span>Personal portfolio · Dibuat dengan sepenuh hati.</span></footer>
      <Nav />
    </>
  )
}
