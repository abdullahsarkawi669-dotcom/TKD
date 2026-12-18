// File: soal_tkp.js
// Bank Soal SKD CPNS 2027 - TKP (Tes Karakteristik Pribadi)
// Penilaian: Skor bertingkat 1 sampai 5 (array 'skor' sejajar dengan array 'opsi')

const soalTKP = [
    {
        id: 1,
        teks: "Anda bertugas di loket pelayanan publik. Menjelang jam istirahat siang, seorang lansia datang dengan kebingungan karena salah membawa dokumen persyaratan penting, sementara antrean sudah hampir habis. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menyuruhnya pulang dan kembali lagi keesokan harinya dengan dokumen yang benar",
            "Menjelaskan secara ramah dokumen yang kurang dan memintanya kembali setelah jam istirahat",
            "Melayani seadanya agar Anda bisa segera beristirahat siang tepat waktu",
            "Mengabaikannya terlebih dahulu karena jam pelayanan pagi segera berakhir",
            "Menjelaskan dengan sabar dan ramah kekurangan dokumen tersebut, serta memberikan panduan jelas atau membantu mengecek kelengkapan lainnya sebelum ia pergi"
        ],
        skor: [2, 4, 3, 1, 5],
        pembahasan: "Aspek Pelayanan Publik menuntut sikap ramah, solutif, empati, dan tetap profesional dalam menjelaskan prosedur kepada masyarakat, terutama kelompok rentan seperti lansia.",
        trik_cepat: "Untuk soal Pelayanan Publik, pilih opsi yang paling ramah, sabar, informatif, dan memberi solusi tanpa melanggar SOP."
    },
    {
        id: 2,
        teks: "Instansi Anda baru saja menerapkan sistem aplikasi pelaporan kerja berbasis digital. Beberapa rekan kerja senior mengeluh kesulitan dan lebih nyaman menggunakan cara manual. Sebagai pegawai yang lebih cepat memahami teknologi, tindakan Anda adalah ....",
        gambar: "",
        opsi: [
            "Membiarkan mereka belajar sendiri agar mandiri menghadapi perubahan",
            "Mengerjakan seluruh laporan mereka agar pekerjaan kantor cepat selesai",
            "Mengusulkan kepada atasan agar penggunaan aplikasi ditunda saja",
            "Menawarkan bantuan dengan sabar untuk membimbing mereka menggunakan aplikasi secara bertahap tanpa merendahkan",
            "Mengeluh kepada atasan karena rekan senior menghambat kinerja tim"
        ],
        skor: [2, 3, 1, 5, 1],
        pembahasan: "Aspek Teknologi Informasi dan Komunikasi (TIK) sekaligus Jejaring Kerja mengutamakan kemampuan beradaptasi terhadap teknologi serta kesediaan berkolaborasi membantu rekan kerja secara bijaksana.",
        trik_cepat: "Pilih opsi yang mendukung digitalisasi sekaligus membimbing rekan kerja (bukan mengerjakan tugas orang lain)."
    },
    {
        id: 3,
        teks: "Dalam sebuah diskusi tim lintas divisi, usulan ide yang Anda sampaikan ditolak secara tegas oleh seorang anggota tim yang berasal dari latar belakang berbeda. Sikap Anda yang paling tepat adalah ....",
        gambar: "",
        opsi: [
            "Menerima keputusan diskusi dengan lapang dada dan tetap berkontribusi maksimal pada ide yang disepakati bersama",
            "Tetap bersikeras mempertahankan ide sendiri karena merasa paling benar",
            "Menarik diri dari proyek tersebut sebagai bentuk kekecewaan",
            "Mengkritik balik usulan dari anggota tim tersebut di forum terbuka",
            "Diam saja selama sisa diskusi dan bekerja sekadarnya saja"
        ],
        skor: [5, 2, 1, 2, 3],
        pembahasan: "Aspek Profesionalisme dan Sosial Budaya menilai kedewasaan emosi, keterbukaan terhadap perbedaan pendapat, serta komitmen pada tujuan bersama tim.",
        trik_cepat: "Pilih opsi yang menunjukkan sikap lapang dada, objektif, dan tetap menjaga kekompakan tim."
    }
];