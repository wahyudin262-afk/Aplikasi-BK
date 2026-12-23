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
        minatBakat: [],
        assets: {
            logoDaerah: '',
            logoSekolah: '',
            kopInstansi: 'PEMERINTAH KOTA / KABUPATEN',
            kopDinas: 'DINAS PENDIDIKAN, PEMUDA DAN OLAHRAGA',
            kopAlamat: 'Alamat sekolah belum diisi',
            suratList: []
        }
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
        minatBakat: Array.isArray(val.minatBakat) ? val.minatBakat : [],
        assets: {
            ...def.assets,
            ...(val.assets || {}),
            suratList: (val.assets && Array.isArray(val.assets.suratList)) ? val.assets.suratList : []
        }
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


function syncKelasesFromSiswa() {
    if (!Array.isArray(appData.kelases)) appData.kelases = [];
    appData.siswa.forEach(s => {
        if (s.kelas) {
            const k = String(s.kelas).trim().toUpperCase();
            if (k && !appData.kelases.includes(k)) {
                appData.kelases.push(k);
            }
        }
    });
    appData.kelases.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

function onSiswaKelasSelectChange(val) {
    if (val === '__ALL__') {
        filterSiswaTable('all');
    } else {
        appData.activeKelas = val;
        currentSiswaFilter = 'active';
        document.getElementById('btn-filter-active').className = 'px-3 py-1 rounded bg-indigo-900 text-white font-bold text-xs';
        document.getElementById('btn-filter-all').className = 'px-3 py-1 rounded bg-slate-200 text-slate-700 font-bold text-xs';
        saveData();
    }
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

    syncKelasesFromSiswa();
    const gSelect = document.getElementById('global-kelas-select');
    const sSelect = document.getElementById('siswa-kelas-select');
    const fSelect = document.getElementById('siswa-filter-kelas-select');
    gSelect.innerHTML = '';
    sSelect.innerHTML = '';
    if (fSelect) fSelect.innerHTML = `<option value="__ALL__" ${currentSiswaFilter === 'all' ? 'selected' : ''}>Semua Kelas (${appData.siswa.length} siswa)</option>`;
    appData.kelases.forEach(k => {
        const countK = appData.siswa.filter(s => s.kelas === k).length;
        gSelect.innerHTML += `<option value="${k}" ${k === appData.activeKelas ? 'selected' : ''}>Kelas ${k} (${countK})</option>`;
        sSelect.innerHTML += `<option value="${k}" ${k === appData.activeKelas ? 'selected' : ''}>${k}</option>`;
        if (fSelect) fSelect.innerHTML += `<option value="${k}" ${currentSiswaFilter === 'active' && k === appData.activeKelas ? 'selected' : ''}>Kelas ${k} (${countK} siswa)</option>`;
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
    renderAssets();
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
function getBadgeStatusPenanganan(status) {
    if (!status || status === 'Belum Ditangani') return 'bg-slate-100 text-slate-600';
    if (status.includes('Selesai')) return 'bg-emerald-100 text-emerald-800';
    if (status.includes('Dikeluarkan') || status.includes('Skorsing')) return 'bg-red-100 text-red-800';
    if (status.includes('Panggilan') || status.includes('Home Visit')) return 'bg-amber-100 text-amber-800';
    if (status.includes('Pernyataan')) return 'bg-blue-100 text-blue-800';
    return 'bg-indigo-100 text-indigo-800';
}

function renderPelanggaranTable() {
    const tBody = document.getElementById('table-pelanggaran-body');
    const list = appData.pelanggaran.filter(p => p.kelas === appData.activeKelas);
    tBody.innerHTML = list.length ? '' : `<tr><td colspan="7" class="p-4 text-center text-slate-400">Belum ada pelanggaran di kelas ini.</td></tr>`;
    list.forEach(p => {
        const stLabel = p.statusPenanganan || 'Belum Ditangani';
        const stClass = getBadgeStatusPenanganan(stLabel);
        tBody.innerHTML += `
            <tr class="hover:bg-slate-50">
                <td class="p-3 border-b text-xs">${p.tanggal}</td>
                <td class="p-3 border-b font-bold text-xs">${p.kelas}</td>
                <td class="p-3 border-b font-semibold">${p.siswaNama}</td>
                <td class="p-3 border-b text-rose-900">${p.pelanggaranNama}</td>
                <td class="p-3 border-b text-center font-bold text-rose-600">+${p.poin}</td>
                <td class="p-3 border-b text-xs space-y-1">
                    <div>${p.keterangan || '-'}</div>
                    <div><span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${stClass}">${stLabel}</span></div>
                    ${p.catatanPenanganan ? `<div class="text-[11px] text-slate-500 italic">${p.catatanPenanganan}</div>` : ''}
                </td>
                <td class="p-3 border-b text-center no-print space-y-1">
                    <button type="button" onclick="openAksiPelanggaranModal('${p.id}')" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 py-1.5 rounded-lg text-xs font-bold shadow-sm">⚡ Aksi &amp; Surat</button>
                    <button type="button" onclick="deletePelanggaran('${p.id}')" class="text-rose-600 hover:underline font-bold text-[11px]">Hapus</button>
                </td>
            </tr>`;
    });
}

function openAksiPelanggaranModal(id) {
    const p = appData.pelanggaran.find(x => String(x.id) === String(id));
    if (!p) return;
    const totalPoin = getSiswaPoinTotal(p.siswaId);
    const st = getStatusSanksi(totalPoin);

    document.getElementById('aksi-pelanggaran-id').value = p.id;
    document.getElementById('aksi-modal-subtitle').textContent = `${p.siswaNama} • Kelas ${p.kelas} • ${p.tanggal}`;
    document.getElementById('aksi-pel-nama').textContent = p.pelanggaranNama;
    document.getElementById('aksi-pel-poin').textContent = `+${p.poin}`;
    document.getElementById('aksi-total-poin').textContent = totalPoin;

    const spBadge = document.getElementById('aksi-sp-badge');
    spBadge.textContent = st.label;
    spBadge.className = `px-2 py-0.5 rounded text-[11px] font-bold ${st.color}`;

    document.getElementById('aksi-status-select').value = p.statusPenanganan || 'Belum Ditangani';
    document.getElementById('aksi-catatan-input').value = p.catatanPenanganan || '';

    const modal = document.getElementById('modal-aksi-pelanggaran');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeAksiPelanggaranModal() {
    const modal = document.getElementById('modal-aksi-pelanggaran');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function simpanAksiPelanggaran() {
    const id = document.getElementById('aksi-pelanggaran-id').value;
    const idx = appData.pelanggaran.findIndex(x => String(x.id) === String(id));
    if (idx < 0) return;

    const status = document.getElementById('aksi-status-select').value;
    const catatan = document.getElementById('aksi-catatan-input').value.trim();

    appData.pelanggaran[idx].statusPenanganan = status;
    appData.pelanggaran[idx].catatanPenanganan = catatan;

    // Jika memilih Bimbingan Guru BK, otomatis catat juga ke log Bimbingan Perorangan
    if (status === 'Bimbingan Guru BK') {
        const p = appData.pelanggaran[idx];
        appData.bimbinganIndividu.unshift({
            id: Date.now(),
            tanggal: new Date().toISOString().split('T')[0],
            siswa: `${p.siswaNama} (${p.kelas})`,
            jenis: 'Konseling Individual (Pribadi)',
            masalah: `Tindak lanjut pelanggaran: ${p.pelanggaranNama} (+${p.poin} poin)`,
            perlakuan: catatan || 'Dilakukan bimbingan dan pembinaan oleh Guru BK.'
        });
    }

    saveData();
    closeAksiPelanggaranModal();
    alert('Status penanganan berhasil disimpan!');
}

function hapusPelanggaranDariModal() {
    const id = document.getElementById('aksi-pelanggaran-id').value;
    if (confirm('Hapus catatan pelanggaran ini?')) {
        appData.pelanggaran = appData.pelanggaran.filter(p => String(p.id) !== String(id));
        saveData();
        closeAksiPelanggaranModal();
    }
}

function aksiCetakSurat(jenis) {
    const id = document.getElementById('aksi-pelanggaran-id').value;
    const p = appData.pelanggaran.find(x => String(x.id) === String(id));
    if (!p) return;
    const sObj = appData.siswa.find(s => String(s.id) === String(p.siswaId)) || {
        id: p.siswaId, nama: p.siswaNama, kelas: p.kelas, nisn: '-'
    };
    const poin = getSiswaPoinTotal(sObj.id);
    const st = getStatusSanksi(poin);
    const tgl = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

    let judul = '';
    let isi = '';
    if (jenis === 'pernyataan') {
        judul = 'SURAT PERNYATAAN TIDAK MENGULANGI PELANGGARAN';
        isi = `<p>Saya yang bertanda tangan di bawah ini:</p>
               <p style="margin-left:20px;">Nama : <b>${sObj.nama}</b><br>NISN : ${sObj.nisn || '-'}<br>Kelas : ${sObj.kelas}<br>Pelanggaran Terakhir : ${p.pelanggaranNama} (+${p.poin} poin)<br>Total Poin Pelanggaran : <b>${poin} poin</b></p>
               <p>Dengan ini menyatakan dengan sesungguhnya bahwa saya menyesali perbuatan saya dan berjanji <b>tidak akan mengulangi pelanggaran tata tertib sekolah</b> di ${appData.profile.sekolah}. Apabila saya melanggar kembali, saya siap menerima sanksi tegas sesuai ketentuan sekolah.</p>`;
    } else if (jenis === 'panggilan') {
        judul = `SURAT PANGGILAN ORANG TUA / WALI (${st.sp})`;
        isi = `<p>Kepada Yth.<br>Orang Tua / Wali dari peserta didik:<br><b>${sObj.nama}</b> (Kelas ${sObj.kelas})<br>Di Tempat</p>
               <p>Dengan hormat, bersama surat ini kami mengundang Bapak/Ibu untuk hadir di sekolah guna melakukan konsultasi dan pembinaan terkait pelanggaran tata tertib (<b>${p.pelanggaranNama}</b>) yang membuat akumulasi poin mencapai <b>${poin} poin</b> (${st.label}).</p>`;
    } else if (jenis === 'homevisit') {
        judul = 'SURAT TUGAS KUNJUNGAN RUMAH (HOME VISIT)';
        isi = `<p>Yang bertanda tangan di bawah ini Kepala ${appData.profile.sekolah} menugaskan Guru Bimbingan Konseling (<b>${appData.profile.guru}</b>) untuk melaksanakan kunjungan rumah (<i>Home Visit</i>) kepada orang tua/wali dari:</p>
               <p style="margin-left:20px;">Nama Siswa : <b>${sObj.nama}</b><br>NISN : ${sObj.nisn || '-'}<br>Kelas : ${sObj.kelas}<br>Total Poin Pelanggaran : <b>${poin} poin</b></p>
               <p>Demikian surat tugas ini dibuat untuk dilaksanakan dengan penuh tanggung jawab.</p>`;
    } else {
        judul = 'SURAT PENGEMBALIAN SISWA KE ORANG TUA / DIKELUARKAN';
        isi = `<p>Berdasarkan hasil rapat dewan guru, Guru BK, dan keputusan Kepala ${appData.profile.sekolah}, dengan ini menyatakan bahwa peserta didik:</p>
               <p style="margin-left:20px;">Nama : <b>${sObj.nama}</b><br>NISN : ${sObj.nisn || '-'}<br>Kelas : ${sObj.kelas}<br>Total Poin Pelanggaran : <b style="color:red">${poin} poin</b></p>
               <p>Telah mencapai batas maksimal pelanggaran tata tertib sekolah. Oleh karena itu, terhitung mulai tanggal surat ini diterbitkan, peserta didik yang bersangkutan <b>dikembalikan pembinaannya sepenuhnya kepada Orang Tua / Wali (dikeluarkan dari sekolah)</b>.</p>`;
    }

    const win = window.open('', '', 'width=820,height=680');
    win.document.write(`
        <html><head><title>${judul} - ${sObj.nama}</title>
        <style>body{font-family:'Times New Roman',serif;padding:36px 46px;line-height:1.6;font-size:12pt}.title{text-align:center;font-weight:bold;text-decoration:underline;margin:18px 0;font-size:13pt}.sig{width:100%;margin-top:45px}.sig td{text-align:center;width:50%;vertical-align:top}</style>
        </head><body>
        ${buildKopHeaderHtml()}
        <div class="title">${judul}</div>
        ${isi}
        <table class="sig"><tr>
            <td>Mengetahui,<br>Kepala Sekolah<br><br><br><br><u><b>${appData.profile.kepsek}</b></u><br>NIP. ${appData.profile.kepsekNip}</td>
            <td>${appData.profile.kota}, ${tgl}<br>Guru Bimbingan Konseling<br><br><br><br><u><b>${appData.profile.guru}</b></u><br>NIP. ${appData.profile.nip}</td>
        </tr></table></body></html>`);
    win.document.close();
    win.print();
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
        ${buildKopHeaderHtml()}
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

function downloadTemplateSiswa() {
    const rows = [
        {
            "Kelas": "VII-1",
            "NISN": "0091234567",
            "Nama Siswa": "Contoh: Budi Santoso",
            "L/P": "L"
        },
        {
            "Kelas": "VII-1",
            "NISN": "0097654321",
            "Nama Siswa": "Contoh: Siti Aminah",
            "L/P": "P"
        }
    ];
    const ws = XLSX.utils.json_to_sheet(rows);
    ws['!cols'] = [{ wch: 12 }, { wch: 16 }, { wch: 30 }, { wch: 8 }];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Format Data Siswa");
    XLSX.writeFile(wb, "Template_Data_Siswa.xlsx");
}

function importSiswaExcel(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(evt) {
        try {
            const wb = XLSX.read(new Uint8Array(evt.target.result), { type: 'array' });
            const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
            let added = 0;
            let updated = 0;
            const importedClasses = [];
            rows.forEach(row => {
                const keys = Object.keys(row);
                const findVal = (terms, fallbackIdx) => {
                    const k = keys.find(key => terms.some(t => key.toLowerCase().includes(t)));
                    if (k) return String(row[k]).trim();
                    return fallbackIdx !== undefined && keys[fallbackIdx] ? String(row[keys[fallbackIdx]]).trim() : '';
                };
                const nama = findVal(['nama'], 2);
                if (!nama || nama.toLowerCase().includes('contoh:')) return;
                const kelas = (findVal(['kelas'], 0) || appData.activeKelas).toUpperCase();
                const nisn = findVal(['nisn'], 1);
                const jkRaw = findVal(['l/p', 'jk', 'kelamin', 'jenis'], 3).toUpperCase();
                const jk = jkRaw.charAt(0) === 'P' ? 'P' : 'L';

                if (!appData.kelases.includes(kelas)) appData.kelases.push(kelas);
                if (!importedClasses.includes(kelas)) importedClasses.push(kelas);

                const existingIdx = appData.siswa.findIndex(s =>
                    (nisn && s.nisn && s.nisn === nisn) ||
                    (s.nama.toLowerCase() === nama.toLowerCase() && s.kelas === kelas)
                );

                if (existingIdx >= 0) {
                    appData.siswa[existingIdx] = {
                        ...appData.siswa[existingIdx],
                        nama,
                        nisn: nisn || appData.siswa[existingIdx].nisn,
                        jk,
                        kelas
                    };
                    updated++;
                } else {
                    appData.siswa.push({
                        id: Date.now() + Math.random(),
                        nama,
                        nisn,
                        jk,
                        kelas
                    });
                    added++;
                }
            });
            if (importedClasses.length > 0 && !appData.siswa.some(s => s.kelas === appData.activeKelas)) {
                appData.activeKelas = importedClasses[0];
            }
            if (importedClasses.length > 1) {
                currentSiswaFilter = 'all';
            } else if (importedClasses.length === 1) {
                appData.activeKelas = importedClasses[0];
                currentSiswaFilter = 'active';
            }
            saveData();
            alert(`Sinkronisasi Data Siswa selesai!\n• Data baru ditambahkan: ${added}\n• Data lama diperbarui: ${updated}\n• Kelas terdeteksi: ${importedClasses.join(', ') || '-'}`);
            e.target.value = '';
        } catch (err) {
            alert('Gagal membaca file. Pastikan menggunakan format Excel/CSV yang benar.');
        }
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

// =========================================================================
// ASSETS, KOP SURAT, LOGO DAERAH/SEKOLAH & FORMAT SURAT BK
// =========================================================================
function renderAssets() {
    if (!appData.assets) {
        appData.assets = { logoDaerah: '', logoSekolah: '', kopInstansi: '', kopDinas: '', kopAlamat: '', suratList: [] };
    }
    const a = appData.assets;

    const ldImg = document.getElementById('preview-logo-daerah');
    const ldEmpty = document.getElementById('empty-logo-daerah');
    if (ldImg && ldEmpty) {
        if (a.logoDaerah) { ldImg.src = a.logoDaerah; ldImg.classList.remove('hidden'); ldEmpty.classList.add('hidden'); }
        else { ldImg.classList.add('hidden'); ldEmpty.classList.remove('hidden'); }
    }

    const lsImg = document.getElementById('preview-logo-sekolah');
    const lsEmpty = document.getElementById('empty-logo-sekolah');
    if (lsImg && lsEmpty) {
        if (a.logoSekolah) { lsImg.src = a.logoSekolah; lsImg.classList.remove('hidden'); lsEmpty.classList.add('hidden'); }
        else { lsImg.classList.add('hidden'); lsEmpty.classList.remove('hidden'); }
    }

    const kInst = document.getElementById('kop-instansi');
    const kDinas = document.getElementById('kop-dinas');
    const kAlamat = document.getElementById('kop-alamat');
    if (kInst) kInst.value = a.kopInstansi || '';
    if (kDinas) kDinas.value = a.kopDinas || '';
    if (kAlamat) kAlamat.value = a.kopAlamat || '';

    // Dropdown siswa untuk cetak cepat surat BK
    const cSel = document.getElementById('cetak-siswa-select');
    if (cSel) {
        cSel.innerHTML = '<option value="">-- Pilih Siswa --</option>';
        appData.siswa.forEach(s => {
            cSel.innerHTML += `<option value="${s.id}">${s.nama} (${s.kelas}) - ${getSiswaPoinTotal(s.id)} Poin</option>`;
        });
    }

    // Tabel format surat tersimpan
    const tBody = document.getElementById('table-assets-surat-body');
    if (tBody) {
        const list = a.suratList || [];
        tBody.innerHTML = list.length ? '' : '<tr><td colspan="5" class="p-4 text-center text-slate-400">Belum ada format surat yang diunggah.</td></tr>';
        list.forEach((item, i) => {
            tBody.innerHTML += `
                <tr class="hover:bg-slate-50">
                    <td class="p-3 border-b">${i + 1}</td>
                    <td class="p-3 border-b font-bold text-xs text-indigo-800">${item.jenis}</td>
                    <td class="p-3 border-b text-xs">${item.ket}</td>
                    <td class="p-3 border-b font-mono text-xs">${item.fileName}</td>
                    <td class="p-3 border-b text-center space-x-2">
                        <a href="${item.dataUrl}" download="${item.fileName}" class="text-emerald-700 font-bold text-xs hover:underline">⬇️ Unduh</a>
                        <button onclick="deleteFormatSurat('${item.id}')" class="text-rose-600 font-bold text-xs hover:underline">Hapus</button>
                    </td>
                </tr>`;
        });
    }
}

function uploadAssetLogo(e, key) {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
        alert('Ukuran logo terlalu besar. Gunakan gambar di bawah 1 MB.');
        e.target.value = '';
        return;
    }
    const reader = new FileReader();
    reader.onload = function(evt) {
        appData.assets[key] = evt.target.result;
        saveData();
        alert('Logo berhasil disimpan & tersinkronisasi!');
        e.target.value = '';
    };
    reader.readAsDataURL(file);
}

function hapusAssetLogo(key) {
    if (confirm('Hapus logo ini?')) {
        appData.assets[key] = '';
        saveData();
    }
}

function saveKopText(e) {
    e.preventDefault();
    appData.assets.kopInstansi = document.getElementById('kop-instansi').value.trim();
    appData.assets.kopDinas = document.getElementById('kop-dinas').value.trim();
    appData.assets.kopAlamat = document.getElementById('kop-alamat').value.trim();
    saveData();
    alert('Identitas KOP surat berhasil disimpan!');
}

function uploadFormatSurat(e) {
    e.preventDefault();
    const jenis = document.getElementById('asset-surat-jenis').value;
    const ket = document.getElementById('asset-surat-ket').value.trim();
    const fileInput = document.getElementById('asset-surat-file');
    const file = fileInput.files[0];
    if (!file) return alert('Pilih file terlebih dahulu.');
    if (file.size > 2 * 1024 * 1024) {
        return alert('Ukuran file maksimal 2 MB agar sinkronisasi Firebase tetap cepat.');
    }
    const reader = new FileReader();
    reader.onload = function(evt) {
        if (!Array.isArray(appData.assets.suratList)) appData.assets.suratList = [];
        appData.assets.suratList.unshift({
            id: Date.now(),
            jenis,
            ket,
            fileName: file.name,
            dataUrl: evt.target.result
        });
        document.getElementById('asset-surat-ket').value = '';
        fileInput.value = '';
        saveData();
        alert('Format surat berhasil diunggah & tersimpan di Assets sekolah!');
    };
    reader.readAsDataURL(file);
}

function deleteFormatSurat(id) {
    if (confirm('Hapus format surat ini dari Assets?')) {
        appData.assets.suratList = (appData.assets.suratList || []).filter(x => String(x.id) !== String(id));
        saveData();
    }
}

function buildKopHeaderHtml() {
    const a = appData.assets || {};
    const ld = a.logoDaerah ? `<img src="${a.logoDaerah}" style="height:72px;object-fit:contain;">` : '';
    const ls = a.logoSekolah ? `<img src="${a.logoSekolah}" style="height:72px;object-fit:contain;">` : '';
    return `
        <table style="width:100%;border-bottom:3px double #000;padding-bottom:8px;margin-bottom:20px;">
            <tr>
                <td style="width:15%;text-align:left;vertical-align:middle;">${ld}</td>
                <td style="width:70%;text-align:center;vertical-align:middle;">
                    <div style="font-size:13pt;font-weight:bold;">${(a.kopInstansi || 'PEMERINTAH KOTA / KABUPATEN').toUpperCase()}</div>
                    <div style="font-size:12pt;font-weight:bold;">${(a.kopDinas || 'DINAS PENDIDIKAN').toUpperCase()}</div>
                    <div style="font-size:15pt;font-weight:bold;">${(appData.profile.sekolah || '').toUpperCase()}</div>
                    <div style="font-size:9.5pt;">${a.kopAlamat || ''}</div>
                </td>
                <td style="width:15%;text-align:right;vertical-align:middle;">${ls}</td>
            </tr>
        </table>`;
}

function cetakSuratBK() {
    const sId = document.getElementById('cetak-siswa-select').value;
    const jenis = document.getElementById('cetak-jenis-surat').value;
    const sObj = appData.siswa.find(s => String(s.id) === String(sId));
    if (!sObj) return alert('Pilih siswa terlebih dahulu.');
    const poin = getSiswaPoinTotal(sObj.id);
    const st = getStatusSanksi(poin);
    const tgl = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    let judul = '';
    let isi = '';
    if (jenis === 'panggilan') {
        judul = `SURAT PANGGILAN ORANG TUA / WALI (${st.sp})`;
        isi = `<p>Kepada Yth.<br>Orang Tua / Wali dari peserta didik:<br><b>${sObj.nama}</b> (Kelas ${sObj.kelas})<br>Di Tempat</p>
               <p>Dengan hormat, bersama surat ini kami mengundang Bapak/Ibu untuk hadir di sekolah guna melakukan konsultasi dan pembinaan terkait akumulasi poin pelanggaran tata tertib yang saat ini mencapai <b>${poin} poin</b> (${st.label}).</p>`;
    } else if (jenis === 'pernyataan') {
        judul = 'SURAT PERNYATAAN SISWA';
        isi = `<p>Saya yang bertanda tangan di bawah ini:</p>
               <p style="margin-left:20px;">Nama : <b>${sObj.nama}</b><br>NISN : ${sObj.nisn || '-'}<br>Kelas : ${sObj.kelas}<br>Total Poin Pelanggaran : ${poin} poin</p>
               <p>Dengan ini menyatakan berjanji untuk tidak mengulangi pelanggaran tata tertib sekolah dan bersedia mematuhi seluruh peraturan yang berlaku di ${appData.profile.sekolah}. Apabila saya melanggar kembali, saya siap menerima sanksi sesuai ketentuan sekolah.</p>`;
    } else {
        judul = 'SURAT TUGAS KUNJUNGAN RUMAH (HOME VISIT)';
        isi = `<p>Yang bertanda tangan di bawah ini Kepala ${appData.profile.sekolah} menugaskan Guru Bimbingan Konseling (<b>${appData.profile.guru}</b>) untuk melaksanakan kunjungan rumah (<i>Home Visit</i>) kepada orang tua/wali dari:</p>
               <p style="margin-left:20px;">Nama Siswa : <b>${sObj.nama}</b><br>NISN : ${sObj.nisn || '-'}<br>Kelas : ${sObj.kelas}<br>Total Poin Pelanggaran : ${poin} poin</p>
               <p>Demikian surat tugas ini dibuat untuk dilaksanakan dengan penuh tanggung jawab.</p>`;
    }
    const win = window.open('', '', 'width=820,height=680');
    win.document.write(`
        <html><head><title>${judul} - ${sObj.nama}</title>
        <style>body{font-family:'Times New Roman',serif;padding:36px 46px;line-height:1.6;font-size:12pt}.title{text-align:center;font-weight:bold;text-decoration:underline;margin:18px 0;font-size:13pt}.sig{width:100%;margin-top:45px}.sig td{text-align:center;width:50%;vertical-align:top}</style>
        </head><body>
        ${buildKopHeaderHtml()}
        <div class="title">${judul}</div>
        ${isi}
        <table class="sig"><tr>
            <td>Mengetahui,<br>Kepala Sekolah<br><br><br><br><u><b>${appData.profile.kepsek}</b></u><br>NIP. ${appData.profile.kepsekNip}</td>
            <td>${appData.profile.kota}, ${tgl}<br>Guru Bimbingan Konseling<br><br><br><br><u><b>${appData.profile.guru}</b></u><br>NIP. ${appData.profile.nip}</td>
        </tr></table></body></html>`);
    win.document.close();
    win.print();
}

// =========================================================================
// FITUR INSTALL APLIKASI (PWA) UNTUK ANDROID, IPHONE & DESKTOP
// =========================================================================
let deferredInstallPrompt = null;

function isIosDevice() {
    return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
}

function isStandaloneMode() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function setInstallButtonsVisible(visible) {
    ['btn-install-login', 'btn-install-header'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('hidden', !visible);
    });
}

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (!isStandaloneMode()) {
        setInstallButtonsVisible(true);
    }
});

window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    setInstallButtonsVisible(false);
});

window.addEventListener('DOMContentLoaded', () => {
    if (isIosDevice() && !isStandaloneMode()) {
        setInstallButtonsVisible(true);
    }
});

function triggerInstallApp() {
    if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                setInstallButtonsVisible(false);
            }
            deferredInstallPrompt = null;
        });
    } else if (isIosDevice()) {
        const modal = document.getElementById('ios-install-modal');
        if (modal) {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }
    } else {
        alert('Untuk menginstall aplikasi, buka menu browser (⋮) lalu pilih "Install aplikasi" / "Tambahkan ke Layar Utama".');
    }
}

function closeIosInstallModal() {
    const modal = document.getElementById('ios-install-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}


// =========================================================================
// UI/UX INTERACTIONS (Mobile & Desktop Friendly)
// Scroll Reveal, Sticky Shrink, Back to Top, Dropdown/Accordion,
// Ripple Effect, Touch Ripple & Gyroscope Tilt
// =========================================================================

function toggleMobileDrawer() {
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('mobile-drawer-overlay');
    if (!drawer || !overlay) return;
    const isClosed = drawer.classList.contains('-translate-x-full');
    drawer.classList.toggle('-translate-x-full', !isClosed);
    overlay.classList.toggle('opacity-0', !isClosed);
    overlay.classList.toggle('pointer-events-none', !isClosed);
}

function toggleAccordion(btn) {
    const item = btn.closest('.accordion-item');
    if (item) item.classList.toggle('open');
}

function toggleDropdown(btn) {
    const parent = btn.closest('.dropdown-parent');
    if (!parent) return;
    const isOpen = parent.classList.contains('open');
    closeAllDropdowns();
    if (!isOpen) parent.classList.add('open');
}

function closeAllDropdowns() {
    document.querySelectorAll('.dropdown-parent.open').forEach(el => el.classList.remove('open'));
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown-parent')) closeAllDropdowns();
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const stickyHeader = document.getElementById('sticky-header-wrapper');
    const backBtn = document.getElementById('btn-back-to-top');
    const progress = document.getElementById('scroll-progress');

    if (stickyHeader) stickyHeader.classList.toggle('scrolled', scrollY > 40);
    if (backBtn) backBtn.classList.toggle('show', scrollY > 250);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    if (progress) progress.style.width = `${percent}%`;

    document.querySelectorAll('.shimmer-card').forEach(card => {
        card.style.setProperty('--scroll-glow', `${percent}%`);
    });
}, { passive: true });

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

function initScrollReveal() {
    const targets = document.querySelectorAll('main .tab-content > *, main .bg-white');
    targets.forEach(el => {
        if (!el.classList.contains('reveal')) {
            el.classList.add('reveal');
            revealObserver.observe(el);
        }
    });
}

const originalSwitchTab = switchTab;
switchTab = function(tabName) {
    originalSwitchTab(tabName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
        const activeSec = document.getElementById(`tab-${tabName}`);
        if (activeSec) {
            activeSec.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
        }
        initScrollReveal();
    }, 60);
};

document.addEventListener('pointerdown', (e) => {
    const target = e.target.closest('button, a[download], label.cursor-pointer');
    if (target) {
        const rect = target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement('span');
        ripple.className = 'ripple-wave';
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        target.appendChild(ripple);
        setTimeout(() => ripple.remove(), 550);
    }

    if (e.pointerType === 'touch') {
        const dot = document.createElement('span');
        dot.className = 'touch-ripple-dot';
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 480);
    }
});

if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (e) => {
        const rx = Math.max(-6, Math.min(6, (e.beta - 45) * 0.15));
        const ry = Math.max(-6, Math.min(6, e.gamma * 0.15));
        document.querySelectorAll('.tilt-card').forEach(card => {
            card.style.setProperty('--rx', `${rx}deg`);
            card.style.setProperty('--ry', `${ry}deg`);
        });
    }, { passive: true });
}

window.addEventListener('DOMContentLoaded', initScrollReveal);
