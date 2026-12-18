// File: soal_tiu.js
// Bank Soal SKD CPNS 2027 - TIU (Tes Intelegensia Umum)
// Penilaian: Benar = 5, Salah/Kosong = 0

const soalTIU = [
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
    }
];