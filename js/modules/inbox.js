// 2B. Data Notifikasi / Log Pesan Panitia untuk Dashboard Siswa
let studentInboxMessages = [
    {
        sender: 'Panitia Verifikasi PPDB',
        time: 'Hari ini, 10:15 WIB',
        type: 'info',
        text: 'Berkas KK, Akta Kelahiran, dan Rapor SD telah diverifikasi lengkap. Silakan selesaikan pembayaran biaya seleksi.'
    },
    {
        sender: 'Koordinator Tahfidz SMPM',
        time: 'Kemarin, 14:30 WIB',
        type: 'gold',
        text: 'Jadwal Tes Baca & Hafalan Al-Qur\'an Jalur Tahfidz dilaksanakan Sabtu pukul 08.30 WIB di Ruang Tahfidz.'
    }
];

function renderStudentInbox() {
    const listEl = document.getElementById('siswa-inbox-list');
    const badgeEl = document.getElementById('siswa-inbox-badge');
    if (!listEl) return;
    if (badgeEl) badgeEl.innerText = `${studentInboxMessages.length} Pesan`;

    listEl.innerHTML = studentInboxMessages.map(msg => `
        <div class="p-3 rounded-xl border ${msg.type === 'warning' ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-200'}">
            <div class="flex items-center justify-between gap-2 mb-1">
                <span class="font-bold text-slate-900 text-[11px]">${msg.sender}</span>
                <span class="text-[10px] text-slate-400">${msg.time}</span>
            </div>
            <p class="text-[11px] text-slate-600 leading-relaxed">${msg.text}</p>
        </div>
    `).join('');
}
