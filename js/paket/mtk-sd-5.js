/* Matematika - SD Sederajat (Paket 5) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah
   Gaya soal cerita kontekstual (beberapa langkah), stimulus bersama untuk beberapa soal. */
{
const buah = `<h4>Kios Buah Segar</h4>
<p>Kios Buah Segar memasang daftar harga berikut.</p>
<table><tr><th>Buah</th><th>Harga</th></tr>
<tr><td>Apel</td><td>Rp32.000 per kg</td></tr>
<tr><td>Jeruk</td><td>Rp18.000 per kg</td></tr>
<tr><td>Mangga</td><td>Rp24.000 per kg</td></tr>
<tr><td>Pisang</td><td>Rp15.000 per sisir</td></tr></table>`;

const mudik = `<h4>Mudik ke Rumah Nenek</h4>
<p>Keluarga Pak Hadi mudik dengan mobil ke rumah Nenek yang berjarak 270 km. Mereka berangkat pukul 05.30.</p>
<p>Selama perjalanan, mobil melaju dengan kecepatan rata-rata 60 km/jam. Di tengah perjalanan mereka beristirahat di rest area selama 45 menit.</p>`;

const roti = `<h4>Penjualan Roti Bu Mega</h4>
<p>Bu Mega mencatat banyak roti yang terjual di tokonya selama lima hari dalam piktogram berikut.</p>
${piktogram("Roti yang Terjual", [["Senin", 3], ["Selasa", 4.5], ["Rabu", 2.5], ["Kamis", 5], ["Jumat", 4]], "Keterangan: ● = 20 roti, ◐ = 10 roti")}`;

const ekskul = `<h4>Pilihan Ekstrakurikuler</h4>
<p>Setiap siswa kelas 4–6 SD Cendekia memilih satu kegiatan ekstrakurikuler. Hasilnya disajikan dalam diagram batang berikut.</p>
${grafikBatang("Pilihan Ekstrakurikuler Siswa", [["Pramuka", 28], ["Tari", 16], ["Futsal", 24], ["Melukis", 12], ["Musik", 20]], "Banyak siswa")}`;

const rak = [[1, 3, 1], [2, 2, 2]];

tambahPaket({
  id: "mtk-sd-5",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 5,
  durasi: 75,
  soal: [
    /* ---------- Bilangan ---------- */
    {
      tipe: "pg",
      teks: "$2\\frac{1}{4} - 0{,}5 + 3 \\times 15\\% = \\dots$",
      opsi: ["$2\\frac{1}{5}$", "$1\\frac{3}{10}$", "$2\\frac{3}{4}$", "$1\\frac{4}{5}$"],
      kunci: 0,
      bahas: "Ubah ke desimal: $2\\frac{1}{4} = 2{,}25$ dan $15\\% = 0{,}15$. Perkalian dulu: $3 \\times 0{,}15 = 0{,}45$. Jadi $2{,}25 - 0{,}5 + 0{,}45 = 2{,}2 = 2\\frac{1}{5}$."
    },
    {
      tipe: "pg",
      stimulus: buah,
      teks: "Bu Rina membeli 1,5 kg apel dan 2 kg jeruk. Ia membayar dengan selembar uang Rp100.000.<br><br>Uang kembalian yang diterima Bu Rina adalah ....",
      opsi: ["Rp16.000", "Rp26.000", "Rp22.000", "Rp14.000"],
      kunci: 0,
      bahas: "Apel $1{,}5 \\times 32.000 = 48.000$. Jeruk $2 \\times 18.000 = 36.000$. Total $84.000$. Kembalian $100.000 - 84.000 =$ Rp16.000."
    },
    {
      tipe: "bs",
      stimulus: buah,
      teks: "Berdasarkan daftar harga tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Harga $\\frac{3}{4}$ kg mangga adalah Rp18.000.", kunci: true },
        { teks: "Uang Rp50.000 cukup untuk membeli 2 sisir pisang dan 1 kg mangga.", kunci: false },
        { teks: "Harga 2,5 kg jeruk lebih murah daripada harga 1,5 kg apel.", kunci: true }
      ],
      bahas: "$\\frac{3}{4} \\times 24.000 = 18.000$. Dua sisir pisang dan 1 kg mangga $30.000 + 24.000 = 54.000$, lebih dari Rp50.000. Jeruk $2{,}5 \\times 18.000 = 45.000$, lebih murah daripada apel $1{,}5 \\times 32.000 = 48.000$."
    },
    {
      tipe: "pgk",
      stimulus: GB.pecahanKotak(2, 5, 4, "Petak kebun yang sudah dicangkul (diarsir)"),
      teks: "Kebun sekolah dibagi menjadi 10 petak yang sama besar. Petak yang sudah dicangkul ditunjukkan oleh bagian yang diarsir.<br><br>Pilihlah bilangan yang menyatakan bagian kebun yang sudah dicangkul! Jawaban benar lebih dari satu.",
      opsi: ["$\\frac{2}{5}$", "40%", "0,4", "$\\frac{4}{5}$"],
      kunci: [0, 1, 2],
      bahas: "Petak yang dicangkul 4 dari 10: $\\frac{4}{10} = \\frac{2}{5} = 0{,}4 = 40\\%$. Pecahan $\\frac{4}{5}$ sama dengan 8 petak, jadi tidak tepat."
    },
    {
      tipe: "pg",
      teks: "Di sebuah terminal, bus jurusan A berangkat setiap 15 menit dan bus jurusan B berangkat setiap 25 menit. Kedua bus berangkat bersama-sama pukul 06.00.<br><br>Kedua bus berangkat bersama-sama untuk kedua kalinya setelah pukul 06.00 pada pukul ....",
      opsi: ["08.30", "07.15", "08.15", "09.45"],
      kunci: 0,
      bahas: "KPK dari 15 dan 25 adalah 75 menit. Berangkat bersama pertama setelah 06.00 adalah 07.15, dan kedua kalinya $75$ menit kemudian, yaitu 08.30."
    },
    {
      tipe: "pg",
      teks: "Pak Guru akan membagi 45 siswa putra dan 60 siswa putri ke dalam kelompok sebanyak-banyaknya. Setiap kelompok memiliki banyak siswa putra yang sama dan banyak siswa putri yang sama.<br><br>Banyak anggota setiap kelompok adalah ....",
      opsi: ["7 anak", "15 anak", "5 anak", "12 anak"],
      kunci: 0,
      bahas: "Banyak kelompok paling banyak adalah FPB dari 45 dan 60, yaitu 15 kelompok. Setiap kelompok berisi $45 : 15 = 3$ putra dan $60 : 15 = 4$ putri, jadi $3 + 4 = 7$ anak."
    },
    {
      tipe: "pg",
      teks: "Seorang penjahit memerlukan $1\\frac{3}{4}$ m kain untuk membuat satu seragam. Ia akan membuat 12 seragam. Kain dijual dalam gulungan berisi 10 m.<br><br>Banyak gulungan kain paling sedikit yang harus dibeli adalah ....",
      opsi: ["3 gulung", "2 gulung", "21 gulung", "4 gulung"],
      kunci: 0,
      bahas: "Kain yang diperlukan $12 \\times 1\\frac{3}{4} = 12 + 9 = 21$ m. Dua gulung hanya 20 m, belum cukup. Jadi perlu 3 gulung."
    },
    {
      tipe: "pg",
      teks: "Kakak membuat $\\frac{4}{5}$ liter jus jambu. Jus itu dituang sama banyak ke dalam 4 gelas.<br><br>Isi jus di setiap gelas adalah ....",
      opsi: ["200 mL", "320 mL", "250 mL", "160 mL"],
      kunci: 0,
      bahas: "$\\frac{4}{5} : 4 = \\frac{1}{5}$ liter. Karena 1 liter $= 1.000$ mL, maka $\\frac{1}{5} \\times 1.000 = 200$ mL."
    },
    {
      tipe: "pgk",
      teks: "Ibu membeli $2\\frac{1}{2}$ kg tepung terigu. Sebanyak $\\frac{3}{4}$ kg dipakai untuk membuat donat dan $1\\frac{1}{3}$ kg dipakai untuk membuat roti.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Tepung yang dipakai seluruhnya $2\\frac{1}{12}$ kg.", "Sisa tepung $\\frac{5}{12}$ kg.", "Tepung untuk donat lebih banyak daripada tepung untuk roti.", "Sisa tepung kurang dari $\\frac{1}{2}$ kg."],
      kunci: [0, 1, 3],
      bahas: "Samakan penyebut 12: $\\frac{3}{4} = \\frac{9}{12}$, $1\\frac{1}{3} = \\frac{16}{12}$, $2\\frac{1}{2} = \\frac{30}{12}$. Dipakai $\\frac{25}{12} = 2\\frac{1}{12}$ kg. Sisa $\\frac{30}{12} - \\frac{25}{12} = \\frac{5}{12}$ kg, kurang dari $\\frac{6}{12} = \\frac{1}{2}$ kg. Tepung roti ($\\frac{16}{12}$) lebih banyak daripada donat ($\\frac{9}{12}$)."
    },
    {
      tipe: "bs",
      teks: "Sebuah pabrik membuat 1.250 roti setiap hari. Roti dikemas dalam plastik yang masing-masing berisi 6 roti. Roti yang tidak cukup untuk satu kemasan dijual eceran.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Setiap hari pabrik menghasilkan 208 kemasan roti.", kunci: true },
        { teks: "Roti yang dijual eceran setiap hari ada 2 buah.", kunci: true },
        { teks: "Dalam 1 pekan, pabrik membuat 8.500 roti.", kunci: false }
      ],
      bahas: "$1.250 : 6 = 208$ sisa 2. Jadi ada 208 kemasan dan 2 roti eceran. Satu pekan $= 7$ hari, jadi $7 \\times 1.250 = 8.750$ roti."
    },

    /* ---------- Pengukuran dan geometri ---------- */
    {
      tipe: "pg",
      stimulus: mudik,
      teks: "Keluarga Pak Hadi tiba di rumah Nenek pukul ....",
      opsi: ["10.45", "10.00", "11.15", "09.45"],
      kunci: 0,
      bahas: "Waktu mengemudi $270 : 60 = 4{,}5$ jam $= 4$ jam 30 menit. Ditambah istirahat 45 menit, lama perjalanan 5 jam 15 menit. $05.30 + 5$ jam 15 menit $= 10.45$."
    },
    {
      tipe: "bs",
      stimulus: mudik,
      teks: "Berdasarkan cerita tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Jarak 270 km sama dengan 2.700 hm.", kunci: true },
        { teks: "Tanpa beristirahat, lama mobil melaju adalah 4 jam 30 menit.", kunci: true },
        { teks: "Jika kecepatan rata-rata 90 km/jam, lama mobil melaju adalah 2 jam 30 menit.", kunci: false }
      ],
      bahas: "1 km $= 10$ hm, jadi 270 km $= 2.700$ hm. $270 : 60 = 4{,}5$ jam $= 4$ jam 30 menit. Dengan 90 km/jam, $270 : 90 = 3$ jam, bukan 2 jam 30 menit."
    },
    {
      tipe: "pg",
      stimulus: mudik,
      teks: "Mobil Pak Hadi menghabiskan 1 liter bensin untuk menempuh 12 km. Harga bensin Rp10.000 per liter.<br><br>Biaya bensin untuk perjalanan mudik tersebut adalah ....",
      opsi: ["Rp225.000", "Rp270.000", "Rp200.000", "Rp120.000"],
      kunci: 0,
      bahas: "Bensin yang diperlukan $270 : 12 = 22{,}5$ liter. Biaya $22{,}5 \\times 10.000 =$ Rp225.000."
    },
    {
      tipe: "pg",
      stimulus: GB.kubus("60 cm", "Peti mainan berbentuk kubus"),
      teks: "Paman memiliki peti mainan berbentuk kubus seperti gambar. Peti itu akan diisi penuh dengan kotak-kotak kecil berbentuk kubus yang panjang rusuknya 20 cm.<br><br>Banyak kotak kecil yang dapat dimasukkan ke dalam peti adalah ....",
      opsi: ["27 kotak", "9 kotak", "3 kotak", "18 kotak"],
      kunci: 0,
      bahas: "Pada setiap rusuk peti muat $60 : 20 = 3$ kotak. Banyak kotak $3 \\times 3 \\times 3 = 27$ kotak. Cara lain: $\\frac{60 \\times 60 \\times 60}{20 \\times 20 \\times 20} = \\frac{216.000}{8.000} = 27$."
    },
    {
      tipe: "pg",
      stimulus: GB.jajargenjang("30 m", "18 m", "Lahan parkir berbentuk jajargenjang"),
      teks: "Sebuah lahan parkir berbentuk jajargenjang seperti gambar. Setiap mobil memerlukan tempat seluas 15 m².<br><br>Banyak mobil paling banyak yang dapat diparkir di lahan itu adalah ....",
      opsi: ["36 mobil", "32 mobil", "48 mobil", "18 mobil"],
      kunci: 0,
      bahas: "Luas jajargenjang $= \\text{alas} \\times \\text{tinggi} = 30 \\times 18 = 540$ m². Banyak mobil $540 : 15 = 36$ mobil."
    },
    {
      tipe: "pg",
      stimulus: GB.bebas([[40, 40], [120, 40], [120, 90], [190, 90], [190, 140], [260, 140], [260, 190], [40, 190]], [[80, 32, "4 m"], [48, 115, "7,5 m", "start"], [150, 212, "11 m"]], "Denah panggung bertingkat"),
      teks: "Denah panggung pentas seni berbentuk seperti gambar. Semua sudutnya siku-siku. Di sepanjang tepi panggung akan dipasang lampu tali.<br><br>Panjang lampu tali yang diperlukan adalah ....",
      opsi: ["37 m", "22,5 m", "30 m", "41 m"],
      kunci: 0,
      bahas: "Semua sisi mendatar di bagian atas jika digabung sama panjang dengan sisi bawah (11 m), dan semua sisi tegak di bagian kanan jika digabung sama panjang dengan sisi kiri (7,5 m). Keliling $= 2 \\times (11 + 7{,}5) = 37$ m."
    },
    {
      tipe: "pgk",
      stimulus: GB.segitigaSudut("50°", "80°", "Rangka segitiga buatan Pak Budi"),
      teks: "Pak Budi membuat rangka hiasan berbentuk segitiga. Dua sudutnya berukuran seperti gambar.<br><br>Pilihlah pernyataan yang benar tentang segitiga tersebut! Jawaban benar lebih dari satu.",
      opsi: ["Besar sudut ketiga adalah $50^\\circ$.", "Segitiga itu termasuk segitiga sama kaki.", "Segitiga itu termasuk segitiga siku-siku.", "Semua sudut segitiga itu lancip."],
      kunci: [0, 1, 3],
      bahas: "Sudut ketiga $180^\\circ - 50^\\circ - 80^\\circ = 50^\\circ$. Ada dua sudut sama besar, jadi segitiga sama kaki. Semua sudut kurang dari $90^\\circ$, jadi segitiga lancip, bukan siku-siku."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus(rak, "Susunan kotak sabun di etalase"),
      teks: "Penjaga toko menyusun kotak-kotak sabun berbentuk kubus yang sama besar di etalase seperti gambar. Seorang pembeli melihat susunan itu dari depan.<br><br>Gambar yang dilihat pembeli (tampak depan) adalah ....",
      opsi: [GB.tampak(rak, "depan"), GB.kolom([1, 3, 1]), GB.tampak(rak, "atas"), GB.tampak(rak, "samping")],
      kunci: 0,
      bahas: "Dari depan, yang terlihat adalah tumpukan tertinggi pada setiap kolom: kolom kiri 2, tengah 3, dan kanan 2."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus(rak, "Susunan kotak sabun (angka pada denah = banyak tumpukan)", true),
      teks: "Perhatikan kembali susunan kotak sabun dan denahnya! Berat setiap kotak sabun 50 g.<br><br>Berat seluruh kotak sabun pada susunan itu adalah ....",
      opsi: ["550 g", "450 g", "600 g", "300 g"],
      kunci: 0,
      bahas: "Banyak kotak $1 + 3 + 1 + 2 + 2 + 2 = 11$ kotak. Berat seluruhnya $11 \\times 50 = 550$ g."
    },
    {
      tipe: "pg",
      teks: "Saat bermain pramuka, Andi berdiri menghadap ke arah utara. Kemudian ia berputar searah jarum jam sampai menghadap ke arah tenggara.<br><br>Besar sudut putaran Andi adalah ....",
      opsi: ["$135^\\circ$", "$45^\\circ$", "$90^\\circ$", "$225^\\circ$"],
      kunci: 0,
      bahas: "Searah jarum jam dari utara: timur laut $45^\\circ$, timur $90^\\circ$, tenggara $135^\\circ$."
    },
    {
      tipe: "pg",
      teks: "Libur semester berlangsung selama 3 pekan 4 hari. Libur dimulai hari Sabtu, 20 Desember. Siswa masuk sekolah sehari setelah libur berakhir.<br><br>Siswa masuk sekolah pada hari ....",
      opsi: ["Rabu, 14 Januari", "Selasa, 13 Januari", "Kamis, 15 Januari", "Senin, 12 Januari"],
      kunci: 0,
      bahas: "Lama libur $3 \\times 7 + 4 = 25$ hari, yaitu 20 Desember sampai 13 Januari (12 hari di bulan Desember dan 13 hari di bulan Januari). Masuk sekolah 14 Januari, yaitu 25 hari setelah Sabtu, 20 Desember. Karena $25 = 3 \\times 7 + 4$, harinya Sabtu + 4 hari $=$ Rabu."
    },
    {
      tipe: "pgk",
      teks: "Satu tablet vitamin C beratnya 500 mg. Satu botol berisi 60 tablet.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Berat vitamin C dalam satu botol adalah 30 g.", "Jika diminum 2 tablet setiap hari, satu botol habis dalam 30 hari.", "Berat 4 tablet vitamin C adalah 20 g.", "Berat vitamin C dalam dua botol adalah 6 dag."],
      kunci: [0, 1, 3],
      bahas: "Satu botol $60 \\times 500 = 30.000$ mg $= 30$ g. $60 : 2 = 30$ hari. Empat tablet $= 2.000$ mg $= 2$ g, bukan 20 g. Dua botol $= 60$ g $= 6$ dag."
    },
    {
      tipe: "pg",
      teks: "Dimas mengisi ember yang dapat menampung 12 liter air. Ia menggunakan gayung yang berisi 750 mL setiap kali menuang.<br><br>Banyak tuangan gayung yang diperlukan agar ember penuh adalah ....",
      opsi: ["16 kali", "12 kali", "9 kali", "18 kali"],
      kunci: 0,
      bahas: "12 liter $= 12.000$ mL. Banyak tuangan $12.000 : 750 = 16$ kali."
    },
    {
      tipe: "pg",
      teks: "Sekolah menyewa 21 bus untuk karyawisata. Setiap bus dapat mengangkut 48 penumpang.<br><br>Dengan membulatkan setiap bilangan ke puluhan terdekat, taksiran banyak penumpang seluruhnya adalah ....",
      opsi: ["1.000 orang", "800 orang", "1.200 orang", "1.050 orang"],
      kunci: 0,
      bahas: "21 dibulatkan menjadi 20 dan 48 dibulatkan menjadi 50. Taksiran $20 \\times 50 = 1.000$ orang."
    },
    {
      tipe: "pg",
      teks: "Pada lomba lompat jauh, Doni melompat sejauh 3,25 m, Eko 315 cm, Fajar 32 dm, dan Gilang 3 m 5 cm.<br><br>Peserta yang meraih juara kedua adalah ....",
      opsi: ["Fajar", "Doni", "Eko", "Gilang"],
      kunci: 0,
      bahas: "Ubah ke cm: Doni 325 cm, Eko 315 cm, Fajar 320 cm, Gilang 305 cm. Urutan terjauh: Doni, Fajar, Eko, Gilang. Juara kedua adalah Fajar."
    },

    /* ---------- Data ---------- */
    {
      tipe: "pg",
      stimulus: roti,
      teks: "Selisih banyak roti yang terjual pada hari paling ramai dan hari paling sepi adalah ....",
      opsi: ["50 roti", "40 roti", "60 roti", "30 roti"],
      kunci: 0,
      bahas: "Hari paling ramai Kamis $5 \\times 20 = 100$ roti. Hari paling sepi Rabu $2 \\times 20 + 10 = 50$ roti. Selisihnya $100 - 50 = 50$ roti."
    },
    {
      tipe: "bs",
      stimulus: roti,
      teks: "Berdasarkan piktogram tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Jumlah roti yang terjual selama lima hari adalah 380 roti.", kunci: true },
        { teks: "Roti yang terjual pada hari Selasa 1,5 kali roti yang terjual pada hari Senin.", kunci: true },
        { teks: "Jika harga satu roti Rp3.000, pendapatan hari Rabu adalah Rp180.000.", kunci: false }
      ],
      bahas: "Senin 60, Selasa 90, Rabu 50, Kamis 100, Jumat 80. Jumlah 380 roti. $1{,}5 \\times 60 = 90$. Pendapatan Rabu $50 \\times 3.000 =$ Rp150.000."
    },
    {
      tipe: "pg",
      stimulus: ekskul,
      teks: "Persentase siswa yang memilih futsal dari seluruh siswa adalah ....",
      opsi: ["24%", "20%", "28%", "12%"],
      kunci: 0,
      bahas: "Jumlah siswa $28 + 16 + 24 + 12 + 20 = 100$. Siswa yang memilih futsal 24 dari 100, yaitu 24%."
    },
    {
      tipe: "pgk",
      stimulus: ekskul,
      teks: "Berdasarkan diagram tersebut, pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Pramuka adalah kegiatan yang paling banyak dipilih.", "Jumlah pemilih tari dan melukis sama dengan pemilih futsal.", "Pemilih musik adalah $\\frac{1}{5}$ dari seluruh siswa.", "Pemilih pramuka dua kali pemilih melukis."],
      kunci: [0, 2],
      bahas: "Pramuka 28 siswa, paling banyak. Tari + melukis $= 28$, tidak sama dengan futsal (24). Musik $\\frac{20}{100} = \\frac{1}{5}$. Dua kali melukis $= 24$, bukan 28."
    },
    {
      tipe: "bs",
      stimulus: ekskul,
      teks: "Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut berdasarkan diagram tersebut!",
      pernyataan: [
        { teks: "Banyak siswa kelas 4–6 SD Cendekia adalah 100 orang.", kunci: true },
        { teks: "Modus data pilihan ekstrakurikuler adalah pramuka.", kunci: true },
        { teks: "Jika pemilih tari dibagi menjadi kelompok yang masing-masing 6 anak, semua anak mendapat kelompok tanpa sisa.", kunci: false }
      ],
      bahas: "Jumlah siswa 100. Modus adalah data yang paling sering muncul, yaitu pramuka (28). Tari 16 anak, $16 : 6 = 2$ sisa 4, jadi masih ada sisa."
    }
  ]
});
}
