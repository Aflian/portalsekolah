// Switch Main View (1 to 4 + Article Reader Page)
function switchView(viewName) {
    if (viewName === 'auth' && !isPpdbActive()) {
        showToast('Pendaftaran PPDB sedang tidak aktif. Fitur login peserta dinonaktifkan.');
        return;
    }

    document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
    const targetSection = document.getElementById('view-' + viewName);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }

    const tabTarget = viewName === 'artikel' ? 'beranda' : viewName;
    document.querySelectorAll('.view-tab').forEach(btn => {
        btn.classList.remove('bg-muh-green', 'text-white', 'shadow');
        btn.classList.add('text-slate-300');
    });
    const activeBtn = document.getElementById('tab-' + tabTarget);
    if (activeBtn) {
        activeBtn.classList.add('bg-muh-green', 'text-white', 'shadow');
        activeBtn.classList.remove('text-slate-300');
    }

    if (viewName === 'siswa') {
        renderStudentPaymentMethods();
        renderStudentInbox();
    } else if (viewName === 'admin') {
        renderPendaftarTable();
        renderAdminGelombangTable();
        renderAdminUsersTable();
        renderAdminPaymentMethods();
        renderAdminCmsList();
        renderCategoryControls();
        renderGallerySections();
        renderGtkSections();
    } else if (viewName === 'beranda') {
        renderPublicNews();
        renderGallerySections();
        renderGtkSections();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}
