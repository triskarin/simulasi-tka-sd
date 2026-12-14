/* MATERI BELAJAR — MATEMATIKA SD (mengikuti kisi-kisi TKA SD: Bilangan, Pengukuran, Geometri, Data) */

tambahMateri({
  id: "mtk-pecahan",
  mapel: "Matematika",
  judul: "Pecahan, Desimal, dan Persen",
  ringkas: "Pecahan senilai dengan gambar, mengubah bentuk, membandingkan, dan operasi hitung pecahan dengan bilangan asli.",
  isi: `
<h4>1. Pecahan senilai dan menyederhanakan</h4>
<p>Pecahan senilai adalah pecahan yang nilainya sama walaupun angkanya berbeda. Caranya: kalikan atau bagi pembilang dan penyebut dengan bilangan yang <b>sama</b>.</p>
<div class="rumus">$\\frac{2}{3} = \\frac{2 \\times 2}{3 \\times 2} = \\frac{4}{6}$ &nbsp;&nbsp; dan &nbsp;&nbsp; $\\frac{12}{16} = \\frac{12 : 4}{16 : 4} = \\frac{3}{4}$</div>
<p>Untuk menyederhanakan, bagi pembilang dan penyebut dengan FPB keduanya.</p>
<p>Dengan gambar: kedua gambar berikut sama besar bagian yang diarsir. Gambar pertama $\\frac{6}{8}$, gambar kedua $\\frac{3}{4}$, jadi $\\frac{6}{8} = \\frac{3}{4}$.</p>
${GB.pecahan(8, 6, "6 dari 8 bagian diarsir")}${GB.pecahan(4, 3, "3 dari 4 bagian diarsir")}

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
<tr><td>Pecahan × bilangan asli</td><td>Kalikan pembilang dengan bilangan asli, penyebut tetap</td><td>$4 \\times \\frac{2}{3} = \\frac{8}{3} = 2\\frac{2}{3}$</td></tr>
<tr><td>Pecahan : bilangan asli</td><td>Kalikan penyebut dengan bilangan asli (sama dengan dikali $\\frac{1}{n}$)</td><td>$\\frac{3}{4} : 3 = \\frac{3}{4 \\times 3} = \\frac{3}{12} = \\frac{1}{4}$</td></tr>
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
    { teks: "$\\frac{4}{5} : 2 = \\dots$", opsi: ["$\\frac{8}{5}$", "$\\frac{2}{5}$", "$\\frac{1}{5}$", "$2\\frac{1}{2}$"], kunci: 1, bahas: "$\\frac{4}{5} : 2 = \\frac{4}{5 \\times 2} = \\frac{4}{10} = \\frac{2}{5}$." },
    { teks: "$20\\%$ dari 150 adalah ....", opsi: ["20", "30", "75", "130"], kunci: 1, bahas: "$\\frac{20}{100} \\times 150 = 30$." }
  ]
});

tambahMateri({
  id: "mtk-kpk-fpb",
  mapel: "Matematika",
  judul: "Bilangan Cacah, KPK, dan FPB",
  ringkas: "Operasi hitung bilangan cacah, faktor, kelipatan, bilangan prima, serta KPK dan FPB dalam soal cerita.",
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

<h4>5. Operasi hitung campuran bilangan cacah</h4>
<div class="rumus">Urutan pengerjaan: (1) di dalam kurung, (2) perkalian dan pembagian dari kiri, (3) penjumlahan dan pengurangan dari kiri.</div>
<p>Contoh: $125 + 75 \\times 4 - 200 : 8 = 125 + 300 - 25 = 400$.</p>
<div class="tips"><b>Soal cerita:</b> tulis dulu kalimat matematikanya. Contoh: 15 kardus berisi 24 buku dibagi ke 8 kelas → $15 \\times 24 : 8 = 360 : 8 = 45$ buku per kelas.</div>`,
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
    { teks: "$48 + 72 : 6 \\times 2 = \\dots$", opsi: ["$40$", "$72$", "$54$", "$30$"], kunci: 1, bahas: "Kerjakan pembagian dan perkalian dulu dari kiri: $72 : 6 = 12$, $12 \\times 2 = 24$. Lalu $48 + 24 = 72$." }
  ]
});

tambahMateri({
  id: "mtk-taksiran",
  mapel: "Matematika",
  judul: "Pembulatan dan Penaksiran",
  ringkas: "Membulatkan bilangan, menaksir hasil hitung, dan menaksir ukuran benda di sekitar kita.",
  isi: `
<h4>1. Membulatkan bilangan</h4>
<p>Lihat angka di sebelah kanan tempat pembulatan. Jika angkanya <b>5 atau lebih</b>, bulatkan ke atas. Jika <b>kurang dari 5</b>, bulatkan ke bawah.</p>
<table>
<tr><th>Bilangan</th><th>Ke puluhan</th><th>Ke ratusan</th><th>Ke ribuan</th></tr>
<tr><td>4.567</td><td>4.570</td><td>4.600</td><td>5.000</td></tr>
<tr><td>9.850</td><td>9.850</td><td>9.900</td><td>10.000</td></tr>
</table>

<h4>2. Menaksir hasil operasi hitung</h4>
<p>Bulatkan setiap bilangan ke angka yang mudah, lalu hitung. Hasilnya tidak tepat, tetapi dekat dengan hasil sebenarnya.</p>
<div class="rumus">$398 \\times 21 \\approx 400 \\times 20 = 8.000$ (hasil sebenarnya 8.358)<br>$59 \\times 41 \\approx 60 \\times 40 = 2.400$ (hasil sebenarnya 2.419)</div>
<div class="tips"><b>Kapan dipakai?</b> Saat berbelanja (apakah uang cukup?), memperkirakan waktu perjalanan, atau memeriksa apakah jawaban hitunganmu masuk akal.</div>

<h4>3. Menaksir ukuran benda</h4>
<p>Gunakan benda yang kamu kenal sebagai patokan.</p>
<table>
<tr><th>Ukuran</th><th>Patokan</th></tr>
<tr><td>Panjang</td><td>Lebar jari ± 1 cm, pensil baru ± 15–18 cm, tinggi pintu ± 2 m</td></tr>
<tr><td>Berat</td><td>Sebutir telur ± 60 g, sekantong gula ± 1 kg, seekor kucing ± 3–5 kg</td></tr>
<tr><td>Volume</td><td>Sesendok teh ± 5 mL, segelas air ± 250 mL, sebotol air mineral besar ± 1,5 L</td></tr>
<tr><td>Waktu</td><td>Menggosok gigi ± 2 menit, satu pelajaran ± 35 menit</td></tr>
</table>`,
  contoh: [
    {
      soal: "Harga sebuah buku Rp9.850. Taksirlah harga 6 buku dengan membulatkan ke ribuan terdekat.",
      bahas: "Rp9.850 ≈ Rp10.000.<br>Taksiran harga 6 buku $= 6 \\times 10.000 =$ Rp60.000 (harga sebenarnya Rp59.100)."
    },
    {
      soal: "Manakah taksiran yang masuk akal: isi sebotol air minum 600 mL atau 600 L?",
      bahas: "Segelas air sekitar 250 mL, jadi sebotol air minum sekitar 600 mL. 600 L sama dengan isi beberapa drum besar, sehingga tidak masuk akal."
    }
  ],
  latihan: [
    { teks: "Bilangan 7.462 dibulatkan ke ratusan terdekat menjadi ....", opsi: ["7.400", "7.500", "7.460", "8.000"], kunci: 1, bahas: "Angka puluhan 6 (≥ 5), jadi dibulatkan ke atas menjadi 7.500." },
    { teks: "Taksiran hasil $312 + 489$ dengan membulatkan ke ratusan terdekat adalah ....", opsi: ["700", "800", "900", "801"], kunci: 1, bahas: "$312 \\approx 300$ dan $489 \\approx 500$. Taksiran $300 + 500 = 800$." },
    { teks: "Taksiran hasil $48 \\times 52$ yang paling dekat adalah ....", opsi: ["2.000", "2.500", "3.000", "250"], kunci: 1, bahas: "$48 \\approx 50$ dan $52 \\approx 50$. Taksiran $50 \\times 50 = 2.500$." },
    { teks: "Taksiran berat sebutir telur ayam yang paling masuk akal adalah ....", opsi: ["6 g", "60 g", "600 g", "6 kg"], kunci: 1, bahas: "Sebutir telur ayam beratnya sekitar 60 gram." },
    { teks: "Taksiran tinggi pintu kelas yang paling masuk akal adalah ....", opsi: ["20 cm", "2 m", "20 m", "2 km"], kunci: 1, bahas: "Pintu kelas sedikit lebih tinggi dari orang dewasa, yaitu sekitar 2 meter." }
  ]
});

tambahMateri({
  id: "mtk-pengukuran",
  mapel: "Matematika",
  judul: "Pengukuran: Satuan, Waktu, Kecepatan, dan Sudut",
  ringkas: "Tangga satuan panjang, volume, dan berat; satuan waktu; kecepatan; serta besar sudut.",
  isi: `
<h4>1. Tangga satuan</h4>
<p>Turun satu anak tangga dikali 10, naik satu anak tangga dibagi 10.</p>
<table>
<tr><th>Panjang</th><td>km – hm – dam – <b>m</b> – dm – cm – mm</td></tr>
<tr><th>Volume</th><td>kL – hL – daL – <b>L</b> – dL – cL – mL</td></tr>
<tr><th>Berat</th><td>kg – hg – dag – <b>g</b> – dg – cg – mg</td></tr>
</table>
<div class="tips">1 km = 1.000 m · 1 m = 100 cm = 1.000 mm · 1 L = 10 dL = 1.000 mL · 1 kL = 1.000 L · 1 kg = 10 hg = 1.000 g · 1 g = 1.000 mg · 1 L = 1.000 cm³</div>
<p>Mengukur panjang dengan penggaris: panjang benda = angka di ujung kanan − angka di ujung kiri.</p>
${GB.penggaris(2, 7.5, "pensil", "Ujung kiri di 2 cm, ujung kanan di 9,5 cm → panjang 7,5 cm")}

<h4>2. Satuan waktu</h4>
<div class="tips">1 menit = 60 detik · 1 jam = 60 menit = 3.600 detik · 1 hari = 24 jam · 1 pekan = 7 hari · 1 bulan ≈ 30 hari · 1 tahun = 12 bulan</div>
<p>Menghitung jam: jumlahkan jam dengan jam, menit dengan menit. Jika menit ≥ 60, ubah 60 menit menjadi 1 jam. Contoh: 06.45 + 1 jam 35 menit = 07.80 → 08.20.</p>

<h4>3. Kecepatan, jarak, dan waktu</h4>
<div class="rumus">Kecepatan = $\\frac{\\text{jarak}}{\\text{waktu}}$ &nbsp;·&nbsp; Jarak = kecepatan × waktu &nbsp;·&nbsp; Waktu = $\\frac{\\text{jarak}}{\\text{kecepatan}}$</div>
<p>Ubah menit ke jam dulu: 30 menit = 0,5 jam, 15 menit = 0,25 jam, 20 menit = $\\frac{1}{3}$ jam, 1 jam 30 menit = 1,5 jam.</p>

<h4>4. Besar sudut</h4>
<div class="gambar-row">
${GB.sudut(50, "lancip", "Sudut lancip: kurang dari 90°")}
${GB.sudut(90, "siku-siku", "Sudut siku-siku: tepat 90°")}
${GB.sudut(130, "tumpul", "Sudut tumpul: antara 90° dan 180°")}
</div>
<p>Pada jam, satu putaran = $360^\\circ$, jadi jarak antarangka = $30^\\circ$. Pukul 03.00 → $90^\\circ$, pukul 05.00 → $150^\\circ$, pukul 06.00 → $180^\\circ$ (sudut lurus). Jumlah sudut dalam segitiga selalu $180^\\circ$.</p>`,
  contoh: [
    {
      soal: "$2$ liter $+ 15$ dL $+ 350$ mL $= \\dots$ mL",
      bahas: "2 L = 2.000 mL dan 15 dL = 1.500 mL.<br>$2.000 + 1.500 + 350 = 3.850$ mL."
    },
    {
      soal: "Ayah bermotor dengan kecepatan 40 km/jam selama 2 jam 30 menit. Berapa jarak yang ditempuh?",
      bahas: "2 jam 30 menit = 2,5 jam.<br>Jarak $= 40 \\times 2{,}5 = 100$ km."
    }
  ],
  latihan: [
    { teks: "3,2 km = ... m", opsi: ["32", "320", "3.200", "32.000"], kunci: 2, bahas: "1 km = 1.000 m, jadi $3{,}2 \\times 1.000 = 3.200$ m." },
    { teks: "4 kg + 5 hg = ... g", opsi: ["4.005", "4.050", "4.500", "9.000"], kunci: 2, bahas: "4 kg = 4.000 g dan 5 hg = 500 g. Jumlahnya 4.500 g." },
    { teks: "3 pekan 2 hari = ... hari", opsi: ["23", "32", "21", "26"], kunci: 0, bahas: "3 pekan $= 3 \\times 7 = 21$ hari, ditambah 2 hari = 23 hari." },
    { teks: "Sepeda menempuh 30 km dalam 2 jam. Kecepatannya ....", opsi: ["15 km/jam", "28 km/jam", "32 km/jam", "60 km/jam"], kunci: 0, bahas: "$30 : 2 = 15$ km/jam." },
    { teks: "Sudut terkecil jarum jam pukul 02.00 adalah ....", opsi: ["$30^\\circ$", "$60^\\circ$", "$90^\\circ$", "$120^\\circ$"], kunci: 1, bahas: "2 angka × $30^\\circ$ = $60^\\circ$, termasuk sudut lancip." }
  ]
});

tambahMateri({
  id: "mtk-geometri",
  mapel: "Matematika",
  judul: "Geometri: Bangun Datar dan Bangun Ruang",
  ringkas: "Keliling dan luas segitiga, segiempat, dan segi banyak; volume kubus, balok, dan gabungannya; dadu.",
  isi: `
<h4>1. Segitiga dan segiempat</h4>
<div class="gambar-row">
${GB.persegiPanjang("p", "l", "Persegi panjang: L = p × l, K = 2 × (p + l)")}
${GB.segitiga("a", "t", "Segitiga: L = ½ × a × t")}
${GB.trapesium("a", "b", "t", "Trapesium: L = ½ × (a + b) × t")}
${GB.jajargenjang("a", "t", "Jajargenjang: L = a × t")}
${GB.layangLayang("d₁", "d₂", "Layang-layang & belah ketupat: L = ½ × d₁ × d₂")}
</div>
<table>
<tr><th>Bangun</th><th>Sifat penting</th></tr>
<tr><td>Persegi</td><td>4 sisi sama panjang, 4 sudut siku-siku, 4 sumbu simetri. L = s × s, K = 4 × s</td></tr>
<tr><td>Persegi panjang</td><td>Sisi berhadapan sama panjang, 4 sudut siku-siku, 2 sumbu simetri</td></tr>
<tr><td>Belah ketupat</td><td>4 sisi sama panjang, diagonal saling tegak lurus</td></tr>
<tr><td>Trapesium</td><td>Hanya sepasang sisi sejajar</td></tr>
<tr><td>Segitiga</td><td>Jumlah ketiga sudut selalu $180^\\circ$</td></tr>
</table>

<h4>2. Segi banyak dan bangun gabungan</h4>
<p>Segi banyak <b>beraturan</b> memiliki sisi yang sama panjang dan sudut yang sama besar: segitiga sama sisi, persegi, segi lima, segi enam, segi delapan, dan seterusnya.</p>
<div class="rumus">Keliling segi-$n$ beraturan $= n \\times$ panjang sisi. Contoh: segi enam bersisi 7 cm → $6 \\times 7 = 42$ cm.</div>
<div class="gambar-row">
${GB.segiBanyak(6, "7 cm", "Segi enam beraturan: K = 6 × 7 = 42 cm")}
${GB.bebas([[40, 30], [140, 30], [140, 110], [260, 110], [260, 190], [40, 190]], [[90, 22, "10 cm"], [48, 115, "16 cm", "start"], [150, 212, "22 cm"], [252, 155, "8 cm", "end"]], "Bangun gabungan: bagi menjadi dua persegi panjang")}
</div>
<p>Luas bangun gabungan: pecah menjadi bangun-bangun sederhana, hitung luas masing-masing, lalu jumlahkan (atau kurangkan bagian yang dipotong). Keliling bangun gabungan = jumlah semua sisi <b>luar</b>.</p>

<h4>3. Kubus, balok, dan gabungannya</h4>
<div class="gambar-row">
${GB.kubus("s", "Kubus: V = s × s × s")}
${GB.balok(6, 4, 3, "p", "l", "t", "Balok: V = p × l × t")}
</div>
<p>Kubus dan balok sama-sama memiliki 6 sisi, 12 rusuk, dan 8 titik sudut. Volume gabungan = jumlah volume setiap bagian. Untuk susunan kubus satuan, hitung banyak kubusnya lalu kalikan dengan volume satu kubus.</p>
<div class="tips">1 liter = 1.000 cm³ dan 1 mL = 1 cm³.</div>

<h4>4. Visualisasi spasial: tampak depan, samping, dan atas</h4>
${GB.susunKubus([[1, 0, 2], [1, 2, 3]], "Susunan kubus beserta denahnya", true)}
<div class="gambar-row" style="align-items:center;gap:18px">
<span>Tampak depan: ${GB.tampak([[1, 0, 2], [1, 2, 3]], "depan")}</span>
<span>Tampak samping kanan: ${GB.tampak([[1, 0, 2], [1, 2, 3]], "samping")}</span>
<span>Tampak atas: ${GB.tampak([[1, 0, 2], [1, 2, 3]], "atas")}</span>
</div>
<ul>
<li><b>Tampak depan</b>: lihat dari depan, ambil tumpukan <b>tertinggi</b> pada setiap kolom.</li>
<li><b>Tampak samping kanan</b>: lihat dari kanan; baris depan ada di kiri, baris belakang di kanan.</li>
<li><b>Tampak atas</b>: lihat dari atas; setiap petak yang berisi kubus tampak sebagai satu persegi.</li>
</ul>

<h4>5. Dadu dan jaring-jaring kubus</h4>
<p>Dadu adalah kubus. Pada dadu standar, jumlah mata dadu pada dua sisi yang <b>berhadapan selalu 7</b>: 1–6, 2–5, 3–4.</p>
<div class="gambar-row">
${GB.dadu(1, 2, 3, "Atas 1, depan 2, kanan 3 → bawah 6, belakang 5, kiri 4")}
${GB.jaringKubus(["1", "2", "6", "5", "3", "4"], "Pada baris 4 kotak, kotak yang berselang satu saling berhadapan")}
</div>`,
  contoh: [
    {
      soal: "Bangun L berukuran seperti gambar pada bagian 2. Berapa luasnya?",
      bahas: "Bagian bawah $22 \\times 8 = 176$ cm². Bagian atas kiri $10 \\times (16 - 8) = 80$ cm².<br>Luas $= 176 + 80 = 256$ cm²."
    },
    {
      soal: "Kubus besar berusuk 6 cm diisi kubus kecil berusuk 2 cm. Berapa banyak kubus kecil?",
      bahas: "Volume kubus besar $6 \\times 6 \\times 6 = 216$ cm³, kubus kecil $2 \\times 2 \\times 2 = 8$ cm³.<br>Banyak kubus kecil $216 : 8 = 27$."
    }
  ],
  latihan: [
    { teks: "Luas segitiga dengan alas 10 cm dan tinggi 8 cm adalah ....", opsi: ["18 cm²", "40 cm²", "80 cm²", "36 cm²"], kunci: 1, bahas: "$\\frac{1}{2} \\times 10 \\times 8 = 40$ cm²." },
    { teks: "Keliling segi delapan beraturan dengan sisi 6 cm adalah ....", opsi: ["36 cm", "42 cm", "48 cm", "54 cm"], kunci: 2, bahas: "$8 \\times 6 = 48$ cm." },
    { teks: "Volume balok 10 cm × 5 cm × 4 cm adalah ....", opsi: ["19 cm³", "100 cm³", "200 cm³", "400 cm³"], kunci: 2, bahas: "$10 \\times 5 \\times 4 = 200$ cm³." },
    { teks: "Susunan kubus dilihat dari depan tampak sebagai 3 kolom dengan tinggi 1, 2, dan 3. Banyak persegi pada tampak depan adalah ....", opsi: ["3", "5", "6", "9"], kunci: 2, bahas: "$1 + 2 + 3 = 6$ persegi." },
    { teks: "Sisi atas dadu standar menunjukkan 3. Sisi bawahnya ....", opsi: ["3", "4", "5", "6"], kunci: 1, bahas: "$7 - 3 = 4$." }
  ]
});

tambahMateri({
  id: "mtk-data",
  mapel: "Matematika",
  judul: "Penyajian dan Penggunaan Data",
  ringkas: "Membaca dan membuat piktogram, diagram batang, serta tabel frekuensi, lalu memakai informasinya.",
  isi: `
<h4>1. Bentuk penyajian data</h4>
<div class="gambar-row">
${piktogram("Contoh piktogram", [["Senin", 4], ["Selasa", 2.5]], "● = 10 kg, ◐ = 5 kg → Senin 40 kg, Selasa 25 kg")}
${grafikBatang("Contoh diagram batang", [["A", 12], ["B", 20], ["C", 8]], "Panjang batang = banyaknya")}
</div>
<table>
<tr><th>Nilai</th><th>6</th><th>7</th><th>8</th><th>9</th></tr>
<tr><th>Banyak siswa (frekuensi)</th><td>3</td><td>5</td><td>8</td><td>4</td></tr>
</table>
<p>Selalu baca <b>judul</b>, <b>keterangan</b>, dan <b>satuan</b> dulu. Pada piktogram, hitung simbol penuh dan setengah simbol. Pada tabel frekuensi, frekuensi adalah banyaknya data.</p>

<h4>2. Mengambil informasi dari data</h4>
<ul>
<li>Data <b>terbanyak</b> dan <b>tersedikit</b>: bandingkan panjang batang atau frekuensi.</li>
<li><b>Jumlah</b> dan <b>selisih</b>: jumlahkan atau kurangkan nilai yang diminta.</li>
<li><b>Modus</b>: data yang paling sering muncul (frekuensi terbesar).</li>
<li><b>Persentase</b>: $\\frac{\\text{bagian}}{\\text{seluruh}} \\times 100\\%$.</li>
<li>"Lebih dari", "kurang dari", "paling sedikit": perhatikan apakah batasnya ikut dihitung atau tidak.</li>
</ul>`,
  contoh: [
    {
      soal: "Dari tabel di atas, berapa banyak siswa, modus, dan banyak siswa yang mendapat nilai lebih dari 7?",
      bahas: "Banyak siswa $3 + 5 + 8 + 4 = 20$.<br>Modus = 8 (frekuensi terbesar, 8 siswa).<br>Nilai lebih dari 7: nilai 8 dan 9 → $8 + 4 = 12$ siswa."
    },
    {
      soal: "Dari tabel di atas, berapa persen siswa yang mendapat nilai 9?",
      bahas: "$\\frac{4}{20} \\times 100\\% = 20\\%$."
    }
  ],
  latihan: [
    { teks: "Modus dari 5, 7, 7, 8, 9, 7, 8 adalah ....", opsi: ["5", "7", "8", "9"], kunci: 1, bahas: "Angka 7 muncul paling sering (3 kali)." },
    { teks: "Pada piktogram, ● = 20 buku. Hari Senin bergambar ●●◐. Banyak buku hari Senin ....", opsi: ["30", "45", "50", "60"], kunci: 2, bahas: "2 × 20 + 10 = 50 buku." },
    { teks: "Diagram batang: A = 12, B = 20, C = 8. Selisih data terbanyak dan tersedikit adalah ....", opsi: ["4", "8", "12", "20"], kunci: 2, bahas: "Terbanyak B = 20, tersedikit C = 8. Selisih 12." },
    { teks: "Dari 40 siswa, 10 suka melukis. Persentasenya ....", opsi: ["10%", "25%", "30%", "40%"], kunci: 1, bahas: "$\\frac{10}{40} \\times 100\\% = 25\\%$." },
    { teks: "Tabel frekuensi: nilai 6 (3 siswa), 7 (5 siswa), 8 (8 siswa), 9 (4 siswa). Siswa yang mendapat nilai kurang dari 8 ada ....", opsi: ["3", "5", "8", "12"], kunci: 2, bahas: "Nilai 6 dan 7: $3 + 5 = 8$ siswa." }
  ]
});
