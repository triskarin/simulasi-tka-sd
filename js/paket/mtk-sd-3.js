/* Matematika - SD Sederajat (Paket 3) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah */
{
const hobi = grafikBatang("Hobi Siswa Kelas 6", [["Membaca", 12], ["Menari", 6], ["Sepak bola", 14], ["Menggambar", 8]], "Banyak siswa (orang)");

tambahPaket({
  id: "mtk-sd-3",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 3,
  durasi: 75,
  soal: [
    {
      tipe: "pg",
      teks: "Pecahan yang senilai dengan $0{,}75$ adalah ....",
      opsi: ["$\\frac{3}{5}$", "$\\frac{6}{8}$", "$\\frac{7}{10}$", "$\\frac{15}{25}$"],
      kunci: 1,
      bahas: "$0{,}75 = \\frac{75}{100} = \\frac{3}{4} = \\frac{6}{8}$."
    },
    {
      tipe: "pg",
      teks: "$\\frac{1}{2} + \\frac{2}{3} - \\frac{1}{4} = \\dots$",
      opsi: ["$\\frac{5}{12}$", "$\\frac{7}{12}$", "$\\frac{11}{12}$", "$1\\frac{1}{12}$"],
      kunci: 2,
      bahas: "Samakan penyebut menjadi 12: $\\frac{6}{12} + \\frac{8}{12} - \\frac{3}{12} = \\frac{11}{12}$."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> pecahan yang senilai dengan $\\frac{2}{3}$. (Jawaban lebih dari satu)",
      opsi: ["$\\frac{4}{6}$", "$\\frac{6}{9}$", "$\\frac{8}{10}$", "$\\frac{10}{15}$", "$\\frac{12}{16}$"],
      kunci: [0, 1, 3],
      bahas: "$\\frac{4}{6}$, $\\frac{6}{9}$, dan $\\frac{10}{15}$ jika disederhanakan menjadi $\\frac{2}{3}$. Sedangkan $\\frac{8}{10} = \\frac{4}{5}$ dan $\\frac{12}{16} = \\frac{3}{4}$."
    },
    {
      tipe: "pg",
      teks: "$1{,}5 \\times \\frac{2}{3} = \\dots$",
      opsi: ["$\\frac{1}{2}$", "$1$", "$1\\frac{1}{2}$", "$2$"],
      kunci: 1,
      bahas: "$1{,}5 = \\frac{3}{2}$, sehingga $\\frac{3}{2} \\times \\frac{2}{3} = \\frac{6}{6} = 1$."
    },
    {
      tipe: "pg",
      teks: "$3\\frac{3}{5} : 1\\frac{1}{5} = \\dots$",
      opsi: ["$2$", "$3$", "$4$", "$4\\frac{1}{3}$"],
      kunci: 1,
      bahas: "$\\frac{18}{5} : \\frac{6}{5} = \\frac{18}{5} \\times \\frac{5}{6} = 3$."
    },
    {
      tipe: "pg",
      teks: "Seorang pedagang memiliki 75 butir telur. Sebanyak 40% di antaranya adalah telur ayam kampung. Banyak telur ayam kampung adalah ....",
      opsi: ["25 butir", "30 butir", "35 butir", "45 butir"],
      kunci: 1,
      bahas: "$40\\% \\times 75 = \\frac{40}{100} \\times 75 = 30$ butir."
    },
    {
      tipe: "pg",
      teks: "Siti memiliki $2\\frac{1}{2}$ kg gula. Ia membeli lagi $1{,}75$ kg. Kemudian, $1\\frac{3}{4}$ kg gula dipakai untuk membuat kue. Sisa gula Siti adalah ....",
      opsi: ["2 kg", "$2\\frac{1}{4}$ kg", "$2\\frac{1}{2}$ kg", "3 kg"],
      kunci: 2,
      bahas: "$2{,}5 + 1{,}75 - 1{,}75 = 2{,}5$ kg $= 2\\frac{1}{2}$ kg."
    },
    {
      tipe: "bs",
      teks: "Tentukan benar atau salah setiap pernyataan tentang bilangan 18 dan 24 berikut.",
      pernyataan: [
        { teks: "FPB dari 18 dan 24 adalah 6.", kunci: true },
        { teks: "KPK dari 18 dan 24 adalah 72.", kunci: true },
        { teks: "Faktorisasi prima dari 18 adalah $2 \\times 3^2$.", kunci: true },
        { teks: "Faktor prima dari 24 adalah 2, 3, dan 5.", kunci: false }
      ],
      bahas: "$18 = 2 \\times 3^2$, $24 = 2^3 \\times 3$. FPB $= 2 \\times 3 = 6$, KPK $= 2^3 \\times 3^2 = 72$. Faktor prima 24 hanya 2 dan 3."
    },
    {
      tipe: "pg",
      teks: "Bus A berangkat dari terminal setiap 15 menit, sedangkan bus B setiap 20 menit. Kedua bus berangkat bersamaan pukul 06.00. Kedua bus akan berangkat bersamaan lagi pukul ....",
      opsi: ["06.35", "06.45", "07.00", "07.15"],
      kunci: 2,
      bahas: "KPK dari 15 dan 20 adalah 60 menit. Jadi berangkat bersama lagi pukul 07.00."
    },
    {
      tipe: "pg",
      teks: "Ibu membuat 30 kue cokelat dan 45 kue keju. Kue-kue itu akan dimasukkan ke dalam kotak sebanyak-banyaknya dengan isi yang sama. Banyak kotak yang diperlukan adalah ....",
      opsi: ["5 kotak", "10 kotak", "15 kotak", "25 kotak"],
      kunci: 2,
      bahas: "FPB dari 30 dan 45 adalah 15. Setiap kotak berisi 2 kue cokelat dan 3 kue keju."
    },
    {
      tipe: "pg",
      teks: "Perbandingan panjang dan lebar sebuah kebun adalah $5 : 3$. Keliling kebun tersebut 64 m. Luas kebun tersebut adalah ....",
      opsi: ["180 m²", "200 m²", "240 m²", "260 m²"],
      kunci: 2,
      bahas: "Panjang + lebar $= 64 : 2 = 32$ m. Panjang $= \\frac{5}{8} \\times 32 = 20$ m, lebar $= \\frac{3}{8} \\times 32 = 12$ m. Luas $= 20 \\times 12 = 240$ m²."
    },
    {
      tipe: "pg",
      teks: "Denah sebuah rumah dibuat dengan skala $1 : 200$. Panjang kamar pada denah 2,5 cm. Panjang kamar sebenarnya adalah ....",
      opsi: ["0,5 m", "5 m", "50 m", "500 m"],
      kunci: 1,
      bahas: "$2{,}5 \\times 200 = 500$ cm $= 5$ m."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> perbandingan yang senilai dengan $2 : 5$. (Jawaban lebih dari satu)",
      opsi: ["$4 : 10$", "$6 : 15$", "$5 : 2$", "$8 : 20$", "$10 : 30$"],
      kunci: [0, 1, 3],
      bahas: "Kalikan kedua bilangan dengan angka yang sama: $4:10$ (×2), $6:15$ (×3), $8:20$ (×4). $5:2$ urutannya terbalik dan $10:30 = 1:3$."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> operasi yang hasilnya bilangan positif. (Jawaban lebih dari satu)",
      opsi: ["$-8 + 15$", "$-3 - 4$", "$6 - (-2)$", "$-10 + 4$", "$0 - (-5)$"],
      kunci: [0, 2, 4],
      bahas: "$-8 + 15 = 7$, $-3 - 4 = -7$, $6 - (-2) = 8$, $-10 + 4 = -6$, $0 - (-5) = 5$."
    },
    {
      tipe: "pg",
      teks: "Rani bersepeda ke rumah nenek yang berjarak 18 km dengan kecepatan rata-rata 12 km/jam. Rani berangkat pukul 07.15. Rani tiba di rumah nenek pukul ....",
      opsi: ["08.15", "08.30", "08.45", "09.00"],
      kunci: 2,
      bahas: "Waktu tempuh $= 18 : 12 = 1{,}5$ jam = 1 jam 30 menit. 07.15 + 1 jam 30 menit = 08.45."
    },
    {
      tipe: "pg",
      teks: "Tono belajar selama 2 jam 45 menit pada pagi hari dan 1 jam 30 menit pada sore hari. Lama Tono belajar seluruhnya adalah ....",
      opsi: ["3 jam 15 menit", "4 jam 5 menit", "4 jam 15 menit", "4 jam 25 menit"],
      kunci: 2,
      bahas: "2 jam + 1 jam = 3 jam, 45 menit + 30 menit = 75 menit = 1 jam 15 menit. Total 4 jam 15 menit."
    },
    {
      tipe: "bs",
      teks: "Tentukan benar atau salah setiap pernyataan tentang satuan berikut.",
      pernyataan: [
        { teks: "3,5 m = 350 cm", kunci: true },
        { teks: "4 ton = 400 kg", kunci: false },
        { teks: "90 menit = 1,5 jam", kunci: true },
        { teks: "1 lusin = 12 buah", kunci: true }
      ],
      bahas: "1 m = 100 cm, 1 ton = 1.000 kg sehingga 4 ton = 4.000 kg, 60 menit = 1 jam, dan 1 lusin = 12 buah."
    },
    {
      tipe: "pg",
      stimulus: GB.trapesium("10 cm", "16 cm", "6 cm", "Trapesium"),
      teks: "Perhatikan gambar trapesium. Luas trapesium tersebut adalah ....",
      opsi: ["78 cm²", "96 cm²", "156 cm²", "48 cm²"],
      kunci: 0,
      bahas: "Luas trapesium $= \\frac{(a + b) \\times t}{2} = \\frac{(10 + 16) \\times 6}{2} = 78$ cm²."
    },
    {
      tipe: "pg",
      stimulus: GB.jajargenjang("12 cm", "7 cm", "Jajargenjang"),
      teks: "Perhatikan gambar jajargenjang. Luas jajargenjang tersebut adalah ....",
      opsi: ["42 cm²", "84 cm²", "38 cm²", "168 cm²"],
      kunci: 1,
      bahas: "Luas jajargenjang $= alas \\times tinggi = 12 \\times 7 = 84$ cm²."
    },
    {
      tipe: "pg",
      stimulus: GB.layangLayang("16 cm", "10 cm", "Layang-layang"),
      teks: "Sebuah layang-layang memiliki diagonal 16 cm dan 10 cm seperti gambar. Luas layang-layang tersebut adalah ....",
      opsi: ["40 cm²", "80 cm²", "160 cm²", "26 cm²"],
      kunci: 1,
      bahas: "Luas layang-layang $= \\frac{d_1 \\times d_2}{2} = \\frac{16 \\times 10}{2} = 80$ cm²."
    },
    {
      tipe: "pg",
      stimulus: GB.setengahLingkaran("28 cm", "Setengah lingkaran"),
      teks: "Perhatikan gambar setengah lingkaran dengan diameter 28 cm. Luas bangun tersebut adalah .... $\\left(\\pi = \\frac{22}{7}\\right)$",
      opsi: ["154 cm²", "308 cm²", "616 cm²", "88 cm²"],
      kunci: 1,
      bahas: "Jari-jari $= 14$ cm. Luas lingkaran penuh $= \\frac{22}{7} \\times 14 \\times 14 = 616$ cm². Setengahnya $= 308$ cm²."
    },
    {
      tipe: "pg",
      stimulus: GB.balok(20, 8, 5, "20 cm", "8 cm", "5 cm", "Kotak pensil"),
      teks: "Sebuah kotak pensil berbentuk balok seperti gambar. Volume kotak pensil tersebut adalah ....",
      opsi: ["33 cm³", "160 cm³", "400 cm³", "800 cm³"],
      kunci: 3,
      bahas: "Volume balok $= p \\times l \\times t = 20 \\times 8 \\times 5 = 800$ cm³."
    },
    {
      tipe: "pg",
      stimulus: GB.tabung("7 cm", "10 cm", "Tabung"),
      teks: "Sebuah tabung memiliki jari-jari 7 cm dan tinggi 10 cm. Volume tabung tersebut adalah .... $\\left(\\pi = \\frac{22}{7}\\right)$",
      opsi: ["440 cm³", "1.540 cm³", "3.080 cm³", "154 cm³"],
      kunci: 1,
      bahas: "Volume tabung $= \\pi \\times r \\times r \\times t = \\frac{22}{7} \\times 7 \\times 7 \\times 10 = 1.540$ cm³."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> bangun datar yang memiliki <b>dua pasang</b> sisi sejajar. (Jawaban lebih dari satu)",
      opsi: ["Persegi", "Trapesium", "Jajargenjang", "Layang-layang", "Persegi panjang"],
      kunci: [0, 2, 4],
      bahas: "Persegi, jajargenjang, dan persegi panjang memiliki dua pasang sisi sejajar. Trapesium hanya sepasang, layang-layang tidak memiliki sisi sejajar."
    },
    {
      tipe: "bs",
      stimulus: GB.balok(6, 4, 3, "6 cm", "4 cm", "3 cm", "Balok"),
      teks: "Perhatikan gambar balok. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Balok memiliki 12 rusuk.", kunci: true },
        { teks: "Volume balok tersebut 72 cm³.", kunci: true },
        { teks: "Balok memiliki 6 titik sudut.", kunci: false },
        { teks: "Balok memiliki 6 sisi.", kunci: true }
      ],
      bahas: "Balok punya 12 rusuk, 8 titik sudut, dan 6 sisi. Volume $= 6 \\times 4 \\times 3 = 72$ cm³."
    },
    {
      tipe: "bs",
      teks: "Tiga buah dadu standar dilempar. Sisi atas ketiga dadu berturut-turut menunjukkan mata 2, 5, dan 1. Pada dadu standar, jumlah mata dadu pada dua sisi yang berhadapan selalu 7. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Sisi bawah dadu pertama menunjukkan mata 5.", kunci: true },
        { teks: "Sisi bawah dadu kedua menunjukkan mata 2.", kunci: true },
        { teks: "Sisi bawah dadu ketiga menunjukkan mata 6.", kunci: true },
        { teks: "Jumlah mata dadu pada sisi bawah ketiga dadu adalah 12.", kunci: false }
      ],
      bahas: "Sisi bawah = 7 − sisi atas: $7-2=5$, $7-5=2$, $7-1=6$. Jumlahnya $5+2+6 = 13$."
    },
    {
      tipe: "pg",
      teks: "Kubus-kubus kecil disusun bertingkat. Lapisan paling bawah berukuran 3 × 3 kubus, lapisan tengah 2 × 2 kubus, dan lapisan paling atas 1 kubus. Banyak kubus kecil seluruhnya adalah ....",
      opsi: ["9 kubus", "13 kubus", "14 kubus", "15 kubus"],
      kunci: 2,
      bahas: "$3 \\times 3 + 2 \\times 2 + 1 = 9 + 4 + 1 = 14$ kubus."
    },
    {
      tipe: "pg",
      stimulus: hobi,
      teks: "Persentase siswa yang memiliki hobi sepak bola adalah ....",
      opsi: ["14%", "30%", "35%", "40%"],
      kunci: 2,
      bahas: "Jumlah siswa $= 12 + 6 + 14 + 8 = 40$. Persentase sepak bola $= \\frac{14}{40} \\times 100\\% = 35\\%$."
    },
    {
      tipe: "pgk",
      stimulus: hobi,
      teks: "Berdasarkan diagram, pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: [
        "Siswa yang hobi membaca lebih banyak daripada yang hobi menggambar.",
        "Hobi menari paling sedikit peminatnya.",
        "Selisih siswa yang hobi sepak bola dan menari adalah 6 orang.",
        "Jumlah seluruh siswa adalah 40 orang.",
        "Siswa yang hobi membaca setengah dari seluruh siswa."
      ],
      kunci: [0, 1, 3],
      bahas: "Membaca 12 > menggambar 8, menari 6 paling sedikit, jumlah 40. Selisih sepak bola dan menari $14 - 6 = 8$. Setengah dari 40 adalah 20, bukan 12."
    },
    {
      tipe: "bs",
      stimulus: hobi,
      teks: "Berdasarkan diagram, tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Banyak siswa yang hobi membaca dan menari ada 18 orang.", kunci: true },
        { teks: "Siswa yang hobi menggambar ada 20% dari seluruh siswa.", kunci: true },
        { teks: "Siswa yang hobi sepak bola lebih dari dua kali siswa yang hobi menari.", kunci: true },
        { teks: "Siswa yang hobi menari ada 10% dari seluruh siswa.", kunci: false }
      ],
      bahas: "$12 + 6 = 18$. Menggambar $\\frac{8}{40} = 20\\%$. Dua kali menari = 12, sepak bola 14. Menari $\\frac{6}{40} = 15\\%$."
    }
  ]
});
}
