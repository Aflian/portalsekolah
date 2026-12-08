// 1. Data Metode Pembayaran PPDB
let paymentMethods = [
    {
        id: 'pm-1',
        name: 'Bank Syariah Indonesia (BSI)',
        type: 'Transfer Bank',
        number: '7189204511',
        holder: 'SMP Muhammadiyah Bangkinang Kota',
        instruction: 'Transfer tepat sesuai nominal Rp 150.000 dan unggah bukti struk transfer.',
        active: true
    },
    {
        id: 'pm-2',
        name: 'Bank Riau Kepri Syariah (BRK)',
        type: 'Transfer Bank',
        number: '1042100892',
        holder: 'Panitia PPDB SMPM Bangkinang',
        instruction: 'Cantumkan nama calon siswa pada keterangan transfer.',
        active: true
    },
    {
        id: 'pm-3',
        name: 'QRIS Resmi SMPM Bangkinang',
        type: 'QRIS / E-Wallet',
        number: 'ID-QRIS-SMPM-BKN-01',
        holder: 'SMP Muhammadiyah Bangkinang Kota',
        instruction: 'Scan kode QRIS melalui m-Banking / DANA / GoPay / OVO lalu screenshot bukti berhasil.',
        active: true
    }
];

let selectedPaymentMethodId = 'pm-1';
let uploadedReceiptPreviewUrl = '';
