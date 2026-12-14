import { useEffect, useState } from 'react'
import { supabase, BUCKET } from './supabase.js'

export const publicUrl = (path) => supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl

export async function listWorks(category) {
  let q = supabase.from('works').select('*')
  if (category) q = q.eq('category', category)
  const { data, error } = await q.order('sort_order', { ascending: true }).order('created_at', { ascending: false })
  if (error) throw error
  return data.map((w) => ({ ...w, imageUrl: publicUrl(w.image_path) }))
}

// Hook untuk halaman publik. Kalau Supabase belum diatur / gagal → works = null (halaman memakai cadangan lokal).
export function useWorks(category) {
  const [works, setWorks] = useState(null)
  useEffect(() => {
    if (!supabase) return
    let off = false
    listWorks(category).then((w) => !off && setWorks(w)).catch((e) => console.warn('Supabase:', e.message))
    return () => { off = true }
  }, [category])
  return works
}

// Kecilkan gambar (maks 1600px) & ubah ke WebP sebelum diunggah → hemat kuota & web cepat
export async function toWebp(file, max = 1600, quality = 0.86) {
  const bmp = await createImageBitmap(file)
  const s = Math.min(1, max / Math.max(bmp.width, bmp.height))
  const width = Math.round(bmp.width * s), height = Math.round(bmp.height * s)
  const c = document.createElement('canvas')
  c.width = width; c.height = height
  c.getContext('2d').drawImage(bmp, 0, 0, width, height)
  const blob = await new Promise((res) => c.toBlob(res, 'image/webp', quality))
  if (!blob) throw new Error('Browser tidak bisa mengubah gambar ke WebP')
  return { blob, width, height }
}
