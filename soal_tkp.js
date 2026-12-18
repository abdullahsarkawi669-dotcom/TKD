// File: soal_tkp.js
// Bank Soal SKD CPNS 2027 - TKP (Tes Karakteristik Pribadi)
// Penilaian: Skor bertingkat 1 sampai 5 (array 'skor' sejajar dengan array 'opsi')
// Total: 70 soal (tanpa duplikat)

const soalTKP = [
    // =========================================================
    // SOAL ASLI (dari file sebelumnya) - ID 1-3
    // =========================================================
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
    },

    // =========================================================
    // PELAYANAN PUBLIK - ID 4-14 (11 soal, setelah duplikat dihapus)
    // =========================================================
    {
        id: 4,
        teks: "Pengguna layanan menyampaikan keluhan dengan nada tinggi. Respons terbaik Anda adalah ....",
        gambar: "",
        opsi: [
            "Membalas dengan nada sama",
            "Mendengarkan dengan sabar, menenangkan, lalu mencari solusi sesuai prosedur",
            "Menyuruh menunggu tanpa penjelasan",
            "Mengalihkan ke petugas lain tanpa pendampingan",
            "Mengabaikan karena jam istirahat"
        ],
        skor: [1, 5, 2, 3, 1],
        pembahasan: "Pelayanan publik yang baik menuntut empati dan profesionalisme dalam menghadapi keluhan.",
        trik_cepat: "Dengarkan, tenangkan, solusikan — jangan membalas emosi."
    },
    {
        id: 5,
        teks: "Seorang kerabat meminta didahulukan tanpa antre. Sikap paling tepat adalah ....",
        gambar: "",
        opsi: [
            "Mendahulukan agar hubungan baik",
            "Meminta menunggu sesuai prosedur",
            "Menolak melayani",
            "Mendoakan agar sabar",
            "Melayani sambil diam-diam"
        ],
        skor: [1, 5, 2, 3, 2],
        pembahasan: "ASN harus adil dan tidak diskriminatif; semua masyarakat berhak atas pelayanan sama.",
        trik_cepat: "Tidak boleh ada perlakuan istimewa; arahkan ke antrean sesuai prosedur."
    },
    {
        id: 6,
        teks: "Warga penyandang disabilitas membutuhkan bantuan tambahan. Sikap terbaik Anda adalah ....",
        gambar: "",
        opsi: [
            "Menawarkan bantuan sesuai kebutuhan dan ketentuan aksesibilitas",
            "Meminta menunggu sampai kantor sepi",
            "Mengarahkan ke layanan lain tanpa penjelasan",
            "Memprioritaskan warga lain",
            "Mengabaikan"
        ],
        skor: [5, 2, 2, 2, 1],
        pembahasan: "Pelayanan inklusif menyesuaikan dukungan dengan kebutuhan tanpa mengurangi hak.",
        trik_cepat: "Bantu sesuai kebutuhan, jangan mengabaikan atau menunda."
    },
    {
        id: 7,
        teks: "Sistem digital mengalami gangguan dan antrean panjang. Sikap terbaik sebagai petugas adalah ....",
        gambar: "",
        opsi: [
            "Menyuruh pengguna datang besok",
            "Memberi penjelasan jujur, meminta maaf, dan mencari alternatif solusi sementara",
            "Diam saja",
            "Menyalahkan sistem di depan pengguna",
            "Menutup loket"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Komunikasi jujur dan solusi alternatif adalah kunci pelayanan saat kendala teknis.",
        trik_cepat: "Jujur, minta maaf, dan tawarkan solusi — jangan menyalahkan sistem."
    },
    {
        id: 8,
        teks: "Masyarakat menyampaikan kritik terhadap pelayanan Anda. Sikap terbaik Anda adalah ....",
        gambar: "",
        opsi: [
            "Marah kepada masyarakat",
            "Mendengarkan kritik dengan terbuka dan melakukan perbaikan",
            "Mengabaikan",
            "Membantah seluruh kritik",
            "Menyalahkan atasan"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Kemauan menerima masukan menunjukkan profesionalisme dan orientasi perbaikan.",
        trik_cepat: "Kritik adalah sarana perbaikan; terima dengan terbuka."
    },
    {
        id: 9,
        teks: "Anda menerima permintaan pelayanan dari warga yang tidak membawa dokumen lengkap. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak langsung tanpa penjelasan",
            "Menjelaskan kekurangan dokumen dan memberikan informasi yang jelas",
            "Menerima saja",
            "Menyuruh pulang",
            "Mengabaikan"
        ],
        skor: [2, 5, 1, 1, 1],
        pembahasan: "Pelayanan publik harus informatif dan membantu warga memahami prosedur.",
        trik_cepat: "Jelaskan kekurangan dan beri informasi jelas."
    },
    {
        id: 10,
        teks: "Seorang warga marah karena antrean lama. Anda sedang melayani warga lain. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Mengabaikannya",
            "Meminta rekan menenangkan sambil Anda tetap melayani",
            "Membentak",
            "Menyuruhnya keluar",
            "Mempercepat layanan dengan melewatkan prosedur"
        ],
        skor: [1, 5, 1, 1, 1],
        pembahasan: "Pelayanan tetap berjalan sambil mengelola emosi pengguna lain.",
        trik_cepat: "Tetap profesional, delegasikan penenangan tanpa mengabaikan."
    },
    {
        id: 11,
        teks: "Anda mengetahui ada warga yang kesulitan mengakses layanan karena kendala bahasa. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Meminta mereka belajar bahasa Indonesia",
            "Membantu dengan penerjemah atau bahasa sederhana",
            "Menolak melayani",
            "Mengabaikan",
            "Menyuruh pulang"
        ],
        skor: [1, 5, 1, 1, 1],
        pembahasan: "Pelayanan inklusif harus mengatasi hambatan komunikasi.",
        trik_cepat: "Bantu atasi hambatan komunikasi dengan solusi."
    },
    {
        id: 12,
        teks: "Anda melihat rekan kerja melayani warga dengan tidak ramah. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Ikut tidak ramah",
            "Mengingatkan rekan dengan sopan",
            "Melaporkan langsung ke atasan tanpa mengingatkan",
            "Diam",
            "Menyebarkan di media sosial"
        ],
        skor: [1, 5, 3, 2, 1],
        pembahasan: "Mengingatkan secara personal adalah langkah awal yang konstruktif.",
        trik_cepat: "Tegur secara personal dan sopan lebih dulu."
    },
    {
        id: 13,
        teks: "Seorang warga meminta percepatan layanan di luar prosedur. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Mempercepat karena kasihan",
            "Menjelaskan prosedur dan menolak percepatan di luar ketentuan",
            "Menerima uang percepatan",
            "Menyuruh menunggu tanpa penjelasan",
            "Mengabaikan"
        ],
        skor: [1, 5, 1, 2, 1],
        pembahasan: "Pelayanan harus sesuai prosedur tanpa diskriminasi.",
        trik_cepat: "Tolak percepatan di luar prosedur, jelaskan ketentuan."
    },
    {
        id: 14,
        teks: "Anda ditugaskan di loket pengaduan. Warga menyampaikan pengaduan yang tidak sesuai kewenangan Anda. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak mentah-mentah",
            "Menerima pengaduan, mencatat, dan mengarahkan ke unit yang tepat",
            "Mengabaikan",
            "Menyuruh mengadu ke atasan",
            "Meminta warga menulis sendiri"
        ],
        skor: [2, 5, 1, 2, 2],
        pembahasan: "Pelayanan pengaduan harus responsif dan mengarahkan dengan jelas.",
        trik_cepat: "Terima, catat, arahkan — jangan menolak mentah-mentah."
    },

    // =========================================================
    // JEJARING KERJA - ID 15-26 (12 soal)
    // =========================================================
    {
        id: 15,
        teks: "Rekan kerja kesulitan menyelesaikan tugas, sementara pekerjaan Anda selesai lebih dulu. Sikap terbaik Anda adalah ....",
        gambar: "",
        opsi: [
            "Membiarkan karena bukan tugas Anda",
            "Menawarkan bantuan apabila diperlukan",
            "Menyalahkan rekan",
            "Melaporkan ke atasan",
            "Pulang lebih awal"
        ],
        skor: [2, 5, 1, 2, 1],
        pembahasan: "Jejaring kerja yang baik menumbuhkan kerja sama dan kepedulian.",
        trik_cepat: "Tawarkan bantuan tanpa memaksakan."
    },
    {
        id: 16,
        teks: "Dalam tim terjadi perbedaan pendapat. Sikap terbaik Anda adalah ....",
        gambar: "",
        opsi: [
            "Memaksakan pendapat",
            "Musyawarah untuk mencapai keputusan bersama",
            "Diam saja",
            "Meninggalkan rapat",
            "Mencari dukungan di luar rapat"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Musyawarah adalah cara terbaik menyelesaikan perbedaan.",
        trik_cepat: "Musyawarah mufakat adalah pilihan utama."
    },
    {
        id: 17,
        teks: "Rekan kerja sering terlambat dan membebani tim. Tindakan awal yang tepat adalah ....",
        gambar: "",
        opsi: [
            "Langsung melaporkan ke atasan",
            "Mengingatkan secara personal dengan cara konstruktif",
            "Mengabaikan",
            "Membalas dengan tindakan serupa",
            "Menyebarkan keluhan ke anggota lain"
        ],
        skor: [2, 5, 1, 1, 1],
        pembahasan: "Komunikasi langsung yang baik lebih dulu.",
        trik_cepat: "Tegur personal dulu sebelum eskalasi."
    },
    {
        id: 18,
        teks: "Dua anggota tim konflik hingga pekerjaan terhambat. Sebagai koordinator, Anda ....",
        gambar: "",
        opsi: [
            "Memihak salah satu",
            "Menyelesaikan konflik secara objektif dan berorientasi pada tugas bersama",
            "Mengabaikan",
            "Menghukum keduanya",
            "Membiarkan sampai selesai sendiri"
        ],
        skor: [1, 5, 1, 1, 2],
        pembahasan: "Penyelesaian konflik harus objektif dan berorientasi hasil.",
        trik_cepat: "Objektif dan fokus pada tujuan bersama."
    },
    {
        id: 19,
        teks: "Anda diminta membantu tim lain yang sedang kewalahan, sementara tugas Anda sendiri belum selesai. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak karena sibuk",
            "Mengatur prioritas dan membantu sesuai kapasitas",
            "Mengabaikan permintaan",
            "Membantu penuh hingga tugas sendiri terbengkalai",
            "Menyuruh mereka mencari orang lain"
        ],
        skor: [2, 5, 1, 2, 1],
        pembahasan: "Jejaring kerja menuntut kemampuan mengelola prioritas dan tetap membantu dalam batas wajar.",
        trik_cepat: "Bantu sesuai kapasitas, jangan sampai tugas sendiri terbengkalai."
    },
    {
        id: 20,
        teks: "Anda mengetahui informasi penting yang dibutuhkan tim lain. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menyimpan sendiri",
            "Berbagi informasi melalui saluran yang tepat",
            "Menjual informasi",
            "Menunggu diminta",
            "Mengabaikan"
        ],
        skor: [1, 5, 1, 2, 1],
        pembahasan: "Berbagi informasi adalah wujud kolaborasi.",
        trik_cepat: "Bagikan informasi lewat saluran resmi."
    },
    {
        id: 21,
        teks: "Dalam rapat, pendapat Anda berbeda tajam dengan mayoritas. Sikap terbaik Anda adalah ....",
        gambar: "",
        opsi: [
            "Memaksakan pendapat",
            "Menyampaikan data pendukung dengan tenang dan siap menerima keputusan bersama",
            "Diam",
            "Meninggalkan rapat",
            "Mencari dukungan di luar rapat"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Menyampaikan pendapat dengan data dan menerima keputusan bersama adalah sikap profesional.",
        trik_cepat: "Sampaikan dengan data, terima hasil musyawarah."
    },
    {
        id: 22,
        teks: "Anda ditugaskan bekerja sama dengan rekan yang berbeda latar belakang. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak",
            "Menghargai perbedaan dan menyepakati cara kerja bersama",
            "Bekerja sendiri",
            "Mengabaikan rekan",
            "Meminta ganti pasangan"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Kolaborasi inklusif meningkatkan kerja sama.",
        trik_cepat: "Hargai perbedaan dan sepakati cara kerja bersama."
    },
    {
        id: 23,
        teks: "Rekan kerja membutuhkan data yang Anda miliki untuk laporannya. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak memberikannya",
            "Memberikan data yang relevan dengan cepat",
            "Meminta imbalan",
            "Menunda-nunda",
            "Memberikan data yang salah"
        ],
        skor: [1, 5, 1, 2, 1],
        pembahasan: "Berbagi data yang relevan mendukung kinerja tim.",
        trik_cepat: "Berikan data relevan dengan cepat."
    },
    {
        id: 24,
        teks: "Anda melihat rekan kerja kesulitan beradaptasi dengan sistem baru. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Membiarkan",
            "Menawarkan bantuan dan berbagi pengetahuan",
            "Menertawakan",
            "Melaporkan ke atasan",
            "Menyuruh belajar sendiri"
        ],
        skor: [2, 5, 1, 2, 1],
        pembahasan: "Berbagi pengetahuan memperkuat jejaring kerja.",
        trik_cepat: "Tawarkan bantuan dan bagikan pengetahuan."
    },
    {
        id: 25,
        teks: "Tim Anda mendapat kritik dari divisi lain. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Membalas kritik",
            "Menerima masukan dan berkoordinasi untuk perbaikan",
            "Mengabaikan",
            "Menyalahkan divisi lain",
            "Melaporkan ke atasan"
        ],
        skor: [1, 5, 2, 1, 2],
        pembahasan: "Koordinasi lintas unit adalah inti jejaring kerja.",
        trik_cepat: "Terima kritik dan koordinasikan perbaikan."
    },
    {
        id: 26,
        teks: "Anda diminta mewakili tim dalam rapat koordinasi. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak",
            "Menerima dan menyiapkan diri dengan baik",
            "Menerima tapi tidak menyiapkan apa pun",
            "Mengirim rekan lain tanpa koordinasi",
            "Menerima tapi diam saja"
        ],
        skor: [1, 5, 2, 2, 2],
        pembahasan: "Kesediaan mewakili tim dengan persiapan menunjukkan tanggung jawab.",
        trik_cepat: "Terima dan siapkan diri dengan baik."
    },

    // =========================================================
    // SOSIAL BUDAYA - ID 27-38 (12 soal)
    // =========================================================
    {
        id: 27,
        teks: "Anda bekerja dalam tim dengan anggota berbeda suku dan agama. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Hanya bergaul dengan yang sama",
            "Menghargai perbedaan dan membangun hubungan positif",
            "Menolak bekerja sama",
            "Mengabaikan perbedaan",
            "Membentuk kelompok eksklusif"
        ],
        skor: [1, 5, 1, 2, 1],
        pembahasan: "Sosial budaya menekankan kemampuan membangun hubungan positif dengan menghargai keberagaman.",
        trik_cepat: "Hargai perbedaan dan bangun hubungan positif."
    },
    {
        id: 28,
        teks: "Rekan kerja memiliki pantangan makanan karena keyakinan. Dalam acara makan bersama, sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Memesan satu menu untuk semua",
            "Mendata kebutuhan khusus dan menyediakan pilihan yang aman bagi semua",
            "Meminta yang berpantangan membawa bekal sendiri",
            "Mengurangi porsi mereka",
            "Mengabaikan"
        ],
        skor: [2, 5, 2, 1, 1],
        pembahasan: "Menghargai perbedaan budaya dan keyakinan dalam praktik nyata.",
        trik_cepat: "Sediakan pilihan yang aman bagi semua."
    },
    {
        id: 29,
        teks: "Anda ditugaskan di daerah dengan budaya yang sangat berbeda dari daerah asal. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak tugas",
            "Mempelajari dan menyesuaikan diri dengan budaya setempat",
            "Memaksakan budaya sendiri",
            "Mengucilkan diri",
            "Mengeluh"
        ],
        skor: [1, 5, 1, 1, 1],
        pembahasan: "Adaptasi sosial budaya adalah kompetensi ASN.",
        trik_cepat: "Pelajari dan sesuaikan diri dengan budaya setempat."
    },
    {
        id: 30,
        teks: "Rekan kerja berbicara dengan logat daerah yang kuat. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menertawakan",
            "Mendengarkan dengan sabar dan berusaha memahami",
            "Menyuruh berbicara bahasa Indonesia baku",
            "Mengabaikan",
            "Menirukan logatnya"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Menghargai keberagaman bahasa adalah wujud sosial budaya.",
        trik_cepat: "Dengarkan dengan sabar dan pahami."
    },
    {
        id: 31,
        teks: "Anda melihat rekan kerja membuang sampah sembarangan di kantor. Sikap terbaik Anda adalah ....",
        gambar: "",
        opsi: [
            "Ikut membuang sembarangan",
            "Mengingatkan dengan sopan agar menjaga kebersihan",
            "Melaporkan langsung ke atasan",
            "Diam",
            "Menyebarkan fotonya"
        ],
        skor: [1, 5, 2, 2, 1],
        pembahasan: "Mengingatkan dengan sopan adalah tindakan sosial yang konstruktif.",
        trik_cepat: "Tegur dengan sopan, jangan langsung eskalasi."
    },
    {
        id: 32,
        teks: "Dalam diskusi tim, ada anggota yang pendapatnya diabaikan karena berasal dari daerah tertentu. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Ikut mengabaikan",
            "Memberi kesempatan berbicara dan menghargai pendapatnya",
            "Diam",
            "Mendukung yang mayoritas",
            "Menertawakan"
        ],
        skor: [1, 5, 2, 2, 1],
        pembahasan: "Keadilan sosial dan penghargaan terhadap keberagaman.",
        trik_cepat: "Beri kesempatan dan hargai pendapat semua."
    },
    {
        id: 33,
        teks: "Anda diundang ke acara adat warga setempat. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak karena bukan budaya Anda",
            "Menghadiri dengan menghormati adat yang berlaku",
            "Menghadiri tapi mengkritik",
            "Mengabaikan undangan",
            "Menyuruh orang lain menggantikan"
        ],
        skor: [1, 5, 1, 1, 2],
        pembahasan: "Menghormati budaya setempat membangun hubungan positif.",
        trik_cepat: "Hadiri dan hormati adat setempat."
    },
    {
        id: 34,
        teks: "Rekan kerja baru berasal dari luar daerah dan tampak canggung. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Membiarkan",
            "Menyapa dan membantu beradaptasi",
            "Menertawakan",
            "Mengabaikan",
            "Menyuruhnya bergaul sendiri"
        ],
        skor: [2, 5, 1, 1, 1],
        pembahasan: "Inklusivitas sosial membantu anggota baru beradaptasi.",
        trik_cepat: "Sapa dan bantu beradaptasi."
    },
    {
        id: 35,
        teks: "Anda mengetahui ada perbedaan cara ibadah antar rekan kerja. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Mempermasalahkan",
            "Menghormati dan tidak mengganggu",
            "Mengajak berdebat",
            "Melarang",
            "Mengabaikan"
        ],
        skor: [1, 5, 1, 1, 1],
        pembahasan: "Toleransi beragama adalah inti sosial budaya.",
        trik_cepat: "Hormati dan jangan ganggu."
    },
    {
        id: 36,
        teks: "Warga setempat mengkritik cara Anda berkomunikasi yang dianggap kurang sopan menurut adat setempat. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Membantah",
            "Menerima masukan dan menyesuaikan cara komunikasi",
            "Mengabaikan",
            "Menyalahkan budaya mereka",
            "Meminta pindah tugas"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Kemampuan menyesuaikan diri dengan norma sosial setempat.",
        trik_cepat: "Terima masukan dan sesuaikan diri."
    },
    {
        id: 37,
        teks: "Anda bekerja dengan rekan yang memiliki gaya komunikasi berbeda (langsung vs. tidak langsung). Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Memaksakan gaya sendiri",
            "Memahami perbedaan gaya dan menyesuaikan komunikasi",
            "Mengabaikan rekan",
            "Menyalahkan rekan",
            "Melaporkan ke atasan"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Kompetensi sosial budaya mencakup kepekaan terhadap perbedaan gaya komunikasi.",
        trik_cepat: "Pahami dan sesuaikan gaya komunikasi."
    },
    {
        id: 38,
        teks: "Dalam kegiatan bakti sosial, Anda melihat ada kelompok masyarakat yang tidak terlibat. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Membiarkan",
            "Mengajak dan memastikan kegiatan inklusif",
            "Mengabaikan",
            "Menyalahkan mereka",
            "Melanjutkan tanpa mereka"
        ],
        skor: [2, 5, 1, 1, 2],
        pembahasan: "Inklusivitas sosial adalah wujud kepedulian.",
        trik_cepat: "Ajak dan pastikan kegiatan inklusif."
    },

    // =========================================================
    // ADAPTASI TIK - ID 39-48 (10 soal)
    // =========================================================
    {
        id: 39,
        teks: "Kantor Anda menerapkan sistem kerja digital baru. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak karena sudah nyaman dengan cara lama",
            "Mempelajari panduan, mengikuti pelatihan, dan mencoba fitur sesuai tugas",
            "Mengabaikan",
            "Menyuruh rekan lain mengerjakan",
            "Mengeluh"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Adaptasi TIK menuntut kemauan belajar dan memanfaatkan teknologi.",
        trik_cepat: "Pelajari dan gunakan teknologi sesuai tugas."
    },
    {
        id: 40,
        teks: "Anda menerima email mencurigakan yang meminta data kantor. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Membalas dengan mengirim data",
            "Tidak mengklik tautan, mengonfirmasi ke unit TI resmi",
            "Mengabaikan",
            "Meneruskan ke rekan",
            "Membalas menanyakan identitas"
        ],
        skor: [1, 5, 2, 1, 2],
        pembahasan: "Adaptasi TIK yang bijak mencakup keamanan informasi.",
        trik_cepat: "Jangan klik, konfirmasi ke unit TI."
    },
    {
        id: 41,
        teks: "Anda ditugaskan menggunakan aplikasi baru untuk pelayanan. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak",
            "Mempelajari aplikasi dan menggunakannya sesuai prosedur",
            "Menggunakan seadanya",
            "Meminta rekan mengerjakan",
            "Mengeluh"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Pemanfaatan TIK untuk mempermudah tugas.",
        trik_cepat: "Pelajari dan gunakan sesuai prosedur."
    },
    {
        id: 42,
        teks: "Rekan kerja kesulitan menggunakan sistem digital. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Membiarkan",
            "Memberikan arahan, contoh penggunaan, dan umpan balik sesuai kebutuhan",
            "Menyuruh belajar sendiri",
            "Menertawakan",
            "Melaporkan ke atasan"
        ],
        skor: [2, 5, 1, 1, 2],
        pembahasan: "Pendampingan membantu pegawai meningkatkan kompetensi.",
        trik_cepat: "Beri arahan dan contoh penggunaan."
    },
    {
        id: 43,
        teks: "Anda menemukan celah keamanan dalam sistem informasi kantor. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Memanfaatkannya",
            "Melaporkan ke unit TI sesuai prosedur",
            "Mengabaikan",
            "Menyebarkan ke rekan",
            "Membiarkan"
        ],
        skor: [1, 5, 1, 1, 1],
        pembahasan: "Pelaporan celah keamanan adalah tindakan etis dalam TIK.",
        trik_cepat: "Laporkan ke unit TI sesuai prosedur."
    },
    {
        id: 44,
        teks: "Anda diminta mengikuti pelatihan online. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Mengikuti dengan sungguh-sungguh",
            "Mengikuti tapi tidak fokus",
            "Menolak",
            "Meminta rekan menggantikan",
            "Membuka tapi tidak menyimak"
        ],
        skor: [5, 2, 1, 2, 1],
        pembahasan: "Pelatihan TIK meningkatkan kompetensi.",
        trik_cepat: "Ikuti pelatihan dengan sungguh-sungguh."
    },
    {
        id: 45,
        teks: "Media sosial digunakan untuk menyebarkan informasi kantor. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menyebarkan semua informasi",
            "Menggunakan media sosial dengan bijak dan etis sesuai ketentuan",
            "Menyebarkan informasi rahasia",
            "Tidak peduli",
            "Menggunakan akun pribadi untuk kepentingan kantor tanpa aturan"
        ],
        skor: [1, 5, 1, 2, 1],
        pembahasan: "Pemanfaatan TIK harus bijak dan etis.",
        trik_cepat: "Gunakan media sosial dengan bijak dan etis."
    },
    {
        id: 46,
        teks: "Anda melihat rekan kerja menggunakan kata sandi yang sama untuk semua akun. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Ikut menggunakan cara yang sama",
            "Mengingatkan pentingnya kata sandi berbeda dan aman",
            "Diam",
            "Menyebarkan kata sandinya",
            "Mengabaikan"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Keamanan informasi adalah bagian dari adaptasi TIK yang bijak.",
        trik_cepat: "Ingatkan pentingnya kata sandi aman."
    },
    {
        id: 47,
        teks: "Sistem absensi online mengalami error. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Tidak absen",
            "Melaporkan ke bagian terkait dan mengikuti prosedur manual yang berlaku",
            "Meminta rekan mengabsenkan",
            "Mengabaikan",
            "Marah"
        ],
        skor: [1, 5, 1, 1, 1],
        pembahasan: "Solusi TIK yang bijak termasuk mengikuti prosedur darurat.",
        trik_cepat: "Laporkan dan ikuti prosedur manual."
    },
    {
        id: 48,
        teks: "Anda ditawari aplikasi pihak ketiga untuk mempercepat pekerjaan. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Langsung menggunakan",
            "Memeriksa keamanan dan memastikan sesuai ketentuan kantor",
            "Menolak tanpa pertimbangan",
            "Menggunakan tanpa izin",
            "Menyebarkan ke rekan"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Pemanfaatan TIK harus tetap mematuhi prinsip etis dan keamanan.",
        trik_cepat: "Periksa keamanan dan pastikan sesuai ketentuan."
    },

    // =========================================================
    // PROFESIONALISME - ID 49-60 (12 soal)
    // =========================================================
    {
        id: 49,
        teks: "Atasan memberikan tugas baru dengan batas waktu singkat. Tindakan paling tepat Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak",
            "Menunda sampai besok",
            "Menerima dan mengatur prioritas untuk menyelesaikannya",
            "Menerima tapi mengerjakan seadanya",
            "Meminta rekan mengerjakan"
        ],
        skor: [1, 1, 5, 2, 1],
        pembahasan: "Profesionalisme menuntut kemampuan mengelola prioritas.",
        trik_cepat: "Terima dan atur prioritas."
    },
    {
        id: 50,
        teks: "Anda diminta menyelesaikan laporan penting mepet, sementara rekan butuh bantuan mendesak. Sikap terbaik Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak membantu",
            "Membantu sebentar lalu kembali ke laporan sambil mengatur prioritas",
            "Mengabaikan laporan demi membantu",
            "Meminta atasan memutuskan",
            "Meninggalkan keduanya"
        ],
        skor: [1, 5, 2, 2, 1],
        pembahasan: "Profesionalisme menuntut manajemen prioritas dan tetap membantu dalam batas wajar.",
        trik_cepat: "Atur prioritas, bantu dalam batas wajar."
    },
    {
        id: 51,
        teks: "Atasan memberikan tugas di luar jam kerja untuk kepentingan pelayanan publik. Respons terbaik Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak",
            "Menerima dengan catatan dan menyelesaikan sebaik mungkin",
            "Menerima tapi mengerjakan seadanya",
            "Meminta kompensasi dulu",
            "Mengalihkan ke rekan"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Dedikasi terhadap pelayanan publik.",
        trik_cepat: "Terima dan selesaikan sebaik mungkin."
    },
    {
        id: 52,
        teks: "Anda menemukan cara yang kurang efisien dalam pekerjaan dan punya usulan perbaikan. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Mengubah prosedur sendiri tanpa memberi tahu",
            "Tetap menggunakan cara lama",
            "Menyampaikan usulan kepada pihak berwenang sesuai prosedur",
            "Mengkritik rekan yang menggunakan cara lama",
            "Diam"
        ],
        skor: [1, 1, 5, 1, 2],
        pembahasan: "Inisiatif perbaikan harus disampaikan melalui jalur yang tepat.",
        trik_cepat: "Sampaikan usulan lewat jalur yang tepat."
    },
    {
        id: 53,
        teks: "Anda melakukan kesalahan dalam pekerjaan yang belum diketahui orang lain. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Membiarkan",
            "Segera memperbaiki dan melaporkan jika diperlukan",
            "Menutupi",
            "Menyalahkan sistem",
            "Menunggu ditemukan"
        ],
        skor: [1, 5, 1, 1, 2],
        pembahasan: "Akuntabilitas dan integritas.",
        trik_cepat: "Perbaiki dan laporkan kesalahan."
    },
    {
        id: 54,
        teks: "Anda ditolak usulannya oleh atasan karena kurang tepat. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Merasa sangat kecewa",
            "Mencari alternatif usulan lain yang lebih tepat",
            "Kecewa dan melupakan",
            "Bersikeras membenarkan usulan",
            "Ditolak adalah hal baru dan wajar"
        ],
        skor: [2, 5, 2, 1, 3],
        pembahasan: "Sikap proaktif dan solutif, berorientasi pada tujuan organisasi.",
        trik_cepat: "Cari alternatif yang lebih tepat."
    },
    {
        id: 55,
        teks: "Anda mendapatkan pekerjaan dengan gaji kecil. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Mencari pekerjaan lain",
            "Keluar",
            "Tetap bersyukur dan menjalani dengan komitmen",
            "Bekerja seadanya",
            "Mengeluh"
        ],
        skor: [2, 1, 5, 1, 1],
        pembahasan: "Komitmen dan amanah pada pekerjaan yang diemban.",
        trik_cepat: "Bersyukur dan tetap berkomitmen."
    },
    {
        id: 56,
        teks: "Ketika berhasil menyelesaikan tugas, sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Puas dan berhenti berusaha",
            "Menetapkan standar kinerja baru yang lebih tinggi",
            "Merayakan berlebihan",
            "Menganggap sudah cukup",
            "Menunggu tugas berikutnya"
        ],
        skor: [1, 5, 2, 1, 2],
        pembahasan: "Continuous improvement adalah inti profesionalisme.",
        trik_cepat: "Tetapkan standar lebih tinggi."
    },
    {
        id: 57,
        teks: "Anda menerima kritik dari atasan atas hasil kerja. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Membantah",
            "Menerima dan memperbaiki sesuai arahan",
            "Diam",
            "Mengeluh ke rekan",
            "Mengabaikan"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Kritik adalah sarana perbaikan kualitas kerja.",
        trik_cepat: "Terima dan perbaiki sesuai arahan."
    },
    {
        id: 58,
        teks: "Anda melihat rekan kerja menggunakan fasilitas kantor untuk kepentingan pribadi. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Ikut menggunakan",
            "Mengingatkan dengan sopan",
            "Diam",
            "Melaporkan langsung ke atasan",
            "Menyebarkan"
        ],
        skor: [1, 5, 2, 2, 1],
        pembahasan: "Integritas dan profesionalisme dimulai dari tindakan personal.",
        trik_cepat: "Tegur dengan sopan."
    },
    {
        id: 59,
        teks: "Anda ditugaskan dalam tim yang anggotanya tidak kompeten. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak bekerja sama",
            "Membantu anggota mengembangkan kompetensi sambil tetap menyelesaikan tugas",
            "Mengerjakan semuanya sendiri",
            "Melaporkan ke atasan",
            "Mengeluh"
        ],
        skor: [1, 5, 2, 2, 1],
        pembahasan: "Profesionalisme mencakup kemampuan bekerja dalam tim yang beragam.",
        trik_cepat: "Bantu kembangkan kompetensi sambil selesaikan tugas."
    },
    {
        id: 60,
        teks: "Anda mengetahui adanya kesalahan data pada laporan yang telah dibuat. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Membiarkan",
            "Mengubah data tanpa memberi tahu",
            "Segera memperbaiki dan melaporkan kesalahan",
            "Menyalahkan rekan",
            "Menunggu atasan menemukan"
        ],
        skor: [1, 1, 5, 1, 2],
        pembahasan: "Mengakui dan memperbaiki kesalahan adalah integritas dan tanggung jawab.",
        trik_cepat: "Perbaiki dan laporkan kesalahan."
    },

    // =========================================================
    // ANTIRADIKALISME - ID 61-70 (10 soal)
    // =========================================================
    {
        id: 61,
        teks: "Anda melihat unggahan rekan kerja di media sosial yang mengandung ajakan intoleransi. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Ikut menyukai",
            "Memberikan masukan objektif dan mengingatkan pentingnya nilai kebangsaan",
            "Menyebarkan tangkapan layar ke seluruh warga",
            "Mengundurkan diri dari kepanitiaan",
            "Membiarkan karena urusan pribadi"
        ],
        skor: [1, 5, 2, 1, 2],
        pembahasan: "Antiradikalisme menuntut tindakan bijak untuk menjaga kondusivitas.",
        trik_cepat: "Beri masukan objektif, jangan sebarkan."
    },
    {
        id: 62,
        teks: "Dalam diskusi, seseorang menyampaikan pandangan yang bertentangan dengan Pancasila. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Ikut mendukung",
            "Menolak dengan argumen yang berdasar dan mengedepankan dialog",
            "Diam",
            "Menyerang pribadi",
            "Meninggalkan diskusi"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Antiradikalisme berarti menolak paham yang bertentangan dengan ideologi bangsa secara bijak.",
        trik_cepat: "Tolak dengan argumen dan dialog."
    },
    {
        id: 63,
        teks: "Anda mengetahui ada kelompok yang menyebarkan paham kekerasan di lingkungan kerja. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Bergabung",
            "Melaporkan kepada pihak berwenang sesuai prosedur",
            "Mengabaikan",
            "Menyebarkan informasi tersebut",
            "Menantang mereka langsung"
        ],
        skor: [1, 5, 1, 1, 1],
        pembahasan: "Pelaporan melalui jalur yang tepat adalah tindakan bijak.",
        trik_cepat: "Laporkan sesuai prosedur."
    },
    {
        id: 64,
        teks: "Rekan kerja menunjukkan sikap menolak keberagaman. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Ikut menolak",
            "Mengajak berdialog dan menekankan pentingnya toleransi",
            "Mengucilkan",
            "Melaporkan tanpa dialog",
            "Diam"
        ],
        skor: [1, 5, 1, 2, 2],
        pembahasan: "Dialog adalah cara bijak menghadapi intoleransi.",
        trik_cepat: "Ajak dialog dan tekankan toleransi."
    },
    {
        id: 65,
        teks: "Anda melihat konten provokatif yang memecah belah bangsa di media sosial. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menyebarkan",
            "Tidak menyebarkan dan melaporkan ke platform atau pihak berwenang",
            "Mengabaikan",
            "Mengomentari dengan emosi",
            "Membagikan ke grup"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Antiradikalisme di ruang digital berarti menolak penyebaran provokasi.",
        trik_cepat: "Jangan sebar, laporkan ke platform."
    },
    {
        id: 66,
        teks: "Dalam rapat, ada usulan yang mengarah pada diskriminasi terhadap kelompok tertentu. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Mendukung",
            "Menolak dengan argumentasi yang berdasar",
            "Diam",
            "Meninggalkan rapat",
            "Mencari dukungan"
        ],
        skor: [1, 5, 2, 1, 1],
        pembahasan: "Menolak diskriminasi adalah wujud antiradikalisme.",
        trik_cepat: "Tolak dengan argumentasi berdasar."
    },
    {
        id: 67,
        teks: "Anda diminta bergabung dengan organisasi yang memiliki paham anti-Pancasila. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Bergabung",
            "Menolak dengan tegas",
            "Bergabung tapi diam",
            "Mempelajari dulu",
            "Mengabaikan"
        ],
        skor: [1, 5, 2, 2, 1],
        pembahasan: "Menolak organisasi anti-Pancasila adalah sikap antiradikalisme.",
        trik_cepat: "Tolak dengan tegas."
    },
    {
        id: 68,
        teks: "Seorang teman menyampaikan pandangan yang berbeda ideologi tetapi tidak bertentangan dengan Pancasila. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Menolak mentah-mentah",
            "Menerima perbedaan selama tidak bertentangan dengan ideologi bangsa",
            "Menjauhi",
            "Melaporkan",
            "Memutus hubungan"
        ],
        skor: [1, 5, 1, 1, 1],
        pembahasan: "Antiradikalisme tidak berarti menolak semua perbedaan; perbedaan yang tidak bertentangan dengan Pancasila tetap diterima.",
        trik_cepat: "Terima perbedaan yang tidak bertentangan dengan Pancasila."
    },
    {
        id: 69,
        teks: "Anda melihat simbol-simbol yang menyerukan kekerasan di lingkungan kantor. Sikap Anda adalah ....",
        gambar: "",
        opsi: [
            "Mengabaikan",
            "Melaporkan kepada pihak berwenang dan mengamankan area",
            "Menyebarkan fotonya",
            "Menghapus sendiri",
            "Membiarkan"
        ],
        skor: [1, 5, 1, 2, 1],
        pembahasan: "Tindakan bijak dan sesuai prosedur dalam menghadapi ancaman radikalisme.",
        trik_cepat: "Laporkan dan amankan area."
    },
    {
        id: 70,
        teks: "Dalam kehidupan sehari-hari, sikap antiradikalisme diwujudkan dengan ....",
        gambar: "",
        opsi: [
            "Menolak semua perbedaan",
            "Berpikir bijak, menolak kekerasan, dan menerima perbedaan yang tidak bertentangan dengan ideologi bangsa",
            "Mengasingkan diri",
            "Mengikuti kelompok eksklusif",
            "Menyebarkan kebencian"
        ],
        skor: [1, 5, 1, 1, 1],
        pembahasan: "Antiradikalisme menuntut sikap bijak, menolak kekerasan, dan menerima perbedaan ideologi yang tidak bertentangan dengan Pancasila.",
        trik_cepat: "Bijak, tolak kekerasan, terima perbedaan yang sah."
    }
];

// Ekspor untuk digunakan di file lain (jika menggunakan modul)
// module.exports = soalTKP;