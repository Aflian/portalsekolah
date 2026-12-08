// 2C. Data Galeri Kegiatan & Direktori GTK (Publik + CMS)
let galleryItems = [
    {
        title: 'Wisuda Tahfidz Al-Qur\'an Angkatan IX',
        category: 'Tahfidz & Belajar',
        type: 'Foto',
        img: 'https://placehold.co/600x420/006837/FDB913?text=Wisuda+Tahfidz+SMPM'
    },
    {
        title: 'Perkemahan Ceria Pandu Hizbul Wathan',
        category: 'Hizbul Wathan',
        type: 'Video Dokumentasi',
        img: 'https://placehold.co/600x420/004D29/FFFFFF?text=Perkemahan+Hizbul+Wathan'
    },
    {
        title: 'Kejuaraan Daerah Tapak Suci Kab. Kampar',
        category: 'Tapak Suci',
        type: 'Foto',
        img: 'https://placehold.co/600x420/991B1B/FDB913?text=Juara+Tapak+Suci+SMPM'
    },
    {
        title: 'Pembelajaran Digital & Lab Komputer',
        category: 'Tahfidz & Belajar',
        type: 'Foto',
        img: 'https://placehold.co/600x420/047857/FDB913?text=Lab+Komputer+%26+ICT'
    }
];

let activeGalleryFilter = 'Semua';

function filterPublicGallery(cat) {
    activeGalleryFilter = cat;
    document.querySelectorAll('.gal-filter-btn').forEach(btn => {
        if (btn.innerText === cat) {
            btn.className = 'gal-filter-btn px-3 py-1.5 rounded-full text-xs font-bold bg-muh-green text-white shadow-sm';
        } else {
            btn.className = 'gal-filter-btn px-3 py-1.5 rounded-full text-xs font-bold bg-white text-slate-600 border border-slate-200 hover:border-muh-green';
        }
    });
    renderGallerySections();
}

function renderGallerySections() {
    const pubGrid = document.getElementById('public-gallery-grid');
    const admList = document.getElementById('admin-gallery-list');

    const filtered = activeGalleryFilter === 'Semua'
        ? galleryItems
        : galleryItems.filter(g => g.category === activeGalleryFilter);

    if (pubGrid) {
        pubGrid.innerHTML = filtered.map(item => `
            <div class="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition group">
                <div class="relative h-44 bg-slate-900 overflow-hidden">
                    <img src="${item.img}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
                    <span class="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-muh-gold text-muh-dark text-[10px] font-extrabold shadow">${item.category}</span>
                    ${item.type.includes('Video') ? `<div class="absolute inset-0 flex items-center justify-center bg-black/30"><div class="w-10 h-10 rounded-full bg-white/90 text-muh-green flex items-center justify-center shadow-lg"><i class="fa-solid fa-play ml-0.5"></i></div></div>` : ''}
                </div>
                <div class="p-4">
                    <div class="text-[11px] text-muh-green font-bold mb-1">${item.type}</div>
                    <h4 class="font-bold text-slate-900 text-xs sm:text-sm line-clamp-2">${item.title}</h4>
                </div>
            </div>
        `).join('');
    }

    if (admList) {
        admList.innerHTML = galleryItems.map((item, idx) => `
            <div class="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                <img src="${item.img}" alt="${item.title}" class="w-full h-28 object-cover">
                <div class="p-3">
                    <span class="text-[10px] font-bold text-muh-green">${item.category}</span>
                    <div class="font-bold text-slate-900 truncate mt-0.5">${item.title}</div>
                    <button onclick="deleteGalleryItem(${idx})" class="mt-2 text-[11px] font-bold text-rose-600 hover:underline">Hapus</button>
                </div>
            </div>
        `).join('');
    }
}

function handleAddGalleryItem(e) {
    e.preventDefault();
    const title = document.getElementById('gal-input-title').value;
    const category = document.getElementById('gal-input-cat').value;
    const img = document.getElementById('gal-input-url').value;
    galleryItems.unshift({ title, category, type: 'Foto Kegiatan', img });
    renderGallerySections();
    e.target.reset();
    showToast(`Dokumentasi "${title}" berhasil ditambahkan ke Galeri!`);
}

function deleteGalleryItem(idx) {
    galleryItems.splice(idx, 1);
    renderGallerySections();
    showToast('Item galeri dihapus.');
}

let gtkList = [
    { name: 'H. Syamsul Bahri, S.Pd., M.M.', role: 'Kepala Sekolah', bio: 'NBM. 892104 • Manajemen Pendidikan', initials: 'SB' },
    { name: 'Dra. Hj. Ratna Dewi', role: 'Wakil Kepala Bidang Kurikulum', bio: 'NBM. 910442 • Pendidik Senior', initials: 'RD' },
    { name: 'Ust. Muhammad Iqbal, Lc.', role: 'Koordinator Tahfidz & AIK', bio: 'Hafidz 30 Juz • Alumni Timur Tengah', initials: 'MI' },
    { name: 'Ust. Hendra Wijaya, S.Pd.', role: 'Pembina Kesiswaan, HW & Tapak Suci', bio: 'Kader Muhammadiyah Kampar', initials: 'HW' }
];

function renderGtkSections() {
    const pubGtk = document.getElementById('public-gtk-grid');
    const admGtk = document.getElementById('admin-gtk-list');

    if (pubGtk) {
        pubGtk.innerHTML = gtkList.map(g => `
            <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:border-muh-green transition text-center">
                <div class="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-muh-green to-muh-dark text-muh-gold flex items-center justify-center font-display font-extrabold text-xl shadow-md border-2 border-muh-gold/40 mb-4">
                    ${g.initials}
                </div>
                <h4 class="font-bold text-slate-900 text-sm">${g.name}</h4>
                <div class="mt-1 inline-block px-2.5 py-0.5 rounded-full bg-muh-light text-muh-green text-[11px] font-bold">${g.role}</div>
                <p class="text-xs text-slate-500 mt-2.5">${g.bio}</p>
            </div>
        `).join('');
    }

    if (admGtk) {
        admGtk.innerHTML = gtkList.map((g, idx) => `
            <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
                <div>
                    <div class="font-bold text-slate-900">${g.name}</div>
                    <div class="text-[11px] text-muh-green font-semibold mt-0.5">${g.role}</div>
                    <div class="text-[11px] text-slate-500 mt-1">${g.bio}</div>
                </div>
                <button onclick="deleteGtkItem(${idx})" class="mt-2.5 self-start text-[11px] font-bold text-rose-600 hover:underline">Hapus</button>
            </div>
        `).join('');
    }
}

function handleAddGtkItem(e) {
    e.preventDefault();
    const name = document.getElementById('gtk-input-name').value;
    const role = document.getElementById('gtk-input-role').value;
    const bio = document.getElementById('gtk-input-bio').value;
    const clean = name.replace(/^(Ust\.|Usth\.|Drs\.|Dra\.|H\.|Hj\.)\s*/i, '');
    const parts = clean.split(' ').filter(Boolean);
    const initials = parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : clean.substring(0, 2).toUpperCase();

    gtkList.push({ name, role, bio, initials });
    renderGtkSections();
    e.target.reset();
    showToast(`Profil GTK "${name}" berhasil ditambahkan!`);
}

function deleteGtkItem(idx) {
    gtkList.splice(idx, 1);
    renderGtkSections();
    showToast('Profil GTK dihapus.');
}
