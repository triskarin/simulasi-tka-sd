/* Matematika - SD Sederajat (Paket 8) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah */
{
const sampah = grafikBatang("Sampah Plastik Terkumpul (kg)", [["Kelas 1", 12], ["Kelas 2", 18], ["Kelas 3", 15], ["Kelas 4", 24], ["Kelas 5", 21], ["Kelas 6", 30]], "kg");
const transport = `<h4>Alat Transportasi Siswa ke Sekolah</h4>
<table><tr><th>Alat transportasi</th><th>Jalan kaki</th><th>Sepeda</th><th>Motor (diantar)</th><th>Angkot</th></tr>
<tr><th>Banyak siswa</th><td>15</td><td>10</td><td>20</td><td>5</td></tr></table>`;

tambahPaket({
  id: "mtk-sd-8", mapel: "Matematika", jenjang: "SD Sederajat", paket: 8, durasi: 75,
  soal: [
    { tipe: "pg", teks: "Nilai tempat angka 7 pada bilangan $3.472.815$ adalah ....",
      opsi: ["ratusan", "ribuan", "puluh ribuan", "ratus ribuan"], kunci: 2,
      bahas: "$3.472.815$: angka 7 berada di tempat puluh ribuan (nilainya 70.000)." },
    {
      tipe: "pg",
      teks: "Hasil dari $2.304 : 48 + 17 \\times 6 = \\dots$",
      opsi: ["$150$", "$390$", "$1.102$", "$140$"],
      kunci: 0,
      bahas: "Kerjakan pembagian dan perkalian lebih dahulu: $2.304 : 48 = 48$ dan $17 \\times 6 = 102$. Hasilnya $48 + 102 = 150$."
    },
    {
      tipe: "pg",
      teks: "Pak Budi memanen 1.235 buah jeruk. Sebanyak 83 jeruk busuk dan dibuang. Sisanya dimasukkan sama banyak ke dalam 12 keranjang. Banyak jeruk dalam setiap keranjang adalah ....",
      opsi: ["96 buah", "102 buah", "95 buah", "98 buah"],
      kunci: 0,
      bahas: "Sisa jeruk $1.235 - 83 = 1.152$. Setiap keranjang $1.152 : 12 = 96$ buah."
    },
    { tipe: "pg", teks: "$\\frac{5}{6} - \\frac{1}{4} + \\frac{1}{3} = \\dots$",
      opsi: ["$\\frac{5}{12}$", "$\\frac{3}{4}$", "$\\frac{11}{12}$", "$1\\frac{1}{12}$"], kunci: 2,
      bahas: "$\\frac{10}{12} - \\frac{3}{12} + \\frac{4}{12} = \\frac{11}{12}$." },
    { tipe: "pg", teks: "Pecahan $\\frac{7}{20}$ jika diubah ke bentuk persen menjadi ....",
      opsi: ["7%", "20%", "35%", "70%"], kunci: 2,
      bahas: "$\\frac{7}{20} = \\frac{35}{100} = 35\\%$." },
    {
      tipe: "pg",
      teks: "Ayah membeli beras $5\\frac{1}{2}$ kg. Ibu memasak $1\\frac{3}{4}$ kg dan memberikan $\\frac{1}{2}$ kg kepada tetangga. Sisa beras sekarang adalah ....",
      opsi: ["$3\\frac{1}{4}$ kg", "$3\\frac{3}{4}$ kg", "$2\\frac{1}{4}$ kg", "$4\\frac{1}{4}$ kg"],
      kunci: 0,
      bahas: "Samakan penyebut menjadi 4: $5\\frac{2}{4} - 1\\frac{3}{4} - \\frac{2}{4} = 3\\frac{3}{4} - \\frac{2}{4} = 3\\frac{1}{4}$ kg."
    },
    { tipe: "pgk", teks: "Pilihlah <b>semua</b> pecahan yang lebih besar dari $\\frac{1}{2}$. (Jawaban lebih dari satu)",
      opsi: ["$\\frac{4}{7}$", "$\\frac{5}{12}$", "$\\frac{7}{10}$", "$\\frac{3}{8}$", "$\\frac{9}{16}$"], kunci: [0, 2, 4],
      bahas: "Bandingkan pembilang dengan setengah penyebut: $4 > 3{,}5$, $7 > 5$, $9 > 8$ (lebih dari setengah). Sedangkan $5 < 6$ dan $3 < 4$." },
    { tipe: "pg", teks: "Pak Rahmat membeli sepeda seharga Rp800.000 lalu menjualnya dengan untung 20%. Harga jual sepeda adalah ....",
      opsi: ["Rp820.000", "Rp880.000", "Rp960.000", "Rp1.000.000"], kunci: 2,
      bahas: "Untung $= 20\\% \\times 800.000 = 160.000$. Harga jual $= 960.000$." },
    { tipe: "pg", teks: "KPK dari 15, 20, dan 30 adalah ....",
      opsi: ["5", "30", "60", "120"], kunci: 2,
      bahas: "$15 = 3 \\times 5$, $20 = 2^2 \\times 5$, $30 = 2 \\times 3 \\times 5$. KPK $= 2^2 \\times 3 \\times 5 = 60$." },
    { tipe: "pg", teks: "Panitia memiliki 60 roti, 75 susu kotak, dan 45 jeruk untuk dibagikan dalam bingkisan sebanyak mungkin dengan isi yang sama. Banyak bingkisan yang dapat dibuat adalah ....",
      opsi: ["5 bingkisan", "15 bingkisan", "20 bingkisan", "45 bingkisan"], kunci: 1,
      bahas: "FPB dari 60, 75, dan 45 adalah 15." },
    { tipe: "bs", teks: "Faktorisasi prima dari 120 adalah $2^3 \\times 3 \\times 5$. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "120 habis dibagi 8.", kunci: true },
        { teks: "FPB dari 120 dan 45 adalah 15.", kunci: true },
        { teks: "KPK dari 120 dan 9 adalah 360.", kunci: true },
        { teks: "120 memiliki faktor prima 2, 3, 5, dan 7.", kunci: false }
      ],
      bahas: "$2^3 = 8$ adalah faktor 120. $45 = 3^2 \\times 5$, FPB $= 3 \\times 5 = 15$. $9 = 3^2$, KPK $= 2^3 \\times 3^2 \\times 5 = 360$. Faktor prima 120 hanya 2, 3, dan 5." },
    {
      tipe: "pg",
      stimulus: GB.pecahan(10, 4, "Bagian yang diarsir"),
      teks: "Pecahan yang senilai dengan bagian yang diarsir pada gambar adalah ....",
      opsi: ["$\\frac{2}{5}$", "$\\frac{4}{6}$", "$\\frac{1}{4}$", "$\\frac{3}{5}$"],
      kunci: 0,
      bahas: "Ada 4 bagian diarsir dari 10 bagian: $\\frac{4}{10}$. Pembilang dan penyebut dibagi 2: $\\frac{4}{10} = \\frac{2}{5}$."
    },
    {
      tipe: "pg",
      teks: "Panjang satu putaran lintasan lari 4 hm. Dina berlari sebanyak 3 putaran. Jarak yang ditempuh Dina adalah ....",
      opsi: ["1,2 km", "12 km", "0,12 km", "1,4 km"],
      kunci: 0,
      bahas: "4 hm $= 400$ m. Tiga putaran $3 \\times 400 = 1.200$ m $= 1{,}2$ km."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> ukuran yang sama dengan 2,5 m. (Jawaban lebih dari satu)",
      opsi: ["250 cm", "25 dm", "2.500 mm", "0,25 km", "25 dam"],
      kunci: [0, 1, 2],
      bahas: "1 m = 10 dm = 100 cm = 1.000 mm, jadi 2,5 m = 25 dm = 250 cm = 2.500 mm. Sedangkan 0,25 km = 250 m dan 25 dam = 250 m."
    },
    {
      tipe: "pgk",
      teks: "Setiap hari Beni membaca buku selama $\\frac{2}{5}$ jam. Pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: ["Dalam 5 hari, Beni membaca selama 2 jam.", "Dalam 1 pekan, Beni membaca selama $2\\frac{4}{5}$ jam.", "$\\frac{2}{5}$ jam sama dengan 24 menit.", "Dalam 10 hari, Beni membaca selama 5 jam.", "$\\frac{2}{5}$ jam sama dengan 40 menit."],
      kunci: [0, 1, 2],
      bahas: "$5 \\times \\frac{2}{5} = 2$ jam. 1 pekan = 7 hari: $7 \\times \\frac{2}{5} = \\frac{14}{5} = 2\\frac{4}{5}$ jam. $\\frac{2}{5} \\times 60 = 24$ menit. Dalam 10 hari: $10 \\times \\frac{2}{5} = 4$ jam, bukan 5 jam."
    },
    {
      tipe: "pg",
      teks: "Sebuah film berdurasi 135 menit dan dimulai pukul 19.40. Film tersebut selesai pukul ....",
      opsi: ["21.55", "21.15", "22.15", "21.45"],
      kunci: 0,
      bahas: "135 menit $= 2$ jam 15 menit. $19.40 + 2$ jam $= 21.40$, ditambah 15 menit menjadi $21.55$."
    },
    { tipe: "bs", teks: "Sebuah bus menempuh jarak 210 km dalam waktu 3 jam 30 menit. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Kecepatan rata-rata bus 60 km/jam.", kunci: true },
        { teks: "Dalam 2 jam bus menempuh 120 km.", kunci: true },
        { teks: "Waktu tempuh bus sama dengan 210 menit.", kunci: true },
        { teks: "Jika kecepatannya 70 km/jam, waktu tempuhnya 2 jam.", kunci: false }
      ],
      bahas: "$210 : 3{,}5 = 60$ km/jam. $60 \\times 2 = 120$ km. 3 jam 30 menit $= 210$ menit. Dengan 70 km/jam: $210 : 70 = 3$ jam, bukan 2 jam." },
    { tipe: "bs", teks: "Tentukan benar atau salah setiap pernyataan tentang satuan berikut.",
      pernyataan: [
        { teks: "$1$ kL $= 1.000$ L", kunci: true },
        { teks: "$2$ hm $= 20$ m", kunci: false },
        { teks: "$5$ dag $= 50$ g", kunci: true },
        { teks: "$2$ jam $= 7.200$ detik", kunci: true }
      ],
      bahas: "1 hm = 100 m, jadi 2 hm = 200 m. Pernyataan lain benar." },
    { tipe: "pg", stimulus: GB.jajargenjang("18 cm", "11 cm", "Jajargenjang"), teks: "Luas jajargenjang pada gambar adalah ....",
      opsi: ["29 cm²", "99 cm²", "198 cm²", "396 cm²"], kunci: 2,
      bahas: "Luas $= $ alas $\\times$ tinggi $= 18 \\times 11 = 198$ cm²." },
    {
      tipe: "pg",
      stimulus: GB.segiBanyak(5, "s", "Segi lima beraturan"),
      teks: "Keliling segi lima beraturan pada gambar adalah 65 cm. Panjang setiap sisinya ($s$) adalah ....",
      opsi: ["13 cm", "11 cm", "15 cm", "325 cm"],
      kunci: 0,
      bahas: "Segi lima beraturan memiliki 5 sisi sama panjang. Panjang sisi $= 65 : 5 = 13$ cm."
    },
    { tipe: "pg", stimulus: GB.belahKetupat("Diagonal 20 cm dan 14 cm"), teks: "Sebuah belah ketupat memiliki panjang diagonal 20 cm dan 14 cm seperti keterangan gambar. Luasnya adalah ....",
      opsi: ["70 cm²", "140 cm²", "280 cm²", "34 cm²"], kunci: 1,
      bahas: "Luas $= \\frac{1}{2} \\times 20 \\times 14 = 140$ cm²." },
    {
      tipe: "pg",
      stimulus: GB.rumah("12 cm", "8 cm", "5 cm", "Gabungan persegi panjang dan segitiga"),
      teks: "Bangun pada gambar terdiri atas persegi panjang berukuran 12 cm × 8 cm dan segitiga dengan tinggi 5 cm. Luas seluruh bangun adalah ....",
      opsi: ["126 cm²", "156 cm²", "96 cm²", "111 cm²"],
      kunci: 0,
      bahas: "Luas persegi panjang $12 \\times 8 = 96$ cm². Luas segitiga $\\frac{1}{2} \\times 12 \\times 5 = 30$ cm². Luas seluruhnya $96 + 30 = 126$ cm²."
    },
    {
      tipe: "pgk",
      stimulus: GB.balok(8, 4, 5, "", "", "", "Balok"),
      teks: "Pilihlah <b>semua</b> pernyataan yang benar tentang kubus dan balok. (Jawaban lebih dari satu)",
      opsi: ["Kubus dan balok sama-sama memiliki 6 sisi.", "Semua rusuk kubus sama panjang.", "Balok memiliki 12 rusuk.", "Semua sisi balok selalu berbentuk persegi.", "Kubus memiliki 6 titik sudut."],
      kunci: [0, 1, 2],
      bahas: "Kubus dan balok sama-sama memiliki 6 sisi, 12 rusuk, dan 8 titik sudut. Semua rusuk kubus sama panjang. Sisi balok umumnya berbentuk persegi panjang, tidak selalu persegi."
    },
    { tipe: "pg", stimulus: GB.kubus("s", "Volume kubus = 343 cm³"), teks: "Volume kubus pada gambar 343 cm³. Panjang rusuk kubus adalah ....",
      opsi: ["6 cm", "7 cm", "8 cm", "9 cm"], kunci: 1,
      bahas: "$7 \\times 7 \\times 7 = 343$, jadi rusuknya 7 cm." },
    { tipe: "pg", stimulus: GB.jaringKubus(["4", "?", "3", "6", "5", "2"], "Jaring-jaring dadu"), teks: "Jaring-jaring di samping dilipat menjadi dadu standar (jumlah mata dadu pada sisi yang berhadapan selalu 7). Mata dadu yang tepat untuk sisi bertanda ? adalah ....",
      opsi: ["1", "2", "5", "6"], kunci: 0,
      bahas: "Sisi ? berhadapan dengan sisi 6 (berselang satu dalam satu baris). Jadi $7 - 6 = 1$." },
    { tipe: "bs", stimulus: GB.balok(30, 20, 15, "30 cm", "20 cm", "15 cm", "Kotak mainan"), teks: "Perhatikan kotak mainan berbentuk balok pada gambar. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Volume kotak 9.000 cm³.", kunci: true },
        { teks: "Volume kotak sama dengan 9 liter.", kunci: true },
        { teks: "Luas alas kotak 450 cm².", kunci: false },
        { teks: "Balok memiliki 12 rusuk.", kunci: true }
      ],
      bahas: "Volume $= 30 \\times 20 \\times 15 = 9.000$ cm³ $= 9$ liter. Luas alas $= 30 \\times 20 = 600$ cm², bukan 450 cm²." },
    {
      tipe: "pg",
      stimulus: sampah,
      teks: "Berdasarkan diagram, jumlah sampah plastik yang dikumpulkan kelas 4, kelas 5, dan kelas 6 adalah ....",
      opsi: ["75 kg", "65 kg", "85 kg", "54 kg"],
      kunci: 0,
      bahas: "Kelas 4 = 24 kg, kelas 5 = 21 kg, kelas 6 = 30 kg. Jumlahnya $24 + 21 + 30 = 75$ kg."
    },
    {
      tipe: "pgk",
      stimulus: sampah,
      teks: "Berdasarkan diagram, pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: ["Kelas 6 mengumpulkan sampah paling banyak.", "Sampah kelas 4 dua kali sampah kelas 1.", "Kelas yang mengumpulkan lebih dari 20 kg ada 3 kelas.", "Selisih sampah kelas 5 dan kelas 3 adalah 9 kg.", "Kelas 2 mengumpulkan sampah paling sedikit."],
      kunci: [0, 1, 2],
      bahas: "Kelas 6 paling banyak (30 kg). Kelas 4 = 24 kg = $2 \\times 12$ kg. Lebih dari 20 kg: kelas 4, 5, 6. Selisih kelas 5 dan 3 adalah $21 - 15 = 6$ kg. Paling sedikit kelas 1 (12 kg)."
    },
    { tipe: "pg", stimulus: transport, teks: "Persentase siswa yang ke sekolah dengan sepeda adalah ....",
      opsi: ["10%", "20%", "25%", "40%"], kunci: 1,
      bahas: "Jumlah siswa $= 15 + 10 + 20 + 5 = 50$. Sepeda $= \\frac{10}{50} = 20\\%$." },
    { tipe: "bs", stimulus: transport, teks: "Berdasarkan tabel, tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Modus alat transportasi adalah motor (diantar).", kunci: true },
        { teks: "Siswa yang jalan kaki 30% dari seluruh siswa.", kunci: true },
        { teks: "Siswa yang naik angkot setengah dari siswa yang bersepeda.", kunci: true },
        { teks: "Siswa yang tidak memakai kendaraan bermotor ada 20 siswa.", kunci: false }
      ],
      bahas: "Motor 20 siswa paling banyak. Jalan kaki $\\frac{15}{50} = 30\\%$. Angkot 5 = setengah dari 10. Tanpa kendaraan bermotor: jalan kaki + sepeda $= 25$ siswa, bukan 20." }
  ]
});
}
