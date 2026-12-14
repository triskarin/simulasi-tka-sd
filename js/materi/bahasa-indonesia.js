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
  judul: "Puisi dan Makna Ungkapan",
  ringkas: "Bait dan larik, tema, suasana, amanat, serta cara menjelaskan makna ungkapan dalam puisi dan cerita.",
  isi: `
<h4>1. Bagian dan unsur puisi</h4>
<p><b>Larik</b> = satu baris puisi. <b>Bait</b> = kumpulan larik (seperti paragraf dalam cerita).</p>
<table>
<tr><th>Unsur</th><th>Pertanyaan penuntun</th></tr>
<tr><td>Tema</td><td>Puisi ini secara keseluruhan membicarakan apa? (ibu, guru, sahabat, alam, tanah air)</td></tr>
<tr><td>Suasana / perasaan</td><td>Kata-kata apa yang dipakai? <i>riang, gembira</i> → senang; <i>sepi, pilu</i> → sedih</td></tr>
<tr><td>Amanat</td><td>Pesan apa yang ingin disampaikan penyair kepada pembaca?</td></tr>
</table>

<h4>2. Menjelaskan makna ungkapan</h4>
<p>Ungkapan adalah kata atau kelompok kata yang maknanya <b>bukan makna sebenarnya</b>. Ungkapan ada di puisi maupun cerita. Yang ditanyakan dalam TKA adalah <b>maknanya</b>, bukan nama gayanya.</p>
<table>
<tr><th>Ungkapan</th><th>Makna</th></tr>
<tr><td><i>tanah kering kini tersenyum</i></td><td>tanah yang kering menjadi segar kembali</td></tr>
<tr><td><i>Guruku, engkaulah pelita</i></td><td>guru membimbing seperti pelita yang menerangi</td></tr>
<tr><td><i>ombak berkejaran tanpa lelah</i></td><td>ombak datang terus-menerus tanpa henti</td></tr>
<tr><td><i>matanya berkaca-kaca</i></td><td>hampir menangis karena terharu atau sedih</td></tr>
<tr><td><i>jantungnya berdebar kencang</i></td><td>sangat cemas, gugup, atau takut</td></tr>
<tr><td><i>membanting tulang</i></td><td>bekerja sangat keras</td></tr>
<tr><td><i>ringan tangan</i></td><td>suka menolong</td></tr>
</table>
<div class="tips"><b>Langkah:</b> (1) baca kalimat sebelum dan sesudahnya, (2) pikirkan <b>sifat</b> benda yang disebut (pelita → menerangi, zamrud → hijau dan berharga), (3) pilih makna yang cocok dengan isi teks, bukan makna kata per kata.</div>`,
  contoh: [
    {
      soal: "<i>Sahabat, kau bagai bintang / tak selalu tampak di siang hari / namun aku tahu kau selalu ada</i><br>Apa makna larik tersebut?",
      bahas: "Bintang tetap ada walau tak terlihat di siang hari.<br>Maknanya: <b>sahabat tidak selalu terlihat, tetapi selalu ada untuk kita</b>."
    },
    {
      soal: "<i>Mendengar namanya dipanggil sebagai juara, mata Raka berkaca-kaca.</i> Apa makna ungkapan yang dicetak miring?",
      bahas: "Raka tidak sedang bercermin. <b>Mata berkaca-kaca</b> berarti matanya basah karena hampir menangis. Di sini karena terharu dan bahagia."
    }
  ],
  latihan: [
    { teks: "<i>Angin berbisik di telingaku.</i> Makna larik ini adalah ....", opsi: ["angin bertiup pelan dan lembut", "ada orang yang berbisik", "angin bertiup sangat kencang", "telinga terasa sakit"], kunci: 0, bahas: "Berbisik itu suara pelan. Angin berbisik berarti angin bertiup pelan dan lembut." },
    { teks: "<i>Ayah membanting tulang demi keluarganya.</i> Makna ungkapan tersebut adalah ....", opsi: ["Ayah terluka", "Ayah bekerja keras", "Ayah marah", "Ayah berolahraga"], kunci: 1, bahas: "Membanting tulang berarti bekerja sangat keras." },
    { teks: "Satu baris dalam puisi disebut ....", opsi: ["Bait", "Larik", "Paragraf", "Rima"], kunci: 1, bahas: "Larik = baris puisi." },
    { teks: "<i>Ibu, engkaulah matahariku.</i> Makna kata matahari pada larik itu adalah ....", opsi: ["Sumber panas", "Sumber semangat dan kehidupan", "Benda di langit", "Waktu siang"], kunci: 1, bahas: "Matahari memberi cahaya dan kehidupan; ibu diibaratkan sumber semangat." },
    { teks: "<i>Dina dikenal ringan tangan di kelasnya.</i> Artinya Dina ....", opsi: ["suka memukul", "suka menolong", "tangannya kecil", "malas bekerja"], kunci: 1, bahas: "Ringan tangan berarti suka menolong orang lain." }
  ]
});

tambahMateri({
  id: "bind-ikhtisar",
  mapel: "Bahasa Indonesia",
  judul: "Ikhtisar dan Bagan Isi Teks",
  ringkas: "Menyusun kembali informasi dari teks menjadi ikhtisar (ringkasan) atau bagan alur, sebab-akibat, dan perbandingan.",
  isi: `
<h4>1. Apa itu ikhtisar dan bagan?</h4>
<p><b>Ikhtisar</b> adalah ringkasan yang memuat pokok-pokok isi teks dengan kalimat yang lebih singkat. <b>Bagan</b> adalah ikhtisar dalam bentuk gambar sederhana: kotak, panah, atau tabel.</p>

<h4>2. Jenis bagan yang sering dipakai</h4>
<table>
<tr><th>Jenis</th><th>Cocok untuk teks</th><th>Contoh</th></tr>
<tr><td>Bagan alur (urutan)</td><td>Langkah membuat sesuatu, proses alam, urutan peristiwa cerita</td><td>Penguapan → pengembunan → hujan → air mengalir → penguapan lagi</td></tr>
<tr><td>Bagan sebab-akibat</td><td>Teks yang menjelaskan masalah dan akibatnya</td><td>Membuang sampah ke sungai → sungai tersumbat → banjir</td></tr>
<tr><td>Tabel perbandingan</td><td>Teks yang membandingkan dua hal</td><td>Batik tulis (canting, lama, mahal) dan batik cap (cap tembaga, cepat, murah)</td></tr>
<tr><td>Peta pikiran</td><td>Teks yang membahas satu topik dengan beberapa bagian</td><td>Komodo → tempat hidup, ciri tubuh, makanan, cara berburu</td></tr>
</table>

<h4>3. Langkah menyusun ikhtisar</h4>
<ol>
<li>Temukan ide pokok setiap paragraf.</li>
<li>Pilih kata kunci: siapa, apa, di mana, kapan, mengapa, bagaimana.</li>
<li>Susun sesuai urutan dalam teks (jangan menukar urutan).</li>
<li>Periksa: apakah semua isi bagan ada di teks? Bagan yang menambah atau menukar informasi adalah jawaban yang salah.</li>
</ol>`,
  contoh: [
    {
      soal: "Teks: <i>Biji kacang hijau direndam 2 jam, lalu diletakkan di atas kapas basah. Setelah 2 hari, biji berkecambah.</i> Buatlah bagan alurnya.",
      bahas: "Merendam biji 2 jam → meletakkan di kapas basah → menunggu 2 hari → biji berkecambah."
    },
    {
      soal: "Teks: <i>Pohon di hutan ditebang. Akibatnya tanah tidak ada yang menahan sehingga terjadi longsor.</i> Bagan apa yang cocok?",
      bahas: "Bagan sebab-akibat: pohon ditebang → tanah tidak tertahan akar → longsor."
    }
  ],
  latihan: [
    { teks: "Teks yang berisi langkah-langkah membuat es buah paling tepat diringkas dengan ....", opsi: ["bagan alur", "tabel perbandingan", "daftar tokoh", "puisi"], kunci: 0, bahas: "Langkah-langkah berurutan paling cocok dibuat bagan alur." },
    { teks: "Teks yang membandingkan rumah adat Honai dan Rumah Gadang paling tepat diringkas dengan ....", opsi: ["bagan alur", "tabel perbandingan", "bagan sebab-akibat", "kalimat tanya"], kunci: 1, bahas: "Dua hal yang dibandingkan cocok disajikan dalam tabel perbandingan." },
    { teks: "Teks: <i>Raka berlatih dengan sepatu robek. Teman-teman menabung dan membelikannya sepatu. Raka menjadi juara kedua.</i> Bagan alur yang tepat adalah ....", opsi: ["Raka juara → berlatih → diberi sepatu", "Berlatih dengan sepatu robek → diberi sepatu oleh teman → juara kedua", "Diberi sepatu → sepatu robek → juara kedua", "Teman menabung → Raka kalah → sepatu robek"], kunci: 1, bahas: "Ikuti urutan dalam teks: berlatih, diberi sepatu, lalu juara." },
    { teks: "Bagan berikut yang merupakan bagan sebab-akibat adalah ....", opsi: ["Senin → Selasa → Rabu", "Hujan deras → sungai meluap → banjir", "Batik tulis | batik cap", "Bahan: melon, apel, leci"], kunci: 1, bahas: "Hujan deras menyebabkan sungai meluap, lalu terjadi banjir." },
    { teks: "Ciri bagan ikhtisar yang benar adalah ....", opsi: ["menambah informasi baru di luar teks", "memuat pokok-pokok isi teks secara singkat", "menukar urutan peristiwa", "menyalin seluruh teks"], kunci: 1, bahas: "Ikhtisar memuat pokok-pokok isi teks dengan singkat dan sesuai urutan." }
  ]
});

tambahMateri({
  id: "bind-evaluasi",
  mapel: "Bahasa Indonesia",
  judul: "Evaluasi dan Apresiasi Teks",
  ringkas: "Menilai relevansi isi teks dengan kehidupan sehari-hari, kesesuaian antarinformasi, perubahan tokoh, dan respons emosional terhadap cerita.",
  isi: `
<h4>1. Relevansi dengan kehidupan sehari-hari</h4>
<p>Hubungkan peristiwa atau pesan dalam teks dengan pengalamanmu. Tanyakan: <i>Pernahkah aku mengalami hal serupa? Apa contoh nyata pesan ini di rumah atau sekolah?</i></p>
<div class="tips">Contoh: cerita Nadia berkebun di atap dengan barang bekas → contoh nyata: menanam cabai di ember bekas di teras rumah.</div>

<h4>2. Kesesuaian antarunsur dan antarinformasi</h4>
<ul>
<li><b>Judul dan isi</b>: apakah judul menggambarkan seluruh isi teks?</li>
<li><b>Alasan dan bukti</b>: apakah informasi yang satu mendukung informasi yang lain? (alasan sakit ↔ surat keterangan dokter)</li>
<li><b>Watak dan perbuatan tokoh</b>: tokoh yang disebut jujur seharusnya berbuat jujur dalam cerita.</li>
<li><b>Gambar/tabel dan teks</b>: angka di tabel harus sama dengan yang ditulis di teks.</li>
</ul>

<h4>3. Perubahan objek, tokoh, dan latar</h4>
<p>Bandingkan keadaan di <b>awal</b> dan di <b>akhir</b> teks.</p>
<table>
<tr><th>Yang berubah</th><th>Awal</th><th>Akhir</th></tr>
<tr><td>Tokoh (Lulu)</td><td>takut air</td><td>berani masuk sungai</td></tr>
<tr><td>Objek (Sungai Cibening)</td><td>kotor dan berbau</td><td>jernih kembali</td></tr>
<tr><td>Latar suasana (Nenek)</td><td>kesepian</td><td>bahagia bisa melihat keluarga</td></tr>
</table>

<h4>4. Respons emosional terhadap cerita</h4>
<p>Respons emosional adalah perasaan pembaca saat membaca bagian cerita: senang, lega, terharu, sedih, kesal, kagum. Pilih perasaan yang <b>paling sesuai dengan peristiwa</b> dalam cerita dan dapat dijelaskan alasannya.</p>`,
  contoh: [
    {
      soal: "Dalam cerita, Dimas memindahkan contekan ke laci tanpa membukanya, lalu mengerjakan ulangan sendiri. Bagaimana perasaan pembaca yang paling sesuai?",
      bahas: "Pembaca merasa <b>kagum atau bangga</b> karena Dimas memilih jujur walaupun soalnya sulit."
    },
    {
      soal: "Judul teks <i>Ayo Hemat Energi Listrik!</i> berisi ajakan. Apakah judul sesuai dengan isi yang menjelaskan cara dan keuntungan menghemat listrik?",
      bahas: "Sesuai. Isi teks menjelaskan alasan, cara, dan keuntungan berhemat, lalu ditutup ajakan, sama seperti maksud judulnya."
    }
  ],
  latihan: [
    { teks: "Cerita tentang anak yang mengembalikan dompet temuan paling relevan dengan pengalaman ....", opsi: ["menyerahkan pensil temuan kepada guru", "membeli dompet baru", "menabung di celengan", "bermain di taman"], kunci: 0, bahas: "Pesannya kejujuran mengembalikan barang temuan, sama seperti menyerahkan pensil temuan." },
    { teks: "Di awal cerita Pipit suka mengejek, di akhir cerita Pipit meminta maaf. Perubahan yang terjadi adalah perubahan ....", opsi: ["latar tempat", "sikap tokoh", "judul cerita", "waktu cerita"], kunci: 1, bahas: "Yang berubah adalah sikap tokoh Pipit." },
    { teks: "Surat izin menyebut anak sakit demam. Informasi yang sesuai dan mendukungnya adalah ....", opsi: ["alamat sekolah", "surat keterangan dokter", "nama kepala sekolah", "jadwal pelajaran"], kunci: 1, bahas: "Surat keterangan dokter menguatkan alasan sakit." },
    { teks: "Perasaan pembaca yang paling sesuai ketika tokoh berhasil menyelamatkan temannya adalah ....", opsi: ["lega dan kagum", "bosan", "kesal", "takut"], kunci: 0, bahas: "Keberhasilan menolong teman membuat pembaca lega dan kagum." },
    { teks: "Sebuah cerita berjudul <i>Liburan di Pantai</i>, tetapi seluruh isinya tentang belajar di perpustakaan. Pernyataan yang tepat adalah ....", opsi: ["judul sesuai dengan isi", "judul tidak sesuai dengan isi", "cerita tidak punya tokoh", "cerita tidak punya latar"], kunci: 1, bahas: "Judul menyebut pantai, tetapi isinya tentang perpustakaan, jadi tidak sesuai." }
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
