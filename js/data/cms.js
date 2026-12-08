// 3. Data Kategori & Artikel CMS
let cmsCategories = [
    'Pengumuman PPDB',
    'Prestasi Siswa',
    'Agenda Sekolah',
    'Al-Islam & Kemuhammadiyahan'
];

let activePublicCategory = 'Semua';
let uploadedNewsCoverUrl = '';
let quillEditor = null;

let cmsArticles = [
    { 
        title: 'Pembukaan Pendaftaran Peserta Didik Baru (PPDB) Gelombang I TA 2026/2027', 
        category: 'Pengumuman PPDB', 
        date: '05 Desember 2026', 
        image: '',
        excerpt: 'Panitia PPDB SMP Muhammadiyah Bangkinang Kota resmi membuka pendaftaran jalur reguler, prestasi akademik, dan jalur khusus tahfidz.',
        content: '<p><strong>Bangkinang Kota</strong> — Panitia Penerimaan Peserta Didik Baru (PPDB) SMP Muhammadiyah Bangkinang Kota resmi membuka pendaftaran Gelombang I untuk Tahun Ajaran 2026/2027.</p><p>Tersedia tiga jalur penerimaan yang dapat dipilih oleh calon peserta didik:</p><ul><li><strong>Jalur Khusus Tahfidz Al-Qur\'an:</strong> Bebas biaya SPP bagi hafidz minimal 2 Juz.</li><li><strong>Jalur Prestasi Akademik & Non-Akademik:</strong> Juara tingkat kabupaten/provinsi.</li><li><strong>Jalur Reguler:</strong> Terbuka untuk seluruh lulusan SD/MI sederajat.</li></ul>'
    },
    { 
        title: 'Kontingen Tapak Suci SMPM Bangkinang Kota Raih Juara Umum Kejurda Kampar', 
        category: 'Prestasi Siswa', 
        date: '28 November 2026', 
        image: '',
        excerpt: 'Membanggakan! Atlet pelajar SMP Muhammadiyah Bangkinang Kota berhasil membawa pulang 6 medali emas dan 4 perak pada kejuaraan tingkat kabupaten.',
        content: '<p>Prestasi gemilang kembali ditorehkan oleh ekstrakurikuler bela diri <strong>Tapak Suci Putera Muhammadiyah</strong> SMP Muhammadiyah Bangkinang Kota dalam ajang Kejuaraan Daerah Kabupaten Kampar.</p><p>Kepala Sekolah menyampaikan apresiasi tinggi kepada para pelatih dan atlet yang telah mengharumkan nama sekolah serta Persyarikatan Muhammadiyah di Kabupaten Kampar.</p>'
    },
    { 
        title: 'Wisuda Tahfidz Juz 30, 29, dan 1 serta Penyerahan Beasiswa Pendidikan', 
        category: 'Al-Islam & Kemuhammadiyahan', 
        date: '20 November 2026', 
        image: '',
        excerpt: 'Sebanyak 85 siswa mengikuti prosesi wisuda tahfidz yang dihadiri oleh Pimpinan Daerah Muhammadiyah (PDM) Kabupaten Kampar dan wali murid.',
        content: '<p>Sebagai wujud komitmen mencetak generasi Qur\'ani, SMP Muhammadiyah Bangkinang Kota menyelenggarakan Wisuda Tahfidz angkatan ke-9 di Aula Utama Sekolah.</p><p>Acara ini turut dihadiri oleh Ketua Pimpinan Daerah Muhammadiyah (PDM) Kabupaten Kampar dan Majelis Dikdasmen.</p>'
    }
];

let currentFilter = 'ALL';
