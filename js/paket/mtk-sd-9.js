/* Matematika - SD Sederajat (Paket 9) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah
   Gaya soal cerita kontekstual (beberapa langkah), stimulus bersama untuk beberapa soal. */
{
const sembako = `<h4>Toko Sembako Berkah</h4>
<p>Toko Sembako Berkah menjual barang-barang berikut.</p>
<table><tr><th>Barang</th><th>Harga</th></tr>
<tr><td>Beras (karung 5 kg)</td><td>Rp68.000</td></tr>
<tr><td>Minyak goreng (botol 2 liter)</td><td>Rp34.000</td></tr>
<tr><td>Gula pasir</td><td>Rp17.500 per kg</td></tr>
<tr><td>Telur ayam</td><td>Rp28.000 per kg</td></tr></table>
<p><b>Promo:</b> belanja paling sedikit Rp200.000 mendapat potongan 10% dari jumlah belanja.</p>`;

const kemah = `<h4>Jadwal Perkemahan Hari Kedua</h4>
<table><tr><th>Kegiatan</th><th>Waktu</th></tr>
<tr><td>Upacara pagi</td><td>07.00–07.45</td></tr>
<tr><td>Jelajah alam (rute 7,5 km)</td><td>08.00–10.30</td></tr>
<tr><td>Istirahat dan makan</td><td>10.30–11.15</td></tr>
<tr><td>Lomba pionering</td><td>11.15–13.00</td></tr></table>`;

const museum = `<h4>Pengunjung Museum</h4>
<p>Petugas Museum Sejarah Kota mencatat banyak pengunjung selama empat hari dalam piktogram berikut.</p>
${piktogram("Pengunjung Museum Sejarah Kota", [["Sabtu", 5], ["Minggu", 6.5], ["Senin", 2], ["Selasa", 2.5]], "Keterangan: ● = 40 orang, ◐ = 20 orang")}`;

const ikan = `<h4>Hasil Tangkapan Nelayan</h4>
<p>Koperasi nelayan mencatat hasil tangkapan ikan dalam satu hari. Hasilnya disajikan dalam diagram batang berikut.</p>
${grafikBatang("Hasil Tangkapan Ikan", [["Tongkol", 120], ["Cakalang", 90], ["Tenggiri", 60], ["Kembung", 150], ["Teri", 80]], "Berat (kg)")}`;

const kardus = [[1, 1, 0], [2, 3, 1]];

tambahPaket({
  id: "mtk-sd-9",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 9,
  durasi: 75,
  soal: [
    /* ---------- Bilangan ---------- */
    {
      tipe: "pg",
      teks: "$1\\frac{3}{4} \\times 2 - 0{,}8 + 15\\% = \\dots$",
      opsi: ["$2\\frac{17}{20}$", "$2\\frac{11}{20}$", "$3\\frac{3}{20}$", "$2\\frac{3}{4}$"],
      kunci: 0,
      bahas: "Perkalian dulu: $1\\frac{3}{4} \\times 2 = \\frac{7}{4} \\times 2 = \\frac{14}{4} = 3{,}5$. Ubah $15\\% = 0{,}15$. Jadi $3{,}5 - 0{,}8 + 0{,}15 = 2{,}85 = 2\\frac{85}{100} = 2\\frac{17}{20}$."
    },
    {
      tipe: "pg",
      stimulus: sembako,
      teks: "Bu Ida membeli 2 karung beras, 2 botol minyak goreng, dan 2 kg telur ayam.<br><br>Uang yang harus dibayar Bu Ida adalah ....",
      opsi: ["Rp234.000", "Rp260.000", "Rp226.000", "Rp208.000"],
      kunci: 0,
      bahas: "Beras $2 \\times 68.000 = 136.000$, minyak $2 \\times 34.000 = 68.000$, telur $2 \\times 28.000 = 56.000$. Jumlah $260.000$, lebih dari Rp200.000, jadi mendapat potongan $10\\% \\times 260.000 = 26.000$. Bayar $260.000 - 26.000 =$ Rp234.000."
    },
    {
      tipe: "bs",
      stimulus: sembako,
      teks: "Berdasarkan daftar harga dan promo tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Harga $\\frac{1}{2}$ kg gula pasir adalah Rp8.750.", kunci: true },
        { teks: "Pembeli yang hanya membeli 3 karung beras mendapat potongan.", kunci: true },
        { teks: "Harga 1 liter minyak goreng lebih mahal daripada harga 1 kg gula pasir.", kunci: false }
      ],
      bahas: "$\\frac{1}{2} \\times 17.500 = 8.750$. Tiga karung beras $3 \\times 68.000 = 204.000$, lebih dari Rp200.000. Satu liter minyak $34.000 : 2 = 17.000$, lebih murah daripada Rp17.500."
    },
    {
      tipe: "pg",
      stimulus: GB.pecahan(8, 5, "Indikator baterai ponsel (bagian diarsir = terisi)"),
      teks: "Indikator baterai ponsel Kakak terdiri atas 8 bagian yang sama. Bagian yang terisi ditunjukkan oleh bagian yang diarsir. Setelah diisi daya selama 30 menit, baterai bertambah 2 bagian.<br><br>Persentase baterai setelah diisi daya adalah ....",
      opsi: ["87,5%", "62,5%", "70%", "75%"],
      kunci: 0,
      bahas: "Mula-mula terisi 5 bagian, bertambah 2 menjadi 7 bagian dari 8. $\\frac{7}{8} = 0{,}875 = 87{,}5\\%$."
    },
    {
      tipe: "pg",
      teks: "Toko bunga memiliki 36 tangkai mawar dan 48 tangkai tulip. Semua bunga akan dirangkai menjadi buket sebanyak-banyaknya dengan isi setiap buket sama. Setiap buket dijual Rp45.000.<br><br>Uang yang diperoleh jika semua buket terjual adalah ....",
      opsi: ["Rp540.000", "Rp405.000", "Rp630.000", "Rp1.620.000"],
      kunci: 0,
      bahas: "Banyak buket paling banyak adalah FPB dari 36 dan 48, yaitu 12 buket. Uang yang diperoleh $12 \\times 45.000 =$ Rp540.000."
    },
    {
      tipe: "pgk",
      teks: "Pak Pos mengantar surat ke Desa A setiap 3 hari, ke Desa B setiap 4 hari, dan ke Desa C setiap 6 hari. Pada hari Rabu, 3 Juli, Pak Pos mengantar surat ke ketiga desa itu.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Ketiga desa dikunjungi bersamaan lagi 12 hari kemudian.", "Desa A dan Desa B dikunjungi bersamaan setiap 7 hari.", "Ketiga desa dikunjungi bersamaan lagi pada tanggal 15 Juli.", "Ketiga desa dikunjungi bersamaan lagi pada hari Senin."],
      kunci: [0, 2, 3],
      bahas: "KPK dari 3, 4, dan 6 adalah 12, jadi bersamaan lagi 12 hari kemudian, yaitu $3 + 12 = 15$ Juli. $12 = 7 + 5$, jadi Rabu + 5 hari $=$ Senin. Desa A dan B bersamaan setiap KPK(3, 4) $= 12$ hari, bukan 7 hari."
    },
    {
      tipe: "pg",
      teks: "Untuk memasak satu bungkus mi, diperlukan $\\frac{2}{5}$ liter air. Ibu memasak 8 bungkus mi untuk acara keluarga.<br><br>Air yang diperlukan Ibu adalah ....",
      opsi: ["3.200 mL", "3.400 mL", "1.600 mL", "4.000 mL"],
      kunci: 0,
      bahas: "$8 \\times \\frac{2}{5} = \\frac{16}{5} = 3{,}2$ liter. Karena 1 liter $= 1.000$ mL, air yang diperlukan $3.200$ mL."
    },
    {
      tipe: "pg",
      teks: "Selembar kertas karton sudah dipakai $\\frac{3}{5}$ bagian. Sisa karton dibagi sama besar kepada 4 anak.<br><br>Setiap anak mendapat ... bagian dari selembar karton.",
      opsi: ["$\\frac{1}{10}$", "$\\frac{2}{5}$", "$\\frac{1}{5}$", "$\\frac{3}{20}$"],
      kunci: 0,
      bahas: "Sisa karton $1 - \\frac{3}{5} = \\frac{2}{5}$ bagian. Setiap anak mendapat $\\frac{2}{5} : 4 = \\frac{2}{20} = \\frac{1}{10}$ bagian."
    },
    {
      tipe: "bs",
      teks: "Sebuah pabrik sepatu memproduksi 2.350 pasang sepatu setiap hari. Dalam sebulan ada 25 hari kerja. Setiap hari sepatu dikemas dalam kardus yang masing-masing berisi 12 pasang.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Produksi sepatu dalam sebulan adalah 58.750 pasang.", kunci: true },
        { teks: "Setiap hari ada 195 kardus yang terisi penuh.", kunci: true },
        { teks: "Setiap hari ada 15 pasang sepatu yang tidak masuk ke kardus penuh.", kunci: false }
      ],
      bahas: "$25 \\times 2.350 = 58.750$ pasang. $2.350 : 12 = 195$ sisa 10. Jadi ada 195 kardus penuh dan sisa 10 pasang, bukan 15."
    },
    {
      tipe: "pg",
      teks: "Dalam lomba kebersihan kelas, setiap tim mendapat tugas yang sama. Saat waktu habis, Tim A menyelesaikan $\\frac{5}{6}$ tugas, Tim B 0,85 tugas, Tim C 82% tugas, dan Tim D $\\frac{4}{5}$ tugas.<br><br>Urutan tim dari yang menyelesaikan tugas paling banyak adalah ....",
      opsi: ["B, A, C, D", "A, B, C, D", "B, C, A, D", "D, C, A, B"],
      kunci: 0,
      bahas: "Ubah ke desimal: A $\\approx 0{,}833$, B $= 0{,}85$, C $= 0{,}82$, D $= 0{,}8$. Urutan terbesar: B, A, C, D."
    },

    /* ---------- Pengukuran dan geometri ---------- */
    {
      tipe: "pg",
      stimulus: kemah,
      teks: "Regu Rajawali menyelesaikan rute jelajah alam tepat sesuai jadwal.<br><br>Kecepatan rata-rata Regu Rajawali adalah ....",
      opsi: ["3 km/jam", "2,5 km/jam", "7,5 km/jam", "5 km/jam"],
      kunci: 0,
      bahas: "Lama jelajah alam 08.00–10.30 $= 2$ jam 30 menit $= 2{,}5$ jam. Kecepatan $7{,}5 : 2{,}5 = 3$ km/jam."
    },
    {
      tipe: "bs",
      stimulus: kemah,
      teks: "Berdasarkan jadwal tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Lomba pionering berlangsung selama 1 jam 45 menit.", kunci: true },
        { teks: "Waktu dari awal upacara pagi sampai akhir lomba pionering adalah 360 menit.", kunci: true },
        { teks: "Waktu istirahat dan makan adalah 40 menit.", kunci: false }
      ],
      bahas: "11.15–13.00 $= 1$ jam 45 menit. 07.00–13.00 $= 6$ jam $= 360$ menit. 10.30–11.15 $= 45$ menit, bukan 40 menit."
    },
    {
      tipe: "pg",
      stimulus: kemah,
      teks: "Regu Elang memulai jelajah alam tepat pukul 08.00, tetapi hanya mampu berjalan dengan kecepatan rata-rata 2,5 km/jam.<br><br>Regu Elang terlambat dari jadwal selama ....",
      opsi: ["30 menit", "15 menit", "45 menit", "1 jam"],
      kunci: 0,
      bahas: "Waktu tempuh $7{,}5 : 2{,}5 = 3$ jam, sehingga tiba pukul 11.00. Jadwal selesai 10.30, jadi terlambat 30 menit."
    },
    {
      tipe: "pg",
      stimulus: GB.balok(3, 0.8, 2, "3 m", "2 m", "0,8 m", "Bak truk pasir berbentuk balok"),
      teks: "Sebuah truk mengangkut pasir dari tempat penimbunan ke lokasi pembangunan. Ukuran bak truk seperti gambar dan setiap kali angkut bak diisi penuh. Pasir yang harus diangkut 24 m³.<br><br>Banyak pengangkutan yang diperlukan adalah ....",
      opsi: ["5 kali", "4 kali", "6 kali", "8 kali"],
      kunci: 0,
      bahas: "Volume bak $3 \\times 2 \\times 0{,}8 = 4{,}8$ m³. Banyak pengangkutan $24 : 4{,}8 = 5$ kali (karena $5 \\times 4{,}8 = 24$)."
    },
    {
      tipe: "pg",
      stimulus: GB.trapesium("6 m", "10 m", "3 m", "Bagian depan atap rumah"),
      teks: "Bagian depan atap rumah Pak Jaya berbentuk trapesium seperti gambar. Setiap 1 m² atap memerlukan 25 genteng.<br><br>Banyak genteng yang diperlukan untuk bagian depan atap adalah ....",
      opsi: ["600 genteng", "450 genteng", "750 genteng", "1.200 genteng"],
      kunci: 0,
      bahas: "Luas trapesium $\\frac{(6 + 10)}{2} \\times 3 = 8 \\times 3 = 24$ m². Banyak genteng $24 \\times 25 = 600$ genteng."
    },
    {
      tipe: "pg",
      stimulus: GB.bebas([[60, 190], [260, 190], [60, 40]], [[160, 212, "8 m"], [68, 130, "6 m", "start"], [172, 105, "10 m", "start"]], "Taman berbentuk segitiga siku-siku"),
      teks: "Pak Lurah akan memagari taman berbentuk segitiga siku-siku seperti gambar dengan pagar bambu. Harga pagar bambu Rp15.000 per meter.<br><br>Biaya untuk memagari taman adalah ....",
      opsi: ["Rp360.000", "Rp720.000", "Rp240.000", "Rp150.000"],
      kunci: 0,
      bahas: "Keliling taman $8 + 6 + 10 = 24$ m. Biaya $24 \\times 15.000 =$ Rp360.000."
    },
    {
      tipe: "pg",
      stimulus: GB.sudut(35, "35°", "Papan seluncur dan tanah"),
      teks: "Papan seluncur di taman bermain membentuk sudut seperti gambar dengan tanah. Ujung atas papan disangga oleh tiang yang berdiri tegak lurus dengan tanah, sehingga papan, tiang, dan tanah membentuk segitiga.<br><br>Besar sudut antara papan seluncur dan tiang adalah ....",
      opsi: ["$55^\\circ$", "$35^\\circ$", "$145^\\circ$", "$65^\\circ$"],
      kunci: 0,
      bahas: "Tiang tegak lurus tanah membentuk sudut $90^\\circ$. Jumlah sudut segitiga $180^\\circ$, jadi sudut antara papan dan tiang $180^\\circ - 90^\\circ - 35^\\circ = 55^\\circ$."
    },
    {
      tipe: "pgk",
      stimulus: GB.susunKubus(kardus, "Tumpukan kardus (angka pada denah = banyak tumpukan)", true),
      teks: "Petugas gudang menumpuk kardus-kardus berbentuk kubus yang sama besar seperti gambar.<br><br>Pilihlah pernyataan yang benar tentang tumpukan kardus tersebut! Jawaban benar lebih dari satu.",
      opsi: ["Banyak kardus seluruhnya 8 buah.", "Tampak atas tumpukan terdiri atas 6 persegi.", "Tampak depan tumpukan terdiri atas 6 persegi.", "Tampak samping tumpukan terdiri atas 4 persegi."],
      kunci: [0, 2, 3],
      bahas: "Banyak kardus $1 + 1 + 0 + 2 + 3 + 1 = 8$. Tampak atas: petak berisi kardus ada 5, jadi 5 persegi. Tampak depan: tumpukan tertinggi tiap kolom $2, 3, 1$, jadi $6$ persegi. Tampak samping: tumpukan tertinggi tiap baris $1$ dan $3$, jadi $4$ persegi."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus(kardus, "Tumpukan kardus di gudang"),
      teks: "Perhatikan kembali tumpukan kardus tersebut! Mandor melihat tumpukan itu dari atas.<br><br>Gambar yang dilihat mandor (tampak atas) adalah ....",
      opsi: [GB.tampak(kardus, "atas"), GB.tampak([[1, 1, 1], [2, 3, 1]], "atas"), GB.tampak([[0, 1, 1], [2, 3, 1]], "atas"), GB.tampak(kardus, "depan")],
      kunci: 0,
      bahas: "Dari atas terlihat petak yang berisi kardus. Baris belakang (bagian atas gambar) terisi penuh 3 petak, sedangkan baris depan (bagian bawah gambar) kosong di sebelah kanan."
    },
    {
      tipe: "pg",
      teks: "Pembangunan jembatan desa dimulai tanggal 1 Agustus dan direncanakan selesai 20 pekan kemudian.<br><br>Jembatan direncanakan selesai pada tanggal ....",
      opsi: ["19 Desember", "1 Desember", "20 Desember", "19 November"],
      kunci: 0,
      bahas: "20 pekan $= 20 \\times 7 = 140$ hari. Dari 1 Agustus: sampai 31 Agustus 30 hari, 30 September 60 hari, 31 Oktober 91 hari, 30 November 121 hari. Sisa $140 - 121 = 19$ hari, jadi tanggal 19 Desember."
    },
    {
      tipe: "pg",
      teks: "Seorang sopir angkot menempuh 12 km pada pagi hari, 450 dam pada siang hari, dan 3.500 m pada sore hari.<br><br>Jarak yang ditempuh sopir itu seluruhnya adalah ....",
      opsi: ["20 km", "15,95 km", "18,5 km", "21 km"],
      kunci: 0,
      bahas: "450 dam $= 4.500$ m $= 4{,}5$ km dan 3.500 m $= 3{,}5$ km. Jumlah $12 + 4{,}5 + 3{,}5 = 20$ km."
    },
    {
      tipe: "pg",
      teks: "Seekor induk ayam beratnya 2,4 kg. Induk ayam itu memiliki 6 anak ayam yang masing-masing beratnya 350 g. Semua ayam dimasukkan ke dalam satu keranjang untuk ditimbang.<br><br>Berat semua ayam di dalam keranjang adalah ....",
      opsi: ["4,5 kg", "2,75 kg", "23,4 kg", "4,2 kg"],
      kunci: 0,
      bahas: "Berat anak ayam $6 \\times 350 = 2.100$ g $= 2{,}1$ kg. Berat semua ayam $2{,}4 + 2{,}1 = 4{,}5$ kg."
    },
    {
      tipe: "pgk",
      teks: "Di dapur ada empat botol berisi air: botol A 1,5 liter, botol B 600 mL, botol C $\\frac{3}{4}$ liter, dan botol D 25 cL.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Air di botol A dapat mengisi penuh 2 botol C.", "Air di botol B lebih sedikit daripada air di botol C.", "Jumlah air di keempat botol adalah 3 liter.", "Air di botol D sama dengan 250 mL."],
      kunci: [0, 1, 3],
      bahas: "Ubah ke mL: A 1.500, B 600, C 750, D 250. $2 \\times 750 = 1.500$. 600 kurang dari 750. Jumlah $1.500 + 600 + 750 + 250 = 3.100$ mL $= 3{,}1$ liter. 25 cL $= 250$ mL."
    },
    {
      tipe: "pg",
      teks: "Panitia bantuan banjir akan membagikan 1.190 nasi kotak secara merata ke 41 posko pengungsian.<br><br>Dengan membulatkan banyak nasi kotak ke ratusan terdekat dan banyak posko ke puluhan terdekat, taksiran banyak nasi kotak untuk setiap posko adalah ....",
      opsi: ["30 kotak", "25 kotak", "35 kotak", "40 kotak"],
      kunci: 0,
      bahas: "1.190 ≈ 1.200 dan 41 ≈ 40. Taksiran $1.200 : 40 = 30$ kotak."
    },
    {
      tipe: "pg",
      teks: "Kak Dio berangkat dari kota P pukul 08.00 dengan sepeda motor menuju kota Q yang berjarak 100 km. Kecepatan rata-ratanya 40 km/jam. Di tengah jalan ia berhenti mengisi bensin selama 10 menit.<br><br>Kak Dio tiba di kota Q pukul ....",
      opsi: ["10.40", "10.30", "10.50", "10.10"],
      kunci: 0,
      bahas: "Waktu berkendara $100 : 40 = 2{,}5$ jam $= 2$ jam 30 menit. Ditambah 10 menit berhenti, lama perjalanan 2 jam 40 menit. Tiba pukul $08.00 + 2$ jam 40 menit $= 10.40$."
    },

    /* ---------- Data ---------- */
    {
      tipe: "pg",
      stimulus: museum,
      teks: "Harga tiket masuk museum Rp12.000 per orang.<br><br>Uang hasil penjualan tiket pada hari Minggu adalah ....",
      opsi: ["Rp3.120.000", "Rp2.400.000", "Rp780.000", "Rp3.360.000"],
      kunci: 0,
      bahas: "Pengunjung hari Minggu $6 \\times 40 + 20 = 260$ orang. Uang tiket $260 \\times 12.000 =$ Rp3.120.000."
    },
    {
      tipe: "bs",
      stimulus: museum,
      teks: "Berdasarkan piktogram tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Jumlah pengunjung pada hari Sabtu dan Minggu adalah 460 orang.", kunci: true },
        { teks: "Pengunjung hari Minggu lebih dari tiga kali pengunjung hari Senin.", kunci: true },
        { teks: "Jumlah pengunjung selama empat hari adalah 600 orang.", kunci: false }
      ],
      bahas: "Sabtu 200, Minggu 260, Senin 80, Selasa 100. Sabtu + Minggu $= 460$. Tiga kali Senin $= 240$, dan 260 lebih dari itu. Jumlah empat hari $= 640$ orang."
    },
    {
      tipe: "bs",
      stimulus: ikan,
      teks: "Berdasarkan diagram tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Jumlah seluruh hasil tangkapan ikan adalah 500 kg.", kunci: true },
        { teks: "Hasil tangkapan ikan tenggiri adalah 12% dari seluruh hasil tangkapan.", kunci: true },
        { teks: "Hasil tangkapan ikan cakalang setengah dari hasil tangkapan ikan kembung.", kunci: false }
      ],
      bahas: "Jumlah $120 + 90 + 60 + 150 + 80 = 500$ kg. Tenggiri $\\frac{60}{500} = \\frac{12}{100} = 12\\%$. Setengah dari kembung $= 75$ kg, sedangkan cakalang 90 kg."
    },
    {
      tipe: "pgk",
      stimulus: ikan,
      teks: "Pilihlah pernyataan yang benar berdasarkan diagram tersebut! Jawaban benar lebih dari satu.",
      opsi: ["Hasil tangkapan teri lebih banyak 30 kg daripada tenggiri.", "Ikan kembung adalah hasil tangkapan paling banyak.", "Jumlah tangkapan tongkol dan cakalang adalah 210 kg.", "Hasil tangkapan ikan kembung adalah 30% dari seluruh hasil tangkapan."],
      kunci: [1, 2, 3],
      bahas: "Teri − tenggiri $= 80 - 60 = 20$ kg, bukan 30 kg. Kembung paling banyak (150 kg). Tongkol + cakalang $= 120 + 90 = 210$ kg. Kembung $\\frac{150}{500} = 30\\%$."
    },
    {
      tipe: "pgk",
      stimulus: museum,
      teks: "Museum memberikan suvenir gantungan kunci kepada setiap pengunjung pada hari Senin dan Selasa.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Banyak suvenir yang dibagikan adalah 180 buah.", "Pengunjung hari Selasa 20 orang lebih banyak daripada hari Senin.", "Pengunjung hari Sabtu adalah $\\frac{1}{4}$ dari seluruh pengunjung empat hari.", "Jumlah pengunjung hari Senin dan Selasa lebih sedikit daripada pengunjung hari Sabtu."],
      kunci: [0, 1, 3],
      bahas: "Senin 80 + Selasa 100 $= 180$ suvenir. Selasa − Senin $= 20$ orang. $\\frac{1}{4}$ dari 640 adalah 160, sedangkan Sabtu 200 orang. 180 lebih sedikit daripada 200."
    }
  ]
});
}
