// 1B. Data Mockup Akun User (Peserta PPDB)
let userPesertaData = [
    {
        id: 'USR-001',
        nama: 'Ahmad Zaky Al-Fatih',
        nisn: '0128492019',
        email: 'hendri.saputra@gmail.com',
        wa: '0813-6543-9876',
        lastLogin: 'Hari ini, 22:15 WIB',
        active: true
    },
    {
        id: 'USR-002',
        nama: 'Siti Aisyah Humaira',
        nisn: '0129384711',
        email: 'rahmawati.bkn@yahoo.com',
        wa: '0812-7788-1122',
        lastLogin: 'Kemarin, 14:40 WIB',
        active: true
    },
    {
        id: 'USR-003',
        nama: 'Muhammad Farhan Rizky',
        nisn: '0127741290',
        email: 'zulkifli.kampar@gmail.com',
        wa: '0852-6511-9090',
        lastLogin: '06 Des 2026, 09:20 WIB',
        active: true
    },
    {
        id: 'USR-004',
        nama: 'Naila Putri Salsabila',
        nisn: '0126632098',
        email: 'budi.santoso88@gmail.com',
        wa: '0821-7098-4433',
        lastLogin: '04 Des 2026, 16:05 WIB',
        active: false
    }
];

// 2. Data Mockup Pendaftar PPDB SMP Muhammadiyah Bangkinang Kota
let pendaftarData = [
    { 
        id: 'PPDB-2026-0042', 
        nama: 'Ahmad Zaky Al-Fatih', 
        nisn: '0128492019', 
        wa: '6281365439876',
        sekolah: 'SD Muhammadiyah 019 Bangkinang', 
        jalur: 'Tahfidz', 
        status: 'Lulus Seleksi', 
        nilaiTPA: 88, 
        nilaiQuran: 'Mumtaz (Juz 30 & 29)',
        paymentStatus: 'Menunggu Pembayaran',
        paymentMethod: '-',
        paymentSender: '-',
        paymentAmount: 'Rp 150.000',
        paymentReceiptImg: ''
    },
    { 
        id: 'PPDB-2026-0043', 
        nama: 'Siti Aisyah Humaira', 
        nisn: '0129384711', 
        wa: '6281277881122',
        sekolah: 'SDN 001 Bangkinang Kota', 
        jalur: 'Reguler', 
        status: 'Menunggu Verifikasi', 
        nilaiTPA: 82, 
        nilaiQuran: 'Jayyid Jiddan',
        paymentStatus: 'Menunggu Verifikasi',
        paymentMethod: 'Bank Syariah Indonesia (BSI)',
        paymentSender: 'Hj. Rahmawati',
        paymentAmount: 'Rp 150.000',
        paymentReceiptImg: 'https://placehold.co/400x260/E6F4ED/006837?text=Bukti+Transfer+BSI+Rp+150.000'
    },
    { 
        id: 'PPDB-2026-0044', 
        nama: 'Muhammad Farhan Rizky', 
        nisn: '0127741290', 
        wa: '6285265119090',
        sekolah: 'MIN 1 Kampar', 
        jalur: 'Prestasi', 
        status: 'Lulus Seleksi', 
        nilaiTPA: 91, 
        nilaiQuran: 'Mumtaz',
        paymentStatus: 'Lunas',
        paymentMethod: 'Bank Riau Kepri Syariah (BRK)',
        paymentSender: 'Drs. Zulkifli',
        paymentAmount: 'Rp 150.000',
        paymentReceiptImg: 'https://placehold.co/400x260/FEF6E0/004D29?text=Struk+BRK+Syariah+LUNAS'
    },
    { 
        id: 'PPDB-2026-0045', 
        nama: 'Naila Putri Salsabila', 
        nisn: '0126632098', 
        wa: '6282170984433',
        sekolah: 'SDN 006 Langgini', 
        jalur: 'Reguler', 
        status: 'Menunggu Verifikasi', 
        nilaiTPA: 79, 
        nilaiQuran: 'Jayyid',
        paymentStatus: 'Menunggu Verifikasi',
        paymentMethod: 'QRIS Resmi SMPM Bangkinang',
        paymentSender: 'Budi Santoso',
        paymentAmount: 'Rp 150.000',
        paymentReceiptImg: 'https://placehold.co/400x260/E6F4ED/006837?text=Bukti+Bayar+QRIS+SMPM'
    }
];
