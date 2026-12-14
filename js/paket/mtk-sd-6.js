/* Matematika - SD Sederajat (Paket 6) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah
   Gaya soal cerita kontekstual (beberapa langkah), stimulus bersama untuk beberapa soal. */
{
const katering = `<h4>Katering Nasi Kotak</h4>
<p>Katering Bu Sumi menawarkan tiga paket nasi kotak.</p>
<table><tr><th>Paket</th><th>Isi</th><th>Harga per kotak</th></tr>
<tr><td>A</td><td>Nasi, ayam goreng, sayur</td><td>Rp18.000</td></tr>
<tr><td>B</td><td>Nasi, rendang, sayur, buah</td><td>Rp22.500</td></tr>
<tr><td>C</td><td>Nasi, ikan bakar, sayur, buah, puding</td><td>Rp27.000</td></tr></table>
<p><b>Ketentuan:</b> pesanan paling sedikit 50 kotak (boleh campuran paket) mendapat diskon 10%. Setiap pesanan dikenai ongkos kirim Rp25.000.</p>`;

const kolam = `<h4>Kolam Lele Pak Rahmat</h4>
${GB.balok(5, 1.2, 3, "5 m", "3 m", "1,2 m", "Kolam lele berbentuk balok")}
<p>Pak Rahmat membuat kolam lele berbentuk balok seperti gambar. Kolam itu diisi air sampai $\\frac{3}{4}$ dari kedalamannya.</p>`;

const nilai = `<h4>Nilai Ulangan Matematika</h4>
<p>Berikut nilai ulangan matematika siswa kelas 6B.</p>
<table><tr><th>Nilai</th><th>Banyak siswa</th></tr>
<tr><td>60</td><td>3</td></tr>
<tr><td>70</td><td>7</td></tr>
<tr><td>80</td><td>10</td></tr>
<tr><td>90</td><td>6</td></tr>
<tr><td>100</td><td>4</td></tr></table>`;

const sampah = `<h4>Bank Sampah Desa</h4>
<p>Bank sampah desa mencatat berat sampah plastik yang disetor warga empat RT dalam satu bulan.</p>
${grafikBatang("Sampah Plastik yang Disetor", [["RT 1", 35], ["RT 2", 50], ["RT 3", 25], ["RT 4", 40]], "Berat (kg)")}`;

const lego = [[1, 2, 2], [0, 1, 3]];

tambahPaket({
  id: "mtk-sd-6",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 6,
  durasi: 75,
  soal: [
    /* ---------- Bilangan ---------- */
    {
      tipe: "pg",
      teks: "$3{,}6 : 4 + \\frac{3}{5} \\times 2 - 50\\% = \\dots$",
      opsi: ["$1\\frac{3}{5}$", "$2\\frac{1}{10}$", "$1\\frac{1}{10}$", "$2\\frac{3}{5}$"],
      kunci: 0,
      bahas: "Kerjakan pembagian dan perkalian dulu: $3{,}6 : 4 = 0{,}9$ dan $\\frac{3}{5} \\times 2 = \\frac{6}{5} = 1{,}2$. Lalu $0{,}9 + 1{,}2 - 0{,}5 = 1{,}6 = 1\\frac{3}{5}$."
    },
    {
      tipe: "pg",
      stimulus: katering,
      teks: "Bu Lurah memesan 60 kotak nasi Paket B untuk acara syukuran.<br><br>Jumlah uang yang harus dibayar Bu Lurah adalah ....",
      opsi: ["Rp1.240.000", "Rp1.215.000", "Rp1.375.000", "Rp1.350.000"],
      kunci: 0,
      bahas: "Harga $60 \\times 22.500 = 1.350.000$. Karena lebih dari 50 kotak, diskon $10\\% \\times 1.350.000 = 135.000$, sehingga menjadi $1.215.000$. Ditambah ongkos kirim: $1.215.000 + 25.000 =$ Rp1.240.000."
    },
    {
      tipe: "pgk",
      stimulus: katering,
      teks: "Pak RT memesan 40 kotak Paket A dan 10 kotak Paket C.<br><br>Pilihlah pernyataan yang benar tentang pesanan Pak RT! Jawaban benar lebih dari satu.",
      opsi: ["Pesanan Pak RT mendapat diskon.", "Uang yang dibayar Pak RT termasuk ongkos kirim adalah Rp891.000.", "Harga pesanan sebelum diskon adalah Rp990.000.", "Besar diskon yang diterima Pak RT adalah Rp99.000."],
      kunci: [0, 2, 3],
      bahas: "Jumlah pesanan $40 + 10 = 50$ kotak, jadi mendapat diskon. Harga $40 \\times 18.000 + 10 \\times 27.000 = 720.000 + 270.000 = 990.000$. Diskon $10\\% \\times 990.000 = 99.000$, sisa $891.000$. Ditambah ongkos kirim menjadi Rp916.000, bukan Rp891.000."
    },
    {
      tipe: "pg",
      stimulus: GB.pecahan(12, 9, "Bilah pagar (diarsir = sudah dicat)"),
      teks: "Pagar depan rumah Pak Amin terdiri atas 12 bilah papan yang sama. Bilah yang sudah dicat ditunjukkan oleh bagian yang diarsir.<br><br>Bagian pagar yang <b>belum</b> dicat jika dinyatakan dalam persen adalah ....",
      opsi: ["25%", "75%", "30%", "20%"],
      kunci: 0,
      bahas: "Bilah yang belum dicat $12 - 9 = 3$ bilah. $\\frac{3}{12} = \\frac{1}{4} = 25\\%$."
    },
    {
      tipe: "pg",
      teks: "Kak Dimas memiliki dua utas tali pramuka yang panjangnya 180 cm dan 240 cm. Kedua tali akan dipotong-potong sama panjang, sepanjang mungkin, tanpa sisa.<br><br>Banyak potongan tali yang diperoleh seluruhnya adalah ....",
      opsi: ["7 potong", "60 potong", "12 potong", "5 potong"],
      kunci: 0,
      bahas: "Panjang potongan terpanjang adalah FPB dari 180 dan 240, yaitu 60 cm. Banyak potongan $180 : 60 + 240 : 60 = 3 + 4 = 7$ potong."
    },
    {
      tipe: "pg",
      teks: "Toko A menerima kiriman barang setiap 8 hari sekali, sedangkan Toko B setiap 12 hari sekali. Kedua toko menerima kiriman bersamaan pada hari Senin.<br><br>Kedua toko akan menerima kiriman bersamaan lagi pada hari ....",
      opsi: ["Kamis", "Senin", "Rabu", "Jumat"],
      kunci: 0,
      bahas: "KPK dari 8 dan 12 adalah 24 hari. $24 = 3 \\times 7 + 3$, jadi 24 hari setelah Senin adalah Senin + 3 hari $=$ Kamis."
    },
    {
      tipe: "bs",
      teks: "Kelas 4, 5, dan 6 mengumpulkan sumbangan buku dengan target yang sama, yaitu 200 buku untuk setiap kelas. Sampai hari ini, kelas 4 sudah mencapai $\\frac{5}{8}$ target, kelas 5 mencapai 0,6 target, dan kelas 6 mencapai 65% target.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Kelas 6 sudah mengumpulkan buku paling banyak.", kunci: true },
        { teks: "Kelas 5 sudah mengumpulkan buku paling sedikit.", kunci: true },
        { teks: "Kelas 4 masih kurang 70 buku dari target.", kunci: false }
      ],
      bahas: "Ubah ke desimal: kelas 4 $0{,}625$, kelas 5 $0{,}6$, kelas 6 $0{,}65$. Kelas 6 terbanyak dan kelas 5 tersedikit. Kelas 4 sudah mengumpulkan $\\frac{5}{8} \\times 200 = 125$ buku, kurang $200 - 125 = 75$ buku."
    },
    {
      tipe: "pg",
      teks: "Bu Siti menyiapkan 20 kantong sembako. Setiap kantong diisi $\\frac{3}{8}$ kg gula pasir. Harga gula pasir Rp16.000 per kg.<br><br>Uang yang diperlukan Bu Siti untuk membeli gula pasir adalah ....",
      opsi: ["Rp120.000", "Rp60.000", "Rp96.000", "Rp150.000"],
      kunci: 0,
      bahas: "Gula yang diperlukan $20 \\times \\frac{3}{8} = \\frac{60}{8} = 7{,}5$ kg. Biaya $7{,}5 \\times 16.000 =$ Rp120.000."
    },
    {
      tipe: "pg",
      teks: "Untuk tugas prakarya, Lina memiliki kawat sepanjang $\\frac{3}{5}$ m. Kawat itu dipotong menjadi 4 bagian yang sama panjang.<br><br>Panjang setiap potongan kawat adalah ....",
      opsi: ["15 cm", "12 cm", "20 cm", "24 cm"],
      kunci: 0,
      bahas: "$\\frac{3}{5} : 4 = \\frac{3}{20}$ m. Karena 1 m $= 100$ cm, maka $\\frac{3}{20} \\times 100 = 15$ cm."
    },
    {
      tipe: "pg",
      teks: "Rudi membawa botol minum berisi $1\\frac{1}{2}$ liter air ke sekolah. Ia meminum $\\frac{2}{5}$ liter saat istirahat pertama dan $\\frac{3}{4}$ liter setelah olahraga.<br><br>Sisa air di botol Rudi adalah ....",
      opsi: ["350 mL", "650 mL", "450 mL", "1.150 mL"],
      kunci: 0,
      bahas: "Samakan penyebut 20: $\\frac{30}{20} - \\frac{8}{20} - \\frac{15}{20} = \\frac{7}{20}$ liter. $\\frac{7}{20} \\times 1.000 = 350$ mL."
    },

    /* ---------- Pengukuran dan geometri ---------- */
    {
      tipe: "pg",
      stimulus: kolam,
      teks: "Volume air di dalam kolam lele Pak Rahmat adalah ....",
      opsi: ["13.500 liter", "18.000 liter", "1.350 liter", "135.000 liter"],
      kunci: 0,
      bahas: "Tinggi air $\\frac{3}{4} \\times 1{,}2 = 0{,}9$ m. Volume air $5 \\times 3 \\times 0{,}9 = 13{,}5$ m³. Karena 1 m³ $= 1.000$ liter, volume air $= 13.500$ liter."
    },
    {
      tipe: "bs",
      stimulus: kolam,
      teks: "Berdasarkan gambar dan cerita tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Jika diisi penuh, kolam itu dapat menampung 18 kL air.", kunci: true },
        { teks: "Tinggi air di dalam kolam adalah 90 cm.", kunci: true },
        { teks: "Jika setiap 1 m³ air diberi 50 ekor bibit lele, bibit lele yang diperlukan adalah 900 ekor.", kunci: false }
      ],
      bahas: "Volume penuh $5 \\times 3 \\times 1{,}2 = 18$ m³ $= 18.000$ L $= 18$ kL. Tinggi air $0{,}9$ m $= 90$ cm. Volume air 13,5 m³, jadi bibit $13{,}5 \\times 50 = 675$ ekor."
    },
    {
      tipe: "pg",
      stimulus: kolam,
      teks: "Di sekeliling tepi atas kolam akan dipasang jaring pengaman. Harga jaring Rp12.000 per meter.<br><br>Biaya untuk membeli jaring adalah ....",
      opsi: ["Rp192.000", "Rp180.000", "Rp96.000", "Rp216.000"],
      kunci: 0,
      bahas: "Tepi atas kolam berbentuk persegi panjang $5$ m × $3$ m. Keliling $2 \\times (5 + 3) = 16$ m. Biaya $16 \\times 12.000 =$ Rp192.000."
    },
    {
      tipe: "pg",
      stimulus: GB.segitiga("3 m", "4 m", "Layar perahu berbentuk segitiga"),
      teks: "Pak Nelayan akan membuat 2 layar perahu yang sama berbentuk segitiga seperti gambar. Harga kain layar Rp35.000 per m².<br><br>Biaya untuk membeli kain layar adalah ....",
      opsi: ["Rp420.000", "Rp210.000", "Rp840.000", "Rp245.000"],
      kunci: 0,
      bahas: "Luas satu layar $\\frac{3 \\times 4}{2} = 6$ m². Dua layar $= 12$ m². Biaya $12 \\times 35.000 =$ Rp420.000."
    },
    {
      tipe: "pg",
      stimulus: GB.persegi("8 m", "Kandang kambing berbentuk persegi"),
      teks: "Pak Karyo memagari kandang kambing berbentuk persegi seperti gambar dengan kawat berduri. Kawat dililitkan mengelilingi kandang sebanyak 3 putaran.<br><br>Panjang kawat berduri yang diperlukan adalah ....",
      opsi: ["96 m", "32 m", "192 m", "64 m"],
      kunci: 0,
      bahas: "Keliling kandang $4 \\times 8 = 32$ m. Tiga putaran $3 \\times 32 = 96$ m."
    },
    {
      tipe: "pgk",
      stimulus: GB.balok(20, 5, 8, "20 cm", "8 cm", "5 cm", "Kotak pensil berbentuk balok"),
      teks: "Mira memiliki kotak pensil berbentuk balok seperti gambar.<br><br>Pilihlah pernyataan yang benar tentang kotak pensil tersebut! Jawaban benar lebih dari satu.",
      opsi: ["Volume kotak pensil adalah 800 cm³.", "Kotak pensil memiliki 6 titik sudut.", "Kotak pensil memiliki 12 rusuk.", "Kotak pensil memiliki 6 sisi."],
      kunci: [0, 2, 3],
      bahas: "Volume $20 \\times 8 \\times 5 = 800$ cm³. Balok memiliki 6 sisi, 12 rusuk, dan 8 titik sudut (bukan 6)."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus(lego, "Bangunan dari balok mainan"),
      teks: "Bagas membuat bangunan dari balok-balok mainan berbentuk kubus yang sama besar seperti gambar. Kakak melihat bangunan itu dari atas.<br><br>Gambar yang dilihat Kakak (tampak atas) adalah ....",
      opsi: [GB.tampak(lego, "atas"), GB.tampak([[1, 2, 2], [1, 1, 3]], "atas"), GB.tampak(lego, "depan"), GB.tampak([[0, 2, 2], [1, 1, 3]], "atas")],
      kunci: 0,
      bahas: "Dari atas terlihat petak-petak yang berisi kubus. Baris depan terisi penuh (3 petak), sedangkan baris belakang kosong di bagian kiri, sehingga hanya 2 petak yang terisi. Pada gambar tampak atas, baris belakang berada di sebelah atas."
    },
    {
      tipe: "bs",
      stimulus: GB.susunKubus(lego, "Bangunan Bagas (angka pada denah = banyak tumpukan)", true),
      teks: "Perhatikan bangunan Bagas dan denahnya!<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Banyak kubus pada bangunan itu seluruhnya 9 buah.", kunci: true },
        { teks: "Agar setiap tumpukan yang ada hanya setinggi 1 kubus, Bagas harus mengambil 4 kubus.", kunci: true },
        { teks: "Ada 3 tumpukan yang masing-masing terdiri atas 2 kubus.", kunci: false }
      ],
      bahas: "Jumlah kubus $1 + 2 + 2 + 0 + 1 + 3 = 9$. Ada 5 tumpukan, jadi jika setiap tumpukan setinggi 1 tersisa 5 kubus, sehingga diambil $9 - 5 = 4$ kubus. Tumpukan berisi 2 kubus hanya ada 2."
    },
    {
      tipe: "pg",
      stimulus: GB.sudut(70, "70°", "Palang pintu parkir yang sedang terbuka"),
      teks: "Palang pintu parkir sedang terangkat membentuk sudut seperti gambar terhadap posisi mendatar. Palang akan diangkat lagi sampai tegak lurus terhadap posisi mendatar.<br><br>Palang harus diangkat lagi sebesar ....",
      opsi: ["$20^\\circ$", "$110^\\circ$", "$70^\\circ$", "$30^\\circ$"],
      kunci: 0,
      bahas: "Tegak lurus berarti membentuk sudut $90^\\circ$. Palang harus diangkat lagi $90^\\circ - 70^\\circ = 20^\\circ$."
    },
    {
      tipe: "pg",
      teks: "Pertunjukan di bioskop dimulai pukul 19.15. Pertunjukan diawali penayangan iklan selama 12 menit, kemudian film berdurasi 1 jam 50 menit.<br><br>Film selesai pukul ....",
      opsi: ["21.17", "21.05", "20.53", "21.27"],
      kunci: 0,
      bahas: "Film dimulai $19.15 + 12$ menit $= 19.27$. Film selesai $19.27 + 1$ jam 50 menit $= 21.17$."
    },
    {
      tipe: "pgk",
      teks: "Dalam kegiatan perkemahan, panitia menyusun jadwal dengan berbagai satuan waktu.<br><br>Pilihlah kesetaraan satuan waktu yang benar! Jawaban benar lebih dari satu.",
      opsi: ["3 jam 20 menit = 320 menit", "3 pekan = 21 hari", "2,5 jam = 150 menit", "$\\frac{1}{4}$ jam = 900 detik"],
      kunci: [1, 2, 3],
      bahas: "3 jam 20 menit $= 180 + 20 = 200$ menit. 3 pekan $= 3 \\times 7 = 21$ hari. 2,5 jam $= 2{,}5 \\times 60 = 150$ menit. $\\frac{1}{4}$ jam $= 15$ menit $= 15 \\times 60 = 900$ detik."
    },
    {
      tipe: "pg",
      teks: "Rani bersepeda ke sekolah yang berjarak 3 km dengan kecepatan rata-rata 12 km/jam. Ia ingin tiba di sekolah tepat pukul 07.00.<br><br>Rani harus berangkat dari rumah paling lambat pukul ....",
      opsi: ["06.45", "06.48", "06.36", "06.30"],
      kunci: 0,
      bahas: "Waktu tempuh $3 : 12 = \\frac{1}{4}$ jam $= 15$ menit. Rani harus berangkat paling lambat $07.00 - 15$ menit $= 06.45$."
    },
    {
      tipe: "pg",
      teks: "Dewi mengirim paket kepada neneknya berisi buku 1,2 kg, baju 850 g, dan kue 3 hg. Ongkos kirim Rp9.000 per kg. Berat paket dibulatkan ke atas ke kilogram terdekat.<br><br>Ongkos kirim paket Dewi adalah ....",
      opsi: ["Rp27.000", "Rp18.000", "Rp21.150", "Rp36.000"],
      kunci: 0,
      bahas: "Ubah ke gram: $1.200 + 850 + 300 = 2.350$ g $= 2{,}35$ kg, dibulatkan ke atas menjadi 3 kg. Ongkos kirim $3 \\times 9.000 =$ Rp27.000."
    },
    {
      tipe: "pg",
      teks: "Biaya acara perpisahan sebesar Rp4.950.000 ditanggung bersama oleh 98 siswa kelas 6.<br><br>Dengan membulatkan biaya ke jutaan terdekat dan banyak siswa ke puluhan terdekat, taksiran biaya yang ditanggung setiap siswa adalah ....",
      opsi: ["Rp50.000", "Rp45.000", "Rp55.000", "Rp40.000"],
      kunci: 0,
      bahas: "Rp4.950.000 ≈ Rp5.000.000 dan 98 ≈ 100. Taksiran $5.000.000 : 100 =$ Rp50.000."
    },
    {
      tipe: "pg",
      teks: "Sebuah truk tangki membawa 5 kL air bersih untuk warga yang terdampak kekeringan. Setiap keluarga mendapat 2 jeriken air yang masing-masing berisi 20 liter.<br><br>Banyak keluarga yang dapat menerima air adalah ....",
      opsi: ["125 keluarga", "250 keluarga", "100 keluarga", "200 keluarga"],
      kunci: 0,
      bahas: "5 kL $= 5.000$ liter. Setiap keluarga mendapat $2 \\times 20 = 40$ liter. Banyak keluarga $5.000 : 40 = 125$ keluarga."
    },

    /* ---------- Data ---------- */
    {
      tipe: "pg",
      stimulus: nilai,
      teks: "Siswa dinyatakan tuntas jika nilainya lebih dari 75.<br><br>Banyak siswa kelas 6B yang tuntas adalah ....",
      opsi: ["20 siswa", "10 siswa", "23 siswa", "14 siswa"],
      kunci: 0,
      bahas: "Nilai lebih dari 75 adalah 80, 90, dan 100. Banyak siswa $10 + 6 + 4 = 20$ siswa."
    },
    {
      tipe: "bs",
      stimulus: nilai,
      teks: "Berdasarkan tabel tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Modus nilai ulangan kelas 6B adalah 80.", kunci: true },
        { teks: "Banyak siswa kelas 6B adalah 30 orang.", kunci: true },
        { teks: "Persentase siswa yang mendapat nilai 90 adalah 25%.", kunci: false }
      ],
      bahas: "Frekuensi terbesar (10) ada pada nilai 80, jadi modusnya 80. Banyak siswa $3 + 7 + 10 + 6 + 4 = 30$. Nilai 90: $\\frac{6}{30} = \\frac{1}{5} = 20\\%$, bukan 25%."
    },
    {
      tipe: "bs",
      stimulus: sampah,
      teks: "Bank sampah menjual seluruh sampah plastik tersebut dengan harga Rp3.000 per kg.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Berat seluruh sampah plastik adalah 150 kg.", kunci: true },
        { teks: "Uang hasil penjualan seluruh sampah plastik adalah Rp450.000.", kunci: true },
        { teks: "Sampah plastik RT 4 dua kali sampah plastik RT 3.", kunci: false }
      ],
      bahas: "Jumlah $35 + 50 + 25 + 40 = 150$ kg. Uang $150 \\times 3.000 =$ Rp450.000. Dua kali RT 3 $= 50$ kg, sedangkan RT 4 hanya 40 kg."
    },
    {
      tipe: "pgk",
      stimulus: sampah,
      teks: "Berdasarkan diagram tersebut, pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["RT 2 menyetor sampah plastik paling banyak.", "Jumlah sampah RT 1 dan RT 3 lebih banyak daripada sampah RT 2.", "Selisih sampah RT 2 dan RT 3 adalah 15 kg.", "Sampah RT 3 adalah $\\frac{1}{6}$ dari seluruh sampah."],
      kunci: [0, 1, 3],
      bahas: "RT 2 paling banyak (50 kg). RT 1 + RT 3 $= 60$ kg, lebih dari 50 kg. Selisih RT 2 dan RT 3 $= 25$ kg. RT 3: $\\frac{25}{150} = \\frac{1}{6}$."
    },
    {
      tipe: "pgk",
      stimulus: nilai,
      teks: "Guru memberikan remedial kepada siswa yang nilainya kurang dari 75.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Siswa yang mengikuti remedial ada 10 orang.", "Siswa yang nilainya 90 atau lebih ada 10 orang.", "Siswa yang nilainya 80 adalah sepertiga dari seluruh siswa.", "Siswa yang nilainya 100 setengah dari siswa yang nilainya 70."],
      kunci: [0, 1, 2],
      bahas: "Remedial (nilai 60 dan 70): $3 + 7 = 10$ siswa. Nilai 90 atau lebih: $6 + 4 = 10$ siswa. Nilai 80: $\\frac{10}{30} = \\frac{1}{3}$. Setengah dari 7 adalah 3,5, bukan 4."
    }
  ]
});
}
