// =====================================================================
// ADMIN FILAMENT: TAB NAVIGATION & VERIFIKASI PENDAFTAR + PEMBAYARAN
// =====================================================================
function switchAdminSubTab(tab) {
    const sections = ['pendaftar', 'laporan', 'gelombang', 'users', 'pembayaran', 'cms', 'galeri-cms', 'landing', 'profil-admin'];
    sections.forEach(s => {
        document.getElementById('admin-section-' + s).classList.add('hidden');
        const nav = document.getElementById('admin-nav-' + s);
        nav.className = 'admin-nav-btn w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 transition';
    });

    document.getElementById('admin-section-' + tab).classList.remove('hidden');
    const activeNav = document.getElementById('admin-nav-' + tab);
    activeNav.className = 'admin-nav-btn w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold bg-muh-light text-muh-green transition';

    if (tab === 'pendaftar') {
        document.getElementById('admin-breadcrumb').innerText = 'Data Pendaftar PPDB';
        document.getElementById('admin-page-title').innerText = 'Manajemen Pendaftar & Seleksi Mandiri';
        renderPendaftarTable();
    } else if (tab === 'laporan') {
        document.getElementById('admin-breadcrumb').innerText = 'Laporan & Grafik PPDB';
        document.getElementById('admin-page-title').innerText = 'Laporan Rekapitulasi & Statistik Pendaftar';
    } else if (tab === 'gelombang') {
        document.getElementById('admin-breadcrumb').innerText = 'Manajemen Gelombang PPDB';
        document.getElementById('admin-page-title').innerText = 'Pengaturan Gelombang & Jadwal PPDB';
        renderAdminGelombangTable();
        syncPpdbAvailabilityUI();
    } else if (tab === 'users') {
        document.getElementById('admin-breadcrumb').innerText = 'Manajemen User (Peserta)';
        document.getElementById('admin-page-title').innerText = 'Manajemen Akun User / Calon Peserta Didik';
        renderAdminUsersTable();
    } else if (tab === 'pembayaran') {
        document.getElementById('admin-breadcrumb').innerText = 'Metode Pembayaran';
        document.getElementById('admin-page-title').innerText = 'Pengaturan Rekening & Pembayaran PPDB';
        renderAdminPaymentMethods();
    } else if (tab === 'cms') {
        document.getElementById('admin-breadcrumb').innerText = 'Berita & Artikel CMS';
        document.getElementById('admin-page-title').innerText = 'Manajemen Konten Website Sekolah (CMS)';
        renderAdminCmsList();
        renderCategoryControls();
    } else if (tab === 'galeri-cms') {
        document.getElementById('admin-breadcrumb').innerText = 'Galeri & Direktori GTK';
        document.getElementById('admin-page-title').innerText = 'Manajemen Galeri Kegiatan & Profil Guru';
        renderGallerySections();
        renderGtkSections();
    } else if (tab === 'landing') {
        document.getElementById('admin-breadcrumb').innerText = 'Setting Landing Page';
        document.getElementById('admin-page-title').innerText = 'Pengaturan Tampilan Landing Page (Beranda)';
    } else if (tab === 'profil-admin') {
        document.getElementById('admin-breadcrumb').innerText = 'Update Data Admin';
        document.getElementById('admin-page-title').innerText = 'Pengaturan Profil & Akun Administrator';
    }
}
