/* Matematika - SD Sederajat (Paket 9) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah */
{
const susu = grafikBatang("Penjualan Susu Kotak Kantin (kotak)", [["Senin", 45], ["Selasa", 30], ["Rabu", 50], ["Kamis", 35], ["Jumat", 40]], "kotak");
const pohon = piktogram("Bibit Pohon yang Ditanam", [["Kelas 3", 3], ["Kelas 4", 5], ["Kelas 5", 4.5], ["Kelas 6", 6]],
  "Keterangan: ● = 10 bibit, ◐ = 5 bibit");

tambahPaket({
  id: "mtk-sd-9", mapel: "Matematika", jenjang: "SD Sederajat", paket: 9, durasi: 75,
  soal: [
    { tipe: "pg", teks: "Hasil dari $2.450 + 1.275 - 986 = \\dots$",
      opsi: ["$2.639$", "$2.739$", "$2.749$", "$3.739$"], kunci: 1,
      bahas: "$2.450 + 1.275 = 3.725$, lalu $3.725 - 986 = 2.739$." },
    {
      tipe: "pg",
      teks: "Hasil dari $7.200 : 45 \\times 3 = \\dots$",
      opsi: ["$480$", "$160$", "$540$", "$4.800$"],
      kunci: 0,
      bahas: "Pembagian dan perkalian setara, dikerjakan dari kiri: $7.200 : 45 = 160$, lalu $160 \\times 3 = 480$."
    },
    {
      tipe: "pg",
      teks: "Urutan pecahan $\\frac{3}{4};\\ \\frac{2}{3};\\ \\frac{5}{6};\\ \\frac{7}{12}$ dari yang terbesar adalah ....",
      opsi: ["$\\frac{5}{6};\\ \\frac{3}{4};\\ \\frac{2}{3};\\ \\frac{7}{12}$", "$\\frac{3}{4};\\ \\frac{5}{6};\\ \\frac{2}{3};\\ \\frac{7}{12}$", "$\\frac{7}{12};\\ \\frac{2}{3};\\ \\frac{3}{4};\\ \\frac{5}{6}$", "$\\frac{5}{6};\\ \\frac{2}{3};\\ \\frac{3}{4};\\ \\frac{7}{12}$"],
      kunci: 0,
      bahas: "Samakan penyebut menjadi 12: $\\frac{9}{12}, \\frac{8}{12}, \\frac{10}{12}, \\frac{7}{12}$. Dari yang terbesar: $\\frac{5}{6}, \\frac{3}{4}, \\frac{2}{3}, \\frac{7}{12}$."
    },
    { tipe: "pg", teks: "$0{,}75 + \\frac{3}{5} - 20\\% = \\dots$",
      opsi: ["$1{,}05$", "$1{,}15$", "$1{,}25$", "$1{,}35$"], kunci: 1,
      bahas: "$0{,}75 + 0{,}6 - 0{,}2 = 1{,}15$." },
    {
      tipe: "pg",
      teks: "$\\frac{3}{4} + 1\\frac{2}{3} - \\frac{5}{6} = \\dots$",
      opsi: ["$1\\frac{7}{12}$", "$1\\frac{5}{12}$", "$2\\frac{1}{12}$", "$1\\frac{1}{2}$"],
      kunci: 0,
      bahas: "Samakan penyebut menjadi 12: $\\frac{9}{12} + \\frac{20}{12} - \\frac{10}{12} = \\frac{19}{12} = 1\\frac{7}{12}$."
    },
    { tipe: "pg", teks: "Uang saku Rudi Rp20.000. Ia membelanjakan $\\frac{1}{4}$ bagian untuk makan dan $\\frac{2}{5}$ bagian untuk membeli buku. Sisa uang Rudi adalah ....",
      opsi: ["Rp5.000", "Rp7.000", "Rp8.000", "Rp13.000"], kunci: 1,
      bahas: "Makan Rp5.000, buku Rp8.000. Sisa $= 20.000 - 13.000 =$ Rp7.000." },
    { tipe: "pgk", teks: "Pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: ["$0{,}125 = \\frac{1}{8}$", "$1\\frac{1}{5} = 1{,}2$", "$\\frac{3}{20} = 15\\%$", "$2{,}5\\% = 0{,}25$", "$\\frac{7}{4} = 1{,}75$"], kunci: [0, 1, 2, 4],
      bahas: "$2{,}5\\% = 0{,}025$, bukan $0{,}25$. Pernyataan lainnya benar." },
    { tipe: "pg", teks: "Nilai ulangan Dina naik dari 60 menjadi 75. Persentase kenaikan nilai Dina adalah ....",
      opsi: ["15%", "20%", "25%", "75%"], kunci: 2,
      bahas: "Kenaikan $= 15$. Persentase $= \\frac{15}{60} \\times 100\\% = 25\\%$." },
    { tipe: "pg", teks: "Tiga buah bus berangkat dari terminal bersamaan pukul 06.00. Bus A berangkat setiap 20 menit, bus B setiap 30 menit, dan bus C setiap 45 menit. Ketiga bus berangkat bersamaan lagi pukul ....",
      opsi: ["07.30", "08.00", "09.00", "09.30"], kunci: 2,
      bahas: "KPK 20, 30, dan 45 adalah 180 menit = 3 jam. $06.00 + 3$ jam $= 09.00$." },
    { tipe: "pg", teks: "Sebuah ruangan berukuran 480 cm × 360 cm akan dipasang ubin persegi berukuran sama sebesar mungkin tanpa memotong ubin. Panjang sisi ubin adalah ....",
      opsi: ["40 cm", "60 cm", "120 cm", "240 cm"], kunci: 2,
      bahas: "FPB dari 480 dan 360 adalah 120 cm." },
    { tipe: "bs", teks: "Tentukan benar atau salah setiap pernyataan tentang KPK dan FPB berikut.",
      pernyataan: [
        { teks: "FPB dari 18 dan 27 adalah 9.", kunci: true },
        { teks: "KPK dari 8 dan 12 adalah 96.", kunci: false },
        { teks: "FPB dari dua bilangan prima yang berbeda selalu 1.", kunci: true },
        { teks: "KPK dari 5 dan 7 adalah 35.", kunci: true }
      ],
      bahas: "KPK 8 dan 12 adalah 24, bukan 96. Dua bilangan prima berbeda tidak punya faktor sama selain 1. Pernyataan lain benar." },
    {
      tipe: "pg",
      stimulus: GB.persegiPanjang("4 m", "3 m", "Lantai kamar"),
      teks: "Lantai sebuah kamar berbentuk persegi panjang berukuran 4 m × 3 m seperti gambar. Lantai itu akan dipasang ubin persegi berukuran 50 cm × 50 cm. Banyak ubin yang diperlukan adalah ....",
      opsi: ["48 ubin", "12 ubin", "24 ubin", "96 ubin"],
      kunci: 0,
      bahas: "Ubin 50 cm = 0,5 m. Sepanjang 4 m muat $4 : 0{,}5 = 8$ ubin dan sepanjang 3 m muat $3 : 0{,}5 = 6$ ubin. Banyak ubin $8 \\times 6 = 48$."
    },
    {
      tipe: "pg",
      stimulus: GB.sudut(130, "?", "Sudut"),
      teks: "Perhatikan gambar sudut. Jenis sudut tersebut adalah ....",
      opsi: ["Sudut lancip", "Sudut siku-siku", "Sudut tumpul", "Sudut lurus"],
      kunci: 2,
      bahas: "Sudut pada gambar lebih besar daripada sudut siku-siku ($90^\\circ$) tetapi lebih kecil daripada sudut lurus ($180^\\circ$), jadi termasuk sudut tumpul."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> pecahan yang senilai dengan $\\frac{3}{4}$. (Jawaban lebih dari satu)",
      opsi: ["$\\frac{6}{8}$", "$\\frac{9}{12}$", "$\\frac{12}{16}$", "$\\frac{8}{12}$", "$\\frac{15}{24}$"],
      kunci: [0, 1, 2],
      bahas: "Kalikan pembilang dan penyebut $\\frac{3}{4}$ dengan bilangan yang sama: $\\times 2 = \\frac{6}{8}$, $\\times 3 = \\frac{9}{12}$, $\\times 4 = \\frac{12}{16}$. $\\frac{8}{12} = \\frac{2}{3}$ dan $\\frac{15}{24} = \\frac{5}{8}$."
    },
    { tipe: "pgk", teks: "Harga 5 kg jeruk Rp60.000. Pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: ["Harga 1 kg jeruk Rp12.000.", "Harga $3\\frac{1}{2}$ kg jeruk Rp42.000.", "Harga 10 kg jeruk Rp100.000.", "Dengan uang Rp36.000 dapat dibeli 3 kg jeruk.", "Harga $2{,}5$ kg jeruk Rp25.000."], kunci: [0, 1, 3],
      bahas: "1 kg $= 60.000 : 5 = 12.000$. $3{,}5$ kg $= 42.000$, 3 kg $= 36.000$. 10 kg $= 120.000$ dan $2{,}5$ kg $= 30.000$." },
    {
      tipe: "bs",
      teks: "Tentukan benar atau salah setiap pernyataan tentang satuan berat berikut.",
      pernyataan: [
        { teks: "1 kg = 1.000 g", kunci: true },
        { teks: "3 hg = 30 g", kunci: false },
        { teks: "500 mg = 0,5 g", kunci: true },
        { teks: "2 kg 50 g = 2.050 g", kunci: true }
      ],
      bahas: "Tangga satuan berat: kg, hg, dag, g, dg, cg, mg (turun satu tangga dikali 10). 3 hg = 300 g, bukan 30 g. 500 mg = 0,5 g. 2 kg 50 g = 2.000 + 50 = 2.050 g."
    },
    { tipe: "pg", teks: "Rina dan Sari tinggal berjarak 18 km. Mereka bersepeda saling mendekat pada waktu yang sama. Kecepatan Rina 10 km/jam dan Sari 8 km/jam. Mereka bertemu setelah ....",
      opsi: ["30 menit", "1 jam", "1 jam 30 menit", "2 jam"], kunci: 1,
      bahas: "Jarak berkurang $10 + 8 = 18$ km setiap jam. Waktu bertemu $= 18 : 18 = 1$ jam." },
    { tipe: "bs", teks: "Pak Andi berangkat ke kota pukul 08.20 dan tiba pukul 10.05. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Lama perjalanan Pak Andi 1 jam 45 menit.", kunci: true },
        { teks: "Lama perjalanan Pak Andi 105 menit.", kunci: true },
        { teks: "Jika kecepatannya 40 km/jam, jarak yang ditempuh 80 km.", kunci: false },
        { teks: "Jika jaraknya 70 km, kecepatan rata-ratanya 40 km/jam.", kunci: true }
      ],
      bahas: "Dari 08.20 sampai 10.05 adalah 1 jam 45 menit $= 105$ menit $= 1{,}75$ jam. $40 \\times 1{,}75 = 70$ km (bukan 80 km). $70 : 1{,}75 = 40$ km/jam." },
    { tipe: "pg", stimulus: GB.persegiPanjang("24 cm", "15 cm", "Persegi panjang"), teks: "Luas persegi panjang pada gambar adalah ....",
      opsi: ["78 cm²", "180 cm²", "360 cm²", "720 cm²"], kunci: 2,
      bahas: "Luas $= 24 \\times 15 = 360$ cm²." },
    { tipe: "pg", stimulus: GB.segitiga("a", "12 cm", "Luas segitiga = 90 cm²"), teks: "Luas segitiga pada gambar 90 cm² dan tingginya 12 cm. Panjang alas segitiga adalah ....",
      opsi: ["7,5 cm", "15 cm", "18 cm", "30 cm"], kunci: 1,
      bahas: "$\\frac{1}{2} \\times a \\times 12 = 90$, jadi $6a = 90$ dan $a = 15$ cm." },
    {
      tipe: "pg",
      stimulus: GB.penggaris(2, 7.5, "pensil", "Pensil di atas penggaris (cm)"),
      teks: "Perhatikan gambar pensil di atas penggaris. Panjang pensil tersebut adalah ....",
      opsi: ["7,5 cm", "9,5 cm", "7 cm", "11,5 cm"],
      kunci: 0,
      bahas: "Ujung kiri pensil di angka 2 dan ujung kanannya di angka 9,5. Panjang pensil $= 9{,}5 - 2 = 7{,}5$ cm."
    },
    { tipe: "pg", stimulus: GB.segitigaSudut("90°", "35°"), teks: "Besar sudut yang belum diketahui pada segitiga di samping adalah ....",
      opsi: ["35°", "45°", "55°", "65°"], kunci: 2,
      bahas: "$180^\\circ - 90^\\circ - 35^\\circ = 55^\\circ$." },
    {
      tipe: "pgk",
      stimulus: GB.segiBanyak(6, "4 cm", "Segi enam beraturan"),
      teks: "Pilihlah <b>semua</b> pernyataan yang benar tentang segi banyak beraturan. (Jawaban lebih dari satu)",
      opsi: ["Segi enam beraturan memiliki 6 sisi yang sama panjang.", "Keliling segi delapan beraturan dengan sisi 5 cm adalah 40 cm.", "Persegi termasuk segi empat beraturan.", "Segi lima beraturan memiliki 6 titik sudut.", "Keliling segi enam beraturan pada gambar adalah 20 cm."],
      kunci: [0, 1, 2],
      bahas: "Segi enam beraturan memiliki 6 sisi sama panjang. Keliling segi delapan $8 \\times 5 = 40$ cm. Persegi adalah segi empat beraturan. Segi lima memiliki 5 titik sudut. Keliling segi enam pada gambar $6 \\times 4 = 24$ cm."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus([[1, 2, 0], [2, 2, 1]], "Susunan kubus satuan"),
      teks: "Perhatikan susunan kubus pada gambar. Gambar tampak atas dari susunan kubus tersebut adalah ....",
      opsi: [GB.tampak([[1, 2, 0], [2, 2, 1]], "atas"), GB.tampak([[1, 2, 0], [2, 2, 1]], "depan"), GB.tampak([[0, 2, 1], [1, 2, 2]], "atas"), GB.kolom([2, 2, 2])],
      kunci: 0,
      bahas: "Dari atas, yang terlihat adalah petak-petak yang terisi kubus. Baris belakang (bagian atas gambar) terisi di ketiga kolom, sedangkan baris depan (bagian bawah gambar) hanya terisi di kolom kiri dan tengah."
    },
    { tipe: "pg", stimulus: GB.balok(40, 25, 30, "40 cm", "25 cm", "30 cm", "Bak air"), teks: "Bak air berbentuk balok seperti gambar baru terisi $\\frac{1}{2}$ bagian. Volume air dalam bak adalah ....",
      opsi: ["10 liter", "15 liter", "30 liter", "60 liter"], kunci: 1,
      bahas: "Volume bak $= 40 \\times 25 \\times 30 = 30.000$ cm³ $= 30$ liter. Setengahnya 15 liter." },
    { tipe: "bs", stimulus: GB.dadu(5, 4, 1, "Sisi atas 5, sisi depan 4, sisi kanan 1"), teks: "Gambar di samping adalah dadu standar (jumlah mata dadu pada sisi yang berhadapan selalu 7). Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Mata dadu sisi bawah adalah 2.", kunci: true },
        { teks: "Mata dadu sisi kiri adalah 6.", kunci: true },
        { teks: "Mata dadu sisi belakang adalah 3.", kunci: true },
        { teks: "Jumlah mata dadu yang terlihat adalah 12.", kunci: false }
      ],
      bahas: "Bawah $= 7 - 5 = 2$, kiri $= 7 - 1 = 6$, belakang $= 7 - 4 = 3$. Yang terlihat: $5 + 4 + 1 = 10$, bukan 12." },
    {
      tipe: "pg",
      stimulus: susu,
      teks: "Berdasarkan diagram, jumlah susu kotak yang terjual selama lima hari adalah ....",
      opsi: ["200 kotak", "190 kotak", "210 kotak", "180 kotak"],
      kunci: 0,
      bahas: "$45 + 30 + 50 + 35 + 40 = 200$ kotak."
    },
    {
      tipe: "pgk",
      stimulus: susu,
      teks: "Berdasarkan diagram, pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: ["Penjualan tertinggi terjadi pada hari Rabu.", "Penjualan hari Selasa paling sedikit.", "Penjualan hari Senin dan Kamis berjumlah 80 kotak.", "Penjualan hari Jumat 10 kotak lebih banyak daripada hari Selasa.", "Penjualan hari Rabu dua kali penjualan hari Selasa."],
      kunci: [0, 1, 2, 3],
      bahas: "Rabu tertinggi (50), Selasa terendah (30). Senin + Kamis $= 45 + 35 = 80$. Jumat − Selasa $= 40 - 30 = 10$. Dua kali Selasa adalah 60, bukan 50."
    },
    { tipe: "pg", stimulus: pohon, teks: "Berdasarkan piktogram, banyak bibit pohon yang ditanam kelas 5 adalah ....",
      opsi: ["40 bibit", "45 bibit", "50 bibit", "55 bibit"], kunci: 1,
      bahas: "4 simbol penuh $= 40$ bibit dan setengah simbol $= 5$ bibit. Jumlahnya 45 bibit." },
    { tipe: "bs", stimulus: pohon, teks: "Berdasarkan piktogram bibit pohon, tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Jumlah seluruh bibit yang ditanam 185 bibit.", kunci: true },
        { teks: "Kelas 6 menanam bibit dua kali kelas 3.", kunci: true },
        { teks: "Kelas 4 menanam 10 bibit lebih banyak dari kelas 5.", kunci: false },
        { teks: "Kelas 3 menanam bibit paling sedikit.", kunci: true }
      ],
      bahas: "Kelas 3 = 30, kelas 4 = 50, kelas 5 = 45, kelas 6 = 60. Jumlah 185. $60 = 2 \\times 30$. Kelas 4 hanya 5 bibit lebih banyak dari kelas 5." }
  ]
});
}
