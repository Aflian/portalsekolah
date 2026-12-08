function previewLandingHeroFile(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('lp-preview-hero-img').src = e.target.result;
            document.getElementById('lp-hero-url').value = e.target.result;
        };
        reader.readAsDataURL(input.files[0]);
    }
}

function handleSaveLandingPage(e) {
    e.preventDefault();
    const bgUrl = document.getElementById('lp-hero-url').value.trim();
    const prefix = document.getElementById('lp-hero-title-prefix').value.trim();
    const gold = document.getElementById('lp-hero-title-gold').value.trim();
    const suffix = document.getElementById('lp-hero-title-suffix').value.trim();
    const desc = document.getElementById('lp-hero-desc').value.trim();

    const statSiswa = document.getElementById('lp-stat-siswa').value.trim();
    const statGuru = document.getElementById('lp-stat-guru').value.trim();
    const statPrestasi = document.getElementById('lp-stat-prestasi').value.trim();
    const statTahfidz = document.getElementById('lp-stat-tahfidz').value.trim();

    const alamat = document.getElementById('lp-footer-alamat').value.trim();
    const email = document.getElementById('lp-footer-email').value.trim();
    const wa = document.getElementById('lp-footer-wa').value.trim();

    // Terapkan ke Hero Beranda
    if (bgUrl) {
        document.getElementById('hero-bg-image').src = bgUrl;
    }
    document.getElementById('hero-main-title').innerHTML = `${prefix} <span class="text-muh-gold">${gold}</span> ${suffix}`;
    document.getElementById('hero-main-desc').innerText = desc;

    // Terapkan ke Statistik Beranda
    document.getElementById('stat-disp-siswa').innerText = statSiswa;
    document.getElementById('stat-disp-guru').innerText = statGuru;
    document.getElementById('stat-disp-prestasi').innerText = statPrestasi;
    document.getElementById('stat-disp-tahfidz').innerText = statTahfidz;

    // Terapkan ke Footer Beranda
    document.getElementById('footer-disp-alamat').innerText = alamat;
    document.getElementById('footer-disp-email').innerText = email;
    document.getElementById('footer-disp-wa').innerText = wa;

    showToast('Pengaturan Landing Page berhasil disimpan dan diterapkan ke halaman Beranda!');
}

function handleUpdateAdminProfile(e) {
    e.preventDefault();
    const name = document.getElementById('adm-input-name').value.trim();
    const nbm = document.getElementById('adm-input-nbm').value.trim();
    const role = document.getElementById('adm-input-role').value;
    const wa = document.getElementById('adm-input-wa').value.trim();
    const email = document.getElementById('adm-input-email').value.trim();
    const pass = document.getElementById('adm-input-pass').value;
    const passConfirm = document.getElementById('adm-input-pass-confirm').value;

    if (pass && pass !== passConfirm) {
        showToast('Konfirmasi kata sandi baru tidak cocok!');
        return;
    }

    // Generate 2-letter initials from name (ignoring common prefixes like Ust./Usth.)
    const cleanName = name.replace(/^(Ust\.|Usth\.|Drs\.|H\.|Hj\.)\s*/i, '');
    const parts = cleanName.split(' ').filter(Boolean);
    const initials = parts.length >= 2 
        ? (parts[0][0] + parts[1][0]).toUpperCase() 
        : cleanName.substring(0, 2).toUpperCase();

    // Update Sidebar & Profile Card
    document.getElementById('sidebar-admin-name').innerText = name;
    document.getElementById('sidebar-admin-role').innerText = role;
    document.getElementById('sidebar-admin-initials').innerText = initials;

    document.getElementById('card-admin-name').innerText = name;
    document.getElementById('card-admin-role').innerText = role;
    document.getElementById('card-admin-initials').innerText = initials;
    document.getElementById('card-admin-nbm').innerText = nbm;
    document.getElementById('card-admin-email').innerText = email;
    document.getElementById('card-admin-wa').innerText = wa;

    document.getElementById('adm-input-pass').value = '';
    document.getElementById('adm-input-pass-confirm').value = '';

    showToast(pass 
        ? 'Profil admin dan kata sandi baru berhasil diperbarui!' 
        : 'Data profil administrator berhasil diperbarui!');
}
