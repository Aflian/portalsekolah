// =====================================================================
// ADMIN FILAMENT: MANAJEMEN USER (PESERTA)
// =====================================================================
function renderAdminUsersTable() {
    const tbody = document.getElementById('admin-users-table-body');
    if (!tbody) return;
    const query = (document.getElementById('search-user-peserta')?.value || '').toLowerCase();
    document.getElementById('admin-users-count-badge').innerText = userPesertaData.length;

    const filtered = userPesertaData.filter(u =>
        u.nama.toLowerCase().includes(query) ||
        u.nisn.includes(query) ||
        u.wa.includes(query) ||
        u.email.toLowerCase().includes(query)
    );

    tbody.innerHTML = filtered.map(u => `
        <tr class="hover:bg-slate-50/80 transition">
            <td class="py-3.5 px-4">
                <div class="font-bold text-slate-900">${u.nama}</div>
                <div class="text-[11px] text-slate-500">${u.email}</div>
            </td>
            <td class="py-3.5 px-4 font-mono font-semibold text-slate-700">${u.nisn}</td>
            <td class="py-3.5 px-4 text-slate-700">
                <span class="inline-flex items-center gap-1 text-emerald-700 font-medium">
                    <i class="fa-brands fa-whatsapp"></i> ${u.wa}
                </span>
            </td>
            <td class="py-3.5 px-4 text-slate-500">${u.lastLogin}</td>
            <td class="py-3.5 px-4">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${u.active ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
                    ${u.active ? 'Aktif' : 'Nonaktif'}
                </span>
            </td>
            <td class="py-3.5 px-4 text-right space-x-1.5">
                <button onclick="resetPasswordUser('${u.id}')" class="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold text-[11px] transition" title="Reset Kata Sandi">
                    <i class="fa-solid fa-key mr-1"></i> Reset Sandi
                </button>
                <button onclick="toggleStatusUserPeserta('${u.id}')" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-bold text-[11px] transition">
                    ${u.active ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
            </td>
        </tr>
    `).join('');
}

function openAddUserModal() {
    document.getElementById('modal-add-user').classList.remove('hidden');
}

function handleAddUserPeserta(e) {
    e.preventDefault();
    const nama = document.getElementById('usr-nama').value;
    const nisn = document.getElementById('usr-nisn').value;
    const wa = document.getElementById('usr-wa').value;
    const email = document.getElementById('usr-email').value;
    const pass = document.getElementById('usr-password').value;

    userPesertaData.unshift({
        id: 'USR-' + Date.now(),
        nama,
        nisn,
        email,
        wa,
        lastLogin: 'Belum pernah login',
        active: true
    });

    renderAdminUsersTable();
    closeModal('modal-add-user');
    e.target.reset();
    document.getElementById('usr-password').value = 'smpm2026';
    showToast(`Akun peserta "${nama}" berhasil dibuat! Sandi awal: ${pass}`);
}

function toggleStatusUserPeserta(id) {
    const idx = userPesertaData.findIndex(u => u.id === id);
    if (idx !== -1) {
        userPesertaData[idx].active = !userPesertaData[idx].active;
        renderAdminUsersTable();
        showToast(`Status akun ${userPesertaData[idx].nama} diubah menjadi ${userPesertaData[idx].active ? 'Aktif' : 'Nonaktif'}.`);
    }
}

function resetPasswordUser(id) {
    const user = userPesertaData.find(u => u.id === id);
    if (user) {
        showToast(`Kata sandi ${user.nama} (NISN: ${user.nisn}) direset ke default: smpm2026`);
    }
}
