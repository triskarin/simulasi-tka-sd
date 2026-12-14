/* Matematika - SD Sederajat (Paket 5) — 30 soal: 20 PG, 5 PG kompleks, 5 benar/salah */
{
const sepatu = `<h4>Ukuran Sepatu Siswa Kelas 6B</h4>
<table><tr><th>Ukuran sepatu</th><th>34</th><th>35</th><th>36</th><th>37</th><th>38</th></tr>
<tr><th>Banyak siswa</th><td>4</td><td>7</td><td>9</td><td>5</td><td>3</td></tr></table>`;
const tabungan = piktogram("Tabungan Rina Setiap Bulan", [["Januari", 3], ["Februari", 4.5], ["Maret", 2], ["April", 5]],
  "Keterangan: ● = Rp10.000, ◐ = Rp5.000");

tambahPaket({
  id: "mtk-sd-5",
  mapel: "Matematika",
  jenjang: "SD Sederajat",
  paket: 5,
  durasi: 75,
  soal: [
    {
      tipe: "pg",
      teks: "Bentuk pecahan campuran dari $2{,}4$ adalah ....",
      opsi: ["$2\\frac{1}{4}$", "$2\\frac{2}{5}$", "$2\\frac{4}{5}$", "$2\\frac{1}{2}$"],
      kunci: 1,
      bahas: "$2{,}4 = 2\\frac{4}{10} = 2\\frac{2}{5}$."
    },
    {
      tipe: "pg",
      teks: "$\\frac{3}{8} + 0{,}25 + 12{,}5\\% = \\dots$",
      opsi: ["$\\frac{1}{2}$", "$\\frac{5}{8}$", "$\\frac{3}{4}$", "$\\frac{7}{8}$"],
      kunci: 2,
      bahas: "$\\frac{3}{8} = 0{,}375$ dan $12{,}5\\% = 0{,}125$. Jumlahnya $0{,}375 + 0{,}25 + 0{,}125 = 0{,}75 = \\frac{3}{4}$."
    },
    {
      tipe: "pg",
      teks: "$5 \\times 2\\frac{2}{3} = \\dots$",
      opsi: ["$13\\frac{1}{3}$", "$10\\frac{2}{3}$", "$10\\frac{1}{3}$", "$12\\frac{2}{3}$"],
      kunci: 0,
      bahas: "$2\\frac{2}{3} = \\frac{8}{3}$. Jadi $5 \\times \\frac{8}{3} = \\frac{40}{3} = 13\\frac{1}{3}$."
    },
    {
      tipe: "pg",
      teks: "Pak Tani memiliki sawah seluas $\\frac{3}{4}$ hektare. Seluas $\\frac{1}{3}$ hektare ditanami padi dan sisanya ditanami jagung. Luas sawah yang ditanami jagung adalah ....",
      opsi: ["$\\frac{5}{12}$ hektare", "$\\frac{1}{2}$ hektare", "$\\frac{2}{7}$ hektare", "$\\frac{7}{12}$ hektare"],
      kunci: 0,
      bahas: "Samakan penyebut menjadi 12: $\\frac{3}{4} - \\frac{1}{3} = \\frac{9}{12} - \\frac{4}{12} = \\frac{5}{12}$ hektare."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> bilangan yang nilainya di antara $\\frac{1}{3}$ dan $\\frac{3}{4}$. (Jawaban lebih dari satu)",
      opsi: ["$\\frac{1}{4}$", "$\\frac{1}{2}$", "$\\frac{2}{3}$", "$\\frac{4}{5}$", "$0{,}6$"],
      kunci: [1, 2, 4],
      bahas: "$\\frac{1}{3} \\approx 0{,}33$ dan $\\frac{3}{4} = 0{,}75$. Yang di antaranya: $\\frac{1}{2} = 0{,}5$, $\\frac{2}{3} \\approx 0{,}67$, dan $0{,}6$. $\\frac{1}{4} = 0{,}25$ terlalu kecil, $\\frac{4}{5} = 0{,}8$ terlalu besar."
    },
    {
      tipe: "pg",
      teks: "Kakak menabung Rp500.000 di bank. Bank memberikan bunga 6% per tahun. Jumlah tabungan Kakak setelah 1 tahun adalah ....",
      opsi: ["Rp503.000", "Rp530.000", "Rp560.000", "Rp600.000"],
      kunci: 1,
      bahas: "Bunga $= 6\\% \\times 500.000 = 30.000$. Tabungan $= 500.000 + 30.000 =$ Rp530.000."
    },
    {
      tipe: "pgk",
      teks: "Di kelas 6 terdapat 36 siswa. Hari ini 25% siswa tidak hadir. Pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: [
        "Siswa yang tidak hadir ada 9 orang.",
        "Siswa yang hadir ada 27 orang.",
        "Siswa yang hadir 75% dari seluruh siswa.",
        "Siswa yang tidak hadir ada 25 orang.",
        "Siswa yang hadir $\\frac{2}{3}$ dari seluruh siswa."
      ],
      kunci: [0, 1, 2],
      bahas: "$25\\% \\times 36 = 9$ siswa tidak hadir. Hadir $36 - 9 = 27$ siswa $= 75\\% = \\frac{3}{4}$ bagian, bukan $\\frac{2}{3}$."
    },
    {
      tipe: "pg",
      teks: "KPK dan FPB dari 40 dan 60 berturut-turut adalah ....",
      opsi: ["120 dan 20", "20 dan 120", "240 dan 10", "60 dan 20"],
      kunci: 0,
      bahas: "$40 = 2^3 \\times 5$ dan $60 = 2^2 \\times 3 \\times 5$. KPK $= 2^3 \\times 3 \\times 5 = 120$, FPB $= 2^2 \\times 5 = 20$."
    },
    {
      tipe: "pg",
      teks: "Ibu memiliki pita merah 84 cm dan pita biru 126 cm. Kedua pita akan dipotong menjadi bagian-bagian yang sama panjang dan sepanjang mungkin tanpa sisa. Panjang setiap potongan pita adalah ....",
      opsi: ["14 cm", "21 cm", "42 cm", "63 cm"],
      kunci: 2,
      bahas: "Panjang potongan terpanjang = FPB dari 84 dan 126 = 42 cm."
    },
    {
      tipe: "bs",
      teks: "Ani les menari setiap 3 hari, Budi les musik setiap 4 hari, dan Cici les renang setiap 6 hari. Mereka les pada hari yang sama tanggal 2 Januari. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "KPK dari 3, 4, dan 6 adalah 12.", kunci: true },
        { teks: "Mereka akan les pada hari yang sama lagi tanggal 14 Januari.", kunci: true },
        { teks: "Ani dan Budi les pada hari yang sama setiap 7 hari.", kunci: false },
        { teks: "Budi dan Cici les pada hari yang sama setiap 12 hari.", kunci: true }
      ],
      bahas: "KPK 3, 4, 6 = 12, jadi 2 Januari + 12 hari = 14 Januari. Ani dan Budi: KPK 3 dan 4 = 12 hari. Budi dan Cici: KPK 4 dan 6 = 12 hari."
    },
    {
      tipe: "pg",
      teks: "Tinggi badan Dodi 1 m 42 cm. Tinggi badan adiknya 95 cm. Selisih tinggi badan Dodi dan adiknya adalah ....",
      opsi: ["47 cm", "53 cm", "57 cm", "1,47 m"],
      kunci: 0,
      bahas: "1 m 42 cm $= 100 + 42 = 142$ cm. Selisihnya $142 - 95 = 47$ cm."
    },
    {
      tipe: "pg",
      teks: "Harga 4 buku tulis Rp18.000. Harga 10 buku tulis yang sama adalah ....",
      opsi: ["Rp36.000", "Rp40.000", "Rp45.000", "Rp72.000"],
      kunci: 2,
      bahas: "Harga 1 buku $= 18.000 : 4 = 4.500$. Harga 10 buku $= 45.000$."
    },
    {
      tipe: "pgk",
      teks: "Pilihlah <b>semua</b> pernyataan yang benar tentang satuan waktu. (Jawaban lebih dari satu)",
      opsi: ["2 jam = 120 menit", "3 menit = 180 detik", "2 pekan = 15 hari", "1 tahun = 12 bulan", "1 hari = 12 jam"],
      kunci: [0, 1, 3],
      bahas: "1 jam = 60 menit, jadi 2 jam = 120 menit. 1 menit = 60 detik, jadi 3 menit = 180 detik. 1 tahun = 12 bulan. Sedangkan 2 pekan = 14 hari dan 1 hari = 24 jam."
    },
    {
      tipe: "pg",
      teks: "Sebuah toko roti membuat 1.250 roti. Sebanyak 875 roti terjual. Sisa roti dikemas dalam kotak yang masing-masing berisi 5 roti. Banyak kotak yang diperlukan adalah ....",
      opsi: ["75 kotak", "175 kotak", "250 kotak", "70 kotak"],
      kunci: 0,
      bahas: "Sisa roti $1.250 - 875 = 375$. Banyak kotak $375 : 5 = 75$ kotak."
    },
    {
      tipe: "pg",
      teks: "Pertandingan sepak bola dimulai pukul 15.40 dan berlangsung selama 1 jam 50 menit. Pertandingan berakhir pukul ....",
      opsi: ["16.30", "17.20", "17.30", "18.10"],
      kunci: 2,
      bahas: "15.40 + 1 jam = 16.40. 16.40 + 50 menit = 17.30."
    },
    {
      tipe: "bs",
      teks: "Andi berlari sejauh 100 m dalam waktu 20 detik dengan kecepatan tetap. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Kecepatan Andi 5 meter per detik.", kunci: true },
        { teks: "Dalam 1 menit, Andi dapat berlari sejauh 300 m.", kunci: true },
        { teks: "Untuk berlari 400 m, Andi memerlukan waktu 1 menit.", kunci: false },
        { teks: "Dalam 10 detik, Andi berlari sejauh 50 m.", kunci: true }
      ],
      bahas: "$100 : 20 = 5$ m/detik. 1 menit = 60 detik, jadi $5 \\times 60 = 300$ m. Untuk 400 m perlu $400 : 5 = 80$ detik = 1 menit 20 detik."
    },
    {
      tipe: "pg",
      teks: "Jarak kota A dan kota B 210 km. Mobil dari kota A melaju ke kota B dengan kecepatan 40 km/jam. Pada saat yang sama, mobil dari kota B melaju ke kota A dengan kecepatan 30 km/jam. Keduanya berangkat pukul 07.00. Kedua mobil akan berpapasan pukul ....",
      opsi: ["09.00", "09.30", "10.00", "10.30"],
      kunci: 2,
      bahas: "Waktu berpapasan $= \\frac{\\text{jarak}}{\\text{jumlah kecepatan}} = \\frac{210}{40 + 30} = 3$ jam. 07.00 + 3 jam = 10.00."
    },
    {
      tipe: "bs",
      stimulus: GB.persegiPanjang("15 cm", "10 cm", "Persegi panjang"),
      teks: "Perhatikan gambar persegi panjang. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Keliling persegi panjang tersebut 50 cm.", kunci: true },
        { teks: "Luas persegi panjang tersebut 150 cm².", kunci: true },
        { teks: "Jika lebarnya ditambah 2 cm, luasnya menjadi 180 cm².", kunci: true },
        { teks: "Keliling dan luas persegi panjang tersebut sama besar.", kunci: false }
      ],
      bahas: "Keliling $= 2 \\times (15 + 10) = 50$ cm, luas $= 15 \\times 10 = 150$ cm². Jika lebar 12 cm, luas $= 15 \\times 12 = 180$ cm²."
    },
    {
      tipe: "pg",
      stimulus: GB.jajargenjang("12 cm", "t", "Luas jajargenjang = 96 cm²"),
      teks: "Sebuah jajargenjang memiliki luas 96 cm² dan alas 12 cm seperti gambar. Tinggi jajargenjang ($t$) adalah ....",
      opsi: ["6 cm", "8 cm", "12 cm", "84 cm"],
      kunci: 1,
      bahas: "Tinggi $= \\text{luas} : \\text{alas} = 96 : 12 = 8$ cm."
    },
    {
      tipe: "pg",
      stimulus: GB.trapesium("8 cm", "14 cm", "5 cm", "Trapesium"),
      teks: "Perhatikan gambar trapesium. Luas trapesium tersebut adalah ....",
      opsi: ["55 cm²", "110 cm²", "70 cm²", "27 cm²"],
      kunci: 0,
      bahas: "Luas $= \\frac{(8 + 14) \\times 5}{2} = \\frac{110}{2} = 55$ cm²."
    },
    {
      tipe: "pg",
      stimulus: GB.segitiga("16 cm", "10 cm"),
      teks: "Perhatikan gambar segitiga. Luas segitiga tersebut adalah ....",
      opsi: ["80 cm²", "160 cm²", "26 cm²", "40 cm²"],
      kunci: 0,
      bahas: "Luas segitiga $= \\frac{1}{2} \\times$ alas $\\times$ tinggi $= \\frac{1}{2} \\times 16 \\times 10 = 80$ cm²."
    },
    {
      tipe: "pg",
      teks: "Besar sudut terkecil yang dibentuk jarum panjang dan jarum pendek jam pada pukul 05.00 adalah ....",
      opsi: ["150°", "120°", "135°", "165°"],
      kunci: 0,
      bahas: "Satu putaran jam $360^\\circ$ dibagi 12 angka, jadi jarak antarangka $30^\\circ$. Pukul 05.00, jarum pendek di angka 5 dan jarum panjang di angka 12, berjarak 5 angka: $5 \\times 30^\\circ = 150^\\circ$."
    },
    {
      tipe: "pgk",
      teks: "Segi banyak beraturan adalah bangun datar yang semua sisinya sama panjang dan semua sudutnya sama besar. Pilihlah <b>semua</b> bangun yang termasuk segi banyak beraturan. (Jawaban lebih dari satu)",
      opsi: ["Persegi", "Segitiga sama sisi", "Persegi panjang", "Segi enam yang semua sisi dan sudutnya sama", "Belah ketupat"],
      kunci: [0, 1, 3],
      bahas: "Persegi, segitiga sama sisi, dan segi enam beraturan memiliki sisi sama panjang dan sudut sama besar. Persegi panjang sisinya tidak semua sama, sedangkan belah ketupat sudutnya tidak semua sama."
    },
    {
      tipe: "pg",
      stimulus: GB.susunKubus([[1, 0, 2], [1, 2, 3]], "Susunan kubus satuan"),
      teks: "Perhatikan susunan kubus pada gambar. Gambar tampak depan dari susunan kubus tersebut adalah ....",
      opsi: [GB.tampak([[1, 0, 2], [1, 2, 3]], "depan"), GB.tampak([[1, 0, 2], [1, 2, 3]], "atas"), GB.kolom([3, 2, 1]), GB.kolom([2, 2, 3])],
      kunci: 0,
      bahas: "Dari depan, yang terlihat adalah tumpukan tertinggi pada setiap kolom: kolom kiri 1 kubus, kolom tengah 2 kubus, dan kolom kanan 3 kubus."
    },
    {
      tipe: "bs",
      stimulus: GB.kubus("4 cm", "Kubus"),
      teks: "Perhatikan gambar kubus. Tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Luas satu sisi kubus tersebut 16 cm².", kunci: true },
        { teks: "Volume kubus tersebut 64 cm³.", kunci: true },
        { teks: "Jika rusuknya dijadikan 8 cm, volumenya menjadi 2 kali lipat.", kunci: false },
        { teks: "Kubus tersebut memiliki 12 rusuk yang sama panjang.", kunci: true }
      ],
      bahas: "Luas satu sisi $= 4 \\times 4 = 16$ cm², volume $= 4^3 = 64$ cm³. Jika rusuk 8 cm, volume $= 512$ cm³, yaitu 8 kali lipat."
    },
    {
      tipe: "pg",
      stimulus: GB.dadu(6, 3, 5, "Sisi atas 6, sisi depan 3, sisi kanan 5"),
      teks: "Gambar di samping adalah dadu standar (jumlah mata dadu pada sisi yang berhadapan selalu 7). Jumlah mata dadu pada sisi <b>bawah</b> dan sisi <b>kiri</b> adalah ....",
      opsi: ["3", "5", "7", "9"],
      kunci: 0,
      bahas: "Sisi bawah berhadapan dengan sisi atas: $7 - 6 = 1$. Sisi kiri berhadapan dengan sisi kanan: $7 - 5 = 2$. Jumlahnya $1 + 2 = 3$."
    },
    {
      tipe: "pg",
      stimulus: GB.balok(40, 30, 20, "40 cm", "30 cm", "20 cm", "Kardus"),
      teks: "Sebuah kardus berbentuk balok seperti gambar akan diisi kotak-kotak berbentuk kubus dengan rusuk 10 cm. Banyak kotak kubus paling banyak yang dapat dimasukkan adalah ....",
      opsi: ["12 kotak", "18 kotak", "24 kotak", "36 kotak"],
      kunci: 2,
      bahas: "Panjang muat $40 : 10 = 4$, lebar $30 : 10 = 3$, tinggi $20 : 10 = 2$. Banyak kotak $= 4 \\times 3 \\times 2 = 24$."
    },
    {
      tipe: "pg",
      stimulus: sepatu,
      teks: "Modus ukuran sepatu siswa kelas 6B adalah ....",
      opsi: ["35", "36", "37", "9"],
      kunci: 1,
      bahas: "Modus adalah data yang paling sering muncul. Ukuran 36 dipakai oleh 9 siswa, paling banyak."
    },
    {
      tipe: "pgk",
      stimulus: sepatu,
      teks: "Berdasarkan tabel, pilihlah <b>semua</b> pernyataan yang benar. (Jawaban lebih dari satu)",
      opsi: [
        "Banyak siswa kelas 6B adalah 28 orang.",
        "Ukuran sepatu 38 paling sedikit dipakai siswa.",
        "Siswa yang ukuran sepatunya lebih dari 36 ada 8 orang.",
        "Siswa dengan ukuran 35 dua kali lipat siswa dengan ukuran 34.",
        "Siswa yang memakai sepatu ukuran 37 ada 7 orang."
      ],
      kunci: [0, 1, 2],
      bahas: "Jumlah $4+7+9+5+3 = 28$. Ukuran 38 hanya 3 siswa. Lebih dari 36: $5 + 3 = 8$. Dua kali 4 adalah 8, bukan 7. Siswa ukuran 37 ada 5 orang, bukan 7."
    },
    {
      tipe: "bs",
      stimulus: tabungan,
      teks: "Berdasarkan piktogram, tentukan benar atau salah setiap pernyataan berikut.",
      pernyataan: [
        { teks: "Jumlah tabungan Rina selama empat bulan adalah Rp145.000.", kunci: true },
        { teks: "Tabungan Rina pada bulan Februari adalah Rp45.000.", kunci: true },
        { teks: "Tabungan paling sedikit terjadi pada bulan Maret.", kunci: true },
        { teks: "Tabungan bulan April dua kali tabungan bulan Januari.", kunci: false }
      ],
      bahas: "Januari Rp30.000, Februari Rp45.000, Maret Rp20.000, April Rp50.000; jumlah Rp145.000. Dua kali Januari adalah Rp60.000, bukan Rp50.000."
    }
  ]
});
}
