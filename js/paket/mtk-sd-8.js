/* Matematika - SD Sederajat (Paket 8) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah
   Gaya soal cerita kontekstual (beberapa langkah), stimulus bersama untuk beberapa soal. */
{
const pentas = `<h4>Pentas Seni Sekolah</h4>
<p>OSIS SD Nusantara menjual tiket pentas seni untuk mengumpulkan dana kegiatan.</p>
<table><tr><th>Jenis tiket</th><th>Harga</th><th>Terjual</th></tr>
<tr><td>Reguler</td><td>Rp30.000</td><td>120 lembar</td></tr>
<tr><td>VIP</td><td>Rp50.000</td><td>40 lembar</td></tr></table>
<p>Sebanyak 15% dari seluruh uang penjualan tiket digunakan untuk menyewa pengeras suara.</p>`;

const feri = `<h4>Menyeberang dengan Kapal Feri</h4>
<p>Keluarga Bu Ratna menyeberang dengan kapal feri dari Pelabuhan Timur ke Pelabuhan Barat yang berjarak 135 km.</p>
<p>Kapal berangkat pukul 22.30 dan tiba di Pelabuhan Barat pukul 05.15 keesokan harinya. Kapal berlayar dengan kecepatan tetap tanpa berhenti.</p>`;

const sepatu = `<h4>Ukuran Sepatu Siswa</h4>
<p>Koperasi sekolah akan memesan sepatu olahraga untuk siswa kelas 6. Ukuran sepatu siswa dicatat dalam tabel berikut.</p>
<table><tr><th>Ukuran sepatu</th><th>Banyak siswa</th></tr>
<tr><td>33</td><td>4</td></tr>
<tr><td>34</td><td>7</td></tr>
<tr><td>35</td><td>11</td></tr>
<tr><td>36</td><td>5</td></tr>
<tr><td>37</td><td>3</td></tr></table>`;

const pohon = `<h4>Gerakan Menanam Pohon</h4>
<p>Dalam rangka Hari Bumi, setiap kelas di SD Hijau Lestari menanam pohon di sekitar sekolah. Banyak pohon yang ditanam setiap kelas disajikan dalam diagram batang berikut.</p>
${grafikBatang("Pohon yang Ditanam Setiap Kelas", [["Kelas 1", 15], ["Kelas 2", 20], ["Kelas 3", 25], ["Kelas 4", 35], ["Kelas 5", 40], ["Kelas 6", 45]], "Banyak pohon")}`;

const pot = [[2, 2, 1], [1, 0, 1]];

tambahPaket({
  id: "mtk-sd-8",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 8,
  durasi: 75,
  soal: [
    /* ---------- Bilangan ---------- */
    {
      tipe: "pg",
      teks: "$0{,}25 + 2\\frac{2}{5} : 3 - 10\\% = \\dots$",
      opsi: ["$\\frac{19}{20}$", "$\\frac{3}{4}$", "$1\\frac{1}{20}$", "$\\frac{17}{20}$"],
      kunci: 0,
      bahas: "Pembagian dulu: $2\\frac{2}{5} : 3 = \\frac{12}{5} : 3 = \\frac{4}{5} = 0{,}8$. Lalu $0{,}25 + 0{,}8 - 0{,}1 = 0{,}95 = \\frac{95}{100} = \\frac{19}{20}$."
    },
    {
      tipe: "pg",
      stimulus: pentas,
      teks: "Sisa uang penjualan tiket setelah dikurangi biaya sewa pengeras suara adalah ....",
      opsi: ["Rp4.760.000", "Rp5.600.000", "Rp840.000", "Rp4.860.000"],
      kunci: 0,
      bahas: "Penjualan reguler $120 \\times 30.000 = 3.600.000$, VIP $40 \\times 50.000 = 2.000.000$, jumlah $5.600.000$. Sewa $15\\% \\times 5.600.000 = 840.000$. Sisa $5.600.000 - 840.000 =$ Rp4.760.000."
    },
    {
      tipe: "pgk",
      stimulus: pentas,
      teks: "Berdasarkan data penjualan tiket tersebut, pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Banyak tiket yang terjual seluruhnya adalah 150 lembar.", "Uang dari tiket reguler lebih banyak daripada uang dari tiket VIP.", "Selisih uang dari tiket reguler dan tiket VIP adalah Rp1.600.000.", "Jika terjual 10 tiket VIP lagi, uang dari tiket VIP bertambah 25%."],
      kunci: [1, 2, 3],
      bahas: "Tiket terjual $120 + 40 = 160$ lembar. Reguler Rp3.600.000 lebih banyak daripada VIP Rp2.000.000, selisihnya Rp1.600.000. Tambahan 10 tiket VIP $= 500.000$, dan $\\frac{500.000}{2.000.000} = 25\\%$."
    },
    {
      tipe: "pg",
      stimulus: GB.pecahanKotak(2, 4, 3, "Petak sawah (diarsir = sudah ditanami padi)"),
      teks: "Sawah Pak Hasan seluas 1.600 m² dibagi menjadi 8 petak yang sama luas. Petak yang sudah ditanami padi ditunjukkan oleh bagian yang diarsir.<br><br>Luas sawah yang <b>belum</b> ditanami padi adalah ....",
      opsi: ["1.000 m²", "600 m²", "800 m²", "1.200 m²"],
      kunci: 0,
      bahas: "Petak yang belum ditanami $8 - 3 = 5$ petak, yaitu $\\frac{5}{8}$ bagian. Luasnya $\\frac{5}{8} \\times 1.600 = 1.000$ m²."
    },
    {
      tipe: "pg",
      teks: "Rina les piano setiap 4 hari sekali dan les renang setiap 6 hari sekali. Pada tanggal 1 Maret, Rina les piano dan les renang pada hari yang sama.<br><br>Selama bulan Maret (31 hari), banyak hari Rina les piano dan les renang pada hari yang sama adalah ....",
      opsi: ["3 kali", "2 kali", "4 kali", "5 kali"],
      kunci: 0,
      bahas: "KPK dari 4 dan 6 adalah 12. Les bersamaan pada tanggal 1, 13, dan 25 Maret (tanggal 37 sudah lewat bulan Maret). Jadi 3 kali."
    },
    {
      tipe: "pg",
      teks: "Lantai ruang musik berbentuk persegi panjang dengan ukuran 6 m × 8,4 m. Lantai itu akan ditutup panel kayu berbentuk persegi yang sama besar, seluas mungkin, tanpa dipotong.<br><br>Banyak panel kayu yang diperlukan adalah ....",
      opsi: ["35 panel", "48 panel", "120 panel", "24 panel"],
      kunci: 0,
      bahas: "Ubah ke cm: 600 cm dan 840 cm. Sisi panel terbesar adalah FPB dari 600 dan 840, yaitu 120 cm. Banyak panel $(600 : 120) \\times (840 : 120) = 5 \\times 7 = 35$ panel."
    },
    {
      tipe: "bs",
      teks: "Dalam survei makanan sehat, $\\frac{7}{10}$ siswa kelas A, 0,68 siswa kelas B, dan 72% siswa kelas C menyukai sayur.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Bagian siswa yang menyukai sayur paling besar ada di kelas C.", kunci: true },
        { teks: "Urutan bagian siswa yang menyukai sayur dari yang terkecil adalah kelas B, kelas A, kelas C.", kunci: true },
        { teks: "Jika kelas A terdiri atas 30 siswa, siswa kelas A yang menyukai sayur ada 20 orang.", kunci: false }
      ],
      bahas: "Ubah ke desimal: kelas A $0{,}7$, kelas B $0{,}68$, kelas C $0{,}72$. Terbesar kelas C, urutan terkecil B, A, C. Kelas A: $\\frac{7}{10} \\times 30 = 21$ siswa, bukan 20."
    },
    {
      tipe: "pg",
      teks: "Pak Kepala Desa membagikan minyak goreng kepada 45 warga. Setiap warga mendapat $\\frac{2}{5}$ liter. Minyak goreng dibeli dalam jeriken berisi 5 liter.<br><br>Banyak jeriken minyak goreng paling sedikit yang harus dibeli adalah ....",
      opsi: ["4 jeriken", "3 jeriken", "18 jeriken", "9 jeriken"],
      kunci: 0,
      bahas: "Minyak yang diperlukan $45 \\times \\frac{2}{5} = 18$ liter. Tiga jeriken hanya 15 liter, jadi perlu 4 jeriken."
    },
    {
      tipe: "pg",
      teks: "Guru memberikan waktu $\\frac{3}{4}$ jam untuk presentasi 5 kelompok. Setiap kelompok mendapat waktu yang sama dan presentasi dilakukan bergiliran.<br><br>Lama waktu presentasi setiap kelompok adalah ....",
      opsi: ["9 menit", "15 menit", "12 menit", "20 menit"],
      kunci: 0,
      bahas: "$\\frac{3}{4}$ jam $= 45$ menit. Waktu setiap kelompok $45 : 5 = 9$ menit. Cara lain: $\\frac{3}{4} : 5 = \\frac{3}{20}$ jam $= \\frac{3}{20} \\times 60 = 9$ menit."
    },
    {
      tipe: "pg",
      teks: "Pak Haji memiliki 2.400 bibit cabai. Bibit itu ditanam sama banyak di 16 petak kebun. Ternyata bibit di 3 petak gagal tumbuh karena banjir.<br><br>Banyak bibit cabai yang tumbuh adalah ....",
      opsi: ["1.950 bibit", "2.250 bibit", "2.100 bibit", "450 bibit"],
      kunci: 0,
      bahas: "Setiap petak berisi $2.400 : 16 = 150$ bibit. Petak yang tumbuh $16 - 3 = 13$ petak. Bibit yang tumbuh $13 \\times 150 = 1.950$ bibit."
    },

    /* ---------- Pengukuran dan geometri ---------- */
    {
      tipe: "pg",
      stimulus: feri,
      teks: "Lama kapal feri berlayar dari Pelabuhan Timur ke Pelabuhan Barat adalah ....",
      opsi: ["6 jam 45 menit", "7 jam 15 menit", "17 jam 15 menit", "6 jam 15 menit"],
      kunci: 0,
      bahas: "Dari 22.30 sampai 24.00 adalah 1 jam 30 menit. Dari 00.00 sampai 05.15 adalah 5 jam 15 menit. Jumlahnya 6 jam 45 menit."
    },
    {
      tipe: "pg",
      stimulus: feri,
      teks: "Kecepatan rata-rata kapal feri tersebut adalah ....",
      opsi: ["20 km/jam", "22,5 km/jam", "18 km/jam", "25 km/jam"],
      kunci: 0,
      bahas: "Lama berlayar 6 jam 45 menit $= 6\\frac{3}{4}$ jam $= 405$ menit. Kecepatan $135$ km dalam 405 menit berarti 1 km setiap 3 menit, atau $60 : 3 = 20$ km/jam."
    },
    {
      tipe: "bs",
      stimulus: feri,
      teks: "Berdasarkan cerita tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Jarak Pelabuhan Timur ke Pelabuhan Barat sama dengan 1.350 hm.", kunci: true },
        { teks: "Jika kecepatan kapal 27 km/jam, kapal akan tiba pukul 03.30.", kunci: true },
        { teks: "Kapal feri berlayar kurang dari 6 jam.", kunci: false }
      ],
      bahas: "1 km $= 10$ hm, jadi 135 km $= 1.350$ hm. Dengan 27 km/jam, waktu tempuh $135 : 27 = 5$ jam, tiba $22.30 + 5$ jam $= 03.30$. Kapal berlayar 6 jam 45 menit, lebih dari 6 jam."
    },
    {
      tipe: "pg",
      stimulus: GB.balok(40, 30, 25, "40 cm", "25 cm", "30 cm", "Tempat beras berbentuk balok"),
      teks: "Ibu memiliki tempat beras berbentuk balok seperti gambar. Tempat beras itu diisi penuh. Setiap 1 liter beras beratnya 0,8 kg.<br><br>Berat beras di dalam tempat beras itu adalah ....",
      opsi: ["24 kg", "30 kg", "37,5 kg", "18 kg"],
      kunci: 0,
      bahas: "Volume $40 \\times 25 \\times 30 = 30.000$ cm³ $= 30$ dm³ $= 30$ liter. Berat beras $30 \\times 0{,}8 = 24$ kg."
    },
    {
      tipe: "pg",
      stimulus: GB.bebas([[40, 50], [200, 50], [260, 120], [200, 190], [40, 190]], [[120, 42, "80 cm"], [48, 124, "60 cm", "start"], [226, 126, "30 cm"]], "Papan petunjuk arah"),
      teks: "Pramuka membuat papan petunjuk arah berbentuk gabungan persegi panjang dan segitiga seperti gambar. Bagian persegi panjang berukuran 80 cm × 60 cm, dan ujung runcing segitiga berjarak 30 cm dari sisi tegak persegi panjang.<br><br>Luas papan petunjuk arah tersebut adalah ....",
      opsi: ["5.700 cm²", "6.600 cm²", "4.800 cm²", "5.400 cm²"],
      kunci: 0,
      bahas: "Luas persegi panjang $80 \\times 60 = 4.800$ cm². Segitiga memiliki alas 60 cm dan tinggi 30 cm, luasnya $\\frac{60 \\times 30}{2} = 900$ cm². Luas papan $4.800 + 900 = 5.700$ cm²."
    },
    {
      tipe: "pg",
      stimulus: GB.persegiPanjang("60 m", "40 m", "Lapangan sepak bola mini"),
      teks: "Saat pemanasan, siswa berlari mengelilingi tepi lapangan seperti gambar sebanyak 4 putaran.<br><br>Jarak yang ditempuh setiap siswa adalah ....",
      opsi: ["0,8 km", "0,2 km", "8 km", "1,2 km"],
      kunci: 0,
      bahas: "Keliling lapangan $2 \\times (60 + 40) = 200$ m. Empat putaran $4 \\times 200 = 800$ m $= 0{,}8$ km."
    },
    {
      tipe: "pgk",
      stimulus: GB.belahKetupat("Contoh bingkai dari 4 batang kayu yang sama panjang"),
      teks: "Pak Rudi memiliki banyak batang kayu yang semuanya sama panjang. Ia membuat bingkai dengan menyambung ujung-ujung batang kayu (tanpa dipotong), misalnya seperti gambar.<br><br>Pilihlah bangun datar yang <b>dapat</b> dibuat Pak Rudi! Jawaban benar lebih dari satu.",
      opsi: ["Persegi panjang yang panjangnya dua kali lebarnya, dari 4 batang", "Persegi dari 4 batang", "Belah ketupat dari 4 batang", "Segitiga sama sisi dari 3 batang"],
      kunci: [1, 2, 3],
      bahas: "Semua batang sama panjang, jadi semua sisi bangun yang dibuat dari satu batang per sisi juga sama panjang. Persegi, belah ketupat, dan segitiga sama sisi memiliki sisi yang sama panjang. Persegi panjang yang panjangnya dua kali lebarnya tidak dapat dibuat dari 4 batang yang sama panjang."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus(pot, "Tumpukan kotak pot bunga"),
      teks: "Penjual tanaman menumpuk kotak-kotak pot berbentuk kubus yang sama besar seperti gambar. Seorang pembeli melihat tumpukan itu dari sebelah kanan.<br><br>Gambar yang dilihat pembeli (tampak samping kanan) adalah ....",
      opsi: [GB.tampak(pot, "samping"), GB.kolom([1, 1]), GB.tampak(pot, "depan"), GB.kolom([3, 1])],
      kunci: 0,
      bahas: "Dari samping terlihat tumpukan tertinggi pada setiap baris: baris depan paling tinggi 2 kotak dan baris belakang paling tinggi 1 kotak."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus(pot, "Tumpukan kotak pot (angka pada denah = banyak tumpukan)", true),
      teks: "Perhatikan tumpukan kotak pot dan denahnya! Setiap kotak pot berbentuk kubus dengan panjang rusuk 5 cm.<br><br>Volume seluruh kotak pot pada tumpukan itu adalah ....",
      opsi: ["875 cm³", "175 cm³", "1.000 cm³", "750 cm³"],
      kunci: 0,
      bahas: "Banyak kotak $2 + 2 + 1 + 1 + 0 + 1 = 7$. Volume satu kotak $5 \\times 5 \\times 5 = 125$ cm³. Volume seluruhnya $7 \\times 125 = 875$ cm³."
    },
    {
      tipe: "pg",
      teks: "Ibu membeli tempe pada hari Kamis, 28 Februari (bukan tahun kabisat). Tempe itu dapat disimpan di lemari es paling lama 10 hari setelah tanggal pembelian.<br><br>Batas terakhir tempe dapat dimakan adalah hari ....",
      opsi: ["Minggu, 10 Maret", "Sabtu, 9 Maret", "Senin, 11 Maret", "Minggu, 9 Maret"],
      kunci: 0,
      bahas: "Bulan Februari bukan tahun kabisat berakhir pada tanggal 28. Sepuluh hari setelah 28 Februari adalah 10 Maret. Kamis + 10 hari $=$ Kamis + 1 pekan + 3 hari $=$ Minggu."
    },
    {
      tipe: "pg",
      teks: "Kakak membeli tali tambang sepanjang 2,5 dam untuk lomba tarik tambang. Tali itu dipotong-potong dengan panjang setiap potongan 125 cm.<br><br>Banyak potongan tali yang diperoleh adalah ....",
      opsi: ["20 potong", "2 potong", "200 potong", "25 potong"],
      kunci: 0,
      bahas: "2,5 dam $= 25$ m $= 2.500$ cm. Banyak potongan $2.500 : 125 = 20$ potong."
    },
    {
      tipe: "pgk",
      teks: "Untuk membuat kue bolu cokelat, Kakak menyiapkan $\\frac{1}{2}$ kg tepung, 25 dag gula, 150 g mentega, dan 0,1 kg cokelat bubuk.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Gula yang disiapkan lebih banyak daripada mentega.", "Berat tepung tiga kali berat mentega.", "Berat seluruh bahan adalah 1 kg.", "Berat cokelat bubuk adalah 1 hg."],
      kunci: [0, 2, 3],
      bahas: "Ubah ke gram: tepung 500 g, gula 250 g, mentega 150 g, cokelat 100 g. Gula lebih banyak daripada mentega. Tiga kali mentega $= 450$ g, bukan 500 g. Jumlah $500 + 250 + 150 + 100 = 1.000$ g $= 1$ kg. 100 g $= 1$ hg."
    },
    {
      tipe: "pg",
      teks: "Sebuah mobil tangki membawa 8 kL air bersih. Air itu dipakai untuk mengisi 5 bak penampungan yang masing-masing berisi 1.200 liter.<br><br>Sisa air di dalam mobil tangki adalah ....",
      opsi: ["2 kL", "6 kL", "3 kL", "1,2 kL"],
      kunci: 0,
      bahas: "8 kL $= 8.000$ liter. Air yang dipakai $5 \\times 1.200 = 6.000$ liter. Sisa $8.000 - 6.000 = 2.000$ liter $= 2$ kL."
    },
    {
      tipe: "pg",
      teks: "Sekolah membeli 31 buku cerita untuk perpustakaan kelas. Harga setiap buku Rp9.850.<br><br>Dengan membulatkan harga ke ribuan terdekat dan banyak buku ke puluhan terdekat, taksiran harga seluruh buku adalah ....",
      opsi: ["Rp300.000", "Rp310.000", "Rp290.000", "Rp330.000"],
      kunci: 0,
      bahas: "Rp9.850 ≈ Rp10.000 dan 31 ≈ 30. Taksiran $30 \\times 10.000 =$ Rp300.000."
    },
    {
      tipe: "pg",
      teks: "Sebuah kereta cepat melaju dengan kecepatan rata-rata 300 km/jam. Kereta itu melaju selama 45 menit dari stasiun awal sampai stasiun tujuan.<br><br>Jarak kedua stasiun adalah ....",
      opsi: ["225 km", "135 km", "250 km", "400 km"],
      kunci: 0,
      bahas: "45 menit $= \\frac{3}{4}$ jam. Jarak $= \\frac{3}{4} \\times 300 = 225$ km."
    },

    /* ---------- Data ---------- */
    {
      tipe: "pgk",
      stimulus: sepatu,
      teks: "Koperasi memberi potongan harga untuk sepatu ukuran 36 ke atas.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Siswa yang ukuran sepatunya kurang dari 35 ada 11 orang.", "Siswa yang mendapat potongan harga ada 8 orang.", "Siswa yang memakai ukuran 34 dua kali siswa yang memakai ukuran 37.", "Lebih dari sepertiga siswa memakai sepatu ukuran 35."],
      kunci: [0, 1, 3],
      bahas: "Kurang dari 35: $4 + 7 = 11$ siswa. Ukuran 36 ke atas: $5 + 3 = 8$ siswa. Dua kali 3 adalah 6, bukan 7. Banyak siswa 30, sepertiganya 10, dan ukuran 35 dipakai 11 siswa."
    },
    {
      tipe: "bs",
      stimulus: sepatu,
      teks: "Berdasarkan tabel tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Modus ukuran sepatu siswa adalah 35.", kunci: true },
        { teks: "Banyak siswa kelas 6 adalah 30 orang.", kunci: true },
        { teks: "Siswa yang memakai sepatu ukuran 33 ada 20% dari seluruh siswa.", kunci: false }
      ],
      bahas: "Frekuensi terbesar (11) pada ukuran 35. Jumlah siswa $4 + 7 + 11 + 5 + 3 = 30$. Ukuran 33: $\\frac{4}{30}$, kurang dari $\\frac{6}{30} = 20\\%$."
    },
    {
      tipe: "bs",
      stimulus: pohon,
      teks: "Setiap pohon yang ditanam diberi pupuk sebanyak $\\frac{1}{4}$ kg.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Pupuk yang diperlukan untuk pohon kelas 4 adalah $8\\frac{3}{4}$ kg.", kunci: true },
        { teks: "Pupuk yang diperlukan untuk seluruh pohon adalah 45 kg.", kunci: true },
        { teks: "Pupuk yang diperlukan untuk pohon kelas 1 lebih dari 4 kg.", kunci: false }
      ],
      bahas: "Kelas 4: $35 \\times \\frac{1}{4} = \\frac{35}{4} = 8\\frac{3}{4}$ kg. Seluruh pohon $15 + 20 + 25 + 35 + 40 + 45 = 180$, pupuknya $180 \\times \\frac{1}{4} = 45$ kg. Kelas 1: $15 \\times \\frac{1}{4} = 3\\frac{3}{4}$ kg, kurang dari 4 kg."
    },
    {
      tipe: "pgk",
      stimulus: pohon,
      teks: "Berdasarkan diagram tersebut, pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Jumlah pohon yang ditanam seluruh kelas adalah 200 pohon.", "Kelas 6 menanam pohon paling banyak.", "Pohon yang ditanam kelas 6 tiga kali pohon yang ditanam kelas 1.", "Jumlah pohon kelas 1, 2, dan 3 adalah setengah dari jumlah pohon kelas 4, 5, dan 6."],
      kunci: [1, 2, 3],
      bahas: "Jumlah seluruhnya 180 pohon, bukan 200. Kelas 6 paling banyak (45), dan $45 = 3 \\times 15$. Kelas 1–3: $15 + 20 + 25 = 60$, kelas 4–6: $35 + 40 + 45 = 120$, jadi setengahnya."
    },
    {
      tipe: "bs",
      stimulus: pohon,
      teks: "Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut berdasarkan diagram tersebut!",
      pernyataan: [
        { teks: "Kelas 5 menanam 5 pohon lebih banyak daripada kelas 4.", kunci: true },
        { teks: "Kenaikan banyak pohon terbesar dibandingkan kelas sebelumnya terjadi dari kelas 3 ke kelas 4.", kunci: true },
        { teks: "Pohon yang ditanam kelas 3 adalah $\\frac{1}{6}$ dari seluruh pohon.", kunci: false }
      ],
      bahas: "Kelas 5 − kelas 4 $= 40 - 35 = 5$. Kenaikan dari kelas 3 ke kelas 4 adalah 10 pohon, sedangkan kenaikan lainnya 5 pohon. $\\frac{1}{6}$ dari 180 adalah 30, sedangkan kelas 3 menanam 25 pohon."
    }
  ]
});
}
