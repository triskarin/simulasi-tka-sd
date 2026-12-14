/* Matematika - SD Sederajat (Paket 4) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah
   Gaya soal cerita kontekstual (beberapa langkah), stimulus bersama untuk beberapa soal. */
{
const koperasi = `<h4>Koperasi Sekolah</h4>
<p>Koperasi SD Harapan Bangsa menjual alat tulis dengan harga berikut.</p>
<table><tr><th>Barang</th><th>Harga satuan</th></tr>
<tr><td>Buku tulis</td><td>Rp4.500</td></tr>
<tr><td>Pensil</td><td>Rp2.000</td></tr>
<tr><td>Penggaris</td><td>Rp3.500</td></tr>
<tr><td>Pulpen</td><td>Rp3.000</td></tr></table>
<p><b>Promo:</b> setiap pembelian 1 lusin buku tulis mendapat potongan 15% dari harga buku tulis tersebut.</p>`;

const kereta = `<h4>Jadwal Kereta</h4>
<p>Ayah sering bepergian dengan kereta dari Stasiun Kota ke Stasiun Pantai. Berikut jadwal dua kereta yang melewati rute itu.</p>
<table><tr><th>Kereta</th><th>Berangkat</th><th>Tiba</th><th>Jarak tempuh</th></tr>
<tr><td>Fajar</td><td>06.45</td><td>08.15</td><td>120 km</td></tr>
<tr><td>Senja</td><td>15.20</td><td>17.50</td><td>225 km</td></tr></table>
<p>Kereta Senja melewati jalur memutar sehingga jaraknya lebih jauh.</p>`;

const tabungan = `<h4>Tabungan Kelas 6</h4>
<p>Kelas 6 mengumpulkan tabungan bersama untuk acara perpisahan. Jumlah tabungan yang terkumpul setiap bulan disajikan dalam diagram batang berikut.</p>
${grafikBatang("Tabungan Kelas 6", [["Jul", 150], ["Agu", 200], ["Sep", 175], ["Okt", 250], ["Nov", 225]], "Ribu rupiah")}`;

const bacaan = `<h4>Gerakan Gemar Membaca</h4>
<p>Selama bulan Oktober, wali kelas 5 mencatat banyak buku cerita yang selesai dibaca setiap siswa. Hasilnya disajikan dalam tabel berikut.</p>
<table><tr><th>Banyak buku</th><th>Banyak siswa</th></tr>
<tr><td>1</td><td>5</td></tr>
<tr><td>2</td><td>9</td></tr>
<tr><td>3</td><td>12</td></tr>
<tr><td>4</td><td>6</td></tr>
<tr><td>5</td><td>3</td></tr></table>`;

const mainan = [[2, 1, 1], [2, 0, 3]];

tambahPaket({
  id: "mtk-sd-4",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 4,
  durasi: 75,
  soal: [
    /* ---------- Bilangan ---------- */
    {
      tipe: "pg",
      teks: "$1\\frac{1}{2} + 0{,}75 \\times 4 - 40\\% = \\dots$",
      opsi: ["$4\\frac{1}{10}$", "$8\\frac{3}{5}$", "$4\\frac{1}{2}$", "$3\\frac{7}{10}$"],
      kunci: 0,
      bahas: "Ubah ke desimal: $1\\frac{1}{2} = 1{,}5$ dan $40\\% = 0{,}4$. Perkalian dulu: $0{,}75 \\times 4 = 3$. Jadi $1{,}5 + 3 - 0{,}4 = 4{,}1 = 4\\frac{1}{10}$."
    },
    {
      tipe: "pg",
      stimulus: koperasi,
      teks: "Rani membeli 1 lusin buku tulis dan 3 pensil di koperasi sekolah. Ia membayar dengan selembar uang Rp100.000.<br><br>Uang kembalian yang diterima Rani adalah ....",
      opsi: ["Rp48.100", "Rp40.000", "Rp46.100", "Rp51.900"],
      kunci: 0,
      bahas: "Harga 1 lusin buku $12 \\times 4.500 = 54.000$. Potongan $15\\% \\times 54.000 = 8.100$, jadi harga buku $45.900$. Harga 3 pensil $3 \\times 2.000 = 6.000$. Total $45.900 + 6.000 = 51.900$. Kembalian $100.000 - 51.900 =$ Rp48.100."
    },
    {
      tipe: "bs",
      stimulus: koperasi,
      teks: "Berdasarkan daftar harga dan promo tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Harga 1 lusin buku tulis setelah potongan adalah Rp45.900.", kunci: true },
        { teks: "Uang Rp20.000 cukup untuk membeli 2 buku tulis, 2 pensil, dan 1 penggaris.", kunci: true },
        { teks: "Membeli 1 pulpen dan 1 penggaris lebih mahal daripada membeli 1 buku tulis dan 1 pensil.", kunci: false }
      ],
      bahas: "Potongan $15\\% \\times 54.000 = 8.100$, harga menjadi Rp45.900. Dua buku, dua pensil, dan satu penggaris $9.000 + 4.000 + 3.500 =$ Rp16.500, cukup dengan Rp20.000. Pulpen + penggaris $= 6.500$ dan buku + pensil $= 6.500$, harganya sama."
    },
    {
      tipe: "pg",
      stimulus: GB.pecahan(10, 4, "Sebatang cokelat (bagian diarsir sudah dimakan)"),
      teks: "Sebatang cokelat terdiri atas 10 kotak yang sama besar. Bagian yang diarsir sudah dimakan Kakak. Sisa cokelat dibagikan sama banyak kepada 3 adiknya.<br><br>Setiap adik mendapat bagian sebesar ... dari sebatang cokelat.",
      opsi: ["$\\frac{1}{5}$", "$\\frac{3}{5}$", "$\\frac{2}{5}$", "$\\frac{1}{3}$"],
      kunci: 0,
      bahas: "Kotak yang tersisa $10 - 4 = 6$ kotak. Setiap adik mendapat $6 : 3 = 2$ kotak, yaitu $\\frac{2}{10} = \\frac{1}{5}$ bagian dari sebatang cokelat."
    },
    {
      tipe: "pg",
      teks: "Panitia lomba 17 Agustus memiliki 48 buku tulis, 60 pensil, dan 84 penghapus. Semua barang akan dikemas menjadi paket hadiah sebanyak-banyaknya dengan isi setiap paket sama.<br><br>Banyak pensil dalam setiap paket hadiah adalah ....",
      opsi: ["5 pensil", "4 pensil", "7 pensil", "12 pensil"],
      kunci: 0,
      bahas: "Banyak paket paling banyak adalah FPB dari 48, 60, dan 84, yaitu 12 paket. Setiap paket berisi $60 : 12 = 5$ pensil."
    },
    {
      tipe: "pg",
      teks: "Ani berenang setiap 4 hari sekali, Beni setiap 6 hari sekali, dan Cici setiap 9 hari sekali. Mereka berenang bersama-sama pada tanggal 1 Juli.<br><br>Mereka akan berenang bersama-sama lagi pada tanggal ....",
      opsi: ["6 Agustus", "5 Agustus", "7 Agustus", "1 Agustus"],
      kunci: 0,
      bahas: "KPK dari 4, 6, dan 9 adalah 36. Bulan Juli ada 31 hari, jadi dari 1 Juli, 30 hari kemudian adalah 31 Juli, dan 6 hari berikutnya adalah 6 Agustus."
    },
    {
      tipe: "pgk",
      teks: "Empat anak berlatih lari pada lintasan sepanjang 1 km. Saat peluit berbunyi, Rina sudah menempuh $\\frac{3}{4}$ lintasan, Sari 0,7 lintasan, Tia 72% lintasan, dan Umi $\\frac{4}{5}$ lintasan.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Umi sudah berlari paling jauh.", "Sari sudah berlari paling dekat.", "Rina sudah berlari lebih jauh daripada Tia.", "Urutan dari yang terjauh adalah Umi, Tia, Rina, Sari."],
      kunci: [0, 1, 2],
      bahas: "Ubah ke desimal: Rina $0{,}75$, Sari $0{,}7$, Tia $0{,}72$, Umi $0{,}8$. Urutan terjauh: Umi, Rina, Tia, Sari. Jadi pernyataan terakhir salah."
    },
    {
      tipe: "pg",
      teks: "Setiap anak di sebuah panti asuhan mendapat $\\frac{2}{3}$ gelas susu setiap pagi. Di panti itu ada 27 anak. Satu kotak susu dapat mengisi 4 gelas penuh.<br><br>Banyak kotak susu paling sedikit yang diperlukan setiap pagi adalah ....",
      opsi: ["5 kotak", "4 kotak", "18 kotak", "7 kotak"],
      kunci: 0,
      bahas: "Susu yang diperlukan $27 \\times \\frac{2}{3} = 18$ gelas. $18 : 4 = 4{,}5$, sehingga 4 kotak belum cukup. Diperlukan 5 kotak."
    },
    {
      tipe: "pg",
      teks: "Kak Rina memiliki $\\frac{3}{4}$ kg cokelat leleh. Cokelat itu dituang sama banyak ke dalam 6 cetakan.<br><br>Berat cokelat di setiap cetakan adalah ....",
      opsi: ["125 g", "180 g", "450 g", "75 g"],
      kunci: 0,
      bahas: "$\\frac{3}{4} : 6 = \\frac{3}{24} = \\frac{1}{8}$ kg. Karena 1 kg $= 1.000$ g, maka $\\frac{1}{8} \\times 1.000 = 125$ g."
    },
    {
      tipe: "bs",
      teks: "Pak Darto memiliki kebun seluas 1.500 m². Sebanyak $\\frac{2}{5}$ bagian kebun ditanami jagung, $\\frac{1}{3}$ bagian ditanami singkong, dan sisanya dibuat kolam ikan.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Bagian kebun yang ditanami jagung dan singkong adalah $\\frac{11}{15}$ bagian.", kunci: true },
        { teks: "Luas kolam ikan adalah 400 m².", kunci: true },
        { teks: "Kebun singkong lebih luas daripada kebun jagung.", kunci: false }
      ],
      bahas: "$\\frac{2}{5} + \\frac{1}{3} = \\frac{6}{15} + \\frac{5}{15} = \\frac{11}{15}$. Kolam $\\frac{4}{15} \\times 1.500 = 400$ m². Jagung $\\frac{2}{5} \\times 1.500 = 600$ m², singkong $\\frac{1}{3} \\times 1.500 = 500$ m², jadi kebun jagung lebih luas."
    },

    /* ---------- Pengukuran dan geometri ---------- */
    {
      tipe: "pg",
      stimulus: kereta,
      teks: "Kecepatan rata-rata Kereta Fajar dari Stasiun Kota ke Stasiun Pantai adalah ....",
      opsi: ["80 km/jam", "90 km/jam", "120 km/jam", "60 km/jam"],
      kunci: 0,
      bahas: "Waktu tempuh 06.45 sampai 08.15 adalah 1 jam 30 menit $= 1{,}5$ jam. Kecepatan $120 : 1{,}5 = 80$ km/jam."
    },
    {
      tipe: "bs",
      stimulus: kereta,
      teks: "Berdasarkan jadwal tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Kereta Senja menempuh perjalanan selama 2 jam 30 menit.", kunci: true },
        { teks: "Kecepatan rata-rata Kereta Senja lebih besar daripada Kereta Fajar.", kunci: true },
        { teks: "Jika Kereta Fajar berangkat terlambat 25 menit dengan kecepatan tetap, kereta tiba pukul 08.30.", kunci: false }
      ],
      bahas: "Kereta Senja 15.20 sampai 17.50 $= 2$ jam 30 menit, kecepatannya $225 : 2{,}5 = 90$ km/jam, lebih besar daripada 80 km/jam. Jika Kereta Fajar terlambat 25 menit, tibanya $08.15 + 25$ menit $= 08.40$, bukan 08.30."
    },
    {
      tipe: "pg",
      stimulus: kereta,
      teks: "Ayah pulang naik Kereta Senja. Setibanya di Stasiun Pantai, Ayah menunggu jemputan selama 15 menit, lalu naik ojek selama 35 menit sampai rumah.<br><br>Ayah tiba di rumah pukul ....",
      opsi: ["18.40", "18.25", "18.30", "18.50"],
      kunci: 0,
      bahas: "Kereta tiba pukul 17.50. Ditambah $15 + 35 = 50$ menit, Ayah tiba pukul 18.40."
    },
    {
      tipe: "pg",
      stimulus: GB.balok(200, 40, 150, "200 cm", "150 cm", "40 cm", "Bak pasir bermain berbentuk balok"),
      teks: "Taman kanak-kanak memiliki bak pasir bermain berbentuk balok seperti gambar. Bak itu diisi pasir sampai $\\frac{3}{4}$ bagian.<br><br>Volume pasir di dalam bak adalah ....",
      opsi: ["900 dm³", "1.200 dm³", "90 dm³", "300 dm³"],
      kunci: 0,
      bahas: "Volume bak $200 \\times 150 \\times 40 = 1.200.000$ cm³ $= 1.200$ dm³. Volume pasir $\\frac{3}{4} \\times 1.200 = 900$ dm³."
    },
    {
      tipe: "pg",
      stimulus: GB.layangLayang("60 cm", "40 cm", "Kerangka layang-layang Doni"),
      teks: "Doni membuat layang-layang dengan ukuran kerangka seperti gambar. Ia akan membuat 5 layang-layang yang sama dan menutup seluruh permukaannya dengan kertas minyak.<br><br>Luas kertas minyak yang diperlukan paling sedikit adalah ....",
      opsi: ["6.000 cm²", "12.000 cm²", "1.200 cm²", "3.000 cm²"],
      kunci: 0,
      bahas: "Luas satu layang-layang $\\frac{60 \\times 40}{2} = 1.200$ cm². Untuk 5 layang-layang $5 \\times 1.200 = 6.000$ cm²."
    },
    {
      tipe: "pg",
      stimulus: GB.segiBanyak(8, "1,5 m", "Lantai gazebo berbentuk segi delapan beraturan"),
      teks: "Lantai sebuah gazebo berbentuk segi delapan beraturan seperti gambar. Di sepanjang tepi lantai akan dipasang lampu hias dengan jarak antarlampu 50 cm.<br><br>Banyak lampu hias yang diperlukan adalah ....",
      opsi: ["24 lampu", "25 lampu", "12 lampu", "16 lampu"],
      kunci: 0,
      bahas: "Keliling $8 \\times 1{,}5 = 12$ m $= 1.200$ cm. Karena lampu dipasang mengelilingi bangun tertutup, banyak lampu $1.200 : 50 = 24$ lampu."
    },
    {
      tipe: "pgk",
      stimulus: GB.segiBanyak(6, "10 cm", "Ubin berbentuk segi enam beraturan"),
      teks: "Bu Wati memasang ubin berbentuk segi enam beraturan di teras rumahnya seperti gambar.<br><br>Pilihlah pernyataan yang benar tentang ubin tersebut! Jawaban benar lebih dari satu.",
      opsi: ["Ubin memiliki 6 sisi yang sama panjang.", "Keliling satu ubin adalah 60 cm.", "Besar setiap sudut ubin adalah $120^\\circ$.", "Ubin memiliki 8 titik sudut."],
      kunci: [0, 1, 2],
      bahas: "Segi enam beraturan memiliki 6 sisi sama panjang dan 6 titik sudut. Keliling $6 \\times 10 = 60$ cm. Jumlah sudutnya $720^\\circ$, sehingga setiap sudut $720^\\circ : 6 = 120^\\circ$."
    },
    {
      tipe: "pg",
      stimulus: GB.sudut(150, "150°", "Kipas kertas yang dibuka"),
      teks: "Laras membuat kipas dari kertas lipat. Ketika dibuka penuh, kipas membentuk sudut seperti gambar. Kipas itu terdiri atas 6 lipatan yang sama besar.<br><br>Besar sudut setiap lipatan adalah ....",
      opsi: ["$25^\\circ$", "$30^\\circ$", "$15^\\circ$", "$20^\\circ$"],
      kunci: 0,
      bahas: "Sudut kipas $150^\\circ$ dibagi 6 lipatan sama besar: $150^\\circ : 6 = 25^\\circ$."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus(mainan, "Susunan kubus mainan di rak"),
      teks: "Nisa menyusun kubus-kubus mainan yang sama besar di atas rak seperti gambar. Adik melihat susunan itu dari sebelah kanan.<br><br>Gambar yang dilihat Adik (tampak samping kanan) adalah ....",
      opsi: [GB.tampak(mainan, "samping"), GB.kolom([2, 2]), GB.tampak(mainan, "depan"), GB.kolom([3, 3])],
      kunci: 0,
      bahas: "Dari samping, yang terlihat adalah tumpukan tertinggi pada setiap baris: baris depan paling tinggi 2 kubus dan baris belakang paling tinggi 3 kubus."
    },
    {
      tipe: "bs",
      stimulus: GB.susunKubus(mainan, "Susunan kubus mainan (angka pada denah = banyak tumpukan)", true),
      teks: "Perhatikan susunan kubus mainan Nisa dan denahnya!<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Banyak kubus pada susunan itu seluruhnya 9 buah.", kunci: true },
        { teks: "Agar menjadi balok penuh berukuran 3 × 2 × 3 kubus, masih diperlukan 9 kubus lagi.", kunci: true },
        { teks: "Tumpukan paling tinggi terdiri atas 2 kubus.", kunci: false }
      ],
      bahas: "Jumlah kubus $2 + 1 + 1 + 2 + 0 + 3 = 9$. Balok $3 \\times 2 \\times 3 = 18$ kubus, jadi kurang $18 - 9 = 9$ kubus. Tumpukan tertinggi terdiri atas 3 kubus."
    },
    {
      tipe: "pg",
      teks: "Pak Joko membeli 3 karung beras yang masing-masing beratnya 25 kg, 15 bungkus gula pasir yang masing-masing 500 g, dan 8 kantong tepung yang masing-masing 250 g.<br><br>Berat seluruh belanjaan Pak Joko adalah ....",
      opsi: ["84,5 kg", "80 kg", "102,5 kg", "77 kg"],
      kunci: 0,
      bahas: "Beras $3 \\times 25 = 75$ kg. Gula $15 \\times 500 = 7.500$ g $= 7{,}5$ kg. Tepung $8 \\times 250 = 2.000$ g $= 2$ kg. Jumlah $75 + 7{,}5 + 2 = 84{,}5$ kg."
    },
    {
      tipe: "pgk",
      teks: "Panitia sepeda santai menyiapkan empat jalur. Panjang jalur 1 adalah 2,4 km, jalur 2 adalah 1.800 m, jalur 3 adalah 26 hm, dan jalur 4 adalah 2.350 m.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Jalur 3 adalah jalur terpanjang.", "Jalur 4 adalah jalur terpendek.", "Selisih panjang jalur 1 dan jalur 4 adalah 5 dam.", "Jumlah panjang jalur 1 dan jalur 2 adalah 42 hm."],
      kunci: [0, 2, 3],
      bahas: "Ubah ke meter: jalur 1 $= 2.400$ m, jalur 2 $= 1.800$ m, jalur 3 $= 2.600$ m, jalur 4 $= 2.350$ m. Terpanjang jalur 3, terpendek jalur 2. Selisih jalur 1 dan 4 $= 50$ m $= 5$ dam. Jalur 1 + jalur 2 $= 4.200$ m $= 42$ hm."
    },
    {
      tipe: "pg",
      teks: "Sebuah galon berisi 19 liter air minum. Dari galon itu sudah dituang 30 gelas air. Setiap gelas berisi 250 mL.<br><br>Sisa air di dalam galon adalah ....",
      opsi: ["11,5 liter", "7,5 liter", "16 liter", "13,5 liter"],
      kunci: 0,
      bahas: "Air yang dituang $30 \\times 250 = 7.500$ mL $= 7{,}5$ liter. Sisa air $19 - 7{,}5 = 11{,}5$ liter."
    },
    {
      tipe: "pg",
      teks: "Penonton pameran buku pada hari Jumat sebanyak 1.268 orang, hari Sabtu 2.437 orang, dan hari Minggu 3.185 orang.<br><br>Dengan membulatkan banyak penonton setiap hari ke ratusan terdekat, taksiran jumlah penonton selama tiga hari adalah ....",
      opsi: ["6.900 orang", "6.800 orang", "7.000 orang", "6.890 orang"],
      kunci: 0,
      bahas: "1.268 ≈ 1.300, 2.437 ≈ 2.400, dan 3.185 ≈ 3.200. Taksiran $1.300 + 2.400 + 3.200 = 6.900$ orang."
    },
    {
      tipe: "pg",
      teks: "Rina membaca novel setebal 280 halaman. Setiap hari ia membaca 20 halaman. Rina mulai membaca pada hari Senin, 2 November.<br><br>Rina selesai membaca novel itu pada hari ....",
      opsi: ["Minggu, 15 November", "Senin, 16 November", "Sabtu, 14 November", "Minggu, 16 November"],
      kunci: 0,
      bahas: "Lama membaca $280 : 20 = 14$ hari. Hari pertama 2 November, jadi hari ke-14 adalah 15 November. Karena 2 November hari Senin, 2 pekan kemudian (16 November) juga hari Senin, sehingga 15 November hari Minggu."
    },

    /* ---------- Data ---------- */
    {
      tipe: "pg",
      stimulus: tabungan,
      teks: "Kenaikan tabungan terbesar dibandingkan bulan sebelumnya terjadi pada bulan ....",
      opsi: ["Oktober", "Agustus", "November", "September"],
      kunci: 0,
      bahas: "Agustus naik $200 - 150 = 50$ ribu, September turun 25 ribu, Oktober naik $250 - 175 = 75$ ribu, November turun 25 ribu. Kenaikan terbesar terjadi pada bulan Oktober."
    },
    {
      tipe: "pgk",
      stimulus: tabungan,
      teks: "Berdasarkan diagram tersebut, pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Jumlah tabungan selama lima bulan adalah Rp1.000.000.", "Tabungan bulan Oktober adalah 25% dari jumlah tabungan lima bulan.", "Tabungan bulan Agustus dua kali tabungan bulan Juli.", "Tabungan bulan November lebih banyak Rp50.000 daripada bulan September."],
      kunci: [0, 1, 3],
      bahas: "Jumlah $150 + 200 + 175 + 250 + 225 = 1.000$ ribu $=$ Rp1.000.000. Oktober $\\frac{250}{1.000} = 25\\%$. Dua kali Juli $= 300$ ribu, bukan 200 ribu. November − September $= 225 - 175 = 50$ ribu."
    },
    {
      tipe: "pg",
      stimulus: bacaan,
      teks: "Banyak siswa yang membaca lebih dari 2 buku cerita adalah ....",
      opsi: ["21 siswa", "12 siswa", "30 siswa", "9 siswa"],
      kunci: 0,
      bahas: "Siswa yang membaca 3, 4, atau 5 buku: $12 + 6 + 3 = 21$ siswa."
    },
    {
      tipe: "bs",
      stimulus: bacaan,
      teks: "Berdasarkan tabel tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Banyak siswa kelas 5 adalah 35 orang.", kunci: true },
        { teks: "Modus data tersebut adalah 3 buku.", kunci: true },
        { teks: "Jumlah buku yang dibaca seluruh siswa adalah 100 buku.", kunci: false }
      ],
      bahas: "Banyak siswa $5 + 9 + 12 + 6 + 3 = 35$. Frekuensi terbesar 12, yaitu pada 3 buku, jadi modusnya 3 buku. Jumlah buku $1 \\times 5 + 2 \\times 9 + 3 \\times 12 + 4 \\times 6 + 5 \\times 3 = 5 + 18 + 36 + 24 + 15 = 98$ buku."
    },
    {
      tipe: "pgk",
      stimulus: bacaan,
      teks: "Wali kelas memberi hadiah pembatas buku kepada siswa yang membaca paling sedikit 4 buku.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Siswa yang mendapat hadiah ada 9 orang.", "Siswa yang membaca kurang dari 3 buku ada 14 orang.", "Siswa yang membaca 3 buku lebih dari sepertiga seluruh siswa.", "Siswa yang membaca 1 buku paling sedikit di antara kelompok lainnya."],
      kunci: [0, 1, 2],
      bahas: "Hadiah: $6 + 3 = 9$ siswa. Kurang dari 3 buku: $5 + 9 = 14$ siswa. Sepertiga dari 35 kurang dari 12, jadi 12 siswa lebih dari sepertiga. Kelompok paling sedikit adalah yang membaca 5 buku (3 siswa), bukan 1 buku."
    }
  ]
});
}
