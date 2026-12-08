// Student Dashboard Interactions
function toggleBiodataForm() {
    const form = document.getElementById('form-lengkapi-biodata');
    const label = document.getElementById('text-toggle-biodata');
    if (form.classList.contains('hidden')) {
        form.classList.remove('hidden');
        label.innerText = 'Tutup Form';
    } else {
        form.classList.add('hidden');
        label.innerText = 'Edit Data Diri';
    }
}

function handleSaveBiodata(e) {
    e.preventDefault();
    const nama = document.getElementById('bio-nama').value;
    const nik = document.getElementById('bio-nik').value;
    const nisn = document.getElementById('bio-nisn').value;
    const jk = document.getElementById('bio-jk').value;
    const tempat = document.getElementById('bio-tempat-lahir').value;
    const tglRaw = document.getElementById('bio-tgl-lahir').value;
    const sekolah = document.getElementById('bio-sekolah').value;
    const ayah = document.getElementById('bio-ayah').value;
    const ibu = document.getElementById('bio-ibu').value;
    const wa = document.getElementById('bio-wa').value;
    const alamat = document.getElementById('bio-alamat').value;

    // Format tanggal lahir
    let tglFormatted = tglRaw;
    if (tglRaw) {
        const dateObj = new Date(tglRaw);
        tglFormatted = dateObj.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
    }

    // Perbarui tampilan ringkasan biodata
    document.getElementById('disp-nama-nik').innerText = `${nama} (${nik})`;
    document.getElementById('disp-nisn-jk').innerText = `${nisn} • ${jk}`;
    document.getElementById('disp-ttl').innerText = `${tempat}, ${tglFormatted}`;
    document.getElementById('disp-sekolah').innerText = sekolah;
    document.getElementById('disp-ortu').innerText = `${ayah} & ${ibu}`;
    document.getElementById('disp-wa').innerText = wa;
    document.getElementById('disp-alamat').innerText = alamat;

    // Sinkronisasi ke data pendaftar di Admin Filament
    const studentIdx = pendaftarData.findIndex(s => s.id === 'PPDB-2026-0042');
    if (studentIdx !== -1) {
        pendaftarData[studentIdx].nama = nama;
        pendaftarData[studentIdx].nisn = nisn;
        pendaftarData[studentIdx].sekolah = sekolah;
    }

    // Tutup form setelah disimpan dan tampilkan notifikasi
    document.getElementById('form-lengkapi-biodata').classList.add('hidden');
    document.getElementById('text-toggle-biodata').innerText = 'Edit Data Diri';
    showToast('Data diri calon peserta didik berhasil disimpan & diperbarui!');
}

function simulateUpload(btn, docName) {
    showToast(`Memilih file baru untuk ${docName}...`);
}

function uploadSertifikat(btn) {
    btn.innerHTML = '<i class="fa-solid fa-check mr-1"></i> Terunggah';
    btn.className = 'px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold transition';
    document.getElementById('status-sertifikat').innerHTML = '<i class="fa-solid fa-check mr-1"></i>Sertifikat_Tahfidz_3Juz.pdf • Menunggu Cek';
    document.getElementById('status-sertifikat').className = 'text-xs text-emerald-700 font-medium';

    // Update progress bar to 100%
    document.getElementById('siswa-progress-bar').style.width = '100%';
    document.getElementById('siswa-progress-text').innerText = '100% Lengkap';
    showToast('Sertifikat Tahfidz berhasil diunggah! Kelengkapan berkas mencapai 100%.');
}
