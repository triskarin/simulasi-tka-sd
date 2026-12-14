/* Matematika - SD Sederajat (Paket 1) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah
   Gaya soal cerita kontekstual (beberapa langkah), stimulus bersama untuk beberapa soal. */
{
const lapangan = `<h4>Lapangan Sekolah</h4>
<p>SD Tunas Bangsa memiliki lapangan berbentuk persegi panjang dengan panjang 40 m dan lebar 25 m. Di salah satu sudut lapangan terdapat kolam ikan berbentuk persegi dengan panjang sisi 5 m. Setiap Jumat pagi, siswa berolahraga dengan berlari mengelilingi tepi lapangan.</p>
${GB.persegiPanjang("40 m", "25 m", "Lapangan SD Tunas Bangsa")}`;

const pinjam = `<h4>Peminjaman Buku Perpustakaan Kelas 6</h4>
<p>Bu Wulan mencatat banyak buku yang dipinjam siswa kelas 6 selama satu pekan. Hasilnya disajikan dalam diagram batang berikut.</p>
${grafikBatang("Buku yang Dipinjam Siswa Kelas 6", [["Senin", 24], ["Selasa", 18], ["Rabu", 30], ["Kamis", 12], ["Jumat", 36]], "Banyak buku")}`;

const tanam = `<h4>Gerakan Menanam Pohon</h4>
<p>Dalam rangka Hari Lingkungan Hidup, siswa kelas 6 dibagi menjadi empat kelompok untuk menanam bibit pohon di sekitar sekolah. Banyak bibit yang ditanam setiap kelompok disajikan dalam piktogram berikut.</p>
${piktogram("Bibit Pohon yang Ditanam", [["Kelompok A", 3], ["Kelompok B", 4.5], ["Kelompok C", 2.5], ["Kelompok D", 5]], "Keterangan: ● = 4 bibit, ◐ = 2 bibit")}`;

const petunjuk = `<h4>Papan Petunjuk Taman Wisata</h4>
<p>Setelah melewati pintu masuk, Sinta melihat papan petunjuk berikut.</p>
<table><tr><th>Tujuan</th><th>Jarak dari papan petunjuk</th></tr>
<tr><td>Kolam ikan</td><td>250 m</td></tr>
<tr><td>Kebun bunga</td><td>1,2 km</td></tr>
<tr><td>Taman bermain</td><td>85 dam</td></tr></table>`;

const susun = [[1, 2, 1], [2, 3, 1]];

tambahPaket({
  id: "mtk-sd-1",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 1,
  durasi: 75,
  soal: [
    /* ---------- Bilangan ---------- */
    {
      tipe: "pg",
      teks: "$75\\% + 1\\frac{1}{2} - 0{,}25 \\times 2 = \\dots$",
      opsi: ["$1\\frac{3}{4}$", "$4$", "$1\\frac{1}{4}$", "$2\\frac{1}{4}$"],
      kunci: 0,
      bahas: "Ubah ke desimal: $75\\% = 0{,}75$ dan $1\\frac{1}{2} = 1{,}5$. Kerjakan perkalian dulu: $0{,}25 \\times 2 = 0{,}5$. Jadi $0{,}75 + 1{,}5 - 0{,}5 = 1{,}75 = 1\\frac{3}{4}$."
    },
    {
      tipe: "pg",
      teks: "Menjelang kenaikan kelas, Toko Sepatu Ceria memberikan diskon 20% untuk semua sepatu. Harga sepatu A Rp150.000, sedangkan harga sepatu B adalah $\\frac{4}{5}$ dari harga sepatu A.<br><br>Dina membeli sepatu A dan sepatu B. Uang yang harus dibayar Dina setelah diskon adalah ....",
      opsi: ["Rp216.000", "Rp270.000", "Rp240.000", "Rp186.000"],
      kunci: 0,
      bahas: "Harga sepatu B $= \\frac{4}{5} \\times 150.000 = 120.000$. Jumlah harga $150.000 + 120.000 = 270.000$. Diskon $20\\% \\times 270.000 = 54.000$. Uang yang dibayar $270.000 - 54.000 =$ Rp216.000."
    },
    {
      tipe: "bs",
      teks: "Bu Sari membuat 6 toples kue kering. Setiap toples berisi $1\\frac{1}{4}$ kg kue. Seluruh kue akan dibagikan sama rata kepada 5 panti asuhan.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Berat seluruh kue buatan Bu Sari adalah $7\\frac{1}{2}$ kg.", kunci: true },
        { teks: "Setiap panti asuhan menerima $1\\frac{1}{2}$ kg kue.", kunci: true },
        { teks: "Jika satu panti asuhan mendapat tambahan 750 g kue, panti asuhan itu menerima tepat 2 kg kue.", kunci: false }
      ],
      bahas: "Berat seluruh kue $6 \\times 1\\frac{1}{4} = 6 \\times \\frac{5}{4} = \\frac{30}{4} = 7\\frac{1}{2}$ kg. Setiap panti $7\\frac{1}{2} : 5 = \\frac{15}{2} \\times \\frac{1}{5} = 1\\frac{1}{2}$ kg. Ditambah 750 g $= 0{,}75$ kg menjadi $1{,}5 + 0{,}75 = 2{,}25$ kg, bukan 2 kg."
    },
    {
      tipe: "pg",
      stimulus: GB.dadu(5, 3, 1, "Dadu hasil lemparan Rafi"),
      teks: "Rafi dan Bima bermain ular tangga. Pada dadu yang mereka gunakan, jumlah mata dadu pada dua sisi yang berhadapan selalu 7. Gambar di samping menunjukkan dadu hasil lemparan Rafi.<br><br>Jumlah mata dadu pada sisi bawah dan sisi belakang dadu tersebut adalah ....",
      opsi: ["6", "8", "9", "5"],
      kunci: 0,
      bahas: "Sisi atas 5, depan 3, kanan 1. Sisi bawah berhadapan dengan atas: $7 - 5 = 2$. Sisi belakang berhadapan dengan depan: $7 - 3 = 4$. Jumlahnya $2 + 4 = 6$."
    },
    {
      tipe: "pgk",
      teks: "Menjelang Ramadan, kelas 6 menyiapkan paket sembako untuk warga sekitar sekolah. Setiap paket berisi 2 kg beras, 3 bungkus gula pasir yang masing-masing beratnya 5 hg, dan 4 bungkus teh yang masing-masing beratnya 25 g.<br><br>Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Berat satu paket sembako adalah 3,6 kg.", "Berat gula pasir dalam satu paket lebih dari 1 kg.", "Berat beras lebih ringan daripada berat gula pasir dan teh jika digabung.", "Berat teh dalam satu paket sama dengan 1 hg."],
      kunci: [0, 1, 3],
      bahas: "Beras 2.000 g, gula $3 \\times 500 = 1.500$ g, teh $4 \\times 25 = 100$ g. Total $3.600$ g $= 3{,}6$ kg. Gula 1,5 kg (lebih dari 1 kg). Gula + teh $= 1.600$ g, lebih ringan daripada beras 2.000 g. Teh 100 g = 1 hg."
    },
    {
      tipe: "pg",
      stimulus: GB.pecahanKotak(3, 4, 8, "Bagian yang diarsir = potongan yang sudah dimakan"),
      teks: "Kak Nia memotong sebuah martabak berbentuk persegi panjang menjadi 12 potong yang sama besar. Potongan yang sudah dimakan ditunjukkan oleh bagian yang diarsir pada gambar.<br><br>Bagian martabak yang sudah dimakan senilai dengan ....",
      opsi: ["$\\frac{2}{3}$", "$\\frac{3}{4}$", "$\\frac{1}{3}$", "$\\frac{8}{10}$"],
      kunci: 0,
      bahas: "Ada 8 potong diarsir dari 12 potong: $\\frac{8}{12}$. Pembilang dan penyebut dibagi 4: $\\frac{8}{12} = \\frac{2}{3}$."
    },
    {
      tipe: "pg",
      teks: "Empat anak mengikuti kegiatan jalan sehat sejauh 2 km. Hingga pukul 07.30, jarak yang sudah mereka tempuh sebagai berikut.<ul><li>Andi: 0,7 bagian dari seluruh jarak.</li><li>Beni: 65% dari seluruh jarak.</li><li>Citra: $\\frac{3}{5}$ bagian dari seluruh jarak.</li><li>Dika: 1,3 km.</li></ul>Dua anak yang sudah menempuh jarak sama jauh adalah ....",
      opsi: ["Beni dan Dika", "Andi dan Beni", "Citra dan Dika", "Andi dan Citra"],
      kunci: 0,
      bahas: "Andi $0{,}7 \\times 2 = 1{,}4$ km. Beni $65\\% \\times 2 = 1{,}3$ km. Citra $\\frac{3}{5} \\times 2 = 1{,}2$ km. Dika 1,3 km. Jadi Beni dan Dika sama jauh."
    },
    {
      tipe: "pg",
      teks: "Di taman kota terdapat tiga alat penyiram otomatis. Penyiram A menyala setiap 15 menit, penyiram B setiap 20 menit, dan penyiram C setiap 30 menit. Ketiganya menyala bersamaan pada pukul 07.10.<br><br>Ketiga penyiram akan menyala bersamaan untuk <b>kedua kalinya</b> setelah pukul 07.10 pada pukul ....",
      opsi: ["09.10", "08.10", "08.40", "10.10"],
      kunci: 0,
      bahas: "KPK dari 15, 20, dan 30 adalah 60 menit. Menyala bersamaan lagi pukul 08.10 (pertama) dan 09.10 (kedua)."
    },
    {
      tipe: "pg",
      teks: "Panitia lomba 17 Agustus menyiapkan 48 pensil, 72 buku tulis, dan 120 penghapus. Semua barang akan dimasukkan ke dalam paket hadiah sebanyak-banyaknya dengan isi yang sama.<br><br>Isi setiap paket hadiah adalah ....",
      opsi: ["2 pensil, 3 buku tulis, dan 5 penghapus", "4 pensil, 6 buku tulis, dan 10 penghapus", "3 pensil, 4 buku tulis, dan 6 penghapus", "2 pensil, 3 buku tulis, dan 4 penghapus"],
      kunci: 0,
      bahas: "Banyak paket = FPB dari 48, 72, dan 120, yaitu 24 paket. Isi setiap paket: $48 : 24 = 2$ pensil, $72 : 24 = 3$ buku, $120 : 24 = 5$ penghapus."
    },
    {
      tipe: "pg",
      teks: "Ibu memiliki pita sepanjang 5 m. Pita itu dipotong-potong untuk menghias kado dengan panjang setiap potongan 35 cm. Ibu membuat potongan sebanyak mungkin.<br><br>Sisa pita yang tidak terpakai adalah ....",
      opsi: ["10 cm", "15 cm", "20 cm", "5 cm"],
      kunci: 0,
      bahas: "5 m $= 500$ cm. $500 : 35 = 14$ sisa 10, karena $14 \\times 35 = 490$. Sisa pita $500 - 490 = 10$ cm."
    },

    /* ---------- Pengukuran dan geometri ---------- */
    {
      tipe: "bs",
      teks: "Hari ini hari Selasa, tanggal 3 Maret. Sekolah Rani akan mengadakan pameran karya siswa pada tanggal 20 April tahun yang sama.<br><br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut terkait pameran tersebut!",
      pernyataan: [
        { teks: "Pameran diadakan 48 hari lagi.", kunci: true },
        { teks: "Pameran diadakan 6 pekan 6 hari lagi.", kunci: true },
        { teks: "Pameran diadakan pada hari Rabu.", kunci: false }
      ],
      bahas: "Dari 3 Maret ke 31 Maret ada 28 hari, ditambah 20 hari di bulan April, jadi 48 hari. $48 = 6 \\times 7 + 6$, yaitu 6 pekan 6 hari. 6 pekan setelah Selasa jatuh pada Selasa lagi, lalu 6 hari kemudian adalah hari Senin, bukan Rabu."
    },
    {
      tipe: "pg",
      teks: "Keluarga Rudi berlibur dari Surabaya ke Malang yang berjarak 180 km. Mobil melaju dengan kecepatan rata-rata 60 km/jam. Mereka berangkat pukul 06.30. Di perjalanan, mereka beristirahat 2 kali, masing-masing selama 20 menit.<br><br>Keluarga Rudi tiba di Malang pukul ....",
      opsi: ["10.10", "09.30", "09.50", "10.30"],
      kunci: 0,
      bahas: "Waktu mengemudi $180 : 60 = 3$ jam. Istirahat $2 \\times 20 = 40$ menit. Tiba pukul $06.30 + 3$ jam 40 menit $= 10.10$."
    },
    {
      tipe: "pgk",
      teks: "Pak Tono memiliki sebuah drum berisi 1,2 hL minyak goreng. Minyak itu akan dituang ke dalam beberapa jeriken yang masing-masing dapat menampung 15 liter.<br><br>Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Isi drum tersebut adalah 120 liter.", "Diperlukan 8 jeriken agar semua minyak tertampung.", "Jika 25 dL minyak tumpah, sisa minyak dalam drum 95 liter.", "Isi drum tersebut sama dengan 1.200 dL."],
      kunci: [0, 1, 3],
      bahas: "1,2 hL $= 120$ L $= 1.200$ dL. Banyak jeriken $120 : 15 = 8$. 25 dL $= 2{,}5$ L, sehingga sisa minyak $120 - 2{,}5 = 117{,}5$ L, bukan 95 L."
    },
    {
      tipe: "pgk",
      teks: "Doni ingin menyusun tepat 72 kubus satuan (kubus dengan rusuk 1 cm) menjadi sebuah balok utuh tanpa sisa dan tanpa rongga.<br><br>Ukuran balok yang dapat dibuat Doni adalah .... Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["6 cm × 4 cm × 3 cm", "8 cm × 3 cm × 3 cm", "9 cm × 4 cm × 2 cm", "6 cm × 6 cm × 3 cm"],
      kunci: [0, 1, 2],
      bahas: "Volume balok harus 72 cm³. $6 \\times 4 \\times 3 = 72$, $8 \\times 3 \\times 3 = 72$, $9 \\times 4 \\times 2 = 72$. Sedangkan $6 \\times 6 \\times 3 = 108$."
    },
    {
      tipe: "bs",
      stimulus: petunjuk,
      teks: "Berdasarkan papan petunjuk tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Jarak taman bermain dari papan petunjuk adalah 850 m.", kunci: true },
        { teks: "Kebun bunga lebih dekat daripada taman bermain.", kunci: false },
        { teks: "Jika Sinta pergi ke kolam ikan lalu kembali ke papan petunjuk, ia berjalan sejauh 5.000 dm.", kunci: true }
      ],
      bahas: "85 dam $= 850$ m. Kebun bunga 1,2 km $= 1.200$ m, lebih jauh daripada taman bermain. Pergi-pulang ke kolam ikan $2 \\times 250 = 500$ m $= 5.000$ dm."
    },
    {
      tipe: "pg",
      stimulus: GB.bebas([[40, 30], [140, 30], [140, 110], [260, 110], [260, 190], [40, 190]], [[90, 22, "5 m"], [48, 115, "8 m", "start"], [150, 212, "11 m"], [252, 155, "4 m", "end"]], "Denah lantai ruang serbaguna"),
      teks: "Lantai ruang serbaguna sekolah berbentuk seperti gambar. Seluruh lantai akan ditutup karpet dengan harga Rp50.000 per m².<br><br>Biaya yang diperlukan untuk membeli karpet adalah ....",
      opsi: ["Rp3.200.000", "Rp4.400.000", "Rp2.200.000", "Rp1.900.000"],
      kunci: 0,
      bahas: "Bagi menjadi dua persegi panjang. Bagian bawah $11 \\times 4 = 44$ m². Bagian atas $5 \\times (8 - 4) = 20$ m². Luas $= 64$ m². Biaya $64 \\times 50.000 =$ Rp3.200.000."
    },
    {
      tipe: "pg",
      stimulus: GB.segiBanyak(6, "12 m", "Taman berbentuk segi enam beraturan"),
      teks: "Sebuah taman berbentuk segi enam beraturan seperti gambar akan dipagari kawat sebanyak 3 lapis mengelilingi taman. Kawat dijual dalam gulungan, setiap gulung panjangnya 50 m.<br><br>Banyak gulung kawat paling sedikit yang harus dibeli adalah ....",
      opsi: ["5 gulung", "4 gulung", "6 gulung", "3 gulung"],
      kunci: 0,
      bahas: "Keliling taman $6 \\times 12 = 72$ m. Tiga lapis $3 \\times 72 = 216$ m. Empat gulung hanya 200 m (kurang), jadi perlu 5 gulung (250 m)."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus(susun, "Susunan kubus mainan Adik"),
      teks: "Adik menyusun kubus-kubus mainan yang sama besar di atas meja seperti gambar. Kakak melihat susunan itu dari sebelah kanan.<br><br>Gambar yang dilihat Kakak (tampak samping kanan) adalah ....",
      opsi: [GB.tampak(susun, "samping"), GB.kolom([3, 2]), GB.tampak(susun, "depan"), GB.kolom([2, 2])],
      kunci: 0,
      bahas: "Dari kanan, baris depan terlihat di sebelah kiri dan baris belakang di sebelah kanan. Tumpukan tertinggi baris depan 2 kubus, baris belakang 3 kubus."
    },
    {
      tipe: "pg",
      stimulus: GB.balok(60, 40, 30, "60 cm", "30 cm", "40 cm", "Akuarium berbentuk balok"),
      teks: "Akuarium milik Bayu berbentuk balok seperti gambar. Mula-mula akuarium diisi air $\\frac{3}{4}$ bagian. Kemudian Bayu menambahkan 6 liter air lagi.<br><br>Volume air dalam akuarium sekarang adalah ....",
      opsi: ["60 liter", "54 liter", "66 liter", "78 liter"],
      kunci: 0,
      bahas: "Volume akuarium $60 \\times 30 \\times 40 = 72.000$ cm³ $= 72$ liter. $\\frac{3}{4} \\times 72 = 54$ liter. Ditambah 6 liter menjadi 60 liter."
    },
    {
      tipe: "pg",
      teks: "Rani mulai belajar pukul 04.00 sore dan belajar selama 1 jam.<br><br>Besar sudut terkecil yang dibentuk jarum panjang dan jarum pendek jam ketika Rani selesai belajar adalah ....",
      opsi: ["150°", "120°", "90°", "180°"],
      kunci: 0,
      bahas: "Rani selesai pukul 05.00. Jarum pendek di angka 5 dan jarum panjang di angka 12, berjarak 5 angka. Setiap angka $30^\\circ$, jadi $5 \\times 30^\\circ = 150^\\circ$."
    },
    {
      tipe: "pg",
      stimulus: lapangan,
      teks: "Pak Kebun akan menanam rumput di seluruh lapangan, kecuali bagian kolam ikan.<br><br>Luas lapangan yang akan ditanami rumput adalah ....",
      opsi: ["975 m²", "1.000 m²", "950 m²", "130 m²"],
      kunci: 0,
      bahas: "Luas lapangan $40 \\times 25 = 1.000$ m². Luas kolam $5 \\times 5 = 25$ m². Luas rumput $1.000 - 25 = 975$ m²."
    },
    {
      tipe: "pgk",
      stimulus: lapangan,
      teks: "Berdasarkan teks tersebut, pilihlah pernyataan yang benar tentang kegiatan lari mengelilingi tepi lapangan! Jawaban benar lebih dari satu.",
      opsi: ["Panjang satu putaran adalah 130 m.", "Jarak 4 putaran lebih dari 0,5 km.", "Untuk menempuh 1,3 km diperlukan 10 putaran.", "Jarak 3 putaran lebih dari 0,4 km."],
      kunci: [0, 1, 2],
      bahas: "Keliling lapangan $2 \\times (40 + 25) = 130$ m. 4 putaran $= 520$ m, lebih dari 500 m. 1,3 km $= 1.300$ m $= 10 \\times 130$ m. 3 putaran $= 390$ m, kurang dari 400 m."
    },
    {
      tipe: "pg",
      teks: "Ibu berbelanja di pasar swalayan. Ibu membeli beras seharga Rp58.900, minyak goreng Rp31.200, dan telur Rp29.750.<br><br>Dengan membulatkan setiap harga ke ribuan terdekat, taksiran jumlah belanja Ibu adalah ....",
      opsi: ["Rp120.000", "Rp119.000", "Rp110.000", "Rp130.000"],
      kunci: 0,
      bahas: "Rp58.900 ≈ Rp59.000, Rp31.200 ≈ Rp31.000, Rp29.750 ≈ Rp30.000. Taksiran $59.000 + 31.000 + 30.000 =$ Rp120.000."
    },
    {
      tipe: "pg",
      stimulus: GB.penggaris(3, 8.5, "krayon", "Krayon di atas penggaris (cm)"),
      teks: "Rina mengukur panjang krayon dengan penggaris. Karena ujung penggarisnya patah, Rina tidak meletakkan krayon mulai dari angka 0, seperti pada gambar.<br><br>Panjang krayon tersebut adalah ....",
      opsi: ["8,5 cm", "11,5 cm", "8 cm", "3 cm"],
      kunci: 0,
      bahas: "Ujung kiri krayon di angka 3 dan ujung kanannya di angka 11,5. Panjang krayon $11{,}5 - 3 = 8{,}5$ cm."
    },
    {
      tipe: "pgk",
      teks: "Pak Bakri memiliki lahan seluas 2,4 hektare. Sebanyak $\\frac{1}{4}$ bagian lahan ditanami jagung, setengah bagian ditanami padi, dan sisanya dijadikan kolam ikan.<br><br>Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.",
      opsi: ["Luas lahan jagung 0,6 hektare.", "Luas kolam ikan sama dengan luas lahan jagung.", "Luas lahan padi 1,2 hektare.", "Luas kolam ikan setengah dari seluruh lahan."],
      kunci: [0, 1, 2],
      bahas: "Jagung $\\frac{1}{4} \\times 2{,}4 = 0{,}6$ ha. Padi $\\frac{1}{2} \\times 2{,}4 = 1{,}2$ ha. Kolam $2{,}4 - 0{,}6 - 1{,}2 = 0{,}6$ ha, sama dengan jagung, yaitu $\\frac{1}{4}$ lahan (bukan setengah)."
    },

    /* ---------- Data ---------- */
    {
      tipe: "pg",
      stimulus: pinjam,
      teks: "Persentase buku yang dipinjam pada hari Rabu dari seluruh buku yang dipinjam selama pekan itu adalah ....",
      opsi: ["25%", "30%", "20%", "15%"],
      kunci: 0,
      bahas: "Jumlah buku $24 + 18 + 30 + 12 + 36 = 120$. Hari Rabu 30 buku: $\\frac{30}{120} = \\frac{1}{4} = 25\\%$."
    },
    {
      tipe: "bs",
      stimulus: pinjam,
      teks: "Berdasarkan diagram tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Buku yang dipinjam pada hari Jumat tiga kali buku yang dipinjam pada hari Kamis.", kunci: true },
        { teks: "Buku yang dipinjam pada hari Senin $\\frac{2}{3}$ dari buku yang dipinjam pada hari Jumat.", kunci: true },
        { teks: "Selisih peminjaman suatu hari dengan hari sebelumnya tidak pernah lebih dari 12 buku.", kunci: false }
      ],
      bahas: "Jumat 36 $= 3 \\times 12$ (Kamis). Senin 24 dan $\\frac{24}{36} = \\frac{2}{3}$. Selisih harian: Senin–Selasa 6, Selasa–Rabu 12, Rabu–Kamis 18, Kamis–Jumat 24. Ada selisih lebih dari 12."
    },
    {
      tipe: "pg",
      stimulus: pinjam,
      teks: "Banyak buku yang dipinjam pada suatu hari sama dengan setengah dari buku yang dipinjam pada hari Jumat. Hari tersebut adalah ....",
      opsi: ["Selasa", "Senin", "Kamis", "Rabu"],
      kunci: 0,
      bahas: "Setengah dari 36 adalah 18. Peminjaman 18 buku terjadi pada hari Selasa."
    },
    {
      tipe: "pg",
      stimulus: tanam,
      teks: "Setiap bibit pohon disiram dengan 250 mL air.<br><br>Banyak air yang diperlukan untuk menyiram semua bibit milik kelompok B dan kelompok D adalah ....",
      opsi: ["9,5 liter", "95 liter", "0,95 liter", "7,5 liter"],
      kunci: 0,
      bahas: "Kelompok B: 4 simbol penuh dan 1 setengah $= 4 \\times 4 + 2 = 18$ bibit. Kelompok D: $5 \\times 4 = 20$ bibit. Jumlah 38 bibit. Air $38 \\times 250 = 9.500$ mL $= 9{,}5$ liter."
    },
    {
      tipe: "bs",
      stimulus: tanam,
      teks: "Berdasarkan piktogram tersebut, tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!",
      pernyataan: [
        { teks: "Kelompok D menanam bibit dua kali lebih banyak daripada kelompok C.", kunci: true },
        { teks: "Jumlah bibit yang ditanam keempat kelompok adalah 60 bibit.", kunci: true },
        { teks: "Kelompok B menanam 9 bibit.", kunci: false }
      ],
      bahas: "A $= 3 \\times 4 = 12$, B $= 18$, C $= 2 \\times 4 + 2 = 10$, D $= 20$. D $= 2 \\times$ C. Jumlah $12 + 18 + 10 + 20 = 60$. Kelompok B menanam 18 bibit; 4,5 adalah banyak simbolnya, bukan banyak bibit."
    }
  ]
});
}
