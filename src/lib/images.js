// Ambil gambar pertama dari hasil import.meta.glob (atau undefined kalau kosong)
export const firstImage = (mod) => Object.values(mod)[0]
// Ambil semua gambar, urut nama file (01-..., 02-..., dst.)
export const sortedImages = (mod) => Object.entries(mod).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true })).map(([path, url]) => ({ path, url }))
