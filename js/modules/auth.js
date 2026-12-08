// Toggle Auth Form (Login vs Register)
function toggleAuthForm(mode) {
    const loginForm = document.getElementById('form-login');
    const regForm = document.getElementById('form-register');
    const btnLogin = document.getElementById('btn-auth-login');
    const btnReg = document.getElementById('btn-auth-register');

    if (mode === 'login') {
        loginForm.classList.remove('hidden');
        regForm.classList.add('hidden');
        btnLogin.className = 'py-2.5 text-xs sm:text-sm font-bold rounded-lg bg-white text-muh-green shadow-sm transition';
        btnReg.className = 'py-2.5 text-xs sm:text-sm font-semibold rounded-lg text-slate-500 hover:text-slate-800 transition';
    } else {
        loginForm.classList.add('hidden');
        regForm.classList.remove('hidden');
        btnReg.className = 'py-2.5 text-xs sm:text-sm font-bold rounded-lg bg-white text-muh-green shadow-sm transition';
        btnLogin.className = 'py-2.5 text-xs sm:text-sm font-semibold rounded-lg text-slate-500 hover:text-slate-800 transition';
    }
}

// Handle Login/Register Submit
function handleAuthSubmit(e, type) {
    e.preventDefault();
    if (type === 'login') {
        showToast('Berhasil masuk sebagai Ahmad Zaky Al-Fatih!');
        switchView('siswa');
    } else {
        showToast('Registrasi berhasil! Mengarahkan ke Dashboard Calon Siswa...');
        switchView('siswa');
    }
}
