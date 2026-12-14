/* Matematika - SD Sederajat (Paket 3) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah
   Gaya soal cerita kontekstual (beberapa langkah), stimulus bersama untuk beberapa soal. */
{
const studytour = `<h4>Study Tour ke Museum</h4>
<p>Kelas 6 SD Pelita akan mengadakan study tour ke museum. Peserta terdiri atas 78 siswa dan 8 guru. Panitia menyewa 2 bus yang masing-masing memiliki 45 kursi.</p>
<p>Biaya study tour Rp125.000 per siswa. Siswa yang membayar lunas sebelum tanggal 10 mendapat diskon 10%.</p>`;

const resep = `<h4>Toko Kue Bu Ani</h4>
<p>Untuk membuat 1 loyang bolu, Bu Ani menggunakan bahan-bahan berikut.</p>
<table><tr><th>Bahan</th><th>Banyaknya</th></tr>
<tr><td>Tepung terigu</td><td>250 g</td></tr>
<tr><td>Telur</td><td>4 butir</td></tr>
<tr><td>Gula pasir</td><td>$\\frac{3}{4}$ gelas</td></tr>
<tr><td>Mentega</td><td>125 g</td></tr></table>
<p>Hari ini Bu Ani menerima pesanan 6 loyang bolu.</p>`;

const renang = `<h4>Pengunjung Kolam Renang</h4>
<p>Petugas kolam renang Tirta Segar mencatat banyak pengunjung selama empat hari. Datanya disajikan dalam piktogram berikut.</p>
${piktogram("Pengunjung Kolam Renang Tirta Segar", [["Sabtu", 6.5], ["Minggu", 8], ["Senin", 2.5], ["Selasa", 3]], "Keterangan: ● = 10 orang, ◐ = 5 orang")}`;

const panen = `<h4>Panen Kelompok Tani</h4>
<p>Kelompok Tani Subur mencatat hasil panen sayur pada bulan Mei. Hasilnya disajikan dalam diagram batang berikut.</p>
${grafikBatang("Hasil Panen Sayur Bulan Mei", [["Tomat", 120], ["Cabai", 80], ["Kol", 150], ["Wortel", 90], ["Sawi", 60]], "Berat (kg)")}`;

const menara = [[1, 2, 0], [1, 3, 2]];

tambahPaket({
  id: "mtk-sd-3",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 3,
  durasi: 75,
  soal: [
    /* ---------- Bilangan ---------- */
    {
      tipe: "pg",
      teks: "$\\frac{3}{5} + 0{,}6 \\times 3 - 25\\% = \\dots$",
      opsi: ["$2\\frac{3}{20}$", "$3\\frac{7}{20}$", "$2\\frac{1}{4}$", "$1\\frac{9}{20}$"],
      kunci: 0,
      bahas: "Ubah ke desimal: $\\frac{3}{5} = 0{,}6$ dan $25\\% = 0{,}25$. Perkalian dulu: $0{,}6 \\times 3 = 1{,}8$. Jadi $0{,}6 + 1{,}8 - 0{,}25 = 2{,}15 = 2\\frac{15}{100} = 2\\frac{3}{20}$."
    },
    {
      tipe: "pg",
      stimulus: studytour,
      teks: "Menjelang hari keberangkatan, 6 siswa batal ikut karena sakit.<br><br>Banyak kursi bus yang kosong pada hari keberangkatan adalah ....",
      opsi: ["10 kursi", "4 kursi", "16 kursi", "6 kursi"],
      kunci: 0,
      bahas: "Jumlah kursi $2 \\times 45 = 90$. Peserta yang berangkat $78 - 6 + 8 = 80$ orang. Kursi kosong $90 - 80 = 10$."
    },
    {
      tipe: "bs",
      stimulus: studytour,
      teks: "Sebanyak 48 siswa membayar lunas sebelum tanggal 10, sedangkan siswa lainnya membayar dengan harga normal.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Siswa yang mendapat diskon membayar Rp112.500.", kunci: true },
        { teks: "Siswa yang membayar dengan harga normal ada 30 orang.", kunci: true },
        { teks: "Uang yang terkumpul dari seluruh siswa adalah Rp9.750.000.", kunci: false }
      ],
      bahas: "Diskon $10\\% \\times 125.000 = 12.500$, jadi membayar Rp112.500. Harga normal $78 - 48 = 30$ siswa. Uang terkumpul $48 \\times 112.500 + 30 \\times 125.000 = 5.400.000 + 3.750.000 =$ Rp9.150.000, bukan Rp9.750.000."
    },
    {
      tipe: "pg",
      stimulus: GB.pecahanKotak(4, 4, 12, "Ubin yang sudah dipasang (diarsir)"),
      teks: "Lantai teras rumah Pak Hasan akan dipasangi 16 ubin persegi yang sama besar. Ubin yang sudah terpasang ditunjukkan oleh bagian yang diarsir pada gambar.<br><br>Bagian lantai yang sudah terpasang ubin senilai dengan ....",
      opsi: ["$\\frac{3}{4}$", "$\\frac{2}{3}$", "$\\frac{4}{5}$", "$\\frac{3}{5}$"],
      kunci: 0,
      bahas: "Ada 12 dari 16 ubin terpasang: $\\frac{12}{16}$. Pembilang dan penyebut dibagi 4: $\\frac{12}{16} = \\frac{3}{4}$."
    },
    {
      tipe: "pg",
      stimulus: resep,
      teks: "Tepung terigu dijual dalam kantong berisi 1 kg.<br><br>Banyak kantong tepung terigu paling sedikit yang harus dibeli Bu Ani untuk pesanan tersebut adalah ....",
      opsi: ["2 kantong", "1 kantong", "3 kantong", "6 kantong"],
      kunci: 0,
      bahas: "Tepung untuk 6 loyang $6 \\times 250 = 1.500$ g $= 1{,}5$ kg. Satu kantong tidak cukup, jadi perlu 2 kantong."
    },
    {
      tipe: "pgk",
      stimulus: resep,
      teks: "Berdasarkan resep tersebut, pilihlah jawaban yang benar untuk pesanan 6 loyang bolu! Jawaban benar lebih dari satu.",
      opsi: ["Gula pasir yang diperlukan $4\\frac{1}{2}$ gelas.", "Telur yang diperlukan 24 butir.", "Mentega yang diperlukan 750 g.", "Jika telur dijual dalam kemasan isi 10 butir, cukup membeli 2 kemasan."],
      kunci: [0, 1, 2],
      bahas: "Gula $6 \\times \\frac{3}{4} = \\frac{18}{4} = 4\\frac{1}{2}$ gelas. Telur $6 \\times 4 = 24$ butir, sehingga perlu 3 kemasan isi 10 (2 kemasan hanya 20 butir). Mentega $6 \\times 125 = 750$ g."
    },
    {
      tipe: "pg",
      teks: "Dalam lomba makan kerupuk, setiap peserta mendapat kerupuk yang sama besar. Ketika waktu habis, Ali sudah menghabiskan $\\frac{5}{6}$ bagian kerupuk, Budi 0,8 bagian, Coki $\\frac{7}{9}$ bagian, dan Deni 75%.<br><br>Peserta yang menjadi juara kedua adalah ....",
      opsi: ["Budi", "Ali", "Coki", "Deni"],
      kunci: 0,
      bahas: "Ubah ke desimal: Ali $\\approx 0{,}83$, Budi $= 0{,}8$, Coki $\\approx 0{,}78$, Deni $= 0{,}75$. Urutan terbesar: Ali, Budi, Coki, Deni. Juara kedua adalah Budi."
    },
    {
      tipe: "pg",
      teks: "Lampu A pada sebuah menara berkedip setiap 12 detik, sedangkan lampu B berkedip setiap 16 detik. Kedua lampu berkedip bersamaan tepat pukul 19.00.<br><br>Dalam 5 menit setelah pukul 19.00, kedua lampu berkedip bersamaan lagi sebanyak ....",
      opsi: ["6 kali", "5 kali", "7 kali", "4 kali"],
      kunci: 0,
      bahas: "KPK dari 12 dan 16 adalah 48 detik. 5 menit $= 300$ detik. Kelipatan 48 sampai 300: 48, 96, 144, 192, 240, 288, yaitu 6 kali."
    },
    {
      tipe: "pg",
      teks: "Bu RT memiliki 36 kue lapis, 54 kue lumpur, dan 90 kue sus. Semua kue akan disajikan di piring-piring sebanyak mungkin dengan isi setiap piring sama.<br><br>Banyak kue dalam setiap piring adalah ....",
      opsi: ["10 kue", "18 kue", "9 kue", "15 kue"],
      kunci: 0,
      bahas: "Banyak piring = FPB dari 36, 54, dan 90, yaitu 18 piring. Isi setiap piring: $36 : 18 = 2$ kue lapis, $54 : 18 = 3$ kue lumpur, $90 : 18 = 5$ kue sus, jumlah 10 kue."
    },
    {
      tipe: "pg",
      teks: "Perpustakaan desa memiliki 1.250 buku. Perpustakaan itu mendapat sumbangan 15 kardus buku, setiap kardus berisi 36 buku. Semua buku akan disusun di rak, setiap rak dapat memuat 85 buku.<br><br>Banyak rak paling sedikit yang diperlukan adalah ....",
      opsi: ["22 rak", "21 rak", "20 rak", "15 rak"],
      kunci: 0,
      bahas: "Sumbangan $15 \\times 36 = 540$ buku. Jumlah buku $1.250 + 540 = 1.790$. $1.790 : 85 = 21$ sisa 5, sehingga 5 buku sisanya perlu 1 rak lagi. Jadi 22 rak."
    },

    /* ---------- Pengukuran dan geometri ---------- */
    {
      tipe: "bs",
      teks: "Pertandingan sepak bola antarkelas terdiri atas 2 babak. Setiap babak berlangsung 45 menit, dengan waktu istirahat 15 menit di antara kedua babak. Pertandingan dimulai pukul 15.30.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Jika tanpa tambahan waktu, pertandingan selesai pukul 17.15.", kunci: true },
        { teks: "Lama pertandingan termasuk istirahat adalah 1 jam 45 menit.", kunci: true },
        { teks: "Jika ada tambahan waktu 4 menit di setiap babak, pertandingan selesai pukul 17.19.", kunci: false }
      ],
      bahas: "Lama pertandingan $45 + 15 + 45 = 105$ menit $= 1$ jam 45 menit, selesai pukul 17.15. Tambahan waktu $2 \\times 4 = 8$ menit, sehingga selesai pukul 17.23, bukan 17.19."
    },
    {
      tipe: "pg",
      teks: "Jarak rumah ke kantor Ayah 24 km. Ayah berangkat dengan sepeda motor pukul 06.45 dan tiba di kantor pukul 07.21.<br><br>Kecepatan rata-rata sepeda motor Ayah adalah ....",
      opsi: ["40 km/jam", "36 km/jam", "24 km/jam", "48 km/jam"],
      kunci: 0,
      bahas: "Waktu tempuh $07.21 - 06.45 = 36$ menit $= \\frac{36}{60} = 0{,}6$ jam. Kecepatan $24 : 0{,}6 = 40$ km/jam."
    },
    {
      tipe: "pgk",
      teks: "Untuk kegiatan pramuka, Rani membawa tali sepanjang 2,5 m, Sinta 180 cm, dan Tia 15 dm.<br><br>Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Tali Rani adalah tali yang paling panjang.", "Panjang tali ketiganya jika disambung adalah 5,8 m.", "Tali Sinta lebih pendek daripada tali Tia.", "Selisih panjang tali Rani dan tali Tia adalah 1 m."],
      kunci: [0, 1, 3],
      bahas: "Ubah ke cm: Rani 250 cm, Sinta 180 cm, Tia 150 cm. Jumlah 580 cm $= 5{,}8$ m. Tali Sinta lebih panjang daripada tali Tia. Selisih Rani dan Tia $250 - 150 = 100$ cm $= 1$ m."
    },
    {
      tipe: "pg",
      stimulus: GB.balok(30, 10, 20, "30 cm", "20 cm", "10 cm", "Kotak kue berbentuk balok"),
      teks: "Sebuah kotak kue berbentuk balok seperti gambar akan diisi kue-kue kecil berbentuk kubus dengan panjang rusuk 5 cm. Kue disusun rapi tanpa celah.<br><br>Banyak kue paling banyak yang dapat dimasukkan ke dalam kotak adalah ....",
      opsi: ["48 kue", "24 kue", "60 kue", "120 kue"],
      kunci: 0,
      bahas: "Sepanjang 30 cm muat 6 kue, sepanjang 20 cm muat 4 kue, dan setinggi 10 cm muat 2 kue. Banyak kue $6 \\times 4 \\times 2 = 48$."
    },
    {
      tipe: "bs",
      teks: "Ibu membuat 3 liter sirup jeruk. Sirup itu dituang ke dalam botol-botol kecil yang masing-masing berisi 250 mL.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Ibu dapat mengisi 12 botol sampai penuh.", kunci: true },
        { teks: "3 liter sirup sama dengan 30 dL sirup.", kunci: true },
        { teks: "Jika 2 botol sirup diminum, sisa sirup 2,25 liter.", kunci: false }
      ],
      bahas: "3 liter $= 3.000$ mL, $3.000 : 250 = 12$ botol. 1 liter $= 10$ dL, jadi 3 liter $= 30$ dL. Dua botol $= 500$ mL, sisa $3.000 - 500 = 2.500$ mL $= 2{,}5$ liter."
    },
    {
      tipe: "pg",
      stimulus: GB.trapesium("12 m", "20 m", "10 m", "Taman berbentuk trapesium"),
      teks: "Taman desa berbentuk trapesium seperti gambar. Seluruh taman akan ditanami rumput dengan biaya Rp15.000 per m².<br><br>Biaya yang diperlukan untuk menanam rumput adalah ....",
      opsi: ["Rp2.400.000", "Rp4.800.000", "Rp3.600.000", "Rp1.800.000"],
      kunci: 0,
      bahas: "Luas trapesium $\\frac{(12 + 20)}{2} \\times 10 = 16 \\times 10 = 160$ m². Biaya $160 \\times 15.000 =$ Rp2.400.000."
    },
    {
      tipe: "pg",
      stimulus: GB.bebas([[40, 30], [260, 30], [260, 190], [190, 190], [190, 120], [110, 120], [110, 190], [40, 190]], [[150, 22, "11 m"], [48, 115, "8 m", "start"], [150, 178, "4 m"], [198, 160, "3,5 m", "start"]], "Denah kandang ayam"),
      teks: "Pak Rudi akan memasang pagar di sepanjang tepi kandang ayam yang denahnya seperti gambar. Harga pagar Rp25.000 per meter.<br><br>Biaya untuk memasang pagar adalah ....",
      opsi: ["Rp1.125.000", "Rp950.000", "Rp1.025.000", "Rp2.200.000"],
      kunci: 0,
      bahas: "Keliling = jumlah semua sisi luar. Sisi kiri dan kanan masing-masing 8 m, sisi atas 11 m, sisi bawah $11 - 4 = 7$ m, ditambah dua sisi lekukan $2 \\times 3{,}5 = 7$ m dan sisi atas lekukan 4 m. Keliling $8 + 8 + 11 + 7 + 7 + 4 = 45$ m. Biaya $45 \\times 25.000 =$ Rp1.125.000."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus(menara, "Menara balok mainan Raka"),
      teks: "Raka menyusun balok-balok mainan berbentuk kubus yang sama besar seperti gambar. Ibu melihat susunan itu dari depan.<br><br>Gambar yang dilihat Ibu (tampak depan) adalah ....",
      opsi: [GB.tampak(menara, "depan"), GB.kolom([1, 2, 2]), GB.tampak(menara, "atas"), GB.kolom([2, 3, 1])],
      kunci: 0,
      bahas: "Dari depan, yang terlihat adalah tumpukan tertinggi pada setiap kolom: kolom kiri 1, tengah 3 (baris belakang), dan kanan 2 (baris belakang)."
    },
    {
      tipe: "pgk",
      teks: "Jarum jam membentuk sudut tumpul jika besar sudutnya lebih dari $90^\\circ$ dan kurang dari $180^\\circ$.<br><br>Pilihlah waktu ketika jarum panjang dan jarum pendek jam membentuk sudut tumpul! Jawaban benar lebih dari satu.",
      opsi: ["Pukul 04.00", "Pukul 02.00", "Pukul 05.00", "Pukul 09.00"],
      kunci: [0, 2],
      bahas: "Jarak antarangka jam $30^\\circ$. Pukul 04.00 $= 120^\\circ$ (tumpul), 02.00 $= 60^\\circ$ (lancip), 05.00 $= 150^\\circ$ (tumpul), 09.00 $= 90^\\circ$ (siku-siku)."
    },
    {
      tipe: "pg",
      stimulus: GB.jaringKubus(["1", "2", "6", "5", "3", "4"], "Jaring-jaring dadu buatan Tono"),
      teks: "Tono membuat dadu dari kertas karton. Ia menggambar jaring-jaring dadu seperti gambar, lalu melipatnya menjadi sebuah kubus.<br><br>Angka yang berhadapan dengan angka 2 adalah ....",
      opsi: ["5", "1", "6", "4"],
      kunci: 0,
      bahas: "Pada baris empat kotak, kotak yang berselang satu saling berhadapan: 1 dengan 6, dan 2 dengan 5. Kotak atas (3) berhadapan dengan kotak bawah (4)."
    },
    {
      tipe: "pg",
      teks: "Bu Lina membeli 6 kaos seharga Rp39.500 per buah dan 4 celana seharga Rp61.000 per buah.<br><br>Dengan membulatkan setiap harga ke puluh ribuan terdekat, taksiran jumlah uang yang dibayar Bu Lina adalah ....",
      opsi: ["Rp480.000", "Rp500.000", "Rp450.000", "Rp400.000"],
      kunci: 0,
      bahas: "Rp39.500 ≈ Rp40.000 dan Rp61.000 ≈ Rp60.000. Taksiran $6 \\times 40.000 + 4 \\times 60.000 = 240.000 + 240.000 =$ Rp480.000."
    },
    {
      tipe: "pg",
      stimulus: GB.penggaris(4, 6.5, "penghapus", "Penghapus di atas penggaris (cm)"),
      teks: "Dina mengukur sebuah penghapus dengan penggaris seperti gambar. Dina memiliki 3 penghapus yang sama, lalu menjajarkan ketiganya memanjang tanpa celah.<br><br>Panjang ketiga penghapus yang dijajarkan adalah ....",
      opsi: ["19,5 cm", "6,5 cm", "31,5 cm", "18 cm"],
      kunci: 0,
      bahas: "Ujung kiri penghapus di angka 4 dan ujung kanan di angka 10,5. Panjang satu penghapus $10{,}5 - 4 = 6{,}5$ cm. Tiga penghapus $3 \\times 6{,}5 = 19{,}5$ cm."
    },
    {
      tipe: "pg",
      teks: "Setiap hari Rafi berlatih piano selama $\\frac{3}{4}$ jam. Rafi berlatih setiap hari selama 2 pekan.<br><br>Lama Rafi berlatih piano seluruhnya adalah ....",
      opsi: ["$10\\frac{1}{2}$ jam", "$7$ jam", "$14$ jam", "$1\\frac{1}{2}$ jam"],
      kunci: 0,
      bahas: "2 pekan $= 14$ hari. Lama berlatih $14 \\times \\frac{3}{4} = \\frac{42}{4} = 10\\frac{1}{2}$ jam."
    },
    {
      tipe: "bs",
      teks: "Pak Ujang memanen 60 kg jeruk. Sebanyak $\\frac{2}{5}$ bagian dijual ke pasar, $\\frac{1}{4}$ bagian dijual kepada tetangga, dan sisanya dibuat jus.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Jeruk yang dijual ke pasar adalah 24 kg.", kunci: true },
        { teks: "Jeruk yang dibuat jus lebih banyak daripada jeruk yang dijual kepada tetangga.", kunci: true },
        { teks: "Jeruk yang dijual seluruhnya adalah 45 kg.", kunci: false }
      ],
      bahas: "Pasar $\\frac{2}{5} \\times 60 = 24$ kg, tetangga $\\frac{1}{4} \\times 60 = 15$ kg. Jus $60 - 24 - 15 = 21$ kg, lebih banyak daripada 15 kg. Jeruk yang dijual $24 + 15 = 39$ kg, bukan 45 kg."
    },
    {
      tipe: "pgk",
      teks: "Harga sebuah kamus Rp40.000 di tiga toko. Toko A memberi diskon 25%, Toko B memberi potongan $\\frac{1}{5}$ dari harga, dan Toko C memberi potongan 0,3 bagian dari harga.<br><br>Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Harga kamus di Toko A setelah diskon Rp30.000.", "Harga kamus di Toko B setelah potongan Rp32.000.", "Toko C memberi harga paling murah.", "Potongan di Toko B lebih besar daripada di Toko A."],
      kunci: [0, 1, 2],
      bahas: "Toko A potongan $25\\% \\times 40.000 = 10.000$, harga Rp30.000. Toko B potongan $\\frac{1}{5} \\times 40.000 = 8.000$, harga Rp32.000. Toko C potongan $0{,}3 \\times 40.000 = 12.000$, harga Rp28.000 (paling murah). Potongan B (8.000) lebih kecil daripada A (10.000)."
    },

    /* ---------- Data ---------- */
    {
      tipe: "pg",
      stimulus: renang,
      teks: "Harga tiket masuk kolam renang Rp15.000 per orang.<br><br>Pendapatan kolam renang dari penjualan tiket pada hari Sabtu dan Minggu adalah ....",
      opsi: ["Rp2.175.000", "Rp2.025.000", "Rp1.450.000", "Rp1.200.000"],
      kunci: 0,
      bahas: "Sabtu $6 \\times 10 + 5 = 65$ orang, Minggu $8 \\times 10 = 80$ orang. Jumlah 145 orang. Pendapatan $145 \\times 15.000 =$ Rp2.175.000."
    },
    {
      tipe: "bs",
      stimulus: renang,
      teks: "Berdasarkan piktogram tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Pengunjung hari Minggu lebih dari dua kali pengunjung hari Selasa.", kunci: true },
        { teks: "Jumlah pengunjung selama empat hari adalah 200 orang.", kunci: true },
        { teks: "Pengunjung hari Senin setengah dari pengunjung hari Sabtu.", kunci: false }
      ],
      bahas: "Sabtu 65, Minggu 80, Senin 25, Selasa 30. Dua kali Selasa = 60, Minggu 80 lebih dari itu. Jumlah $65 + 80 + 25 + 30 = 200$. Setengah dari Sabtu $= 32{,}5$, bukan 25."
    },
    {
      tipe: "pg",
      stimulus: panen,
      teks: "Jenis sayur yang hasil panennya 30% dari seluruh hasil panen adalah ....",
      opsi: ["Kol", "Tomat", "Wortel", "Cabai"],
      kunci: 0,
      bahas: "Jumlah panen $120 + 80 + 150 + 90 + 60 = 500$ kg. $30\\% \\times 500 = 150$ kg, yaitu kol."
    },
    {
      tipe: "pgk",
      stimulus: panen,
      teks: "Berdasarkan diagram tersebut, pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Hasil panen tomat dua kali hasil panen sawi.", "Jumlah panen kol dan sawi sama dengan jumlah panen tomat dan wortel.", "Hasil panen cabai lebih banyak daripada hasil panen wortel.", "Jumlah seluruh hasil panen adalah 500 kg."],
      kunci: [0, 1, 3],
      bahas: "Tomat $120 = 2 \\times 60$ (sawi). Kol + sawi $= 210$ dan tomat + wortel $= 210$. Cabai (80) lebih sedikit daripada wortel (90). Jumlah seluruhnya 500 kg."
    },
    {
      tipe: "pg",
      stimulus: panen,
      teks: "Seluruh hasil panen tomat dikemas ke dalam peti. Setiap peti berisi 15 kg tomat.<br><br>Banyak peti yang diperlukan adalah ....",
      opsi: ["8 peti", "12 peti", "10 peti", "6 peti"],
      kunci: 0,
      bahas: "Hasil panen tomat 120 kg. Banyak peti $120 : 15 = 8$ peti."
    }
  ]
});
}
