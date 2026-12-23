# PWA + Firebase Starter Kit

Template lengkap Progressive Web App (PWA) dengan struktur file rapi dan siap dihubungkan ke Firebase.

## Struktur Folder
```text
├── assets/
│   ├── icon-192x192.png
│   └── icon-512x512.png
├── firebase-config.js
├── index.html
├── manifest.json
├── README.md
├── script.js
├── style.css
└── sw.js
```

## Cara Menggunakan
1. **Konfigurasi Firebase:**
   Buka file `firebase-config.js` dan ganti nilai `firebaseConfig` dengan kredensial proyek Anda dari [Firebase Console](https://console.firebase.google.com/).
2. **Jalankan dengan Local Server:**
   Karena menggunakan ES Modules (`type="module"`) dan Service Worker, Anda **tidak bisa** membukanya langsung dengan klik dua kali (`file://`). Gunakan:
   - Ekstensi **Live Server** di VS Code, atau
   - Python: `python -m http.server 8000`, atau
   - Node.js: `npx serve .`
3. **Kustomisasi Ikon:**
   Ganti gambar di dalam folder `assets/` dengan logo aplikasi Anda sendiri (pertahankan ukuran 192x192 dan 512x512 px).
4. **Deploy:**
   Anda dapat langsung men-deploy proyek ini ke **Firebase Hosting**, **Netlify**, atau **Vercel** agar otomatis mendapatkan HTTPS (syarat wajib PWA).
