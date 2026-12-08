// Initialize Data on Load
function initApp() {
    renderPendaftarTable();
    renderAdminGelombangTable();
    syncPpdbAvailabilityUI();
    renderAdminUsersTable();
    renderAdminPaymentMethods();
    renderStudentPaymentMethods();
    renderStudentInbox();
    renderCategoryControls();
    renderAdminCmsList();
    renderPublicNews();
    renderGallerySections();
    renderGtkSections();
}

// Memuat semua partial HTML (termasuk yang bersarang) sebelum aplikasi dijalankan
async function loadIncludes(root = document) {
    const slots = [...root.querySelectorAll('[data-include]')];
    await Promise.all(slots.map(async slot => {
        const path = slot.dataset.include;
        const res = await fetch(path);
        if (!res.ok) throw new Error(`Gagal memuat ${path} (${res.status})`);
        const tpl = document.createElement('template');
        tpl.innerHTML = await res.text();
        await loadIncludes(tpl.content);
        slot.replaceWith(tpl.content);
    }));
}

loadIncludes().then(initApp).catch(err => {
    console.error(err);
    document.body.insertAdjacentHTML('afterbegin',
        '<p style="padding:16px;background:#fee2e2;color:#991b1b">Halaman gagal dimuat. Buka lewat server lokal (Live Server / Laragon), bukan klik ganda. Detail: ' + err.message + '</p>');
});
