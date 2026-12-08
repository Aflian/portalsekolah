// Kelulusan Modal Logic
function openKelulusanModal(noDaftar) {
    if (noDaftar) {
        document.getElementById('input-cek-kelulusan').value = noDaftar;
    }
    document.getElementById('modal-kelulusan').classList.remove('hidden');
}

function prosesCekKelulusan() {
    const val = document.getElementById('input-cek-kelulusan').value.trim();
    const box = document.getElementById('hasil-kelulusan-box');
    if (!val) {
        showToast('Masukkan nomor pendaftaran terlebih dahulu.');
        return;
    }
    box.classList.remove('hidden');
    showToast(`Menampilkan hasil seleksi untuk ${val}`);
}
