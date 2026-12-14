/* Matematika - SD Sederajat (Paket 2) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah */
{
const pengunjung = grafikBatang("Pengunjung Perpustakaan Sekolah dalam Satu Minggu",
  [["Senin", 25], ["Selasa", 30], ["Rabu", 20], ["Kamis", 35], ["Jumat", 40]], "Banyak pengunjung (orang)");

const nilai = `<h4>Nilai Ulangan Matematika Kelas 6</h4>
<table><tr><th>Nilai</th><th>6</th><th>7</th><th>8</th><th>9</th></tr>
<tr><th>Banyak siswa</th><td>3</td><td>5</td><td>8</td><td>4</td></tr></table>
<p>Tabel di atas menunjukkan hasil ulangan Matematika siswa kelas 6.</p>`;

tambahPaket({
  id: "mtk-sd-2",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 2,
  durasi: 75,
  soal: [
    {
      tipe: "pg",
      teks: "Di antara pecahan berikut, yang nilainya paling besar adalah ....",
      opsi: ["$\\frac{5}{8}$", "$\\frac{2}{3}$", "$\\frac{3}{5}$", "$\\frac{7}{12}$"],
      kunci: 1,
      bahas: "Ubah ke desimal: $\\frac{5}{8} = 0{,}625$; $\\frac{2}{3} \\approx 0{,}667$; $\\frac{3}{5} = 0{,}6$; $\\frac{7}{12} \\approx 0{,}583$. Terbesar $\\frac{2}{3}$."
    },
    {
      tipe: "pg",
      stimulus: GB.jaringKubus(["1", "2", "6", "?", "3", "4"], "Jaring-jaring dadu"),
      teks: "Gambar di samping adalah jaring-jaring sebuah dadu. Jumlah mata dadu pada dua sisi yang berhadapan selalu 7. Angka yang tepat untuk sisi bertanda <b>?</b> adalah ....",
      opsi: ["3", "4", "5", "6"],
      kunci: 2,
      bahas: "Pada jaring-jaring berbentuk salib, sisi bertanda ? berhadapan dengan sisi 2 (berselang satu kotak pada baris yang sama). Jadi $7 - 2 = 5$. Angka 5 juga satu-satunya angka 1–6 yang belum dipakai."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> pecahan yang nilainya lebih dari $\\frac{1}{2}$. (Jawaban lebih dari satu)",
      opsi: ["$\\frac{3}{8}$", "$\\frac{5}{9}$", "$\\frac{4}{7}$", "$\\frac{6}{13}$", "$\\frac{7}{10}$"],
      kunci: [1, 2, 4],
      bahas: "Pecahan lebih dari $\\frac{1}{2}$ jika pembilang × 2 lebih besar dari penyebut. $5 \\times 2 = 10 > 9$, $4 \\times 2 = 8 > 7$, $7 \\times 2 = 14 > 10$. Sedangkan $3 \\times 2 = 6 < 8$ dan $6 \\times 2 = 12 < 13$."
    },
    {
      tipe: "pg",
      teks: "Di sebuah sekolah terdapat 240 siswa. Sebanyak 75% siswa mengikuti kegiatan pramuka. Banyak siswa yang mengikuti pramuka adalah ....",
      opsi: ["60 siswa", "160 siswa", "180 siswa", "200 siswa"],
      kunci: 2,
      bahas: "$75\\% \\times 240 = \\frac{75}{100} \\times 240 = 180$ siswa."
    },
    {
      tipe: "pg",
      teks: "$4\\frac{1}{3} - 1\\frac{5}{6} = \\dots$",
      opsi: ["$2\\frac{1}{2}$", "$2\\frac{2}{3}$", "$3\\frac{1}{2}$", "$3\\frac{1}{6}$"],
      kunci: 0,
      bahas: "$4\\frac{1}{3} = \\frac{26}{6}$ dan $1\\frac{5}{6} = \\frac{11}{6}$. Hasilnya $\\frac{15}{6} = 2\\frac{3}{6} = 2\\frac{1}{2}$."
    },
    {
      tipe: "pg",
      teks: "Ani memiliki pita sepanjang $3\\frac{3}{4}$ m. Pita itu dipakai $1\\frac{1}{2}$ m untuk menghias kado dan $0{,}75$ m untuk membuat bunga. Sisa pita Ani adalah ....",
      opsi: ["$1\\frac{1}{4}$ m", "$1\\frac{1}{2}$ m", "$2$ m", "$2\\frac{1}{4}$ m"],
      kunci: 1,
      bahas: "Dalam desimal: $3{,}75 - 1{,}5 - 0{,}75 = 1{,}5$ m $= 1\\frac{1}{2}$ m."
    },
    {
      tipe: "bs",
      teks: "Di sebuah kelas terdapat 12 siswa laki-laki dan 18 siswa perempuan. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Siswa laki-laki $\\frac{2}{5}$ dari seluruh siswa.", kunci: true },
        { teks: "Siswa perempuan $60\\%$ dari seluruh siswa.", kunci: true },
        { teks: "Siswa perempuan $\\frac{3}{4}$ dari seluruh siswa.", kunci: false },
        { teks: "Jika 6 siswa laki-laki baru masuk, banyak siswa laki-laki sama dengan siswa perempuan.", kunci: true }
      ],
      bahas: "Seluruh siswa ada 30. Laki-laki $\\frac{12}{30} = \\frac{2}{5}$. Perempuan $\\frac{18}{30} = \\frac{3}{5} = 60\\%$, bukan $\\frac{3}{4}$. Jika 6 siswa laki-laki masuk, laki-laki menjadi 18, sama dengan perempuan."
    },
    {
      tipe: "pg",
      teks: "Harga sebuah baju Rp150.000. Toko memberikan diskon 20%. Harga baju setelah diskon adalah ....",
      opsi: ["Rp30.000", "Rp120.000", "Rp130.000", "Rp170.000"],
      kunci: 1,
      bahas: "Diskon $= 20\\% \\times 150.000 = 30.000$. Harga setelah diskon $= 150.000 - 30.000 =$ Rp120.000."
    },
    {
      tipe: "pg",
      teks: "Bu Sari memiliki 24 apel dan 36 jeruk. Buah-buah itu akan dimasukkan ke dalam kantong dengan isi yang sama banyak untuk setiap jenisnya. Banyak kantong paling banyak yang dapat dibuat adalah ....",
      opsi: ["6 kantong", "8 kantong", "12 kantong", "18 kantong"],
      kunci: 2,
      bahas: "Cari FPB dari 24 dan 36, yaitu 12. Setiap kantong berisi 2 apel dan 3 jeruk."
    },
    {
      tipe: "pg",
      teks: "Andi berenang setiap 4 hari sekali, sedangkan Beni berenang setiap 6 hari sekali. Mereka berenang bersama pada tanggal 1 Maret. Mereka akan berenang bersama lagi pada tanggal ....",
      opsi: ["10 Maret", "12 Maret", "13 Maret", "24 Maret"],
      kunci: 2,
      bahas: "KPK dari 4 dan 6 adalah 12. Jadi 12 hari setelah 1 Maret, yaitu 13 Maret."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> bilangan yang merupakan faktor prima dari 60. (Jawaban lebih dari satu)",
      opsi: ["2", "3", "4", "5", "6"],
      kunci: [0, 1, 3],
      bahas: "$60 = 2^2 \\times 3 \\times 5$. Faktor primanya 2, 3, dan 5. Angka 4 dan 6 memang faktor 60, tetapi bukan bilangan prima."
    },
    {
      tipe: "pg",
      teks: "$125 - 25 \\times 3 + 48 : 6 = \\dots$",
      opsi: ["$58$", "$308$", "$42$", "$66$"],
      kunci: 0,
      bahas: "Perkalian dan pembagian dikerjakan lebih dulu: $25 \\times 3 = 75$ dan $48 : 6 = 8$. Lalu $125 - 75 + 8 = 58$."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> bentuk yang hasilnya sama dengan 24. (Jawaban lebih dari satu)",
      opsi: ["$4 \\times 6$", "$48 : 4$", "$3 \\times (10 - 2)$", "$30 - 3 \\times 2$", "$(6 + 6) \\times 3$"],
      kunci: [0, 2, 3],
      bahas: "$4 \\times 6 = 24$; $48 : 4 = 12$; $3 \\times 8 = 24$; $30 - 6 = 24$; $12 \\times 3 = 36$."
    },
    {
      tipe: "pg",
      teks: "Setiap hari Rina minum susu sebanyak $\\frac{3}{4}$ liter. Susu yang diminum Rina selama 6 hari adalah ....",
      opsi: ["$4\\frac{1}{2}$ liter", "$3\\frac{3}{4}$ liter", "$6\\frac{3}{4}$ liter", "$4\\frac{1}{4}$ liter"],
      kunci: 0,
      bahas: "$6 \\times \\frac{3}{4} = \\frac{18}{4} = 4\\frac{2}{4} = 4\\frac{1}{2}$ liter."
    },
    {
      tipe: "pg",
      teks: "Jarak rumah Doni ke sekolah 1,2 km. Doni sudah berjalan sejauh 450 m. Jarak yang masih harus ditempuh Doni adalah ....",
      opsi: ["750 m", "1.155 m", "850 m", "1.650 m"],
      kunci: 0,
      bahas: "$1{,}2$ km $= 1.200$ m. Sisa jarak $= 1.200 - 450 = 750$ m."
    },
    {
      tipe: "pg",
      teks: "Sebuah bus menempuh jarak 120 km dalam waktu 1 jam 30 menit. Kecepatan rata-rata bus tersebut adalah ....",
      opsi: ["60 km/jam", "75 km/jam", "80 km/jam", "90 km/jam"],
      kunci: 2,
      bahas: "1 jam 30 menit = 1,5 jam. Kecepatan = jarak : waktu = $120 : 1{,}5 = 80$ km/jam."
    },
    {
      tipe: "bs",
      teks: "Sebuah mobil melaju dengan kecepatan tetap 60 km/jam. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Dalam 2 jam, mobil menempuh jarak 120 km.", kunci: true },
        { teks: "Dalam 30 menit, mobil menempuh jarak 30 km.", kunci: true },
        { teks: "Untuk menempuh 90 km, mobil memerlukan waktu 1 jam 15 menit.", kunci: false },
        { teks: "Dalam 15 menit, mobil menempuh jarak 15 km.", kunci: true }
      ],
      bahas: "60 km/jam berarti 1 km setiap menit. 2 jam = 120 km, 30 menit = 30 km, 15 menit = 15 km. Untuk 90 km diperlukan 90 menit = 1 jam 30 menit."
    },
    {
      tipe: "pg",
      teks: "Kereta api berangkat dari Stasiun A pukul 09.50 dan tiba di Stasiun B pukul 13.15. Lama perjalanan kereta api tersebut adalah ....",
      opsi: ["3 jam 25 menit", "3 jam 35 menit", "4 jam 25 menit", "4 jam 35 menit"],
      kunci: 0,
      bahas: "09.50 sampai 12.50 = 3 jam. 12.50 sampai 13.15 = 25 menit. Jadi 3 jam 25 menit."
    },
    {
      tipe: "pg",
      teks: "$2$ kg $+ 3$ ons $+ 250$ g $= \\dots$ g",
      opsi: ["2.280", "2.550", "2.580", "5.250"],
      kunci: 1,
      bahas: "2 kg = 2.000 g dan 3 ons = 300 g. Jumlahnya $2.000 + 300 + 250 = 2.550$ g."
    },
    {
      tipe: "pg",
      stimulus: GB.rumah("10 cm", "6 cm", "4 cm"),
      teks: "Sebuah bangun berbentuk rumah terdiri atas persegi panjang berukuran 10 cm × 6 cm dan sebuah segitiga di atasnya. Alas segitiga 10 cm (berimpit dengan panjang persegi panjang) dan tingginya 4 cm. Luas bangun tersebut adalah ....",
      opsi: ["80 cm²", "60 cm²", "100 cm²", "120 cm²"],
      kunci: 0,
      bahas: "Luas persegi panjang $= 10 \\times 6 = 60$ cm². Luas segitiga $= \\frac{1}{2} \\times 10 \\times 4 = 20$ cm². Total $60 + 20 = 80$ cm²."
    },
    {
      tipe: "pg",
      stimulus: GB.segiBanyak(5, "12 cm", "Segi lima beraturan"),
      teks: "Perhatikan gambar segi lima beraturan. Keliling bangun tersebut adalah ....",
      opsi: ["48 cm", "60 cm", "72 cm", "36 cm"],
      kunci: 1,
      bahas: "Segi lima beraturan memiliki 5 sisi yang sama panjang. Keliling $= 5 \\times 12 = 60$ cm."
    },
    {
      tipe: "pg",
      stimulus: GB.kubus("80 cm"),
      teks: "Sebuah bak mandi berbentuk kubus dengan panjang rusuk 80 cm. Bak tersebut berisi air $\\frac{3}{4}$ bagian. Volume air dalam bak mandi adalah ....",
      opsi: ["128 liter", "384 liter", "480 liter", "512 liter"],
      kunci: 1,
      bahas: "Volume bak $= 80 \\times 80 \\times 80 = 512.000$ cm³ = 512 liter. Air $= \\frac{3}{4} \\times 512 = 384$ liter."
    },
    {
      tipe: "bs",
      stimulus: GB.kubus("5 cm"),
      teks: "Sebuah kubus memiliki panjang rusuk 5 cm. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Luas satu sisi kubus adalah 25 cm².", kunci: true },
        { teks: "Volume kubus adalah 125 cm³.", kunci: true },
        { teks: "Kubus tersebut memiliki 8 rusuk.", kunci: false },
        { teks: "Jumlah panjang seluruh rusuk kubus adalah 60 cm.", kunci: true }
      ],
      bahas: "Luas satu sisi $= 5 \\times 5 = 25$ cm². Volume $= 5^3 = 125$ cm³. Kubus punya 12 rusuk, bukan 8: $12 \\times 5 = 60$ cm."
    },
    {
      tipe: "pg",
      stimulus: GB.segitigaSudut("50°", "65°"),
      teks: "Sebuah segitiga memiliki dua sudut berukuran $50^\\circ$ dan $65^\\circ$. Besar sudut ketiga segitiga tersebut adalah ....",
      opsi: ["$55^\\circ$", "$60^\\circ$", "$65^\\circ$", "$115^\\circ$"],
      kunci: 2,
      bahas: "Jumlah sudut segitiga $180^\\circ$. Sudut ketiga $= 180^\\circ - 50^\\circ - 65^\\circ = 65^\\circ$."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> bangun datar yang memiliki lebih dari 2 sumbu simetri. (Jawaban lebih dari satu)",
      opsi: ["Persegi", "Persegi panjang", "Segitiga sama sisi", "Jajargenjang", "Segi enam beraturan"],
      kunci: [0, 2, 4],
      bahas: "Persegi punya 4 sumbu simetri, segitiga sama sisi 3, dan segi enam beraturan 6. Persegi panjang hanya 2 dan jajargenjang tidak punya sumbu simetri."
    },
    {
      tipe: "pgk",
      stimulus: GB.balok(6, 3, 4, "6 cm", "4 cm", "3 cm"),
      teks: "Perhatikan gambar balok. Pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: ["Volume balok tersebut 72 cm³.", "Balok memiliki 12 rusuk.", "Balok memiliki 8 titik sudut.", "Volume balok tersebut 13 cm³.", "Balok memiliki 4 sisi."],
      kunci: [0, 1, 2],
      bahas: "Volume $= 6 \\times 4 \\times 3 = 72$ cm³ (bukan $6 + 4 + 3 = 13$). Balok memiliki 6 sisi, 12 rusuk, dan 8 titik sudut."
    },
    {
      tipe: "pg",
      stimulus: pengunjung,
      teks: "Banyak pengunjung pada hari Kamis dan Jumat lebih banyak berapa orang daripada pengunjung pada hari Senin dan Selasa?",
      opsi: ["15 orang", "20 orang", "25 orang", "30 orang"],
      kunci: 1,
      bahas: "Kamis + Jumat $= 35 + 40 = 75$ orang. Senin + Selasa $= 25 + 30 = 55$ orang. Selisihnya $75 - 55 = 20$ orang."
    },
    {
      tipe: "bs",
      stimulus: pengunjung,
      teks: "Berdasarkan diagram batang, tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Pengunjung paling banyak datang pada hari Jumat.", kunci: true },
        { teks: "Pengunjung paling sedikit datang pada hari Rabu.", kunci: true },
        { teks: "Jumlah pengunjung selama lima hari adalah 150 orang.", kunci: true },
        { teks: "Pengunjung hari Kamis dua kali lipat pengunjung hari Rabu.", kunci: false }
      ],
      bahas: "Jumat 40 (terbanyak), Rabu 20 (paling sedikit), jumlah 150. Dua kali pengunjung Rabu adalah 40, sedangkan Kamis 35."
    },
    {
      tipe: "bs",
      stimulus: nilai,
      teks: "Perhatikan tabel nilai ulangan. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Banyak siswa seluruhnya adalah 20 orang.", kunci: true },
        { teks: "Modus data tersebut adalah 7.", kunci: false },
        { teks: "Siswa yang mendapat nilai 9 ada 4 orang.", kunci: true },
        { teks: "Siswa yang mendapat nilai lebih dari 7 ada 12 orang.", kunci: true }
      ],
      bahas: "Jumlah siswa $3+5+8+4 = 20$. Modus = nilai yang paling sering muncul = 8. Siswa yang mendapat nilai 9 ada 4 orang. Nilai lebih dari 7: $8 + 4 = 12$ siswa."
    },
    {
      tipe: "pg",
      stimulus: nilai,
      teks: "Berdasarkan tabel, persentase siswa yang mendapat nilai 9 adalah ....",
      opsi: ["4%", "20%", "25%", "40%"],
      kunci: 1,
      bahas: "Banyak siswa $3 + 5 + 8 + 4 = 20$ orang. Yang mendapat nilai 9 ada 4 orang: $\\frac{4}{20} = \\frac{20}{100} = 20\\%$."
    }
  ]
});
}
