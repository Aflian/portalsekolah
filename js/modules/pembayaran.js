// =====================================================================
// STUDENT PAYMENT METHODS & RECEIPT UPLOAD LOGIC
// =====================================================================
function renderStudentPaymentMethods() {
    const listEl = document.getElementById('siswa-payment-methods-list');
    const activeMethods = paymentMethods.filter(m => m.active);

    if (activeMethods.length === 0) {
        listEl.innerHTML = '<div class="col-span-2 text-xs text-slate-500 p-3 bg-slate-50 rounded-xl">Belum ada metode pembayaran aktif.</div>';
        return;
    }

    if (!activeMethods.some(m => m.id === selectedPaymentMethodId)) {
        selectedPaymentMethodId = activeMethods[0].id;
    }

    listEl.innerHTML = activeMethods.map(m => {
        const isSelected = m.id === selectedPaymentMethodId;
        return `
            <div onclick="selectStudentPaymentMethod('${m.id}')" class="cursor-pointer p-3.5 rounded-xl border-2 transition flex items-start gap-3 ${isSelected ? 'border-muh-green bg-muh-light/40' : 'border-slate-200 hover:border-slate-300 bg-white'}">
                <div class="w-8 h-8 rounded-lg ${isSelected ? 'bg-muh-green text-white' : 'bg-slate-100 text-slate-600'} flex items-center justify-center shrink-0 mt-0.5">
                    <i class="fa-solid ${m.type === 'QRIS / E-Wallet' ? 'fa-qrcode' : (m.type === 'Tunai Loket' ? 'fa-building-columns' : 'fa-money-bill-transfer')}"></i>
                </div>
                <div class="overflow-hidden">
                    <div class="text-xs font-bold text-slate-900 truncate">${m.name}</div>
                    <div class="text-[11px] text-slate-500 mt-0.5">${m.type}</div>
                </div>
            </div>
        `;
    }).join('');

    const chosen = activeMethods.find(m => m.id === selectedPaymentMethodId);
    const detailEl = document.getElementById('selected-payment-detail');
    if (chosen) {
        detailEl.innerHTML = `
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-muh-green/15">
                <div>
                    <span class="text-[11px] text-slate-500 block">Nomor Rekening / Kode Pembayaran:</span>
                    <span class="font-display font-extrabold text-base text-muh-dark tracking-wide">${chosen.number}</span>
                </div>
                <button type="button" onclick="copyAccountNumber('${chosen.number}')" class="self-start sm:self-center px-3 py-1.5 rounded-lg bg-white border border-muh-green/30 text-muh-green font-bold text-[11px] hover:bg-muh-green hover:text-white transition">
                    <i class="fa-regular fa-copy mr-1"></i> Salin Nomor
                </button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                <div><span class="text-slate-500">Atas Nama:</span> <strong>${chosen.holder}</strong></div>
                <div><span class="text-slate-500">Total Tagihan:</span> <strong class="text-muh-green">Rp 150.000</strong></div>
            </div>
            <p class="text-[11px] text-slate-600 mt-2 bg-white/80 p-2 rounded-lg"><i class="fa-solid fa-circle-info text-muh-green mr-1"></i> ${chosen.instruction}</p>
        `;
    }
}

function selectStudentPaymentMethod(id) {
    selectedPaymentMethodId = id;
    renderStudentPaymentMethods();
}

function copyAccountNumber(num) {
    const tempInput = document.createElement('input');
    tempInput.value = num;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast(`Nomor rekening ${num} berhasil disalin!`);
}

function previewPaymentReceipt(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const reader = new FileReader();
        reader.onload = function(e) {
            uploadedReceiptPreviewUrl = e.target.result;
            document.getElementById('pay-upload-placeholder').classList.add('hidden');
            document.getElementById('pay-upload-preview').classList.remove('hidden');
            document.getElementById('pay-preview-filename').innerText = file.name;
            document.getElementById('pay-preview-img').src = file.type.includes('pdf') 
                ? 'https://placehold.co/100x100/E6F4ED/006837?text=PDF' 
                : e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function handleStudentPaymentSubmit(e) {
    e.preventDefault();
    const sender = document.getElementById('pay-sender-name').value;
    const amount = document.getElementById('pay-amount').value;
    const chosenMethod = paymentMethods.find(m => m.id === selectedPaymentMethodId);

    // Update Student Badge
    const badge = document.getElementById('siswa-payment-badge');
    badge.className = 'self-start sm:self-center px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800 border border-sky-200';
    badge.innerHTML = '<i class="fa-solid fa-hourglass-half mr-1"></i> Menunggu Verifikasi Admin';

    const btn = document.getElementById('btn-submit-payment');
    btn.innerHTML = '<i class="fa-solid fa-check-circle"></i> <span>Bukti Terkirim (Perbarui Bukti)</span>';

    // Sync with Admin Pendaftar Data (Ahmad Zaky Al-Fatih)
    const studentIdx = pendaftarData.findIndex(s => s.id === 'PPDB-2026-0042');
    if (studentIdx !== -1) {
        pendaftarData[studentIdx].paymentStatus = 'Menunggu Verifikasi';
        pendaftarData[studentIdx].paymentMethod = chosenMethod ? chosenMethod.name : 'Transfer Bank';
        pendaftarData[studentIdx].paymentSender = sender;
        pendaftarData[studentIdx].paymentAmount = amount;
        pendaftarData[studentIdx].paymentReceiptImg = uploadedReceiptPreviewUrl || 'https://placehold.co/400x260/E6F4ED/006837?text=Bukti+Transfer+Ahmad+Zaky';
    }

    showToast('Bukti pembayaran berhasil dikirim! Panitia PPDB akan segera memverifikasi.');
}

// =====================================================================
// ADMIN FILAMENT: MANAJEMEN METODE PEMBAYARAN
// =====================================================================
function renderAdminPaymentMethods() {
    const tbody = document.getElementById('admin-payment-methods-table');
    document.getElementById('admin-payment-count-badge').innerText = paymentMethods.length;

    tbody.innerHTML = paymentMethods.map(pm => `
        <tr class="hover:bg-slate-50/80 transition">
            <td class="py-3.5 px-4 font-bold text-slate-900">${pm.name}</td>
            <td class="py-3.5 px-4 font-mono text-slate-700 font-semibold">${pm.number}</td>
            <td class="py-3.5 px-4 text-slate-600">${pm.holder}</td>
            <td class="py-3.5 px-4">
                <span class="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-semibold text-[11px]">${pm.type}</span>
            </td>
            <td class="py-3.5 px-4">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${pm.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}">
                    ${pm.active ? 'Aktif' : 'Nonaktif'}
                </span>
            </td>
            <td class="py-3.5 px-4 text-right space-x-2">
                <button onclick="togglePaymentMethodStatus('${pm.id}')" class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-bold text-[11px] transition">
                    ${pm.active ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
            </td>
        </tr>
    `).join('');
}

function togglePaymentMethodStatus(id) {
    const idx = paymentMethods.findIndex(m => m.id === id);
    if (idx !== -1) {
        paymentMethods[idx].active = !paymentMethods[idx].active;
        renderAdminPaymentMethods();
        renderStudentPaymentMethods();
        showToast(`Status metode ${paymentMethods[idx].name} diubah menjadi ${paymentMethods[idx].active ? 'Aktif' : 'Nonaktif'}.`);
    }
}

function openAddPaymentModal() {
    document.getElementById('modal-add-payment').classList.remove('hidden');
}

function handleAddPaymentMethod(e) {
    e.preventDefault();
    const name = document.getElementById('pm-name').value;
    const type = document.getElementById('pm-type').value;
    const number = document.getElementById('pm-number').value;
    const holder = document.getElementById('pm-holder').value;
    const instruction = document.getElementById('pm-instruction').value;

    paymentMethods.push({
        id: 'pm-' + Date.now(),
        name,
        type,
        number,
        holder,
        instruction,
        active: true
    });

    renderAdminPaymentMethods();
    renderStudentPaymentMethods();
    closeModal('modal-add-payment');
    e.target.reset();
    showToast(`Metode pembayaran "${name}" berhasil ditambahkan dan aktif di portal siswa!`);
}
