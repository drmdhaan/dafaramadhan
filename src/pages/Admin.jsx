import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'
import { listWorks, toWebp } from '../lib/works.js'

const CATS = { harian: 'Design Harian', web: 'Web Design' }

export default function Admin() {
  const [session, setSession] = useState(null)
  const [ready, setReady] = useState(!supabase)

  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'; meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true) })
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  return (
    <main className="wrap page admin">
      <header className="admin-header">
        <div>
          <p className="muted sm">Portofolio Dafa Ramadhan</p>
          <h1>Dashboard karya</h1>
          <p className="muted">Kelola desain grafis harian dan proyek web</p>
        </div>
        <Link to="/" className="btn light small">← Kembali ke website</Link>
      </header>
      {!supabase ? <NoDb /> : !ready ? <p className="muted">Memuat…</p> : session ? <Panel session={session} /> : <Login />}
    </main>
  )
}

function NoDb() {
  return (
    <div className="admin-box">
      <h3>Database belum tersambung</h3>
      <p className="muted">Isi <code>VITE_SUPABASE_URL</code> dan <code>VITE_SUPABASE_ANON_KEY</code> (file <code>.env</code> untuk lokal, Environment Variables di Vercel/Netlify), lalu jalankan ulang. Langkah lengkap ada di README.</p>
    </div>
  )
}

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setErr('Email atau password salah.')
    setBusy(false)
  }
  return (
    <form className="admin-box" onSubmit={submit}>
      <h3>Masuk</h3>
      <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" /></label>
      <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></label>
      {err && <p className="admin-err">{err}</p>}
      <button className="btn dark" disabled={busy}>{busy ? 'Masuk…' : 'Masuk'}</button>
    </form>
  )
}

function Panel({ session }) {
  const [works, setWorks] = useState([])
  const [category, setCategory] = useState('harian')
  const [title, setTitle] = useState('')
  const [link, setLink] = useState('')
  const [file, setFile] = useState(null)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  const load = useCallback(() => listWorks().then(setWorks).catch((e) => setMsg('Gagal memuat: ' + e.message)), [])
  useEffect(() => { load() }, [load])

  const add = async (e) => {
    e.preventDefault()
    if (!file) return
    setBusy(true); setMsg('')
    try {
      const { blob, width, height } = await toWebp(file)
      const path = `${category}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.webp`
      const up = await supabase.storage.from('portfolio').upload(path, blob, { contentType: 'image/webp', cacheControl: '31536000' })
      if (up.error) throw up.error
      const ins = await supabase.from('works').insert({ category, title: title.trim() || 'Tanpa judul', link: link.trim() || null, image_path: path, width, height })
      if (ins.error) { await supabase.storage.from('portfolio').remove([path]); throw ins.error }
      setTitle(''); setLink(''); setFile(null); e.target.reset()
      setMsg('Tersimpan ✓')
      load()
    } catch (err) {
      setMsg('Gagal: ' + (err.message || err))
    }
    setBusy(false)
  }

  const remove = async (w) => {
    if (!window.confirm(`Hapus "${w.title}"?`)) return
    const { error } = await supabase.from('works').delete().eq('id', w.id)
    if (error) return setMsg('Gagal hapus: ' + error.message)
    await supabase.storage.from('portfolio').remove([w.image_path])
    load()
  }

  return (
    <>
      <div className="admin-bar">
        <span className="muted sm">Masuk sebagai {session.user.email}</span>
        <button className="btn light small" onClick={() => supabase.auth.signOut()}>Keluar</button>
      </div>

      <form className="admin-box" onSubmit={add}>
        <h3>Tambah karya</h3>
        <label>Kategori
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {Object.entries(CATS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
        <label>Judul<input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Contoh: Poster Desember" /></label>
        {category === 'web' && <label>Link website (opsional)<input type="url" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://…" /></label>}
        <label>Gambar<input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0] || null)} required /></label>
        <p className="muted sm">Gambar otomatis dikecilkan (maks 1600px) dan diubah ke WebP sebelum diunggah.</p>
        <button className="btn dark" disabled={busy || !file}>{busy ? 'Mengunggah…' : 'Simpan'}</button>
        {msg && <p className={msg.startsWith('Gagal') ? 'admin-err' : 'admin-ok'}>{msg}</p>}
      </form>

      {Object.entries(CATS).map(([key, label]) => {
        const items = works.filter((work) => work.category === key)
        return (
          <section className="admin-gallery" key={key} aria-labelledby={`admin-${key}`}>
            <div className="admin-gallery-head">
              <h2 id={`admin-${key}`}>{label}</h2>
              <span className="muted sm">{items.length} karya</span>
            </div>
            {items.length ? (
              <ul className="admin-list">
                {items.map((w) => (
                  <li className="admin-item" key={w.id}>
                    <img src={w.imageUrl} alt="" loading="lazy" />
                    <div className="admin-item-meta">
                      <div><h3>{w.title}</h3>{w.link && <small>{w.link}</small>}</div>
                      <button className="btn light small" aria-label={`Hapus ${w.title}`} onClick={() => remove(w)}>Hapus</button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : <p className="muted">Belum ada karya di kategori ini</p>}
          </section>
        )
      })}
    </>
  )
}
