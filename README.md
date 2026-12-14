# Portfolio Dafa Ramadhan (React + Vite + Framer Motion + Supabase)

## Jalankan lokal
1. `npm install`
2. `npm run dev` → http://localhost:5173
   (Tanpa Supabase pun web tetap jalan: memakai gambar di `src/assets/...` atau placeholder.)

## Tema
Tombol di navigasi Beranda mengganti tema terang/gelap untuk Beranda, Design Harian, dan Web Design. Pilihan tersimpan di browser. Jika pengurangan gerakan aktif atau browser tidak mendukung View Transitions, tema berganti tanpa animasi.

## Database (Supabase) — gratis
1. Buat akun & project baru di https://supabase.com (region: Singapore). Simpan password database.
2. Menu **SQL Editor → New query** → tempel isi `supabase/schema.sql` → **Run**.
   (Cek email admin di file itu; harus sama dengan email yang kamu pakai login.)
3. Menu **Authentication → Users → Add user → Create new user**: isi email & password admin (centang *Auto confirm*).
4. Menu **Authentication → Sign In / Providers**: matikan **Allow new users to sign up** (supaya orang lain tidak bisa daftar).
5. Menu **Project Settings → API**: salin **Project URL** dan **anon public key**.
6. Salin `.env.example` jadi `.env`, isi dua nilai itu, jalankan ulang `npm run dev`.
7. Buka `/admin` → login → tambah karya. Gambar masuk ke Storage, datanya ke tabel `works`.

> Kunci `anon` memang boleh ada di kode web (publik). Keamanan dijaga oleh aturan RLS di `schema.sql`: semua orang hanya bisa MELIHAT, hanya email admin yang bisa menambah/mengubah/menghapus. Jangan pernah memakai kunci `service_role` di web ini.

## Deploy (Vercel atau Netlify)
1. Upload proyek ke GitHub (file `.env` sudah di-ignore, jangan di-commit).
2. **Vercel**: Add New → Project → pilih repo → di *Environment Variables* isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` → Deploy.
   **Netlify**: Add new site → Import from Git → build `npm run build`, publish `dist` → isi dua variabel yang sama di *Site configuration → Environment variables* → Deploy.
3. Selesai: web bisa dibuka lewat link `*.vercel.app` / `*.netlify.app`. Halaman `/design-harian`, `/web-design`, `/admin` bisa dibuka langsung (sudah ada `vercel.json` dan `public/_redirects`).
4. Setiap kali mengubah variabel environment, lakukan Redeploy.

## Catatan
- Project Supabase gratis akan di-*pause* kalau 1 minggu tidak ada aktivitas sama sekali. Kunjungan ke web sudah dihitung sebagai aktivitas; kalau ter-pause, tekan *Restore* di dashboard (data tidak hilang).
- Cadangan data: Supabase Dashboard → Table Editor → `works` → Export CSV, dan simpan juga file asli desainmu.
- Kalau database kosong atau tidak bisa dihubungi, web otomatis memakai gambar lokal (`src/assets/harian`, `src/assets/web`) atau placeholder, jadi halaman tidak pernah kosong/error.
