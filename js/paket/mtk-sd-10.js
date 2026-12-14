/* Matematika - SD Sederajat (Paket 10) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah
   Gaya soal cerita kontekstual (beberapa langkah), stimulus bersama untuk beberapa soal. */
{
const tabungan = `<h4>Tabungan Sinta</h4>
<p>Sinta ingin membeli sepeda seharga Rp1.350.000. Saat ini Sinta sudah mempunyai tabungan Rp300.000.</p>
<p>Mulai pekan ini, Sinta menyisihkan uang sakunya untuk ditabung sebesar Rp75.000 setiap pekan.</p>`;

const rumah = `<h4>Ukuran Ruangan Rumah Pak Andi</h4>
<p>Pak Andi akan merenovasi rumahnya. Semua ruangan berbentuk persegi panjang dengan ukuran berikut.</p>
<table><tr><th>Ruangan</th><th>Ukuran</th></tr>
<tr><td>Ruang tamu</td><td>5 m × 4 m</td></tr>
<tr><td>Kamar tidur</td><td>4 m × 3 m</td></tr>
<tr><td>Dapur</td><td>3 m × 2,5 m</td></tr>
<tr><td>Teras</td><td>5 m × 1,5 m</td></tr></table>
${GB.persegiPanjang("5 m", "4 m", "Denah ruang tamu")}`;

const keluarga = `<h4>Banyak Anggota Keluarga</h4>
<p>Wali kelas 6A mendata banyak anggota keluarga setiap siswa (termasuk siswa itu sendiri). Hasilnya disajikan dalam tabel berikut.</p>
<table><tr><th>Banyak anggota keluarga</th><th>Banyak siswa</th></tr>
<tr><td>3 orang</td><td>6</td></tr>
<tr><td>4 orang</td><td>12</td></tr>
<tr><td>5 orang</td><td>8</td></tr>
<tr><td>6 orang</td><td>3</td></tr>
<tr><td>7 orang</td><td>1</td></tr></table>`;

const eskrim = `<h4>Penjualan Es Krim</h4>
<p>Toko Es Krim Dingin mencatat banyak es krim yang terjual setiap bulan. Hasilnya disajikan dalam diagram batang berikut.</p>
${grafikBatang("Penjualan Es Krim", [["Jun", 250], ["Jul", 300], ["Agu", 350], ["Sep", 200], ["Okt", 150]], "Banyak cup")}`;

const balokMainan = [[3, 1, 0], [1, 2, 2]];

tambahPaket({
  id: "mtk-sd-10",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 10,
  durasi: 75,
  soal: [
    /* ---------- Bilangan ---------- */
    {
      tipe: "pg",
      teks: "$2{,}4 + \\frac{7}{8} \\times 4 - 75\\% = \\dots$",
      opsi: ["$5\\frac{3}{20}$", "$4\\frac{13}{20}$", "$5\\frac{3}{4}$", "$6\\frac{1}{20}$"],
      kunci: 0,
      bahas: "Perkalian dulu: $\\frac{7}{8} \\times 4 = \\frac{28}{8} = 3{,}5$. Ubah $75\\% = 0{,}75$. Jadi $2{,}4 + 3{,}5 - 0{,}75 = 5{,}15 = 5\\frac{15}{100} = 5\\frac{3}{20}$."
    },
    {
      tipe: "pg",
      stimulus: tabungan,
      teks: "Sinta baru dapat membeli sepeda setelah menabung paling sedikit selama ....",
      opsi: ["14 pekan", "18 pekan", "13 pekan", "15 pekan"],
      kunci: 0,
      bahas: "Kekurangan uang $1.350.000 - 300.000 = 1.050.000$. Lama menabung $1.050.000 : 75.000 = 14$ pekan."
    },
    {
      tipe: "bs",
      stimulus: tabungan,
      teks: "Berdasarkan cerita tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Setelah menabung 8 pekan, tabungan Sinta menjadi Rp900.000.", kunci: true },
        { teks: "Setelah menabung 10 pekan, tabungan Sinta sudah lebih dari setengah harga sepeda.", kunci: true },
        { teks: "Jika Sinta menabung Rp100.000 setiap pekan, sepeda dapat dibeli setelah 10 pekan.", kunci: false }
      ],
      bahas: "8 pekan: $300.000 + 8 \\times 75.000 = 900.000$. 10 pekan: $300.000 + 750.000 = 1.050.000$, lebih dari setengah harga sepeda ($675.000$). Dengan Rp100.000 per pekan, setelah 10 pekan tabungan baru $300.000 + 1.000.000 = 1.300.000$, belum cukup; perlu 11 pekan."
    },
    {
      tipe: "pg",
      stimulus: GB.pecahanKotak(4, 5, 8, "Rak telur (lubang diarsir = berisi telur)"),
      teks: "Sebuah rak telur memiliki 20 lubang. Lubang yang berisi telur ditunjukkan oleh bagian yang diarsir. Ibu memakai $\\frac{1}{4}$ dari telur di rak itu untuk membuat kue.<br><br>Bagian rak yang masih berisi telur adalah ....",
      opsi: ["$\\frac{3}{10}$", "$\\frac{2}{5}$", "$\\frac{1}{4}$", "$\\frac{3}{5}$"],
      kunci: 0,
      bahas: "Mula-mula ada 8 telur. Dipakai $\\frac{1}{4} \\times 8 = 2$ telur, sisa 6 telur. Bagian rak yang berisi telur $\\frac{6}{20} = \\frac{3}{10}$."
    },
    {
      tipe: "pg",
      teks: "Ani dan Budi berlari mengelilingi lapangan. Ani memerlukan 6 menit untuk satu putaran, sedangkan Budi 8 menit. Mereka mulai berlari bersama dari garis start pukul 06.30.<br><br>Mereka akan berada di garis start bersama-sama lagi pada pukul ....",
      opsi: ["06.54", "06.44", "07.18", "06.48"],
      kunci: 0,
      bahas: "KPK dari 6 dan 8 adalah 24 menit. Mereka bersama lagi di garis start pukul $06.30 + 24$ menit $= 06.54$."
    },
    {
      tipe: "pg",
      teks: "Bu Guru memiliki 72 pensil merah dan 54 pensil biru. Pensil-pensil itu dibagikan kepada siswa sebanyak-banyaknya. Setiap siswa mendapat banyak pensil merah yang sama dan banyak pensil biru yang sama.<br><br>Banyak pensil biru yang diterima setiap siswa adalah ....",
      opsi: ["3 pensil", "4 pensil", "18 pensil", "7 pensil"],
      kunci: 0,
      bahas: "Banyak siswa paling banyak adalah FPB dari 72 dan 54, yaitu 18 siswa. Setiap siswa mendapat $54 : 18 = 3$ pensil biru (dan $72 : 18 = 4$ pensil merah)."
    },
    {
      tipe: "pgk",
      teks: "Kakak berlatih lari pagi. Pada hari Senin ia berlari $1\\frac{1}{2}$ km, hari Selasa $2\\frac{1}{4}$ km, dan hari Rabu $1\\frac{3}{4}$ km.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Jarak lari Kakak selama tiga hari adalah $5\\frac{1}{2}$ km.", "Kakak berlari lebih jauh pada hari Rabu daripada hari Selasa.", "Selisih jarak lari hari Selasa dan Senin adalah 750 m.", "Jarak lari terjauh terjadi pada hari Selasa."],
      kunci: [0, 2, 3],
      bahas: "Samakan penyebut 4: Senin $\\frac{6}{4}$, Selasa $\\frac{9}{4}$, Rabu $\\frac{7}{4}$. Jumlah $\\frac{22}{4} = 5\\frac{1}{2}$ km. Selasa paling jauh, Rabu lebih dekat daripada Selasa. Selisih Selasa dan Senin $\\frac{3}{4}$ km $= 750$ m."
    },
    {
      tipe: "pg",
      teks: "Panitia ulang tahun memesan piza untuk 12 anak. Setiap anak akan mendapat $\\frac{3}{8}$ bagian piza. Satu loyang piza dipotong menjadi 8 bagian sama besar.<br><br>Banyak loyang piza paling sedikit yang harus dipesan adalah ....",
      opsi: ["5 loyang", "4 loyang", "36 loyang", "6 loyang"],
      kunci: 0,
      bahas: "Piza yang diperlukan $12 \\times \\frac{3}{8} = \\frac{36}{8} = 4\\frac{1}{2}$ loyang. Empat loyang belum cukup, jadi harus memesan 5 loyang."
    },
    {
      tipe: "pg",
      teks: "Untuk membuat gelang, Dina memotong tali sepanjang $\\frac{7}{8}$ m menjadi 7 bagian yang sama panjang.<br><br>Panjang setiap potongan tali adalah ....",
      opsi: ["12,5 cm", "8 cm", "14 cm", "7 cm"],
      kunci: 0,
      bahas: "$\\frac{7}{8} : 7 = \\frac{1}{8}$ m. Karena 1 m $= 100$ cm, maka $\\frac{1}{8} \\times 100 = 12{,}5$ cm."
    },
    {
      tipe: "bs",
      teks: "Harga sebuah tas Rp150.000. Toko memberi diskon 20%. Pembeli yang memiliki kartu anggota mendapat potongan lagi Rp10.000 dari harga setelah diskon.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Besar diskon 20% adalah Rp30.000.", kunci: true },
        { teks: "Pembeli yang memiliki kartu anggota membayar Rp110.000.", kunci: true },
        { teks: "Pembeli yang memiliki kartu anggota mendapat potongan total lebih dari 30% dari harga awal.", kunci: false }
      ],
      bahas: "Diskon $20\\% \\times 150.000 = 30.000$. Harga setelah diskon $120.000$, dikurangi $10.000$ menjadi Rp110.000. Potongan total $40.000$. $30\\%$ dari 150.000 adalah 45.000, jadi potongan total kurang dari 30%."
    },

    /* ---------- Pengukuran dan geometri ---------- */
    {
      tipe: "pg",
      stimulus: rumah,
      teks: "Lantai ruang tamu akan dipasangi keramik persegi berukuran 40 cm × 40 cm.<br><br>Banyak keramik yang diperlukan adalah ....",
      opsi: ["125 keramik", "100 keramik", "200 keramik", "80 keramik"],
      kunci: 0,
      bahas: "Luas ruang tamu $5 \\times 4 = 20$ m² $= 200.000$ cm², satu keramik $40 \\times 40 = 1.600$ cm². Banyak keramik $200.000 : 1.600 = 125$ keramik."
    },
    {
      tipe: "bs",
      stimulus: rumah,
      teks: "Berdasarkan tabel ukuran ruangan tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Luas kamar tidur adalah 12 m².", kunci: true },
        { teks: "Luas dapur adalah 7,5 m².", kunci: true },
        { teks: "Luas teras lebih besar daripada luas dapur.", kunci: false }
      ],
      bahas: "Kamar tidur $4 \\times 3 = 12$ m². Dapur $3 \\times 2{,}5 = 7{,}5$ m². Teras $5 \\times 1{,}5 = 7{,}5$ m², sama dengan luas dapur, tidak lebih besar."
    },
    {
      tipe: "pg",
      stimulus: rumah,
      teks: "Di sepanjang bagian bawah dinding ruang tamu akan dipasang lis kayu, kecuali pada bagian pintu yang lebarnya 1 m. Harga lis kayu Rp20.000 per meter.<br><br>Biaya untuk membeli lis kayu adalah ....",
      opsi: ["Rp340.000", "Rp360.000", "Rp400.000", "Rp320.000"],
      kunci: 0,
      bahas: "Keliling ruang tamu $2 \\times (5 + 4) = 18$ m. Dikurangi pintu 1 m, lis yang diperlukan 17 m. Biaya $17 \\times 20.000 =$ Rp340.000."
    },
    {
      tipe: "pg",
      stimulus: GB.kubus("50 cm", "Akuarium berbentuk kubus"),
      teks: "Akuarium milik Fajar berbentuk kubus seperti gambar. Akuarium itu baru terisi air $\\frac{4}{5}$ bagian.<br><br>Air yang harus ditambahkan agar akuarium penuh adalah ....",
      opsi: ["25 liter", "100 liter", "125 liter", "50 liter"],
      kunci: 0,
      bahas: "Volume akuarium $50 \\times 50 \\times 50 = 125.000$ cm³ $= 125$ liter. Bagian yang kosong $1 - \\frac{4}{5} = \\frac{1}{5}$, yaitu $\\frac{1}{5} \\times 125 = 25$ liter."
    },
    {
      tipe: "pg",
      stimulus: GB.rumah("40 cm", "30 cm", "15 cm", "Papan depan rumah burung"),
      teks: "Pak Darto membuat rumah burung dari papan kayu. Papan bagian depan berbentuk seperti gambar dan akan dicat. Satu kaleng kecil cat cukup untuk mengecat 500 cm².<br><br>Banyak kaleng cat yang diperlukan untuk papan depan adalah ....",
      opsi: ["3 kaleng", "2 kaleng", "4 kaleng", "5 kaleng"],
      kunci: 0,
      bahas: "Luas persegi panjang $40 \\times 30 = 1.200$ cm². Luas segitiga $\\frac{40 \\times 15}{2} = 300$ cm². Luas papan $1.200 + 300 = 1.500$ cm². Banyak kaleng $1.500 : 500 = 3$ kaleng."
    },
    {
      tipe: "pg",
      stimulus: GB.segiBanyak(6, "60 cm", "Permukaan meja berbentuk segi enam beraturan"),
      teks: "Permukaan meja belajar kelompok berbentuk segi enam beraturan seperti gambar. Siswa menempelkan pita hias di sepanjang tepi meja sebanyak 2 putaran.<br><br>Panjang pita hias yang diperlukan adalah ....",
      opsi: ["7,2 m", "3,6 m", "4,8 m", "72 m"],
      kunci: 0,
      bahas: "Keliling meja $6 \\times 60 = 360$ cm. Dua putaran $2 \\times 360 = 720$ cm $= 7{,}2$ m."
    },
    {
      tipe: "pgk",
      stimulus: GB.sudut(120, "120°", "Salah satu sudut pada rangka atap"),
      teks: "Seorang tukang mengukur sudut-sudut pada rangka atap rumah. Ia menemukan sudut sebesar $30^\\circ$, $90^\\circ$, $120^\\circ$ (seperti gambar), dan $180^\\circ$.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Sudut $30^\\circ$ termasuk sudut lancip.", "Sudut $120^\\circ$ termasuk sudut tumpul.", "Sudut $180^\\circ$ termasuk sudut siku-siku.", "Sudut $90^\\circ$ termasuk sudut siku-siku."],
      kunci: [0, 1, 3],
      bahas: "Sudut lancip kurang dari $90^\\circ$, sudut siku-siku tepat $90^\\circ$, sudut tumpul antara $90^\\circ$ dan $180^\\circ$, dan sudut $180^\\circ$ disebut sudut lurus."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus(balokMainan, "Susunan balok mainan Adik"),
      teks: "Adik menyusun balok-balok mainan berbentuk kubus yang sama besar seperti gambar. Ibu melihat susunan itu dari depan.<br><br>Gambar yang dilihat Ibu (tampak depan) adalah ....",
      opsi: [GB.tampak(balokMainan, "depan"), GB.kolom([3, 1, 2]), GB.kolom([1, 2, 2]), GB.tampak(balokMainan, "samping")],
      kunci: 0,
      bahas: "Dari depan terlihat tumpukan tertinggi setiap kolom: kolom kiri 3, tengah 2 (baris belakang), dan kanan 2 (baris belakang)."
    },
    {
      tipe: "bs",
      stimulus: GB.susunKubus(balokMainan, "Susunan balok mainan (angka pada denah = banyak tumpukan)", true),
      teks: "Perhatikan susunan balok mainan Adik dan denahnya!<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Banyak kubus pada susunan itu seluruhnya 9 buah.", kunci: true },
        { teks: "Tumpukan paling tinggi berada di baris depan.", kunci: true },
        { teks: "Banyak kubus di baris belakang lebih sedikit daripada di baris depan.", kunci: false }
      ],
      bahas: "Baris depan $3 + 1 + 0 = 4$ kubus, baris belakang $1 + 2 + 2 = 5$ kubus, jumlah 9 kubus. Tumpukan tertinggi (3 kubus) ada di baris depan. Baris belakang (5) lebih banyak daripada baris depan (4)."
    },
    {
      tipe: "pg",
      teks: "Lomba lari maraton dimulai pukul 05.45. Pelari tercepat mencapai garis finis setelah berlari selama 2 jam 8 menit 30 detik.<br><br>Pelari tercepat mencapai garis finis pada pukul ....",
      opsi: ["07.53 lewat 30 detik", "07.43 lewat 30 detik", "08.53 lewat 30 detik", "07.13 lewat 30 detik"],
      kunci: 0,
      bahas: "$05.45 + 2$ jam $= 07.45$. Ditambah 8 menit 30 detik menjadi pukul 07.53 lewat 30 detik."
    },
    {
      tipe: "pgk",
      teks: "Untuk menghias kelas, siswa membawa empat pita: pita merah 3,2 m, pita biru 285 cm, pita kuning 30 dm, dan pita hijau 3 m 15 cm.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Jumlah panjang keempat pita adalah 12 m.", "Pita merah adalah pita terpanjang.", "Pita biru adalah pita terpendek.", "Selisih panjang pita hijau dan pita kuning adalah 15 cm."],
      kunci: [1, 2, 3],
      bahas: "Ubah ke cm: merah 320, biru 285, kuning 300, hijau 315. Jumlah $1.220$ cm $= 12{,}2$ m, bukan 12 m. Merah terpanjang, biru terpendek. Hijau − kuning $= 15$ cm."
    },
    {
      tipe: "pg",
      teks: "Ibu membeli 3 kg jeruk. Berat setiap jeruk 125 g.<br><br>Banyak jeruk yang dibeli Ibu adalah ....",
      opsi: ["24 buah", "30 buah", "375 buah", "20 buah"],
      kunci: 0,
      bahas: "3 kg $= 3.000$ g. Banyak jeruk $3.000 : 125 = 24$ buah."
    },
    {
      tipe: "pg",
      teks: "Kolam renang umum berisi 450 kL air. Untuk dibersihkan, $\\frac{3}{5}$ bagian air kolam dikuras.<br><br>Sisa air di dalam kolam adalah ....",
      opsi: ["180.000 liter", "270.000 liter", "18.000 liter", "1.800 liter"],
      kunci: 0,
      bahas: "Sisa air $1 - \\frac{3}{5} = \\frac{2}{5}$ bagian, yaitu $\\frac{2}{5} \\times 450 = 180$ kL. Karena 1 kL $= 1.000$ liter, sisa air $180.000$ liter."
    },
    {
      tipe: "pg",
      teks: "Bu Rini membeli 19 roti seharga Rp4.900 per buah dan 31 donat seharga Rp3.100 per buah.<br><br>Dengan membulatkan banyak barang ke puluhan terdekat dan harga ke ribuan terdekat, taksiran uang yang dibayar Bu Rini adalah ....",
      opsi: ["Rp190.000", "Rp200.000", "Rp180.000", "Rp189.000"],
      kunci: 0,
      bahas: "19 ≈ 20, Rp4.900 ≈ Rp5.000, 31 ≈ 30, dan Rp3.100 ≈ Rp3.000. Taksiran $20 \\times 5.000 + 30 \\times 3.000 = 100.000 + 90.000 =$ Rp190.000."
    },
    {
      tipe: "pg",
      teks: "Sebuah pesawat terbang dengan kecepatan 720 km/jam.<br><br>Jarak yang ditempuh pesawat itu setiap menit adalah ....",
      opsi: ["12 km", "72 km", "1,2 km", "120 km"],
      kunci: 0,
      bahas: "1 jam $= 60$ menit. Jarak setiap menit $720 : 60 = 12$ km."
    },

    /* ---------- Data ---------- */
    {
      tipe: "pg",
      stimulus: keluarga,
      teks: "Banyak siswa yang anggota keluarganya lebih dari 4 orang adalah ....",
      opsi: ["12 siswa", "20 siswa", "4 siswa", "8 siswa"],
      kunci: 0,
      bahas: "Lebih dari 4 orang berarti 5, 6, atau 7 orang: $8 + 3 + 1 = 12$ siswa."
    },
    {
      tipe: "bs",
      stimulus: keluarga,
      teks: "Berdasarkan tabel tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Modus banyak anggota keluarga adalah 4 orang.", kunci: true },
        { teks: "Banyak siswa kelas 6A adalah 30 orang.", kunci: true },
        { teks: "Siswa yang anggota keluarganya 3 orang ada 25% dari seluruh siswa.", kunci: false }
      ],
      bahas: "Frekuensi terbesar (12) pada 4 orang, jadi modusnya 4 orang. Jumlah siswa $6 + 12 + 8 + 3 + 1 = 30$. Keluarga 3 orang: $\\frac{6}{30} = 20\\%$, bukan 25%."
    },
    {
      tipe: "pg",
      stimulus: eskrim,
      teks: "Harga satu cup es krim Rp8.000.<br><br>Uang hasil penjualan es krim pada bulan dengan penjualan tertinggi adalah ....",
      opsi: ["Rp2.800.000", "Rp2.400.000", "Rp350.000", "Rp3.200.000"],
      kunci: 0,
      bahas: "Penjualan tertinggi pada bulan Agustus, yaitu 350 cup. Uang hasil penjualan $350 \\times 8.000 =$ Rp2.800.000."
    },
    {
      tipe: "pgk",
      stimulus: eskrim,
      teks: "Berdasarkan diagram tersebut, pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Penjualan es krim tertinggi terjadi pada bulan Agustus.", "Penjualan bulan Juni lebih banyak 100 cup daripada bulan September.", "Setelah bulan Agustus, penjualan es krim terus menurun.", "Penjualan bulan Juli dua kali penjualan bulan Oktober."],
      kunci: [0, 2, 3],
      bahas: "Tertinggi Agustus (350). Juni − September $= 250 - 200 = 50$ cup, bukan 100. Setelah Agustus: 350, 200, 150, terus menurun. Juli $300 = 2 \\times 150$ (Oktober)."
    },
    {
      tipe: "pgk",
      stimulus: keluarga,
      teks: "Sekolah memberikan bantuan perlengkapan sekolah kepada siswa yang anggota keluarganya 6 orang atau lebih.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Siswa yang menerima bantuan ada 4 orang.", "Siswa yang anggota keluarganya 4 orang adalah 40% dari seluruh siswa.", "Lebih dari separuh siswa memiliki anggota keluarga 4 orang atau kurang.", "Siswa yang anggota keluarganya 5 orang dua kali siswa yang anggota keluarganya 6 orang."],
      kunci: [0, 1, 2],
      bahas: "Penerima bantuan: $3 + 1 = 4$ siswa. Keluarga 4 orang $\\frac{12}{30} = 40\\%$. Keluarga 4 orang atau kurang $6 + 12 = 18$ siswa, lebih dari separuh (15). Dua kali 3 adalah 6, bukan 8."
    }
  ]
});
}
