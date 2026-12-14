/* Matematika - SD Sederajat (Paket 1) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah */
{
const panen = piktogram("Hasil Panen Jeruk Pak Rahmat", [["Senin", 4], ["Selasa", 3.5], ["Rabu", 6], ["Kamis", 2], ["Jumat", 5]],
  "Keterangan: ● = 10 kg, ◐ = 5 kg");

tambahPaket({
  id: "mtk-sd-1",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 1,
  durasi: 75,
  soal: [
    {
      tipe: "pg",
      teks: "Pecahan yang senilai dengan $\\frac{3}{5}$ adalah ....",
      opsi: ["$\\frac{6}{15}$", "$\\frac{9}{15}$", "$\\frac{12}{25}$", "$\\frac{15}{20}$"],
      kunci: 1,
      bahas: "Pembilang dan penyebut dikali bilangan yang sama: $\\frac{3 \\times 3}{5 \\times 3} = \\frac{9}{15}$."
    },
    {
      tipe: "pg",
      teks: "Urutan bilangan $0{,}6;\\ \\frac{3}{4};\\ 55\\%;\\ \\frac{2}{3}$ dari yang terkecil adalah ....",
      opsi: [
        "$55\\%;\\ 0{,}6;\\ \\frac{2}{3};\\ \\frac{3}{4}$",
        "$0{,}6;\\ 55\\%;\\ \\frac{2}{3};\\ \\frac{3}{4}$",
        "$55\\%;\\ \\frac{2}{3};\\ 0{,}6;\\ \\frac{3}{4}$",
        "$\\frac{3}{4};\\ \\frac{2}{3};\\ 0{,}6;\\ 55\\%$"
      ],
      kunci: 0,
      bahas: "Ubah ke desimal: $0{,}6$; $\\frac{3}{4} = 0{,}75$; $55\\% = 0{,}55$; $\\frac{2}{3} \\approx 0{,}67$. Urutannya $0{,}55;\\ 0{,}6;\\ 0{,}67;\\ 0{,}75$."
    },
    {
      tipe: "pg",
      teks: "$\\frac{3}{4} + 0{,}5 - 25\\% = \\dots$",
      opsi: ["$\\frac{1}{2}$", "$1$", "$1\\frac{1}{4}$", "$1\\frac{1}{2}$"],
      kunci: 1,
      bahas: "$\\frac{3}{4} = 0{,}75$ dan $25\\% = 0{,}25$. Jadi $0{,}75 + 0{,}5 - 0{,}25 = 1$."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: ["$0{,}35 = \\frac{7}{20}$", "$\\frac{3}{4} = 75\\%$", "$\\frac{1}{8} = 0{,}8$", "$2{,}5 = 250\\%$", "$12\\% = 0{,}012$"],
      kunci: [0, 1, 3],
      bahas: "$0{,}35 = \\frac{35}{100} = \\frac{7}{20}$ (benar). $\\frac{3}{4} = 75\\%$ (benar). $\\frac{1}{8} = 0{,}125$ (salah). $2{,}5 = 250\\%$ (benar). $12\\% = 0{,}12$ (salah)."
    },
    {
      tipe: "pg",
      teks: "$2\\frac{1}{2} + 1\\frac{3}{4} = \\dots$",
      opsi: ["$3\\frac{1}{4}$", "$3\\frac{3}{4}$", "$4\\frac{1}{4}$", "$4\\frac{1}{2}$"],
      kunci: 2,
      bahas: "$2\\frac{2}{4} + 1\\frac{3}{4} = 3\\frac{5}{4} = 4\\frac{1}{4}$."
    },
    {
      tipe: "pg",
      stimulus: GB.pecahan(8, 6, "Bagian yang diarsir"),
      teks: "Pecahan yang senilai dengan bagian yang diarsir pada gambar adalah ....",
      opsi: ["$\\frac{3}{4}$", "$\\frac{2}{3}$", "$\\frac{6}{10}$", "$\\frac{5}{8}$"],
      kunci: 0,
      bahas: "Ada 6 dari 8 bagian yang diarsir, yaitu $\\frac{6}{8}$. Pembilang dan penyebut dibagi 2: $\\frac{6}{8} = \\frac{3}{4}$."
    },
    {
      tipe: "pg",
      teks: "$2\\frac{1}{4} : 3 = \\dots$",
      opsi: ["$\\frac{3}{4}$", "$6\\frac{3}{4}$", "$\\frac{1}{4}$", "$1\\frac{1}{3}$"],
      kunci: 0,
      bahas: "$2\\frac{1}{4} = \\frac{9}{4}$. Membagi dengan 3 sama dengan mengalikan $\\frac{1}{3}$: $\\frac{9}{4} \\times \\frac{1}{3} = \\frac{9}{12} = \\frac{3}{4}$."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> bilangan yang nilainya sama dengan $\\frac{1}{2}$. (Jawaban lebih dari satu)",
      opsi: ["$0{,}5$", "$50\\%$", "$\\frac{2}{4}$", "$\\frac{5}{100}$", "$0{,}05$"],
      kunci: [0, 1, 2],
      bahas: "$\\frac{1}{2} = 0{,}5 = 50\\% = \\frac{2}{4}$. Sedangkan $\\frac{5}{100} = 0{,}05$, nilainya jauh lebih kecil."
    },
    {
      tipe: "pg",
      teks: "Ibu membeli 3 kg beras seharga Rp12.500 per kg dan 2 liter minyak goreng seharga Rp18.000 per liter. Ibu membayar dengan uang Rp100.000. Uang kembalian yang diterima Ibu adalah ....",
      opsi: ["Rp23.500", "Rp26.500", "Rp36.000", "Rp73.500"],
      kunci: 1,
      bahas: "Beras: $3 \\times 12.500 = 37.500$. Minyak: $2 \\times 18.000 = 36.000$. Total Rp73.500, kembalian $100.000 - 73.500 =$ Rp26.500."
    },
    {
      tipe: "pg",
      teks: "Pak Danu memiliki 6 kotak telur. Setiap kotak berisi 30 butir. Sebanyak 20 butir telur pecah. Sisa telur dijual dengan harga Rp2.000 per butir. Uang yang diterima Pak Danu adalah ....",
      opsi: ["Rp300.000", "Rp320.000", "Rp340.000", "Rp360.000"],
      kunci: 1,
      bahas: "Jumlah telur $6 \\times 30 = 180$ butir. Sisa $180 - 20 = 160$ butir. Uang $160 \\times 2.000 =$ Rp320.000."
    },
    {
      tipe: "pg",
      teks: "$2$ liter $+ 15$ dL $+ 350$ mL $= \\dots$ mL",
      opsi: ["3.850", "2.365", "5.350", "3.650"],
      kunci: 0,
      bahas: "$2$ liter $= 2.000$ mL dan $15$ dL $= 1.500$ mL (1 dL = 100 mL). Jadi $2.000 + 1.500 + 350 = 3.850$ mL."
    },
    {
      tipe: "pg",
      teks: "Lampu A menyala setiap 12 detik dan lampu B menyala setiap 18 detik. Kedua lampu menyala bersamaan pada pukul 08.00.00. Kedua lampu akan menyala bersamaan lagi pada pukul ....",
      opsi: ["08.00.30", "08.00.36", "08.00.54", "08.01.12"],
      kunci: 1,
      bahas: "Cari KPK dari 12 dan 18. $12 = 2^2 \\times 3$, $18 = 2 \\times 3^2$, KPK $= 2^2 \\times 3^2 = 36$ detik. Jadi pukul 08.00.36."
    },
    {
      tipe: "pg",
      teks: "Bu Guru memiliki 48 buku tulis dan 72 pensil. Semua buku dan pensil akan dibagikan kepada siswa sebanyak-banyaknya dengan jumlah yang sama untuk setiap siswa. Setiap siswa akan mendapat ....",
      opsi: ["2 buku tulis dan 3 pensil", "3 buku tulis dan 2 pensil", "4 buku tulis dan 6 pensil", "6 buku tulis dan 9 pensil"],
      kunci: 0,
      bahas: "FPB dari 48 dan 72 adalah 24, jadi ada 24 siswa. Setiap siswa mendapat $48 : 24 = 2$ buku tulis dan $72 : 24 = 3$ pensil."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> bilangan prima di bawah ini. (Jawaban lebih dari satu)",
      opsi: ["2", "9", "11", "15", "17"],
      kunci: [0, 2, 4],
      bahas: "Bilangan prima hanya punya dua faktor, yaitu 1 dan dirinya sendiri: 2, 11, dan 17. Angka $9 = 3 \\times 3$ dan $15 = 3 \\times 5$ bukan prima."
    },
    {
      tipe: "pgk",
      teks: "Pada dadu standar, jumlah mata dadu pada dua sisi yang saling berhadapan selalu 7. Pilihlah <b>semua</b> pasangan mata dadu yang saling <b>berhadapan</b>. (Jawaban lebih dari satu)",
      opsi: ["1 dan 6", "2 dan 5", "3 dan 5", "3 dan 4", "2 dan 4"],
      kunci: [0, 1, 3],
      bahas: "Pasangan yang berjumlah 7: 1 dan 6, 2 dan 5, 3 dan 4. Pasangan 3 dan 5 (8) serta 2 dan 4 (6) tidak berhadapan."
    },
    {
      tipe: "bs",
      teks: "Tentukan benar atau salah setiap pernyataan tentang satuan ukuran berikut.",
      pernyataan: [
        { teks: "2,5 km = 2.500 m", kunci: true },
        { teks: "3 jam = 180 menit", kunci: true },
        { teks: "1,5 kg = 150 g", kunci: false },
        { teks: "2 liter = 2.000 mL", kunci: true }
      ],
      bahas: "1 km = 1.000 m, 1 jam = 60 menit, 1 kg = 1.000 g sehingga 1,5 kg = 1.500 g, dan 1 liter = 1.000 mL."
    },
    {
      tipe: "pg",
      teks: "Dina berangkat ke rumah nenek pukul 06.45. Perjalanan memerlukan waktu 1 jam 35 menit. Dina tiba di rumah nenek pukul ....",
      opsi: ["07.20", "08.10", "08.20", "08.30"],
      kunci: 2,
      bahas: "06.45 + 1 jam = 07.45. Ditambah 35 menit: 07.45 + 15 menit = 08.00, sisa 20 menit sehingga 08.20."
    },
    {
      tipe: "pg",
      teks: "Ayah mengendarai sepeda motor dengan kecepatan rata-rata 40 km/jam selama 2 jam 30 menit. Jarak yang ditempuh Ayah adalah ....",
      opsi: ["80 km", "90 km", "100 km", "120 km"],
      kunci: 2,
      bahas: "2 jam 30 menit = 2,5 jam. Jarak = kecepatan × waktu = $40 \\times 2{,}5 = 100$ km."
    },
    {
      tipe: "pg",
      stimulus: GB.dadu(1, 2, 3, "Sisi atas 1, sisi depan 2, sisi kanan 3"),
      teks: "Gambar di samping adalah sebuah dadu standar. Jumlah mata dadu pada dua sisi yang berhadapan selalu 7. Jumlah mata dadu pada tiga sisi yang <b>tidak terlihat</b> adalah ....",
      opsi: ["6", "12", "15", "21"],
      kunci: 2,
      bahas: "Sisi yang tidak terlihat berhadapan dengan sisi yang terlihat: bawah $7 - 1 = 6$, belakang $7 - 2 = 5$, kiri $7 - 3 = 4$. Jumlahnya $6 + 5 + 4 = 15$."
    },
    {
      tipe: "bs",
      stimulus: GB.persegiPanjang("8 cm", "5 cm"),
      teks: "Sebuah persegi panjang memiliki panjang 8 cm dan lebar 5 cm. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Keliling persegi panjang tersebut 26 cm.", kunci: true },
        { teks: "Luas persegi panjang tersebut 40 cm².", kunci: true },
        { teks: "Keliling persegi panjang tersebut 40 cm.", kunci: false },
        { teks: "Jika panjangnya dijadikan dua kali lipat, luasnya menjadi 80 cm².", kunci: true }
      ],
      bahas: "Keliling $= 2 \\times (8 + 5) = 26$ cm. Luas $= 8 \\times 5 = 40$ cm². Jika panjang 16 cm, luas $= 16 \\times 5 = 80$ cm²."
    },
    {
      tipe: "pg",
      stimulus: GB.segitiga("14 cm", "9 cm"),
      teks: "Sebuah segitiga memiliki alas 14 cm dan tinggi 9 cm. Luas segitiga tersebut adalah ....",
      opsi: ["23 cm²", "63 cm²", "126 cm²", "46 cm²"],
      kunci: 1,
      bahas: "Luas segitiga $= \\frac{1}{2} \\times a \\times t = \\frac{1}{2} \\times 14 \\times 9 = 63$ cm²."
    },
    {
      tipe: "pg",
      stimulus: GB.segiBanyak(6, "7 m", "Taman berbentuk segi enam beraturan"),
      teks: "Sebuah taman berbentuk segi enam beraturan dengan panjang sisi 7 m seperti gambar. Pak Dodi berlari mengelilingi taman itu sebanyak 3 kali. Jarak yang ditempuh Pak Dodi adalah ....",
      opsi: ["42 m", "126 m", "84 m", "147 m"],
      kunci: 1,
      bahas: "Segi enam beraturan memiliki 6 sisi sama panjang. Keliling $= 6 \\times 7 = 42$ m. Tiga kali putaran: $3 \\times 42 = 126$ m."
    },
    {
      tipe: "pg",
      stimulus: GB.kubus("6 cm"),
      teks: "Sebuah kotak berbentuk kubus memiliki panjang rusuk 6 cm. Volume kotak tersebut adalah ....",
      opsi: ["36 cm³", "72 cm³", "216 cm³", "236 cm³"],
      kunci: 2,
      bahas: "Volume kubus $= s \\times s \\times s = 6 \\times 6 \\times 6 = 216$ cm³."
    },
    {
      tipe: "pg",
      stimulus: GB.balok(60, 40, 50, "60 cm", "40 cm", "50 cm"),
      teks: "Sebuah akuarium berbentuk balok berukuran panjang 60 cm, lebar 40 cm, dan tinggi 50 cm. Akuarium diisi air sampai penuh. Volume air dalam akuarium adalah ....",
      opsi: ["12 liter", "120 liter", "1.200 liter", "12.000 liter"],
      kunci: 1,
      bahas: "Volume $= 60 \\times 40 \\times 50 = 120.000$ cm³. Karena 1 liter = 1.000 cm³, volumenya 120 liter."
    },
    {
      tipe: "bs",
      teks: "Perhatikan jarum jam pada pukul tertentu. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Pada pukul 03.00, jarum jam membentuk sudut siku-siku.", kunci: true },
        { teks: "Pada pukul 06.00, jarum jam membentuk sudut lurus (180°).", kunci: true },
        { teks: "Pada pukul 02.00, jarum jam membentuk sudut 90°.", kunci: false },
        { teks: "Sudut 120° termasuk sudut tumpul.", kunci: true }
      ],
      bahas: "Satu angka jam = 30°. Pukul 03.00 = $3 \\times 30^\\circ = 90^\\circ$, pukul 06.00 = $180^\\circ$, pukul 02.00 = $60^\\circ$. Sudut tumpul besarnya antara 90° dan 180°."
    },
    {
      tipe: "pgk",
      stimulus: GB.belahKetupat("Belah ketupat"),
      teks: "Pilihlah <b>semua</b> sifat yang dimiliki bangun belah ketupat. (Jawaban lebih dari satu)",
      opsi: [
        "Keempat sisinya sama panjang",
        "Kedua diagonalnya saling tegak lurus",
        "Keempat sudutnya siku-siku",
        "Sudut-sudut yang berhadapan sama besar",
        "Hanya memiliki sepasang sisi sejajar"
      ],
      kunci: [0, 1, 3],
      bahas: "Belah ketupat memiliki 4 sisi sama panjang, diagonal saling tegak lurus, dan sudut berhadapan sama besar. Sudutnya tidak harus siku-siku, dan sisinya sejajar dua pasang."
    },
    {
      tipe: "bs",
      stimulus: GB.susunKubus([[1, 1, 0], [2, 2, 1]], "Susunan kubus satuan", true),
      teks: "Gambar di samping adalah susunan kubus satuan beserta denahnya. Angka pada denah menunjukkan banyak kubus pada setiap tumpukan. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Banyak kubus satuan pada susunan itu ada 7.", kunci: true },
        { teks: "Tampak depan susunan itu terdiri atas 5 persegi.", kunci: true },
        { teks: "Tampak atas susunan itu terdiri atas 6 persegi.", kunci: false },
        { teks: "Jika panjang rusuk setiap kubus 2 cm, volume susunan itu 14 cm³.", kunci: false }
      ],
      bahas: "Baris depan berisi 1 + 1 = 2 kubus dan baris belakang 2 + 2 + 1 = 5 kubus, jadi ada 7 kubus. Tampak depan: tinggi tiap kolom 2, 2, 1 sehingga ada 5 persegi. Tampak atas: ada 5 petak yang terisi (2 di depan, 3 di belakang), bukan 6. Volume satu kubus $2 \\times 2 \\times 2 = 8$ cm³, sehingga volume susunan $7 \\times 8 = 56$ cm³."
    },
    {
      tipe: "pg",
      stimulus: panen,
      teks: "Selisih hasil panen jeruk terbanyak dan tersedikit adalah ....",
      opsi: ["30 kg", "40 kg", "50 kg", "60 kg"],
      kunci: 1,
      bahas: "Panen terbanyak hari Rabu (60 kg), tersedikit hari Kamis (20 kg). Selisihnya $60 - 20 = 40$ kg."
    },
    {
      tipe: "pg",
      stimulus: panen,
      teks: "Jumlah seluruh hasil panen jeruk Pak Rahmat dari Senin sampai Jumat adalah ....",
      opsi: ["195 kg", "200 kg", "205 kg", "210 kg"],
      kunci: 2,
      bahas: "Senin 40, Selasa 35, Rabu 60, Kamis 20, Jumat 50. Jumlahnya $40 + 35 + 60 + 20 + 50 = 205$ kg."
    },
    {
      tipe: "bs",
      stimulus: panen,
      teks: "Berdasarkan piktogram, tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Hasil panen paling banyak terjadi pada hari Rabu.", kunci: true },
        { teks: "Hasil panen hari Selasa adalah 35 kg.", kunci: true },
        { teks: "Hasil panen hari Kamis setengah dari hasil panen hari Senin.", kunci: true },
        { teks: "Hasil panen hari Jumat lebih sedikit daripada hari Senin.", kunci: false }
      ],
      bahas: "Rabu 60 kg (terbanyak). Selasa 3,5 simbol = 35 kg. Kamis 20 kg = setengah dari Senin 40 kg. Jumat 50 kg lebih banyak daripada Senin."
    }
  ]
});
}
