// =========================================================================
// PANDUAN AWAL MASTER TATA TERTIB SMPN 1 BAUBAU TA. 2026/2027
// (Dapat ditambah, diedit, atau dihapus oleh masing-masing sekolah)
// =========================================================================
const DEFAULT_KATALOG_TATIB = [
    // A. KERAPIHAN (17 Item)
    { id: 101, kategori: 'Kerapihan', nama: 'Seragam tidak sesuai dengan ketentuan sekolah', poin: 5, tindakan: 'Dicatat dan diingatkan oleh guru BK serta mengganti seragam' },
    { id: 102, kategori: 'Kerapihan', nama: 'Tidak memasukkan baju seragam', poin: 5, tindakan: 'Dicatat dan diingatkan oleh guru BK' },
    { id: 103, kategori: 'Kerapihan', nama: 'Berpakaian transparan (untuk peserta didik Putri)', poin: 5, tindakan: 'Dicatat dan diingatkan oleh guru BK' },
    { id: 104, kategori: 'Kerapihan', nama: 'Tidak memakai sepatu hitam dan tali sepatu hitam', poin: 5, tindakan: 'Dicatat dan diingatkan oleh guru BK serta mengganti sepatu' },
    { id: 105, kategori: 'Kerapihan', nama: 'Memakai flat shoes, slip on, sandal (bukan karena alasan sakit kaki)', poin: 5, tindakan: 'Dicatat dan diingatkan oleh guru BK serta disuruh mengganti' },
    { id: 106, kategori: 'Kerapihan', nama: 'Menggunakan baju, celana/rok ketat', poin: 5, tindakan: 'Dicatat dan diingatkan oleh guru BK serta disuruh mengganti' },
    { id: 107, kategori: 'Kerapihan', nama: 'Seragam sobek atau ada coretan yang disengaja', poin: 5, tindakan: 'Dicatat dan diingatkan oleh guru BK serta disuruh mengganti' },
    { id: 108, kategori: 'Kerapihan', nama: 'Memakai/membawa jaket, rompi, syal, sweater, handuk, topi selain topi OSIS, kacamata hitam di lingkungan sekolah', poin: 5, tindakan: 'Dicatat dan diingatkan, disimpan di ruang BK dan diambil oleh orang tua' },
    { id: 109, kategori: 'Kerapihan', nama: 'Celana/rok tidak dijahit bagian bawah/samping', poin: 5, tindakan: 'Dicatat dan diingatkan oleh guru BK serta disuruh mengganti' },
    { id: 110, kategori: 'Kerapihan', nama: 'Tidak memakai kaos kaki/memakai kaos kaki tidak sesuai ketentuan', poin: 5, tindakan: 'Dicatat dan diingatkan oleh guru BK serta kaos kaki disita' },
    { id: 111, kategori: 'Kerapihan', nama: 'Peserta didik Putri berhias dan memakai perhiasan berlebihan', poin: 5, tindakan: 'Dicatat dan diingatkan oleh guru BK, riasan dihapus dan perhiasan diamankan' },
    { id: 112, kategori: 'Kerapihan', nama: 'Peserta didik Putra memakai perhiasan (aksesoris) kecuali jam tangan', poin: 5, tindakan: 'Dicatat dan aksesoris disita' },
    { id: 113, kategori: 'Kerapihan', nama: 'Tidak memakai ikat pinggang warna hitam polos (ikat pinggang aparat dilarang)', poin: 5, tindakan: 'Dicatat dan ikat pinggang disita' },
    { id: 114, kategori: 'Kerapihan', nama: 'Berkuku panjang / mencat kuku', poin: 5, tindakan: 'Dicatat dan diingatkan oleh guru BK, kuku digunting/cat dihapus' },
    { id: 115, kategori: 'Kerapihan', nama: 'Peserta didik Putra berambut panjang / menggaris atau strep rambut/alis', poin: 10, tindakan: 'Dicatat dan rambut digunting, bagian yang distrep dibersihkan/dibotak' },
    { id: 116, kategori: 'Kerapihan', nama: 'Rambut dicat, berdiri, jabrik, memakai jelly, wig, buntut, modifikasi rambut', poin: 10, tindakan: 'Dicatat dan rambut digunting' },
    { id: 117, kategori: 'Kerapihan', nama: 'Bertato', poin: 25, tindakan: 'Dicatat dan diingatkan oleh guru BK' },

    // B. KERAJINAN (7 Item)
    { id: 201, kategori: 'Kerajinan', nama: 'Tidak melaksanakan tugas piket kebersihan kelas', poin: 5, tindakan: 'Dicatat, wali kelas dan guru piket memberi bimbingan' },
    { id: 202, kategori: 'Kerajinan', nama: 'Tidak mengikuti Yasinan / Kebaktian', poin: 5, tindakan: 'Dicatat, wali kelas dan guru Agama memberi bimbingan' },
    { id: 203, kategori: 'Kerajinan', nama: 'Terlambat ke sekolah atau terlambat mengikuti pelajaran (1-2 kali)', poin: 10, tindakan: 'Dicatat guru piket, wali kelas/mapel memberi bimbingan (>2x ke guru BK)' },
    { id: 204, kategori: 'Kerajinan', nama: 'Meninggalkan sekolah tanpa keterangan (Bolos)', poin: 10, tindakan: 'Dicatat, wali kelas dan guru mapel memberi bimbingan' },
    { id: 205, kategori: 'Kerajinan', nama: 'Tidak mengikuti upacara bendera hari Senin / hari besar nasional', poin: 10, tindakan: 'Dicatat, wali kelas memberi bimbingan' },
    { id: 206, kategori: 'Kerajinan', nama: 'Tidak masuk sekolah tanpa keterangan sebanyak 3 kali', poin: 15, tindakan: 'Dicatat wali kelas, konfirmasi dan memberi bimbingan' },
    { id: 207, kategori: 'Kerajinan', nama: 'Menolak mengikuti kegiatan yang ditugaskan oleh sekolah', poin: 25, tindakan: 'Dicatat Guru BK, wali kelas memberi bimbingan dan koordinasi orang tua' },

    // C. KELAKUAN (31 Item)
    { id: 301, kategori: 'Kelakuan', nama: 'Tidak tertib/bermain/ribut pada saat Upacara Bendera', poin: 5, tindakan: 'Guru piket memberi bimbingan dan dicatat guru BK' },
    { id: 302, kategori: 'Kelakuan', nama: 'Makan di dalam kelas pada saat PBM berlangsung', poin: 5, tindakan: 'Makanan/minuman dibawa keluar kelas, diberi bimbingan & dicatat guru BK' },
    { id: 303, kategori: 'Kelakuan', nama: 'Membuang sampah, meludah, dan sejenisnya sembarangan', poin: 5, tindakan: 'Bersihkan sampah dan buang pada tempatnya serta dicatat wali kelas' },
    { id: 304, kategori: 'Kelakuan', nama: 'Berkata tidak jujur / Berbohong / Memfitnah', poin: 10, tindakan: 'Guru yang menemukan memberi bimbingan dan dicatat guru BK' },
    { id: 305, kategori: 'Kelakuan', nama: 'Berada di kantin bukan pada jam istirahat', poin: 10, tindakan: 'Diberi bimbingan, disuruh masuk kelas dan dilaporkan ke guru BK' },
    { id: 306, kategori: 'Kelakuan', nama: 'Menyimpan sampah di kolong meja / laci', poin: 10, tindakan: 'Membersihkan sampah di kolong meja/laci lalu dicatat wali kelas' },
    { id: 307, kategori: 'Kelakuan', nama: 'Berjualan di lingkungan sekolah', poin: 10, tindakan: 'Dihentikan, diberi bimbingan dan dicatat guru BK' },
    { id: 308, kategori: 'Kelakuan', nama: 'Mengganggu ketenangan orang lain saat PBM', poin: 10, tindakan: 'Guru mengajar memberi bimbingan dan dilaporkan ke guru BK' },
    { id: 309, kategori: 'Kelakuan', nama: 'Bercanda berlebihan/jahil dan berteriak-teriak di lingkungan sekolah', poin: 15, tindakan: 'Diberi bimbingan dan dicatat guru BK' },
    { id: 310, kategori: 'Kelakuan', nama: 'Merusak tanaman hias dan pohon di lingkungan sekolah', poin: 15, tindakan: 'Mengganti tanaman yang dirusak lalu dicatat guru BK' },
    { id: 311, kategori: 'Kelakuan', nama: 'Masih berada di sekolah setelah pukul 14.30 tanpa guru pendamping', poin: 15, tindakan: 'Disuruh pulang, diberi bimbingan dan dicatat guru BK' },
    { id: 312, kategori: 'Kelakuan', nama: 'Mengaktifkan HP saat PBM dan ulangan/ujian tanpa izin guru', poin: 20, tindakan: 'HP disita dan diserahkan ke orang tua, dicatat guru BK' },
    { id: 313, kategori: 'Kelakuan', nama: 'Bermain kartu remi/gaple/sejenisnya di lingkungan sekolah', poin: 25, tindakan: 'Kartu disita, diberi bimbingan dan dicatat guru BK' },
    { id: 314, kategori: 'Kelakuan', nama: 'Merusak atau mencoret-coret sarana dan prasarana sekolah', poin: 25, tindakan: 'Dicatat guru BK, memperbaiki serta menghapus coretan' },
    { id: 315, kategori: 'Kelakuan', nama: 'Merusak atau menghilangkan harta benda sekolah/guru/karyawan/teman', poin: 25, tindakan: 'Dicatat guru BK, memperbaiki atau mengganti' },
    { id: 316, kategori: 'Kelakuan', nama: 'Melompat pagar', poin: 25, tindakan: 'Diberi bimbingan dan dicatat guru BK' },
    { id: 317, kategori: 'Kelakuan', nama: 'Mengeluarkan kata-kata kotor, menyebut nama orang tua & tidak sopan', poin: 25, tindakan: 'Diberi bimbingan, koordinasi wali kelas/BK dan dicatat guru BK' },
    { id: 318, kategori: 'Kelakuan', nama: 'Kedapatan merokok/membawa rokok radius 20 meter dari sekolah', poin: 25, tindakan: 'Diberi bimbingan, koordinasi wali kelas/BK dan dicatat guru BK' },
    { id: 319, kategori: 'Kelakuan', nama: 'Melakukan Bullying terhadap teman/guru/karyawan/warga sekolah', poin: 50, tindakan: 'Dicatat guru BK, orang tua diundang, dinasihati di hadapan OT & BK' },
    { id: 320, kategori: 'Kelakuan', nama: 'Melakukan pemalakan / meminta uang atau barang dengan paksa', poin: 50, tindakan: 'Dicatat guru BK, orang tua diundang, dinasihati di hadapan OT & BK' },
    { id: 321, kategori: 'Kelakuan', nama: 'Membawa/mengedarkan media yang mengandung pornografi', poin: 50, tindakan: 'Dicatat guru BK, orang tua diundang, dinasihati di hadapan OT & BK' },
    { id: 322, kategori: 'Kelakuan', nama: 'Merokok / membawa rokok di dalam lingkungan sekolah', poin: 50, tindakan: 'Dicatat guru BK, orang tua diundang, dinasihati di hadapan OT & BK' },
    { id: 323, kategori: 'Kelakuan', nama: 'Memalsukan tanda tangan Guru dan Kepala Sekolah', poin: 75, tindakan: 'Diberi bimbingan dan koordinasi wali kelas/BK (rentang 50-100 poin)' },
    { id: 324, kategori: 'Kelakuan', nama: 'Mencuri barang milik orang lain dalam lingkungan sekolah', poin: 75, tindakan: 'Investigasi BK, wali kelas, dewan guru & komite (rentang 50-100 poin)' },
    { id: 325, kategori: 'Kelakuan', nama: 'Pencemaran nama baik sekolah melalui media cetak/elektronik/medsos', poin: 85, tindakan: 'Investigasi BK, wali kelas, dewan guru & komite (rentang 75-100 poin)' },
    { id: 326, kategori: 'Kelakuan', nama: 'Terlibat perkelahian sesama pelajar internal sekolah', poin: 85, tindakan: 'Investigasi BK, wali kelas, dewan guru & komite (rentang 75-100 poin)' },
    { id: 327, kategori: 'Kelakuan', nama: 'Terlibat tawuran (perkelahian) dengan sekolah lain', poin: 95, tindakan: 'Investigasi BK, wali kelas, dewan guru & komite (rentang 90-100 poin)' },
    { id: 328, kategori: 'Kelakuan', nama: 'Melawan guru/karyawan dengan kata kasar / ancaman langsung atau medsos', poin: 100, tindakan: 'Siswa yang bersangkutan dikembalikan ke orang tua' },
    { id: 329, kategori: 'Kelakuan', nama: 'Membawa / menggunakan narkoba, miras, dan zat adiktif di sekolah', poin: 100, tindakan: 'Siswa yang bersangkutan dikembalikan ke orang tua' },
    { id: 330, kategori: 'Kelakuan', nama: 'Membawa / menggunakan senjata tajam atau senjata api di sekolah', poin: 100, tindakan: 'Siswa yang bersangkutan dikembalikan ke orang tua' },
    { id: 331, kategori: 'Kelakuan', nama: 'Melakukan tindakan amoral / asusila di sekolah', poin: 100, tindakan: 'Siswa yang bersangkutan dikembalikan ke orang tua' }
];

// =========================================================================
// STATE & STORAGE ADAPTER (Firebase Baru atau LocalStorage Fallback)
// =========================================================================
let currentSchoolCode = localStorage.getItem('bk_v2_active_school') || '';
let activeDbRef = null;
let currentSiswaFilter = 'active';
let currentKatalogFilter = 'all';

function getDefaultAppData(kode, namaSekolah, kota, guru) {
    return {
        pin: '1234',
        profile: {
            kode: kode || 'default',
            sekolah: namaSekolah || 'SMP NEGERI 1 BAUBAU',
            kota: kota || 'Baubau',
            guru: guru || 'Guru BK, S.Pd',
            nip: '-',
            kepsek: 'Kepala Sekolah',
            kepsekNip: '-',
            semester: 'Ganjil • 2026/2027'
        },
        kelases: ['VII-1', 'VIII-1', 'IX-1'],
        activeKelas: 'VII-1',
        siswa: [],
        katalog: JSON.parse(JSON.stringify(DEFAULT_KATALOG_TATIB)),
        pelanggaran: [],
        bimbinganIndividu: [],
        bimbinganKelompok: [],
        minatBakat: []
    };
}

let appData = getDefaultAppData('', '', '', '');

function getLocalStoreKey(kode) {
    return `bk_v2_local_${kode}`;
}

function saveData() {
    if (!currentSchoolCode) return;
    if (isFirebaseConfigured && db) {
        db.ref(getSchoolNode(currentSchoolCode)).set(appData);
    } else {
        localStorage.setItem(getLocalStoreKey(currentSchoolCode), JSON.stringify(appData));
        renderAll();
    }
}

// =========================================================================
// AUTH MULTI-SEKOLAH
// =========================================================================
function switchAuthMode(mode) {
    const isLogin = mode === 'login';
    document.getElementById('form-login-sekolah').classList.toggle('hidden', !isLogin);
    document.getElementById('form-register-sekolah').classList.toggle('hidden', isLogin);
    document.getElementById('auth-tab-login').className = isLogin
        ? 'py-2 rounded-lg bg-white text-indigo-900 shadow-sm transition'
        : 'py-2 rounded-lg text-slate-500 hover:text-indigo-900 transition';
    document.getElementById('auth-tab-register').className = !isLogin
        ? 'py-2 rounded-lg bg-white text-emerald-800 shadow-sm transition'
        : 'py-2 rounded-lg text-slate-500 hover:text-indigo-900 transition';
    document.getElementById('auth-error-login').classList.add('hidden');
    document.getElementById('auth-error-reg').classList.add('hidden');
}

function showAuthError(id, msg) {
    const el = document.getElementById(id);
    el.textContent = msg;
    el.classList.remove('hidden');
}

function loginSekolah(e) {
    e.preventDefault();
    const cleanKode = document.getElementById('login-kode').value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
    const pin = document.getElementById('login-pin').value.trim();

    if (!isFirebaseConfigured || !db || !auth) {
        const raw = localStorage.getItem(getLocalStoreKey(cleanKode));
        if (!raw) return showAuthError('auth-error-login', 'Kode sekolah belum terdaftar di browser ini.');
        const data = JSON.parse(raw);
        if (String(data.pin) !== String(pin)) return showAuthError('auth-error-login', 'PIN salah!');
        localStorage.setItem('bk_v2_active_school', cleanKode);
        currentSchoolCode = cleanKode;
        return connectToSchoolDatabase(cleanKode);
    }

    const email = getSchoolEmail(cleanKode);
    auth.signInWithEmailAndPassword(email, pin)
        .then(() => {
            localStorage.setItem('bk_v2_active_school', cleanKode);
            currentSchoolCode = cleanKode;
            connectToSchoolDatabase(cleanKode);
        })
        .catch((err) => {
            if (err.code === 'auth/user-not-found') {
                showAuthError('auth-error-login', 'Kode sekolah belum terdaftar. Silakan pilih tab Daftarkan Sekolah.');
            } else if (err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
                showAuthError('auth-error-login', 'PIN Keamanan salah!');
            } else {
                showAuthError('auth-error-login', 'Gagal masuk: ' + err.message);
            }
        });
}

function registerSekolah(e) {
    e.preventDefault();
    const cleanKode = document.getElementById('reg-kode').value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
    const nama = document.getElementById('reg-nama').value.trim();
    const kota = document.getElementById('reg-kota').value.trim();
    const guru = document.getElementById('reg-guru').value.trim();
    const pin = document.getElementById('reg-pin').value.trim();

    if (cleanKode.length < 3) return showAuthError('auth-error-reg', 'Kode sekolah minimal 3 karakter.');
    if (pin.length < 6) return showAuthError('auth-error-reg', 'PIN minimal 6 karakter untuk keamanan Firebase Auth.');

    const newData = getDefaultAppData(cleanKode, nama, kota, guru);
    newData.pin = pin;

    if (!isFirebaseConfigured || !db || !auth) {
        if (localStorage.getItem(getLocalStoreKey(cleanKode))) {
            return showAuthError('auth-error-reg', 'Kode sekolah sudah ada di browser ini.');
        }
        localStorage.setItem(getLocalStoreKey(cleanKode), JSON.stringify(newData));
        localStorage.setItem('bk_v2_active_school', cleanKode);
        currentSchoolCode = cleanKode;
        return connectToSchoolDatabase(cleanKode);
    }

    const email = getSchoolEmail(cleanKode);
    auth.createUserWithEmailAndPassword(email, pin)
        .then(() => {
            return db.ref(getSchoolNode(cleanKode)).set(newData);
        })
        .then(() => {
            localStorage.setItem('bk_v2_active_school', cleanKode);
            currentSchoolCode = cleanKode;
            connectToSchoolDatabase(cleanKode);
            alert('Sekolah berhasil didaftarkan & terhubung ke Firebase Cloud!');
        })
        .catch((err) => {
            if (err.code === 'auth/email-already-in-use') {
                showAuthError('auth-error-reg', 'Kode sekolah sudah terdaftar. Silakan langsung masuk.');
            } else {
                showAuthError('auth-error-reg', 'Gagal mendaftar: ' + err.message);
            }
        });
}

function logoutSekolah() {
    if (confirm('Keluar dari ruang sekolah saat ini?')) {
        if (activeDbRef) activeDbRef.off();
        if (auth) auth.signOut();
        localStorage.removeItem('bk_v2_active_school');
        currentSchoolCode = '';
        document.getElementById('main-app').classList.add('hidden');
        document.getElementById('auth-screen').classList.remove('hidden');
    }
}

function normalizeAppData(val, kode) {
    const def = getDefaultAppData(kode);
    return {
        pin: val.pin || def.pin,
        profile: { ...def.profile, ...(val.profile || {}) },
        kelases: Array.isArray(val.kelases) && val.kelases.length ? val.kelases : def.kelases,
        activeKelas: val.activeKelas || (val.kelases && val.kelases[0]) || 'VII-1',
        siswa: Array.isArray(val.siswa) ? val.siswa : [],
        katalog: Array.isArray(val.katalog) ? val.katalog : def.katalog,
        pelanggaran: Array.isArray(val.pelanggaran) ? val.pelanggaran : [],
        bimbinganIndividu: Array.isArray(val.bimbinganIndividu) ? val.bimbinganIndividu : [],
        bimbinganKelompok: Array.isArray(val.bimbinganKelompok) ? val.bimbinganKelompok : [],
        minatBakat: Array.isArray(val.minatBakat) ? val.minatBakat : []
    };
}

function connectToSchoolDatabase(kode) {
    if (activeDbRef) activeDbRef.off();
    document.getElementById('auth-screen').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');

    const statusBadge = document.getElementById('firebase-status');
    if (!isFirebaseConfigured || !db) {
        const raw = localStorage.getItem(getLocalStoreKey(kode));
        appData = raw ? normalizeAppData(JSON.parse(raw), kode) : getDefaultAppData(kode);
        statusBadge.innerText = 'Mode Lokal (Offline)';
        statusBadge.className = 'text-xs px-2.5 py-1 rounded-full font-bold bg-amber-500 text-slate-900';
        return renderAll();
    }

    activeDbRef = db.ref(getSchoolNode(kode));
    activeDbRef.on('value', (snap) => {
        if (snap.exists()) {
            appData = normalizeAppData(snap.val(), kode);
        }
        statusBadge.innerText = 'Online Cloud (Baru)';
        statusBadge.className = 'text-xs px-2.5 py-1 rounded-full font-bold bg-emerald-500 text-white';
        renderAll();
    });
}

window.addEventListener('DOMContentLoaded', () => {
    if (!isFirebaseConfigured) {
        document.getElementById('firebase-warning-banner').classList.remove('hidden');
        if (currentSchoolCode) connectToSchoolDatabase(currentSchoolCode);
        return;
    }
    auth.onAuthStateChanged((user) => {
        if (user && currentSchoolCode) {
            connectToSchoolDatabase(currentSchoolCode);
        } else {
            document.getElementById('main-app').classList.add('hidden');
            document.getElementById('auth-screen').classList.remove('hidden');
        }
    });
});

// =========================================================================
// NAVIGASI & UTILITAS
// =========================================================================
function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active-tab'));
    document.getElementById(`tab-${tabName}`).classList.remove('hidden');
    document.getElementById(`nav-${tabName}`).classList.add('active-tab');
}

function switchBimbinganSubtab(sub) {
    const isInd = sub === 'individu';
    document.getElementById('subtab-individu').classList.toggle('hidden', !isInd);
    document.getElementById('subtab-kelompok').classList.toggle('hidden', isInd);
    document.getElementById('sub-btn-individu').className = isInd ? 'px-4 py-1.5 rounded-lg bg-indigo-900 text-white text-xs font-bold' : 'px-4 py-1.5 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold';
    document.getElementById('sub-btn-kelompok').className = !isInd ? 'px-4 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-bold' : 'px-4 py-1.5 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold';
}

function changeActiveKelas(k) {
    appData.activeKelas = k;
    saveData();
}

function getSiswaPoinTotal(siswaId) {
    return appData.pelanggaran
        .filter(p => String(p.siswaId) === String(siswaId))
        .reduce((sum, p) => sum + parseInt(p.poin || 0), 0);
}

// Tahapan Sanksi sesuai Pasal 8 Tatib SMPN 1 Baubau
function getStatusSanksi(poin) {
    if (poin === 0) return { label: 'Baik (Bersih)', color: 'bg-emerald-100 text-emerald-800', sp: '-' };
    if (poin <= 25) return { label: 'Teguran Lisan', color: 'bg-blue-100 text-blue-800', sp: 'Teguran' };
    if (poin <= 50) return { label: 'Panggilan OT 1 (SP 1)', color: 'bg-amber-100 text-amber-800', sp: 'SP 1' };
    if (poin <= 65) return { label: 'Panggilan OT 2 (SP 2)', color: 'bg-orange-100 text-orange-800', sp: 'SP 2' };
    if (poin <= 75) return { label: 'Panggilan OT 3 (SP 3)', color: 'bg-orange-200 text-orange-900', sp: 'SP 3' };
    if (poin <= 85) return { label: 'Panggilan OT 4 (SP 4)', color: 'bg-rose-100 text-rose-800', sp: 'SP 4' };
    if (poin <= 90) return { label: 'Panggilan OT 5 / Skorsing 6 Hari (SP 5)', color: 'bg-rose-200 text-rose-900', sp: 'SP 5' };
    if (poin <= 95) return { label: 'Konferensi Kasus (SP 6)', color: 'bg-purple-100 text-purple-900', sp: 'SP 6' };
    return { label: 'Dikembalikan ke Orang Tua', color: 'bg-red-700 text-white font-bold', sp: 'SP Akhir' };
}

// =========================================================================
// RENDER ALL
// =========================================================================
function renderAll() {
    document.getElementById('header-sekolah').textContent = appData.profile.sekolah;
    document.getElementById('header-kode-badge').textContent = `Kode: ${currentSchoolCode}`;
    document.getElementById('header-guru').textContent = `Guru BK: ${appData.profile.guru} | NIP: ${appData.profile.nip}`;
    document.getElementById('header-kepsek').textContent = `Kepala Sekolah: ${appData.profile.kepsek} | NIP: ${appData.profile.kepsekNip}`;
    document.querySelectorAll('.dash-curr-kelas').forEach(el => el.textContent = appData.activeKelas);

    const gSelect = document.getElementById('global-kelas-select');
    const sSelect = document.getElementById('siswa-kelas-select');
    gSelect.innerHTML = '';
    sSelect.innerHTML = '';
    appData.kelases.forEach(k => {
        gSelect.innerHTML += `<option value="${k}" ${k === appData.activeKelas ? 'selected' : ''}>Kelas ${k}</option>`;
        sSelect.innerHTML += `<option value="${k}" ${k === appData.activeKelas ? 'selected' : ''}>${k}</option>`;
    });

    const pSiswa = document.getElementById('pel-siswa-select');
    const biSiswa = document.getElementById('bi-siswa');
    pSiswa.innerHTML = '<option value="">-- Pilih Siswa Kelas Aktif --</option>';
    biSiswa.innerHTML = '<option value="">-- Pilih Siswa --</option>';
    appData.siswa.filter(s => s.kelas === appData.activeKelas).forEach(s => {
        pSiswa.innerHTML += `<option value="${s.id}">${s.nama} (${s.nisn || '-'})</option>`;
    });
    appData.siswa.forEach(s => {
        biSiswa.innerHTML += `<option value="${s.nama} (${s.kelas})">${s.nama} - ${s.kelas}</option>`;
    });

    const pKat = document.getElementById('pel-katalog-select');
    pKat.innerHTML = '<option value="">-- Pilih Jenis Pelanggaran --</option>';
    appData.katalog.forEach(k => {
        pKat.innerHTML += `<option value="${k.id}">[${k.kategori}] ${k.nama} (+${k.poin})</option>`;
    });

    const listK = document.getElementById('list-kelases');
    listK.innerHTML = '';
    appData.kelases.forEach((k, idx) => {
        listK.innerHTML += `<span class="bg-indigo-100 text-indigo-800 border border-indigo-300 font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-2">Kelas ${k} <button onclick="deleteKelas(${idx})" class="text-rose-600 font-bold">✕</button></span>`;
    });

    document.getElementById('prof-sekolah').value = appData.profile.sekolah || '';
    document.getElementById('prof-kota').value = appData.profile.kota || '';
    document.getElementById('prof-guru').value = appData.profile.guru || '';
    document.getElementById('prof-nip').value = appData.profile.nip || '';
    document.getElementById('prof-kepsek').value = appData.profile.kepsek || '';
    document.getElementById('prof-kepsek-nip').value = appData.profile.kepsekNip || '';
    document.getElementById('prof-semester').value = appData.profile.semester || '';

    document.getElementById('dash-total-siswa').textContent = appData.siswa.length;
    document.getElementById('dash-total-kasus').textContent = appData.pelanggaran.length;
    document.getElementById('dash-total-bimbingan').textContent = appData.bimbinganIndividu.length + appData.bimbinganKelompok.length;
    document.getElementById('dash-total-minat').textContent = appData.minatBakat.length;

    const today = new Date().toISOString().split('T')[0];
    ['pel-tanggal', 'bi-tanggal', 'bk-tanggal'].forEach(id => {
        const el = document.getElementById(id);
        if (el && !el.value) el.value = today;
    });

    renderDashTopPoin();
    renderSiswaTable();
    renderKatalogTable();
    renderPelanggaranTable();
    renderPoinTable();
    renderBimbinganIndividuTable();
    renderBimbinganKelompokTable();
    renderMinatBakatTable();
}

function renderDashTopPoin() {
    const tBody = document.getElementById('table-dash-top-poin');
    const list = appData.siswa
        .filter(s => s.kelas === appData.activeKelas)
        .map(s => ({ ...s, totalPoin: getSiswaPoinTotal(s.id) }))
        .sort((a, b) => b.totalPoin - a.totalPoin)
        .slice(0, 5);
    tBody.innerHTML = list.length ? '' : `<tr><td colspan="5" class="p-4 text-center text-slate-400">Belum ada data siswa di kelas ini.</td></tr>`;
    list.forEach((s, i) => {
        const st = getStatusSanksi(s.totalPoin);
        tBody.innerHTML += `<tr class="hover:bg-slate-50"><td class="p-3 font-bold text-center w-12">${i + 1}</td><td class="p-3 font-semibold">${s.nama}</td><td class="p-3">${s.kelas}</td><td class="p-3 text-center font-bold text-rose-600">${s.totalPoin}</td><td class="p-3 text-center"><span class="px-2 py-1 rounded text-xs font-bold ${st.color}">${st.label}</span></td></tr>`;
    });
}

// --- SISWA ---
function filterSiswaTable(t) {
    currentSiswaFilter = t;
    document.getElementById('btn-filter-active').className = t === 'active' ? 'px-3 py-1 rounded bg-indigo-900 text-white font-bold text-xs' : 'px-3 py-1 rounded bg-slate-200 text-slate-700 font-bold text-xs';
    document.getElementById('btn-filter-all').className = t === 'all' ? 'px-3 py-1 rounded bg-indigo-900 text-white font-bold text-xs' : 'px-3 py-1 rounded bg-slate-200 text-slate-700 font-bold text-xs';
    renderSiswaTable();
}

function renderSiswaTable() {
    const tBody = document.getElementById('table-siswa-body');
    let list = currentSiswaFilter === 'active' ? appData.siswa.filter(s => s.kelas === appData.activeKelas) : appData.siswa;
    const q = (document.getElementById('siswa-search-input').value || '').toLowerCase().trim();
    if (q) list = list.filter(s => (s.nama || '').toLowerCase().includes(q) || (s.nisn || '').toLowerCase().includes(q) || (s.kelas || '').toLowerCase().includes(q));
    tBody.innerHTML = list.length ? '' : `<tr><td colspan="7" class="p-4 text-center text-slate-400">Tidak ada data siswa.</td></tr>`;
    list.forEach((s, i) => {
        tBody.innerHTML += `<tr class="hover:bg-slate-50"><td class="p-3 border-b">${i + 1}</td><td class="p-3 border-b font-bold text-xs">${s.kelas}</td><td class="p-3 border-b font-mono text-xs">${s.nisn || '-'}</td><td class="p-3 border-b font-semibold">${s.nama}</td><td class="p-3 border-b">${s.jk}</td><td class="p-3 border-b text-center font-bold text-rose-600">${getSiswaPoinTotal(s.id)}</td><td class="p-3 border-b text-center no-print"><button onclick="deleteSiswa('${s.id}')" class="text-rose-600 hover:underline font-bold text-xs">Hapus</button></td></tr>`;
    });
}

// --- MASTER KATALOG TATIB (CRUD) ---
function setKatalogFilter(cat) {
    currentKatalogFilter = cat;
    document.querySelectorAll('.kat-filter-btn').forEach(btn => {
        btn.className = btn.dataset.cat === cat
            ? 'kat-filter-btn px-3 py-1 rounded bg-indigo-900 text-white text-xs font-bold'
            : 'kat-filter-btn px-3 py-1 rounded bg-slate-200 text-slate-700 text-xs font-bold';
    });
    renderKatalogTable();
}

function renderKatalogTable() {
    const tBody = document.getElementById('table-katalog-body');
    const list = currentKatalogFilter === 'all' ? appData.katalog : appData.katalog.filter(k => k.kategori === currentKatalogFilter);
    tBody.innerHTML = list.length ? '' : `<tr><td colspan="6" class="p-4 text-center text-slate-400">Belum ada data master pelanggaran.</td></tr>`;
    list.forEach((k, i) => {
        const badge = k.kategori === 'Kerapihan' ? 'bg-blue-100 text-blue-800' : (k.kategori === 'Kerajinan' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800');
        tBody.innerHTML += `
            <tr class="hover:bg-slate-50">
                <td class="p-3 border-b text-center font-bold">${i + 1}</td>
                <td class="p-3 border-b"><span class="px-2 py-0.5 rounded text-xs font-bold ${badge}">${k.kategori}</span></td>
                <td class="p-3 border-b font-medium text-slate-800">${k.nama}</td>
                <td class="p-3 border-b text-center font-bold text-rose-600">+${k.poin}</td>
                <td class="p-3 border-b text-xs text-slate-600">${k.tindakan || '-'}</td>
                <td class="p-3 border-b text-center no-print space-x-2">
                    <button onclick="editKatalog('${k.id}')" class="text-indigo-600 hover:underline font-bold text-xs">Edit</button>
                    <button onclick="deleteKatalog('${k.id}')" class="text-rose-600 hover:underline font-bold text-xs">Hapus</button>
                </td>
            </tr>`;
    });
}

function saveKatalog(e) {
    e.preventDefault();
    const editId = document.getElementById('kat-edit-id').value;
    const item = {
        id: editId ? Number(editId) : Date.now(),
        nama: document.getElementById('kat-nama').value.trim(),
        kategori: document.getElementById('kat-kategori').value,
        poin: parseInt(document.getElementById('kat-poin').value, 10),
        tindakan: document.getElementById('kat-tindakan').value.trim()
    };
    if (editId) {
        const idx = appData.katalog.findIndex(k => String(k.id) === String(editId));
        if (idx >= 0) appData.katalog[idx] = item;
    } else {
        appData.katalog.push(item);
    }
    cancelEditKatalog();
    saveData();
}

function editKatalog(id) {
    const k = appData.katalog.find(x => String(x.id) === String(id));
    if (!k) return;
    document.getElementById('kat-edit-id').value = k.id;
    document.getElementById('kat-nama').value = k.nama;
    document.getElementById('kat-kategori').value = k.kategori;
    document.getElementById('kat-poin').value = k.poin;
    document.getElementById('kat-tindakan').value = k.tindakan || '';
    document.getElementById('btn-kat-submit').textContent = '💾 Update Pelanggaran';
    document.getElementById('btn-kat-cancel').classList.remove('hidden');
}

function cancelEditKatalog() {
    document.getElementById('kat-edit-id').value = '';
    document.getElementById('kat-nama').value = '';
    document.getElementById('kat-poin').value = '';
    document.getElementById('kat-tindakan').value = '';
    document.getElementById('btn-kat-submit').textContent = '+ Tambah Jenis Pelanggaran';
    document.getElementById('btn-kat-cancel').classList.add('hidden');
}

function deleteKatalog(id) {
    if (confirm('Hapus jenis pelanggaran ini?')) {
        appData.katalog = appData.katalog.filter(k => String(k.id) !== String(id));
        saveData();
    }
}

function resetDefaultTatib() {
    if (confirm('Muat ulang seluruh 55 item Master Tata Tertib standar? Data custom saat ini akan diganti.')) {
        appData.katalog = JSON.parse(JSON.stringify(DEFAULT_KATALOG_TATIB));
        saveData();
    }
}

// --- PELANGGARAN & POIN ---
function renderPelanggaranTable() {
    const tBody = document.getElementById('table-pelanggaran-body');
    const list = appData.pelanggaran.filter(p => p.kelas === appData.activeKelas);
    tBody.innerHTML = list.length ? '' : `<tr><td colspan="7" class="p-4 text-center text-slate-400">Belum ada pelanggaran di kelas ini.</td></tr>`;
    list.forEach(p => {
        tBody.innerHTML += `<tr class="hover:bg-slate-50"><td class="p-3 border-b text-xs">${p.tanggal}</td><td class="p-3 border-b font-bold text-xs">${p.kelas}</td><td class="p-3 border-b font-semibold">${p.siswaNama}</td><td class="p-3 border-b text-rose-900">${p.pelanggaranNama}</td><td class="p-3 border-b text-center font-bold text-rose-600">+${p.poin}</td><td class="p-3 border-b text-xs">${p.keterangan || '-'}</td><td class="p-3 border-b text-center no-print"><button onclick="deletePelanggaran('${p.id}')" class="text-rose-600 hover:underline font-bold text-xs">Hapus</button></td></tr>`;
    });
}

function renderPoinTable() {
    const tBody = document.getElementById('table-poin-body');
    const list = appData.siswa.filter(s => s.kelas === appData.activeKelas);
    tBody.innerHTML = list.length ? '' : `<tr><td colspan="6" class="p-4 text-center text-slate-400">Tidak ada siswa di kelas ini.</td></tr>`;
    list.forEach((s, i) => {
        const total = getSiswaPoinTotal(s.id);
        const st = getStatusSanksi(total);
        tBody.innerHTML += `<tr class="hover:bg-slate-50"><td class="p-3 border-b">${i + 1}</td><td class="p-3 border-b font-semibold">${s.nama}</td><td class="p-3 border-b font-mono text-xs">${s.nisn || '-'}</td><td class="p-3 border-b text-center font-bold text-rose-700">${total}</td><td class="p-3 border-b text-center"><span class="px-2.5 py-1 rounded-full text-xs font-bold ${st.color}">${st.label}</span></td><td class="p-3 border-b text-center no-print">${total >= 26 ? `<button onclick="cetakSuratPanggilan('${s.nama}', '${s.kelas}', ${total}, '${st.sp}')" class="bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 py-1 rounded text-xs font-bold">📄 Cetak ${st.sp}</button>` : '<span class="text-slate-400 text-xs">-</span>'}</td></tr>`;
    });
}

// --- BIMBINGAN PERORANGAN (CRUD) ---
function renderBimbinganIndividuTable() {
    const tBody = document.getElementById('table-bi-body');
    tBody.innerHTML = appData.bimbinganIndividu.length ? '' : `<tr><td colspan="6" class="p-4 text-center text-slate-400">Belum ada data bimbingan perorangan.</td></tr>`;
    appData.bimbinganIndividu.forEach(item => {
        tBody.innerHTML += `<tr class="hover:bg-slate-50"><td class="p-3 border-b text-xs">${item.tanggal}</td><td class="p-3 border-b font-semibold text-xs">${item.siswa}</td><td class="p-3 border-b"><span class="px-2 py-0.5 bg-indigo-100 text-indigo-800 rounded text-xs font-bold">${item.jenis}</span></td><td class="p-3 border-b text-xs">${item.masalah}</td><td class="p-3 border-b text-xs">${item.perlakuan}</td><td class="p-3 border-b text-center no-print space-x-2"><button onclick="editBI('${item.id}')" class="text-indigo-600 font-bold text-xs">Edit</button><button onclick="deleteBI('${item.id}')" class="text-rose-600 font-bold text-xs">Hapus</button></td></tr>`;
    });
}

function saveBimbinganIndividu(e) {
    e.preventDefault();
    const editId = document.getElementById('bi-edit-id').value;
    const obj = {
        id: editId ? Number(editId) : Date.now(),
        tanggal: document.getElementById('bi-tanggal').value,
        siswa: document.getElementById('bi-siswa').value,
        jenis: document.getElementById('bi-jenis').value,
        masalah: document.getElementById('bi-masalah').value.trim(),
        perlakuan: document.getElementById('bi-perlakuan').value.trim()
    };
    if (editId) {
        const idx = appData.bimbinganIndividu.findIndex(x => String(x.id) === String(editId));
        if (idx >= 0) appData.bimbinganIndividu[idx] = obj;
    } else {
        appData.bimbinganIndividu.unshift(obj);
    }
    cancelEditBI();
    saveData();
}

function editBI(id) {
    const x = appData.bimbinganIndividu.find(i => String(i.id) === String(id));
    if (!x) return;
    document.getElementById('bi-edit-id').value = x.id;
    document.getElementById('bi-tanggal').value = x.tanggal;
    document.getElementById('bi-siswa').value = x.siswa;
    document.getElementById('bi-jenis').value = x.jenis;
    document.getElementById('bi-masalah').value = x.masalah;
    document.getElementById('bi-perlakuan').value = x.perlakuan;
    document.getElementById('btn-bi-submit').textContent = '💾 Update Bimbingan';
    document.getElementById('btn-bi-cancel').classList.remove('hidden');
}

function cancelEditBI() {
    document.getElementById('bi-edit-id').value = '';
    document.getElementById('bi-masalah').value = '';
    document.getElementById('bi-perlakuan').value = '';
    document.getElementById('btn-bi-submit').textContent = '+ Simpan Bimbingan Perorangan';
    document.getElementById('btn-bi-cancel').classList.add('hidden');
}

function deleteBI(id) {
    if (confirm('Hapus data bimbingan perorangan ini?')) {
        appData.bimbinganIndividu = appData.bimbinganIndividu.filter(x => String(x.id) !== String(id));
        saveData();
    }
}

// --- BIMBINGAN KELOMPOK (CRUD) ---
function renderBimbinganKelompokTable() {
    const tBody = document.getElementById('table-bk-body');
    tBody.innerHTML = appData.bimbinganKelompok.length ? '' : `<tr><td colspan="6" class="p-4 text-center text-slate-400">Belum ada data bimbingan kelompok.</td></tr>`;
    appData.bimbinganKelompok.forEach(item => {
        tBody.innerHTML += `<tr class="hover:bg-slate-50"><td class="p-3 border-b text-xs">${item.tanggal}</td><td class="p-3 border-b font-bold text-xs">${item.kelompok}</td><td class="p-3 border-b font-semibold text-xs">${item.topik}</td><td class="p-3 border-b text-xs">${item.peserta}</td><td class="p-3 border-b text-xs">${item.hasil}</td><td class="p-3 border-b text-center no-print space-x-2"><button onclick="editBK('${item.id}')" class="text-indigo-600 font-bold text-xs">Edit</button><button onclick="deleteBK('${item.id}')" class="text-rose-600 font-bold text-xs">Hapus</button></td></tr>`;
    });
}

function saveBimbinganKelompok(e) {
    e.preventDefault();
    const editId = document.getElementById('bk-edit-id').value;
    const obj = {
        id: editId ? Number(editId) : Date.now(),
        tanggal: document.getElementById('bk-tanggal').value,
        kelompok: document.getElementById('bk-kelompok').value.trim(),
        topik: document.getElementById('bk-topik').value.trim(),
        peserta: document.getElementById('bk-peserta').value.trim(),
        hasil: document.getElementById('bk-hasil').value.trim()
    };
    if (editId) {
        const idx = appData.bimbinganKelompok.findIndex(x => String(x.id) === String(editId));
        if (idx >= 0) appData.bimbinganKelompok[idx] = obj;
    } else {
        appData.bimbinganKelompok.unshift(obj);
    }
    cancelEditBK();
    saveData();
}

function editBK(id) {
    const x = appData.bimbinganKelompok.find(i => String(i.id) === String(id));
    if (!x) return;
    document.getElementById('bk-edit-id').value = x.id;
    document.getElementById('bk-tanggal').value = x.tanggal;
    document.getElementById('bk-kelompok').value = x.kelompok;
    document.getElementById('bk-topik').value = x.topik;
    document.getElementById('bk-peserta').value = x.peserta;
    document.getElementById('bk-hasil').value = x.hasil;
    document.getElementById('btn-bk-submit').textContent = '💾 Update Kelompok';
    document.getElementById('btn-bk-cancel').classList.remove('hidden');
}

function cancelEditBK() {
    document.getElementById('bk-edit-id').value = '';
    document.getElementById('bk-kelompok').value = '';
    document.getElementById('bk-topik').value = '';
    document.getElementById('bk-peserta').value = '';
    document.getElementById('bk-hasil').value = '';
    document.getElementById('btn-bk-submit').textContent = '+ Simpan Bimbingan Kelompok';
    document.getElementById('btn-bk-cancel').classList.add('hidden');
}

function deleteBK(id) {
    if (confirm('Hapus data bimbingan kelompok ini?')) {
        appData.bimbinganKelompok = appData.bimbinganKelompok.filter(x => String(x.id) !== String(id));
        saveData();
    }
}

// --- MINAT & BAKAT (CRUD + DOWNLOAD TEMPLATE + UPLOAD SINKRON OTOMATIS) ---
function renderMinatBakatTable() {
    const tBody = document.getElementById('table-mb-body');
    tBody.innerHTML = appData.minatBakat.length ? '' : `<tr><td colspan="8" class="p-4 text-center text-slate-400">Belum ada data minat & bakat siswa. Silakan isi manual atau upload file Excel.</td></tr>`;
    appData.minatBakat.forEach((m, i) => {
        tBody.innerHTML += `<tr class="hover:bg-slate-50"><td class="p-3 border-b">${i + 1}</td><td class="p-3 border-b font-bold text-xs">${m.kelas}</td><td class="p-3 border-b font-semibold text-xs">${m.nama}</td><td class="p-3 border-b text-xs">${m.minat}</td><td class="p-3 border-b text-xs">${m.bakat}</td><td class="p-3 border-b text-xs">${m.ekskul || '-'}</td><td class="p-3 border-b text-xs">${m.citacita || '-'}</td><td class="p-3 border-b text-center no-print space-x-2"><button onclick="editMB('${m.id}')" class="text-indigo-600 font-bold text-xs">Edit</button><button onclick="deleteMB('${m.id}')" class="text-rose-600 font-bold text-xs">Hapus</button></td></tr>`;
    });
}

function saveMinatBakat(e) {
    e.preventDefault();
    const editId = document.getElementById('mb-edit-id').value;
    const obj = {
        id: editId ? Number(editId) : Date.now(),
        nama: document.getElementById('mb-nama').value.trim(),
        kelas: document.getElementById('mb-kelas').value.trim().toUpperCase(),
        nisn: document.getElementById('mb-nisn').value.trim(),
        minat: document.getElementById('mb-minat').value.trim(),
        bakat: document.getElementById('mb-bakat').value.trim(),
        ekskul: document.getElementById('mb-ekskul').value.trim(),
        citacita: document.getElementById('mb-citacita').value.trim(),
        catatan: document.getElementById('mb-catatan').value.trim()
    };
    if (editId) {
        const idx = appData.minatBakat.findIndex(x => String(x.id) === String(editId));
        if (idx >= 0) appData.minatBakat[idx] = obj;
    } else {
        appData.minatBakat.push(obj);
    }
    cancelEditMB();
    saveData();
}

function editMB(id) {
    const x = appData.minatBakat.find(i => String(i.id) === String(id));
    if (!x) return;
    document.getElementById('mb-edit-id').value = x.id;
    document.getElementById('mb-nama').value = x.nama;
    document.getElementById('mb-kelas').value = x.kelas;
    document.getElementById('mb-nisn').value = x.nisn || '';
    document.getElementById('mb-minat').value = x.minat;
    document.getElementById('mb-bakat').value = x.bakat;
    document.getElementById('mb-ekskul').value = x.ekskul || '';
    document.getElementById('mb-citacita').value = x.citacita || '';
    document.getElementById('mb-catatan').value = x.catatan || '';
    document.getElementById('btn-mb-submit').textContent = '💾 Update Data';
    document.getElementById('btn-mb-cancel').classList.remove('hidden');
}

function cancelEditMB() {
    document.getElementById('mb-edit-id').value = '';
    ['mb-nama', 'mb-kelas', 'mb-nisn', 'mb-minat', 'mb-bakat', 'mb-ekskul', 'mb-citacita', 'mb-catatan'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('btn-mb-submit').textContent = '+ Simpan Manual';
    document.getElementById('btn-mb-cancel').classList.add('hidden');
}

function deleteMB(id) {
    if (confirm('Hapus data minat & bakat siswa ini?')) {
        appData.minatBakat = appData.minatBakat.filter(x => String(x.id) !== String(id));
        saveData();
    }
}

function downloadTemplateMinatBakat() {
    const rows = [
        { "NISN": "0091234567", "Kelas": "VII-1", "Nama Siswa": "Contoh: Budi Santoso", "Minat": "Olahraga & Desain", "Bakat": "Futsal & Menggambar", "Ekskul Pilihan": "Pramuka, Futsal", "Cita-Cita": "Arsitek", "Catatan": "" }
    ];
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Form Minat Bakat");
    XLSX.writeFile(wb, "Template_Minat_Bakat_Siswa.xlsx");
}

function uploadMinatBakatExcel(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(evt) {
        try {
            const wb = XLSX.read(new Uint8Array(evt.target.result), { type: 'array' });
            const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
            let count = 0;
            rows.forEach(row => {
                const keys = Object.keys(row);
                const findVal = (term) => {
                    const k = keys.find(key => key.toLowerCase().includes(term));
                    return k ? String(row[k]).trim() : '';
                };
                const nama = findVal('nama');
                if (!nama || nama.toLowerCase().includes('contoh:')) return;
                const kelas = (findVal('kelas') || appData.activeKelas).toUpperCase();
                const nisn = findVal('nisn');
                const existingIdx = appData.minatBakat.findIndex(m => (nisn && m.nisn === nisn) || (m.nama.toLowerCase() === nama.toLowerCase() && m.kelas === kelas));
                const obj = {
                    id: existingIdx >= 0 ? appData.minatBakat[existingIdx].id : Date.now() + Math.random(),
                    nama, kelas, nisn,
                    minat: findVal('minat'),
                    bakat: findVal('bakat'),
                    ekskul: findVal('ekskul'),
                    citacita: findVal('cita'),
                    catatan: findVal('catatan')
                };
                if (existingIdx >= 0) appData.minatBakat[existingIdx] = obj;
                else appData.minatBakat.push(obj);
                count++;
            });
            saveData();
            alert(`Berhasil menyinkronkan ${count} data Minat & Bakat siswa!`);
            e.target.value = '';
        } catch (err) {
            alert('Gagal membaca file. Pastikan menggunakan format Excel/CSV yang benar.');
        }
    };
    reader.readAsArrayBuffer(file);
}

// --- HANDLER LAINNYA ---
function saveProfile(e) {
    e.preventDefault();
    appData.profile.sekolah = document.getElementById('prof-sekolah').value;
    appData.profile.kota = document.getElementById('prof-kota').value;
    appData.profile.guru = document.getElementById('prof-guru').value;
    appData.profile.nip = document.getElementById('prof-nip').value;
    appData.profile.kepsek = document.getElementById('prof-kepsek').value;
    appData.profile.kepsekNip = document.getElementById('prof-kepsek-nip').value;
    appData.profile.semester = document.getElementById('prof-semester').value;
    saveData();
    alert('Profil sekolah disimpan!');
}

function changeSchoolPin(e) {
    e.preventDefault();
    appData.pin = document.getElementById('new-school-pin').value.trim();
    document.getElementById('new-school-pin').value = '';
    saveData();
    alert('PIN keamanan berhasil diperbarui!');
}

function addKelas(e) {
    e.preventDefault();
    const k = document.getElementById('kelas-baru-nama').value.trim().toUpperCase();
    if (k && !appData.kelases.includes(k)) {
        appData.kelases.push(k);
        document.getElementById('kelas-baru-nama').value = '';
        saveData();
    }
}

function deleteKelas(idx) {
    if (confirm(`Hapus kelas ${appData.kelases[idx]}?`)) {
        appData.kelases.splice(idx, 1);
        if (!appData.kelases.includes(appData.activeKelas)) appData.activeKelas = appData.kelases[0] || '';
        saveData();
    }
}

function addSiswa(e) {
    e.preventDefault();
    appData.siswa.push({
        id: Date.now(),
        nama: document.getElementById('siswa-nama').value.trim(),
        nisn: document.getElementById('siswa-nisn').value.trim(),
        jk: document.getElementById('siswa-jk').value,
        kelas: document.getElementById('siswa-kelas-select').value
    });
    document.getElementById('siswa-nama').value = '';
    document.getElementById('siswa-nisn').value = '';
    saveData();
}

function deleteSiswa(id) {
    if (confirm('Hapus siswa beserta riwayat pelanggarannya?')) {
        appData.siswa = appData.siswa.filter(s => String(s.id) !== String(id));
        appData.pelanggaran = appData.pelanggaran.filter(p => String(p.siswaId) !== String(id));
        saveData();
    }
}

function addPelanggaran(e) {
    e.preventDefault();
    const sObj = appData.siswa.find(s => String(s.id) === String(document.getElementById('pel-siswa-select').value));
    const kObj = appData.katalog.find(k => String(k.id) === String(document.getElementById('pel-katalog-select').value));
    if (!sObj || !kObj) return alert('Pilih siswa dan jenis pelanggaran.');
    appData.pelanggaran.unshift({
        id: Date.now(),
        tanggal: document.getElementById('pel-tanggal').value,
        siswaId: sObj.id,
        siswaNama: sObj.nama,
        kelas: sObj.kelas,
        katalogId: kObj.id,
        pelanggaranNama: kObj.nama,
        poin: parseInt(kObj.poin, 10),
        keterangan: document.getElementById('pel-keterangan').value.trim()
    });
    document.getElementById('pel-keterangan').value = '';
    saveData();
}

function deletePelanggaran(id) {
    if (confirm('Hapus catatan pelanggaran?')) {
        appData.pelanggaran = appData.pelanggaran.filter(p => String(p.id) !== String(id));
        saveData();
    }
}

function cetakSuratPanggilan(nama, kelas, poin, spLabel) {
    const win = window.open('', '', 'width=800,height=650');
    win.document.write(`
        <html><head><title>Surat Panggilan (${spLabel}) - ${nama}</title>
        <style>body{font-family:'Times New Roman',serif;padding:40px;line-height:1.6}.header{text-align:center;border-bottom:3px double #000;padding-bottom:10px;margin-bottom:20px}.title{text-align:center;font-weight:bold;text-decoration:underline;margin-bottom:20px}.sig{width:100%;margin-top:45px}.sig td{text-align:center;width:50%}</style>
        </head><body>
        <div class="header"><h2>${appData.profile.sekolah.toUpperCase()}</h2><p>TIM BIMBINGAN KONSELING (BK)</p></div>
        <div class="title">SURAT PANGGILAN ORANG TUA / WALI (${spLabel})</div>
        <p>Kepada Yth. Orang Tua/Wali dari:</p>
        <p style="margin-left:20px">Nama : <b>${nama}</b><br>Kelas : ${kelas}<br>Total Poin Pelanggaran : <b style="color:red">${poin} Poin</b></p>
        <p>Dimohon kehadiran Bapak/Ibu di sekolah untuk melakukan konsultasi dan pembinaan bersama terkait pelanggaran tata tertib yang telah mencapai tahapan <b>${spLabel}</b>.</p>
        <table class="sig"><tr>
            <td>Mengetahui,<br>Kepala Sekolah<br><br><br><br><u><b>${appData.profile.kepsek}</b></u><br>NIP. ${appData.profile.kepsekNip}</td>
            <td>${appData.profile.kota}, ${new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}<br>Guru Bimbingan Konseling<br><br><br><br><u><b>${appData.profile.guru}</b></u><br>NIP. ${appData.profile.nip}</td>
        </tr></table></body></html>`);
    win.document.close();
    win.print();
}

function importSiswaExcel(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(evt) {
        const wb = XLSX.read(new Uint8Array(evt.target.result), { type: 'array' });
        const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
        let count = 0;
        rows.forEach(row => {
            const keys = Object.keys(row);
            const kNama = keys.find(k => k.toLowerCase().includes('nama')) || keys[2];
            const kKelas = keys.find(k => k.toLowerCase().includes('kelas')) || keys[0];
            const kNisn = keys.find(k => k.toLowerCase().includes('nisn')) || keys[1];
            const kJk = keys.find(k => k.toLowerCase().includes('jk') || k.toLowerCase().includes('l/p')) || keys[3];
            const nama = row[kNama] ? String(row[kNama]).trim() : '';
            if (!nama) return;
            const kelas = (row[kKelas] ? String(row[kKelas]).trim() : appData.activeKelas).toUpperCase();
            if (!appData.kelases.includes(kelas)) appData.kelases.push(kelas);
            appData.siswa.push({ id: Date.now() + Math.random(), nama, nisn: String(row[kNisn] || '').trim(), jk: (String(row[kJk] || 'L').toUpperCase().charAt(0) === 'P' ? 'P' : 'L'), kelas });
            count++;
        });
        saveData();
        alert(`Berhasil mengimpor ${count} siswa.`);
        e.target.value = '';
    };
    reader.readAsArrayBuffer(file);
}

function exportSiswaExcel() {
    if (!appData.siswa.length) return alert('Belum ada data siswa.');
    const ws = XLSX.utils.json_to_sheet(appData.siswa.map((s, i) => ({ No: i+1, Kelas: s.kelas, NISN: s.nisn || '-', Nama: s.nama, JK: s.jk, "Total Poin": getSiswaPoinTotal(s.id) })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data Siswa");
    XLSX.writeFile(wb, `Data_Siswa_${appData.profile.sekolah.replace(/[^a-zA-Z0-9]/g, "_")}.xlsx`);
}

function exportPelanggaranExcel() {
    if (!appData.pelanggaran.length) return alert('Belum ada data pelanggaran.');
    const ws = XLSX.utils.json_to_sheet(appData.pelanggaran.map((p, i) => ({ No: i+1, Tanggal: p.tanggal, Kelas: p.kelas, Siswa: p.siswaNama, Pelanggaran: p.pelanggaranNama, Poin: p.poin, Keterangan: p.keterangan || '-' })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Pelanggaran");
    XLSX.writeFile(wb, `Pelanggaran_${appData.profile.sekolah.replace(/[^a-zA-Z0-9]/g, "_")}.xlsx`);
}

function exportMinatBakatExcel() {
    if (!appData.minatBakat.length) return alert('Belum ada data minat & bakat.');
    const ws = XLSX.utils.json_to_sheet(appData.minatBakat.map((m, i) => ({ No: i+1, NISN: m.nisn || '-', Kelas: m.kelas, Nama: m.nama, Minat: m.minat, Bakat: m.bakat, "Ekskul Pilihan": m.ekskul || '-', "Cita-Cita": m.citacita || '-', Catatan: m.catatan || '-' })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Minat Bakat");
    XLSX.writeFile(wb, `Minat_Bakat_${appData.profile.sekolah.replace(/[^a-zA-Z0-9]/g, "_")}.xlsx`);
}
