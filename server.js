const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

// CORS Middleware to allow file:// pages to request local server API
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

app.use(express.json({ limit: '50mb' })); // Support base64 image uploads up to 50MB
app.use(express.static(__dirname)); // Serve HTML/CSS/Images from root folder

const defaultGallery = [
    { 
        id: 1, 
        title: 'Sosialisasi Pemilahan Sampah', 
        category: 'Aktivitas', 
        date: '2026-03-12', 
        description: 'Pelatihan memilah residu rumah tangga tingkat RT untuk 20 keluarga binaan Desa Cibadak.', 
        image: null, 
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>`, 
        background: 'var(--gradient-soft-green)',
        images: [
            { background: 'var(--gradient-soft-green)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>` },
            { background: 'var(--gradient-nature)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>` },
            { background: 'var(--gradient-soft-green)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>` }
        ]
    },
    { 
        id: 2, 
        title: 'Pembuatan Batako Ecobrick', 
        category: 'Workshop', 
        date: '2026-04-05', 
        description: 'Cacahan plastik residu dipadatkan secara manual ke dalam botol bekas menjadi batako struktural yang sangat kokoh untuk gazebo.', 
        image: null, 
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 17 22 22 12"/></svg>`, 
        background: 'var(--gradient-nature)',
        images: [
            { background: 'var(--gradient-nature)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 17 22 22 12"/></svg>` },
            { background: 'var(--gradient-soft-green)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>` },
            { background: 'var(--gradient-nature)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M22 4L12 14.01l-3-3"/></svg>` }
        ]
    },
    { 
        id: 3, 
        title: 'Kelas Literasi Alam Luar Ruang', 
        category: 'Edukasi', 
        date: '2026-04-18', 
        description: 'Kelas interaktif pengenalan keanekaragaman hayati dan kelestarian sungai setempat untuk anak-anak sekolah dasar.', 
        image: null, 
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`, 
        background: 'var(--gradient-soft-green)',
        images: [
            { background: 'var(--gradient-soft-green)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>` },
            { background: 'var(--gradient-nature)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>` },
            { background: 'var(--gradient-soft-green)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>` }
        ]
    },
    { 
        id: 4, 
        title: 'Uji Coba Cetak Eco Keychain', 
        category: 'Produk', 
        date: '2026-05-02', 
        description: 'Uji coba pencetakan gantungan kunci sirkular premium dari daur ulang cacahan tutup botol HDPE oleh ibu-ibu PKK.', 
        image: null, 
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`, 
        background: 'var(--gradient-nature)',
        images: [
            { background: 'var(--gradient-nature)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>` },
            { background: 'var(--gradient-soft-green)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>` },
            { background: 'var(--gradient-nature)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>` }
        ]
    },
    { 
        id: 5, 
        title: 'Rembug Warga dan Pemuda Desa', 
        category: 'Kolaborasi', 
        date: '2026-05-22', 
        description: 'Pertemuan koordinasi pemuda karang taruna dan perangkat desa untuk penyusunan peta jalan kemandirian ekologi desa wisata.', 
        image: null, 
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`, 
        background: 'var(--gradient-soft-green)',
        images: [
            { background: 'var(--gradient-soft-green)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>` },
            { background: 'var(--gradient-nature)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>` },
            { background: 'var(--gradient-soft-green)', svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` }
        ]
    }
];

const defaultStats = [
    { value: '20+', label: 'Keluarga Terpemberdaya', desc: 'Mendapat pelatihan pemilahan sampah & daur ulang bernilai tinggi' },
    { value: '50+', label: 'Batako Terproduksi', desc: 'Mengamankan puluhan kilogram sampah residu dari lingkungan' },
    { value: '30+', label: 'Eco Keychain', desc: 'Cinderamata daur ulang pertama yang siap dipasarkan ke wisatawan' },
    { value: '15+', label: 'Siswa Duta Ekologi', desc: 'Kader muda yang dilatih memimpin kampanye peduli alam di sekolah' }
];

const defaultRoadmap = [
    { phase: 'Fase 1 — Inisiasi', year: '2026', color: '#12A8EC', desc: 'Fokus pada sosialisasi pemilahan sampah tingkat RT, pendirian Saung Literasi Ekologi, dan pelatihan teknis ecobrick serta daur ulang tutup botol menjadi Eco Keychain.', tasks: ['Pendirian Saung Literasi', 'Pelatihan 20 Ibu PKK', 'Uji Kelayakan Batako'] },
    { phase: 'Fase 2 — Ekspansi', year: '2027', color: '#007C3E', desc: 'Integrasi produk sirkular dengan jaringan pariwisata Bogor, pengadaan mesin pencacah plastik mandiri berskala RW, serta penyusunan kurikulum muatan lokal sekolah dasar.', tasks: ['Mesin Pencacah Desa', 'Mitra Cinderamata Wisata', 'Kurikulum Ekologi SD'] },
    { phase: 'Fase 3 — Mandiri', year: '2028', color: '#8BC61F', desc: 'Penyerahan tata kelola penuh TRISULA Hub kepada BUMDes Cibadak, pembentukan Koperasi Hijau, dan deklarasi Desa Cibadak sebagai Desa Wisata Edukasi Ekologi Mandiri.', tasks: ['Pengelolaan BUMDes', 'Koperasi Sampah Hijau', 'Sertifikasi Green Village'] }
];

const defaultTeam = [
    { id: 1, name: 'Fikri Ardiansyah', role: 'Ketua Pelaksana', socialType: 'LinkedIn', socialUrl: '#', image: null },
    { id: 2, name: 'Siti Rahma', role: 'PJ Residu & Batako', socialType: 'Instagram', socialUrl: '#', image: null },
    { id: 3, name: 'Budi Prakoso', role: 'PJ Inovasi Sirkular', socialType: 'LinkedIn', socialUrl: '#', image: null },
    { id: 4, name: 'Dewi Lestari', role: 'PJ Literasi Alam', socialType: 'Instagram', socialUrl: '#', image: null },
    { id: 5, name: 'Ahmad Yusuf', role: 'Hubungan Masyarakat', socialType: 'LinkedIn', socialUrl: '#', image: null }
];

const defaultNews = [
    { id: 1, title: 'Kick-Off & Rembug Desa Cibadak', category: 'Minggu 1', date: '2026-06-01', summary: 'Pertemuan perdana tim pelaksana TRISULA dengan perangkat desa dan BUMDes Sukamakmur untuk penyelarasan target 3 bulan.', content: 'Melalui koordinasi yang intensif di Saung Desa Cibadak, tim pelaksana HMGP PNJ secara resmi memulai sosialisasi program TRISULA. Acara ini dihadiri oleh Kepala Desa Cibadak, perwakilan BUMDes, ketua pemuda karang taruna, dan sejumlah kader Posyandu/PKK.\n\nDalam rembug desa ini, kami menyepakati titik lokasi pembangunan Saung Literasi Ekologi, metode distribusi pemilahan sampah sekali pakai oleh 20 keluarga binaan, serta peta jalan komprehensif 3 bulan ke depan. Seluruh pihak menyambut hangat inisiatif sirkular ini demi masa depan Cibadak bebas sampah plastik.', image: null },
    { id: 2, title: 'Sosialisasi Pemilahan Sampah RT', category: 'Minggu 2', date: '2026-06-08', summary: 'Tim TRISULA mengadakan pelatihan pemilahan sampah organik dan anorganik sulit urai langsung bersama ibu-ibu PKK desa.', content: 'Untuk meletakkan fondasi circular economy yang kokoh, tim TRISULA mengadakan workshop praktis pemilahan sampah skala rumah tangga di RT 03 Desa Cibadak.\n\nKami membagikan wadah pilah gratis dan memberikan edukasi mendalam mengenai perbedaan sampah bernilai jual tinggi (PET/PP) dengan residu sekali pakai (sachet/kresek) yang akan diolah menjadi ecobrick. Sebanyak 20 keluarga binaan terpilih mulai secara aktif mengumpulkan dan menyetorkan sampah pilah mereka ke TRISULA Hub setiap minggunya.', image: null },
    { id: 3, title: 'Pembangunan Pondasi Saung Literasi', category: 'Minggu 4', date: '2026-06-22', summary: 'Instalasi tiang kayu pertama saung belajar outdoor ekologi menggunakan pondasi ecobrick tangguh rakitan warga.', content: 'Gotong royong bersama puluhan pemuda desa menandai dimulainya pembangunan Saung Literasi Ekologi TRISULA. Uniknya, saung ini menggunakan pondasi struktural dari batako ecobrick daur ulang residu kresek rakitan warga.\n\nGazebo terbuka berukuran 4x4 meter ini akan menjadi pusat membaca buku lingkungan, pembibitan tanaman herbal, serta kegiatan belajar-mengajar interaktif anak-anak sekolah dasar Cibadak agar cerdas ekologi sejak dini.', image: null }
];

const SECRET_TOKEN = 'trisula-secret-token-2026';

// Helper to load data or initialize if not exists
function loadDatabase() {
    if (!fs.existsSync(DATA_FILE)) {
        const initialDb = {
            gallery: defaultGallery,
            stats: defaultStats,
            roadmap: defaultRoadmap,
            team: defaultTeam,
            news: defaultNews
        };
        fs.writeFileSync(DATA_FILE, JSON.stringify(initialDb, null, 4), 'utf-8');
        return initialDb;
    }
    
    try {
        const fileContent = fs.readFileSync(DATA_FILE, 'utf-8');
        return JSON.parse(fileContent);
    } catch (error) {
        console.error('Error reading JSON database, resetting to default:', error);
        const initialDb = {
            gallery: defaultGallery,
            stats: defaultStats,
            roadmap: defaultRoadmap,
            team: defaultTeam,
            news: defaultNews
        };
        fs.writeFileSync(DATA_FILE, JSON.stringify(initialDb, null, 4), 'utf-8');
        return initialDb;
    }
}

// Initial load check
loadDatabase();

// Route to get all data
app.get('/api/data', (req, res) => {
    const data = loadDatabase();
    res.json(data);
});

// Route to handle login
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'trisula2026') {
        res.json({ success: true, token: SECRET_TOKEN });
    } else {
        res.status(401).json({ success: false, message: 'Kredensial yang Anda masukkan salah.' });
    }
});

// Route to save specific dataset
app.post('/api/save', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'Tidak diizinkan: Token tidak ditemukan.' });
    }
    
    const token = authHeader.split(' ')[1];
    if (token !== SECRET_TOKEN) {
        return res.status(403).json({ success: false, message: 'Tidak diizinkan: Token tidak valid.' });
    }
    
    const { key, data } = req.body;
    if (!key || !data) {
        return res.status(400).json({ success: false, message: 'Bad Request: data atau key tidak lengkap.' });
    }
    
    const validKeys = ['gallery', 'stats', 'roadmap', 'team', 'news'];
    if (!validKeys.includes(key)) {
        return res.status(400).json({ success: false, message: 'Bad Request: key tidak valid.' });
    }
    
    try {
        const currentDb = loadDatabase();
        currentDb[key] = data;
        fs.writeFileSync(DATA_FILE, JSON.stringify(currentDb, null, 4), 'utf-8');
        res.json({ success: true, message: `Data ${key} berhasil disimpan.` });
    } catch (error) {
        console.error('Error saving data to file:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
});

// Fallback to index.html for undefined routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`TRISULA Web Server running at http://localhost:${PORT}`);
});
