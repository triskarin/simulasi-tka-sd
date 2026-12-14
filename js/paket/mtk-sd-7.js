/* Matematika - SD Sederajat (Paket 7) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah */
{
const hobi = piktogram("Hobi Siswa Kelas 6", [["Membaca", 4], ["Olahraga", 6.5], ["Menyanyi", 3], ["Menggambar", 2.5]],
  "Keterangan: ● = 2 siswa, ◐ = 1 siswa");
const tinggi = `<h4>Tinggi Badan 8 Siswa (cm)</h4>
<table><tr><th>Nama</th><th>Ana</th><th>Bayu</th><th>Citra</th><th>Dodi</th><th>Eka</th><th>Fajar</th><th>Gita</th><th>Hana</th></tr>
<tr><th>Tinggi</th><td>135</td><td>142</td><td>138</td><td>140</td><td>135</td><td>145</td><td>137</td><td>140</td></tr></table>`;

tambahPaket({
  id: "mtk-sd-7", mapel: "Matematika", jenjang: "SD Sederajat", paket: 7, durasi: 75,
  soal: [
    { tipe: "pg", teks: "Hasil dari $125 + 75 \\times 4 - 200 : 8 = \\dots$",
      opsi: ["$400$", "$775$", "$375$", "$425$"], kunci: 0,
      bahas: "Kali dan bagi dikerjakan lebih dulu: $75 \\times 4 = 300$ dan $200 : 8 = 25$. Lalu $125 + 300 - 25 = 400$." },
    {
      tipe: "pg",
      teks: "Sebuah gedung pertunjukan memiliki 28 baris kursi. Setiap baris berisi 35 kursi. Sebanyak 846 kursi sudah terisi penonton. Banyak kursi yang masih kosong adalah ....",
      opsi: ["134 kursi", "144 kursi", "234 kursi", "124 kursi"],
      kunci: 0,
      bahas: "Banyak kursi $28 \\times 35 = 980$. Kursi kosong $980 - 846 = 134$ kursi."
    },
    { tipe: "pg", teks: "Bilangan $4.567$ dibulatkan ke ratusan terdekat menjadi ....",
      opsi: ["$4.500$", "$4.560$", "$4.600$", "$5.000$"], kunci: 2,
      bahas: "Angka puluhan 6 (lebih dari atau sama dengan 5), jadi ratusan dibulatkan ke atas: $4.600$." },
    { tipe: "pgk", teks: "Pilihlah <b>semua</b> hasil yang sama dengan 30. (Jawaban lebih dari satu)",
      opsi: ["$\\frac{2}{3}$ dari 45", "$\\frac{3}{4}$ dari 40", "$60\\%$ dari 50", "$\\frac{1}{4}$ dari 100", "$0{,}5$ dari 80"], kunci: [0, 1, 2],
      bahas: "$\\frac{2}{3} \\times 45 = 30$, $\\frac{3}{4} \\times 40 = 30$, $60\\% \\times 50 = 30$. Sedangkan $\\frac{1}{4} \\times 100 = 25$ dan $0{,}5 \\times 80 = 40$." },
    {
      tipe: "pg",
      teks: "$4\\frac{1}{2} : 6 = \\dots$",
      opsi: ["$\\frac{3}{4}$", "$27$", "$\\frac{2}{3}$", "$1\\frac{1}{3}$"],
      kunci: 0,
      bahas: "$4\\frac{1}{2} = \\frac{9}{2}$. Jadi $\\frac{9}{2} : 6 = \\frac{9}{2} \\times \\frac{1}{6} = \\frac{9}{12} = \\frac{3}{4}$."
    },
    { tipe: "pg", teks: "Siti memiliki pita $4\\frac{1}{2}$ m. Ia memakai $1\\frac{3}{4}$ m untuk hiasan dan $1{,}5$ m untuk kado. Sisa pita Siti adalah ....",
      opsi: ["$1$ m", "$1\\frac{1}{4}$ m", "$1\\frac{1}{2}$ m", "$2\\frac{1}{4}$ m"], kunci: 1,
      bahas: "$4{,}5 - 1{,}75 - 1{,}5 = 1{,}25$ m $= 1\\frac{1}{4}$ m." },
    { tipe: "pgk", teks: "Pilihlah <b>semua</b> bilangan prima. (Jawaban lebih dari satu)",
      opsi: ["$2$", "$9$", "$13$", "$21$", "$29$"], kunci: [0, 2, 4],
      bahas: "Bilangan prima hanya punya dua faktor: 1 dan dirinya sendiri. 2, 13, dan 29 prima. $9 = 3 \\times 3$ dan $21 = 3 \\times 7$ bukan prima." },
    { tipe: "pg", teks: "Di sebuah kelas, 40% dari 30 siswa adalah laki-laki. Banyak siswa perempuan adalah ....",
      opsi: ["12 siswa", "16 siswa", "18 siswa", "20 siswa"], kunci: 2,
      bahas: "Laki-laki $= 40\\% \\times 30 = 12$. Perempuan $= 30 - 12 = 18$ siswa." },
    { tipe: "pg", teks: "FPB dari 42, 56, dan 70 adalah ....",
      opsi: ["7", "14", "28", "420"], kunci: 1,
      bahas: "$42 = 2 \\times 3 \\times 7$, $56 = 2^3 \\times 7$, $70 = 2 \\times 5 \\times 7$. FPB $= 2 \\times 7 = 14$." },
    { tipe: "pg", teks: "Rani berenang setiap 4 hari sekali dan Tari setiap 6 hari sekali. Mereka berenang bersama pada hari Senin. Mereka akan berenang bersama lagi pada hari ....",
      opsi: ["Jumat", "Sabtu", "Minggu", "Senin"], kunci: 1,
      bahas: "KPK 4 dan 6 = 12 hari. $12 = 7 + 5$, jadi 5 hari setelah Senin adalah Sabtu." },
    {
      tipe: "bs",
      teks: "Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "$0{,}7 > \\frac{2}{3}$", kunci: true },
        { teks: "$\\frac{3}{4} = 75\\%$", kunci: true },
        { teks: "$\\frac{5}{8} < \\frac{3}{5}$", kunci: false },
        { teks: "$1\\frac{1}{4} = 1{,}25$", kunci: true }
      ],
      bahas: "$\\frac{2}{3} \\approx 0{,}67$, jadi $0{,}7 > \\frac{2}{3}$. $\\frac{3}{4} = \\frac{75}{100} = 75\\%$. $\\frac{5}{8} = 0{,}625$ lebih besar daripada $\\frac{3}{5} = 0{,}6$. $1\\frac{1}{4} = 1{,}25$."
    },
    {
      tipe: "pg",
      stimulus: GB.persegiPanjang("24 m", "15 m"),
      teks: "Sebuah taman berbentuk persegi panjang seperti gambar. Di sekeliling taman akan ditanami pohon dengan jarak antarpohon 3 m. Banyak pohon yang diperlukan adalah ....",
      opsi: ["26 pohon", "25 pohon", "39 pohon", "120 pohon"],
      kunci: 0,
      bahas: "Keliling taman $= 2 \\times (24 + 15) = 78$ m. Karena pohon ditanam melingkar, banyak pohon $= 78 : 3 = 26$ pohon."
    },
    {
      tipe: "pg",
      teks: "Tebal sebuah buku 18 mm. Tinggi tumpukan 25 buku yang sama adalah ....",
      opsi: ["45 cm", "4,5 cm", "450 cm", "43 cm"],
      kunci: 0,
      bahas: "Tinggi tumpukan $25 \\times 18 = 450$ mm. Karena 10 mm = 1 cm, $450$ mm $= 45$ cm."
    },
    {
      tipe: "pg",
      teks: "Sebuah teko berisi 2 liter teh. Teh dituang sama banyak ke dalam 8 gelas. Isi setiap gelas adalah ....",
      opsi: ["250 mL", "25 mL", "400 mL", "160 mL"],
      kunci: 0,
      bahas: "2 liter $= 2.000$ mL. Isi setiap gelas $2.000 : 8 = 250$ mL."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> bilangan yang merupakan kelipatan persekutuan dari 4 dan 6. (Jawaban lebih dari satu)",
      opsi: ["12", "18", "24", "30", "36"],
      kunci: [0, 2, 4],
      bahas: "Kelipatan persekutuan 4 dan 6 adalah kelipatan dari KPK-nya, yaitu 12: 12, 24, 36, .... Angka 18 dan 30 bukan kelipatan 4."
    },
    {
      tipe: "pg",
      teks: "Jarak kota A ke kota B 150 km. Sebuah bus melaju dengan kecepatan rata-rata 50 km/jam dan berangkat dari kota A pukul 07.45. Bus tiba di kota B pukul ....",
      opsi: ["10.45", "10.15", "11.15", "09.45"],
      kunci: 0,
      bahas: "Waktu tempuh $= 150 : 50 = 3$ jam. Tiba pukul $07.45 + 3$ jam $= 10.45$."
    },
    { tipe: "bs", teks: "Doni bersepeda dengan kecepatan 12 km/jam. Jarak rumah ke sekolah 3 km dan Doni berangkat pukul 06.30. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Waktu tempuh Doni 15 menit.", kunci: true },
        { teks: "Doni tiba di sekolah pukul 06.45.", kunci: true },
        { teks: "Jika kecepatannya 6 km/jam, Doni tiba pukul 07.00.", kunci: true },
        { teks: "Dalam 1 jam Doni dapat menempuh 3 km.", kunci: false }
      ],
      bahas: "Waktu $= 3 : 12 = \\frac{1}{4}$ jam $= 15$ menit, tiba 06.45. Dengan 6 km/jam: $3 : 6 = \\frac{1}{2}$ jam, tiba 07.00. Dalam 1 jam Doni menempuh 12 km." },
    { tipe: "bs", teks: "Tentukan benar atau salah setiap pernyataan tentang waktu dan berat berikut.",
      pernyataan: [
        { teks: "3 jam 20 menit $= 200$ menit", kunci: true },
        { teks: "2 abad $= 20$ tahun", kunci: false },
        { teks: "1 ton $= 10$ kuintal", kunci: true },
        { teks: "500 gram $= \\frac{1}{2}$ kg", kunci: true }
      ],
      bahas: "$3 \\times 60 + 20 = 200$ menit. 1 abad = 100 tahun, jadi 2 abad = 200 tahun. 1 ton = 10 kuintal. 500 g = 0,5 kg." },
    { tipe: "pg", stimulus: GB.persegi("15 cm", "Persegi"), teks: "Luas persegi pada gambar adalah ....",
      opsi: ["60 cm²", "120 cm²", "225 cm²", "300 cm²"], kunci: 2,
      bahas: "Luas $= 15 \\times 15 = 225$ cm²." },
    { tipe: "pg", stimulus: GB.layangLayang("24 cm", "15 cm", "Layang-layang"), teks: "Andi membuat layang-layang dengan panjang diagonal seperti gambar. Luas kertas yang diperlukan adalah ....",
      opsi: ["39 cm²", "180 cm²", "240 cm²", "360 cm²"], kunci: 1,
      bahas: "Luas layang-layang $= \\frac{1}{2} \\times 24 \\times 15 = 180$ cm²." },
    {
      tipe: "pg",
      stimulus: GB.trapesium("10 cm", "18 cm", "8 cm"),
      teks: "Perhatikan gambar trapesium. Luas trapesium tersebut adalah ....",
      opsi: ["112 cm²", "224 cm²", "144 cm²", "80 cm²"],
      kunci: 0,
      bahas: "Luas trapesium $= \\frac{(10 + 18)}{2} \\times 8 = 14 \\times 8 = 112$ cm²."
    },
    { tipe: "pg", stimulus: GB.rumah("12 cm", "8 cm", "5 cm"), teks: "Gambar di samping terdiri dari persegi panjang dan segitiga. Luas seluruh bangun adalah ....",
      opsi: ["96 cm²", "126 cm²", "156 cm²", "186 cm²"], kunci: 1,
      bahas: "Persegi panjang $= 12 \\times 8 = 96$ cm². Segitiga $= \\frac{1}{2} \\times 12 \\times 5 = 30$ cm². Total $= 126$ cm²." },
    { tipe: "pgk", teks: "Pilihlah <b>semua</b> bangun datar yang memiliki tepat 2 sumbu simetri. (Jawaban lebih dari satu)",
      opsi: ["Persegi panjang", "Belah ketupat", "Persegi", "Segitiga sama sisi", "Layang-layang"], kunci: [0, 1],
      bahas: "Persegi panjang dan belah ketupat masing-masing punya 2 sumbu simetri. Persegi punya 4, segitiga sama sisi 3, dan layang-layang 1." },
    {
      tipe: "pg",
      stimulus: GB.kubus("6 cm", "Kubus besar dengan rusuk 6 cm"),
      teks: "Sebuah kubus besar dengan panjang rusuk 6 cm seperti gambar akan diisi penuh dengan kubus-kubus kecil yang panjang rusuknya 2 cm. Banyak kubus kecil yang diperlukan adalah ....",
      opsi: ["27 kubus", "9 kubus", "36 kubus", "216 kubus"],
      kunci: 0,
      bahas: "Volume kubus besar $6 \\times 6 \\times 6 = 216$ cm³. Volume kubus kecil $2 \\times 2 \\times 2 = 8$ cm³. Banyak kubus kecil $216 : 8 = 27$ kubus."
    },
    {
      tipe: "pg",
      stimulus: GB.balok(12, 5, 6, "12 cm", "6 cm", "5 cm"),
      teks: "Volume balok pada gambar adalah ....",
      opsi: ["360 cm³", "180 cm³", "72 cm³", "23 cm³"],
      kunci: 0,
      bahas: "Volume balok $=$ panjang $\\times$ lebar $\\times$ tinggi $= 12 \\times 6 \\times 5 = 360$ cm³."
    },
    { tipe: "bs", stimulus: GB.dadu(3, 2, 6, "Sisi atas 3, sisi depan 2, sisi kanan 6"), teks: "Gambar di samping adalah dadu standar (jumlah mata dadu pada sisi yang berhadapan selalu 7). Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Mata dadu sisi bawah adalah 4.", kunci: true },
        { teks: "Mata dadu sisi kiri adalah 1.", kunci: true },
        { teks: "Mata dadu sisi belakang adalah 6.", kunci: false },
        { teks: "Jumlah mata dadu yang tidak terlihat adalah 10.", kunci: true }
      ],
      bahas: "Bawah $= 7 - 3 = 4$, kiri $= 7 - 6 = 1$, belakang $= 7 - 2 = 5$. Yang tidak terlihat: $4 + 1 + 5 = 10$." },
    { tipe: "pg", stimulus: hobi, teks: "Berdasarkan piktogram, banyak siswa yang hobi olahraga adalah ....",
      opsi: ["6 siswa", "12 siswa", "13 siswa", "14 siswa"], kunci: 2,
      bahas: "6 simbol penuh $= 12$ siswa dan setengah simbol $= 1$ siswa. Jumlahnya 13 siswa." },
    {
      tipe: "pg",
      stimulus: tinggi,
      teks: "Berdasarkan tabel, banyak siswa yang tingginya lebih dari 138 cm adalah ....",
      opsi: ["3 siswa", "4 siswa", "5 siswa", "6 siswa"],
      kunci: 1,
      bahas: "Siswa dengan tinggi lebih dari 138 cm: Bayu (142), Dodi (140), Fajar (145), dan Hana (140). Jadi ada 4 siswa."
    },
    {
      tipe: "pgk",
      stimulus: tinggi,
      teks: "Berdasarkan tabel, pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: ["Siswa tertinggi adalah Fajar.", "Selisih tinggi siswa tertinggi dan terendah 10 cm.", "Ada 2 siswa yang tingginya 140 cm.", "Citra lebih tinggi daripada Bayu.", "Ada 3 siswa yang tingginya 135 cm."],
      kunci: [0, 1, 2],
      bahas: "Fajar paling tinggi (145 cm), terendah 135 cm, selisihnya 10 cm. Tinggi 140 cm dimiliki Dodi dan Hana. Citra (138 cm) lebih pendek daripada Bayu (142 cm). Tinggi 135 cm hanya Ana dan Eka."
    },
    { tipe: "bs", stimulus: hobi, teks: "Berdasarkan piktogram hobi siswa, tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Banyak siswa yang hobi membaca adalah 8 siswa.", kunci: true },
        { teks: "Siswa yang hobi menggambar paling sedikit.", kunci: true },
        { teks: "Jumlah seluruh siswa adalah 32 siswa.", kunci: true },
        { teks: "Siswa yang hobi menyanyi 2 kali siswa yang hobi menggambar.", kunci: false }
      ],
      bahas: "Membaca 8, olahraga 13, menyanyi 6, menggambar 5. Jumlah $8 + 13 + 6 + 5 = 32$. Dua kali menggambar adalah 10, bukan 6." }
  ]
});
}
