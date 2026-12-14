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
      teks: "Bentuk persen dari $\\frac{9}{25}$ adalah ....",
      opsi: ["9%", "25%", "36%", "34%"],
      kunci: 2,
      bahas: "Ubah penyebut menjadi 100: $\\frac{9}{25} = \\frac{9 \\times 4}{25 \\times 4} = \\frac{36}{100} = 36\\%$."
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
      teks: "Sebuah sekolah menerima 15 kardus buku. Setiap kardus berisi 24 buku. Semua buku dibagikan sama banyak kepada 8 kelas. Setiap kelas menerima ....",
      opsi: ["45 buku", "40 buku", "48 buku", "360 buku"],
      kunci: 0,
      bahas: "Banyak buku $15 \\times 24 = 360$ buku. Dibagi 8 kelas: $360 : 8 = 45$ buku."
    },
    {
      tipe: "pg",
      teks: "Sebuah kereta api menempuh jarak 270 km dalam waktu 3 jam. Jika kecepatannya tetap, jarak yang ditempuh kereta dalam 5 jam adalah ....",
      opsi: ["450 km", "360 km", "540 km", "405 km"],
      kunci: 0,
      bahas: "Kecepatan $= 270 : 3 = 90$ km/jam. Dalam 5 jam: $90 \\times 5 = 450$ km."
    },
    {
      tipe: "pg",
      teks: "Pak Joko bekerja di luar kota selama 3 pekan 4 hari. Lama Pak Joko bekerja di luar kota adalah ....",
      opsi: ["25 hari", "34 hari", "21 hari", "19 hari"],
      kunci: 0,
      bahas: "1 pekan = 7 hari, jadi 3 pekan $= 21$ hari. Ditambah 4 hari menjadi $21 + 4 = 25$ hari."
    },
    {
      tipe: "bs",
      teks: "Tentukan benar atau salah setiap pernyataan tentang satuan volume berikut.",
      pernyataan: [
        { teks: "1 kL = 1.000 L", kunci: true },
        { teks: "5 L = 50 dL", kunci: true },
        { teks: "250 mL = 2,5 L", kunci: false },
        { teks: "3 hL = 300 L", kunci: true }
      ],
      bahas: "Setiap turun satu tangga satuan (kL, hL, daL, L, dL, cL, mL) dikali 10. 1 kL = 1.000 L, 5 L = 50 dL, 3 hL = 300 L. Sedangkan 250 mL = 0,25 L, bukan 2,5 L."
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
      stimulus: GB.bebas([[40, 30], [260, 30], [260, 190], [190, 190], [190, 120], [110, 120], [110, 190], [40, 190]], [[150, 22, "22 cm"], [48, 115, "16 cm", "start"], [150, 178, "8 cm"], [198, 160, "7 cm", "start"]], "Bangun datar gabungan"),
      teks: "Perhatikan gambar. Bangun tersebut adalah persegi panjang yang bagian bawahnya dipotong berbentuk persegi panjang kecil. Luas bangun tersebut adalah ....",
      opsi: ["296 cm²", "352 cm²", "240 cm²", "312 cm²"],
      kunci: 0,
      bahas: "Luas persegi panjang besar $22 \\times 16 = 352$ cm². Bagian yang dipotong $8 \\times 7 = 56$ cm². Luas bangun $352 - 56 = 296$ cm²."
    },
    {
      tipe: "pg",
      stimulus: GB.segiBanyak(8, "9 cm", "Rambu berbentuk segi delapan beraturan"),
      teks: "Sebuah papan rambu berbentuk segi delapan beraturan seperti gambar. Di sepanjang tepi papan akan dipasang list. Panjang list yang diperlukan adalah ....",
      opsi: ["72 cm", "63 cm", "81 cm", "54 cm"],
      kunci: 0,
      bahas: "Segi delapan beraturan memiliki 8 sisi sama panjang. Keliling $= 8 \\times 9 = 72$ cm."
    },
    {
      tipe: "pgk",
      stimulus: GB.susunKubus([[1, 1, 2], [2, 1, 3]], "Susunan kubus satuan", true),
      teks: "Perhatikan susunan kubus satuan pada gambar. Angka pada denah menunjukkan banyak kubus pada setiap tumpukan. Pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: ["Banyak kubus pada susunan itu 10.", "Tampak depan: " + GB.kolom([2, 1, 3]), "Tampak samping kanan: " + GB.kolom([2, 3]), "Tampak depan: " + GB.kolom([1, 1, 2]), "Tampak atas terdiri atas 5 persegi."],
      kunci: [0, 1, 2],
      bahas: "Baris depan $1 + 1 + 2 = 4$ kubus, baris belakang $2 + 1 + 3 = 6$ kubus, jumlah 10. Tampak depan memakai tumpukan tertinggi tiap kolom: 2, 1, 3. Dari kanan, baris depan terlihat di kiri (tinggi 2) dan baris belakang di kanan (tinggi 3). Tampak atas terdiri atas $3 \\times 2 = 6$ persegi, bukan 5."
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
      stimulus: GB.balok(120, 50, 80, "120 cm", "80 cm", "50 cm"),
      teks: "Sebuah bak penampungan air berbentuk balok seperti gambar. Volume bak tersebut jika dinyatakan dalam liter adalah ....",
      opsi: ["480 liter", "48 liter", "4.800 liter", "240 liter"],
      kunci: 0,
      bahas: "Volume $= 120 \\times 80 \\times 50 = 480.000$ cm³. Karena 1 liter = 1.000 cm³, volumenya $480.000 : 1.000 = 480$ liter."
    },
    {
      tipe: "bs",
      stimulus: GB.balok(10, 4, 6, "10 cm", "6 cm", "4 cm"),
      teks: "Perhatikan gambar balok. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Balok memiliki 8 titik sudut.", kunci: true },
        { teks: "Volume balok tersebut 240 cm³.", kunci: true },
        { teks: "Balok memiliki 6 rusuk.", kunci: false },
        { teks: "Jika tingginya dijadikan dua kali lipat, volumenya menjadi 480 cm³.", kunci: true }
      ],
      bahas: "Balok memiliki 8 titik sudut, 12 rusuk, dan 6 sisi. Volume $= 10 \\times 6 \\times 4 = 240$ cm³. Jika tinggi menjadi 8 cm, volume $= 10 \\times 6 \\times 8 = 480$ cm³."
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
      teks: "Nilai ulangan delapan siswa adalah 80, 75, 90, 85, 80, 75, 80, dan 90. Modus data tersebut adalah ....",
      opsi: ["75", "80", "85", "90"],
      kunci: 1,
      bahas: "Modus adalah nilai yang paling sering muncul. Nilai 80 muncul 3 kali, lebih banyak daripada nilai lainnya."
    },
    {
      tipe: "pg",
      stimulus: jual,
      teks: "Persentase penjualan hari Kamis dari seluruh penjualan selama lima hari adalah ....",
      opsi: ["25%", "30%", "15%", "20%"],
      kunci: 1,
      bahas: "Seluruh penjualan $15 + 25 + 20 + 30 + 10 = 100$ buku. Hari Kamis 30 buku, yaitu $\\frac{30}{100} = 30\\%$."
    },
    {
      tipe: "pgk",
      stimulus: jual,
      teks: "Pilihlah <b>semua</b> hari yang penjualannya lebih dari 18 buku. (Jawaban lebih dari satu)",
      opsi: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
      kunci: [1, 2, 3],
      bahas: "Dari diagram: Senin 15, Selasa 25, Rabu 20, Kamis 30, Jumat 10. Yang lebih dari 18 adalah Selasa, Rabu, dan Kamis."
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
