/*
 * BANK SOAL SIMULASI TKA SD
 * ------------------------------------------------------------
 * Setiap paket ada di file sendiri: js/paket/<id>.js
 * Cara menambah paket baru:
 *   1. Salin salah satu file di js/paket/, beri nama baru (mis. mtk-sd-3.js).
 *   2. Ganti `id` (harus unik), `paket`, lalu isi `soal`.
 *   3. Tambahkan <script src="js/paket/mtk-sd-3.js"></script> di index.html
 *      (di bawah bank-soal.js, sebelum app.js).
 *
 * Tipe soal:
 *   "pg"  : pilihan ganda, satu jawaban.   kunci = indeks opsi (mulai 0: A=0, B=1, C=2, D=3)
 *   "pgk" : pilihan ganda kompleks.        kunci = [indeks, indeks, ...]
 *   "bs"  : benar/salah per pernyataan.    pernyataan = [{teks, kunci:true/false}]
 *
 * Teks boleh berisi HTML sederhana (<p>, <b>, <table>, <br>).
 * Rumus matematika ditulis di antara $...$ (format LaTeX/KaTeX).
 * Di dalam string JavaScript, garis miring terbalik ditulis dua kali: \\frac, \\times.
 * `stimulus` (opsional) tampil di kolom kiri; beberapa soal boleh memakai stimulus yang sama.
 */

const BANK_SOAL = [];
function tambahPaket(p) { BANK_SOAL.push(p); }

/* Materi belajar: setiap bab ditambahkan lewat tambahMateri({...}) di js/materi/*.js
 * { id, mapel, judul, ringkas, isi (HTML), contoh:[{soal, bahas}], latihan:[{teks, opsi, kunci, bahas}] } */
const MATERI = [];
function tambahMateri(m) { MATERI.push(m); }

/* Diagram batang sederhana. data = [["Senin", 25], ...] */
function grafikBatang(judul, data, satuan) {
  const maks = Math.max(...data.map((d) => d[1]));
  return `<div class="chart"><div class="chart-t">${judul}</div>${data.map(([l, v]) =>
    `<div class="cb"><span>${l}</span><span class="cbt"><i style="width:${(v / maks) * 100}%"></i></span><b>${v}</b></div>`).join("")}
    <div class="chart-s">${satuan}</div></div>`;
}

/* Piktogram. data = [["Senin", 4], ["Selasa", 3.5], ...]; simbol penuh = nilai `per` */
function piktogram(judul, data, keterangan) {
  const ikon = (n) => "●".repeat(Math.floor(n)) + (n % 1 ? "◐" : "");
  return `<div class="chart"><div class="chart-t">${judul}</div><table class="pikto">${data.map(([l, n]) =>
    `<tr><th>${l}</th><td>${ikon(n)}</td></tr>`).join("")}</table><div class="chart-s">${keterangan}</div></div>`;
}

/* ------------------------------------------------------------
 * GAMBAR BANGUN DATAR & RUANG (SVG). Contoh pemakaian:
 *   stimulus: GB.segitiga("14 cm", "9 cm")
 *   stimulus: GB.balok(60, 40, 50, "60 cm", "40 cm", "50 cm")
 * ------------------------------------------------------------ */
const GB = (() => {
  const S = 'stroke="#333" stroke-width="2" fill="none"';
  const F = 'stroke="#333" stroke-width="2" fill="#fdeeee"';
  const H = 'stroke="#555" stroke-width="1.6" stroke-dasharray="6 5" fill="none"';
  const T = (x, y, s, a = "middle") => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="15" font-family="Poppins,sans-serif" fill="#222">${s}</text>`;
  const svg = (w, h, isi, ket = "") => `<figure class="gbr"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ket || "gambar"}">${isi}</svg>${ket ? `<figcaption>${ket}</figcaption>` : ""}</figure>`;
  const P = (pts) => pts.map((p) => p.join(",")).join(" ");
  const siku = (x, y, dx, dy) => `<path d="M${x + dx} ${y} L${x + dx} ${y + dy} L${x} ${y + dy}" ${S} stroke-width="1.4"/>`;

  /* titik dadu 1–6 dalam kotak 0..100 */
  const TITIK = { 1: [[50, 50]], 2: [[25, 25], [75, 75]], 3: [[25, 25], [50, 50], [75, 75]],
    4: [[25, 25], [75, 25], [25, 75], [75, 75]], 5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]],
    6: [[25, 22], [75, 22], [25, 50], [75, 50], [25, 78], [75, 78]] };
  const titik = (n, m) => `<g transform="matrix(${m.join(",")})">${(TITIK[n] || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${n === 1 ? "#c62828" : "#222"}"/>`).join("")}</g>`;

  /* gambar kecil untuk pilihan jawaban: kotak-kotak satuan (tampak depan/samping/atas) */
  const mini = (kolom) => {
    const s = 18, W = kolom.length, Hm = Math.max(...kolom.map((c) => c.length), 1);
    const isi = kolom.map((c, i) => c.map((on, j) => on ? `<rect x="${2 + i * s}" y="${2 + (Hm - 1 - j) * s}" width="${s}" height="${s}" fill="#fdeeee" stroke="#333" stroke-width="1.5"/>` : "").join("")).join("");
    return `<svg class="mini" viewBox="0 0 ${W * s + 4} ${Hm * s + 4}" width="${W * s + 4}" height="${Hm * s + 4}" role="img" aria-label="gambar kotak">${isi}</svg>`;
  };

  return {
    /* pecahan bergambar: persegi panjang dibagi n bagian sama besar, k bagian diarsir */
    pecahan(n, k, ket) {
      const w = 260 / n;
      return svg(300, 90, Array.from({ length: n }, (_, i) => `<rect x="${20 + i * w}" y="15" width="${w}" height="60" stroke="#333" stroke-width="2" fill="${i < k ? "#e57373" : "#fff"}"/>`).join(""), ket);
    },
    /* pecahan bergambar: persegi dibagi baris x kolom, k kotak pertama diarsir */
    pecahanKotak(baris, kolom, k, ket) {
      const s = Math.min(180 / baris, 240 / kolom);
      let isi = "", n = 0;
      for (let r = 0; r < baris; r++) for (let c = 0; c < kolom; c++, n++)
        isi += `<rect x="${(300 - kolom * s) / 2 + c * s}" y="${10 + r * s}" width="${s}" height="${s}" stroke="#333" stroke-width="2" fill="${n < k ? "#e57373" : "#fff"}"/>`;
      return svg(300, baris * s + 20, isi, ket);
    },
    /* segi banyak beraturan dengan n sisi */
    segiBanyak(n, label, ket) {
      const cx = 150, cy = 110, r = 85;
      const pts = Array.from({ length: n }, (_, i) => { const t = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [+(cx + r * Math.cos(t)).toFixed(1), +(cy + r * Math.sin(t)).toFixed(1)]; });
      const [a, b] = [pts[Math.floor(n / 2)], pts[Math.floor(n / 2) + (n % 2 ? 0 : -1)]];
      const m = [(pts[0][0] + pts[1][0]) / 2 + 22, (pts[0][1] + pts[1][1]) / 2];
      return svg(300, 215, `<polygon points="${P(pts)}" ${F}/>${T(m[0], m[1], label, "start")}`, ket);
    },
    /* susunan kubus satuan. grid[r][c] = tinggi tumpukan; r = 0 baris paling depan */
    susunKubus(grid, ket, denah) {
      const R = grid.length, C = grid[0].length, Z = Math.max(...grid.flat());
      const s = Math.min(200 / (C + R * 0.5), 150 / (Z + R * 0.5)), o = s * 0.5;
      const ox = 50, oy = 20 + R * o + Z * s;
      let isi = "";
      for (let r = R - 1; r >= 0; r--) for (let c = 0; c < C; c++) for (let z = 0; z < grid[r][c]; z++) {
        const x = ox + c * s + r * o, y = oy - z * s - r * o;
        isi += `<polygon points="${P([[x, y - s], [x + s, y - s], [x + s + o, y - s - o], [x + o, y - s - o]])}" fill="#f8cfcf" stroke="#333" stroke-width="1.5"/>
          <polygon points="${P([[x + s, y], [x + s, y - s], [x + s + o, y - s - o], [x + s + o, y - o]])}" fill="#eaa9a9" stroke="#333" stroke-width="1.5"/>
          <rect x="${x}" y="${y - s}" width="${s}" height="${s}" fill="#fdeeee" stroke="#333" stroke-width="1.5"/>`;
      }
      if (!denah) return svg(320, oy + 16, isi + T(ox + (C * s) / 2, oy + 14, "depan"), ket);
      /* denah (tampak atas) dengan angka = banyak kubus pada setiap tumpukan; baris depan di bawah */
      const d = 30, dx = 340, dy = Math.max(20, oy - R * d - 6);
      let dn = `<text x="${dx + (C * d) / 2}" y="${dy - 8}" text-anchor="middle" font-size="12" font-family="Poppins,sans-serif" fill="#222">denah</text>`;
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const x = dx + c * d, y = dy + (R - 1 - r) * d;
        dn += `<rect x="${x}" y="${y}" width="${d}" height="${d}" fill="${grid[r][c] ? "#fdeeee" : "#fff"}" stroke="#333" stroke-width="1.2"/>` +
          (grid[r][c] ? `<text x="${x + d / 2}" y="${y + d / 2 + 5}" text-anchor="middle" font-size="14" font-family="Poppins,sans-serif" fill="#222">${grid[r][c]}</text>` : "");
      }
      dn += `<text x="${dx + (C * d) / 2}" y="${dy + R * d + 16}" text-anchor="middle" font-size="12" font-family="Poppins,sans-serif" fill="#222">depan</text>`;
      return svg(dx + C * d + 20, oy + 16, isi + T(ox + (C * s) / 2, oy + 14, "depan") + dn, ket);
    },
    /* gambar tampak dari sebuah susunan kubus, untuk pilihan jawaban */
    tampak(grid, arah) {
      const R = grid.length, C = grid[0].length;
      if (arah === "depan") return mini(Array.from({ length: C }, (_, c) => { const h = Math.max(...grid.map((row) => row[c])); return Array.from({ length: h }, () => 1); }));
      if (arah === "samping") return mini(Array.from({ length: R }, (_, r) => { const h = Math.max(...grid[r]); return Array.from({ length: h }, () => 1); }));
      return mini(Array.from({ length: C }, (_, c) => Array.from({ length: R }, (_, r) => grid[r][c] > 0 ? 1 : 0)));
    },
    /* pola kotak bebas untuk pilihan jawaban: kolom = array tinggi */
    kolom(tinggi) { return mini(tinggi.map((h) => Array.from({ length: h }, () => 1))); },
    /* bangun datar bebas (mis. gabungan/segi banyak tak beraturan): titik = [[x,y],...] dalam kotak 300x220, label = [[x,y,teks,anchor]] */
    bebas(titik, label, ket) {
      return svg(300, 220, `<polygon points="${P(titik)}" ${F}/>` + (label || []).map(([x, y, t, a]) => T(x, y, t, a)).join(""), ket);
    },
    /* sudut dengan busur penanda; label ditulis di dalam busur */
    sudut(derajat, label, ket) {
      const cx = derajat > 90 ? 160 : 60, cy = 170, r = derajat > 90 ? 130 : 200, rad = (derajat * Math.PI) / 180;
      const x2 = cx + 150 * Math.cos(rad), y2 = cy - 150 * Math.sin(rad);
      const ra = 40, ax = cx + ra * Math.cos(rad), ay = cy - ra * Math.sin(rad);
      const lx = cx + 62 * Math.cos(rad / 2), ly = cy - 62 * Math.sin(rad / 2) + 6;
      const besar = derajat > 180 ? 1 : 0;
      return svg(300, 200, `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#333" stroke-width="2.5"/>
        <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#333" stroke-width="2.5"/>
        ${derajat === 90 ? siku(cx, cy, 16, -16) : `<path d="M${cx + ra},${cy} A${ra},${ra} 0 ${besar} 0 ${ax.toFixed(1)},${ay.toFixed(1)}" fill="none" stroke="#c62828" stroke-width="2"/>`}
        <circle cx="${cx}" cy="${cy}" r="3.5" fill="#333"/>${T(lx, ly, label, "start")}`, ket);
    },
    /* benda (batang berwarna) di atas penggaris cm; mulai & panjang dalam cm (boleh desimal) */
    penggaris(mulai, panjang, nama, ket) {
      const u = 18, x0 = 15, y = 110;
      let garis = "";
      for (let i = 0; i <= 150; i++) {
        const x = x0 + (i * u) / 10, t = i % 10 === 0 ? 16 : i % 5 === 0 ? 11 : 6;
        garis += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + t}" stroke="#333" stroke-width="${i % 10 === 0 ? 1.5 : 1}"/>`;
        if (i % 10 === 0) garis += `<text x="${x}" y="${y + 30}" text-anchor="middle" font-size="10" font-family="Poppins,sans-serif" fill="#222">${i / 10}</text>`;
      }
      return svg(300, 165, `<rect x="${x0 - 8}" y="${y}" width="${15 * u + 16}" height="42" rx="4" fill="#fff8e1" stroke="#333" stroke-width="1.5"/>${garis}
        <rect x="${x0 + mulai * u}" y="${y - 34}" width="${panjang * u}" height="22" rx="6" fill="#e57373" stroke="#333" stroke-width="1.5"/>
        ${T(x0 + (mulai + panjang / 2) * u, y - 44, nama)}<line x1="${x0 + mulai * u}" y1="${y - 12}" x2="${x0 + mulai * u}" y2="${y}" stroke="#333" stroke-dasharray="3 3"/>
        <line x1="${x0 + (mulai + panjang) * u}" y1="${y - 12}" x2="${x0 + (mulai + panjang) * u}" y2="${y}" stroke="#333" stroke-dasharray="3 3"/>`, ket);
    },
    segitiga(alas, tinggi, ket) {
      const A = [30, 180], B = [270, 180], C = [190, 30];
      return svg(300, 215, `<polygon points="${P([A, B, C])}" ${F}/>
        <line x1="190" y1="30" x2="190" y2="180" ${H}/>${siku(190, 180, -12, -12)}
        ${T(150, 205, alas)}${T(198, 125, tinggi, "start")}`, ket);
    },
    persegiPanjang(p, l, ket) {
      return svg(300, 200, `<rect x="60" y="25" width="210" height="130" ${F}/>
        ${siku(60, 155, 12, -12)}${T(165, 182, p)}${T(52, 95, l, "end")}`, ket);
    },
    lingkaran(label, mode = "r", ket) {
      const garis = mode === "d"
        ? `<line x1="60" y1="110" x2="240" y2="110" ${S}/>${T(150, 100, label)}`
        : `<line x1="150" y1="110" x2="240" y2="110" ${S}/>${T(195, 100, label)}`;
      return svg(300, 220, `<circle cx="150" cy="110" r="90" ${F}/><circle cx="150" cy="110" r="3.5" fill="#333"/>${garis}`, ket);
    },
    balok(w, h, d, lp, ll, lt, ket) {
      const k = Math.min(200 / (w + 0.5 * d), 140 / (h + 0.5 * d)), W = w * k, Ht = h * k, o = d * k * 0.5;
      const x = 60, y = 15 + o;
      const A = [x, y + Ht], B = [x + W, y + Ht], C = [x + W, y], D = [x, y];
      const sh = ([a, b]) => [a + o, b - o];
      return svg(320, y + Ht + 40, `
        <polygon points="${P([D, C, sh(C), sh(D)])}" ${F}/>
        <polygon points="${P([B, C, sh(C), sh(B)])}" ${F} fill-opacity=".6"/>
        <rect x="${x}" y="${y}" width="${W}" height="${Ht}" ${F}/>
        <polyline points="${P([A, sh(A), sh(B)])}" ${H}/><line x1="${sh(A)[0]}" y1="${sh(A)[1]}" x2="${sh(D)[0]}" y2="${sh(D)[1]}" ${H}/>
        ${T(x + W / 2, y + Ht + 24, lp)}${T(x - 8, y + Ht / 2 + 5, lt, "end")}${T(x + W + o / 2 + 10, y + Ht - o / 2 + 14, ll, "start")}`, ket);
    },
    kubus(label, ket) { return GB.balok(1, 1, 1, label, label, label, ket); },
    prismaSegitiga(ket) {
      const A = [40, 190], B = [190, 190], C = [115, 80], o = [80, -55];
      const sh = ([a, b]) => [a + o[0], b + o[1]];
      return svg(320, 215, `
        <polygon points="${P([C, B, sh(B), sh(C)])}" ${F} fill-opacity=".6"/>
        <polygon points="${P([A, B, C])}" ${F}/>
        <polyline points="${P([A, sh(A), sh(B)])}" ${H}/><line x1="${sh(A)[0]}" y1="${sh(A)[1]}" x2="${sh(C)[0]}" y2="${sh(C)[1]}" ${H}/>`, ket);
    },
    belahKetupat(ket) {
      const A = [150, 20], B = [265, 110], C = [150, 200], D = [35, 110];
      return svg(300, 220, `<polygon points="${P([A, B, C, D])}" ${F}/>
        <line x1="150" y1="20" x2="150" y2="200" ${H}/><line x1="35" y1="110" x2="265" y2="110" ${H}/>${siku(150, 110, 10, -10)}`, ket);
    },
    rumah(p, l, tSeg, ket) {
      return svg(300, 250, `<polygon points="60,90 270,90 165,20" ${F}/>
        <line x1="165" y1="20" x2="165" y2="90" ${H}/>
        <rect x="60" y="90" width="210" height="120" ${F}/>
        ${T(165, 234, p)}${T(52, 155, l, "end")}${T(173, 66, tSeg, "start")}`, ket);
    },
    segitigaSudut(a, b, ket) {
      return svg(300, 210, `<polygon points="30,180 270,180 120,30" ${F}/>
        ${T(62, 172, a)}${T(232, 172, b)}${T(122, 64, "?")}`, ket);
    },
    /* dadu dengan sisi atas, depan, dan kanan terlihat */
    dadu(atas, depan, kanan, ket) {
      const x = 70, y = 70, s = 120, o = 55;
      const depanM = [s / 100, 0, 0, s / 100, x, y];
      const atasM = [s / 100, 0, -o / 100, o / 100, x + o, y - o];
      const kananM = [o / 100, -o / 100, 0, s / 100, x + s, y];
      return svg(300, 210, `
        <polygon points="${P([[x, y], [x + s, y], [x + s + o, y - o], [x + o, y - o]])}" ${F}/>
        <polygon points="${P([[x + s, y], [x + s, y + s], [x + s + o, y + s - o], [x + s + o, y - o]])}" ${F} fill-opacity=".55"/>
        <rect x="${x}" y="${y}" width="${s}" height="${s}" rx="4" fill="#fff" stroke="#333" stroke-width="2"/>
        ${titik(atas, atasM)}${titik(depan, depanM)}${titik(kanan, kananM)}`, ket);
    },
    /* jaring-jaring kubus berbentuk salib: isi = [kiri1, kiri2, kanan1, kanan2, atas, bawah]
       atas & bawah menempel pada kotak kedua (kiri2) */
    jaringKubus(isi, ket) {
      const s = 56, x = 20, y = 70;
      const kotak = (cx, cy, t) => `<rect x="${cx}" y="${cy}" width="${s}" height="${s}" ${F}/>${T(cx + s / 2, cy + s / 2 + 8, `<tspan font-size="24" font-weight="600">${t}</tspan>`)}`;
      return svg(270, 200, [0, 1, 2, 3].map((i) => kotak(x + i * s, y, isi[i])).join("") +
        kotak(x + s, y - s, isi[4]) + kotak(x + s, y + s, isi[5]), ket);
    },
    persegi(label, ket) {
      return svg(300, 230, `<rect x="75" y="15" width="170" height="170" ${F}/>${siku(75, 185, 12, -12)}
        ${T(160, 210, label)}${T(67, 105, label, "end")}`, ket);
    },
    trapesium(atas, bawah, tinggi, ket) {
      return svg(300, 215, `<polygon points="90,30 210,30 270,180 30,180" ${F}/>
        <line x1="90" y1="30" x2="90" y2="180" ${H}/>${siku(90, 180, 12, -12)}
        ${T(150, 22, atas)}${T(150, 204, bawah)}${T(98, 118, tinggi, "start")}`, ket);
    },
    jajargenjang(alas, tinggi, ket) {
      return svg(300, 215, `<polygon points="90,30 280,30 210,180 20,180" ${F}/>
        <line x1="90" y1="30" x2="90" y2="180" ${H}/>${siku(90, 180, 12, -12)}
        ${T(115, 204, alas)}${T(98, 118, tinggi, "start")}`, ket);
    },
    layangLayang(d1, d2, ket) {
      return svg(300, 230, `<polygon points="150,15 240,85 150,215 60,85" ${F}/>
        <line x1="150" y1="15" x2="150" y2="215" ${H}/><line x1="60" y1="85" x2="240" y2="85" ${H}/>${siku(150, 85, 10, 10)}
        ${T(158, 165, d1, "start")}${T(200, 76, d2)}`, ket);
    },
    setengahLingkaran(diameter, ket) {
      return svg(300, 200, `<path d="M40,160 A110,110 0 0 1 260,160 Z" ${F}/><circle cx="150" cy="160" r="3.5" fill="#333"/>
        ${T(150, 186, diameter)}`, ket);
    },
    tabung(r, t, ket) {
      return svg(300, 220, `<path d="M70,40 L70,180 A80,20 0 0 0 230,180 L230,40 Z" ${F}/>
        <path d="M70,180 A80,20 0 0 1 230,180" ${H}/>
        <ellipse cx="150" cy="40" rx="80" ry="20" ${F}/>
        <line x1="150" y1="40" x2="230" y2="40" ${S}/><circle cx="150" cy="40" r="3" fill="#333"/>
        ${T(190, 34, r)}${T(240, 115, t, "start")}`, ket);
    },
    limasSegiempat(ket) {
      const A = [50, 190], B = [200, 190], C = [250, 150], D = [100, 150], E = [150, 35];
      return svg(300, 210, `<polygon points="${P([E, B, C])}" ${F} fill-opacity=".6"/><polygon points="${P([E, A, B])}" ${F}/>
        <polyline points="${P([A, D, C])}" ${H}/><line x1="${E[0]}" y1="${E[1]}" x2="${D[0]}" y2="${D[1]}" ${H}/>`, ket);
    },
    /* persegi panjang dengan setengah lingkaran di atasnya */
    pintu(lebar, tinggi, ket) {
      return svg(300, 255, `<path d="M80,110 A70,70 0 0 1 220,110 Z" ${F}/><rect x="80" y="110" width="140" height="110" ${F}/>
        <line x1="80" y1="110" x2="220" y2="110" ${H}/>${T(150, 244, lebar)}${T(72, 170, tinggi, "end")}`, ket);
    }
  };
})();
