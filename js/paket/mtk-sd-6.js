/* Matematika - SD Sederajat (Paket 6) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah */
{
const buah = grafikBatang("Buah Terjual di Toko Pak Amin (kg)", [["Senin", 25], ["Selasa", 40], ["Rabu", 35], ["Kamis", 20], ["Jumat", 30]], "kg");
const nilai = `<h4>Nilai Ulangan Matematika Kelas 6A</h4>
<table><tr><th>Nilai</th><th>60</th><th>70</th><th>80</th><th>90</th><th>100</th></tr>
<tr><th>Banyak siswa</th><td>2</td><td>5</td><td>8</td><td>3</td><td>2</td></tr></table>`;

tambahPaket({
  id: "mtk-sd-6", mapel: "Matematika", jenjang: "SD Sederajat", paket: 6, durasi: 75,
  soal: [
    {
      tipe: "pg",
      teks: "Hasil dari $125 \\times 8 - 2.475 : 5 = \\dots$",
      opsi: ["$505$", "$495$", "$605$", "$1.505$"],
      kunci: 0,
      bahas: "Kerjakan perkalian dan pembagian lebih dahulu: $125 \\times 8 = 1.000$ dan $2.475 : 5 = 495$. Hasilnya $1.000 - 495 = 505$."
    },
    {
      tipe: "pg",
      stimulus: GB.pecahanKotak(3, 4, 9, "Bagian yang diarsir"),
      teks: "Bagian yang diarsir pada gambar senilai dengan pecahan ....",
      opsi: ["$\\frac{3}{4}$", "$\\frac{9}{10}$", "$\\frac{2}{3}$", "$\\frac{1}{3}$"],
      kunci: 0,
      bahas: "Ada 9 kotak diarsir dari 12 kotak, yaitu $\\frac{9}{12}$. Pembilang dan penyebut dibagi 3: $\\frac{9}{12} = \\frac{3}{4}$."
    },
    { tipe: "pg", teks: "Urutan bilangan dari yang terkecil adalah ....",
      opsi: ["$0{,}45;\\ \\frac{2}{5};\\ 48\\%;\\ \\frac{1}{2}$", "$\\frac{2}{5};\\ 0{,}45;\\ 48\\%;\\ \\frac{1}{2}$", "$\\frac{2}{5};\\ 48\\%;\\ 0{,}45;\\ \\frac{1}{2}$", "$\\frac{1}{2};\\ 48\\%;\\ 0{,}45;\\ \\frac{2}{5}$"], kunci: 1,
      bahas: "$\\frac{2}{5} = 0{,}40$, $0{,}45$, $48\\% = 0{,}48$, $\\frac{1}{2} = 0{,}50$." },
    { tipe: "pg", teks: "$3\\frac{1}{4} - 1\\frac{2}{3} = \\dots$",
      opsi: ["$1\\frac{1}{12}$", "$1\\frac{7}{12}$", "$2\\frac{1}{12}$", "$2\\frac{1}{4}$"], kunci: 1,
      bahas: "$\\frac{13}{4} - \\frac{5}{3} = \\frac{39}{12} - \\frac{20}{12} = \\frac{19}{12} = 1\\frac{7}{12}$." },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> pasangan bilangan yang nilainya sama. (Jawaban lebih dari satu)",
      opsi: ["$\\frac{2}{5}$ dan $0{,}4$", "$\\frac{3}{4}$ dan $0{,}34$", "$1\\frac{1}{2}$ dan $150\\%$", "$0{,}05$ dan $50\\%$", "$\\frac{7}{10}$ dan $70\\%$"],
      kunci: [0, 2, 4],
      bahas: "$\\frac{2}{5} = \\frac{4}{10} = 0{,}4$. $1\\frac{1}{2} = 1{,}5 = 150\\%$. $\\frac{7}{10} = 70\\%$. Sedangkan $\\frac{3}{4} = 0{,}75$ dan $0{,}05 = 5\\%$."
    },
    {
      tipe: "pg",
      teks: "Ibu memiliki $\\frac{3}{4}$ kg gula. Gula itu dibagi sama banyak ke dalam 3 kantong. Berat gula dalam setiap kantong adalah ....",
      opsi: ["$\\frac{1}{4}$ kg", "$2\\frac{1}{4}$ kg", "$\\frac{1}{3}$ kg", "$\\frac{1}{12}$ kg"],
      kunci: 0,
      bahas: "$\\frac{3}{4} : 3 = \\frac{3}{4} \\times \\frac{1}{3} = \\frac{3}{12} = \\frac{1}{4}$ kg."
    },
    { tipe: "pgk", teks: "Pilihlah <b>semua</b> bilangan yang nilainya sama dengan $\\frac{3}{5}$. (Jawaban lebih dari satu)",
      opsi: ["$0{,}6$", "$60\\%$", "$\\frac{9}{15}$", "$0{,}35$", "$\\frac{6}{12}$"], kunci: [0, 1, 2],
      bahas: "$\\frac{3}{5} = 0{,}6 = 60\\% = \\frac{9}{15}$. Sedangkan $0{,}35$ dan $\\frac{6}{12} = 0{,}5$ tidak sama." },
    { tipe: "pg", teks: "Harga sebuah tas Rp120.000. Toko memberi diskon 15%. Harga tas setelah diskon adalah ....",
      opsi: ["Rp18.000", "Rp100.000", "Rp102.000", "Rp105.000"], kunci: 2,
      bahas: "Diskon $= 15\\% \\times 120.000 = 18.000$. Harga $= 120.000 - 18.000 =$ Rp102.000." },
    { tipe: "pg", teks: "Lampu merah menyala setiap 6 detik, lampu kuning setiap 8 detik, dan lampu hijau setiap 12 detik. Jika ketiganya menyala bersamaan, mereka akan menyala bersamaan lagi setelah ....",
      opsi: ["12 detik", "24 detik", "36 detik", "48 detik"], kunci: 1,
      bahas: "KPK dari 6, 8, dan 12 adalah 24." },
    { tipe: "pg", teks: "Bu Guru memiliki 48 pensil dan 72 buku. Semuanya akan dibagikan sama banyak kepada siswa sebanyak-banyaknya tanpa sisa. Setiap siswa mendapat ....",
      opsi: ["2 pensil dan 3 buku", "3 pensil dan 4 buku", "4 pensil dan 6 buku", "6 pensil dan 9 buku"], kunci: 0,
      bahas: "FPB 48 dan 72 = 24 siswa. Setiap siswa mendapat $48 : 24 = 2$ pensil dan $72 : 24 = 3$ buku." },
    { tipe: "bs", teks: "Perhatikan bilangan 36, 54, dan 90. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "FPB dari ketiga bilangan adalah 18.", kunci: true },
        { teks: "KPK dari 36 dan 54 adalah 108.", kunci: true },
        { teks: "Faktorisasi prima dari 90 adalah $2 \\times 3^2 \\times 5$.", kunci: true },
        { teks: "KPK dari ketiga bilangan adalah 270.", kunci: false }
      ],
      bahas: "$36 = 2^2 \\times 3^2$, $54 = 2 \\times 3^3$, $90 = 2 \\times 3^2 \\times 5$. FPB $= 2 \\times 3^2 = 18$. KPK 36 dan 54 $= 2^2 \\times 3^3 = 108$. KPK ketiganya $= 2^2 \\times 3^3 \\times 5 = 540$." },
    {
      tipe: "pg",
      teks: "$4$ kg $+ 25$ dag $- 1.500$ g $= \\dots$ g",
      opsi: ["2.750", "2.525", "4.225", "3.750"],
      kunci: 0,
      bahas: "$4$ kg $= 4.000$ g dan $25$ dag $= 250$ g (1 dag = 10 g). Jadi $4.000 + 250 - 1.500 = 2.750$ g."
    },
    {
      tipe: "pg",
      teks: "Harga sebuah buku cerita Rp9.850. Dengan membulatkan harga ke ribuan terdekat, taksiran harga 6 buku cerita adalah ....",
      opsi: ["Rp60.000", "Rp54.000", "Rp50.000", "Rp66.000"],
      kunci: 0,
      bahas: "Rp9.850 dibulatkan ke ribuan terdekat menjadi Rp10.000. Taksiran harga 6 buku $6 \\times 10.000 = $ Rp60.000 (harga sebenarnya Rp59.100)."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> taksiran ukuran benda yang masuk akal. (Jawaban lebih dari satu)",
      opsi: ["Tinggi pintu kelas sekitar 2 m", "Berat seekor kucing sekitar 4 kg", "Panjang pensil baru sekitar 15 cm", "Isi sebotol air minum sekitar 600 L", "Tebal buku tulis sekitar 5 m"],
      kunci: [0, 1, 2],
      bahas: "Pintu kelas sekitar 2 m, kucing sekitar 4 kg, dan pensil baru sekitar 15 cm masuk akal. Sebotol air minum sekitar 600 mL (bukan 600 L), dan tebal buku tulis sekitar 5 mm (bukan 5 m)."
    },
    {
      tipe: "pgk",
      stimulus: GB.susunKubus([[2, 1], [3, 2], [3, 3]], "Susunan kubus satuan", true),
      teks: "Perhatikan susunan kubus satuan pada gambar. Angka pada denah menunjukkan banyak kubus pada setiap tumpukan. Pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: ["Banyak kubus pada susunan itu 14.", "Tampak depan: " + GB.kolom([3, 3]), "Tampak samping kanan: " + GB.kolom([2, 3, 3]), "Tampak atas terdiri atas 5 persegi.", "Banyak kubus pada susunan itu 12."],
      kunci: [0, 1, 2],
      bahas: "Banyak kubus: baris depan $2 + 1 = 3$, baris tengah $3 + 2 = 5$, baris belakang $3 + 3 = 6$, jumlah 14. Tampak depan memakai tumpukan tertinggi tiap kolom: 3 dan 3. Dari kanan, baris depan ada di kiri: tingginya 2, 3, 3. Tampak atas ada $2 \\times 3 = 6$ persegi."
    },
    {
      tipe: "bs",
      teks: "Raka bersepeda dengan kecepatan tetap 15 km/jam. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Dalam 2 jam, Raka menempuh jarak 30 km.", kunci: true },
        { teks: "Dalam 20 menit, Raka menempuh jarak 5 km.", kunci: true },
        { teks: "Untuk menempuh jarak 45 km, Raka memerlukan waktu 2 jam.", kunci: false },
        { teks: "Kecepatan 15 km/jam artinya setiap 1 jam Raka menempuh 15 km.", kunci: true }
      ],
      bahas: "Jarak = kecepatan × waktu. 2 jam: $15 \\times 2 = 30$ km. 20 menit $= \\frac{1}{3}$ jam: $15 \\times \\frac{1}{3} = 5$ km. Waktu untuk 45 km $= 45 : 15 = 3$ jam, bukan 2 jam."
    },
    { tipe: "pg", teks: "Pak Budi berangkat pukul 07.15 dan tiba di tujuan pukul 09.45 dengan kecepatan rata-rata 60 km/jam. Jarak yang ditempuh Pak Budi adalah ....",
      opsi: ["120 km", "135 km", "150 km", "165 km"], kunci: 2,
      bahas: "Waktu tempuh 2 jam 30 menit $= 2{,}5$ jam. Jarak $= 60 \\times 2{,}5 = 150$ km." },
    { tipe: "bs", teks: "Tentukan benar atau salah setiap pernyataan tentang satuan berikut.",
      pernyataan: [
        { teks: "$2{,}5$ km $= 2.500$ m", kunci: true },
        { teks: "$3$ kg $250$ g $= 3.025$ g", kunci: false },
        { teks: "$1{,}5$ jam $= 90$ menit", kunci: true },
        { teks: "$4$ liter $= 4.000$ mL", kunci: true }
      ],
      bahas: "$3$ kg $250$ g $= 3.000 + 250 = 3.250$ g, bukan 3.025 g. Pernyataan lain benar." },
    { tipe: "pg", stimulus: GB.persegiPanjang("18 m", "12 m", "Kebun"), teks: "Kebun Pak Tono berbentuk persegi panjang seperti gambar. Di sekeliling kebun akan dipasang pagar. Panjang pagar yang diperlukan adalah ....",
      opsi: ["30 m", "60 m", "120 m", "216 m"], kunci: 1,
      bahas: "Keliling $= 2 \\times (18 + 12) = 60$ m." },
    { tipe: "pg", stimulus: GB.segitiga("16 cm", "10 cm", "Segitiga"), teks: "Luas segitiga pada gambar adalah ....",
      opsi: ["26 cm²", "80 cm²", "120 cm²", "160 cm²"], kunci: 1,
      bahas: "Luas $= \\frac{1}{2} \\times 16 \\times 10 = 80$ cm²." },
    {
      tipe: "pg",
      stimulus: GB.bebas([[40, 40], [180, 40], [180, 100], [260, 100], [260, 190], [40, 190]], [[110, 32, "14 cm"], [48, 120, "15 cm", "start"], [150, 212, "22 cm"], [252, 150, "9 cm", "end"], [186, 74, "6 cm", "start"], [220, 120, "8 cm"]], "Bangun datar gabungan"),
      teks: "Keliling bangun pada gambar adalah ....",
      opsi: ["74 cm", "64 cm", "84 cm", "282 cm"],
      kunci: 0,
      bahas: "Keliling = jumlah semua sisi luar: $14 + 6 + 8 + 9 + 22 + 15 = 74$ cm."
    },
    { tipe: "pg", stimulus: GB.trapesium("12 cm", "20 cm", "8 cm", "Trapesium"), teks: "Luas trapesium pada gambar adalah ....",
      opsi: ["96 cm²", "128 cm²", "160 cm²", "256 cm²"], kunci: 1,
      bahas: "Luas $= \\frac{(12 + 20)}{2} \\times 8 = 16 \\times 8 = 128$ cm²." },
    { tipe: "pgk", stimulus: GB.kubus("9 cm", "Kubus"), teks: "Perhatikan kubus pada gambar. Pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: ["Volume kubus 729 cm³.", "Luas satu sisi kubus 81 cm².", "Kubus memiliki 8 rusuk.", "Kubus memiliki 6 sisi berbentuk persegi.", "Jumlah panjang seluruh rusuk 108 cm."], kunci: [0, 1, 3, 4],
      bahas: "Volume $= 9^3 = 729$ cm³. Luas satu sisi $= 81$ cm² dan kubus memiliki 6 sisi persegi. Kubus punya 12 rusuk, jadi jumlah rusuk $= 12 \\times 9 = 108$ cm." },
    { tipe: "pg", stimulus: GB.balok(25, 15, 10, "25 cm", "15 cm", "10 cm", "Akuarium"), teks: "Akuarium berbentuk balok seperti gambar diisi air sampai penuh. Volume air dalam akuarium adalah ....",
      opsi: ["50 liter", "3,75 liter", "37,5 liter", "375 liter"], kunci: 1,
      bahas: "Volume $= 25 \\times 15 \\times 10 = 3.750$ cm³ $= 3{,}75$ liter." },
    { tipe: "pg", stimulus: GB.segitigaSudut("72°", "48°"), teks: "Besar sudut yang belum diketahui pada segitiga di samping adalah ....",
      opsi: ["50°", "60°", "70°", "120°"], kunci: 1,
      bahas: "Jumlah sudut segitiga $180^\\circ$. Sudut ketiga $= 180 - 72 - 48 = 60^\\circ$." },
    { tipe: "pg", stimulus: GB.dadu(2, 1, 3, "Sisi atas 2, sisi depan 1, sisi kanan 3"), teks: "Gambar di samping adalah dadu standar (jumlah mata dadu pada sisi yang berhadapan selalu 7). Mata dadu pada sisi <b>belakang</b> adalah ....",
      opsi: ["4", "5", "6", "3"], kunci: 2,
      bahas: "Sisi belakang berhadapan dengan sisi depan (1). Jadi $7 - 1 = 6$." },
    { tipe: "bs", stimulus: GB.jaringKubus(["1", "2", "6", "5", "3", "4"], "Jaring-jaring dadu"), teks: "Jaring-jaring di samping dilipat menjadi dadu. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Sisi 1 berhadapan dengan sisi 6.", kunci: true },
        { teks: "Sisi 2 berhadapan dengan sisi 5.", kunci: true },
        { teks: "Sisi 3 berhadapan dengan sisi 4.", kunci: true },
        { teks: "Sisi 1 bersebelahan dengan sisi 6.", kunci: false }
      ],
      bahas: "Pada jaring berbentuk salib, sisi yang berselang satu dalam satu baris saling berhadapan: 1–6 dan 2–5. Sisi atas dan bawah juga berhadapan: 3–4. Karena 1 dan 6 berhadapan, keduanya tidak bersebelahan." },
    { tipe: "pg", stimulus: buah, teks: "Berdasarkan diagram, selisih buah yang terjual paling banyak dan paling sedikit adalah ....",
      opsi: ["10 kg", "15 kg", "20 kg", "25 kg"], kunci: 2,
      bahas: "Paling banyak Selasa 40 kg, paling sedikit Kamis 20 kg. Selisihnya 20 kg." },
    {
      tipe: "pg",
      stimulus: nilai,
      teks: "Berdasarkan tabel, banyak siswa yang mendapat nilai kurang dari 80 adalah ....",
      opsi: ["5 orang", "7 orang", "8 orang", "15 orang"],
      kunci: 1,
      bahas: "Nilai kurang dari 80 adalah 60 dan 70. Banyak siswanya $2 + 5 = 7$ orang."
    },
    { tipe: "bs", stimulus: nilai, teks: "Berdasarkan tabel nilai, tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Banyak siswa kelas 6A adalah 20 orang.", kunci: true },
        { teks: "Modus nilai ulangan adalah 80.", kunci: true },
        { teks: "Siswa yang mendapat nilai di atas 80 ada 7 orang.", kunci: false },
        { teks: "Siswa yang mendapat nilai 100 ada 2 orang.", kunci: true }
      ],
      bahas: "$2+5+8+3+2 = 20$ siswa. Nilai 80 paling banyak (8 siswa). Di atas 80: $3 + 2 = 5$ siswa, bukan 7. Nilai 100 diperoleh 2 siswa." }
  ]
});
}
