// File: soal_twk.js
// Bank Soal SKD CPNS 2027 - TWK (Tes Wawasan Kebangsaan)
// Penilaian: Benar = 5, Salah/Kosong = 0
// Total: 60 soal (3 soal asli + 57 soal tambahan, tanpa duplikat)

const soalTWK = [
    // =========================================================
    // SOAL ASLI (dari file sebelumnya) - ID 1-3
    // =========================================================
    {
        id: 1,
        teks: "Sebagai ideologi terbuka, Pancasila memiliki tiga dimensi penting, yaitu dimensi idealitas, normatif, dan realitas. Perwujudan dimensi normatif Pancasila tampak pada pernyataan ....",
        gambar: "",
        opsi: [
            "Nilai-nilai Pancasila dijabarkan dalam sistem perundang-undangan yang mengatur kehidupan bernegara",
            "Pancasila mampu beradaptasi dengan dinamika perkembangan zaman tanpa mengubah nilai dasarnya",
            "Pancasila mencerminkan cita-cita luhur bangsa Indonesia yang ingin dicapai bersama",
            "Pancasila bersumber dari nilai-nilai budaya asli masyarakat Indonesia",
            "Masyarakat dapat menafsirkan Pancasila secara bebas sesuai kepentingan kelompok"
        ],
        jawaban: 0,
        pembahasan: "Dimensi normatif berarti nilai-nilai Pancasila dijabarkan ke dalam suatu sistem norma atau peraturan perundang-undangan (seperti UUD NRI 1945 dan UU) sehingga memiliki daya ikat hukum dalam kehidupan bernegara.",
        trik_cepat: "Idealitas = cita-cita; Normatif = aturan/hukum; Realitas = nyata dalam kehidupan sehari-hari."
    },
    {
        id: 2,
        teks: "Menurut UUD NRI Tahun 1945 pasca-amandemen, lembaga negara yang berwenang memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD adalah ....",
        gambar: "",
        opsi: [
            "Mahkamah Agung (MA)",
            "Mahkamah Konstitusi (MK)",
            "Komisi Yudisial (KY)",
            "Majelis Permusyawaratan Rakyat (MPR)",
            "Dewan Perwakilan Rakyat (DPR)"
        ],
        jawaban: 1,
        pembahasan: "Sesuai Pasal 24C ayat (1) UUD NRI 1945, Mahkamah Konstitusi (MK) berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji UU terhadap UUD, memutus sengketa kewenangan lembaga negara, memutus pembubaran parpol, dan memutus perselisihan hasil pemilu.",
        trik_cepat: "Kata kunci 'sengketa kewenangan lembaga negara' dan 'uji UU terhadap UUD' pasti wewenang MK."
    },
    {
        id: 3,
        teks: "Sikap bela negara dapat diwujudkan oleh seorang ASN dalam menjalankan tugas sehari-hari dengan cara ....",
        gambar: "",
        opsi: [
            "Mengikuti wajib militer setiap akhir pekan",
            "Menolak seluruh produk impor dari luar negeri",
            "Memberikan pelayanan publik secara profesional, jujur, dan bebas dari praktik KKN",
            "Membangun kelompok diskusi eksklusif sesuai asal daerah",
            "Memprioritaskan kepentingan pribadi sebelum melayani masyarakat"
        ],
        jawaban: 2,
        pembahasan: "Bagi ASN, pengabdian sesuai profesi adalah bentuk nyata bela negara (Pasal 9 UU No. 3 Tahun 2002 tentang Pertahanan Negara), yakni menjalankan tugas pelayanan publik secara profesional, berintegritas, dan bebas KKN.",
        trik_cepat: "Bela negara untuk sipil/ASN = pengabdian sesuai profesi dan menjaga integritas."
    },

    // =========================================================
    // NASIONALISME - ID 4-14 (11 soal)
    // =========================================================
    {
        id: 4,
        teks: "Semboyan bangsa Indonesia yang menggambarkan persatuan dalam keberagaman adalah ....",
        gambar: "",
        opsi: [
            "Tut Wuri Handayani",
            "Bhinneka Tunggal Ika",
            "Bersatu Kita Teguh",
            "Pancasila",
            "NKRI"
        ],
        jawaban: 1,
        pembahasan: "Bhinneka Tunggal Ika berarti 'berbeda-beda tetapi tetap satu', menggambarkan persatuan bangsa yang terdiri atas berbagai suku, agama, budaya, dan bahasa.",
        trik_cepat: "Semboyan persatuan dalam keberagaman = Bhinneka Tunggal Ika."
    },
    {
        id: 5,
        teks: "Contoh penerapan sikap nasionalisme dalam kehidupan sehari-hari adalah ....",
        gambar: "",
        opsi: [
            "Mengutamakan kepentingan pribadi di atas kepentingan umum",
            "Menghargai keberagaman dan menjaga persatuan",
            "Menolak semua budaya asing tanpa seleksi",
            "Menganggap suku sendiri paling unggul",
            "Menghindari interaksi dengan kelompok berbeda"
        ],
        jawaban: 1,
        pembahasan: "Nasionalisme yang tepat adalah menghargai keberagaman dan menjaga persatuan, bukan chauvinisme atau menolak segala hal asing.",
        trik_cepat: "Nasionalisme sehat = hargai keberagaman, jaga persatuan."
    },
    {
        id: 6,
        teks: "Sikap nasionalisme terhadap lambang negara ditunjukkan dengan ....",
        gambar: "",
        opsi: [
            "Menggunakan lambang negara untuk kepentingan komersial",
            "Menjaga dan menghormati lambang negara sesuai ketentuan",
            "Mengubah bentuk lambang sesuai selera",
            "Mengabaikan aturan penggunaan lambang",
            "Memasang lambang di tempat tidak semestinya"
        ],
        jawaban: 1,
        pembahasan: "Nasionalisme menuntut penghormatan terhadap lambang negara sesuai regulasi yang berlaku.",
        trik_cepat: "Hormati lambang negara sesuai aturan."
    },
    {
        id: 7,
        teks: "Seorang pelajar lebih memilih produk dalam negeri meskipun harga sedikit lebih mahal. Sikap ini mencerminkan ....",
        gambar: "",
        opsi: [
            "Fanatisme berlebihan",
            "Cinta tanah air dan produk nasional",
            "Ketidakmampuan ekonomi",
            "Penolakan globalisasi",
            "Sikap konsumtif"
        ],
        jawaban: 1,
        pembahasan: "Mengutamakan produk dalam negeri adalah wujud cinta tanah air yang proporsional, bukan fanatisme buta.",
        trik_cepat: "Cinta produk dalam negeri = wujud nasionalisme."
    },
    {
        id: 8,
        teks: "Ketika terjadi konflik antarwarga berbeda suku, tindakan yang paling mencerminkan nasionalisme adalah ....",
        gambar: "",
        opsi: [
            "Memihak suku sendiri",
            "Menghindari keduanya",
            "Menjadi mediator yang netral dan mengedepankan persatuan",
            "Menyebarkan provokasi",
            "Melaporkan tanpa berbuat apa pun"
        ],
        jawaban: 2,
        pembahasan: "Nasionalisme menempatkan persatuan bangsa di atas kepentingan kelompok.",
        trik_cepat: "Mediator netral = mengedepankan persatuan."
    },
    {
        id: 9,
        teks: "Sikap yang bertentangan dengan nasionalisme adalah ....",
        gambar: "",
        opsi: [
            "Bangga menggunakan bahasa Indonesia",
            "Menghormati simbol negara",
            "Mengutamakan kepentingan golongan di atas kepentingan bangsa",
            "Ikut serta dalam kegiatan gotong royong",
            "Menjaga kelestarian budaya lokal"
        ],
        jawaban: 2,
        pembahasan: "Mengutamakan kepentingan golongan di atas bangsa bertentangan dengan nasionalisme.",
        trik_cepat: "Kepentingan golongan > bangsa = anti-nasionalisme."
    },
    {
        id: 10,
        teks: "Rasa cinta tanah air dapat diwujudkan melalui ....",
        gambar: "",
        opsi: [
            "Merusak fasilitas umum",
            "Menjaga kebersihan lingkungan dan fasilitas publik",
            "Mencoret-coret tempat umum",
            "Membuang sampah sembarangan",
            "Mengabaikan aturan lalu lintas"
        ],
        jawaban: 1,
        pembahasan: "Cinta tanah air diwujudkan dengan menjaga lingkungan dan fasilitas umum.",
        trik_cepat: "Jaga lingkungan = cinta tanah air."
    },
    {
        id: 11,
        teks: "Sikap yang menunjukkan kesadaran berbangsa dan bernegara adalah ....",
        gambar: "",
        opsi: [
            "Tidak peduli dengan masalah sosial",
            "Ikut serta dalam pemilihan umum dengan bijak",
            "Golput karena tidak percaya pemerintah",
            "Menyebarkan berita hoaks",
            "Mengabaikan kewajiban pajak"
        ],
        jawaban: 1,
        pembahasan: "Partisipasi bijak dalam demokrasi adalah wujud kesadaran berbangsa.",
        trik_cepat: "Partisipasi demokrasi bijak = kesadaran berbangsa."
    },
    {
        id: 12,
        teks: "Menghargai keberagaman budaya Indonesia dapat dilakukan dengan ....",
        gambar: "",
        opsi: [
            "Menganggap budaya sendiri paling tinggi",
            "Mempelajari dan menghormati budaya daerah lain",
            "Menolak pertunjukan budaya asing",
            "Menutup diri dari perbedaan",
            "Mengejek budaya yang berbeda"
        ],
        jawaban: 1,
        pembahasan: "Nasionalisme yang sehat menghargai keberagaman sebagai kekayaan bangsa.",
        trik_cepat: "Pelajari dan hormati budaya daerah lain."
    },
    {
        id: 13,
        teks: "Komitmen menjaga persatuan dan kesatuan bangsa ditunjukkan dengan ....",
        gambar: "",
        opsi: [
            "Membela teman yang bersalah karena satu suku",
            "Menolak diskriminasi dan mengedepankan dialog",
            "Menyebarkan isu SARA",
            "Membentuk kelompok eksklusif",
            "Menghindari kerja sama dengan kelompok lain"
        ],
        jawaban: 1,
        pembahasan: "Persatuan dijaga dengan menolak diskriminasi dan membangun dialog.",
        trik_cepat: "Tolak diskriminasi, utamakan dialog."
    },
    {
        id: 14,
        teks: "Salah satu ciri sikap nasionalisme yang berlebihan (chauvinisme) adalah ....",
        gambar: "",
        opsi: [
            "Menghargai bangsa lain",
            "Menganggap bangsa sendiri paling unggul dan merendahkan bangsa lain",
            "Bekerja sama internasional",
            "Mempelajari bahasa asing",
            "Menerima perbedaan"
        ],
        jawaban: 1,
        pembahasan: "Chauvinisme adalah nasionalisme sempit yang merendahkan bangsa lain.",
        trik_cepat: "Chauvinisme = merasa paling unggul, merendahkan bangsa lain."
    },

    // =========================================================
    // INTEGRITAS - ID 15-25 (11 soal)
    // =========================================================
    {
        id: 15,
        teks: "Seorang ASN di bagian pengadaan ditawari hadiah oleh rekanan proyek setelah tender selesai. Sikap paling tepat mencerminkan integritas adalah ....",
        gambar: "",
        opsi: [
            "Menerima dengan syarat tidak diunggah ke media sosial",
            "Menerima lalu menyalurkan ke rekan lain",
            "Menolak dengan sopan dan melaporkan ke unit pengendali gratifikasi",
            "Menerima karena tender sudah selesai",
            "Menunda penerimaan hingga jabatan berakhir"
        ],
        jawaban: 2,
        pembahasan: "Integritas menuntut penolakan gratifikasi dan pelaporan sesuai prosedur untuk mencegah konflik kepentingan.",
        trik_cepat: "Tolak gratifikasi dan laporkan ke unit pengendali."
    },
    {
        id: 16,
        teks: "Anda menemukan kesalahan data yang Anda input sendiri dan belum diketahui orang lain. Tindakan paling tepat adalah ....",
        gambar: "",
        opsi: [
            "Membiarkan karena belum ada yang tahu",
            "Segera memperbaiki sesuai prosedur dan melaporkan jika diperlukan",
            "Menghapus jejak kesalahan",
            "Menyalahkan sistem",
            "Menunggu sampai ditemukan"
        ],
        jawaban: 1,
        pembahasan: "Integritas dan akuntabilitas menuntut pengakuan serta perbaikan kesalahan.",
        trik_cepat: "Perbaiki dan laporkan kesalahan sendiri."
    },
    {
        id: 17,
        teks: "Seorang ASN mengetahui rekan kerja memalsukan tanda tangan laporan. Sikap yang tepat adalah ....",
        gambar: "",
        opsi: [
            "Ikut memalsukan agar kompak",
            "Diam saja karena bukan urusannya",
            "Mengingatkan rekan dan melaporkan melalui prosedur resmi",
            "Menyebarkan di media sosial",
            "Meminta imbalan agar tidak melapor"
        ],
        jawaban: 2,
        pembahasan: "Integritas mengharuskan tindakan sesuai prosedur, bukan diam atau menyebarkan tanpa dasar.",
        trik_cepat: "Ingatkan dan laporkan lewat prosedur resmi."
    },
    {
        id: 18,
        teks: "Keselarasan antara pikiran, perkataan, dan tindakan merupakan makna dari ....",
        gambar: "",
        opsi: ["Nasionalisme", "Integritas", "Bela negara", "Profesionalisme", "Antiradikalisme"],
        jawaban: 1,
        pembahasan: "Integritas adalah keselarasan pikiran, ucapan, dan tindakan yang berlandaskan kejujuran.",
        trik_cepat: "Selaras pikir-ucap-tindak = integritas."
    },
    {
        id: 19,
        teks: "Anda diminta atasan memanipulasi data laporan agar target terlihat tercapai. Sikap Anda ....",
        gambar: "",
        opsi: [
            "Menuruti karena atasan yang memerintahkan",
            "Menolak dengan sopan dan menjelaskan konsekuensi etisnya",
            "Memanipulasi sebagian kecil saja",
            "Meminta rekan lain yang melakukannya",
            "Diam dan mengabaikan"
        ],
        jawaban: 1,
        pembahasan: "Integritas tidak boleh dikompromikan, termasuk terhadap perintah atasan yang melanggar etika.",
        trik_cepat: "Tolak perintah yang melanggar etika, jelaskan konsekuensinya."
    },
    {
        id: 20,
        teks: "Seorang pegawai menerima hadiah dari pihak yang sedang diurus permohonannya. Sikap terbaik adalah ....",
        gambar: "",
        opsi: [
            "Menerima karena sudah biasa",
            "Menolak dengan sopan dan menjelaskan ketentuan",
            "Menerima lalu melaporkan kemudian",
            "Menerima jika nilainya kecil",
            "Menerima dan memberi imbalan balik"
        ],
        jawaban: 1,
        pembahasan: "Gratifikasi dari pihak yang berurusan menciptakan konflik kepentingan dan melanggar integritas.",
        trik_cepat: "Tolak dengan sopan, jelaskan ketentuan."
    },
    {
        id: 21,
        teks: "Bentuk integritas ASN dalam pelayanan publik adalah ....",
        gambar: "",
        opsi: [
            "Melayani kerabat lebih dulu",
            "Memberikan pelayanan sesuai prosedur tanpa diskriminasi",
            "Menerima tips untuk mempercepat layanan",
            "Membedakan layanan berdasarkan status sosial",
            "Menolak melayani warga yang tidak dikenal"
        ],
        jawaban: 1,
        pembahasan: "Integritas berarti adil dan konsisten menerapkan prosedur tanpa diskriminasi.",
        trik_cepat: "Layani sesuai prosedur tanpa diskriminasi."
    },
    {
        id: 22,
        teks: "Seorang ASN ditawari uang agar mempermudah perizinan yang sebenarnya tidak memenuhi syarat. Tindakan yang benar adalah ....",
        gambar: "",
        opsi: [
            "Menerima karena jumlahnya besar",
            "Menolak dan menjelaskan bahwa perizinan harus sesuai syarat",
            "Menerima lalu mengembalikan sebagian",
            "Menunda keputusan",
            "Meminta rekan yang menangani"
        ],
        jawaban: 1,
        pembahasan: "Integritas menolak segala bentuk suap dan menegakkan aturan.",
        trik_cepat: "Tolak suap, tegakkan syarat perizinan."
    },
    {
        id: 23,
        teks: "Konsistensi antara ucapan dan perbuatan merupakan indikator ....",
        gambar: "",
        opsi: ["Kreativitas", "Integritas", "Inisiatif", "Adaptasi", "Kerja sama"],
        jawaban: 1,
        pembahasan: "Konsistensi adalah inti dari integritas.",
        trik_cepat: "Konsisten ucap-perbuatan = integritas."
    },
    {
        id: 24,
        teks: "Anda melihat rekan kerja menggunakan fasilitas kantor untuk kepentingan pribadi secara berlebihan. Sikap yang tepat ....",
        gambar: "",
        opsi: [
            "Ikut menggunakan agar tidak rugi",
            "Mengingatkan dengan sopan dan melaporkan jika perlu",
            "Diam saja",
            "Menyebarkan ke media sosial",
            "Meminta bagian agar tidak melapor"
        ],
        jawaban: 1,
        pembahasan: "Integritas menuntut tindakan yang benar, dimulai dari mengingatkan secara personal.",
        trik_cepat: "Ingatkan sopan, laporkan jika perlu."
    },
    {
        id: 25,
        teks: "Seorang ASN diminta melaporkan harta kekayaannya. Sikap yang mencerminkan integritas adalah ....",
        gambar: "",
        opsi: [
            "Melaporkan hanya sebagian",
            "Melaporkan dengan jujur dan lengkap sesuai ketentuan",
            "Tidak melapor karena tidak ada yang memeriksa",
            "Melaporkan harta orang lain",
            "Menunda pelaporan"
        ],
        jawaban: 1,
        pembahasan: "Kejujuran dalam LHKPN adalah wujud integritas ASN.",
        trik_cepat: "LHKPN jujur dan lengkap = integritas."
    },

    // =========================================================
    // BELA NEGARA - ID 26-35 (10 soal)
    // =========================================================
    {
        id: 26,
        teks: "Nilai dasar bela negara menurut UUD 1945 tercantum dalam ....",
        gambar: "",
        opsi: ["Pasal 27 ayat (3)", "Pasal 28", "Pasal 31", "Pasal 33", "Pasal 34"],
        jawaban: 0,
        pembahasan: "Pasal 27 ayat (3) UUD 1945 menyatakan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.",
        trik_cepat: "Bela negara = Pasal 27 ayat (3) UUD 1945."
    },
    {
        id: 27,
        teks: "Bela negara dalam bidang ekonomi dapat diwujudkan dengan ....",
        gambar: "",
        opsi: [
            "Menolak semua investasi asing",
            "Meningkatkan produk domestik dan daya saing bangsa",
            "Menimbun barang kebutuhan pokok",
            "Menghindari pajak",
            "Membeli produk impor sebanyak mungkin"
        ],
        jawaban: 1,
        pembahasan: "Bela negara ekonomi berarti memperkuat kemandirian dan daya saing bangsa.",
        trik_cepat: "Bela negara ekonomi = produk domestik dan daya saing."
    },
    {
        id: 28,
        teks: "Ancaman nonmiliter terhadap NKRI contohnya adalah ....",
        gambar: "",
        opsi: [
            "Invasi militer negara lain",
            "Disinformasi dan hoaks yang memecah belah bangsa",
            "Serangan udara",
            "Blokade laut",
            "Penembakan perbatasan"
        ],
        jawaban: 1,
        pembahasan: "Disinformasi adalah ancaman nonmiliter yang mengancam persatuan.",
        trik_cepat: "Hoaks/disinformasi = ancaman nonmiliter."
    },
    {
        id: 29,
        teks: "Seorang warga negara ikut serta dalam kegiatan ronda malam. Ini adalah wujud ....",
        gambar: "",
        opsi: [
            "Hak asasi manusia",
            "Bela negara melalui keamanan lingkungan",
            "Kewajiban pajak",
            "Kebebasan berekspresi",
            "Otonomi daerah"
        ],
        jawaban: 1,
        pembahasan: "Ronda malam adalah bentuk bela negara dalam menjaga keamanan lingkungan.",
        trik_cepat: "Ronda = bela negara keamanan lingkungan."
    },
    {
        id: 30,
        teks: "Sikap bela negara bagi pelajar dapat ditunjukkan dengan ....",
        gambar: "",
        opsi: [
            "Mengikuti tawuran antarsekolah",
            "Belajar dengan sungguh-sungguh untuk kemajuan bangsa",
            "Membolos pelajaran",
            "Menyebarkan hoaks di media sosial",
            "Mengabaikan aturan sekolah"
        ],
        jawaban: 1,
        pembahasan: "Prestasi belajar adalah kontribusi pelajar bagi kemajuan bangsa.",
        trik_cepat: "Belajar sungguh-sungguh = bela negara pelajar."
    },
    {
        id: 31,
        teks: "Ketahanan nasional di bidang ideologi berarti ....",
        gambar: "",
        opsi: [
            "Menolak semua ideologi asing tanpa seleksi",
            "Mempertahankan Pancasila sebagai ideologi bangsa dan menangkal radikalisme",
            "Mengizinkan ideologi yang bertentangan dengan Pancasila",
            "Mengabaikan pendidikan ideologi",
            "Membiarkan paham separatis berkembang"
        ],
        jawaban: 1,
        pembahasan: "Ketahanan ideologi berarti menjaga Pancasila dari ancaman ideologi yang bertentangan.",
        trik_cepat: "Ketahanan ideologi = jaga Pancasila, tangkal radikalisme."
    },
    {
        id: 32,
        teks: "Sumpah Pemuda 1928 merupakan tonggak sejarah yang menunjukkan ....",
        gambar: "",
        opsi: [
            "Penjajahan Belanda berakhir",
            "Kebangkitan kesadaran berbangsa dan bernegara",
            "Kemerdekaan Indonesia",
            "Pembentukan NKRI",
            "Berdirinya Budi Utomo"
        ],
        jawaban: 1,
        pembahasan: "Sumpah Pemuda menandai kebangkitan kesadaran berbangsa.",
        trik_cepat: "Sumpah Pemuda = kebangkitan kesadaran berbangsa."
    },
    {
        id: 33,
        teks: "Salah satu nilai bela negara adalah 'rela berkorban'. Contohnya ....",
        gambar: "",
        opsi: [
            "Menuntut imbalan setiap kali membantu",
            "Menyumbangkan waktu dan tenaga untuk kegiatan sosial tanpa pamrih",
            "Bekerja hanya untuk uang",
            "Menolak tugas tambahan",
            "Memprioritaskan kepentingan pribadi"
        ],
        jawaban: 1,
        pembahasan: "Rela berkorban berarti memberikan kontribusi tanpa mengharapkan imbalan.",
        trik_cepat: "Rela berkorban = kontribusi tanpa pamrih."
    },
    {
        id: 34,
        teks: "Ancaman terhadap kedaulatan negara di bidang maritim dapat berupa ....",
        gambar: "",
        opsi: [
            "Penangkapan ikan oleh nelayan lokal",
            "Pelanggaran wilayah laut oleh kapal asing",
            "Pembangunan pelabuhan domestik",
            "Patroli bersama",
            "Kerja sama internasional"
        ],
        jawaban: 1,
        pembahasan: "Pelanggaran wilayah laut oleh kapal asing mengancam kedaulatan maritim.",
        trik_cepat: "Kapal asing melanggar wilayah = ancaman kedaulatan maritim."
    },
    {
        id: 35,
        teks: "Wujud bela negara dalam bidang sosial budaya adalah ....",
        gambar: "",
        opsi: [
            "Menolak semua budaya asing",
            "Melestarikan budaya lokal dan menjaga persatuan dalam keberagaman",
            "Menganggap budaya sendiri paling unggul",
            "Mengabaikan tradisi",
            "Menyebarkan kebencian antarbudaya"
        ],
        jawaban: 1,
        pembahasan: "Bela negara sosial budaya berarti menjaga kekayaan budaya dan persatuan.",
        trik_cepat: "Lestarikan budaya lokal, jaga persatuan."
    },

    // =========================================================
    // EMPAT KONSENSUS KEBANGSAAN - ID 36-47 (12 soal)
    // =========================================================
    {
        id: 36,
        teks: "Dasar negara Republik Indonesia adalah ....",
        gambar: "",
        opsi: ["UUD NRI Tahun 1945", "Pancasila", "Bhinneka Tunggal Ika", "NKRI", "TAP MPR"],
        jawaban: 1,
        pembahasan: "Pancasila adalah dasar negara dan ideologi bangsa Indonesia.",
        trik_cepat: "Dasar negara = Pancasila."
    },
    {
        id: 37,
        teks: "Lembaga yang berwenang mengubah UUD NRI Tahun 1945 adalah ....",
        gambar: "",
        opsi: ["Presiden", "DPR", "MPR", "Mahkamah Agung", "Mahkamah Konstitusi"],
        jawaban: 2,
        pembahasan: "Kewenangan mengubah dan menetapkan UUD berada pada MPR.",
        trik_cepat: "Ubah UUD = wewenang MPR."
    },
    {
        id: 38,
        teks: "Tujuan dibentuknya NKRI sebagaimana tercantum dalam Pembukaan UUD 1945 adalah, kecuali ....",
        gambar: "",
        opsi: [
            "Melindungi segenap bangsa Indonesia",
            "Memajukan kesejahteraan umum",
            "Mencerdaskan kehidupan bangsa",
            "Ikut melaksanakan ketertiban dunia",
            "Memperluas wilayah negara"
        ],
        jawaban: 4,
        pembahasan: "Tujuan negara dalam alinea keempat Pembukaan UUD 1945 tidak mencantumkan perluasan wilayah.",
        trik_cepat: "Tujuan NKRI: lindungi, sejahterakan, cerdaskan, ketertiban dunia — bukan perluas wilayah."
    },
    {
        id: 39,
        teks: "Nilai yang terkandung dalam sila kedua Pancasila adalah ....",
        gambar: "",
        opsi: [
            "Kekuasaan mutlak pemerintah",
            "Penghormatan terhadap hak asasi manusia dan martabat setiap manusia",
            "Persatuan bangsa",
            "Musyawarah mufakat",
            "Keadilan sosial"
        ],
        jawaban: 1,
        pembahasan: "Sila kedua 'Kemanusiaan yang Adil dan Beradab' mengandung penghormatan terhadap HAM dan martabat manusia.",
        trik_cepat: "Sila kedua = kemanusiaan, HAM, martabat."
    },
    {
        id: 40,
        teks: "Pengamalan sila kelima Pancasila diwujudkan dengan ....",
        gambar: "",
        opsi: [
            "Bersikap adil tanpa membeda-bedakan orang lain",
            "Memaksakan kehendak",
            "Mengutamakan golongan",
            "Menolak musyawarah",
            "Mengabaikan kepentingan bersama"
        ],
        jawaban: 0,
        pembahasan: "Sila kelima 'Keadilan Sosial' diwujudkan dengan sikap adil terhadap semua orang.",
        trik_cepat: "Sila kelima = keadilan sosial, adil tanpa diskriminasi."
    },
    {
        id: 41,
        teks: "Makna demokrasi Pancasila adalah ....",
        gambar: "",
        opsi: [
            "Kekuasaan mutlak pemerintah",
            "Pemerintahan tanpa hukum",
            "Seluruh keputusan ditentukan presiden",
            "Musyawarah mufakat yang mengedepankan kepentingan bersama",
            "Dominasi partai politik"
        ],
        jawaban: 3,
        pembahasan: "Demokrasi Pancasila mengedepankan musyawarah mufakat.",
        trik_cepat: "Demokrasi Pancasila = musyawarah mufakat."
    },
    {
        id: 42,
        teks: "Kedudukan UUD NRI Tahun 1945 dalam hierarki peraturan perundang-undangan adalah ....",
        gambar: "",
        opsi: [
            "Di bawah undang-undang",
            "Sumber hukum tertinggi",
            "Setara dengan Perpres",
            "Di bawah Perda",
            "Hanya pedoman"
        ],
        jawaban: 1,
        pembahasan: "UUD 1945 adalah hukum dasar dan sumber hukum tertinggi.",
        trik_cepat: "UUD 1945 = sumber hukum tertinggi."
    },
    {
        id: 43,
        teks: "Bhinneka Tunggal Ika menegaskan bahwa ....",
        gambar: "",
        opsi: [
            "Perbedaan harus dihilangkan",
            "Persatuan dalam keberagaman adalah kekuatan bangsa",
            "Budaya asing harus ditolak",
            "Hanya satu budaya yang sah",
            "Perbedaan adalah ancaman"
        ],
        jawaban: 1,
        pembahasan: "Bhinneka Tunggal Ika menegaskan persatuan dalam keberagaman.",
        trik_cepat: "Bhinneka Tunggal Ika = persatuan dalam keberagaman."
    },
    {
        id: 44,
        teks: "Sila ketiga Pancasila 'Persatuan Indonesia' menekankan ....",
        gambar: "",
        opsi: [
            "Dominasi suku tertentu",
            "Mengutamakan persatuan bangsa di atas kepentingan golongan",
            "Menolak keberagaman",
            "Sentralisasi kekuasaan",
            "Penyeragaman budaya"
        ],
        jawaban: 1,
        pembahasan: "Sila ketiga menekankan persatuan yang mengatasi kepentingan golongan.",
        trik_cepat: "Sila ketiga = persatuan di atas kepentingan golongan."
    },
    {
        id: 45,
        teks: "Pembukaan UUD 1945 alinea pertama mengandung ....",
        gambar: "",
        opsi: [
            "Tujuan negara",
            "Pernyataan bahwa kemerdekaan adalah hak segala bangsa",
            "Dasar negara",
            "Bentuk negara",
            "Sistem pemerintahan"
        ],
        jawaban: 1,
        pembahasan: "Alinea pertama Pembukaan UUD 1945 menyatakan kemerdekaan adalah hak segala bangsa.",
        trik_cepat: "Alinea pertama = kemerdekaan hak segala bangsa."
    },
    {
        id: 46,
        teks: "Pasal 1 ayat (3) UUD 1945 menyatakan bahwa Indonesia adalah negara ....",
        gambar: "",
        opsi: ["Serikat", "Hukum", "Federal", "Monarki", "Kesatuan"],
        jawaban: 1,
        pembahasan: "Pasal 1 ayat (3) menyatakan Indonesia adalah negara hukum.",
        trik_cepat: "Pasal 1 ayat (3) = negara hukum."
    },
    {
        id: 47,
        teks: "Sikap yang sesuai dengan nilai Bhinneka Tunggal Ika adalah ....",
        gambar: "",
        opsi: [
            "Menolak tetangga yang berbeda agama",
            "Menghormati perayaan hari besar agama lain",
            "Memaksakan keyakinan kepada orang lain",
            "Mengucilkan kelompok minoritas",
            "Menyebarkan kebencian"
        ],
        jawaban: 1,
        pembahasan: "Menghormati perayaan agama lain adalah wujud Bhinneka Tunggal Ika.",
        trik_cepat: "Hormati perayaan agama lain = Bhinneka Tunggal Ika."
    },

    // =========================================================
    // BAHASA INDONESIA - ID 48-60 (13 soal)
    // =========================================================
    {
        id: 48,
        teks: "Penulisan kata yang sesuai kaidah ejaan adalah ....",
        gambar: "",
        opsi: ["aktifitas", "aktivitas", "aktifitas", "activitas", "aktipitas"],
        jawaban: 1,
        pembahasan: "Kata baku yang benar adalah 'aktivitas'.",
        trik_cepat: "Kata baku: aktivitas (bukan aktifitas)."
    },
    {
        id: 49,
        teks: "Kalimat efektif adalah ....",
        gambar: "",
        opsi: [
            "Kalimat yang panjang dan bertele-tele",
            "Kalimat yang singkat, jelas, dan tidak mengulang informasi yang sama",
            "Kalimat yang menggunakan banyak kata konjungsi",
            "Kalimat yang sulit dipahami",
            "Kalimat yang selalu menggunakan istilah asing"
        ],
        jawaban: 1,
        pembahasan: "Kalimat efektif harus singkat, jelas, dan tidak boros kata.",
        trik_cepat: "Efektif = singkat, jelas, tidak boros kata."
    },
    {
        id: 50,
        teks: "Ide pokok paragraf biasanya terdapat pada ....",
        gambar: "",
        opsi: [
            "Kalimat terakhir saja",
            "Kalimat pertama atau kalimat utama",
            "Kata sambung",
            "Kalimat penjelas",
            "Judul saja"
        ],
        jawaban: 1,
        pembahasan: "Ide pokok terdapat pada kalimat utama yang biasanya di awal atau akhir paragraf.",
        trik_cepat: "Ide pokok = kalimat utama."
    },
    {
        id: 51,
        teks: "Penulisan huruf kapital yang benar adalah ....",
        gambar: "",
        opsi: ["hari senin", "Hari senin", "hari Senin", "Hari Senin", "HARI SENIN"],
        jawaban: 3,
        pembahasan: "Nama hari ditulis dengan huruf kapital di awal kata: 'Hari Senin'.",
        trik_cepat: "Nama hari = kapital di awal kata."
    },
    {
        id: 52,
        teks: "Kata 'di' sebagai kata depan ditulis ....",
        gambar: "",
        opsi: [
            "Serangkai dengan kata berikutnya",
            "Terpisah dari kata berikutnya",
            "Dengan tanda hubung",
            "Selalu kapital",
            "Tidak perlu ditulis"
        ],
        jawaban: 1,
        pembahasan: "'Di' sebagai kata depan (tempat) ditulis terpisah, misalnya 'di kantor'.",
        trik_cepat: "Di (tempat) = terpisah; di- (awalan) = serangkai."
    },
    {
        id: 53,
        teks: "Kalimat berikut yang paling efektif adalah ....",
        gambar: "",
        opsi: [
            "Para hadirin-hadirun sekalian dimohon untuk duduk.",
            "Para hadirin dimohon duduk.",
            "Hadirin-hadirun sekalian dimohon duduk.",
            "Para hadirin sekalian dimohon untuk duduk.",
            "Hadirin sekalian para dimohon duduk."
        ],
        jawaban: 1,
        pembahasan: "'Para' sudah bermakna jamak, sehingga tidak perlu 'hadirin-hadirun' atau 'sekalian' yang berlebihan.",
        trik_cepat: "Hindari pemborosan kata 'para...sekalian'."
    },
    {
        id: 54,
        teks: "Penggunaan tanda baca yang benar adalah ....",
        gambar: "",
        opsi: [
            "Saya membeli buku, pensil dan pulpen.",
            "Saya membeli buku, pensil, dan pulpen.",
            "Saya membeli buku pensil dan pulpen.",
            "Saya membeli buku; pensil; dan pulpen.",
            "Saya membeli buku - pensil - dan pulpen."
        ],
        jawaban: 1,
        pembahasan: "Tanda koma digunakan sebelum 'dan' dalam perincian tiga unsur atau lebih.",
        trik_cepat: "Perincian 3+ unsur = koma sebelum 'dan'."
    },
    {
        id: 55,
        teks: "Kata baku dari 'nggak' adalah ....",
        gambar: "",
        opsi: ["Tidak", "Enggak", "Nggak", "Tak", "Gak"],
        jawaban: 0,
        pembahasan: "Kata baku dalam bahasa Indonesia adalah 'tidak'.",
        trik_cepat: "Baku 'nggak' = tidak."
    },
    {
        id: 56,
        teks: "Kalimat 'Kami semua hadir' mengandung ....",
        gambar: "",
        opsi: [
            "Pemborosan kata",
            "Kesalahan ejaan",
            "Kalimat tidak efektif karena 'semua' dan 'kami' bermakna jamak",
            "Kalimat efektif",
            "Kesalahan tanda baca"
        ],
        jawaban: 2,
        pembahasan: "'Kami' sudah bermakna jamak, sehingga 'semua' tidak diperlukan.",
        trik_cepat: "'Kami' + 'semua' = mubazir."
    },
    {
        id: 57,
        teks: "Penulisan kata 'antar' yang benar adalah ....",
        gambar: "",
        opsi: [
            "antar siswa",
            "antarsiswa",
            "antar-siswa",
            "antarsiswa-siswa",
            "antar Siswa"
        ],
        jawaban: 1,
        pembahasan: "'Antar' sebagai bentuk terikat ditulis serangkai: 'antarsiswa'.",
        trik_cepat: "Antar- (bentuk terikat) = serangkai."
    },
    {
        id: 58,
        teks: "Gagasan utama paragraf adalah ....",
        gambar: "",
        opsi: [
            "Kalimat penjelas",
            "Inti pembicaraan paragraf",
            "Kata penghubung",
            "Contoh dalam paragraf",
            "Kalimat terpanjang"
        ],
        jawaban: 1,
        pembahasan: "Gagasan utama adalah inti pembicaraan yang dikembangkan oleh kalimat penjelas.",
        trik_cepat: "Gagasan utama = inti paragraf."
    },
    {
        id: 59,
        teks: "Kalimat berikut yang menggunakan kata baku adalah ....",
        gambar: "",
        opsi: [
            "Dia memberi tahu saya kemarin.",
            "Dia memberitahu saya kemarin.",
            "Dia memberitahukan saya kemarin.",
            "Dia memberi tahukan saya kemarin.",
            "Dia memberitahu-kan saya kemarin."
        ],
        jawaban: 2,
        pembahasan: "Kata baku yang tepat adalah 'memberitahukan' (memberi tahu = memberitahukan).",
        trik_cepat: "Baku: memberitahukan."
    },
    {
        id: 60,
        teks: "Penulisan kata depan 'ke' dan 'di' yang benar adalah ....",
        gambar: "",
        opsi: [
            "ke kantor dan dikantor",
            "kekantor dan di kantor",
            "ke kantor dan di kantor",
            "kekantor dan dikantor",
            "ke-kantor dan di-kantor"
        ],
        jawaban: 2,
        pembahasan: "Kata depan 'ke' dan 'di' (menunjukkan tempat) ditulis terpisah dari kata yang mengikutinya: 'ke kantor' dan 'di kantor'.",
        trik_cepat: "Kata depan tempat (ke, di) = terpisah."
    }
];

// Ekspor untuk digunakan di file lain (jika menggunakan modul)
// module.exports = soalTWK;