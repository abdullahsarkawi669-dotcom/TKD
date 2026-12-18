// File: soal_tiu.js
// Bank Soal SKD CPNS 2027 - TIU (Tes Intelegensia Umum)
// Penilaian: Benar = 5, Salah/Kosong = 0
// Total: 70 soal (3 soal asli + 67 soal tambahan)

const soalTIU = [
    // =========================================================
    // SOAL ASLI (dari file sebelumnya) - ID 1-3
    // =========================================================
    {
        id: 1,
        teks: "Semua peserta seleksi CPNS wajib mengikuti tes SKD. Sebagian pelamar di instansi X adalah peserta seleksi CPNS. Simpulan yang paling tepat adalah ....",
        gambar: "",
        opsi: [
            "Semua pelamar di instansi X wajib mengikuti tes SKD",
            "Sebagian pelamar di instansi X wajib mengikuti tes SKD",
            "Tidak ada pelamar di instansi X yang mengikuti tes SKD",
            "Semua peserta seleksi CPNS adalah pelamar di instansi X",
            "Pelamar yang tidak wajib mengikuti SKD pasti berasal dari instansi X"
        ],
        jawaban: 1,
        pembahasan: "Premis 1 (Semua): Peserta CPNS $\\rightarrow$ Wajib SKD.<br>Premis 2 (Sebagian): Pelamar instansi X $\\rightarrow$ Peserta CPNS.<br>Maka simpulannya bersifat partikular (sebagian): <b>Sebagian pelamar di instansi X wajib mengikuti tes SKD</b>.",
        trik_cepat: "Silogisme 'Semua + Sebagian' selalu menghasilkan kesimpulan 'Sebagian'."
    },
    {
        id: 2,
        teks: "Nilai dari $\\frac{3}{4} \\times 2,4 + 1,2 \\div 0,4$ adalah ....",
        gambar: "",
        opsi: ["$3,6$", "$4,2$", "$4,8$", "$5,0$", "$5,4$"],
        jawaban: 2,
        pembahasan: "Kerjakan perkalian dan pembagian terlebih dahulu:<br>$\\frac{3}{4} \\times 2,4 = 3 \\times 0,6 = 1,8$.<br>$1,2 \\div 0,4 = 3$.<br>Jumlahkan: $1,8 + 3 = 4,8$.",
        trik_cepat: "Bagi $2,4$ dengan $4$ dulu ($0,6$), kalikan $3$ ($1,8$), lalu tambah $12/4$ ($3$)."
    },
    {
        id: 3,
        teks: "Sebuah proyek pembangunan jembatan dapat diselesaikan oleh $12$ pekerja dalam waktu $20$ hari. Jika proyek tersebut ingin dipercepat dan selesai dalam waktu $15$ hari, jumlah tambahan pekerja yang dibutuhkan adalah ....",
        gambar: "",
        opsi: ["$3$ orang", "$4$ orang", "$5$ orang", "$6$ orang", "$16$ orang"],
        jawaban: 1,
        pembahasan: "Perbandingan berbalik nilai:<br>$12 \\times 20 = P \\times 15$<br>$240 = 15P$<br>$P = 16$ orang.<br>Tambahan pekerja = $16 - 12 = 4$ orang.",
        trik_cepat: "Hati-hati jebakan kata <b>tambahan</b>! Kurangi total pekerja baru ($16$) dengan pekerja awal ($12$)."
    },

    // =========================================================
    // KEMAMPUAN VERBAL: SILOGISME - ID 4-15 (12 soal)
    // =========================================================
    {
        id: 4,
        teks: "Semua dokter adalah sarjana. Sebagian sarjana adalah dosen. Simpulan yang benar adalah ....",
        gambar: "",
        opsi: [
            "Semua dokter adalah dosen",
            "Sebagian dokter adalah dosen",
            "Tidak dapat disimpulkan hubungan pasti antara dokter dan dosen",
            "Semua dosen adalah dokter",
            "Tidak ada dokter yang menjadi dosen"
        ],
        jawaban: 2,
        pembahasan: "Informasi yang pasti hanya bahwa semua dokter adalah sarjana. Hubungan dokter dengan dosen tidak dapat dipastikan karena premis kedua hanya menyebut 'sebagian sarjana'.",
        trik_cepat: "Jika premis kedua partikular dan tidak menghubungkan term tengah secara langsung, simpulan pasti tidak dapat ditentukan."
    },
    {
        id: 5,
        teks: "Semua peserta ujian harus membawa kartu peserta. Budi mengikuti ujian. Simpulan yang benar adalah ....",
        gambar: "",
        opsi: [
            "Budi tidak membawa kartu peserta",
            "Budi membawa kartu peserta",
            "Budi mungkin membawa kartu peserta",
            "Budi adalah panitia",
            "Budi tidak mengikuti ujian"
        ],
        jawaban: 1,
        pembahasan: "Semua peserta wajib membawa kartu. Budi adalah peserta. Maka Budi wajib membawa kartu peserta.",
        trik_cepat: "Modus ponens: Semua A adalah B; x adalah A; maka x adalah B."
    },
    {
        id: 6,
        teks: "Jika semua pegawai perusahaan mendapatkan kartu identitas dan Andi adalah pegawai perusahaan, maka ....",
        gambar: "",
        opsi: [
            "Andi tidak memiliki kartu identitas",
            "Andi memiliki kartu identitas",
            "Semua pemilik kartu identitas adalah pegawai",
            "Andi bukan pegawai",
            "Andi mungkin pegawai"
        ],
        jawaban: 1,
        pembahasan: "Silogisme kategoris: semua pegawai punya kartu, Andi pegawai, maka Andi punya kartu identitas.",
        trik_cepat: "Premis universal berlaku untuk setiap anggota yang memenuhi syarat."
    },
    {
        id: 7,
        teks: "Semua pegawai wajib mematuhi peraturan kantor. Andi adalah pegawai. Simpulan yang benar adalah ....",
        gambar: "",
        opsi: [
            "Andi boleh mengabaikan peraturan",
            "Andi wajib mematuhi peraturan kantor",
            "Andi tidak wajib mematuhi",
            "Andi adalah atasan",
            "Andi bukan pegawai"
        ],
        jawaban: 1,
        pembahasan: "Silogisme langsung: premis universal berlaku untuk Andi sebagai anggota himpunan pegawai.",
        trik_cepat: "Semua A adalah B; x adalah A; maka x adalah B."
    },
    {
        id: 8,
        teks: "Semua dokter adalah tenaga kesehatan. Sebagian tenaga kesehatan bekerja di rumah sakit. Simpulan yang tepat adalah ....",
        gambar: "",
        opsi: [
            "Semua dokter bekerja di rumah sakit",
            "Sebagian dokter mungkin bekerja di rumah sakit",
            "Tidak ada dokter yang bekerja di rumah sakit",
            "Semua tenaga kesehatan adalah dokter",
            "Dokter tidak mungkin bekerja di rumah sakit"
        ],
        jawaban: 1,
        pembahasan: "Tidak dapat dipastikan semua dokter bekerja di RS, tetapi mungkin sebagian karena dokter termasuk tenaga kesehatan.",
        trik_cepat: "Premis 'sebagian' tidak pernah menghasilkan simpulan 'semua'."
    },
    {
        id: 9,
        teks: "Jika hujan turun, maka jalan basah. Jalan tidak basah. Simpulan yang benar adalah ....",
        gambar: "",
        opsi: [
            "Hujan turun",
            "Hujan tidak turun",
            "Jalan mungkin basah",
            "Hujan turun sebentar",
            "Tidak dapat disimpulkan"
        ],
        jawaban: 1,
        pembahasan: "Modus tollens: jika P maka Q; tidak Q; maka tidak P. Karena jalan tidak basah, hujan tidak turun.",
        trik_cepat: "Modus tollens: $P \\rightarrow Q$, $\\neg Q$, maka $\\neg P$."
    },
    {
        id: 10,
        teks: "Semua mahasiswa wajib memiliki kartu identitas. Rina adalah mahasiswa. Simpulan yang benar adalah ....",
        gambar: "",
        opsi: [
            "Rina tidak wajib memiliki kartu",
            "Rina wajib memiliki kartu identitas",
            "Rina mungkin memiliki kartu",
            "Rina bukan mahasiswa",
            "Kartu identitas hanya untuk mahasiswa"
        ],
        jawaban: 1,
        pembahasan: "Silogisme kategoris: semua mahasiswa wajib punya kartu, Rina mahasiswa, maka Rina wajib punya kartu identitas.",
        trik_cepat: "Premis universal + anggota himpunan = simpulan pasti."
    },
    {
        id: 11,
        teks: "Sebagian orang yang memiliki kemampuan fisik baik mengikuti perlombaan. Simpulan yang tepat adalah ....",
        gambar: "",
        opsi: [
            "Semua atlet mengikuti perlombaan",
            "Sebagian atlet mungkin mengikuti perlombaan",
            "Tidak ada atlet yang mengikuti perlombaan",
            "Semua yang mengikuti perlombaan adalah atlet",
            "Kemampuan fisik tidak relevan"
        ],
        jawaban: 1,
        pembahasan: "Dari premis 'sebagian' tidak dapat disimpulkan 'semua', hanya 'mungkin sebagian'.",
        trik_cepat: "Kata kunci 'sebagian' selalu membatasi simpulan menjadi partikular."
    },
    {
        id: 12,
        teks: "Jika semua A adalah B dan semua B adalah C, maka ....",
        gambar: "",
        opsi: [
            "Semua A adalah C",
            "Semua C adalah A",
            "Sebagian A adalah C",
            "Tidak ada A yang C",
            "A dan C tidak berhubungan"
        ],
        jawaban: 0,
        pembahasan: "Silogisme transitif: $A \\subseteq B$ dan $B \\subseteq C$, maka $A \\subseteq C$.",
        trik_cepat: "Rantai 'semua-semua' menghasilkan 'semua'."
    },
    {
        id: 13,
        teks: "Semua guru di sekolah X adalah sarjana. Pak Budi adalah guru di sekolah X. Maka ....",
        gambar: "",
        opsi: [
            "Pak Budi mungkin sarjana",
            "Pak Budi adalah sarjana",
            "Pak Budi bukan sarjana",
            "Pak Budi tidak mengajar",
            "Tidak dapat disimpulkan"
        ],
        jawaban: 1,
        pembahasan: "Silogisme kategoris langsung: semua guru sekolah X sarjana, Pak Budi guru sekolah X, maka Pak Budi sarjana.",
        trik_cepat: "Semua A adalah B; x adalah A; maka x adalah B."
    },
    {
        id: 14,
        teks: "Jika tidak ada siswa yang terlambat, maka semua siswa hadir tepat waktu. Kenyataannya ada siswa yang terlambat. Simpulan yang benar adalah ....",
        gambar: "",
        opsi: [
            "Semua siswa hadir tepat waktu",
            "Tidak benar bahwa tidak ada siswa yang terlambat",
            "Tidak ada siswa yang hadir",
            "Semua siswa terlambat",
            "Tidak dapat disimpulkan"
        ],
        jawaban: 1,
        pembahasan: "Negasi dari 'tidak ada yang terlambat' adalah 'ada yang terlambat'. Pernyataan 'ada siswa terlambat' membenarkan negasi tersebut.",
        trik_cepat: "Negasi 'tidak ada' = 'ada'; negasi 'semua' = 'sebagian tidak'."
    },
    {
        id: 15,
        teks: "Semua karyawan yang rajin mendapat bonus. Dina tidak mendapat bonus. Simpulan yang benar adalah ....",
        gambar: "",
        opsi: [
            "Dina karyawan rajin",
            "Dina bukan karyawan rajin",
            "Dina mungkin rajin",
            "Dina bukan karyawan",
            "Tidak dapat disimpulkan"
        ],
        jawaban: 1,
        pembahasan: "Modus tollens: rajin $\\rightarrow$ bonus; tidak bonus $\\rightarrow$ tidak rajin.",
        trik_cepat: "Jika akibat tidak terjadi, sebab juga tidak terjadi (modus tollens)."
    },

    // =========================================================
    // KEMAMPUAN VERBAL: PENALARAN INDUKTIF (DERET) - ID 16-27 (12 soal)
    // =========================================================
    {
        id: 16,
        teks: "Pola bilangan: 2, 5, 10, 17, 26, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["35", "37", "39", "41", "43"],
        jawaban: 1,
        pembahasan: "Penambahan +3, +5, +7, +9, +11. Maka $26 + 11 = 37$.",
        trik_cepat: "Selisih antar suku membentuk deret ganjil: 3, 5, 7, 9, 11."
    },
    {
        id: 17,
        teks: "Deret: 100, 90, 75, 55, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["40", "35", "30", "25", "20"],
        jawaban: 2,
        pembahasan: "Pengurangan -10, -15, -20, -25. Maka $55 - 25 = 30$.",
        trik_cepat: "Selisih bertambah 5 setiap langkah: 10, 15, 20, 25."
    },
    {
        id: 18,
        teks: "Deret: 4, 8, 16, 32, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["48", "56", "64", "72", "80"],
        jawaban: 2,
        pembahasan: "Setiap angka dikali 2. Maka $32 \\times 2 = 64$.",
        trik_cepat: "Deret geometri dengan rasio 2."
    },
    {
        id: 19,
        teks: "Deret: 5, 10, 20, 40, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["60", "70", "80", "90", "100"],
        jawaban: 2,
        pembahasan: "Setiap angka dikali 2. Maka $40 \\times 2 = 80$.",
        trik_cepat: "Deret geometri dengan rasio 2."
    },
    {
        id: 20,
        teks: "Deret: 7, 14, 28, 56, 112, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["200", "210", "224", "230", "240"],
        jawaban: 2,
        pembahasan: "Setiap angka dikali 2. Maka $112 \\times 2 = 224$.",
        trik_cepat: "Deret geometri dengan rasio 2."
    },
    {
        id: 21,
        teks: "Deret: 100, 90, 81, 73, 66, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["58", "60", "62", "64", "65"],
        jawaban: 1,
        pembahasan: "Pengurangan -10, -9, -8, -7, -6. Maka $66 - 6 = 60$.",
        trik_cepat: "Selisih mengecil satu per satu: 10, 9, 8, 7, 6."
    },
    {
        id: 22,
        teks: "Deret: 3, 6, 12, 24, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["36", "42", "48", "54", "60"],
        jawaban: 2,
        pembahasan: "Setiap angka dikali 2. Maka $24 \\times 2 = 48$.",
        trik_cepat: "Deret geometri dengan rasio 2."
    },
    {
        id: 23,
        teks: "Deret: 1, 4, 9, 16, 25, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["30", "32", "36", "40", "49"],
        jawaban: 2,
        pembahasan: "Kuadrat bilangan asli: $1^2, 2^2, 3^2, 4^2, 5^2, 6^2 = 36$.",
        trik_cepat: "Kenali pola kuadrat: 1, 4, 9, 16, 25, 36, 49, ..."
    },
    {
        id: 24,
        teks: "Deret: 2, 3, 5, 8, 12, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["15", "16", "17", "18", "20"],
        jawaban: 2,
        pembahasan: "Penambahan +1, +2, +3, +4, +5. Maka $12 + 5 = 17$.",
        trik_cepat: "Selisih bertambah 1: 1, 2, 3, 4, 5."
    },
    {
        id: 25,
        teks: "Deret: 10, 8, 6, 4, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["1", "2", "3", "0", "-1"],
        jawaban: 1,
        pembahasan: "Pengurangan -2 setiap langkah. Maka $4 - 2 = 2$.",
        trik_cepat: "Deret aritmetika dengan beda -2."
    },
    {
        id: 26,
        teks: "Deret: 81, 27, 9, 3, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["0", "1", "2", "3", "6"],
        jawaban: 1,
        pembahasan: "Setiap angka dibagi 3. Maka $3 \\div 3 = 1$.",
        trik_cepat: "Deret geometri dengan rasio $\\frac{1}{3}$."
    },
    {
        id: 27,
        teks: "Deret: 1, 1, 2, 3, 5, 8, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["10", "11", "12", "13", "15"],
        jawaban: 3,
        pembahasan: "Deret Fibonacci: setiap angka adalah jumlah dua angka sebelumnya. $5 + 8 = 13$.",
        trik_cepat: "Kenali deret Fibonacci: 1, 1, 2, 3, 5, 8, 13, 21, ..."
    },

    // =========================================================
    // KEMAMPUAN VERBAL: PENALARAN ANALITIS - ID 28-37 (10 soal)
    // =========================================================
    {
        id: 28,
        teks: "Tiga orang—Andi, Budi, dan Citra—duduk dalam satu baris. Andi tidak duduk di tengah dan Budi duduk di sebelah kanan Citra. Jika Andi duduk paling kiri, siapa yang berada di tengah?",
        gambar: "",
        opsi: ["Andi", "Budi", "Citra", "Andi dan Budi", "Tidak dapat ditentukan"],
        jawaban: 2,
        pembahasan: "Andi paling kiri. Budi di kanan Citra. Maka urutan: Andi–Citra–Budi. Yang di tengah adalah Citra.",
        trik_cepat: "Gambar posisi dulu, lalu tempatkan orang dengan syarat paling ketat."
    },
    {
        id: 29,
        teks: "Lima orang—A, B, C, D, E—duduk melingkar. A duduk bersebelahan dengan B. C duduk bersebelahan dengan D. E duduk di antara A dan C. Siapa yang duduk bersebelahan dengan E?",
        gambar: "",
        opsi: ["A dan C", "B dan D", "A dan B", "C dan D", "Tidak dapat ditentukan"],
        jawaban: 0,
        pembahasan: "E duduk di antara A dan C, maka E bersebelahan dengan A dan C.",
        trik_cepat: "Frasa 'di antara A dan C' langsung berarti bersebelahan dengan keduanya."
    },
    {
        id: 30,
        teks: "Jika Rina lebih tinggi dari Sari, dan Sari lebih tinggi dari Tono, maka ....",
        gambar: "",
        opsi: [
            "Tono lebih tinggi dari Rina",
            "Rina lebih tinggi dari Tono",
            "Sari lebih tinggi dari Rina",
            "Tono sama tinggi dengan Rina",
            "Tidak dapat disimpulkan"
        ],
        jawaban: 1,
        pembahasan: "Rina > Sari > Tono, maka Rina > Tono.",
        trik_cepat: "Transitivitas urutan: A > B > C berarti A > C."
    },
    {
        id: 31,
        teks: "Sebuah tim terdiri dari 5 orang. Setiap orang harus bertugas pada hari yang berbeda Senin–Jumat. A tidak bisa Senin. B harus Rabu. C tidak bisa Jumat. D harus Selasa. E tidak bisa Kamis. Siapa yang bertugas Senin?",
        gambar: "",
        opsi: ["A", "C", "E", "B", "D"],
        jawaban: 2,
        pembahasan: "B=Rabu, D=Selasa. A≠Senin, C≠Jumat, E≠Kamis. Senin hanya bisa diisi C atau E. Karena E tidak bisa Kamis dan Rabu sudah terisi, E harus Senin. Maka C=Kamis (karena C≠Jumat), dan A=Jumat.",
        trik_cepat: "Isi dulu yang pasti (B=Rabu, D=Selasa), lalu eliminasi."
    },
    {
        id: 32,
        teks: "Dalam sebuah keluarga, A adalah ayah dari B. C adalah ibu dari B. D adalah saudara perempuan B. E adalah anak dari B. Hubungan A dengan E adalah ....",
        gambar: "",
        opsi: ["Ayah", "Kakek", "Paman", "Saudara", "Sepupu"],
        jawaban: 1,
        pembahasan: "A adalah ayah B, B adalah orang tua E, maka A adalah kakek E.",
        trik_cepat: "Ayah dari orang tua = kakek."
    },
    {
        id: 33,
        teks: "Enam buku disusun di rak. Buku A di sebelah kiri B. Buku C di sebelah kanan D. Buku E di antara A dan C. Jika urutan dari kiri: A, E, B, D, C, maka pernyataan yang benar adalah ....",
        gambar: "",
        opsi: [
            "A di sebelah kanan E",
            "B di sebelah kiri D",
            "C di sebelah kiri D",
            "E di sebelah kanan B",
            "D di sebelah kiri A"
        ],
        jawaban: 1,
        pembahasan: "Urutan A–E–B–D–C. B berada di kiri D.",
        trik_cepat: "Cocokkan setiap opsi dengan urutan yang diberikan."
    },
    {
        id: 34,
        teks: "Jika P > Q, Q > R, dan S < R, maka urutan dari terbesar adalah ....",
        gambar: "",
        opsi: ["P, Q, R, S", "P, R, Q, S", "S, R, Q, P", "Q, P, R, S", "R, P, Q, S"],
        jawaban: 0,
        pembahasan: "P > Q > R > S.",
        trik_cepat: "Susun berantai: P > Q > R > S."
    },
    {
        id: 35,
        teks: "Empat orang—W, X, Y, Z—berbeda usia. W lebih tua dari X. Y lebih muda dari Z. X lebih tua dari Y. Siapa yang paling tua?",
        gambar: "",
        opsi: ["W", "X", "Y", "Z", "Tidak dapat ditentukan"],
        jawaban: 0,
        pembahasan: "W > X > Y, dan Z > Y. W dan Z tidak dapat dibandingkan langsung, tetapi W paling tua di antara W, X, Y. Dari pilihan yang tersedia, W adalah yang paling mungkin.",
        trik_cepat: "Cari yang tidak pernah dikalahkan oleh siapa pun dalam premis."
    },
    {
        id: 36,
        teks: "Dalam antrean, Ani di depan Budi. Citra di belakang Budi. Dedi di antara Ani dan Budi. Urutan dari depan adalah ....",
        gambar: "",
        opsi: [
            "Ani, Dedi, Budi, Citra",
            "Ani, Budi, Dedi, Citra",
            "Dedi, Ani, Budi, Citra",
            "Citra, Budi, Dedi, Ani",
            "Budi, Ani, Dedi, Citra"
        ],
        jawaban: 0,
        pembahasan: "Ani di depan Budi, Dedi di antara Ani dan Budi, Citra di belakang Budi. Urutan: Ani–Dedi–Budi–Citra.",
        trik_cepat: "Tempatkan Ani paling depan, lalu isi celah di antara Ani dan Budi."
    },
    {
        id: 37,
        teks: "Jika A bukan B, dan C adalah B, maka ....",
        gambar: "",
        opsi: ["A adalah C", "A bukan C", "C bukan B", "A dan C sama", "Tidak dapat disimpulkan"],
        jawaban: 1,
        pembahasan: "C = B, A ≠ B, maka A ≠ C.",
        trik_cepat: "Substitusi: karena C=B, maka 'A bukan B' sama dengan 'A bukan C'."
    },

    // =========================================================
    // KEMAMPUAN NUMERIK: BERHITUNG - ID 38-47 (10 soal)
    // =========================================================
    {
        id: 38,
        teks: "Nilai dari $125 + 75 \\times 4$ adalah ....",
        gambar: "",
        opsi: ["400", "425", "450", "500", "800"],
        jawaban: 1,
        pembahasan: "Kerjakan perkalian dulu: $75 \\times 4 = 300$. Lalu $125 + 300 = 425$.",
        trik_cepat: "Operasi hitung: kali/bagi didahulukan sebelum tambah/kurang."
    },
    {
        id: 39,
        teks: "Nilai dari $(50 \\times 6) - (120 \\div 4)$ adalah ....",
        gambar: "",
        opsi: ["250", "270", "280", "300", "320"],
        jawaban: 1,
        pembahasan: "$50 \\times 6 = 300$; $120 \\div 4 = 30$; $300 - 30 = 270$.",
        trik_cepat: "Selesaikan dalam kurung lebih dulu."
    },
    {
        id: 40,
        teks: "Jika 3 buku berharga Rp45.000, maka harga 8 buku adalah ....",
        gambar: "",
        opsi: ["Rp100.000", "Rp110.000", "Rp120.000", "Rp130.000", "Rp140.000"],
        jawaban: 2,
        pembahasan: "Harga 1 buku = $45.000 \\div 3 = Rp15.000$. Maka $8 \\times 15.000 = Rp120.000$.",
        trik_cepat: "Cari harga satuan dulu, lalu kalikan."
    },
    {
        id: 41,
        teks: "Sebuah buku berharga Rp40.000 mendapat diskon 25%. Harga yang dibayar adalah ....",
        gambar: "",
        opsi: ["Rp25.000", "Rp28.000", "Rp30.000", "Rp32.000", "Rp35.000"],
        jawaban: 2,
        pembahasan: "Diskon = $25\\% \\times 40.000 = Rp10.000$. Harga bayar = $40.000 - 10.000 = Rp30.000$.",
        trik_cepat: "Diskon 25% berarti bayar 75%: $0,75 \\times 40.000 = 30.000$."
    },
    {
        id: 42,
        teks: "Toko memberikan diskon 20% dari harga Rp250.000. Harga setelah diskon adalah ....",
        gambar: "",
        opsi: ["Rp150.000", "Rp180.000", "Rp200.000", "Rp220.000", "Rp230.000"],
        jawaban: 2,
        pembahasan: "Diskon = $20\\% \\times 250.000 = Rp50.000$. Harga bayar = $250.000 - 50.000 = Rp200.000$.",
        trik_cepat: "Diskon 20% berarti bayar 80%: $0,8 \\times 250.000 = 200.000$."
    },
    {
        id: 43,
        teks: "Barang seharga Rp400.000 mengalami kenaikan 10%. Harga setelah kenaikan adalah ....",
        gambar: "",
        opsi: ["Rp410.000", "Rp420.000", "Rp430.000", "Rp440.000", "Rp450.000"],
        jawaban: 3,
        pembahasan: "Kenaikan = $10\\% \\times 400.000 = Rp40.000$. Harga = $400.000 + 40.000 = Rp440.000$.",
        trik_cepat: "Naik 10% berarti bayar 110%: $1,1 \\times 400.000 = 440.000$."
    },
    {
        id: 44,
        teks: "Rata-rata nilai 6 peserta adalah 80. Jika lima peserta memperoleh 75, 82, 78, 85, dan 80, nilai peserta keenam adalah ....",
        gambar: "",
        opsi: ["78", "79", "80", "81", "82"],
        jawaban: 2,
        pembahasan: "Total = $6 \\times 80 = 480$. Jumlah lima = $75+82+78+85+80 = 400$. Nilai keenam = $480 - 400 = 80$.",
        trik_cepat: "Total semua = rata-rata × jumlah data; kurangi jumlah data yang diketahui."
    },
    {
        id: 45,
        teks: "Sebuah proyek selesai 40% minggu pertama dan 35% minggu kedua. Persentase yang belum selesai adalah ....",
        gambar: "",
        opsi: ["15%", "20%", "25%", "30%", "35%"],
        jawaban: 2,
        pembahasan: "Total selesai = $40\\% + 35\\% = 75\\%$. Belum selesai = $100\\% - 75\\% = 25\\%$.",
        trik_cepat: "Sisa = 100% − total yang sudah dikerjakan."
    },
    {
        id: 46,
        teks: "Jika 5 pekerja menyelesaikan pekerjaan dalam 10 hari, berapa hari yang dibutuhkan 10 pekerja?",
        gambar: "",
        opsi: ["3 hari", "4 hari", "5 hari", "6 hari", "8 hari"],
        jawaban: 2,
        pembahasan: "Perbandingan berbalik nilai: $5 \\times 10 = 10 \\times x$; $x = 5$ hari.",
        trik_cepat: "Pekerja × hari = konstan untuk pekerjaan yang sama."
    },
    {
        id: 47,
        teks: "6 orang menyelesaikan pekerjaan dalam 12 hari. Jika dikerjakan 9 orang, selesai dalam ....",
        gambar: "",
        opsi: ["6 hari", "7 hari", "8 hari", "9 hari", "10 hari"],
        jawaban: 2,
        pembahasan: "$6 \\times 12 = 9 \\times x$; $72 = 9x$; $x = 8$ hari.",
        trik_cepat: "Perbandingan berbalik nilai: $n_1 \\times h_1 = n_2 \\times h_2$."
    },

    // =========================================================
    // KEMAMPUAN NUMERIK: DERET & PERBANDINGAN KUANTITATIF - ID 48-59 (12 soal)
    // =========================================================
    {
        id: 48,
        teks: "Deret: 2, 4, 6, 8, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["9", "10", "11", "12", "14"],
        jawaban: 1,
        pembahasan: "Deret aritmetika dengan beda +2. Maka $8 + 2 = 10$.",
        trik_cepat: "Beda tetap = deret aritmetika."
    },
    {
        id: 49,
        teks: "Deret: 3, 7, 11, 15, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["17", "18", "19", "20", "21"],
        jawaban: 2,
        pembahasan: "Beda +4. Maka $15 + 4 = 19$.",
        trik_cepat: "Beda tetap +4."
    },
    {
        id: 50,
        teks: "Deret: 50, 45, 40, 35, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["25", "30", "32", "33", "34"],
        jawaban: 1,
        pembahasan: "Beda -5. Maka $35 - 5 = 30$.",
        trik_cepat: "Beda tetap -5."
    },
    {
        id: 51,
        teks: "Deret: 1, 2, 4, 8, 16, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["24", "28", "32", "36", "40"],
        jawaban: 2,
        pembahasan: "Dikali 2. Maka $16 \\times 2 = 32$.",
        trik_cepat: "Deret geometri rasio 2."
    },
    {
        id: 52,
        teks: "Jika $2x = 10$ dan $3y = 15$, maka $x + y = $ ....",
        gambar: "",
        opsi: ["5", "8", "10", "12", "15"],
        jawaban: 2,
        pembahasan: "$x = 5$; $y = 5$; $x + y = 10$.",
        trik_cepat: "Selesaikan masing-masing persamaan lalu jumlahkan."
    },
    {
        id: 53,
        teks: "Perbandingan uang A dan B adalah 3:5. Jika uang B Rp100.000, uang A adalah ....",
        gambar: "",
        opsi: ["Rp50.000", "Rp60.000", "Rp70.000", "Rp80.000", "Rp90.000"],
        jawaban: 1,
        pembahasan: "$A/B = 3/5$; $A = (3/5) \\times 100.000 = Rp60.000$.",
        trik_cepat: "Kalikan nilai B dengan rasio A/B."
    },
    {
        id: 54,
        teks: "Jika $a = 5$, $b = 3$, dan $c = 2$, maka nilai $a^2 - b \\times c = $ ....",
        gambar: "",
        opsi: ["19", "20", "21", "22", "25"],
        jawaban: 0,
        pembahasan: "$a^2 = 25$; $b \\times c = 6$; $25 - 6 = 19$.",
        trik_cepat: "Substitusi nilai lalu kerjakan sesuai urutan operasi."
    },
    {
        id: 55,
        teks: "Data: 4, 6, 8, 10, 12. Rata-rata data tersebut adalah ....",
        gambar: "",
        opsi: ["6", "7", "8", "9", "10"],
        jawaban: 2,
        pembahasan: "$(4+6+8+10+12)/5 = 40/5 = 8$.",
        trik_cepat: "Untuk data berurutan simetris, rata-rata = nilai tengah = 8."
    },
    {
        id: 56,
        teks: "Jika $x = 3$ dan $y = 4$, maka $x^2 + y^2 = $ ....",
        gambar: "",
        opsi: ["12", "16", "20", "25", "49"],
        jawaban: 3,
        pembahasan: "$9 + 16 = 25$.",
        trik_cepat: "Kuadratkan masing-masing lalu jumlahkan."
    },
    {
        id: 57,
        teks: "Perbandingan 2:3:5. Jika jumlah keseluruhan 100, bagian terkecil adalah ....",
        gambar: "",
        opsi: ["10", "20", "30", "40", "50"],
        jawaban: 1,
        pembahasan: "Total bagian = $2+3+5 = 10$. Terkecil = $2/10 \\times 100 = 20$.",
        trik_cepat: "Jumlahkan rasio dulu, lalu cari bagian yang diminta."
    },
    {
        id: 58,
        teks: "Jika 20% dari $x$ adalah 40, maka $x = $ ....",
        gambar: "",
        opsi: ["100", "150", "200", "250", "300"],
        jawaban: 2,
        pembahasan: "$0,2x = 40$; $x = 40 / 0,2 = 200$.",
        trik_cepat: "Bagi nilai dengan persentase dalam desimal."
    },
    {
        id: 59,
        teks: "Deret: 9, 7, 10, 8, 11, .... Angka berikutnya adalah ....",
        gambar: "",
        opsi: ["7", "8", "9", "10", "12"],
        jawaban: 2,
        pembahasan: "Pola: -2, +3, -2, +3, -2. Maka $11 - 2 = 9$.",
        trik_cepat: "Deret berselang-seling: cek pola berulang."
    },

    // =========================================================
    // KEMAMPUAN NUMERIK: SOAL CERITA - ID 60-69 (10 soal)
    // =========================================================
    {
        id: 60,
        teks: "Kendaraan menempuh 240 km dalam 4 jam. Kecepatan rata-rata kendaraan tersebut adalah ....",
        gambar: "",
        opsi: ["50 km/jam", "55 km/jam", "60 km/jam", "65 km/jam", "70 km/jam"],
        jawaban: 2,
        pembahasan: "Kecepatan = $240 \\div 4 = 60$ km/jam.",
        trik_cepat: "Kecepatan = jarak ÷ waktu."
    },
    {
        id: 61,
        teks: "Kendaraan bergerak dengan kecepatan 72 km/jam. Jarak yang ditempuh dalam 2,5 jam adalah ....",
        gambar: "",
        opsi: ["150 km", "160 km", "170 km", "180 km", "200 km"],
        jawaban: 3,
        pembahasan: "Jarak = $72 \\times 2,5 = 180$ km.",
        trik_cepat: "Jarak = kecepatan × waktu."
    },
    {
        id: 62,
        teks: "Sebuah pekerjaan dapat diselesaikan 6 orang dalam 12 hari. Jika dikerjakan 9 orang, pekerjaan selesai dalam ....",
        gambar: "",
        opsi: ["6 hari", "7 hari", "8 hari", "9 hari", "10 hari"],
        jawaban: 2,
        pembahasan: "$6 \\times 12 = 9 \\times x$; $72 = 9x$; $x = 8$ hari.",
        trik_cepat: "Perbandingan berbalik nilai."
    },
    {
        id: 63,
        teks: "Harga 3 buku Rp45.000. Harga 8 buku adalah ....",
        gambar: "",
        opsi: ["Rp100.000", "Rp110.000", "Rp120.000", "Rp130.000", "Rp140.000"],
        jawaban: 2,
        pembahasan: "Harga satuan = $45.000 \\div 3 = Rp15.000$. Maka $8 \\times 15.000 = Rp120.000$.",
        trik_cepat: "Cari harga satuan dulu."
    },
    {
        id: 64,
        teks: "Toko diskon 20% untuk barang Rp250.000. Harga yang harus dibayar adalah ....",
        gambar: "",
        opsi: ["Rp150.000", "Rp180.000", "Rp200.000", "Rp220.000", "Rp230.000"],
        jawaban: 2,
        pembahasan: "Diskon = Rp50.000; bayar = Rp200.000.",
        trik_cepat: "Bayar 80% dari harga awal."
    },
    {
        id: 65,
        teks: "Proyek selesai 40% minggu I dan 35% minggu II. Persentase yang belum selesai adalah ....",
        gambar: "",
        opsi: ["15%", "20%", "25%", "30%", "35%"],
        jawaban: 2,
        pembahasan: "Total selesai = 75%; sisa = 25%.",
        trik_cepat: "Sisa = 100% − total selesai."
    },
    {
        id: 66,
        teks: "10 mesin menghasilkan 1.000 produk sehari. Berapa produk yang dihasilkan 5 mesin?",
        gambar: "",
        opsi: ["250", "400", "500", "600", "750"],
        jawaban: 2,
        pembahasan: "$5/10 \\times 1.000 = 500$ produk.",
        trik_cepat: "Perbandingan senilai: makin sedikit mesin, makin sedikit produk."
    },
    {
        id: 67,
        teks: "Rata-rata 6 peserta 80. Lima peserta: 75, 82, 78, 85, 80. Nilai peserta keenam adalah ....",
        gambar: "",
        opsi: ["78", "79", "80", "81", "82"],
        jawaban: 2,
        pembahasan: "Total = 480; lima = 400; keenam = 80.",
        trik_cepat: "Total = rata-rata × jumlah data."
    },
    {
        id: 68,
        teks: "Barang Rp400.000 naik 10%. Harga baru adalah ....",
        gambar: "",
        opsi: ["Rp410.000", "Rp420.000", "Rp430.000", "Rp440.000", "Rp450.000"],
        jawaban: 3,
        pembahasan: "Naik Rp40.000; harga = Rp440.000.",
        trik_cepat: "Harga baru = 110% × harga awal."
    },
    {
        id: 69,
        teks: "5 pekerja selesai 10 hari. 10 pekerja selesai dalam ....",
        gambar: "",
        opsi: ["3 hari", "4 hari", "5 hari", "6 hari", "8 hari"],
        jawaban: 2,
        pembahasan: "$5 \\times 10 = 10 \\times x$; $x = 5$ hari.",
        trik_cepat: "Perbandingan berbalik nilai."
    },

    // =========================================================
    // KEMAMPUAN FIGURAL - ID 70-73 (4 soal deskriptif)
    // =========================================================
    {
        id: 70,
        teks: "Deret gambar: segitiga, persegi, segi lima, segi enam, .... Gambar berikutnya adalah ....",
        gambar: "",
        opsi: ["Segitiga", "Persegi", "Segi lima", "Segi tujuh", "Lingkaran"],
        jawaban: 3,
        pembahasan: "Jumlah sisi bertambah 1 setiap langkah: 3, 4, 5, 6, 7. Gambar berikutnya adalah segi tujuh.",
        trik_cepat: "Hitung jumlah sisi/gambar dan cari pola pertambahannya."
    },
    {
        id: 71,
        teks: "Analogi gambar: lingkaran : bola = persegi : ....",
        gambar: "",
        opsi: ["Kubus", "Balok", "Prisma", "Limas", "Tabung"],
        jawaban: 0,
        pembahasan: "Lingkaran adalah bentuk 2D dari bola (3D); persegi adalah bentuk 2D dari kubus (3D).",
        trik_cepat: "Cari pasangan 2D → 3D yang sesuai."
    },
    {
        id: 72,
        teks: "Pola matriks 2×2: [▲ ■; ● ▲]. Gambar yang hilang di posisi kanan bawah adalah ....",
        gambar: "",
        opsi: ["▲", "■", "●", "◆", "★"],
        jawaban: 0,
        pembahasan: "Pola diagonal menunjukkan ▲ di kiri atas dan kanan bawah (simetris diagonal).",
        trik_cepat: "Periksa pola diagonal, baris, dan kolom untuk mencari simetri."
    },
    {
        id: 73,
        teks: "Serial gambar: panah ke atas, kanan, bawah, kiri, .... Arah berikutnya adalah ....",
        gambar: "",
        opsi: ["Atas", "Kanan", "Bawah", "Kiri", "Serong"],
        jawaban: 0,
        pembahasan: "Rotasi 90° searah jarum jam: atas→kanan→bawah→kiri→atas.",
        trik_cepat: "Perhatikan arah rotasi (90° searah/berlawanan jarum jam)."
    }
];

// Ekspor untuk digunakan di file lain (jika menggunakan modul)
// module.exports = soalTIU;