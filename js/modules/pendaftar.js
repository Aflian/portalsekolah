function renderPendaftarTable() {
    const tbody = document.getElementById('pendaftar-table-body');
    const query = document.getElementById('search-pendaftar').value.toLowerCase();
    tbody.innerHTML = '';

    const filtered = pendaftarData.filter(item => {
        const matchStatus = currentFilter === 'ALL' || item.status === currentFilter;
        const matchQuery = item.nama.toLowerCase().includes(query) || item.nisn.includes(query) || item.id.toLowerCase().includes(query);
        return matchStatus && matchQuery;
    });

    filtered.forEach((siswa) => {
        const isLulus = siswa.status === 'Lulus Seleksi';
        const badgeClass = isLulus 
            ? 'bg-emerald-100 text-emerald-800 border-emerald-200' 
            : 'bg-amber-100 text-amber-800 border-amber-200';

        let payBadgeClass = 'bg-slate-100 text-slate-600';
        if (siswa.paymentStatus === 'Lunas') payBadgeClass = 'bg-emerald-100 text-emerald-800';
        if (siswa.paymentStatus === 'Menunggu Verifikasi') payBadgeClass = 'bg-sky-100 text-sky-800';

        const tr = document.createElement('tr');
        tr.className = 'hover:bg-slate-50/80 transition';
        tr.innerHTML = `
            <td class="py-3.5 px-4">
                <div class="font-bold text-slate-900">${siswa.nama}</div>
                <div class="text-[11px] text-slate-500">${siswa.id} • ${siswa.sekolah}</div>
            </td>
            <td class="py-3.5 px-4">
                <span class="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-semibold text-[11px]">${siswa.jalur}</span>
            </td>
            <td class="py-3.5 px-4">
                <div class="font-bold text-slate-800">TPA: ${siswa.nilaiTPA}</div>
                <div class="text-[11px] text-muh-green font-medium">${siswa.nilaiQuran}</div>
            </td>
            <td class="py-3.5 px-4">
                <span class="px-2.5 py-1 rounded-full font-bold text-[11px] ${payBadgeClass}">${siswa.paymentStatus}</span>
            </td>
            <td class="py-3.5 px-4">
                <span class="px-2.5 py-1 rounded-full border font-bold text-[11px] ${badgeClass}">${siswa.status}</span>
            </td>
            <td class="py-3.5 px-4 text-right space-x-1">
                <button onclick="sendWhatsAppTemplate('${siswa.id}')" title="Kirim Broadcast WA Template" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 font-bold text-[11px] transition">
                    <i class="fa-brands fa-whatsapp"></i>
                </button>
                <button onclick="openDetailSiswa('${siswa.id}')" class="px-3 py-1.5 rounded-lg bg-muh-light hover:bg-muh-green hover:text-white text-muh-green font-bold text-[11px] transition">
                    <i class="fa-solid fa-pen-to-square mr-1"></i> Nilai & Verifikasi
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function sendWhatsAppTemplate(id) {
    const siswa = pendaftarData.find(s => s.id === id);
    if (!siswa) return;

    let message = '';
    if (siswa.status === 'Lulus Seleksi') {
        message = `Assalamu'alaikum Wr. Wb.\nYth. Orang Tua/Wali dari *${siswa.nama}* (${siswa.id}),\n\nSelamat! Putra/Putri Bapak/Ibu dinyatakan *LULUS SELEKSI MANDIRI* PPDB SMP Muhammadiyah Bangkinang Kota TA 2026/2027 (Jalur ${siswa.jalur}).\nSilakan melakukan daftar ulang di sekretariat sekolah.\n\nWassalamu'alaikum Wr. Wb.\n_Panitia PPDB SMPM Bangkinang Kota_`;
    } else {
        message = `Assalamu'alaikum Wr. Wb.\nYth. Orang Tua/Wali dari *${siswa.nama}* (${siswa.id}),\n\nMenginformasikan bahwa berkas pendaftaran / bukti pembayaran PPDB SMP Muhammadiyah Bangkinang Kota sedang dalam tahap verifikasi panitia. Mohon pastikan seluruh berkas telah lengkap.\n\nWassalamu'alaikum Wr. Wb.\n_Panitia PPDB SMPM Bangkinang Kota_`;
    }

    if (siswa.id === 'PPDB-2026-0042') {
        studentInboxMessages.unshift({
            sender: 'Broadcast Panitia PPDB (WA)',
            time: 'Baru saja',
            type: siswa.status === 'Lulus Seleksi' ? 'info' : 'warning',
            text: message.replace(/\*/g, '')
        });
        renderStudentInbox();
    }

    const waUrl = `https://wa.me/${siswa.wa || '6281276543210'}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    showToast(`Membuka WhatsApp Template resmi untuk ${siswa.nama}...`);
}

function openDetailSiswa(id) {
    const siswa = pendaftarData.find(s => s.id === id);
    if (!siswa) return;

    const receiptSection = siswa.paymentReceiptImg 
        ? `<div class="mt-2">
                <img src="${siswa.paymentReceiptImg}" alt="Bukti Pembayaran" class="w-full h-36 object-cover rounded-xl border border-slate-300">
           </div>`
        : `<div class="p-3 rounded-xl bg-amber-50 text-amber-800 text-xs mt-2">Calon siswa belum mengunggah bukti transfer.</div>`;

    const content = document.getElementById('modal-detail-content');
    content.innerHTML = `
        <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
            <div class="flex justify-between">
                <span class="text-slate-500">No. Pendaftaran / Nama:</span>
                <span class="font-bold text-slate-900">${siswa.id} — ${siswa.nama}</span>
            </div>
            <div class="pt-2 border-t border-slate-200">
                <div class="flex justify-between items-center">
                    <span class="font-bold text-slate-800">Status Pembayaran (${siswa.paymentMethod}):</span>
                    <span class="px-2 py-0.5 rounded bg-sky-100 text-sky-800 font-bold">${siswa.paymentStatus}</span>
                </div>
                <div class="text-[11px] text-slate-500 mt-0.5">Pengirim: <strong>${siswa.paymentSender}</strong> (${siswa.paymentAmount})</div>
                ${receiptSection}
            </div>
        </div>

        <!-- Input Nilai Tes Seleksi Mandiri (TPA & Baca Al-Qur'an) -->
        <div class="p-4 rounded-xl bg-muh-light/50 border border-muh-green/25 space-y-3">
            <div class="font-bold text-muh-dark text-xs flex items-center gap-1.5">
                <i class="fa-solid fa-pen-ruler text-muh-green"></i> Input Nilai Tes Seleksi Mandiri
            </div>
            <div class="grid grid-cols-2 gap-3">
                <div>
                    <label class="block text-[11px] font-bold text-slate-700 mb-1">Skor Tes TPA (0-100)</label>
                    <input type="number" id="input-score-tpa" min="0" max="100" value="${siswa.nilaiTPA}" class="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-bold text-slate-900 outline-none focus:ring-2 focus:ring-muh-green">
                </div>
                <div>
                    <label class="block text-[11px] font-bold text-slate-700 mb-1">Predikat Baca Al-Qur'an</label>
                    <select id="input-score-quran" class="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-muh-green">
                        <option value="Mumtaz (Juz 30 & 29)" ${siswa.nilaiQuran.includes('Mumtaz') ? 'selected' : ''}>Mumtaz (Sangat Baik / Tahfidz)</option>
                        <option value="Jayyid Jiddan" ${siswa.nilaiQuran === 'Jayyid Jiddan' ? 'selected' : ''}>Jayyid Jiddan (Baik Sekali)</option>
                        <option value="Jayyid" ${siswa.nilaiQuran === 'Jayyid' ? 'selected' : ''}>Jayyid (Baik / Lancar)</option>
                        <option value="Maqbul (Bimbingan Tahsin)" ${siswa.nilaiQuran.includes('Maqbul') ? 'selected' : ''}>Maqbul (Perlu Tahsin)</option>
                    </select>
                </div>
            </div>
            <button type="button" onclick="saveExamScores('${siswa.id}')" class="w-full py-2 rounded-xl bg-muh-gold hover:bg-muh-amber text-muh-dark font-bold text-xs transition">
                <i class="fa-solid fa-floppy-disk mr-1"></i> Simpan Nilai TPA & Al-Qur'an
            </button>
        </div>

        <div class="space-y-2">
            <label class="block font-bold text-slate-700 text-xs">1. Verifikasi Bukti Pembayaran:</label>
            <div class="grid grid-cols-2 gap-2">
                <button onclick="updatePaymentVerification('${siswa.id}', 'Lunas')" class="py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition">
                    <i class="fa-solid fa-check-double mr-1"></i> Verifikasi Lunas
                </button>
                <button onclick="updatePaymentVerification('${siswa.id}', 'Ditolak / Ulangi')" class="py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold text-xs transition">
                    <i class="fa-solid fa-xmark mr-1"></i> Tolak Bukti
                </button>
            </div>
        </div>

        <div class="space-y-2 pt-2 border-t border-slate-100">
            <label class="block font-bold text-slate-700 text-xs">2. Keputusan Kelulusan & Kirim WhatsApp:</label>
            <div class="grid grid-cols-3 gap-2">
                <button onclick="updateStatusSiswa('${siswa.id}', 'Lulus Seleksi')" class="py-2 rounded-xl bg-muh-green hover:bg-muh-dark text-white font-bold text-xs transition">
                    <i class="fa-solid fa-award mr-1"></i> Lulus
                </button>
                <button onclick="updateStatusSiswa('${siswa.id}', 'Menunggu Verifikasi')" class="py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold text-xs transition">
                    <i class="fa-solid fa-clock mr-1"></i> Pending
                </button>
                <button onclick="sendWhatsAppTemplate('${siswa.id}')" class="py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition">
                    <i class="fa-brands fa-whatsapp mr-1"></i> Kirim WA
                </button>
            </div>
        </div>
    `;
    document.getElementById('modal-detail-siswa').classList.remove('hidden');
}

function saveExamScores(id) {
    const idx = pendaftarData.findIndex(s => s.id === id);
    if (idx !== -1) {
        const tpa = parseInt(document.getElementById('input-score-tpa').value, 10) || 0;
        const quran = document.getElementById('input-score-quran').value;
        pendaftarData[idx].nilaiTPA = tpa;
        pendaftarData[idx].nilaiQuran = quran;
        renderPendaftarTable();
        showToast(`Nilai TPA (${tpa}) & Al-Qur'an (${quran}) untuk ${pendaftarData[idx].nama} tersimpan!`);
    }
}


function filterPendaftar(status) {
    currentFilter = status;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if ((status === 'ALL' && btn.innerText === 'Semua') || btn.innerText === status) {
            btn.className = 'filter-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-muh-green text-white';
        } else {
            btn.className = 'filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200';
        }
    });
    renderPendaftarTable();
}

function updateStatusSiswa(id, newStatus) {
    const idx = pendaftarData.findIndex(s => s.id === id);
    if (idx !== -1) {
        pendaftarData[idx].status = newStatus;
        renderPendaftarTable();
        closeModal('modal-detail-siswa');
        showToast(`Status ${pendaftarData[idx].nama} diperbarui menjadi: ${newStatus}`);
    }
}
