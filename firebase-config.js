// =========================================================================
// KONFIGURASI FIREBASE BARU (TERHUBUNG DENGAN FIREBASE AUTHENTICATION)
// Proyek: aplikasi-bk-8c7f0
// =========================================================================

const firebaseConfig = {
    apiKey: "AIzaSyAmcux9TwPuDmRzuW8rDm_dacO7uoajWCY",
    authDomain: "aplikasi-bk-8c7f0.firebaseapp.com",
    databaseURL: "https://aplikasi-bk-8c7f0-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "aplikasi-bk-8c7f0",
    storageBucket: "aplikasi-bk-8c7f0.firebasestorage.app",
    messagingSenderId: "464694980548",
    appId: "1:464694980548:web:cb371180072901e1acbe91",
    measurementId: "G-H7WGS7439Y"
};

const isFirebaseConfigured = !firebaseConfig.apiKey.includes("GANTI_DENGAN_");

let db = null;
let auth = null;
if (isFirebaseConfigured && typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    db = firebase.database();
    auth = firebase.auth();
}

const ROOT_NODE = 'perangkatBK_V2_Tatib';

function getSchoolNode(kodeSekolah) {
    const cleanCode = kodeSekolah.toLowerCase().replace(/[^a-z0-9_-]/g, '');
    return `${ROOT_NODE}/${cleanCode}`;
}

function getSchoolEmail(kodeSekolah) {
    const cleanCode = kodeSekolah.toLowerCase().replace(/[^a-z0-9_-]/g, '');
    return `${cleanCode}@bk.sekolah.id`;
}
