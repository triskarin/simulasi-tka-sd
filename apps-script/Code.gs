/**
 * Simulasi TKA SD — penerima nilai di Google Sheets.
 * Tempel seluruh isi file ini di Extensions > Apps Script pada spreadsheet nilai,
 * lalu Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 */
const NAMA_SHEET = "Riwayat";
const KOLOM = ["Waktu selesai", "Nama", "Asal sekolah", "Jenis kelamin", "Mata pelajaran", "Paket", "Nilai",
  "Benar", "Salah", "Kosong", "Durasi (menit)", "Waktu habis", "ID paket", "Selesai (ms)", "ID"];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(NAMA_SHEET);
  if (!sh) {
    sh = ss.insertSheet(NAMA_SHEET);
    sh.appendRow(KOLOM);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, KOLOM.length).setFontWeight("bold");
  }
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Teks dari murid tidak boleh jadi rumus di spreadsheet.
function teks_(v, maks) {
  let s = String(v == null ? "" : v).slice(0, maks || 80);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
function angka_(v) { const n = Number(v); return isFinite(n) ? n : 0; }
const norm_ = (s) => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");

function doPost(e) {
  const kunci = LockService.getScriptLock();
  try {
    kunci.waitLock(10000);
    const d = JSON.parse(e.postData.contents);
    if (!d.nama || !d.sekolah || !d.paketId) return json_({ ok: false, pesan: "data tidak lengkap" });
    const sekarang = Date.now(); // pakai jam server, bukan jam perangkat murid
    sheet_().appendRow([
      new Date(sekarang), teks_(d.nama), teks_(d.sekolah), teks_(d.jk, 20), teks_(d.mapel), angka_(d.paket),
      angka_(d.nilai), angka_(d.benar), angka_(d.salah), angka_(d.kosong), angka_(d.durasi), d.habis ? "Ya" : "Tidak",
      teks_(d.paketId, 30), sekarang, teks_(d.id, 30),
    ]);
    return json_({ ok: true, selesai: sekarang });
  } catch (err) {
    return json_({ ok: false, pesan: String(err) });
  } finally {
    kunci.releaseLock();
  }
}

// Menambah dan mengembalikan jumlah kunjungan situs.
function kunjungan_(tambah) {
  const props = PropertiesService.getScriptProperties();
  if (!tambah) return Number(props.getProperty("kunjungan")) || 0;
  const kunci = LockService.getScriptLock();
  kunci.waitLock(10000);
  try {
    const n = (Number(props.getProperty("kunjungan")) || 0) + 1;
    props.setProperty("kunjungan", String(n));
    return n;
  } finally {
    kunci.releaseLock();
  }
}

function doGet(e) {
  const p = e.parameter || {};
  if (p.aksi === "kunjungan") return json_({ ok: true, total: kunjungan_(p.tambah === "1") });
  const nama = norm_(p.nama), sekolah = norm_(p.sekolah);
  if (!nama || !sekolah) return json_({ ok: false, pesan: "nama/sekolah kosong" });
  const baris = sheet_().getDataRange().getValues().slice(1)
    .filter((r) => norm_(r[1]) === nama && norm_(r[2]) === sekolah);

  if (p.aksi === "cek") {
    const t = baris.filter((r) => r[12] === p.paket).reduce((m, r) => Math.max(m, Number(r[13]) || 0), 0);
    return json_({ ok: true, selesai: t });
  }
  if (p.aksi === "riwayat") {
    const data = baris.map((r) => ({
      nama: r[1], sekolah: r[2], jk: r[3], mapel: r[4], paket: r[5], nilai: r[6], benar: r[7], salah: r[8],
      kosong: r[9], durasi: r[10], habis: r[11] === "Ya", paketId: r[12], selesai: Number(r[13]) || 0, id: r[14],
    }));
    return json_({ ok: true, data: data });
  }
  return json_({ ok: false, pesan: "aksi tidak dikenal" });
}
