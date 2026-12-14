/* Matematika - SD Sederajat (Paket 2) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah
   Gaya soal cerita kontekstual (beberapa langkah), stimulus bersama untuk beberapa soal. */
{
const bazar = `<h4>Bazar Kelas 6</h4>
<p>Untuk mengumpulkan dana perpisahan, kelas 6 mengadakan bazar makanan di halaman sekolah. Berikut daftar harga makanan dan minuman yang dijual.</p>
<table><tr><th>Menu</th><th>Harga</th></tr>
<tr><td>Es teh</td><td>Rp3.000 per gelas</td></tr>
<tr><td>Donat</td><td>Rp2.500 per buah</td></tr>
<tr><td>Nasi kuning</td><td>Rp8.000 per bungkus</td></tr>
<tr><td>Pisang goreng</td><td>Rp1.500 per buah</td></tr></table>`;

const kebun = `<h4>Kebun Sekolah</h4>
<p>Kebun SD Melati berbentuk persegi panjang dengan panjang 18 m dan lebar 12 m. Kebun itu dibagi menjadi 6 petak yang sama besar. Petak yang diarsir pada gambar ditanami cabai, sedangkan petak lainnya ditanami sayuran.</p>
${GB.pecahanKotak(2, 3, 2, "Denah kebun (petak diarsir = cabai)")}`;

const lompat = `<h4>Tes Lompat Tali</h4>
<p>Pak Hadi mencatat banyak lompatan tali yang dapat dilakukan 30 siswa kelas 6 dalam 1 menit. Hasilnya disajikan dalam tabel berikut.</p>
<table><tr><th>Banyak lompatan</th><th>60</th><th>70</th><th>80</th><th>90</th><th>100</th></tr>
<tr><th>Banyak siswa</th><td>4</td><td>8</td><td>9</td><td>6</td><td>3</td></tr></table>`;

const sampah = `<h4>Bank Sampah Sekolah</h4>
<p>Selama satu bulan, siswa mengumpulkan sampah yang dapat didaur ulang ke bank sampah sekolah. Hasilnya disajikan dalam diagram batang berikut.</p>
${grafikBatang("Sampah Daur Ulang yang Terkumpul", [["Kertas", 45], ["Plastik", 30], ["Kaleng", 15], ["Kaca", 10]], "Berat (kg)")}`;

const gudang = [[2, 0, 1], [3, 1, 2]];

tambahPaket({
  id: "mtk-sd-2",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 2,
  durasi: 75,
  soal: [
    /* ---------- Bilangan ---------- */
    {
      tipe: "pg",
      teks: "$2\\frac{1}{4} + 40\\% \\times 5 - 1{,}5 = \\dots$",
      opsi: ["$2\\frac{3}{4}$", "$11\\frac{3}{4}$", "$3\\frac{1}{4}$", "$2\\frac{1}{4}$"],
      kunci: 0,
      bahas: "Ubah ke desimal: $2\\frac{1}{4} = 2{,}25$ dan $40\\% = 0{,}4$. Perkalian dulu: $0{,}4 \\times 5 = 2$. Jadi $2{,}25 + 2 - 1{,}5 = 2{,}75 = 2\\frac{3}{4}$."
    },
    {
      tipe: "pg",
      stimulus: bazar,
      teks: "Rina membeli 3 gelas es teh, 4 donat, dan 2 bungkus nasi kuning. Rina membayar dengan selembar uang Rp50.000.<br><br>Uang kembalian yang diterima Rina adalah ....",
      opsi: ["Rp15.000", "Rp35.000", "Rp25.000", "Rp12.500"],
      kunci: 0,
      bahas: "Es teh $3 \\times 3.000 = 9.000$, donat $4 \\times 2.500 = 10.000$, nasi kuning $2 \\times 8.000 = 16.000$. Jumlah Rp35.000. Kembalian $50.000 - 35.000 =$ Rp15.000."
    },
    {
      tipe: "bs",
      stimulus: bazar,
      teks: "Pada akhir bazar, terjual 40 gelas es teh, 60 donat, dan 25 bungkus nasi kuning.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Pendapatan dari penjualan donat adalah Rp150.000.", kunci: true },
        { teks: "Pendapatan dari nasi kuning lebih besar daripada pendapatan dari es teh dan donat digabung.", kunci: false },
        { teks: "Jika modal seluruhnya Rp350.000, keuntungan kelas 6 adalah Rp120.000.", kunci: true }
      ],
      bahas: "Es teh $40 \\times 3.000 = 120.000$, donat $60 \\times 2.500 = 150.000$, nasi kuning $25 \\times 8.000 = 200.000$. Es teh + donat $= 270.000$, lebih besar daripada nasi kuning. Pendapatan total $470.000$, untung $470.000 - 350.000 = 120.000$."
    },
    {
      tipe: "pg",
      stimulus: GB.pecahan(10, 6, "Petak yang diarsir ditanami sayur"),
      teks: "Pak Amir membagi kebunnya menjadi 10 petak yang sama besar. Petak yang ditanami sayur ditunjukkan oleh bagian yang diarsir pada gambar.<br><br>Bagian kebun yang ditanami sayur senilai dengan ....",
      opsi: ["$\\frac{3}{5}$", "$\\frac{2}{3}$", "$\\frac{3}{4}$", "$\\frac{1}{2}$"],
      kunci: 0,
      bahas: "Ada 6 dari 10 petak yang diarsir: $\\frac{6}{10}$. Pembilang dan penyebut dibagi 2: $\\frac{6}{10} = \\frac{3}{5}$."
    },
    {
      tipe: "pg",
      teks: "Ibu membeli $4\\frac{1}{2}$ kg daging. Sebanyak $\\frac{1}{2}$ kg dimasak hari ini. Sisanya dibagi sama banyak ke dalam 8 kantong untuk disimpan di lemari pendingin.<br><br>Berat daging dalam setiap kantong adalah ....",
      opsi: ["$\\frac{1}{2}$ kg", "$\\frac{9}{16}$ kg", "$\\frac{3}{4}$ kg", "$2$ kg"],
      kunci: 0,
      bahas: "Sisa daging $4\\frac{1}{2} - \\frac{1}{2} = 4$ kg. Dibagi 8 kantong: $4 : 8 = \\frac{4}{8} = \\frac{1}{2}$ kg."
    },
    {
      tipe: "pgk",
      teks: "Bu Guru melakukan survei tentang menu sarapan 40 siswa. Hasilnya: $\\frac{3}{8}$ bagian siswa sarapan nasi, 0,25 bagian sarapan roti, 30% sarapan bubur, dan sisanya tidak sarapan.<br><br>Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Siswa yang sarapan nasi ada 15 orang.", "Siswa yang sarapan bubur lebih banyak daripada siswa yang sarapan roti.", "Siswa yang tidak sarapan ada 3 orang.", "Siswa yang sarapan roti ada 25 orang."],
      kunci: [0, 1, 2],
      bahas: "Nasi $\\frac{3}{8} \\times 40 = 15$, roti $0{,}25 \\times 40 = 10$, bubur $30\\% \\times 40 = 12$. Tidak sarapan $40 - 15 - 10 - 12 = 3$ orang. Bubur (12) lebih banyak daripada roti (10)."
    },
    {
      tipe: "pg",
      teks: "Di meja terdapat empat botol minuman dengan isi sebagai berikut.<ul><li>Botol A: $\\frac{3}{4}$ liter</li><li>Botol B: 0,8 liter</li><li>Botol C: 700 mL</li><li>Botol D: 6,5 dL</li></ul>Urutan botol dari yang isinya paling sedikit adalah ....",
      opsi: ["D, C, A, B", "C, D, A, B", "A, C, D, B", "D, A, C, B"],
      kunci: 0,
      bahas: "Ubah ke liter: A $= 0{,}75$, B $= 0{,}8$, C $= 0{,}7$, D $= 0{,}65$. Dari yang paling sedikit: D, C, A, B."
    },
    {
      tipe: "pg",
      teks: "Petugas pemeriksaan gigi datang ke sekolah setiap 6 pekan sekali, sedangkan petugas imunisasi datang setiap 8 pekan sekali. Keduanya datang bersamaan pada pekan ke-1 bulan Januari.<br><br>Dalam satu tahun (52 pekan), keduanya datang bersamaan sebanyak ....",
      opsi: ["3 kali", "2 kali", "4 kali", "6 kali"],
      kunci: 0,
      bahas: "KPK dari 6 dan 8 adalah 24. Keduanya datang bersamaan pada pekan ke-1, ke-25, dan ke-49. Pekan berikutnya (ke-73) sudah lewat 52 pekan. Jadi 3 kali."
    },
    {
      tipe: "pg",
      teks: "Pak Joko memiliki tiga batang kayu dengan panjang 120 cm, 180 cm, dan 210 cm. Ketiga kayu akan dipotong menjadi potongan-potongan yang sama panjang, sepanjang mungkin, dan tanpa sisa.<br><br>Banyak potongan kayu yang diperoleh Pak Joko adalah ....",
      opsi: ["17 potong", "30 potong", "15 potong", "10 potong"],
      kunci: 0,
      bahas: "Panjang potongan = FPB dari 120, 180, dan 210, yaitu 30 cm. Banyak potongan $120 : 30 + 180 : 30 + 210 : 30 = 4 + 6 + 7 = 17$ potong."
    },
    {
      tipe: "pg",
      teks: "Sekolah membeli 18 kardus air mineral. Setiap kardus berisi 24 botol. Semua botol dibagikan sama banyak kepada 6 kelas. Setiap kelas menyimpan 10 botol untuk guru, dan sisanya dibagikan kepada siswa.<br><br>Banyak botol yang dibagikan kepada siswa di setiap kelas adalah ....",
      opsi: ["62 botol", "72 botol", "82 botol", "52 botol"],
      kunci: 0,
      bahas: "Banyak botol $18 \\times 24 = 432$. Setiap kelas $432 : 6 = 72$ botol. Untuk siswa $72 - 10 = 62$ botol."
    },

    /* ---------- Pengukuran dan geometri ---------- */
    {
      tipe: "bs",
      teks: "Kakak berangkat berkemah pada hari Jumat pukul 14.30 dan tiba kembali di rumah pada hari Minggu pukul 11.15.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Kakak pergi berkemah selama 44 jam 45 menit.", kunci: true },
        { teks: "Kakak pergi berkemah lebih dari 2 hari.", kunci: false },
        { teks: "Kakak pergi berkemah selama 2.685 menit.", kunci: true }
      ],
      bahas: "Jumat 14.30 sampai Minggu 14.30 adalah 48 jam. Kakak tiba 3 jam 15 menit lebih awal, jadi $48$ jam $- 3$ jam 15 menit $= 44$ jam 45 menit, kurang dari 2 hari (48 jam). $44 \\times 60 + 45 = 2.685$ menit."
    },
    {
      tipe: "pg",
      teks: "Jarak rumah Dina ke sekolah 6 km. Dina bersepeda dengan kecepatan rata-rata 12 km/jam. Bel sekolah berbunyi pukul 07.00 dan Dina ingin tiba 10 menit sebelum bel berbunyi.<br><br>Dina harus berangkat dari rumah paling lambat pukul ....",
      opsi: ["06.20", "06.30", "06.40", "06.10"],
      kunci: 0,
      bahas: "Waktu tempuh $6 : 12 = \\frac{1}{2}$ jam $= 30$ menit. Dina ingin tiba pukul 06.50, jadi berangkat paling lambat $06.50 - 30$ menit $= 06.20$."
    },
    {
      tipe: "pgk",
      teks: "Sebuah mobil bak terbuka mengangkut 15 karung beras yang masing-masing beratnya 25 kg dan 40 kardus mi instan yang masing-masing beratnya 5.000 g. Batas muatan mobil tersebut 600 kg.<br><br>Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Berat seluruh beras adalah 375 kg.", "Berat seluruh mi instan adalah 200 kg.", "Mobil masih dapat mengangkut 25 kg barang lagi.", "Muatan mobil melebihi batas muatan."],
      kunci: [0, 1, 2],
      bahas: "Beras $15 \\times 25 = 375$ kg. Mi: 5.000 g $= 5$ kg, $40 \\times 5 = 200$ kg. Total $575$ kg, belum melebihi 600 kg, sehingga masih bisa ditambah $600 - 575 = 25$ kg."
    },
    {
      tipe: "pg",
      stimulus: GB.balok(200, 50, 100, "200 cm", "100 cm", "50 cm", "Kolam ikan berbentuk balok"),
      teks: "Kolam ikan di rumah Pak Rahmat berbentuk balok seperti gambar dan terisi penuh air. Untuk membersihkan kolam, $\\frac{1}{4}$ bagian air dibuang.<br><br>Volume air yang tersisa di kolam adalah ....",
      opsi: ["750 liter", "250 liter", "1.000 liter", "500 liter"],
      kunci: 0,
      bahas: "Volume kolam $200 \\times 100 \\times 50 = 1.000.000$ cm³ $= 1.000$ liter. Air dibuang $\\frac{1}{4} \\times 1.000 = 250$ liter. Sisa $1.000 - 250 = 750$ liter."
    },
    {
      tipe: "bs",
      teks: "Dalam lomba lari estafet, setiap regu terdiri atas 4 pelari. Setiap pelari menempuh jarak 1,5 hm.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Setiap pelari menempuh jarak 150 m.", kunci: true },
        { teks: "Jarak total yang ditempuh satu regu adalah 0,6 km.", kunci: true },
        { teks: "Jarak total yang ditempuh satu regu adalah 6.000 cm.", kunci: false }
      ],
      bahas: "1,5 hm $= 150$ m. Satu regu $4 \\times 150 = 600$ m $= 0{,}6$ km $= 60.000$ cm, bukan 6.000 cm."
    },
    {
      tipe: "pg",
      stimulus: GB.rumah("8 m", "5 m", "3 m", "Dinding depan gudang"),
      teks: "Pak Dedi akan mengecat dinding depan gudang yang berbentuk seperti gambar (persegi panjang dan segitiga). Pada dinding itu terdapat pintu berukuran 2 m × 1 m yang tidak dicat. Satu kaleng cat dapat digunakan untuk 10 m².<br><br>Banyak kaleng cat yang diperlukan Pak Dedi adalah ....",
      opsi: ["5 kaleng", "6 kaleng", "4 kaleng", "7 kaleng"],
      kunci: 0,
      bahas: "Luas persegi panjang $8 \\times 5 = 40$ m². Luas segitiga $\\frac{1}{2} \\times 8 \\times 3 = 12$ m². Dikurangi pintu $2 \\times 1 = 2$ m². Luas yang dicat $40 + 12 - 2 = 50$ m², perlu $50 : 10 = 5$ kaleng."
    },
    {
      tipe: "pg",
      stimulus: GB.segiBanyak(5, "?", "Kebun bunga berbentuk segi lima beraturan"),
      teks: "Sebuah kebun bunga berbentuk segi lima beraturan memiliki keliling 45 m. Di setiap sudut kebun dan setiap jarak 3 m di sepanjang tepi kebun dipasang lampu taman.<br><br>Banyak lampu taman yang dipasang adalah ....",
      opsi: ["15 lampu", "5 lampu", "16 lampu", "20 lampu"],
      kunci: 0,
      bahas: "Panjang sisi $45 : 5 = 9$ m, habis dibagi 3, sehingga lampu di sudut termasuk dalam hitungan setiap 3 m. Karena tepi kebun melingkar, banyak lampu $45 : 3 = 15$."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus(gudang, "Tumpukan kardus di gudang"),
      teks: "Kardus-kardus berbentuk kubus yang sama besar ditumpuk di gudang seperti gambar. Sebuah kamera di langit-langit memotret tumpukan itu dari atas.<br><br>Gambar hasil potretan kamera (tampak atas) adalah ....",
      opsi: [GB.tampak(gudang, "atas"), GB.tampak(gudang, "depan"), GB.tampak([[2, 1, 0], [3, 1, 2]], "atas"), GB.kolom([2, 2, 2])],
      kunci: 0,
      bahas: "Dari atas terlihat petak-petak yang berisi kardus. Baris belakang (bagian atas gambar) terisi di ketiga kolom, sedangkan baris depan (bagian bawah gambar) terisi di kolom kiri dan kanan saja."
    },
    {
      tipe: "pgk",
      stimulus: GB.kubus("80 cm", "Bak mandi berbentuk kubus"),
      teks: "Bak mandi di rumah Nina berbentuk kubus dengan panjang rusuk 80 cm seperti gambar.<br><br>Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Volume bak mandi tersebut 512 liter.", "Jika bak diisi setengahnya, air di dalam bak 256 liter.", "Bak dapat diisi penuh dengan 50 ember yang masing-masing berisi 10 liter.", "Volume bak mandi lebih dari 0,5 kL."],
      kunci: [0, 1, 3],
      bahas: "Volume $80 \\times 80 \\times 80 = 512.000$ cm³ $= 512$ liter. Setengahnya 256 liter. 50 ember $\\times 10 = 500$ liter, belum penuh. 0,5 kL $= 500$ liter, jadi 512 liter lebih dari 0,5 kL."
    },
    {
      tipe: "pg",
      stimulus: GB.segitigaSudut("65°", "45°", "Bagian depan atap rumah"),
      teks: "Bagian depan atap rumah Pak Lurah berbentuk segitiga seperti gambar. Dua sudut di bagian bawah atap berukuran $65^\\circ$ dan $45^\\circ$.<br><br>Besar sudut di puncak atap adalah ....",
      opsi: ["70°", "110°", "80°", "60°"],
      kunci: 0,
      bahas: "Jumlah sudut segitiga $180^\\circ$. Sudut puncak $= 180^\\circ - 65^\\circ - 45^\\circ = 70^\\circ$."
    },
    {
      tipe: "pg",
      stimulus: kebun,
      teks: "Luas kebun yang ditanami cabai adalah ....",
      opsi: ["72 m²", "36 m²", "144 m²", "108 m²"],
      kunci: 0,
      bahas: "Luas kebun $18 \\times 12 = 216$ m². Luas satu petak $216 : 6 = 36$ m². Cabai ditanam di 2 petak: $2 \\times 36 = 72$ m²."
    },
    {
      tipe: "bs",
      stimulus: kebun,
      teks: "Berdasarkan teks dan gambar tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Bagian kebun yang ditanami cabai adalah $\\frac{1}{3}$ dari seluruh kebun.", kunci: true },
        { teks: "Keliling kebun adalah 60 m.", kunci: true },
        { teks: "Jika setiap 1 m² tanaman cabai menghasilkan 2 kg cabai, hasil panen cabai seluruhnya 72 kg.", kunci: false }
      ],
      bahas: "Cabai 2 dari 6 petak $= \\frac{2}{6} = \\frac{1}{3}$. Keliling $2 \\times (18 + 12) = 60$ m. Panen cabai $72 \\times 2 = 144$ kg, bukan 72 kg."
    },
    {
      tipe: "pg",
      teks: "Seorang peternak mengemas telur ke dalam 19 kotak. Setiap kotak berisi 48 butir telur.<br><br>Dengan membulatkan setiap bilangan ke puluhan terdekat, taksiran banyak telur seluruhnya adalah ....",
      opsi: ["1.000 butir", "900 butir", "800 butir", "1.200 butir"],
      kunci: 0,
      bahas: "$19 \\approx 20$ dan $48 \\approx 50$. Taksiran $20 \\times 50 = 1.000$ butir (banyak sebenarnya 912 butir)."
    },
    {
      tipe: "pg",
      teks: "Ani akan mengirim sebuah paket melalui kantor pos. Petugas meminta Ani menaksir berat isi paketnya terlebih dahulu.<br><br>Isi paket yang beratnya paling mendekati 1 kg adalah ....",
      opsi: ["satu kantong gula pasir", "sebutir telur ayam", "sebatang pensil", "seekor kambing"],
      kunci: 0,
      bahas: "Satu kantong gula pasir beratnya sekitar 1 kg. Telur sekitar 60 g, pensil sekitar 10 g, dan kambing puluhan kilogram."
    },
    {
      tipe: "pgk",
      teks: "Pada acara Hari Anak, setiap anak di kelas 6 yang berjumlah 32 orang mendapat $\\frac{3}{4}$ gelas susu. Satu gelas penuh berisi 200 mL susu.<br><br>Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Susu yang dibagikan seluruhnya sebanyak 24 gelas penuh.", "Susu yang dibagikan seluruhnya sebanyak 4,8 liter.", "Jika satu kotak susu berisi 1 liter, panitia perlu menyiapkan paling sedikit 5 kotak.", "Setiap anak mendapat 175 mL susu."],
      kunci: [0, 1, 2],
      bahas: "$32 \\times \\frac{3}{4} = 24$ gelas penuh. $24 \\times 200 = 4.800$ mL $= 4{,}8$ liter, sehingga perlu 5 kotak 1 liter. Setiap anak $\\frac{3}{4} \\times 200 = 150$ mL, bukan 175 mL."
    },

    /* ---------- Data ---------- */
    {
      tipe: "pg",
      stimulus: lompat,
      teks: "Modus data banyak lompatan tersebut adalah ....",
      opsi: ["80 lompatan", "9 lompatan", "100 lompatan", "70 lompatan"],
      kunci: 0,
      bahas: "Modus adalah data yang paling sering muncul. Banyak lompatan 80 dilakukan oleh 9 siswa, paling banyak dibandingkan yang lain."
    },
    {
      tipe: "bs",
      stimulus: lompat,
      teks: "Berdasarkan tabel tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Siswa yang melompat lebih dari 80 kali ada 9 orang.", kunci: true },
        { teks: "Siswa yang melompat 70 kali atau kurang ada 12 orang.", kunci: true },
        { teks: "Siswa yang melompat 100 kali ada 20% dari seluruh siswa.", kunci: false }
      ],
      bahas: "Lebih dari 80: $6 + 3 = 9$ orang. 70 kali atau kurang: $4 + 8 = 12$ orang. 100 kali: $\\frac{3}{30} = 10\\%$, bukan 20%."
    },
    {
      tipe: "pg",
      stimulus: lompat,
      teks: "Siswa dinyatakan lulus tes jika melompat paling sedikit 80 kali dalam 1 menit.<br><br>Persentase siswa yang lulus tes adalah ....",
      opsi: ["60%", "30%", "18%", "40%"],
      kunci: 0,
      bahas: "Paling sedikit 80 kali berarti 80, 90, dan 100: $9 + 6 + 3 = 18$ siswa. Persentase $\\frac{18}{30} \\times 100\\% = 60\\%$."
    },
    {
      tipe: "pg",
      stimulus: sampah,
      teks: "Sampah kertas dijual dengan harga Rp2.000 per kg dan sampah plastik Rp3.000 per kg.<br><br>Uang yang diperoleh dari penjualan sampah kertas dan plastik adalah ....",
      opsi: ["Rp180.000", "Rp150.000", "Rp225.000", "Rp75.000"],
      kunci: 0,
      bahas: "Kertas $45 \\times 2.000 = 90.000$. Plastik $30 \\times 3.000 = 90.000$. Jumlah Rp180.000."
    },
    {
      tipe: "pgk",
      stimulus: sampah,
      teks: "Berdasarkan diagram tersebut, pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Sampah kertas adalah 45% dari seluruh sampah.", "Sampah plastik tiga kali sampah kaca.", "Jumlah sampah kaleng dan kaca setengah dari sampah plastik.", "Jumlah seluruh sampah yang terkumpul 100 kg."],
      kunci: [0, 1, 3],
      bahas: "Jumlah sampah $45 + 30 + 15 + 10 = 100$ kg, sehingga kertas $\\frac{45}{100} = 45\\%$. Plastik $30 = 3 \\times 10$ (kaca). Kaleng + kaca $= 25$ kg, bukan setengah dari 30 kg (15 kg)."
    }
  ]
});
}
