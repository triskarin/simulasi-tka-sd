/* Matematika - SD Sederajat (Paket 7) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah
   Gaya soal cerita kontekstual (beberapa langkah), stimulus bersama untuk beberapa soal. */
{
const kebunBinatang = `<h4>Wisata ke Kebun Binatang</h4>
<p>Berikut harga tiket masuk Kebun Binatang Satwa Ceria.</p>
<table><tr><th>Pengunjung</th><th>Harga tiket</th></tr>
<tr><td>Dewasa</td><td>Rp40.000</td></tr>
<tr><td>Anak-anak</td><td>Rp25.000</td></tr></table>
<p><b>Ketentuan:</b> rombongan paling sedikit 20 orang mendapat diskon 20% dari harga tiket. Parkir bus Rp30.000 (tidak didiskon).</p>`;

const sepeda = `<h4>Bersepeda Minggu Pagi</h4>
<p>Raka dan Ayah bersepeda dengan rute Rumah → Taman Kota → Danau → Rumah. Jarak Rumah ke Taman Kota 4,5 km, Taman Kota ke Danau 3 km, dan Danau kembali ke Rumah 6 km.</p>
<p>Mereka berangkat pukul 06.15 dan selalu bersepeda dengan kecepatan rata-rata 15 km/jam. Di danau mereka beristirahat selama 30 menit.</p>`;

const susu = `<h4>Produksi Susu Sapi</h4>
<p>Peternakan Sapi Makmur mencatat banyak susu sapi yang dihasilkan selama empat hari dalam piktogram berikut.</p>
${piktogram("Produksi Susu Sapi", [["Senin", 4], ["Selasa", 3.5], ["Rabu", 5], ["Kamis", 4.5]], "Keterangan: ● = 50 liter, ◐ = 25 liter")}`;

const pinjam = `<h4>Peminjaman Buku Perpustakaan</h4>
<p>Petugas perpustakaan SD Bina Ilmu mencatat banyak buku yang dipinjam siswa selama bulan Agustus menurut jenisnya.</p>
${grafikBatang("Buku yang Dipinjam Bulan Agustus", [["Dongeng", 50], ["Sains", 30], ["Komik", 60], ["Sejarah", 20], ["Biografi", 40]], "Banyak buku")}`;

const tugu = [[1, 1, 1], [1, 3, 1]];

tambahPaket({
  id: "mtk-sd-7",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 7,
  durasi: 75,
  soal: [
    /* ---------- Bilangan ---------- */
    {
      tipe: "pg",
      teks: "$\\frac{5}{8} \\times 4 + 2{,}75 - 120\\% = \\dots$",
      opsi: ["$4\\frac{1}{20}$", "$3\\frac{11}{20}$", "$5\\frac{1}{20}$", "$4\\frac{1}{4}$"],
      kunci: 0,
      bahas: "Perkalian dulu: $\\frac{5}{8} \\times 4 = \\frac{20}{8} = 2{,}5$. Ubah $120\\% = 1{,}2$. Jadi $2{,}5 + 2{,}75 - 1{,}2 = 4{,}05 = 4\\frac{5}{100} = 4\\frac{1}{20}$."
    },
    {
      tipe: "pg",
      stimulus: kebunBinatang,
      teks: "Rombongan SD Mekar terdiri atas 30 siswa dan 4 guru. Mereka datang dengan satu bus.<br><br>Seluruh biaya yang harus dibayar rombongan, termasuk parkir bus, adalah ....",
      opsi: ["Rp758.000", "Rp728.000", "Rp940.000", "Rp788.000"],
      kunci: 0,
      bahas: "Tiket siswa $30 \\times 25.000 = 750.000$, tiket guru $4 \\times 40.000 = 160.000$, jumlah $910.000$. Rombongan 34 orang mendapat diskon $20\\% \\times 910.000 = 182.000$, sehingga menjadi $728.000$. Ditambah parkir: $728.000 + 30.000 =$ Rp758.000."
    },
    {
      tipe: "bs",
      stimulus: kebunBinatang,
      teks: "Keluarga Pak Yusuf yang terdiri atas 2 orang dewasa dan 3 anak berkunjung ke kebun binatang dengan mobil pribadi.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Keluarga Pak Yusuf membayar tiket sebesar Rp155.000.", kunci: true },
        { teks: "Keluarga Pak Yusuf tidak mendapat diskon.", kunci: true },
        { teks: "Jika dua keluarga seperti keluarga Pak Yusuf bergabung menjadi satu rombongan, mereka mendapat diskon.", kunci: false }
      ],
      bahas: "Tiket $2 \\times 40.000 + 3 \\times 25.000 = 80.000 + 75.000 =$ Rp155.000. Keluarga itu hanya 5 orang, jadi tidak mendapat diskon. Dua keluarga $= 10$ orang, masih kurang dari 20 orang."
    },
    {
      tipe: "pg",
      stimulus: GB.pecahanKotak(3, 3, 6, "Kotak kue (sekat diarsir = sudah berisi kue)"),
      teks: "Ibu mengisi kotak kue yang memiliki 9 sekat sama besar. Sekat yang sudah berisi kue ditunjukkan oleh bagian yang diarsir. Kemudian Ibu menambahkan 2 kue lagi, masing-masing ke sekat yang kosong.<br><br>Bagian kotak yang sekarang sudah berisi kue adalah ....",
      opsi: ["$\\frac{8}{9}$", "$\\frac{2}{3}$", "$\\frac{7}{9}$", "$\\frac{1}{9}$"],
      kunci: 0,
      bahas: "Mula-mula terisi 6 sekat. Setelah ditambah 2 kue, terisi $6 + 2 = 8$ sekat dari 9 sekat, yaitu $\\frac{8}{9}$."
    },
    {
      tipe: "pgk",
      teks: "Pak Tono memiliki 24 mangga, 36 jeruk, dan 60 salak. Semua buah akan dimasukkan ke dalam keranjang sebanyak-banyaknya dengan isi setiap keranjang sama.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Banyak keranjang yang diperlukan adalah 12 keranjang.", "Setiap keranjang berisi 4 jeruk.", "Setiap keranjang berisi 5 salak.", "Setiap keranjang berisi 10 buah."],
      kunci: [0, 2, 3],
      bahas: "FPB dari 24, 36, dan 60 adalah 12, jadi ada 12 keranjang. Setiap keranjang berisi $24 : 12 = 2$ mangga, $36 : 12 = 3$ jeruk, dan $60 : 12 = 5$ salak, seluruhnya $2 + 3 + 5 = 10$ buah."
    },
    {
      tipe: "pg",
      teks: "Nenek memasang dua alarm di ponselnya. Alarm minum obat berbunyi setiap 6 jam, sedangkan alarm minum vitamin berbunyi setiap 8 jam. Kedua alarm berbunyi bersamaan pada hari Senin pukul 07.00.<br><br>Kedua alarm berbunyi bersamaan lagi pada ....",
      opsi: ["Selasa pukul 07.00", "Senin pukul 19.00", "Senin pukul 13.00", "Rabu pukul 07.00"],
      kunci: 0,
      bahas: "KPK dari 6 dan 8 adalah 24 jam. 24 jam setelah Senin pukul 07.00 adalah Selasa pukul 07.00."
    },
    {
      tipe: "pg",
      teks: "Setiap hari keluarga Pak Ali memasak $\\frac{3}{4}$ kg beras. Mereka mempunyai persediaan beras 10 kg.<br><br>Sisa persediaan beras setelah 1 pekan adalah ....",
      opsi: ["$4\\frac{3}{4}$ kg", "$5\\frac{1}{4}$ kg", "$3\\frac{1}{4}$ kg", "$9\\frac{1}{4}$ kg"],
      kunci: 0,
      bahas: "1 pekan $= 7$ hari. Beras yang dimasak $7 \\times \\frac{3}{4} = \\frac{21}{4} = 5\\frac{1}{4}$ kg. Sisa $10 - 5\\frac{1}{4} = 4\\frac{3}{4}$ kg."
    },
    {
      tipe: "pg",
      teks: "Ayah membawa $\\frac{9}{10}$ kg daging kurban. Daging itu dibagi sama berat ke dalam 3 kantong untuk tiga tetangga.<br><br>Berat daging di setiap kantong adalah ....",
      opsi: ["300 g", "270 g", "330 g", "600 g"],
      kunci: 0,
      bahas: "$\\frac{9}{10} : 3 = \\frac{3}{10}$ kg. Karena 1 kg $= 1.000$ g, maka $\\frac{3}{10} \\times 1.000 = 300$ g."
    },
    {
      tipe: "bs",
      teks: "Di kelas 5A ada 32 siswa. Sebanyak $\\frac{3}{8}$ dari mereka gemar bola voli, 25% gemar basket, dan sisanya gemar bulu tangkis. Setiap siswa hanya memilih satu olahraga.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Siswa yang gemar bola voli ada 12 orang.", kunci: true },
        { teks: "Siswa yang gemar bulu tangkis ada 12 orang.", kunci: true },
        { teks: "Siswa yang gemar basket lebih banyak daripada siswa yang gemar bulu tangkis.", kunci: false }
      ],
      bahas: "Voli $\\frac{3}{8} \\times 32 = 12$ siswa. Basket $25\\% \\times 32 = 8$ siswa. Bulu tangkis $32 - 12 - 8 = 12$ siswa, lebih banyak daripada basket."
    },
    {
      tipe: "pg",
      teks: "Panitia konser amal menyediakan 1.500 kursi. Kursi disusun di aula sebanyak 24 baris dengan 58 kursi pada setiap baris. Kursi yang tidak muat diletakkan di teras.<br><br>Banyak kursi yang diletakkan di teras adalah ....",
      opsi: ["108 kursi", "92 kursi", "118 kursi", "1.392 kursi"],
      kunci: 0,
      bahas: "Kursi di aula $24 \\times 58 = 1.392$ kursi. Kursi di teras $1.500 - 1.392 = 108$ kursi."
    },

    /* ---------- Pengukuran dan geometri ---------- */
    {
      tipe: "pg",
      stimulus: sepeda,
      teks: "Raka dan Ayah tiba kembali di rumah pukul ....",
      opsi: ["07.39", "07.09", "07.45", "08.09"],
      kunci: 0,
      bahas: "Panjang rute $4{,}5 + 3 + 6 = 13{,}5$ km. Waktu bersepeda $13{,}5 : 15 = 0{,}9$ jam $= 54$ menit. Ditambah istirahat 30 menit menjadi 84 menit $= 1$ jam 24 menit. $06.15 + 1$ jam 24 menit $= 07.39$."
    },
    {
      tipe: "bs",
      stimulus: sepeda,
      teks: "Berdasarkan cerita tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Panjang seluruh rute adalah 135 hm.", kunci: true },
        { teks: "Raka dan Ayah tiba di danau pukul 06.45.", kunci: true },
        { teks: "Perjalanan dari Rumah ke Taman Kota ditempuh dalam 20 menit.", kunci: false }
      ],
      bahas: "13,5 km $= 135$ hm. Rumah sampai danau $4{,}5 + 3 = 7{,}5$ km, ditempuh $7{,}5 : 15 = 0{,}5$ jam $= 30$ menit, tiba pukul 06.45. Rumah ke Taman Kota $4{,}5 : 15 = 0{,}3$ jam $= 18$ menit."
    },
    {
      tipe: "pg",
      stimulus: GB.belahKetupat("Ubin belah ketupat dengan diagonal 30 cm dan 20 cm"),
      teks: "Dinding kamar mandi seluas 3 m² akan ditutup ubin hias berbentuk belah ketupat seperti gambar. Panjang diagonal ubin 30 cm dan 20 cm. Anggap ubin dapat dipasang rapat tanpa sisa.<br><br>Banyak ubin yang diperlukan adalah ....",
      opsi: ["100 ubin", "50 ubin", "200 ubin", "150 ubin"],
      kunci: 0,
      bahas: "Luas satu ubin $\\frac{30 \\times 20}{2} = 300$ cm². 3 m² $= 30.000$ cm². Banyak ubin $30.000 : 300 = 100$ ubin."
    },
    {
      tipe: "pg",
      stimulus: GB.persegiPanjang("12 m", "7 m", "Halaman rumah Pak Bowo"),
      teks: "Pak Bowo akan menanam pohon di sepanjang tepi halaman rumahnya yang berbentuk persegi panjang seperti gambar. Jarak antarpohon 2 m, dan setiap pojok halaman ditanami pohon.<br><br>Banyak pohon yang diperlukan adalah ....",
      opsi: ["19 pohon", "20 pohon", "38 pohon", "18 pohon"],
      kunci: 0,
      bahas: "Keliling halaman $2 \\times (12 + 7) = 38$ m. Karena pohon ditanam mengelilingi halaman, banyak pohon $38 : 2 = 19$ pohon."
    },
    {
      tipe: "pg",
      stimulus: GB.balok(40, 20, 30, "40 cm", "30 cm", "20 cm", "Kardus berbentuk balok"),
      teks: "Sebuah pabrik mengemas kotak susu ke dalam kardus seperti gambar. Setiap kotak susu berbentuk balok dengan ukuran panjang 10 cm, lebar 6 cm, dan tinggi 5 cm. Kotak susu disusun tegak dengan panjangnya searah panjang kardus.<br><br>Banyak kotak susu yang dapat dimasukkan ke dalam satu kardus adalah ....",
      opsi: ["80 kotak", "60 kotak", "120 kotak", "40 kotak"],
      kunci: 0,
      bahas: "Searah panjang muat $40 : 10 = 4$ kotak, searah lebar $30 : 6 = 5$ kotak, dan searah tinggi $20 : 5 = 4$ kotak. Banyak kotak $4 \\times 5 \\times 4 = 80$ kotak."
    },
    {
      tipe: "pgk",
      stimulus: GB.susunKubus(tugu, "Miniatur tugu (angka pada denah = banyak tumpukan)", true),
      teks: "Dina membuat miniatur tugu dari kubus-kubus kayu seperti gambar. Panjang rusuk setiap kubus kayu 10 cm.<br><br>Pilihlah pernyataan yang benar tentang miniatur tugu tersebut! Jawaban benar lebih dari satu.",
      opsi: ["Tinggi miniatur tugu adalah 30 cm.", "Tampak depan miniatur tugu berbentuk persegi panjang.", "Miniatur tugu tersusun dari 8 kubus kayu.", "Volume miniatur tugu adalah 8.000 cm³."],
      kunci: [0, 2, 3],
      bahas: "Tumpukan tertinggi 3 kubus, jadi tingginya $3 \\times 10 = 30$ cm. Banyak kubus $1 + 1 + 1 + 1 + 3 + 1 = 8$. Volume satu kubus $10 \\times 10 \\times 10 = 1.000$ cm³, jadi volume tugu $8 \\times 1.000 = 8.000$ cm³. Tampak depan berbentuk seperti huruf T terbalik (tengahnya lebih tinggi), bukan persegi panjang."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus(tugu, "Miniatur tugu buatan Dina"),
      teks: "Perhatikan kembali miniatur tugu buatan Dina! Ayah melihat miniatur itu dari depan.<br><br>Gambar yang dilihat Ayah (tampak depan) adalah ....",
      opsi: [GB.tampak(tugu, "depan"), GB.kolom([1, 2, 1]), GB.kolom([3, 3, 3]), GB.tampak(tugu, "samping")],
      kunci: 0,
      bahas: "Dari depan terlihat tumpukan tertinggi setiap kolom: kolom kiri 1, tengah 3 (di baris belakang), dan kanan 1."
    },
    {
      tipe: "pg",
      stimulus: GB.sudut(120, "120°", "Layar laptop yang dibuka"),
      teks: "Kakak membuka layar laptop sehingga layar dan papan ketik membentuk sudut seperti gambar. Kakak ingin membuka laptop itu sampai rata dengan meja (membentuk sudut lurus).<br><br>Layar laptop harus dibuka lagi sebesar ....",
      opsi: ["$60^\\circ$", "$30^\\circ$", "$90^\\circ$", "$240^\\circ$"],
      kunci: 0,
      bahas: "Sudut lurus besarnya $180^\\circ$. Layar harus dibuka lagi $180^\\circ - 120^\\circ = 60^\\circ$."
    },
    {
      tipe: "pg",
      teks: "Ibu membuat roti. Adonan didiamkan selama 1 jam 45 menit, lalu dipanggang selama 35 menit, kemudian didinginkan selama 20 menit. Ibu mulai mendiamkan adonan pukul 13.50.<br><br>Roti siap disajikan pukul ....",
      opsi: ["16.30", "16.10", "16.20", "15.30"],
      kunci: 0,
      bahas: "Lama seluruh kegiatan $1$ jam 45 menit $+ 35$ menit $+ 20$ menit $= 2$ jam 40 menit. $13.50 + 2$ jam 40 menit $= 16.30$."
    },
    {
      tipe: "pgk",
      teks: "Saat pemeriksaan kesehatan, tinggi badan empat siswa dicatat sebagai berikut: Andi 1,42 m, Budi 139 cm, Citra 14,5 dm, dan Doni 1 m 40 cm.<br><br>Pilihlah pernyataan yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Andi lebih tinggi daripada Citra.", "Citra adalah siswa paling tinggi.", "Budi adalah siswa paling pendek.", "Selisih tinggi Andi dan Doni adalah 2 cm."],
      kunci: [1, 2, 3],
      bahas: "Ubah ke cm: Andi 142 cm, Budi 139 cm, Citra 145 cm, Doni 140 cm. Citra paling tinggi dan Budi paling pendek. Andi lebih pendek daripada Citra. Selisih Andi dan Doni $142 - 140 = 2$ cm."
    },
    {
      tipe: "pg",
      teks: "Dokter memberi Adik sebotol obat sirup berisi 60 mL. Aturan minumnya 3 kali sehari, setiap kali 2 sendok takar. Satu sendok takar berisi 5 mL.<br><br>Obat sirup itu akan habis dalam waktu ....",
      opsi: ["2 hari", "3 hari", "4 hari", "6 hari"],
      kunci: 0,
      bahas: "Obat yang diminum sehari $3 \\times 2 \\times 5 = 30$ mL. Obat habis dalam $60 : 30 = 2$ hari."
    },
    {
      tipe: "pg",
      teks: "Kakak dan Adik menimbang badan di puskesmas. Berat badan Kakak 32 kg, sedangkan berat badan Adik 18 kg 5 hg.<br><br>Selisih berat badan Kakak dan Adik adalah ....",
      opsi: ["13,5 kg", "14,5 kg", "13,05 kg", "15 kg"],
      kunci: 0,
      bahas: "5 hg $= 500$ g $= 0{,}5$ kg, jadi berat Adik 18,5 kg. Selisih $32 - 18{,}5 = 13{,}5$ kg."
    },
    {
      tipe: "pg",
      teks: "Tabungan Kak Nisa sebesar Rp2.890.000. Ia membeli sepeda seharga Rp1.475.000.<br><br>Dengan membulatkan setiap nilai ke ratusan ribu terdekat, taksiran sisa tabungan Kak Nisa adalah ....",
      opsi: ["Rp1.400.000", "Rp1.500.000", "Rp1.300.000", "Rp1.415.000"],
      kunci: 0,
      bahas: "Rp2.890.000 ≈ Rp2.900.000 dan Rp1.475.000 ≈ Rp1.500.000. Taksiran sisa $2.900.000 - 1.500.000 =$ Rp1.400.000."
    },
    {
      tipe: "bs",
      teks: "Seorang pelari menempuh lomba lari sejauh 10 km dalam waktu 50 menit dengan kecepatan tetap.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Kecepatan pelari itu adalah 12 km/jam.", kunci: true },
        { teks: "Dengan kecepatan yang sama, jarak 3 km ditempuh dalam 15 menit.", kunci: true },
        { teks: "Dengan kecepatan yang sama, dalam 1 jam 30 menit pelari itu menempuh 20 km.", kunci: false }
      ],
      bahas: "50 menit $= \\frac{5}{6}$ jam. Kecepatan $10 : \\frac{5}{6} = 12$ km/jam (atau 10 km dalam 50 menit berarti 1 km tiap 5 menit, 12 km tiap 60 menit). Jarak 3 km ditempuh $3 \\times 5 = 15$ menit. Dalam 1,5 jam ditempuh $1{,}5 \\times 12 = 18$ km."
    },
    {
      tipe: "pg",
      stimulus: GB.bebas([[40, 30], [260, 30], [260, 90], [197, 90], [197, 190], [103, 190], [103, 90], [40, 90]], [[150, 22, "14 m"], [48, 64, "4 m", "start"], [150, 212, "6 m"], [205, 145, "8 m", "start"]], "Denah lantai aula"),
      teks: "Lantai aula sekolah berbentuk seperti gambar. Lantai itu akan dipasangi keramik persegi berukuran 50 cm × 50 cm.<br><br>Banyak keramik yang diperlukan adalah ....",
      opsi: ["416 keramik", "104 keramik", "208 keramik", "448 keramik"],
      kunci: 0,
      bahas: "Luas bagian atas $14 \\times 4 = 56$ m², bagian bawah $6 \\times 8 = 48$ m². Luas lantai $56 + 48 = 104$ m². Satu keramik $0{,}5 \\times 0{,}5 = 0{,}25$ m², jadi 1 m² memerlukan 4 keramik. Banyak keramik $104 \\times 4 = 416$ keramik."
    },

    /* ---------- Data ---------- */
    {
      tipe: "pg",
      stimulus: susu,
      teks: "Susu sapi dijual dengan harga Rp8.000 per liter.<br><br>Pendapatan peternakan dari penjualan susu hari Rabu adalah ....",
      opsi: ["Rp2.000.000", "Rp1.800.000", "Rp400.000", "Rp2.250.000"],
      kunci: 0,
      bahas: "Produksi hari Rabu $5 \\times 50 = 250$ liter. Pendapatan $250 \\times 8.000 =$ Rp2.000.000."
    },
    {
      tipe: "pgk",
      stimulus: susu,
      teks: "Berdasarkan piktogram tersebut, pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Jumlah produksi susu selama empat hari adalah 850 liter.", "Produksi susu hari Rabu dua kali produksi hari Selasa.", "Selisih produksi hari Kamis dan Senin adalah 25 liter.", "Produksi susu paling sedikit terjadi pada hari Selasa."],
      kunci: [0, 2, 3],
      bahas: "Senin 200 L, Selasa 175 L, Rabu 250 L, Kamis 225 L. Jumlah 850 L. Dua kali Selasa $= 350$ L, bukan 250 L. Kamis − Senin $= 25$ L. Paling sedikit hari Selasa."
    },
    {
      tipe: "pg",
      stimulus: pinjam,
      teks: "Persentase buku komik yang dipinjam dari seluruh buku yang dipinjam adalah ....",
      opsi: ["30%", "60%", "25%", "20%"],
      kunci: 0,
      bahas: "Jumlah buku $50 + 30 + 60 + 20 + 40 = 200$. Komik $\\frac{60}{200} = \\frac{30}{100} = 30\\%$."
    },
    {
      tipe: "bs",
      stimulus: pinjam,
      teks: "Berdasarkan diagram tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Jumlah buku dongeng dan sains yang dipinjam adalah 80 buku.", kunci: true },
        { teks: "Jenis buku yang paling banyak dipinjam (modus) adalah komik.", kunci: true },
        { teks: "Banyak buku sejarah yang dipinjam adalah $\\frac{1}{5}$ dari seluruh buku yang dipinjam.", kunci: false }
      ],
      bahas: "Dongeng + sains $= 50 + 30 = 80$. Komik paling banyak (60). Sejarah $\\frac{20}{200} = \\frac{1}{10}$, bukan $\\frac{1}{5}$."
    },
    {
      tipe: "pgk",
      stimulus: pinjam,
      teks: "Pilihlah pernyataan yang benar berdasarkan diagram tersebut! Jawaban benar lebih dari satu.",
      opsi: ["Buku sains adalah buku yang paling sedikit dipinjam.", "Agar sama dengan buku sains, peminjaman buku sejarah harus bertambah 10 buku.", "Buku dongeng lebih banyak dipinjam daripada buku biografi.", "Jumlah buku komik dan sejarah yang dipinjam adalah 40% dari seluruh buku."],
      kunci: [1, 2, 3],
      bahas: "Yang paling sedikit adalah sejarah (20), bukan sains. Sains − sejarah $= 30 - 20 = 10$. Dongeng (50) lebih banyak daripada biografi (40). Komik + sejarah $= 80$, dan $\\frac{80}{200} = 40\\%$."
    }
  ]
});
}
