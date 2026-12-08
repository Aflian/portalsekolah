// 1A. Data Gelombang PPDB (Mengontrol tampil/hilangnya fitur Login & Daftar)
let gelombangData = [
    {
        id: 'GLB-1',
        nama: 'Gelombang I (Tahfidz, Prestasi & Reguler)',
        periode: '01 Des 2026 - 12 Feb 2027',
        kuota: 120,
        terisi: 112,
        jadwalTes: 'Sabtu, 14 Feb 2027',
        active: true
    },
    {
        id: 'GLB-2',
        nama: 'Gelombang II (Jalur Reguler)',
        periode: '15 Feb 2027 - 30 Apr 2027',
        kuota: 80,
        terisi: 0,
        jadwalTes: 'Sabtu, 02 Mei 2027',
        active: false
    }
];

function isPpdbActive() {
    return gelombangData.some(g => g.active);
}

function syncPpdbAvailabilityUI() {
    const activeWave = gelombangData.find(g => g.active);
    const active = Boolean(activeWave);

    // 1. Toggle Top Prototype Bar Login & Daftar Tab
    const tabAuth = document.getElementById('tab-auth');
    if (tabAuth) tabAuth.classList.toggle('hidden', !active);

    // 2. Toggle Navbar Daftar PPDB Button
    const navDaftar = document.getElementById('nav-btn-daftar-ppdb');
    if (navDaftar) navDaftar.classList.toggle('hidden', !active);

    // 3. Toggle Hero Daftar Button, Badge & Closed Notice
    const heroDaftar = document.getElementById('hero-btn-daftar-ppdb');
    const heroBadge = document.getElementById('hero-ppdb-badge');
    const heroBadgeText = document.getElementById('hero-ppdb-badge-text');
    const heroClosedNotice = document.getElementById('hero-ppdb-closed-notice');

    if (heroDaftar) heroDaftar.classList.toggle('hidden', !active);
    if (heroClosedNotice) heroClosedNotice.classList.toggle('hidden', active);
    if (heroBadge && heroBadgeText) {
        if (active) {
            heroBadge.className = 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-muh-gold/40 backdrop-blur-sm text-xs sm:text-sm font-semibold text-muh-gold';
            heroBadgeText.innerText = `SPMB / PPDB Tahun Ajaran 2026/2027 • ${activeWave.nama} Dibuka!`;
        } else {
            heroBadge.className = 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/20 border border-rose-400/40 backdrop-blur-sm text-xs sm:text-sm font-semibold text-rose-200';
            heroBadgeText.innerText = 'SPMB / PPDB Tahun Ajaran 2026/2027 • Pendaftaran Ditutup';
        }
    }

    // 4. Toggle Footer & Article Page Daftar/Login Buttons
    const footerLogin = document.getElementById('footer-btn-login-siswa');
    const articleDaftar = document.getElementById('article-btn-daftar-ppdb');
    const articlePromo = document.getElementById('article-sidebar-promo');
    if (footerLogin) footerLogin.classList.toggle('hidden', !active);
    if (articleDaftar) articleDaftar.classList.toggle('hidden', !active);
    if (articlePromo) articlePromo.classList.toggle('hidden', !active);

    // 5. Update Admin Sidebar Badge & Alert Box
    const sidebarBadge = document.getElementById('admin-gelombang-status-badge');
    if (sidebarBadge) {
        sidebarBadge.innerText = active ? 'Aktif' : 'Nonaktif';
        sidebarBadge.className = active 
            ? 'px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-[10px]' 
            : 'px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 text-[10px]';
    }

    const alertBox = document.getElementById('gelombang-portal-alert');
    const alertTitle = document.getElementById('gelombang-alert-title');
    const alertDesc = document.getElementById('gelombang-alert-desc');
    if (alertBox && alertTitle && alertDesc) {
        if (active) {
            alertBox.className = 'mx-5 mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs';
            alertTitle.className = 'font-bold text-emerald-900';
            alertTitle.innerText = 'Portal PPDB & Login Peserta: AKTIF';
            alertDesc.className = 'text-emerald-700 mt-0.5';
            alertDesc.innerHTML = `Gelombang aktif saat ini: <strong>${activeWave.nama}</strong>. Fitur Login & Daftar tampil di portal.`;
        } else {
            alertBox.className = 'mx-5 mt-5 p-4 rounded-xl bg-rose-50 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs';
            alertTitle.className = 'font-bold text-rose-900';
            alertTitle.innerText = 'Portal PPDB Tidak Aktif — Fitur Login Peserta Dihapus';
            alertDesc.className = 'text-rose-700 mt-0.5';
            alertDesc.innerHTML = 'Tidak ada gelombang PPDB yang aktif. Seluruh tombol <strong>Login & Daftar Siswa</strong> pada website otomatis disembunyikan.';
        }
    }
}

function renderAdminGelombangTable() {
    const tbody = document.getElementById('admin-gelombang-table-body');
    if (!tbody) return;

    tbody.innerHTML = gelombangData.map(g => `
        <tr class="hover:bg-slate-50/80 transition">
            <td class="py-3.5 px-4 font-bold text-slate-900">${g.nama}</td>
            <td class="py-3.5 px-4 text-slate-600">${g.periode}</td>
            <td class="py-3.5 px-4 font-semibold text-slate-700">${g.terisi} / ${g.kuota} Siswa</td>
            <td class="py-3.5 px-4 text-slate-600">${g.jadwalTes}</td>
            <td class="py-3.5 px-4">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${g.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}">
                    ${g.active ? 'Aktif' : 'Tidak Aktif'}
                </span>
            </td>
            <td class="py-3.5 px-4 text-right space-x-1.5">
                <button onclick="toggleGelombangStatus('${g.id}')" class="px-3 py-1.5 rounded-lg border font-bold text-[11px] transition ${g.active ? 'border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700' : 'border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700'}">
                    ${g.active ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
            </td>
        </tr>
    `).join('');
}

function toggleGelombangStatus(id) {
    const idx = gelombangData.findIndex(g => g.id === id);
    if (idx !== -1) {
        const newState = !gelombangData[idx].active;
        // Jika diaktifkan, nonaktifkan gelombang lain agar 1 gelombang utama aktif
        if (newState) {
            gelombangData.forEach(g => g.active = false);
        }
        gelombangData[idx].active = newState;
        renderAdminGelombangTable();
        syncPpdbAvailabilityUI();
        showToast(isPpdbActive() 
            ? `Gelombang "${gelombangData[idx].nama}" diaktifkan. Fitur Login & Daftar PPDB ditampilkan.` 
            : 'Gelombang PPDB dinonaktifkan. Fitur Login & Daftar PPDB otomatis dihapus dari portal.');
    }
}

function nonaktifkanSemuaGelombang() {
    gelombangData.forEach(g => g.active = false);
    renderAdminGelombangTable();
    syncPpdbAvailabilityUI();
    showToast('Semua gelombang PPDB dinonaktifkan. Fitur Login & Daftar siswa telah dihapus dari halaman publik.');
}

function openAddGelombangModal() {
    document.getElementById('modal-add-gelombang').classList.remove('hidden');
}

function handleAddGelombang(e) {
    e.preventDefault();
    const nama = document.getElementById('glb-nama').value;
    const periode = document.getElementById('glb-periode').value;
    const kuota = parseInt(document.getElementById('glb-kuota').value, 10) || 60;
    const jadwalTes = document.getElementById('glb-tes').value;
    const active = document.getElementById('glb-aktif').checked;

    if (active) {
        gelombangData.forEach(g => g.active = false);
    }

    gelombangData.push({
        id: 'GLB-' + Date.now(),
        nama,
        periode,
        kuota,
        terisi: 0,
        jadwalTes,
        active
    });

    renderAdminGelombangTable();
    syncPpdbAvailabilityUI();
    closeModal('modal-add-gelombang');
    e.target.reset();
    showToast(`Gelombang "${nama}" berhasil ditambahkan!`);
}
