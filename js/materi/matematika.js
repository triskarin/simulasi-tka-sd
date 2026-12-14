/* MATERI BELAJAR — MATEMATIKA SD (mengikuti kisi-kisi TKA SD: Bilangan, Pengukuran, Geometri, Data) */

tambahMateri({
  id: "mtk-pecahan",
  mapel: "Matematika",
  judul: "Pecahan, Desimal, dan Persen",
  ringkas: "Pecahan senilai, mengubah bentuk, membandingkan, dan operasi hitung pecahan.",
  isi: `
<h4>1. Pecahan senilai dan menyederhanakan</h4>
<p>Pecahan senilai adalah pecahan yang nilainya sama walaupun angkanya berbeda. Caranya: kalikan atau bagi pembilang dan penyebut dengan bilangan yang <b>sama</b>.</p>
<div class="rumus">$\\frac{2}{3} = \\frac{2 \\times 2}{3 \\times 2} = \\frac{4}{6}$ &nbsp;&nbsp; dan &nbsp;&nbsp; $\\frac{12}{16} = \\frac{12 : 4}{16 : 4} = \\frac{3}{4}$</div>
<p>Untuk menyederhanakan, bagi pembilang dan penyebut dengan FPB keduanya.</p>

<h4>2. Mengubah bentuk pecahan, desimal, dan persen</h4>
<table>
<tr><th>Dari</th><th>Ke</th><th>Caranya</th><th>Contoh</th></tr>
<tr><td>Pecahan</td><td>Desimal</td><td>Ubah penyebut menjadi 10, 100, 1.000 atau bagi pembilang dengan penyebut</td><td>$\\frac{3}{4} = \\frac{75}{100} = 0{,}75$</td></tr>
<tr><td>Pecahan</td><td>Persen</td><td>Kalikan dengan 100%</td><td>$\\frac{2}{5} \\times 100\\% = 40\\%$</td></tr>
<tr><td>Persen</td><td>Pecahan</td><td>Tulis per 100, lalu sederhanakan</td><td>$25\\% = \\frac{25}{100} = \\frac{1}{4}$</td></tr>
<tr><td>Desimal</td><td>Pecahan</td><td>Lihat banyak angka di belakang koma</td><td>$0{,}35 = \\frac{35}{100} = \\frac{7}{20}$</td></tr>
</table>
<div class="tips"><b>Hafalkan:</b> $\\frac{1}{2} = 0{,}5 = 50\\%$ · $\\frac{1}{4} = 0{,}25 = 25\\%$ · $\\frac{3}{4} = 0{,}75 = 75\\%$ · $\\frac{1}{5} = 0{,}2 = 20\\%$ · $\\frac{1}{8} = 0{,}125 = 12{,}5\\%$</div>

<h4>3. Membandingkan dan mengurutkan</h4>
<p>Ubah semua bilangan ke bentuk yang sama, paling mudah ke <b>desimal</b>, lalu bandingkan. Contoh: urutkan $0{,}6;\\ \\frac{3}{4};\\ 55\\%$ → $0{,}6;\\ 0{,}75;\\ 0{,}55$ → dari terkecil: $55\\%;\\ 0{,}6;\\ \\frac{3}{4}$.</p>

<h4>4. Operasi hitung pecahan</h4>
<table>
<tr><th>Operasi</th><th>Aturan</th><th>Contoh</th></tr>
<tr><td>Penjumlahan / pengurangan</td><td>Samakan penyebut dulu (pakai KPK)</td><td>$\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$</td></tr>
<tr><td>Perkalian</td><td>Pembilang × pembilang, penyebut × penyebut</td><td>$\\frac{3}{4} \\times \\frac{2}{5} = \\frac{6}{20} = \\frac{3}{10}$</td></tr>
<tr><td>Pembagian</td><td>Ubah menjadi perkalian dengan kebalikan pecahan kedua</td><td>$\\frac{3}{4} : \\frac{1}{2} = \\frac{3}{4} \\times \\frac{2}{1} = 1\\frac{1}{2}$</td></tr>
<tr><td>Pecahan campuran</td><td>Ubah dulu ke pecahan biasa</td><td>$2\\frac{1}{4} = \\frac{2 \\times 4 + 1}{4} = \\frac{9}{4}$</td></tr>
</table>

<h4>5. Persen dari suatu bilangan</h4>
<div class="rumus">$a\\%$ dari $b$ $= \\frac{a}{100} \\times b$ &nbsp;&nbsp; Contoh: $40\\%$ dari $75 = \\frac{40}{100} \\times 75 = 30$</div>
<p>Diskon: harga setelah diskon = harga awal − (persen diskon × harga awal).</p>`,
  contoh: [
    {
      soal: "$\\frac{3}{4} + 0{,}5 - 25\\% = \\dots$",
      bahas: "Ubah semuanya ke desimal: $\\frac{3}{4} = 0{,}75$ dan $25\\% = 0{,}25$.<br>$0{,}75 + 0{,}5 - 0{,}25 = 1$."
    },
    {
      soal: "Harga sepatu Rp120.000 mendapat diskon 25%. Berapa harga yang harus dibayar?",
      bahas: "Diskon $= 25\\% \\times 120.000 = \\frac{1}{4} \\times 120.000 = 30.000$.<br>Harga bayar $= 120.000 - 30.000 =$ Rp90.000."
    }
  ],
  latihan: [
    { teks: "Pecahan $\\frac{18}{24}$ jika disederhanakan menjadi ....", opsi: ["$\\frac{2}{3}$", "$\\frac{3}{4}$", "$\\frac{6}{8}$", "$\\frac{9}{12}$"], kunci: 1, bahas: "FPB 18 dan 24 adalah 6: $\\frac{18 : 6}{24 : 6} = \\frac{3}{4}$." },
    { teks: "$0{,}4$ dalam bentuk persen adalah ....", opsi: ["4%", "40%", "0,4%", "400%"], kunci: 1, bahas: "$0{,}4 \\times 100\\% = 40\\%$." },
    { teks: "$\\frac{2}{3} + \\frac{1}{6} = \\dots$", opsi: ["$\\frac{3}{9}$", "$\\frac{3}{6}$", "$\\frac{5}{6}$", "$1$"], kunci: 2, bahas: "$\\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$." },
    { teks: "$\\frac{4}{5} : \\frac{2}{5} = \\dots$", opsi: ["$\\frac{8}{25}$", "$\\frac{1}{2}$", "$2$", "$\\frac{6}{5}$"], kunci: 2, bahas: "$\\frac{4}{5} \\times \\frac{5}{2} = \\frac{20}{10} = 2$." },
    { teks: "$20\\%$ dari 150 adalah ....", opsi: ["20", "30", "75", "130"], kunci: 1, bahas: "$\\frac{20}{100} \\times 150 = 30$." }
  ]
});

tambahMateri({
  id: "mtk-kpk-fpb",
  mapel: "Matematika",
  judul: "KPK, FPB, dan Bilangan Bulat",
  ringkas: "Faktor, kelipatan, bilangan prima, KPK & FPB dalam soal cerita, serta bilangan negatif.",
  isi: `
<h4>1. Faktor, kelipatan, dan bilangan prima</h4>
<ul>
<li><b>Faktor</b> 12: bilangan yang membagi habis 12 → 1, 2, 3, 4, 6, 12.</li>
<li><b>Kelipatan</b> 4: hasil kali 4 dengan 1, 2, 3, ... → 4, 8, 12, 16, ...</li>
<li><b>Bilangan prima</b>: hanya punya dua faktor, yaitu 1 dan dirinya sendiri → 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, ... (1 bukan prima, 2 satu-satunya prima genap).</li>
</ul>

<h4>2. Faktorisasi prima dengan pohon faktor</h4>
<p>Bagi terus dengan bilangan prima sampai habis. Contoh: $60 = 2 \\times 30 = 2 \\times 2 \\times 15 = 2 \\times 2 \\times 3 \\times 5 = 2^2 \\times 3 \\times 5$.</p>

<h4>3. Mencari KPK dan FPB</h4>
<div class="rumus"><b>KPK</b>: kalikan semua faktor prima, ambil pangkat <b>terbesar</b>.<br><b>FPB</b>: kalikan faktor prima yang <b>sama</b>, ambil pangkat <b>terkecil</b>.</div>
<p>Contoh 12 dan 18: $12 = 2^2 \\times 3$, $18 = 2 \\times 3^2$ → KPK $= 2^2 \\times 3^2 = 36$, FPB $= 2 \\times 3 = 6$.</p>

<h4>4. Kapan memakai KPK atau FPB?</h4>
<table>
<tr><th>KPK</th><th>FPB</th></tr>
<tr><td>Kejadian berulang yang akan <b>bersamaan lagi</b>: lampu berkedip, jadwal les, bus berangkat.</td><td><b>Membagi</b> benda sama banyak sebanyak-banyaknya: kantong, kotak, anak, potongan pita terpanjang.</td></tr>
<tr><td>Kata kunci: "bersama lagi", "bertemu lagi", "setiap ... hari".</td><td>Kata kunci: "sebanyak-banyaknya", "sama banyak", "sepanjang mungkin".</td></tr>
</table>

<h4>5. Bilangan bulat (negatif)</h4>
<p>Pada garis bilangan, makin ke kiri makin kecil: $-5 < -2 < 0 < 3$. Contoh sehari-hari: suhu di bawah nol, kedalaman di bawah laut.</p>
<div class="rumus">$-3 + 8 = 5$ (naik 8 dari $-3$) · $6 - (-2) = 6 + 2 = 8$ · $-4 - 3 = -7$</div>`,
  contoh: [
    {
      soal: "Lampu A menyala setiap 12 detik, lampu B setiap 18 detik. Keduanya menyala bersama pukul 08.00.00. Kapan menyala bersama lagi?",
      bahas: "Kejadian berulang → pakai <b>KPK</b>. KPK 12 dan 18 $= 36$.<br>Jadi menyala bersama lagi pukul 08.00.36."
    },
    {
      soal: "Ada 24 apel dan 36 jeruk dibagikan ke kantong sebanyak-banyaknya dengan isi sama. Berapa kantong dan isinya?",
      bahas: "Membagi sebanyak-banyaknya → pakai <b>FPB</b>. FPB 24 dan 36 $= 12$ kantong.<br>Isi setiap kantong: $24 : 12 = 2$ apel dan $36 : 12 = 3$ jeruk."
    }
  ],
  latihan: [
    { teks: "Bilangan prima di antara 20 dan 30 adalah ....", opsi: ["21 dan 27", "23 dan 29", "25 dan 29", "23 dan 27"], kunci: 1, bahas: "21 = 3×7, 25 = 5×5, 27 = 3×9. Yang prima hanya 23 dan 29." },
    { teks: "FPB dari 16 dan 40 adalah ....", opsi: ["4", "8", "16", "80"], kunci: 1, bahas: "$16 = 2^4$, $40 = 2^3 \\times 5$. FPB $= 2^3 = 8$." },
    { teks: "KPK dari 6 dan 10 adalah ....", opsi: ["2", "16", "30", "60"], kunci: 2, bahas: "Kelipatan 6: 6, 12, 18, 24, 30. Kelipatan 10: 10, 20, 30. KPK = 30." },
    { teks: "Rina les setiap 4 hari, Sinta setiap 6 hari. Hari ini les bersama. Mereka les bersama lagi setelah ... hari.", opsi: ["2", "10", "12", "24"], kunci: 2, bahas: "Kejadian berulang → KPK 4 dan 6 = 12 hari." },
    { teks: "Suhu malam $-2^\\circ$C, siang naik $9^\\circ$C. Suhu siang adalah ....", opsi: ["$-11^\\circ$C", "$-7^\\circ$C", "$7^\\circ$C", "$11^\\circ$C"], kunci: 2, bahas: "$-2 + 9 = 7$." }
  ]
});

tambahMateri({
  id: "mtk-rasio",
  mapel: "Matematika",
  judul: "Rasio, Perbandingan, dan Skala",
  ringkas: "Menyederhanakan perbandingan, mencari bagian dari jumlah atau selisih, perbandingan senilai, dan skala peta.",
  isi: `
<h4>1. Apa itu perbandingan (rasio)?</h4>
<p>Perbandingan membandingkan dua besaran. Jika ada 12 siswa laki-laki dan 18 perempuan, perbandingannya $12 : 18$. Sederhanakan dengan membagi FPB-nya (6) → $2 : 3$.</p>

<h4>2. Mencari nilai dari jumlah atau selisih</h4>
<div class="rumus">Jika $A : B = a : b$, maka<br>
$A = \\frac{a}{a + b} \\times \\text{jumlah}$ &nbsp;&nbsp;atau&nbsp;&nbsp; $A = \\frac{a}{\\text{selisih bagian}} \\times \\text{selisih}$</div>
<p>Cara cepat: cari dulu nilai <b>1 bagian</b>, lalu kalikan.</p>

<h4>3. Perbandingan senilai</h4>
<p>Jika satu besaran bertambah, besaran lain ikut bertambah dengan perbandingan sama. Contoh: 4 buku Rp18.000 → 1 buku Rp4.500 → 10 buku Rp45.000.</p>

<h4>4. Skala</h4>
<div class="rumus">Jarak sebenarnya = jarak pada peta × penyebut skala<br>Jarak pada peta = jarak sebenarnya : penyebut skala</div>
<p>Skala $1 : 250.000$ artinya 1 cm di peta = 250.000 cm = 2,5 km sebenarnya.</p>
<div class="tips"><b>Ingat konversi:</b> 1 km = 1.000 m = 100.000 cm. Hitung dulu dalam cm, baru ubah ke km.</div>`,
  contoh: [
    {
      soal: "Perbandingan kelereng Andi dan Budi $3 : 5$. Jumlah kelereng mereka 64. Berapa kelereng Budi?",
      bahas: "Jumlah bagian $= 3 + 5 = 8$. Nilai 1 bagian $= 64 : 8 = 8$.<br>Kelereng Budi $= 5 \\times 8 = 40$ butir."
    },
    {
      soal: "Jarak dua kota pada peta 6 cm dengan skala $1 : 250.000$. Berapa jarak sebenarnya?",
      bahas: "$6 \\times 250.000 = 1.500.000$ cm.<br>$1.500.000$ cm $= 15.000$ m $= 15$ km."
    }
  ],
  latihan: [
    { teks: "Bentuk paling sederhana dari $15 : 25$ adalah ....", opsi: ["$5 : 3$", "$3 : 5$", "$1 : 5$", "$15 : 5$"], kunci: 1, bahas: "Bagi keduanya dengan 5: $3 : 5$." },
    { teks: "Perbandingan uang Ani dan Dewi $2 : 3$. Jumlah uang mereka Rp50.000. Uang Dewi adalah ....", opsi: ["Rp20.000", "Rp25.000", "Rp30.000", "Rp35.000"], kunci: 2, bahas: "1 bagian $= 50.000 : 5 = 10.000$. Dewi $= 3 \\times 10.000 =$ Rp30.000." },
    { teks: "Umur kakak dan adik $5 : 3$. Selisih umur mereka 4 tahun. Umur kakak adalah ....", opsi: ["6 tahun", "8 tahun", "10 tahun", "12 tahun"], kunci: 2, bahas: "Selisih bagian 2 = 4 tahun, 1 bagian = 2 tahun. Kakak $= 5 \\times 2 = 10$ tahun." },
    { teks: "3 pensil harganya Rp6.000. Harga 8 pensil adalah ....", opsi: ["Rp12.000", "Rp14.000", "Rp16.000", "Rp18.000"], kunci: 2, bahas: "1 pensil Rp2.000, 8 pensil Rp16.000." },
    { teks: "Skala denah $1 : 100$. Panjang kamar pada denah 4 cm. Panjang sebenarnya ....", opsi: ["4 m", "40 m", "0,4 m", "400 m"], kunci: 0, bahas: "$4 \\times 100 = 400$ cm $= 4$ m." }
  ]
});

tambahMateri({
  id: "mtk-pengukuran",
  mapel: "Matematika",
  judul: "Pengukuran: Satuan, Waktu, dan Kecepatan",
  ringkas: "Konversi satuan panjang, berat, volume, waktu, menghitung kecepatan, jarak, dan sudut jam.",
  isi: `
<h4>1. Tangga satuan panjang dan berat</h4>
<p>Turun satu anak tangga dikali 10, naik satu anak tangga dibagi 10.</p>
<table>
<tr><th>Panjang</th><td>km – hm – dam – <b>m</b> – dm – cm – mm</td></tr>
<tr><th>Berat</th><td>kg – hg (ons) – dag – <b>g</b> – dg – cg – mg</td></tr>
</table>
<div class="tips">1 km = 1.000 m · 1 m = 100 cm · 1 kg = 10 ons = 1.000 g · 1 ton = 1.000 kg · 1 kuintal = 100 kg</div>

<h4>2. Satuan volume dan waktu</h4>
<div class="tips">1 liter = 1 dm³ = 1.000 cm³ = 1.000 mL · 1 jam = 60 menit · 1 menit = 60 detik · 1 hari = 24 jam · 1 minggu = 7 hari · 1 lusin = 12 buah</div>
<p>Menghitung jam: jumlahkan jam dengan jam, menit dengan menit. Jika menit ≥ 60, ubah 60 menit menjadi 1 jam. Contoh: 06.45 + 1 jam 35 menit = 07.80 → 08.20.</p>

<h4>3. Kecepatan, jarak, dan waktu</h4>
<div class="rumus">Kecepatan = $\\frac{\\text{jarak}}{\\text{waktu}}$ &nbsp;·&nbsp; Jarak = kecepatan × waktu &nbsp;·&nbsp; Waktu = $\\frac{\\text{jarak}}{\\text{kecepatan}}$</div>
<p>Ubah menit ke jam dulu: 30 menit = 0,5 jam, 15 menit = 0,25 jam, 1 jam 30 menit = 1,5 jam.</p>
<p><b>Berpapasan</b> (berangkat bersamaan, arah berlawanan): waktu = jarak : (kecepatan 1 + kecepatan 2).</p>

<h4>4. Sudut dan jarum jam</h4>
<p>Satu putaran = $360^\\circ$, jadi jarak antarangka jam = $360^\\circ : 12 = 30^\\circ$. Pukul 03.00 → $90^\\circ$ (siku-siku), pukul 06.00 → $180^\\circ$ (lurus).</p>
<table><tr><th>Lancip</th><th>Siku-siku</th><th>Tumpul</th><th>Lurus</th></tr>
<tr><td>kurang dari $90^\\circ$</td><td>tepat $90^\\circ$</td><td>antara $90^\\circ$ dan $180^\\circ$</td><td>tepat $180^\\circ$</td></tr></table>`,
  contoh: [
    {
      soal: "Ayah bermotor dengan kecepatan 40 km/jam selama 2 jam 30 menit. Berapa jarak yang ditempuh?",
      bahas: "2 jam 30 menit = 2,5 jam.<br>Jarak $= 40 \\times 2{,}5 = 100$ km."
    },
    {
      soal: "$2$ kg $+ 3$ ons $+ 250$ g $= \\dots$ g",
      bahas: "2 kg = 2.000 g, 3 ons = 300 g.<br>$2.000 + 300 + 250 = 2.550$ g."
    }
  ],
  latihan: [
    { teks: "3,2 km = ... m", opsi: ["32", "320", "3.200", "32.000"], kunci: 2, bahas: "1 km = 1.000 m, jadi $3{,}2 \\times 1.000 = 3.200$ m." },
    { teks: "1 jam 45 menit = ... menit", opsi: ["85", "95", "105", "145"], kunci: 2, bahas: "$60 + 45 = 105$ menit." },
    { teks: "Sepeda menempuh 30 km dalam 2 jam. Kecepatannya ....", opsi: ["15 km/jam", "28 km/jam", "32 km/jam", "60 km/jam"], kunci: 0, bahas: "$30 : 2 = 15$ km/jam." },
    { teks: "Bus berangkat pukul 09.40 dan tiba pukul 12.10. Lama perjalanan ....", opsi: ["2 jam 30 menit", "2 jam 50 menit", "3 jam 30 menit", "2 jam 10 menit"], kunci: 0, bahas: "09.40 → 11.40 = 2 jam, 11.40 → 12.10 = 30 menit." },
    { teks: "Sudut terkecil jarum jam pukul 02.00 adalah ....", opsi: ["$30^\\circ$", "$60^\\circ$", "$90^\\circ$", "$120^\\circ$"], kunci: 1, bahas: "2 angka × $30^\\circ$ = $60^\\circ$." }
  ]
});

tambahMateri({
  id: "mtk-geometri",
  mapel: "Matematika",
  judul: "Geometri: Bangun Datar dan Bangun Ruang",
  ringkas: "Rumus keliling, luas, dan volume; sifat bangun; serta dadu dan jaring-jaring kubus.",
  isi: `
<h4>1. Bangun datar</h4>
<div class="gambar-row">
${GB.persegiPanjang("p", "l", "Persegi panjang: L = p × l, K = 2 × (p + l)")}
${GB.segitiga("a", "t", "Segitiga: L = ½ × a × t")}
${GB.trapesium("a", "b", "t", "Trapesium: L = ½ × (a + b) × t")}
${GB.jajargenjang("a", "t", "Jajargenjang: L = a × t")}
${GB.layangLayang("d₁", "d₂", "Layang-layang & belah ketupat: L = ½ × d₁ × d₂")}
${GB.lingkaran("r", "r", "Lingkaran: L = π × r × r, K = 2 × π × r")}
</div>
<table>
<tr><th>Bangun</th><th>Sifat penting</th></tr>
<tr><td>Persegi</td><td>4 sisi sama panjang, 4 sudut siku-siku, 4 sumbu simetri. L = s × s, K = 4 × s</td></tr>
<tr><td>Persegi panjang</td><td>Sisi berhadapan sama panjang, 4 sudut siku-siku, 2 sumbu simetri</td></tr>
<tr><td>Belah ketupat</td><td>4 sisi sama panjang, diagonal saling tegak lurus, sudut berhadapan sama besar</td></tr>
<tr><td>Trapesium</td><td>Hanya sepasang sisi sejajar</td></tr>
<tr><td>Segitiga</td><td>Jumlah ketiga sudut selalu $180^\\circ$. Segitiga sama sisi punya 3 sumbu simetri</td></tr>
<tr><td>Lingkaran</td><td>$\\pi = \\frac{22}{7}$ (jika r atau d kelipatan 7) atau $3{,}14$. Diameter $d = 2 \\times r$</td></tr>
</table>

<h4>2. Bangun ruang</h4>
<div class="gambar-row">
${GB.kubus("s", "Kubus: V = s × s × s")}
${GB.balok(6, 4, 3, "p", "l", "t", "Balok: V = p × l × t")}
${GB.tabung("r", "t", "Tabung: V = π × r × r × t")}
${GB.prismaSegitiga("Prisma segitiga: V = luas alas × tinggi")}
${GB.limasSegiempat("Limas segi empat")}
</div>
<table>
<tr><th>Bangun</th><th>Sisi</th><th>Rusuk</th><th>Titik sudut</th></tr>
<tr><td>Kubus</td><td>6</td><td>12</td><td>8</td></tr>
<tr><td>Balok</td><td>6</td><td>12</td><td>8</td></tr>
<tr><td>Prisma segitiga</td><td>5</td><td>9</td><td>6</td></tr>
<tr><td>Limas segi empat</td><td>5</td><td>8</td><td>5</td></tr>
<tr><td>Tabung</td><td>3</td><td>2 (lengkung)</td><td>0</td></tr>
</table>
<div class="tips">Luas permukaan kubus = 6 × s × s. Volume 1 liter = 1.000 cm³.</div>

<h4>3. Dadu dan jaring-jaring kubus</h4>
<p>Dadu adalah kubus. Pada dadu standar, jumlah mata dadu pada dua sisi yang <b>berhadapan selalu 7</b>: 1–6, 2–5, 3–4.</p>
<div class="gambar-row">
${GB.dadu(1, 2, 3, "Atas 1, depan 2, kanan 3 → bawah 6, belakang 5, kiri 4")}
${GB.jaringKubus(["1", "2", "6", "5", "3", "4"], "Pada baris 4 kotak, kotak yang berselang satu saling berhadapan")}
</div>`,
  contoh: [
    {
      soal: "Sebuah bangun terdiri atas persegi panjang 14 cm × 10 cm dan setengah lingkaran berdiameter 14 cm di atasnya. Berapa luasnya? $\\left(\\pi = \\frac{22}{7}\\right)$",
      bahas: "Persegi panjang $= 14 \\times 10 = 140$ cm².<br>Setengah lingkaran: $r = 7$, $\\frac{1}{2} \\times \\frac{22}{7} \\times 7 \\times 7 = 77$ cm².<br>Total $= 217$ cm²."
    },
    {
      soal: "Sisi atas tiga dadu standar adalah 2, 5, dan 1. Berapa jumlah mata dadu sisi bawahnya?",
      bahas: "Sisi bawah = 7 − sisi atas: $5 + 2 + 6 = 13$."
    }
  ],
  latihan: [
    { teks: "Luas segitiga dengan alas 10 cm dan tinggi 8 cm adalah ....", opsi: ["18 cm²", "40 cm²", "80 cm²", "36 cm²"], kunci: 1, bahas: "$\\frac{1}{2} \\times 10 \\times 8 = 40$ cm²." },
    { teks: "Keliling lingkaran berjari-jari 7 cm adalah .... $\\left(\\pi = \\frac{22}{7}\\right)$", opsi: ["22 cm", "44 cm", "154 cm", "49 cm"], kunci: 1, bahas: "$2 \\times \\frac{22}{7} \\times 7 = 44$ cm." },
    { teks: "Volume balok 10 cm × 5 cm × 4 cm adalah ....", opsi: ["19 cm³", "100 cm³", "200 cm³", "400 cm³"], kunci: 2, bahas: "$10 \\times 5 \\times 4 = 200$ cm³." },
    { teks: "Banyak rusuk prisma segitiga adalah ....", opsi: ["6", "8", "9", "12"], kunci: 2, bahas: "3 rusuk alas + 3 rusuk tutup + 3 rusuk tegak = 9." },
    { teks: "Sisi atas dadu standar menunjukkan 3. Sisi bawahnya ....", opsi: ["3", "4", "5", "6"], kunci: 1, bahas: "$7 - 3 = 4$." }
  ]
});

tambahMateri({
  id: "mtk-data",
  mapel: "Matematika",
  judul: "Pengolahan Data",
  ringkas: "Membaca piktogram, diagram batang, dan tabel; menghitung rata-rata, modus, dan median.",
  isi: `
<h4>1. Membaca penyajian data</h4>
<div class="gambar-row">
${piktogram("Contoh piktogram", [["Senin", 4], ["Selasa", 2.5]], "● = 10 kg, ◐ = 5 kg → Senin 40 kg, Selasa 25 kg")}
${grafikBatang("Contoh diagram batang", [["A", 12], ["B", 20], ["C", 8]], "Panjang batang = banyaknya")}
</div>
<p>Selalu baca <b>judul</b> dan <b>keterangan</b> dulu. Pada piktogram, hitung simbol penuh dan setengah simbol.</p>

<h4>2. Ukuran pemusatan data</h4>
<table>
<tr><th>Ukuran</th><th>Arti</th><th>Cara</th></tr>
<tr><td>Rata-rata (mean)</td><td>Nilai rata-rata</td><td>$\\frac{\\text{jumlah semua data}}{\\text{banyak data}}$</td></tr>
<tr><td>Modus</td><td>Data yang paling sering muncul</td><td>Cari frekuensi terbesar</td></tr>
<tr><td>Median</td><td>Nilai tengah</td><td>Urutkan dulu dari terkecil, lalu ambil yang di tengah. Jika banyak data genap, rata-ratakan dua data tengah</td></tr>
</table>
<div class="tips">Pada tabel frekuensi, rata-rata $= \\frac{(\\text{nilai} \\times \\text{frekuensi}) + \\dots}{\\text{jumlah frekuensi}}$. Persentase $= \\frac{\\text{bagian}}{\\text{seluruh}} \\times 100\\%$.</div>`,
  contoh: [
    {
      soal: "Nilai: 6 (3 siswa), 7 (5 siswa), 8 (8 siswa), 9 (4 siswa). Tentukan rata-rata, modus, dan median.",
      bahas: "Jumlah siswa $= 20$. Jumlah nilai $= 18 + 35 + 64 + 36 = 153$. Rata-rata $= 153 : 20 = 7{,}65$.<br>Modus = 8 (paling banyak, 8 siswa).<br>Median: data ke-10 dan ke-11, keduanya 8 → median 8."
    },
    {
      soal: "Rata-rata nilai 4 siswa adalah 80. Setelah nilai Rina masuk, rata-ratanya menjadi 82. Berapa nilai Rina?",
      bahas: "Jumlah 4 siswa $= 4 \\times 80 = 320$. Jumlah 5 siswa $= 5 \\times 82 = 410$.<br>Nilai Rina $= 410 - 320 = 90$."
    }
  ],
  latihan: [
    { teks: "Rata-rata dari 7, 8, 9, 6, 10 adalah ....", opsi: ["7", "8", "9", "40"], kunci: 1, bahas: "Jumlah 40, banyak data 5. $40 : 5 = 8$." },
    { teks: "Modus dari 5, 7, 7, 8, 9, 7, 8 adalah ....", opsi: ["5", "7", "8", "9"], kunci: 1, bahas: "Angka 7 muncul paling sering (3 kali)." },
    { teks: "Median dari 4, 9, 6, 2, 8 adalah ....", opsi: ["2", "6", "8", "9"], kunci: 1, bahas: "Urutkan: 2, 4, 6, 8, 9. Nilai tengah = 6." },
    { teks: "Pada piktogram, ● = 20 buku. Hari Senin bergambar ●●◐. Banyak buku hari Senin ....", opsi: ["30", "45", "50", "60"], kunci: 2, bahas: "2 × 20 + 10 = 50 buku." },
    { teks: "Dari 40 siswa, 10 suka melukis. Persentasenya ....", opsi: ["10%", "25%", "30%", "40%"], kunci: 1, bahas: "$\\frac{10}{40} \\times 100\\% = 25\\%$." }
  ]
});
