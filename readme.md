# Perangkat BK Digital V2 (Multi-Sekolah)

Aplikasi perangkat Bimbingan Konseling (BK) versi 2 yang dilengkapi:
1. **Master Tata Tertib Lengkap** (55 item pelanggaran dari dokumen Tata Tertib SMPN 1 Baubau TA. 2026/2027: **17 Kerapihan**, **7 Kerajinan**, dan **31 Kelakuan**) yang dapat **ditambah, diedit, atau dihapus** sesuai kebijakan tiap sekolah.
2. **Tahapan Sanksi / SP Otomatis** sesuai Pasal 8 (Teguran Lisan hingga SP 1–SP 6, Konferensi Kasus, dan Pengembalian ke Orang Tua).
3. **Layanan Bimbingan Perorangan & Bimbingan Kelompok** lengkap dengan kolom *Perlakuan / Tindak Lanjut Guru BK* yang dapat ditambah, diedit, dan dihapus.
4. **Pemetaan Minat & Bakat Siswa** dengan tombol **Download Format (.xlsx)** untuk diisi siswa serta **Upload & Sinkron Otomatis (.xlsx/.csv)** bagi Guru BK.
5. **Firebase Baru (Terpisah dari proyek lama)**.

## Cara Menghubungkan ke Firebase Baru
1. Buka [Firebase Console](https://console.firebase.google.com/) dan klik **Add project**.
2. Di menu kiri, pilih **Build > Realtime Database > Create Database** (untuk uji coba awal pilih *Start in test mode*).
3. Masuk ke **Project Settings (ikon gerigi) > General > Your apps > Web (`</>`)**, daftarkan aplikasi web baru, lalu salin objek `firebaseConfig`.
4. Buka file `firebase-config.js` di paket ini dan ganti semua nilai `GANTI_DENGAN_...` dengan konfigurasi dari proyek Firebase baru Anda.
5. Simpan file lalu jalankan melalui Live Server atau unggah ke hosting (Firebase Hosting / Netlify / Vercel / GitHub Pages).

> **Catatan:** Sebelum `firebase-config.js` diisi, aplikasi tetap bisa diuji coba secara penuh menggunakan **Mode Lokal (Browser / localStorage)**.
