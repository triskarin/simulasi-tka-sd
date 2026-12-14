/* Matematika - SD Sederajat (Paket 10) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah */
{
const pengunjung = grafikBatang("Pengunjung Perpustakaan Sekolah (orang)", [["Senin", 32], ["Selasa", 28], ["Rabu", 40], ["Kamis", 24], ["Jumat", 36]], "orang");
const lompat = `<h4>Hasil Lompat Jauh 10 Siswa (m)</h4>
<table><tr><th>Hasil (m)</th><th>2,5</th><th>2,8</th><th>3,0</th><th>3,2</th><th>3,5</th></tr>
<tr><th>Banyak siswa</th><td>1</td><td>2</td><td>4</td><td>2</td><td>1</td></tr></table>`;

tambahPaket({
  id: "mtk-sd-10", mapel: "Matematika", jenjang: "SD Sederajat", paket: 10, durasi: 75,
  soal: [
    { tipe: "pg", teks: "Hasil dari $36 \\times 25 : 9 + 150 = \\dots$",
      opsi: ["$100$", "$200$", "$250$", "$300$"], kunci: 2,
      bahas: "$36 \\times 25 = 900$, $900 : 9 = 100$, lalu $100 + 150 = 250$." },
    {
      tipe: "pg",
      teks: "Hasil dari $(245 + 155) \\times 12 : 8 = \\dots$",
      opsi: ["$600$", "$4.800$", "$500$", "$650$"],
      kunci: 0,
      bahas: "Kerjakan yang di dalam kurung dahulu: $245 + 155 = 400$. Lalu $400 \\times 12 = 4.800$ dan $4.800 : 8 = 600$."
    },
    {
      tipe: "pg",
      teks: "Bilangan yang paling besar di antara $\\frac{5}{8}$; $0{,}6$; $65\\%$; dan $\\frac{3}{5}$ adalah ....",
      opsi: ["$65\\%$", "$\\frac{5}{8}$", "$0{,}6$", "$\\frac{3}{5}$"],
      kunci: 0,
      bahas: "Ubah ke desimal: $\\frac{5}{8} = 0{,}625$, $0{,}6$, $65\\% = 0{,}65$, $\\frac{3}{5} = 0{,}6$. Yang terbesar $0{,}65 = 65\\%$."
    },
    { tipe: "pg", teks: "$4\\frac{2}{3} + 2\\frac{5}{6} = \\dots$",
      opsi: ["$6\\frac{1}{2}$", "$6\\frac{7}{9}$", "$7\\frac{1}{2}$", "$7\\frac{1}{3}$"], kunci: 2,
      bahas: "$4 + 2 = 6$ dan $\\frac{4}{6} + \\frac{5}{6} = \\frac{9}{6} = 1\\frac{1}{2}$. Jumlahnya $7\\frac{1}{2}$." },
    {
      tipe: "pg",
      teks: "Bentuk desimal dari $\\frac{7}{8}$ adalah ....",
      opsi: ["$0{,}875$", "$0{,}78$", "$0{,}87$", "$1{,}14$"],
      kunci: 0,
      bahas: "$\\frac{7}{8} = \\frac{7 \\times 125}{8 \\times 125} = \\frac{875}{1.000} = 0{,}875$."
    },
    {
      tipe: "pg",
      teks: "Sebuah botol berisi $1\\frac{1}{2}$ liter jus. Jus itu dibagi sama rata untuk 6 anak. Setiap anak mendapat jus sebanyak ....",
      opsi: ["$\\frac{1}{4}$ liter", "$9$ liter", "$\\frac{1}{3}$ liter", "$\\frac{1}{6}$ liter"],
      kunci: 0,
      bahas: "$1\\frac{1}{2} = \\frac{3}{2}$. Dibagi 6: $\\frac{3}{2} \\times \\frac{1}{6} = \\frac{3}{12} = \\frac{1}{4}$ liter."
    },
    { tipe: "pgk", teks: "Pilihlah <b>semua</b> bilangan yang merupakan kelipatan 6 sekaligus kelipatan 8. (Jawaban lebih dari satu)",
      opsi: ["$24$", "$32$", "$48$", "$64$", "$72$"], kunci: [0, 2, 4],
      bahas: "Kelipatan persekutuan 6 dan 8 adalah kelipatan KPK-nya, yaitu 24: 24, 48, 72, .... 32 dan 64 bukan kelipatan 6." },
    { tipe: "pgk", teks: "Sebuah toko memberikan diskon 25% untuk sepatu seharga Rp240.000. Pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: ["Besar diskon Rp60.000.", "Uang yang harus dibayar Rp180.000.", "Uang yang dibayar 75% dari harga awal.", "Jika diskonnya 30%, uang yang dibayar Rp170.000.", "Besar diskon sama dengan $\\frac{1}{4}$ harga awal."], kunci: [0, 1, 2, 4],
      bahas: "$25\\% \\times 240.000 = 60.000$, bayar $180.000 = 75\\%$ harga, dan $25\\% = \\frac{1}{4}$. Diskon 30%: bayar $70\\% \\times 240.000 = 168.000$, bukan 170.000." },
    { tipe: "pg", teks: "Faktorisasi prima dari 84 adalah ....",
      opsi: ["$2 \\times 3 \\times 7$", "$2^2 \\times 3 \\times 7$", "$2^2 \\times 21$", "$4 \\times 3 \\times 7$"], kunci: 1,
      bahas: "$84 = 2 \\times 2 \\times 3 \\times 7 = 2^2 \\times 3 \\times 7$. Pilihan lain bukan faktorisasi prima." },
    { tipe: "pg", teks: "Bu Ani memiliki 36 permen cokelat dan 54 permen susu. Permen dimasukkan ke dalam kantong sebanyak-banyaknya dengan isi sama. Isi setiap kantong adalah ....",
      opsi: ["2 cokelat dan 3 susu", "3 cokelat dan 4 susu", "4 cokelat dan 6 susu", "6 cokelat dan 9 susu"], kunci: 0,
      bahas: "FPB 36 dan 54 = 18 kantong. Setiap kantong: $36 : 18 = 2$ cokelat dan $54 : 18 = 3$ susu." },
    { tipe: "bs", teks: "Lampu A berkedip setiap 8 detik dan lampu B setiap 10 detik. Keduanya berkedip bersamaan pada detik ke-0. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Keduanya berkedip bersamaan lagi pada detik ke-40.", kunci: true },
        { teks: "Keduanya berkedip bersamaan pada detik ke-80.", kunci: true },
        { teks: "Keduanya berkedip bersamaan pada detik ke-60.", kunci: false },
        { teks: "Dalam 2 menit pertama setelah detik ke-0, keduanya berkedip bersamaan 3 kali.", kunci: true }
      ],
      bahas: "KPK 8 dan 10 = 40. Bersamaan pada detik 40, 80, 120. 60 bukan kelipatan 40. Dalam 120 detik: detik 40, 80, 120 (3 kali)." },
    {
      tipe: "pg",
      teks: "Sebuah ember berisi 8 liter air. Air itu dipakai 15 dL untuk menyiram bunga dan 750 mL untuk mencuci kuas. Sisa air dalam ember adalah ....",
      opsi: ["5.750 mL", "6.500 mL", "7.235 mL", "6.250 mL"],
      kunci: 0,
      bahas: "8 liter $= 8.000$ mL dan 15 dL $= 1.500$ mL. Sisa air $8.000 - 1.500 - 750 = 5.750$ mL."
    },
    {
      tipe: "pg",
      teks: "Dengan membulatkan setiap bilangan ke puluhan terdekat, taksiran hasil $59 \\times 41$ adalah ....",
      opsi: ["2.400", "2.000", "3.000", "2.500"],
      kunci: 0,
      bahas: "$59 \\approx 60$ dan $41 \\approx 40$. Taksirannya $60 \\times 40 = 2.400$ (hasil sebenarnya 2.419)."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> pernyataan yang benar tentang satuan waktu. (Jawaban lebih dari satu)",
      opsi: ["3 jam = 180 menit", "2 tahun = 24 bulan", "4 pekan = 28 hari", "90 detik = 1 menit 50 detik", "1 hari 6 jam = 26 jam"],
      kunci: [0, 1, 2],
      bahas: "3 jam $= 3 \\times 60 = 180$ menit. 2 tahun $= 2 \\times 12 = 24$ bulan. 4 pekan $= 4 \\times 7 = 28$ hari. 90 detik = 1 menit 30 detik, dan 1 hari 6 jam = 24 + 6 = 30 jam."
    },
    { tipe: "bs", teks: "Sebuah mobil berjalan dengan kecepatan tetap 50 km/jam selama 2 jam 24 menit. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "24 menit sama dengan 0,4 jam.", kunci: true },
        { teks: "Jarak yang ditempuh mobil 120 km.", kunci: true },
        { teks: "Dalam 1 jam 30 menit mobil menempuh 75 km.", kunci: true },
        { teks: "Untuk menempuh 200 km diperlukan waktu 3 jam.", kunci: false }
      ],
      bahas: "$24 : 60 = 0{,}4$ jam. $50 \\times 2{,}4 = 120$ km. $50 \\times 1{,}5 = 75$ km. $200 : 50 = 4$ jam, bukan 3 jam." },
    {
      tipe: "pg",
      teks: "Sebuah sepeda motor menempuh jarak 90 km dalam waktu 1 jam 30 menit. Kecepatan rata-rata sepeda motor tersebut adalah ....",
      opsi: ["60 km/jam", "45 km/jam", "90 km/jam", "135 km/jam"],
      kunci: 0,
      bahas: "1 jam 30 menit $= 1{,}5$ jam. Kecepatan $= 90 : 1{,}5 = 60$ km/jam."
    },
    { tipe: "pg", teks: "Kakak mulai belajar pukul 19.15 selama 1 jam 50 menit. Kakak selesai belajar pukul ....",
      opsi: ["20.55", "21.05", "21.15", "20.65"], kunci: 1,
      bahas: "$19.15 + 1$ jam $= 20.15$, lalu $+ 50$ menit $= 21.05$." },
    { tipe: "bs", teks: "Tentukan benar atau salah setiap pernyataan tentang satuan berikut.",
      pernyataan: [
        { teks: "$750$ cm $= 7{,}5$ m", kunci: true },
        { teks: "$2$ kg $= 20$ dag", kunci: false },
        { teks: "$5.000$ cm³ $= 5$ liter", kunci: true },
        { teks: "$2$ tahun $= 24$ bulan", kunci: true }
      ],
      bahas: "1 kg = 100 dag, jadi 2 kg = 200 dag. 1 tahun = 12 bulan. Pernyataan lain benar." },
    { tipe: "pg", stimulus: GB.trapesium("15 cm", "25 cm", "12 cm", "Trapesium"), teks: "Luas trapesium pada gambar adalah ....",
      opsi: ["180 cm²", "240 cm²", "300 cm²", "480 cm²"], kunci: 1,
      bahas: "Luas $= \\frac{15 + 25}{2} \\times 12 = 20 \\times 12 = 240$ cm²." },
    { tipe: "pg", stimulus: GB.persegi("s", "Keliling persegi = 52 cm"), teks: "Keliling persegi pada gambar 52 cm. Luas persegi tersebut adalah ....",
      opsi: ["104 cm²", "144 cm²", "169 cm²", "196 cm²"], kunci: 2,
      bahas: "Sisi $= 52 : 4 = 13$ cm. Luas $= 13 \\times 13 = 169$ cm²." },
    {
      tipe: "pg",
      stimulus: GB.layangLayang("24 cm", "16 cm", "Layang-layang"),
      teks: "Perhatikan gambar layang-layang. Luas layang-layang tersebut adalah ....",
      opsi: ["192 cm²", "384 cm²", "40 cm²", "96 cm²"],
      kunci: 0,
      bahas: "Luas layang-layang $= \\frac{1}{2} \\times d_1 \\times d_2 = \\frac{1}{2} \\times 24 \\times 16 = 192$ cm²."
    },
    { tipe: "pg", stimulus: GB.jajargenjang("16 cm", "t", "Luas jajargenjang = 144 cm²"), teks: "Luas jajargenjang pada gambar 144 cm² dan alasnya 16 cm. Tinggi jajargenjang adalah ....",
      opsi: ["8 cm", "9 cm", "12 cm", "18 cm"], kunci: 1,
      bahas: "$16 \\times t = 144$, jadi $t = 9$ cm." },
    { tipe: "pgk", teks: "Pilihlah <b>semua</b> pernyataan yang benar tentang sifat bangun datar. (Jawaban lebih dari satu)",
      opsi: ["Semua sisi belah ketupat sama panjang.", "Diagonal persegi panjang sama panjang.", "Trapesium memiliki sepasang sisi sejajar.", "Semua sudut jajargenjang siku-siku.", "Layang-layang memiliki dua pasang sisi yang sama panjang."], kunci: [0, 1, 2, 4],
      bahas: "Sudut jajargenjang tidak harus siku-siku; hanya sudut yang berhadapan yang sama besar. Pernyataan lain benar." },
    {
      tipe: "pg",
      stimulus: GB.balok(20, 15, 10, "20 cm", "10 cm", "15 cm", "Kotak berbentuk balok"),
      teks: "Sebuah kotak berbentuk balok seperti gambar diisi penuh dengan pasir. Volume pasir dalam kotak tersebut adalah ....",
      opsi: ["3 liter", "30 liter", "0,3 liter", "300 liter"],
      kunci: 0,
      bahas: "Volume $= 20 \\times 10 \\times 15 = 3.000$ cm³. Karena 1 liter = 1.000 cm³, volumenya 3 liter."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus([[1, 1, 2], [2, 3, 2]], "Susunan kubus satuan"),
      teks: "Perhatikan susunan kubus pada gambar. Gambar tampak samping kanan dari susunan kubus tersebut adalah ....",
      opsi: [GB.tampak([[1, 1, 2], [2, 3, 2]], "samping"), GB.kolom([3, 2]), GB.tampak([[1, 1, 2], [2, 3, 2]], "depan"), GB.kolom([1, 3])],
      kunci: 0,
      bahas: "Dilihat dari kanan, baris depan tampak di sebelah kiri dan baris belakang di sebelah kanan. Tumpukan tertinggi baris depan 2 kubus dan baris belakang 3 kubus."
    },
    { tipe: "bs", stimulus: GB.jaringKubus(["2", "6", "5", "1", "4", "3"], "Jaring-jaring dadu"), teks: "Jaring-jaring di samping dilipat menjadi dadu. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Sisi 2 berhadapan dengan sisi 5.", kunci: true },
        { teks: "Sisi 6 berhadapan dengan sisi 1.", kunci: true },
        { teks: "Sisi 4 berhadapan dengan sisi 3.", kunci: true },
        { teks: "Dadu ini termasuk dadu standar (jumlah sisi berhadapan selalu 7).", kunci: true }
      ],
      bahas: "Sisi yang berselang satu dalam satu baris saling berhadapan: 2–5 dan 6–1. Sisi atas dan bawah berhadapan: 4–3. Setiap pasangan berjumlah 7, jadi dadu ini standar." },
    {
      tipe: "pg",
      stimulus: pengunjung,
      teks: "Berdasarkan diagram, selisih pengunjung terbanyak dan tersedikit adalah ....",
      opsi: ["16 orang", "12 orang", "8 orang", "4 orang"],
      kunci: 0,
      bahas: "Terbanyak hari Rabu (40 orang), tersedikit hari Kamis (24 orang). Selisihnya $40 - 24 = 16$ orang."
    },
    {
      tipe: "pgk",
      stimulus: pengunjung,
      teks: "Berdasarkan diagram, pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: ["Pengunjung paling banyak pada hari Rabu.", "Pengunjung hari Kamis paling sedikit.", "Hari yang pengunjungnya lebih dari 30 orang ada 3 hari.", "Jumlah pengunjung Senin dan Selasa 60 orang.", "Pengunjung hari Jumat 10 orang lebih banyak dari hari Kamis."],
      kunci: [0, 1, 2, 3],
      bahas: "Rabu 40 (terbanyak), Kamis 24 (tersedikit). Lebih dari 30: Senin, Rabu, Jumat. Senin + Selasa $= 32 + 28 = 60$. Jumat − Kamis $= 36 - 24 = 12$, bukan 10."
    },
    { tipe: "pg", stimulus: lompat, teks: "Modus hasil lompat jauh kesepuluh siswa adalah ....",
      opsi: ["2,8 m", "3,0 m", "3,2 m", "4 m"], kunci: 1,
      bahas: "Hasil 3,0 m diraih 4 siswa, paling banyak." },
    {
      tipe: "bs",
      stimulus: lompat,
      teks: "Berdasarkan tabel lompat jauh, tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Banyak siswa yang mengikuti lompat jauh 10 orang.", kunci: true },
        { teks: "Siswa yang melompat lebih dari 3,0 m ada 2 orang.", kunci: false },
        { teks: "Selisih lompatan terjauh dan terdekat 1 m.", kunci: true },
        { teks: "Siswa yang melompat kurang dari 3,0 m ada 3 orang.", kunci: true }
      ],
      bahas: "$1 + 2 + 4 + 2 + 1 = 10$ siswa. Lebih dari 3,0 m: $2 + 1 = 3$ orang, bukan 2. Terjauh 3,5 m dan terdekat 2,5 m, selisih 1 m. Kurang dari 3,0 m: $1 + 2 = 3$ orang."
    }
  ]
});
}
