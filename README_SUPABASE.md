# Paket Sinkronisasi Supabase - Operasional Kitchen

## Isi Paket ZIP
1. `supabase_setup.sql` — Membuat tabel `kitchen_masters`, `kitchen_daily_logs`, `kitchen_daily_orders`, mengatur `GRANT`, serta mengaktifkan *policy* RLS.
2. `supabase_check.sql` — Mengecek jumlah baris data, data tersimpan, dan status RLS/policy.
3. `index.html`, `sw.js`, `manifest.json` — Template aplikasi web statis (pastikan `SUPABASE_PUBLISHABLE_KEY` diisi dengan publishable key dari Supabase Dashboard -> Project Settings -> API Keys).

## Langkah Singkat
1. Buka Supabase SQL Editor pada proyek `cyiengubbmodgigxgirk`, jalankan `supabase_setup.sql`, lalu jalankan `supabase_check.sql` untuk memverifikasi.
2. Isi `SUPABASE_PUBLISHABLE_KEY` di `index.html` jika memakai file template dari paket ini, lalu upload ke repository GitHub (`https://rioreinald.github.io/scooter/`).
3. Di kedua HP, buka `https://rioreinald.github.io/scooter/`, pilih tanggal yang sama, lalu tekan **Sinkronkan Sekarang** atau *refresh* halaman.
