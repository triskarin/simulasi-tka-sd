/* MATERI BELAJAR — BAHASA INDONESIA SD (fokus TKA: memahami bacaan informasi dan sastra) */

tambahMateri({
  id: "bind-ide-pokok",
  mapel: "Bahasa Indonesia",
  judul: "Ide Pokok dan Kalimat Utama",
  ringkas: "Menemukan gagasan utama paragraf, kalimat utama, kalimat penjelas, dan kesimpulan bacaan.",
  isi: `
<h4>1. Ide pokok dan kalimat utama</h4>
<p><b>Ide pokok</b> adalah inti atau gagasan utama sebuah paragraf. Ide pokok biasanya terdapat dalam <b>kalimat utama</b>. Kalimat-kalimat lain yang menjelaskan disebut <b>kalimat penjelas</b>.</p>
<table>
<tr><th>Letak kalimat utama</th><th>Ciri</th></tr>
<tr><td>Awal paragraf (deduktif)</td><td>Paling sering. Kalimat pertama bersifat umum, lalu diikuti contoh atau rincian.</td></tr>
<tr><td>Akhir paragraf (induktif)</td><td>Rincian dulu, lalu ditutup kesimpulan. Sering diawali kata <i>jadi, oleh karena itu, dengan demikian</i>.</td></tr>
</table>

<h4>2. Langkah menemukan ide pokok</h4>
<ol>
<li>Baca seluruh paragraf.</li>
<li>Tanyakan: "Paragraf ini membicarakan apa?"</li>
<li>Cari kalimat yang paling <b>umum</b>, yang dijelaskan oleh kalimat lain.</li>
<li>Pilih jawaban yang mencakup <b>seluruh</b> isi paragraf, bukan hanya satu contoh.</li>
</ol>
<div class="tips"><b>Jebakan:</b> pilihan jawaban yang hanya berisi satu rincian (misalnya satu contoh manfaat) biasanya bukan ide pokok.</div>

<h4>3. Contoh</h4>
<p><i>Hutan mangrove memiliki banyak manfaat. Akarnya menahan ombak sehingga pantai tidak terkikis. Hutan mangrove juga menjadi tempat berkembang biak ikan dan kepiting.</i></p>
<p>Kalimat utama: kalimat pertama. Ide pokok: <b>manfaat hutan mangrove</b>. Kalimat kedua dan ketiga adalah kalimat penjelas.</p>`,
  contoh: [
    {
      soal: "<i>Anak yang sarapan lebih mudah berkonsentrasi. Otaknya mendapat energi yang cukup. Ia juga tidak mudah mengantuk di kelas. Jadi, sarapan sangat penting bagi pelajar.</i><br>Di mana letak kalimat utama paragraf tersebut?",
      bahas: "Kalimat terakhir diawali kata <i>jadi</i> dan merangkum seluruh isi paragraf. Kalimat utama ada di <b>akhir paragraf</b> (induktif). Ide pokoknya: sarapan penting bagi pelajar."
    }
  ],
  latihan: [
    { teks: "<i>Kucing adalah hewan peliharaan yang lucu. Bulunya lembut. Tingkahnya sering membuat orang tertawa.</i> Ide pokok paragraf tersebut adalah ....", opsi: ["Bulu kucing lembut", "Kucing hewan peliharaan yang lucu", "Kucing membuat orang tertawa", "Kucing suka tidur"], kunci: 1, bahas: "Kalimat pertama bersifat umum dan dijelaskan oleh kalimat berikutnya." },
    { teks: "Kalimat yang menjelaskan kalimat utama disebut ....", opsi: ["Kalimat tanya", "Kalimat penjelas", "Kalimat perintah", "Kalimat langsung"], kunci: 1, bahas: "Kalimat penjelas berisi rincian, contoh, atau alasan." },
    { teks: "Paragraf yang kalimat utamanya di akhir paragraf disebut paragraf ....", opsi: ["Deduktif", "Induktif", "Narasi", "Puisi"], kunci: 1, bahas: "Induktif: dari rincian menuju kesimpulan di akhir." },
    { teks: "<i>Pak tani menanam padi. Ia menyiangi rumput setiap minggu. Ia juga memberi pupuk. Oleh karena itu, padinya tumbuh subur.</i> Kalimat utamanya adalah ....", opsi: ["Pak tani menanam padi.", "Ia menyiangi rumput setiap minggu.", "Ia juga memberi pupuk.", "Oleh karena itu, padinya tumbuh subur."], kunci: 3, bahas: "Kalimat terakhir merangkum dengan kata 'oleh karena itu'." },
    { teks: "Kata yang sering mengawali kalimat utama di akhir paragraf adalah ....", opsi: ["Kemudian", "Jadi", "Lalu", "Sementara itu"], kunci: 1, bahas: "Kata 'jadi' menandai kesimpulan." }
  ]
});

tambahMateri({
  id: "bind-informasi",
  mapel: "Bahasa Indonesia",
  judul: "Memahami Teks Informasi",
  ringkas: "Mencari informasi tersurat, makna kata dari konteks, dan membaca biografi, prosedur, pengumuman, serta tabel.",
  isi: `
<h4>1. Jenis teks informasi (nonfiksi)</h4>
<table>
<tr><th>Jenis</th><th>Isi</th><th>Contoh judul</th></tr>
<tr><td>Teks penjelasan / informasi</td><td>Fakta tentang alam, hewan, tempat, atau peristiwa</td><td>Gerhana Bulan, Komodo, Siklus Air</td></tr>
<tr><td>Biografi</td><td>Riwayat hidup tokoh: lahir, perjuangan, jasa, wafat</td><td>R.A. Kartini, B.J. Habibie</td></tr>
<tr><td>Prosedur</td><td>Bahan, alat, dan langkah-langkah melakukan sesuatu</td><td>Cara Menanam Kacang Hijau</td></tr>
<tr><td>Pengumuman / undangan / tata tertib</td><td>Waktu, tempat, syarat, aturan</td><td>Lomba Mewarnai, Surat Undangan</td></tr>
</table>

<h4>2. Tiga jenis pertanyaan bacaan</h4>
<ol>
<li><b>Informasi tersurat</b> — jawabannya tertulis langsung. Cari kata kunci soal di teks (nama, angka, tanggal).</li>
<li><b>Informasi tersirat</b> — harus disimpulkan. Contoh: "Apa yang terjadi jika kapas tidak disiram?" → biji kekurangan air.</li>
<li><b>Menilai</b> — sesuai atau tidak sesuai dengan teks, manfaat bagi kehidupan sehari-hari.</li>
</ol>

<h4>3. Makna kata dari konteks</h4>
<p>Jika menemukan kata sulit, baca kalimat sebelum dan sesudahnya. Teks informasi sering menjelaskan sendiri istilahnya, misalnya: <i>"Pengikisan pantai oleh air laut disebut <b>abrasi</b>."</i></p>

<h4>4. Soal "sesuai / tidak sesuai isi teks"</h4>
<div class="tips">Periksa setiap pernyataan satu per satu dengan teks. Waspadai angka, tahun, nama tempat, atau kata seperti <i>semua, hanya, selalu</i> yang sengaja diubah.</div>`,
  contoh: [
    {
      soal: "<i>Perpustakaan buka Senin–Jumat pukul 07.30–14.00. Denda keterlambatan Rp500 per buku setiap hari.</i><br>Doni terlambat 3 hari mengembalikan 2 buku. Berapa dendanya?",
      bahas: "Informasi tersurat: Rp500 per buku per hari.<br>$2 \\times 3 \\times 500 =$ Rp3.000."
    }
  ],
  latihan: [
    { teks: "Teks yang berisi bahan, alat, dan langkah-langkah disebut teks ....", opsi: ["Biografi", "Prosedur", "Puisi", "Fabel"], kunci: 1, bahas: "Teks prosedur menjelaskan cara melakukan sesuatu." },
    { teks: "Teks yang menceritakan riwayat hidup seorang tokoh disebut ....", opsi: ["Biografi", "Pengumuman", "Dongeng", "Iklan"], kunci: 0, bahas: "Biografi = riwayat hidup tokoh." },
    { teks: "<i>Komodo hanya hidup secara alami di beberapa pulau di NTT. Karena itu, komodo disebut hewan endemik.</i> Arti endemik adalah ....", opsi: ["Hewan langka di seluruh dunia", "Hewan yang hanya ditemukan di wilayah tertentu", "Hewan pemakan daging", "Hewan peliharaan"], kunci: 1, bahas: "Kalimat sebelumnya menjelaskan: hanya hidup di wilayah tersebut." },
    { teks: "Pertanyaan yang jawabannya tertulis langsung di bacaan disebut pertanyaan ....", opsi: ["Tersurat", "Tersirat", "Pendapat", "Ajakan"], kunci: 0, bahas: "Tersurat = tertulis jelas di teks." },
    { teks: "<i>Lomba dimulai pukul 08.00. Peserta wajib hadir 30 menit sebelumnya.</i> Peserta harus hadir paling lambat pukul ....", opsi: ["07.00", "07.30", "08.00", "08.30"], kunci: 1, bahas: "08.00 − 30 menit = 07.30." }
  ]
});

tambahMateri({
  id: "bind-cerita",
  mapel: "Bahasa Indonesia",
  judul: "Memahami Cerita: Fabel, Legenda, dan Cerita Anak",
  ringkas: "Unsur cerita: tokoh dan watak, latar, alur, konflik, perubahan tokoh, dan amanat.",
  isi: `
<h4>1. Unsur-unsur cerita</h4>
<table>
<tr><th>Unsur</th><th>Arti</th><th>Cara menemukannya</th></tr>
<tr><td>Tokoh</td><td>Pelaku dalam cerita</td><td>Siapa saja yang muncul dan berbicara</td></tr>
<tr><td>Watak</td><td>Sifat tokoh</td><td>Lihat <b>perbuatan</b>, <b>ucapan</b>, dan pendapat tokoh lain tentangnya</td></tr>
<tr><td>Latar</td><td>Tempat, waktu, suasana</td><td>Kata seperti <i>di tepi danau, suatu siang, gelap gulita</i></td></tr>
<tr><td>Alur</td><td>Urutan peristiwa</td><td>Pengenalan → masalah (konflik) → puncak → penyelesaian</td></tr>
<tr><td>Amanat</td><td>Pesan moral</td><td>Pelajaran dari akibat perbuatan tokoh</td></tr>
</table>

<h4>2. Jenis cerita</h4>
<ul>
<li><b>Fabel</b>: tokohnya hewan yang bisa berbicara dan berperilaku seperti manusia.</li>
<li><b>Legenda</b>: cerita rakyat tentang asal-usul suatu tempat (Danau Toba, Malin Kundang).</li>
<li><b>Cerita realistis</b>: kisah sehari-hari yang mungkin terjadi (sekolah, keluarga).</li>
</ul>

<h4>3. Menebak watak dari perbuatan</h4>
<table>
<tr><th>Perbuatan dalam cerita</th><th>Watak</th></tr>
<tr><td>Mengembalikan dompet temuan</td><td>Jujur</td></tr>
<tr><td>Berhenti berlari untuk menolong teman yang jatuh</td><td>Peduli, sportif</td></tr>
<tr><td>Mengejek dan tidak mengakui ibunya</td><td>Sombong, durhaka</td></tr>
<tr><td>Tetap tersenyum ketika diejek</td><td>Sabar</td></tr>
</table>
<div class="tips"><b>Amanat</b> biasanya berupa kalimat nasihat yang berlaku untuk semua orang, misalnya "Kita harus menepati janji." Pilihan yang hanya menyebut kejadian dalam cerita bukan amanat.</div>`,
  contoh: [
    {
      soal: "Dalam cerita, Pipit mengejek Kura-Kura yang lambat. Lalu Pipit tersangkut ranting dan ditolong Kura-Kura. Pipit pun meminta maaf. Apa amanatnya?",
      bahas: "Akibat mengejek, Pipit justru ditolong oleh yang diejeknya.<br>Amanat: <b>jangan mengejek kekurangan orang lain dan saling menolonglah</b>."
    }
  ],
  latihan: [
    { teks: "Cerita yang tokohnya hewan dan berperilaku seperti manusia disebut ....", opsi: ["Legenda", "Fabel", "Biografi", "Puisi"], kunci: 1, bahas: "Fabel = cerita hewan." },
    { teks: "Cerita tentang asal-usul suatu tempat disebut ....", opsi: ["Fabel", "Legenda", "Prosedur", "Pengumuman"], kunci: 1, bahas: "Legenda menceritakan asal-usul tempat, misalnya Danau Toba." },
    { teks: "<i>Walaupun lelah, Dimas tetap membantu ibunya membersihkan rumah.</i> Watak Dimas adalah ....", opsi: ["Malas", "Rajin dan berbakti", "Sombong", "Penakut"], kunci: 1, bahas: "Membantu ibu walaupun lelah menunjukkan rajin dan berbakti." },
    { teks: "Tempat, waktu, dan suasana dalam cerita disebut ....", opsi: ["Tokoh", "Alur", "Latar", "Amanat"], kunci: 2, bahas: "Latar = tempat, waktu, suasana." },
    { teks: "Bagian cerita ketika tokoh menghadapi masalah paling berat disebut ....", opsi: ["Pengenalan", "Puncak konflik", "Penyelesaian", "Judul"], kunci: 1, bahas: "Puncak konflik adalah saat masalah paling memuncak." }
  ]
});

tambahMateri({
  id: "bind-puisi",
  mapel: "Bahasa Indonesia",
  judul: "Memahami Puisi",
  ringkas: "Bait dan larik, tema, makna kiasan, majas (personifikasi, perumpamaan, hiperbola), suasana, dan amanat puisi.",
  isi: `
<h4>1. Bagian puisi</h4>
<p><b>Larik</b> = satu baris puisi. <b>Bait</b> = kumpulan larik (seperti paragraf dalam cerita).</p>

<h4>2. Unsur yang sering ditanyakan</h4>
<table>
<tr><th>Unsur</th><th>Pertanyaan penuntun</th></tr>
<tr><td>Tema</td><td>Puisi ini secara keseluruhan membicarakan apa? (ibu, guru, sahabat, alam, tanah air)</td></tr>
<tr><td>Suasana / perasaan</td><td>Kata-kata apa yang dipakai? <i>riang, gembira</i> → senang; <i>sepi, pilu</i> → sedih</td></tr>
<tr><td>Amanat</td><td>Pesan apa yang ingin disampaikan penyair kepada pembaca?</td></tr>
</table>

<h4>3. Makna kiasan dan majas</h4>
<table>
<tr><th>Majas</th><th>Ciri</th><th>Contoh</th></tr>
<tr><td>Personifikasi</td><td>Benda mati seolah-olah hidup seperti manusia</td><td><i>Daun-daun menari gembira</i></td></tr>
<tr><td>Perumpamaan (simile)</td><td>Memakai kata <i>bagai, seperti, laksana, bak</i></td><td><i>Pulau-pulau bagai untaian zamrud</i></td></tr>
<tr><td>Metafora</td><td>Membandingkan langsung tanpa kata pembanding</td><td><i>Guruku, engkaulah pelita</i></td></tr>
<tr><td>Hiperbola</td><td>Melebih-lebihkan</td><td><i>Cintamu seluas lautan</i></td></tr>
</table>
<div class="tips">Untuk mencari makna kiasan, pikirkan <b>sifat</b> benda pembandingnya. Pelita/lentera sifatnya menerangi → artinya membimbing. Zamrud sifatnya hijau dan berharga → pulau yang indah.</div>`,
  contoh: [
    {
      soal: "<i>Sahabat, kau bagai bintang / tak selalu tampak di siang hari / namun aku tahu kau selalu ada</i><br>Apa makna larik tersebut?",
      bahas: "Bintang tetap ada walau tak terlihat di siang hari.<br>Maknanya: <b>sahabat tidak selalu terlihat, tetapi selalu ada untuk kita</b>. Majasnya perumpamaan (memakai kata <i>bagai</i>)."
    }
  ],
  latihan: [
    { teks: "<i>Angin berbisik di telingaku.</i> Larik ini menggunakan majas ....", opsi: ["Hiperbola", "Personifikasi", "Perumpamaan", "Pengulangan"], kunci: 1, bahas: "Angin digambarkan bisa berbisik seperti manusia." },
    { teks: "<i>Wajahnya bulat seperti bulan purnama.</i> Majas pada kalimat ini ....", opsi: ["Perumpamaan", "Personifikasi", "Hiperbola", "Metafora"], kunci: 0, bahas: "Ada kata pembanding 'seperti'." },
    { teks: "Satu baris dalam puisi disebut ....", opsi: ["Bait", "Larik", "Paragraf", "Rima"], kunci: 1, bahas: "Larik = baris puisi." },
    { teks: "<i>Ibu, engkaulah matahariku.</i> Makna kata matahari pada larik itu adalah ....", opsi: ["Sumber panas", "Sumber semangat dan kehidupan", "Benda di langit", "Waktu siang"], kunci: 1, bahas: "Matahari memberi cahaya dan kehidupan; ibu diibaratkan sumber semangat." },
    { teks: "<i>Tangisnya membanjiri seluruh kota.</i> Kalimat ini menggunakan majas ....", opsi: ["Personifikasi", "Hiperbola", "Perumpamaan", "Metafora"], kunci: 1, bahas: "Berlebihan: tangisan tidak mungkin membanjiri kota." }
  ]
});

tambahMateri({
  id: "bind-kebahasaan",
  mapel: "Bahasa Indonesia",
  judul: "Kebahasaan: Ejaan dan Kata",
  ringkas: "Huruf kapital, tanda baca, kata baku, sinonim–antonim, kata hubung, imbuhan, kata ulang, dan jenis kalimat.",
  isi: `
<h4>1. Huruf kapital dipakai untuk</h4>
<ul>
<li>Awal kalimat: <i>Kami berangkat pagi.</i></li>
<li>Nama orang, tempat, geografi: <i>Rani, Danau Toba, Jawa Tengah</i>.</li>
<li>Nama hari, bulan, hari raya: <i>Senin, Juli, Idulfitri</i> (kata <i>hari</i> dan <i>bulan</i> sendiri tetap huruf kecil).</li>
<li>Judul buku dan nama lembaga: <i>Habis Gelap Terbitlah Terang</i>.</li>
</ul>

<h4>2. Tanda baca</h4>
<table>
<tr><th>Tanda</th><th>Dipakai untuk</th></tr>
<tr><td>Titik (.)</td><td>Akhir kalimat berita</td></tr>
<tr><td>Koma (,)</td><td>Memisahkan rincian: <i>sayur, buah, dan ikan</i>; setelah kata <i>oleh karena itu, jadi</i> di awal kalimat</td></tr>
<tr><td>Tanya (?)</td><td>Akhir kalimat tanya</td></tr>
<tr><td>Seru (!)</td><td>Kalimat perintah, ajakan, atau seruan</td></tr>
</table>

<h4>3. Kata baku yang sering keliru</h4>
<table>
<tr><th>Baku</th><td>apotek, nasihat, risiko, karier, praktik, kualitas, jadwal, sistem, aktivitas, ijazah</td></tr>
<tr><th>Tidak baku</th><td>apotik, nasehat, resiko, karir, praktek, kwalitas, jadual, sistim, aktifitas, ijasah</td></tr>
</table>

<h4>4. Makna kata</h4>
<p><b>Sinonim</b> = persamaan kata (<i>gigih – pantang menyerah</i>). <b>Antonim</b> = lawan kata (<i>ramai – sepi</i>).</p>

<h4>5. Kata hubung (konjungsi)</h4>
<table>
<tr><th>Hubungan</th><th>Kata hubung</th></tr>
<tr><td>Sebab–akibat</td><td>karena, sehingga, oleh karena itu</td></tr>
<tr><td>Pertentangan</td><td>tetapi, namun, walaupun, meskipun</td></tr>
<tr><td>Penambahan</td><td>dan, serta, juga</td></tr>
<tr><td>Pilihan</td><td>atau</td></tr>
<tr><td>Waktu</td><td>ketika, setelah, sebelum, lalu, kemudian</td></tr>
</table>

<h4>6. Imbuhan dan kata ulang</h4>
<p>Subjek <b>melakukan</b> pekerjaan → kata kerja aktif <i>me-</i>: <i>Ibu <b>menyajikan</b> kue.</i> Subjek <b>dikenai</b> pekerjaan → <i>di-</i>: <i>Kue <b>disajikan</b> Ibu.</i></p>
<p>Kata ulang bisa bermakna banyak (<i>buku-buku</i>) atau dilakukan berulang-ulang (<i>berlari-lari</i>).</p>

<h4>7. Jenis kalimat</h4>
<p>Kalimat ajakan memakai <i>ayo, mari, marilah</i>. Kalimat tanya memakai <i>apa, siapa, di mana, kapan, mengapa, bagaimana, berapa</i>.</p>`,
  contoh: [
    {
      soal: "Perbaiki penulisan kalimat: <i>kami berlibur ke danau toba pada bulan juli.</i>",
      bahas: "Awal kalimat, nama geografi, dan nama bulan memakai kapital; kata <i>bulan</i> tetap kecil.<br><b>Kami berlibur ke Danau Toba pada bulan Juli.</b>"
    }
  ],
  latihan: [
    { teks: "Kata baku di bawah ini adalah ....", opsi: ["Resiko", "Nasehat", "Apotek", "Praktek"], kunci: 2, bahas: "Bentuk baku: risiko, nasihat, apotek, praktik." },
    { teks: "<i>Hujan turun deras ... kami tetap berangkat sekolah.</i> Kata hubung yang tepat ....", opsi: ["sehingga", "tetapi", "karena", "atau"], kunci: 1, bahas: "Hubungan pertentangan → tetapi." },
    { teks: "Antonim kata <b>rajin</b> adalah ....", opsi: ["Tekun", "Giat", "Malas", "Pandai"], kunci: 2, bahas: "Lawan kata rajin adalah malas." },
    { teks: "Penulisan yang benar adalah ....", opsi: ["hari senin", "Hari senin", "hari Senin", "HARI senin"], kunci: 2, bahas: "Nama hari memakai kapital, kata 'hari' tidak (kecuali di awal kalimat)." },
    { teks: "Kalimat ajakan yang tepat adalah ....", opsi: ["Kemarin kami ke taman.", "Mari kita jaga kebersihan kelas!", "Siapa yang menyapu kelas?", "Kelas kami bersih."], kunci: 1, bahas: "Kalimat ajakan memakai 'mari' dan diakhiri tanda seru." }
  ]
});

tambahMateri({
  id: "bind-kosakata",
  mapel: "Bahasa Indonesia",
  judul: "Kosakata Umum dan Kosakata Khusus",
  ringkas: "Membedakan kata bermakna luas (umum) dan kata bermakna sempit atau istilah bidang tertentu (khusus).",
  isi: `
<h4>1. Kosakata umum</h4>
<p><b>Kosakata umum</b> adalah kata yang maknanya luas dan dapat mencakup banyak hal. Kata umum biasa dipakai sehari-hari oleh siapa saja.</p>
<p>Contoh: <i>bunga, hewan, kendaraan, buah, pakaian, alat musik, olahraga</i>.</p>

<h4>2. Kosakata khusus</h4>
<p><b>Kosakata khusus</b> adalah kata yang maknanya sempit atau lebih rinci. Kata khusus merupakan bagian dari kata umum.</p>
<table>
<tr><th>Kata umum</th><th>Kata khusus</th></tr>
<tr><td>bunga</td><td>mawar, melati, anggrek</td></tr>
<tr><td>hewan</td><td>kucing, kerbau, burung jalak</td></tr>
<tr><td>kendaraan</td><td>sepeda, bus, kapal</td></tr>
<tr><td>buah</td><td>mangga, pisang, jeruk</td></tr>
<tr><td>alat musik</td><td>angklung, gitar, seruling</td></tr>
</table>
<p>Kata khusus juga dapat berupa <b>istilah</b> yang hanya dipakai dalam bidang tertentu:</p>
<table>
<tr><th>Bidang</th><th>Contoh istilah</th></tr>
<tr><td>IPA</td><td>fotosintesis, klorofil, evaporasi</td></tr>
<tr><td>Kesehatan</td><td>diagnosis, resep, imunisasi</td></tr>
<tr><td>Sepak bola</td><td>gol, penalti, kiper</td></tr>
<tr><td>Ekonomi</td><td>koperasi, laba, modal</td></tr>
</table>

<h4>3. Mengapa penting?</h4>
<p>Kata khusus membuat kalimat lebih <b>jelas dan rinci</b>. Bandingkan:</p>
<ul>
<li><i>Ibu membeli <b>sayur</b> di pasar.</i> (umum)</li>
<li><i>Ibu membeli <b>bayam dan kangkung</b> di pasar.</i> (khusus, lebih jelas)</li>
</ul>
<p class="tips">Tips: tanyakan "jenis apa?". Jika sebuah kata masih bisa dirinci lagi, kata itu termasuk kata umum. Bunga → jenis apa? → mawar.</p>`,
  contoh: [
    {
      soal: "Tentukan kata umum untuk kelompok kata: <i>kemeja, celana, rok, jaket</i>.",
      bahas: "Semua kata tersebut adalah jenis-jenis pakaian. Jadi, kata umumnya adalah <b>pakaian</b>."
    },
    {
      soal: "Ubah kalimat <i>Adik memelihara hewan.</i> menjadi lebih rinci.",
      bahas: "Ganti kata umum <i>hewan</i> dengan kata khusus, misalnya: <b>Adik memelihara kucing.</b>"
    }
  ],
  latihan: [
    { teks: "Kata berikut yang termasuk kosakata umum adalah ....", opsi: ["Melati", "Bunga", "Anggrek", "Mawar"], kunci: 1, bahas: "Bunga bermakna luas dan mencakup melati, anggrek, serta mawar." },
    { teks: "Kata khusus dari kata <b>buah</b> adalah ....", opsi: ["Makanan", "Rambutan", "Tanaman", "Kebun"], kunci: 1, bahas: "Rambutan adalah salah satu jenis buah." },
    { teks: "Istilah <i>gol, penalti, kiper</i> termasuk kosakata khusus bidang ....", opsi: ["Kesehatan", "Sepak bola", "Pertanian", "Musik"], kunci: 1, bahas: "Ketiga istilah itu dipakai dalam permainan sepak bola." },
    { teks: "Kalimat yang menggunakan kosakata khusus adalah ....", opsi: ["Kakak membeli kendaraan.", "Kakak membeli sepeda.", "Kakak membeli barang.", "Kakak membeli alat."], kunci: 1, bahas: "Sepeda adalah kata khusus dari kendaraan sehingga kalimatnya lebih rinci." },
    { teks: "Kata umum yang tepat untuk <i>gitar, angklung, seruling</i> adalah ....", opsi: ["Alat musik", "Lagu", "Bambu", "Kesenian daerah"], kunci: 0, bahas: "Gitar, angklung, dan seruling adalah jenis alat musik." }
  ]
});
