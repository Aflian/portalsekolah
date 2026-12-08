function openDocumentPrintModal(docType) {
    const titleEl = document.getElementById('print-doc-modal-title');
    const bodyEl = document.getElementById('print-doc-body');
    const nama = document.getElementById('bio-nama')?.value || 'Ahmad Zaky Al-Fatih';
    const nisn = document.getElementById('bio-nisn')?.value || '0128492019';
    const sekolah = document.getElementById('bio-sekolah')?.value || 'SD Muhammadiyah 019 Bangkinang';
    const ayah = document.getElementById('bio-ayah')?.value || 'H. Hendri Saputra, S.Pd';
    const alamat = document.getElementById('bio-alamat')?.value || 'Jl. Datuk Tabano, Bangkinang Kota';

    const qrImgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=VALID-PPDB-2026-0042-${encodeURIComponent(nama)}`;

    if (docType === 'bukti') {
        titleEl.innerHTML = '<i class="fa-solid fa-qrcode text-muh-gold"></i> Bukti Pendaftaran Resmi PPDB (PDF)';
        bodyEl.innerHTML = `
            <div class="border-2 border-slate-800 p-5 rounded-xl space-y-4">
                <div class="flex items-center justify-between border-b-2 border-slate-800 pb-3">
                    <div>
                        <div class="font-display font-extrabold text-sm text-muh-dark uppercase">SMP Muhammadiyah Bangkinang Kota</div>
                        <div class="text-[11px] text-slate-600">Jl. Prof. M. Yamin SH, Bangkinang Kota, Kab. Kampar, Riau</div>
                        <div class="font-bold text-xs text-muh-green mt-1">TANDA BUKTI PENDAFTARAN PPDB TA 2026/2027</div>
                    </div>
                    <img src="${qrImgUrl}" onerror="this.src='https://placehold.co/90x90/E6F4ED/006837?text=QR+VALID'" alt="QR Validasi" class="w-20 h-20 border border-slate-300 rounded-lg p-1">
                </div>
                <div class="grid grid-cols-2 gap-2.5 text-xs">
                    <div><span class="text-slate-500 block">Nomor Pendaftaran:</span><strong class="text-sm text-muh-dark">PPDB-2026-0042</strong></div>
                    <div><span class="text-slate-500 block">Jalur Seleksi:</span><strong>Jalur Khusus Tahfidz</strong></div>
                    <div><span class="text-slate-500 block">Nama Calon Siswa:</span><strong>${nama}</strong></div>
                    <div><span class="text-slate-500 block">NISN:</span><strong>${nisn}</strong></div>
                    <div class="col-span-2"><span class="text-slate-500 block">Asal Sekolah:</span><strong>${sekolah}</strong></div>
                    <div class="col-span-2"><span class="text-slate-500 block">Alamat Domisili:</span><strong>${alamat}</strong></div>
                </div>
                <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900">
                    <i class="fa-solid fa-shield-check mr-1"></i> Dokumen ini sah dan tervalidasi secara elektronik oleh Panitia PPDB SMP Muhammadiyah Bangkinang Kota. Harap dibawa saat pelaksanaan Tes Seleksi Mandiri.
                </div>
            </div>
        `;
    } else {
        titleEl.innerHTML = '<i class="fa-solid fa-file-signature text-muh-gold"></i> Surat Pernyataan Orang Tua / Wali Murid';
        bodyEl.innerHTML = `
            <div class="border-2 border-slate-800 p-5 rounded-xl space-y-3 leading-relaxed">
                <div class="text-center border-b-2 border-slate-800 pb-3">
                    <div class="font-display font-extrabold text-sm text-slate-900 uppercase">Surat Pernyataan Orang Tua / Wali Murid</div>
                    <div class="text-[11px] text-slate-600">SMP Muhammadiyah Bangkinang Kota • Tahun Ajaran 2026/2027</div>
                </div>
                <p>Saya yang bertanda tangan di bawah ini, orang tua/wali dari calon peserta didik:</p>
                <div class="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1">
                    <div>Nama Orang Tua / Wali: <strong>${ayah}</strong></div>
                    <div>Nama Calon Siswa: <strong>${nama}</strong> (No. Daftar: <strong>PPDB-2026-0042</strong>)</div>
                    <div>Asal Sekolah: <strong>${sekolah}</strong></div>
                </div>
                <p>Dengan ini menyatakan bersedia mendukung putra/putri kami untuk mematuhi seluruh tata tertib sekolah, mengikuti pembinaan Al-Islam dan Kemuhammadiyahan (AIK), serta menyelesaikan administrasi daftar ulang apabila dinyatakan lulus seleksi.</p>
                <div class="flex items-end justify-between pt-4">
                    <img src="${qrImgUrl}" onerror="this.src='https://placehold.co/80x80/E6F4ED/006837?text=QR+VALID'" alt="QR" class="w-16 h-16 border border-slate-200 rounded p-0.5">
                    <div class="text-center">
                        <div>Bangkinang Kota, Desember 2026</div>
                        <div class="text-[10px] text-slate-400 my-4">[ Materai Rp 10.000 ]</div>
                        <div class="font-bold underline">${ayah}</div>
                    </div>
                </div>
            </div>
        `;
    }
    document.getElementById('modal-print-doc').classList.remove('hidden');
}
