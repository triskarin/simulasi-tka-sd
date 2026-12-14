/* Simulasi TKA SD — logika tampilan (tanpa server, data disimpan di browser) */
{
const KEY = "simulasi-tka-sd-v1";
const app = document.getElementById("app");
const modal = document.getElementById("modal");

const LOGO = `<svg class="logo" viewBox="0 0 64 64" aria-hidden="true">
<circle cx="32" cy="32" r="30" fill="#fff"/><circle cx="32" cy="32" r="26" fill="#c62828"/>
<path d="M14 24c6-2 12-1 17 3v20c-5-4-11-5-17-3z" fill="#fff"/>
<path d="M50 24c-6-2-12-1-17 3v20c5-4 11-5 17-3z" fill="#fdeaea"/>
<path d="M32 9l2.6 5.3 5.8.8-4.2 4.1 1 5.8L32 22.3 26.8 25l1-5.8-4.2-4.1 5.8-.8z" fill="#ffc83d"/>
</svg>`;
const BRAND = (sub) => `<div class="brand">${LOGO}<div><b>SIMULASI TKA SD</b><span>${sub}</span></div></div>`;
const NOTE = `<div class="disclaimer">Situs latihan tidak resmi untuk belajar mandiri. Tidak berafiliasi dengan lembaga pemerintah mana pun.</div>`;

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const namaPaket = (p) => `${p.mapel} - ${p.jenjang} (Paket ${p.paket})`;
const getPaket = (id) => BANK_SOAL.find((p) => p.id === id);
const pad = (n) => String(n).padStart(2, "0");
const acak = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const jam = (ms) => { const d = new Date(ms); return `${pad(d.getHours())}.${pad(d.getMinutes())}`; };
const tgl = (ms) => { const d = new Date(ms); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${jam(ms)}`; };
const pesanKunci = (buka) => `Kamu sudah mengerjakan paket ini. Paket yang sama bisa dikerjakan lagi pukul ${jam(buka)} (${Math.max(1, Math.ceil((buka - Date.now()) / 60000))} menit lagi). Sambil menunggu, coba paket lain atau belajar materinya dulu ya!`;
const newToken = () => Array.from({ length: 6 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");

let S = { view: "home", fs: 1 };
let KUNJ = null; // jumlah kunjungan, diisi setelah Google Sheets menjawab
let timer = null;
let dsOpen = false;

function load() { try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && v.view) S = v; } catch (e) {} }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function go(view) { S.view = view; save(); render(); window.scrollTo(0, 0); }

function math(el) {
  if (window.renderMathInElement) {
    renderMathInElement(el, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false });
  }
}

function header() {
  const u = S.user || {};
  const nama = u.nama ? u.nama : "PESERTA TKA";
  return `<header class="top"><div class="top-in">${BRAND("Latihan Tes Kemampuan Akademik")}
  ${u.nama ? `<div class="who"><span>${esc(nama)} - ${esc(u.sekolah || "")}</span><span class="ic"><i class="fa-solid fa-graduation-cap"></i></span></div>` : ""}
  </div></header>`;
}
const examShell = (inner) => `<div class="exam">${header()}<main class="exam-main">${inner}</main>${NOTE}</div>`;

/* ---------- 1. Pilih paket ---------- */
function vHome() {
  const p = S.paketId && getPaket(S.paketId);
  app.innerHTML = `<div class="home">
  <header class="home-head">${BRAND("Latihan Tes Kemampuan Akademik")}</header>
  <main>
    <form class="card-home" id="f-home" novalidate>
      <div class="cap"><i class="fa-solid fa-graduation-cap"></i></div>
      <h1>Simulasi TKA</h1>
      <p class="sub">Pilih jenjang dan mata pelajaran untuk memulai simulasi</p>
      <div class="field"><label><i class="fa-solid fa-layer-group"></i>Jenjang Pendidikan:</label><div class="fake-input">SD/MI/Sederajat</div></div>
      <div class="field"><label><i class="fa-solid fa-book"></i>Jenis Mata Pelajaran:</label><div class="fake-input">Mata Pelajaran Wajib</div></div>
      <div class="field"><label for="dd-btn"><i class="fa-solid fa-book-open"></i>Mata Pelajaran:</label>
        <div class="dd" id="dd">
          <button type="button" class="dd-btn ${p ? "val" : ""}" id="dd-btn" aria-haspopup="listbox" aria-expanded="false">
            <span>${p ? esc(namaPaket(p)) : "Pilih mata pelajaran..."}</span><i class="fa-solid fa-chevron-down"></i></button>
          <div class="dd-menu" id="dd-menu" hidden>
            <div class="dd-search"><i class="fa-solid fa-magnifying-glass"></i><input id="dd-q" placeholder="Cari mata pelajaran..." autocomplete="off"></div>
            <ul class="dd-list" id="dd-list" role="listbox"></ul>
          </div>
        </div>
      </div>
      <p class="err" id="err" hidden>Silakan pilih mata pelajaran terlebih dahulu.</p>
      <button class="btn-start" type="submit"><i class="fa-solid fa-play"></i>Mulai Simulasi</button>
      <button class="btn-learn" type="button" id="to-belajar"><i class="fa-solid fa-book-open-reader"></i>Belajar Materi</button>
      <button class="btn-learn" type="button" id="to-riwayat"><i class="fa-solid fa-clock-rotate-left"></i>Riwayat Nilai</button>
    </form>
    <div class="foot-pill">© ${new Date().getFullYear()} Simulasi TKA SD | Triska Rindiana</div>
    <div class="visit" id="visit" ${KUNJ == null ? "hidden" : ""}><i class="fa-solid fa-eye"></i> Sudah dikunjungi <b>${(KUNJ || 0).toLocaleString("id-ID")}</b> kali</div>
  </main>${NOTE}</div>`;

  const dd = document.getElementById("dd"), btn = document.getElementById("dd-btn"), menu = document.getElementById("dd-menu");
  const q = document.getElementById("dd-q"), list = document.getElementById("dd-list");
  const fill = () => {
    const t = q.value.trim().toLowerCase();
    const items = BANK_SOAL.filter((x) => namaPaket(x).toLowerCase().includes(t));
    let last = "";
    list.innerHTML = items.length ? items.map((x) => {
      const g = x.mapel !== last ? `<li class="grp" aria-hidden="true">${esc(x.mapel)}</li>` : "";
      last = x.mapel;
      return `${g}<li role="option" tabindex="-1" data-id="${esc(x.id)}" class="${x.id === S.paketId ? "act" : ""}">${esc(namaPaket(x))}</li>`;
    }).join("") : `<li class="none">Mata pelajaran tidak ditemukan</li>`;
  };
  const open = (o) => { menu.hidden = !o; dd.classList.toggle("open", o); btn.setAttribute("aria-expanded", o); if (o) { q.value = ""; fill(); q.focus(); } };
  btn.onclick = () => open(menu.hidden);
  q.oninput = fill;
  q.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); list.querySelector("li[data-id]")?.click(); } if (e.key === "Escape") open(false); };
  list.onclick = (e) => {
    const li = e.target.closest("li[data-id]"); if (!li) return;
    S.paketId = li.dataset.id; save(); open(false);
    btn.classList.add("val"); btn.querySelector("span").textContent = namaPaket(getPaket(S.paketId));
    document.getElementById("err").hidden = true;
  };
  document.addEventListener("click", function outside(e) {
    if (!document.body.contains(dd)) return document.removeEventListener("click", outside);
    if (!dd.contains(e.target)) open(false);
  });
  document.getElementById("to-belajar").onclick = () => go("belajar");
  document.getElementById("to-riwayat").onclick = () => go("riwayat");
  document.getElementById("f-home").onsubmit = (e) => {
    e.preventDefault();
    if (!S.paketId) { document.getElementById("err").hidden = false; return; }
    S.user = null; S.answers = {}; S.ragu = {}; S.cur = 0; S.end = null; S.token = newToken();
    go("login");
  };
}

/* ---------- 2. Login: nama + asal sekolah ---------- */
function vLogin() {
  app.innerHTML = examShell(`<form class="pane" id="f-login" novalidate>
    <h3>Selamat Datang</h3>
    <p class="lead">Silakan isi nama lengkap dan asal sekolah kamu</p>
    <div class="row-ic"><i class="fa-solid fa-circle-user"></i><div class="inp-wrap"><input class="inp" id="u" placeholder="Nama lengkap" autocomplete="name" required></div></div>
    <div class="row-ic"><i class="fa-solid fa-school"></i><div class="inp-wrap"><input class="inp" id="sk" placeholder="Asal sekolah (contoh: SDN 1 Sukamaju)" autocomplete="organization" required></div></div>
    <p class="err" id="err" hidden></p>
    <button class="btn" type="submit">Masuk</button>
    <p class="hint">Tulis nama dan sekolah dengan cara yang sama setiap kali, supaya riwayat nilaimu terkumpul.</p>
    <p class="hint"><a href="#" id="back">← Ganti mata pelajaran</a></p>
  </form>`);
  document.getElementById("back").onclick = (e) => { e.preventDefault(); go("home"); };
  document.getElementById("f-login").onsubmit = async (e) => {
    e.preventDefault();
    const v = (id) => document.getElementById(id).value.trim().replace(/\s+/g, " ");
    const nama = v("u"), sekolah = v("sk"), err = document.getElementById("err"), b = e.currentTarget.querySelector("button[type=submit]");
    if (!nama || !sekolah) { err.textContent = "Nama dan asal sekolah wajib diisi."; err.hidden = false; return; }
    b.disabled = true; b.textContent = "Memeriksa...";
    const c = await REKAM.cek(nama, sekolah, S.paketId);
    b.disabled = false; b.textContent = "Masuk";
    if (!c.boleh) { err.textContent = pesanKunci(c.bukaPada); err.hidden = false; return; }
    S.user = { nama, sekolah }; go("data");
  };
  document.getElementById("u").focus();
}

/* ---------- 3. Konfirmasi data peserta ---------- */
function vData() {
  const p = getPaket(S.paketId), u = S.user;
  const opt = (n, a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i).map((v) => `<option>${v}</option>`).join("");
  const bulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const y = new Date().getFullYear();
  app.innerHTML = examShell(`<div class="two">
    <div class="token-card"><span>Token : <b id="tok">${esc(S.token)}</b></span><button class="pill" id="ref" type="button">Refresh</button>
      <span class="note">Pada ujian sungguhan token diberikan pengawas. Di simulasi ini, salin token di atas ke kolom Token.</span></div>
    <form class="data-card" id="f-data" novalidate>
      <h2>Konfirmasi data Peserta</h2>
      <div class="dl"><small>Nama Peserta</small><div class="v">${esc(u.nama)}</div></div>
      <div class="dl"><small>Asal Sekolah</small><div class="v">${esc(u.sekolah)}</div></div>
      <div class="dl"><small>Jenis Kelamin</small><select id="jk"><option value="">Pilih</option><option>Laki-laki</option><option>Perempuan</option></select></div>
      <div class="dl"><small>Mata Ujian</small><div class="v">${esc(namaPaket(p))}</div></div>
      <div class="dl"><small>Tanggal Lahir</small><div class="tgl">
        <select id="hr" aria-label="Hari"><option value="">Hari</option>${opt(0, 1, 31)}</select>
        <select id="bl" aria-label="Bulan"><option value="">Bulan</option>${bulan.map((b) => `<option>${b}</option>`).join("")}</select>
        <select id="th" aria-label="Tahun"><option value="">Tahun</option>${opt(0, y - 14, y - 5)}</select></div></div>
      <div class="dl"><small>Token</small><input class="line" id="tk" autocomplete="off" placeholder="Masukkan token"></div>
      <p class="err" id="err" hidden></p>
      <button class="btn" type="submit">Submit</button>
    </form></div>`);
  document.getElementById("ref").onclick = () => { S.token = newToken(); save(); document.getElementById("tok").textContent = S.token; };
  document.getElementById("f-data").onsubmit = (e) => {
    e.preventDefault();
    const v = (id) => document.getElementById(id).value.trim();
    const err = document.getElementById("err");
    const fail = (m) => { err.textContent = m; err.hidden = false; };
    if (v("tk").toUpperCase() !== S.token) return fail("Token tidak sesuai. Periksa kembali token di sebelah kiri.");
    S.user = { ...u, jk: v("jk"), lahir: [v("hr"), v("bl"), v("th")].filter(Boolean).join(" ") };
    go("konfirmasi");
  };
}

/* ---------- 4. Konfirmasi tes ---------- */
function vKonfirmasi() {
  const p = getPaket(S.paketId), now = new Date();
  const w = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}, ${pad(now.getHours())}.${pad(now.getMinutes())}`;
  app.innerHTML = examShell(`<div class="pane">
    <h2>Konfirmasi Tes</h2>
    <div class="kv"><small>Nama Tes</small><div>${esc(namaPaket(p))}</div></div>
    <div class="kv"><small>Status Tes</small><div>${S.end ? "Sedang Dikerjakan" : "Tes Baru"}</div></div>
    <div class="kv"><small>Waktu Tes</small><div>${w}</div></div>
    <div class="kv"><small>Alokasi Waktu Tes</small><div>${p.durasi} Menit</div></div>
    <div class="kv"><small>Jumlah Soal</small><div>${p.soal.length} Soal</div></div>
    <button class="btn" id="mulai">Mulai</button>
  </div>`);
  document.getElementById("mulai").onclick = () => {
    if (!S.end) {
      S.end = Date.now() + p.durasi * 60000; S.start = Date.now(); S.answers = {}; S.ragu = {}; S.cur = 0;
      S.urut = p.soal.map((q) => (q.opsi ? acak(q.opsi.map((_, k) => k)) : null));
    }
    go("soal");
  };
}

/* ---------- 5. Halaman soal ---------- */
const answered = (q, a) => {
  if (a == null) return false;
  if (q.tipe === "pgk") return a.length > 0;
  if (q.tipe === "bs") return a.some((x) => x != null);
  return true;
};

function sisaText() {
  const ms = Math.max(0, S.end - Date.now()), t = Math.floor(ms / 1000);
  return `${pad(Math.floor(t / 3600))}:${pad(Math.floor((t % 3600) / 60))}:${pad(t % 60)}`;
}

function vSoal() {
  const p = getPaket(S.paketId), n = p.soal.length, i = S.cur, q = p.soal[i], a = S.answers[i];
  const last = i === n - 1, rg = !!S.ragu[i];
  const tagTxt = { pg: "Pilihan ganda · pilih satu jawaban", pgk: "Pilihan ganda kompleks · pilih lebih dari satu jawaban", bs: "Benar/Salah · tentukan setiap pernyataan" }[q.tipe];
  let opts = "";
  if (q.tipe === "bs") {
    opts = `<table class="bs"><thead><tr><th>Pernyataan</th><th class="c">Benar</th><th class="c">Salah</th></tr></thead><tbody>${q.pernyataan.map((s, k) => {
      const v = a ? a[k] : null;
      return `<tr><td>${s.teks}</td><td class="c"><input type="radio" name="bs${k}" data-k="${k}" value="1" ${v === true ? "checked" : ""} aria-label="Benar"></td>
      <td class="c"><input type="radio" name="bs${k}" data-k="${k}" value="0" ${v === false ? "checked" : ""} aria-label="Salah"></td></tr>`;
    }).join("")}</tbody></table>`;
  } else {
    const multi = q.tipe === "pgk";
    const urut = (S.urut && S.urut[i] && S.urut[i].length === q.opsi.length) ? S.urut[i] : q.opsi.map((_, k) => k);
    opts = `<ul class="opts">${urut.map((k) => {
      const o = q.opsi[k];
      const on = multi ? (a || []).includes(k) : a === k;
      return `<li><label><input type="${multi ? "checkbox" : "radio"}" name="op" value="${k}" ${on ? "checked" : ""}><span>${o}</span></label></li>`;
    }).join("")}</ul>`;
  }
  const lowTime = S.end - Date.now() < 5 * 60000;
  app.innerHTML = examShell(`<section class="q-card">
    <div class="q-head">
      <div><h2>Soal nomor ${i + 1}</h2>
        <div class="fs">Ukuran font soal:
          ${[1, 1.2, 1.4].map((s, k) => `<button type="button" data-fs="${s}" class="${S.fs === s ? "on" : ""}" style="font-size:${12 + k * 5}px" aria-label="Ukuran font ${k + 1}">A</button>`).join("")}
        </div></div>
      <div class="q-tools">
        <div class="btns">
          <button class="chip" id="info" type="button">INFORMASI SOAL</button>
          <span class="chip ghost ${lowTime ? "low" : ""}" id="sisa-wrap">Sisa Waktu : <b id="sisa">${sisaText()}</b></span>
          <button class="chip" id="ds-btn" type="button" aria-expanded="${dsOpen}">Daftar Soal <i class="fa-solid fa-table-cells-large"></i></button>
          <div class="ds" id="ds" ${dsOpen ? "" : "hidden"}>
            <h4>Daftar Soal</h4>
            <div class="grid">${p.soal.map((qq, k) => `<button type="button" data-go="${k}" class="${answered(qq, S.answers[k]) ? "ans" : ""} ${S.ragu[k] ? "rg" : ""} ${k === i ? "cur" : ""}">${k + 1}</button>`).join("")}</div>
            <div class="legend"><span class="l-ans">Sudah dijawab</span><span class="l-rg">Ragu-ragu</span><span>Belum dijawab</span></div>
          </div>
        </div>
        <div class="mapel">${esc(namaPaket(p))}</div>
      </div>
    </div>
    <div class="q-body" style="font-size:${S.fs}em">
      <div class="stim ${q.stimulus ? "" : "empty"}">${q.stimulus || ""}</div>
      <div class="qside">
        <div class="qtext"><span class="tag">${tagTxt}</span><div>${q.teks}</div></div>
        <form id="f-ans">${opts}</form>
      </div>
    </div>
    <nav class="q-nav">
      <button class="nb prev" id="prev" type="button" ${i === 0 ? "disabled" : ""}><i class="fa-solid fa-circle-chevron-left"></i>Soal sebelumnya</button>
      <button class="nb ragu" id="ragu" type="button" aria-pressed="${rg}"><input type="checkbox" tabindex="-1" ${rg ? "checked" : ""}>Ragu-ragu</button>
      ${last
        ? `<button class="nb finish" id="next" type="button">Selesai <i class="fa-solid fa-circle-check"></i></button>`
        : `<button class="nb next" id="next" type="button">Soal berikutnya <i class="fa-solid fa-circle-chevron-right"></i></button>`}
    </nav>
  </section>`);
  math(app);

  const move = (k) => { S.cur = k; save(); render(); };
  app.querySelectorAll("[data-fs]").forEach((b) => (b.onclick = () => { S.fs = +b.dataset.fs; save(); render(); }));
  document.getElementById("prev").onclick = () => i > 0 && move(i - 1);
  document.getElementById("next").onclick = () => (last ? confirmFinish() : move(i + 1));
  document.getElementById("ragu").onclick = () => { S.ragu[i] = !S.ragu[i]; save(); render(); };
  document.getElementById("info").onclick = infoSoal;
  document.getElementById("ds-btn").onclick = (e) => { e.stopPropagation(); dsOpen = !dsOpen; document.getElementById("ds").hidden = !dsOpen; };
  document.getElementById("ds").onclick = (e) => { e.stopPropagation(); const b = e.target.closest("[data-go]"); if (b) { dsOpen = false; move(+b.dataset.go); } };
  document.getElementById("f-ans").onchange = (e) => {
    const t = e.target;
    if (q.tipe === "pg") S.answers[i] = +t.value;
    else if (q.tipe === "pgk") S.answers[i] = [...app.querySelectorAll("input[name=op]:checked")].map((x) => +x.value);
    else { const arr = S.answers[i] || q.pernyataan.map(() => null); arr[+t.dataset.k] = t.value === "1"; S.answers[i] = arr; }
    save();
    const g = app.querySelector(`[data-go="${i}"]`); if (g) g.classList.toggle("ans", answered(q, S.answers[i]));
  };
  startTimer();
}

document.addEventListener("click", () => { const d = document.getElementById("ds"); if (d && dsOpen) { dsOpen = false; d.hidden = true; } });

function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => {
    if (S.view !== "soal") return clearInterval(timer);
    const el = document.getElementById("sisa");
    if (el) el.textContent = sisaText();
    if (S.end - Date.now() < 5 * 60000) document.getElementById("sisa-wrap")?.classList.add("low");
    if (Date.now() >= S.end) { clearInterval(timer); finish(true); }
  }, 1000);
}

function showModal(html) { modal.innerHTML = `<div class="mbox" role="dialog" aria-modal="true">${html}</div>`; modal.hidden = false; math(modal); }
function closeModal() { modal.hidden = true; modal.innerHTML = ""; }
modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest("[data-close]")) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

function counts() {
  const p = getPaket(S.paketId);
  const sudah = p.soal.filter((q, k) => answered(q, S.answers[k])).length;
  const ragu = p.soal.filter((q, k) => S.ragu[k]).length;
  return { n: p.soal.length, sudah, ragu, belum: p.soal.length - sudah };
}

function infoSoal() {
  const p = getPaket(S.paketId), c = counts();
  showModal(`<h3>Informasi Soal</h3>
    <div><b>${esc(namaPaket(p))}</b><br>Jumlah soal: ${c.n} · Alokasi waktu: ${p.durasi} menit</div>
    <div class="stats"><div><b>${c.sudah}</b>Sudah dijawab</div><div><b>${c.ragu}</b>Ragu-ragu</div><div><b>${c.belum}</b>Belum dijawab</div></div>
    <b>Petunjuk pengerjaan</b>
    <ul>
      <li><b>Pilihan ganda:</b> pilih satu jawaban yang paling tepat.</li>
      <li><b>Pilihan ganda kompleks:</b> pilih lebih dari satu jawaban yang benar.</li>
      <li><b>Benar/Salah:</b> tentukan benar atau salah untuk setiap pernyataan.</li>
      <li>Tandai <b>Ragu-ragu</b> jika ingin memeriksa soal itu lagi. Gunakan <b>Daftar Soal</b> untuk berpindah nomor.</li>
    </ul>
    <div class="acts"><button class="btn" data-close>Tutup</button></div>`);
}

function confirmFinish() {
  const c = counts();
  showModal(`<h3>Selesaikan tes?</h3>
    <div class="stats"><div><b>${c.sudah}</b>Sudah dijawab</div><div><b>${c.ragu}</b>Ragu-ragu</div><div><b>${c.belum}</b>Belum dijawab</div></div>
    ${c.belum || c.ragu ? `<p>Masih ada soal yang belum dijawab atau ditandai ragu-ragu. Periksa kembali sebelum mengakhiri tes.</p>` : `<p>Semua soal sudah dijawab.</p>`}
    <label class="chk"><input type="checkbox" id="yakin"> Saya yakin ingin mengakhiri tes. Jawaban tidak dapat diubah lagi.</label>
    <div class="acts"><button class="btn sec" data-close>Kembali</button><button class="btn" id="end" disabled>Selesai</button></div>`);
  const y = document.getElementById("yakin"), b = document.getElementById("end");
  y.onchange = () => (b.disabled = !y.checked);
  b.onclick = () => { closeModal(); finish(false); };
}

/* ---------- 6. Hasil ---------- */
function benar(q, a) {
  if (!answered(q, a)) return null;
  if (q.tipe === "pg") return a === q.kunci;
  if (q.tipe === "pgk") return a.length === q.kunci.length && q.kunci.every((k) => a.includes(k));
  return q.pernyataan.every((s, k) => a[k] === s.kunci);
}

function finish(habis) {
  clearInterval(timer);
  S.selesai = Date.now(); S.habis = habis;
  const p = getPaket(S.paketId);
  const res = p.soal.map((q, k) => benar(q, S.answers[k]));
  const ok = res.filter((r) => r === true).length, bad = res.filter((r) => r === false).length;
  const rec = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    nama: S.user?.nama || "", sekolah: S.user?.sekolah || "", jk: S.user?.jk || "",
    paketId: p.id, mapel: p.mapel, paket: p.paket, nilai: Math.round((ok / p.soal.length) * 100),
    benar: ok, salah: bad, kosong: p.soal.length - ok - bad,
    durasi: Math.max(0, Math.round((S.selesai - (S.start || S.selesai)) / 60000)), habis: !!habis,
    mulai: S.start || S.selesai, selesai: S.selesai,
  };
  S.kirim = "proses"; go("hasil");
  REKAM.simpan(rec).then((st) => {
    S.kirim = st; save();
    const el = document.getElementById("kirim"); if (el && S.view === "hasil") el.outerHTML = statusKirim();
  });
}

const statusKirim = () => `<p class="kirim" id="kirim">${S.kirim === "proses" ? '<i class="fa-solid fa-spinner fa-spin"></i> Menyimpan nilai...'
  : S.kirim === "server" ? '<i class="fa-solid fa-circle-check"></i> Nilai sudah tercatat di riwayat dan terkirim ke guru.'
  : '<i class="fa-solid fa-circle-check"></i> Nilai sudah tercatat di riwayat perangkat ini.'}</p>`;

function vHasil() {
  const p = getPaket(S.paketId);
  const res = p.soal.map((q, k) => benar(q, S.answers[k]));
  const ok = res.filter((r) => r === true).length, bad = res.filter((r) => r === false).length, kos = res.filter((r) => r === null).length;
  const nilai = Math.round((ok / p.soal.length) * 100);
  const dur = Math.max(0, Math.round(((S.selesai || Date.now()) - (S.start || Date.now())) / 60000));
  const bar = (l, v, c) => `<div class="bar"><span>${l}</span><span class="t"><i style="width:${(v / p.soal.length) * 100}%;background:${c}"></i></span><b>${v}</b></div>`;
  const jawab = (q, a) => {
    if (q.tipe === "pg") return { kamu: answered(q, a) ? q.opsi[a] : "-", kunci: q.opsi[q.kunci] };
    if (q.tipe === "pgk") return { kamu: answered(q, a) ? a.slice().sort().map((k) => q.opsi[k]).join("; ") : "-", kunci: q.kunci.map((k) => q.opsi[k]).join("; ") };
    const bs = (v) => (v === true ? "B" : v === false ? "S" : "-");
    return { kamu: answered(q, a) ? a.map(bs).join(", ") : "-", kunci: q.pernyataan.map((s) => bs(s.kunci)).join(", ") };
  };
  app.innerHTML = examShell(`<div class="res">
    <div class="res-top">
      <div class="score" style="--p:${nilai}"><div><b>${nilai}</b><small>Nilai</small></div></div>
      <div>
        <h2>${S.habis ? "Waktu habis! " : ""}Tes selesai, ${esc(S.user?.nama || "Peserta")}</h2>
        <p class="meta">${esc(namaPaket(p))} · ${p.soal.length} soal · dikerjakan ${dur} menit</p>
        <div class="bars">${bar("Benar", ok, "var(--ok)")}${bar("Salah", bad, "var(--bad)")}${bar("Tidak dijawab", kos, "#8a94a1")}</div>
        ${S.kirim ? statusKirim() : ""}
        <p class="err" id="err-ulang" hidden></p>
        <div class="res-acts"><button class="btn" id="ulang">Ulangi paket ini</button><button class="btn sec" id="ke-riwayat"><i class="fa-solid fa-clock-rotate-left"></i> Riwayat nilai</button><button class="btn sec" id="lain">Pilih paket lain</button><button class="btn sec" id="ke-belajar"><i class="fa-solid fa-book-open-reader"></i> Belajar materi</button></div>
      </div>
    </div>
    ${p.soal.map((q, k) => {
      const r = res[k], j = jawab(q, S.answers[k]);
      const bsList = q.tipe === "bs" ? `<ol>${q.pernyataan.map((s) => `<li>${s.teks}</li>`).join("")}</ol>` : "";
      return `<article class="rev"><div class="h"><b>Soal ${k + 1}</b>
        <span class="badge ${r === true ? "ok" : r === false ? "bad" : "no"}">${r === true ? "Benar" : r === false ? "Salah" : "Tidak dijawab"}</span></div>
        <div>${q.teks}</div>${bsList}
        <div class="ans"><p>Jawaban kamu: ${j.kamu}</p><p><b>Kunci: ${j.kunci}</b></p></div>
        ${q.bahas ? `<div class="bh"><b>Pembahasan:</b> ${q.bahas}</div>` : ""}</article>`;
    }).join("")}
  </div>`);
  math(app);
  document.getElementById("ulang").onclick = async (e) => {
    const b = e.currentTarget; b.disabled = true;
    const c = await REKAM.cek(S.user?.nama, S.user?.sekolah, S.paketId); b.disabled = false;
    if (!c.boleh) { const er = document.getElementById("err-ulang"); er.textContent = pesanKunci(c.bukaPada); er.hidden = false; return; }
    S.answers = {}; S.ragu = {}; S.cur = 0; S.end = null; S.token = newToken(); go("konfirmasi");
  };
  document.getElementById("ke-riwayat").onclick = () => { S.end = null; S.riwayatUser = { nama: S.user?.nama || "", sekolah: S.user?.sekolah || "" }; go("riwayat"); };
  document.getElementById("lain").onclick = () => { S.end = null; go("home"); };
  document.getElementById("ke-belajar").onclick = () => { S.end = null; go("belajar"); };
}

/* ---------- 7. Belajar materi ---------- */
const getMateri = (id) => (typeof MATERI !== "undefined" ? MATERI : []).find((m) => m.id === id);

function vBelajar() {
  const list = typeof MATERI !== "undefined" ? MATERI : [];
  const mapel = [...new Set(list.map((m) => m.mapel))];
  app.innerHTML = examShell(`<section class="learn">
    <div class="learn-head"><div><h2>Belajar Materi</h2><p>Pelajari ringkasan materi, contoh soal, dan latihan cepat sebelum mengerjakan simulasi.</p></div>
      <button class="btn sec" id="ke-home"><i class="fa-solid fa-arrow-left"></i> Kembali ke simulasi</button></div>
    ${mapel.map((mp) => `<h3 class="learn-mapel">${esc(mp)}</h3><div class="bab-grid">${list.filter((m) => m.mapel === mp).map((m, k) => `
      <button class="bab" data-id="${esc(m.id)}"><span class="bab-no">${k + 1}</span><span><b>${esc(m.judul)}</b><small>${esc(m.ringkas)}</small></span></button>`).join("")}</div>`).join("")}
  </section>`);
  document.getElementById("ke-home").onclick = () => go("home");
  app.querySelectorAll(".bab").forEach((b) => (b.onclick = () => { S.materiId = b.dataset.id; go("materi"); }));
}

function vMateri() {
  const m = getMateri(S.materiId);
  const sama = MATERI.filter((x) => x.mapel === m.mapel), idx = sama.indexOf(m);
  const prev = sama[idx - 1], next = sama[idx + 1];
  app.innerHTML = examShell(`<article class="learn materi">
    <nav class="crumb"><a href="#" id="ke-daftar"><i class="fa-solid fa-arrow-left"></i> Daftar materi</a><span>${esc(m.mapel)} · Bab ${idx + 1}</span></nav>
    <h2>${esc(m.judul)}</h2>
    <p class="lead2">${m.ringkas}</p>
    <div class="isi">${m.isi}</div>
    ${m.contoh && m.contoh.length ? `<h3>Contoh soal dan pembahasan</h3>${m.contoh.map((c, k) => `
      <div class="contoh"><b>Contoh ${k + 1}</b><div>${c.soal}</div>
      <details><summary>Lihat pembahasan</summary><div class="langkah">${c.bahas}</div></details></div>`).join("")}` : ""}
    ${m.latihan && m.latihan.length ? `<h3>Latihan cepat</h3><p class="muted">Pilih jawaban, lalu tekan <b>Cek</b>.</p>${m.latihan.map((q, k) => `
      <div class="lat" data-k="${k}"><div class="lat-q"><b>${k + 1}.</b> ${q.teks}</div>
        <ul class="opts">${q.opsi.map((o, j) => `<li><label><input type="radio" name="lat${k}" value="${j}"><span>${o}</span></label></li>`).join("")}</ul>
        <button class="pill cek" type="button">Cek</button><div class="umpan" hidden></div></div>`).join("")}
      <p class="skor" id="skor"></p>` : ""}
    <div class="bab-nav">${prev ? `<button class="btn sec" data-go="${esc(prev.id)}"><i class="fa-solid fa-arrow-left"></i> ${esc(prev.judul)}</button>` : "<span></span>"}
      ${next ? `<button class="btn" data-go="${esc(next.id)}">${esc(next.judul)} <i class="fa-solid fa-arrow-right"></i></button>` : `<button class="btn" id="ke-sim">Coba simulasi <i class="fa-solid fa-play"></i></button>`}</div>
  </article>`);
  math(app);
  document.getElementById("ke-daftar").onclick = (e) => { e.preventDefault(); go("belajar"); };
  app.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => { S.materiId = b.dataset.go; go("materi"); }));
  const sim = document.getElementById("ke-sim"); if (sim) sim.onclick = () => go("home");
  const benarSet = new Set();
  app.querySelectorAll(".lat").forEach((box) => {
    const q = m.latihan[+box.dataset.k], out = box.querySelector(".umpan");
    box.querySelector(".cek").onclick = () => {
      const pil = box.querySelector("input:checked");
      out.hidden = false;
      if (!pil) { out.className = "umpan"; out.textContent = "Pilih salah satu jawaban dulu, ya."; return; }
      const ok = +pil.value === q.kunci;
      if (ok) benarSet.add(box.dataset.k); else benarSet.delete(box.dataset.k);
      out.className = "umpan " + (ok ? "ok" : "bad");
      out.innerHTML = `<b>${ok ? "Benar! 🎉" : "Belum tepat."}</b> ${ok ? "" : "Jawaban yang benar: " + q.opsi[q.kunci] + "."} ${q.bahas || ""}`;
      math(out);
      const sk = document.getElementById("skor");
      if (sk) sk.textContent = `Benar ${benarSet.size} dari ${m.latihan.length} soal latihan.`;
    };
  });
}

/* ---------- 8. Riwayat nilai ---------- */
function vRiwayat() {
  const rw = S.riwayatUser && typeof S.riwayatUser === "object" ? S.riwayatUser : {};
  app.innerHTML = `<div class="home"><header class="home-head">${BRAND("Latihan Tes Kemampuan Akademik")}</header>
  <main><section class="learn">
    <div class="learn-head rw-head"><h1><i class="fa-solid fa-clock-rotate-left"></i> Riwayat Nilai</h1>
      <p class="lead2">Ketik nama dan asal sekolah yang kamu pakai saat masuk tes untuk melihat nilai-nilai sebelumnya.</p></div>
    <form class="cari-riwayat" id="f-rw" novalidate>
      <input class="inp" id="rw-u" placeholder="Nama lengkap" autocomplete="name" value="${esc(rw.nama || "")}">
      <input class="inp" id="rw-s" placeholder="Asal sekolah" autocomplete="organization" value="${esc(rw.sekolah || "")}">
      <button class="btn" type="submit">Lihat</button>
    </form>
    <div id="rw-isi"></div>
    <div class="bab-nav"><button class="btn sec" id="ke-home" type="button"><i class="fa-solid fa-house"></i> Kembali ke beranda</button></div>
  </section>
  <div class="foot-pill">© ${new Date().getFullYear()} Simulasi TKA SD | Triska Rindiana</div></main>${NOTE}</div>`;
  const isi = document.getElementById("rw-isi");
  const tampil = async (u) => {
    if (!u.nama || !u.sekolah) { isi.innerHTML = ""; return; }
    isi.innerHTML = `<p class="muted"><i class="fa-solid fa-spinner fa-spin"></i> Memuat riwayat...</p>`;
    const { data, sumber } = await REKAM.riwayat(u.nama, u.sekolah);
    if (!data.length) { isi.innerHTML = `<p class="muted">Belum ada riwayat untuk ${esc(u.nama)} dari ${esc(u.sekolah)}.</p>`; return; }
    const rata = Math.round(data.reduce((t, r) => t + Number(r.nilai || 0), 0) / data.length);
    isi.innerHTML = `<p class="muted">${data.length} kali tes · rata-rata nilai <b>${rata}</b>${sumber === "lokal" ? " · data dari perangkat ini" : ""}</p>
    <div class="tbl-wrap"><table class="tbl-rw"><thead><tr><th>Waktu</th><th>Paket</th><th>Nama</th><th>Nilai</th><th>B/S/K</th><th>Durasi</th></tr></thead><tbody>
    ${data.map((r) => `<tr><td>${tgl(r.selesai)}</td><td>${esc(r.mapel)} ${esc(r.paket)}</td><td>${esc(r.nama)}</td><td><b>${esc(r.nilai)}</b></td>
      <td>${esc(r.benar)}/${esc(r.salah)}/${esc(r.kosong)}</td><td>${esc(r.durasi)} mnt</td></tr>`).join("")}
    </tbody></table></div><p class="muted">B/S/K = benar / salah / kosong.</p>`;
  };
  document.getElementById("f-rw").onsubmit = (e) => { e.preventDefault(); 
    const v = (id) => document.getElementById(id).value.trim().replace(/\s+/g, " ");
    S.riwayatUser = { nama: v("rw-u"), sekolah: v("rw-s") }; save();
    if (!S.riwayatUser.nama || !S.riwayatUser.sekolah) { isi.innerHTML = `<p class="muted">Isi nama dan asal sekolah dulu ya.</p>`; return; }
    tampil(S.riwayatUser); };
  document.getElementById("ke-home").onclick = () => go("home");
  tampil(rw);
}

function render() {
  if (S.view === "materi" && !getMateri(S.materiId)) S.view = "belajar";
  if (!["home", "belajar", "materi", "riwayat"].includes(S.view) && !getPaket(S.paketId)) S.view = "home";
  if (S.view === "soal" && (!S.end || Date.now() >= S.end)) { if (S.end) { finish(true); return; } S.view = "konfirmasi"; }
  ({ home: vHome, login: vLogin, data: vData, konfirmasi: vKonfirmasi, soal: vSoal, hasil: vHasil, belajar: vBelajar, materi: vMateri, riwayat: vRiwayat }[S.view] || vHome)();
}

load();
render();
REKAM.kunjungan().then((n) => {
  if (n == null) return;
  KUNJ = n;
  const el = document.getElementById("visit");
  if (el) { el.querySelector("b").textContent = n.toLocaleString("id-ID"); el.hidden = false; }
});
}
