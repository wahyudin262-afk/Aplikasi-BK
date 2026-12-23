import { app, auth, db } from './firebase-config.js';

// Elemen UI
const swStatusEl = document.getElementById('sw-status');
const networkStatusEl = document.getElementById('network-status');
const installBtn = document.getElementById('install-btn');
const countBtn = document.getElementById('count-btn');
const counterEl = document.getElementById('counter');

// Logika Counter sederhana
let count = 0;
countBtn.addEventListener('click', () => {
  count++;
  counterEl.textContent = count;
});

// Status Jaringan (Online / Offline)
function updateNetworkStatus() {
  if (navigator.onLine) {
    networkStatusEl.textContent = 'Jaringan: Online';
    networkStatusEl.style.color = '#10b981';
  } else {
    networkStatusEl.textContent = 'Jaringan: Offline (Mode Cache)';
    networkStatusEl.style.color = '#ef4444';
  }
}
window.addEventListener('online', updateNetworkStatus);
window.addEventListener('offline', updateNetworkStatus);
updateNetworkStatus();

// Registrasi Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => {
        console.log('Service Worker terdaftar:', reg.scope);
        swStatusEl.textContent = 'Service Worker: Aktif';
        swStatusEl.style.color = '#10b981';
      })
      .catch((err) => {
        console.error('Gagal mendaftarkan Service Worker:', err);
        swStatusEl.textContent = 'Service Worker: Gagal';
        swStatusEl.style.color = '#ef4444';
      });
  });
} else {
  swStatusEl.textContent = 'Service Worker: Tidak didukung browser';
}

// Cek apakah aplikasi sudah terinstal / sedang berjalan dalam mode standalone
function isAppInstalled() {
  return window.matchMedia('(display-mode: standalone)').matches ||
         window.navigator.standalone === true;
}

if (isAppInstalled()) {
  installBtn.classList.add('hidden');
}

// Logika tombol Install PWA
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  // Jangan tampilkan tombol jika aplikasi sudah terinstal
  if (isAppInstalled()) {
    return;
  }
  deferredPrompt = e;
  installBtn.classList.remove('hidden');
});

installBtn.addEventListener('click', async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`Pilihan instalasi pengguna: ${outcome}`);
    if (outcome === 'accepted') {
      installBtn.classList.add('hidden');
    }
    deferredPrompt = null;
  }
});

// Sembunyikan tombol secara permanen ketika event appinstalled terpicu
window.addEventListener('appinstalled', () => {
  console.log('PWA berhasil diinstal ke perangkat!');
  installBtn.classList.add('hidden');
  deferredPrompt = null;
});

console.log('Firebase berhasil dimuat:', app.name);
