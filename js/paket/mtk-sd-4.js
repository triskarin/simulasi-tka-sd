/* Matematika - SD Sederajat (Paket 4) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah */
{
const jual = grafikBatang("Penjualan Buku Tulis Koperasi Sekolah", [["Senin", 15], ["Selasa", 25], ["Rabu", 20], ["Kamis", 30], ["Jumat", 10]], "Banyak buku terjual");

tambahPaket({
  id: "mtk-sd-4",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 4,
  durasi: 75,
  soal: [
    {
      tipe: "pg",
      teks: "Urutan bilangan $0{,}45;\\ \\frac{2}{5};\\ 48\\%;\\ \\frac{3}{8}$ dari yang <b>terbesar</b> adalah ....",
      opsi: [
        "$48\\%;\\ 0{,}45;\\ \\frac{2}{5};\\ \\frac{3}{8}$",
        "$0{,}45;\\ 48\\%;\\ \\frac{3}{8};\\ \\frac{2}{5}$",
        "$\\frac{3}{8};\\ \\frac{2}{5};\\ 0{,}45;\\ 48\\%$",
        "$48\\%;\\ \\frac{2}{5};\\ 0{,}45;\\ \\frac{3}{8}$"
      ],
      kunci: 0,
      bahas: "Ubah ke desimal: $0{,}45$; $\\frac{2}{5} = 0{,}4$; $48\\% = 0{,}48$; $\\frac{3}{8} = 0{,}375$. Dari terbesar: $0{,}48;\\ 0{,}45;\\ 0{,}4;\\ 0{,}375$."
    },
    {
      tipe: "pg",
      teks: "$\\frac{5}{6} - \\frac{1}{3} + \\frac{1}{2} = \\dots$",
      opsi: ["$\\frac{1}{2}$", "$\\frac{2}{3}$", "$1$", "$1\\frac{1}{6}$"],
      kunci: 2,
      bahas: "Samakan penyebut menjadi 6: $\\frac{5}{6} - \\frac{2}{6} + \\frac{3}{6} = \\frac{6}{6} = 1$."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> yang hasilnya sama dengan Rp14.000. (Jawaban lebih dari satu)",
      opsi: ["$\\frac{2}{5}$ dari Rp35.000", "$40\\%$ dari Rp35.000", "$\\frac{1}{2}$ dari Rp24.000", "$0{,}2$ dari Rp70.000", "$\\frac{3}{4}$ dari Rp20.000"],
      kunci: [0, 1, 3],
      bahas: "$\\frac{2}{5} \\times 35.000 = 14.000$; $40\\% \\times 35.000 = 14.000$; $\\frac{1}{2} \\times 24.000 = 12.000$; $0{,}2 \\times 70.000 = 14.000$; $\\frac{3}{4} \\times 20.000 = 15.000$."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> bilangan yang nilainya di antara $0{,}3$ dan $0{,}6$. (Jawaban lebih dari satu)",
      opsi: ["$\\frac{1}{4}$", "$\\frac{2}{5}$", "$0{,}55$", "$65\\%$", "$\\frac{1}{2}$"],
      kunci: [1, 2, 4],
      bahas: "$\\frac{1}{4} = 0{,}25$ (terlalu kecil), $\\frac{2}{5} = 0{,}4$, $0{,}55$, $65\\% = 0{,}65$ (terlalu besar), $\\frac{1}{2} = 0{,}5$."
    },
    {
      tipe: "pg",
      teks: "$0{,}25 \\times 1{,}2 = \\dots$",
      opsi: ["$0{,}03$", "$0{,}3$", "$3$", "$0{,}48$"],
      kunci: 1,
      bahas: "$25 \\times 12 = 300$. Ada 3 angka di belakang koma, jadi hasilnya $0{,}300 = 0{,}3$."
    },
    {
      tipe: "pg",
      teks: "Harga sebuah tas Rp200.000. Toko memberikan diskon 15%. Harga tas setelah diskon adalah ....",
      opsi: ["Rp30.000", "Rp170.000", "Rp175.000", "Rp185.000"],
      kunci: 1,
      bahas: "Diskon $= 15\\% \\times 200.000 = 30.000$. Harga setelah diskon $= 200.000 - 30.000 =$ Rp170.000."
    },
    {
      tipe: "pg",
      teks: "Tiga lampu hias berkedip setiap 6 detik, 8 detik, dan 12 detik. Ketiganya berkedip bersamaan. Ketiga lampu akan berkedip bersamaan lagi setelah ....",
      opsi: ["12 detik", "24 detik", "36 detik", "48 detik"],
      kunci: 1,
      bahas: "KPK dari 6, 8, dan 12 adalah 24. Jadi setelah 24 detik."
    },
    {
      tipe: "pg",
      teks: "Pak Guru memiliki 36 pensil, 48 buku, dan 60 penghapus. Semua barang dibagikan sama banyak kepada siswa sebanyak-banyaknya. Banyak siswa yang menerima adalah ....",
      opsi: ["6 siswa", "12 siswa", "18 siswa", "24 siswa"],
      kunci: 1,
      bahas: "FPB dari 36, 48, dan 60 adalah 12. Setiap siswa mendapat 3 pensil, 4 buku, dan 5 penghapus."
    },
    {
      tipe: "bs",
      teks: "Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "51 adalah bilangan prima.", kunci: false },
        { teks: "29 adalah bilangan prima.", kunci: true },
        { teks: "Banyak faktor dari 20 ada 6.", kunci: true },
        { teks: "1 adalah bilangan prima.", kunci: false }
      ],
      bahas: "$51 = 3 \\times 17$, jadi bukan prima. 29 hanya habis dibagi 1 dan 29. Faktor 20: 1, 2, 4, 5, 10, 20 (6 buah). Angka 1 bukan bilangan prima karena hanya punya satu faktor."
    },
    {
      tipe: "pg",
      teks: "Perbandingan umur Ayah dan umur Dina adalah $7 : 2$. Selisih umur mereka 30 tahun. Umur Ayah adalah ....",
      opsi: ["35 tahun", "40 tahun", "42 tahun", "48 tahun"],
      kunci: 2,
      bahas: "Selisih bagian $= 7 - 2 = 5$ bagian $= 30$ tahun, jadi 1 bagian $= 6$ tahun. Umur Ayah $= 7 \\times 6 = 42$ tahun."
    },
    {
      tipe: "pg",
      teks: "Sebuah mobil menghabiskan 5 liter bensin untuk menempuh jarak 60 km. Bensin yang diperlukan untuk menempuh jarak 156 km adalah ....",
      opsi: ["11 liter", "12 liter", "13 liter", "14 liter"],
      kunci: 2,
      bahas: "1 liter untuk $60 : 5 = 12$ km. Untuk 156 km diperlukan $156 : 12 = 13$ liter."
    },
    {
      tipe: "pg",
      teks: "Perbandingan kelereng merah, biru, dan hijau milik Bayu adalah $2 : 3 : 5$. Jumlah kelereng seluruhnya 60 butir. Banyak kelereng biru adalah ....",
      opsi: ["12 butir", "18 butir", "24 butir", "30 butir"],
      kunci: 1,
      bahas: "Jumlah bagian $2 + 3 + 5 = 10$. Kelereng biru $= \\frac{3}{10} \\times 60 = 18$ butir."
    },
    {
      tipe: "bs",
      teks: "Sebuah peta memiliki skala $1 : 500.000$. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Jarak 2 cm pada peta sama dengan 10 km sebenarnya.", kunci: true },
        { teks: "Jarak 5 cm pada peta sama dengan 25 km sebenarnya.", kunci: true },
        { teks: "Jarak sebenarnya 40 km digambar 4 cm pada peta.", kunci: false },
        { teks: "Setiap 1 cm pada peta mewakili 5 km.", kunci: true }
      ],
      bahas: "1 cm pada peta = 500.000 cm = 5 km. Jadi 2 cm = 10 km, 5 cm = 25 km, dan 40 km digambar $40 : 5 = 8$ cm."
    },
    {
      tipe: "pg",
      teks: "Paman mengendarai mobil sejauh 150 km dengan kecepatan rata-rata 60 km/jam. Paman berangkat pukul 08.20. Paman tiba di tujuan pukul ....",
      opsi: ["10.20", "10.30", "10.50", "11.20"],
      kunci: 2,
      bahas: "Waktu $= 150 : 60 = 2{,}5$ jam = 2 jam 30 menit. 08.20 + 2 jam 30 menit = 10.50."
    },
    {
      tipe: "bs",
      teks: "Tentukan benar atau salah setiap pernyataan tentang satuan berikut.",
      pernyataan: [
        { teks: "1,2 km = 1.200 m", kunci: true },
        { teks: "4.500 cm = 45 m", kunci: true },
        { teks: "3 kg = 300 ons", kunci: false },
        { teks: "2,5 jam = 150 menit", kunci: true }
      ],
      bahas: "1 km = 1.000 m, 100 cm = 1 m, 1 kg = 10 ons sehingga 3 kg = 30 ons, dan $2{,}5 \\times 60 = 150$ menit."
    },
    {
      tipe: "pg",
      teks: "Besar sudut terkecil yang dibentuk jarum panjang dan jarum pendek jam pada pukul 04.00 adalah ....",
      opsi: ["$90^\\circ$", "$100^\\circ$", "$120^\\circ$", "$150^\\circ$"],
      kunci: 2,
      bahas: "Jarak antarangka jam $= 360^\\circ : 12 = 30^\\circ$. Pukul 04.00 berjarak 4 angka: $4 \\times 30^\\circ = 120^\\circ$."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> sudut yang termasuk sudut <b>lancip</b>. (Jawaban lebih dari satu)",
      opsi: ["$45^\\circ$", "$90^\\circ$", "$89^\\circ$", "$120^\\circ$", "$15^\\circ$"],
      kunci: [0, 2, 4],
      bahas: "Sudut lancip besarnya kurang dari $90^\\circ$: $45^\\circ$, $89^\\circ$, dan $15^\\circ$. $90^\\circ$ adalah sudut siku-siku dan $120^\\circ$ sudut tumpul."
    },
    {
      tipe: "pg",
      stimulus: GB.persegi("s", "Luas persegi = 64 cm²"),
      teks: "Sebuah persegi memiliki luas 64 cm² seperti gambar. Keliling persegi tersebut adalah ....",
      opsi: ["16 cm", "32 cm", "64 cm", "256 cm"],
      kunci: 1,
      bahas: "Sisi $s$ adalah bilangan yang jika dikuadratkan hasilnya 64, yaitu 8 cm. Keliling $= 4 \\times 8 = 32$ cm."
    },
    {
      tipe: "pg",
      stimulus: GB.pintu("14 cm", "10 cm", "Persegi panjang dan setengah lingkaran"),
      teks: "Bangun pada gambar terdiri atas persegi panjang dan setengah lingkaran. Luas bangun tersebut adalah .... $\\left(\\pi = \\frac{22}{7}\\right)$",
      opsi: ["140 cm²", "217 cm²", "294 cm²", "154 cm²"],
      kunci: 1,
      bahas: "Persegi panjang $= 14 \\times 10 = 140$ cm². Setengah lingkaran berdiameter 14 cm (jari-jari 7 cm) $= \\frac{1}{2} \\times \\frac{22}{7} \\times 7 \\times 7 = 77$ cm². Total $= 217$ cm²."
    },
    {
      tipe: "pg",
      stimulus: GB.lingkaran("21 cm", "r", "Lingkaran"),
      teks: "Keliling lingkaran pada gambar adalah .... $\\left(\\pi = \\frac{22}{7}\\right)$",
      opsi: ["66 cm", "132 cm", "264 cm", "1.386 cm"],
      kunci: 1,
      bahas: "Keliling $= 2 \\times \\pi \\times r = 2 \\times \\frac{22}{7} \\times 21 = 132$ cm."
    },
    {
      tipe: "pgk",
      stimulus: GB.kubus("s", "Volume kubus = 1.000 cm³"),
      teks: "Sebuah kubus memiliki volume 1.000 cm³. Pilihlah <b>semua</b> pernyataan yang benar tentang kubus tersebut. (Jawaban lebih dari satu)",
      opsi: [
        "Panjang rusuknya 10 cm.",
        "Luas satu sisinya 100 cm².",
        "Luas permukaannya 600 cm².",
        "Jumlah panjang seluruh rusuknya 100 cm.",
        "Luas permukaannya sama dengan volumenya."
      ],
      kunci: [0, 1, 2],
      bahas: "$10 \\times 10 \\times 10 = 1.000$, jadi rusuk 10 cm. Satu sisi $= 100$ cm², luas permukaan $= 6 \\times 100 = 600$ cm². Jumlah rusuk $= 12 \\times 10 = 120$ cm."
    },
    {
      tipe: "pg",
      stimulus: GB.balok(12, 8, 5, "12 cm", "8 cm", "t", "Balok"),
      teks: "Sebuah balok memiliki volume 480 cm³, panjang 12 cm, dan lebar 8 cm. Tinggi balok ($t$) tersebut adalah ....",
      opsi: ["4 cm", "5 cm", "6 cm", "8 cm"],
      kunci: 1,
      bahas: "$t = \\frac{V}{p \\times l} = \\frac{480}{12 \\times 8} = \\frac{480}{96} = 5$ cm."
    },
    {
      tipe: "pg",
      stimulus: GB.tabung("7 cm", "12 cm", "Kaleng susu"),
      teks: "Sebuah kaleng susu berbentuk tabung seperti gambar. Volume kaleng tersebut adalah .... $\\left(\\pi = \\frac{22}{7}\\right)$",
      opsi: ["1.848 cm³", "924 cm³", "616 cm³", "3.696 cm³"],
      kunci: 0,
      bahas: "Volume $= \\frac{22}{7} \\times 7 \\times 7 \\times 12 = 154 \\times 12 = 1.848$ cm³."
    },
    {
      tipe: "bs",
      stimulus: GB.limasSegiempat("Limas segi empat"),
      teks: "Perhatikan gambar limas segi empat. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Limas segi empat memiliki 5 sisi.", kunci: true },
        { teks: "Limas segi empat memiliki 8 rusuk.", kunci: true },
        { teks: "Limas segi empat memiliki 5 titik sudut.", kunci: true },
        { teks: "Alas limas segi empat berbentuk segitiga.", kunci: false }
      ],
      bahas: "Limas segi empat: 5 sisi (1 alas segi empat + 4 segitiga), 8 rusuk, dan 5 titik sudut. Alasnya segi empat."
    },
    {
      tipe: "pg",
      stimulus: GB.jaringKubus(["?", "3", "1", "4", "2", "5"], "Jaring-jaring dadu"),
      teks: "Gambar di samping adalah jaring-jaring dadu. Jumlah mata dadu pada dua sisi yang berhadapan selalu 7. Angka yang tepat untuk sisi bertanda <b>?</b> adalah ....",
      opsi: ["2", "4", "5", "6"],
      kunci: 3,
      bahas: "Sisi bertanda ? berhadapan dengan sisi 1 (berselang satu kotak pada baris yang sama). Jadi $7 - 1 = 6$."
    },
    {
      tipe: "pg",
      stimulus: GB.dadu(4, 5, 6, "Sisi atas 4, sisi depan 5, sisi kanan 6"),
      teks: "Gambar di samping adalah dadu standar. Mata dadu pada sisi <b>bawah</b> adalah ....",
      opsi: ["1", "2", "3", "6"],
      kunci: 2,
      bahas: "Sisi bawah berhadapan dengan sisi atas (4). Jadi $7 - 4 = 3$."
    },
    {
      tipe: "pg",
      teks: "Nilai ulangan empat siswa adalah 80, 75, 90, dan 85. Setelah nilai Rina ditambahkan, rata-rata nilai kelima siswa menjadi 82. Nilai Rina adalah ....",
      opsi: ["75", "80", "82", "85"],
      kunci: 1,
      bahas: "Jumlah nilai lima siswa $= 82 \\times 5 = 410$. Jumlah empat siswa $= 80 + 75 + 90 + 85 = 330$. Nilai Rina $= 410 - 330 = 80$."
    },
    {
      tipe: "pg",
      stimulus: jual,
      teks: "Rata-rata banyak buku tulis yang terjual setiap hari adalah ....",
      opsi: ["18 buku", "20 buku", "22 buku", "25 buku"],
      kunci: 1,
      bahas: "Jumlah $= 15 + 25 + 20 + 30 + 10 = 100$ buku. Rata-rata $= 100 : 5 = 20$ buku."
    },
    {
      tipe: "pgk",
      stimulus: jual,
      teks: "Pilihlah <b>semua</b> hari yang penjualannya <b>lebih dari</b> rata-rata. (Jawaban lebih dari satu)",
      opsi: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
      kunci: [1, 3],
      bahas: "Rata-rata 20 buku. Yang lebih dari 20: Selasa (25) dan Kamis (30). Rabu tepat 20, jadi tidak lebih dari rata-rata."
    },
    {
      tipe: "bs",
      stimulus: jual,
      teks: "Berdasarkan diagram, tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Jumlah buku yang terjual selama lima hari adalah 100 buku.", kunci: true },
        { teks: "Penjualan hari Kamis tiga kali penjualan hari Jumat.", kunci: true },
        { teks: "Penjualan hari Selasa naik 10 buku dari hari Senin.", kunci: true },
        { teks: "Penjualan paling sedikit terjadi pada hari Senin.", kunci: false }
      ],
      bahas: "Kamis 30 = 3 × Jumat 10. Selasa 25 − Senin 15 = 10. Penjualan paling sedikit pada hari Jumat (10 buku)."
    }
  ]
});
}
