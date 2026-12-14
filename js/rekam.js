/* Simulasi TKA SD — riwayat nilai dan batas mengulang paket.
   Data selalu disimpan di perangkat. Jika KONFIG.API_URL diisi, juga dikirim ke Google Sheets
   sehingga guru bisa melihat nilai semua murid dan batas 1 jam berlaku di perangkat mana pun. */
const REKAM = (() => {
  const KEY = "simulasi-tka-sd-riwayat";
  const api = () => (typeof KONFIG !== "undefined" && KONFIG.API_URL) || "";
  const jeda = () => ((typeof KONFIG !== "undefined" && KONFIG.JEDA_ULANG_MENIT) || 60) * 60000;
  const norm = (s) => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");

  const lokal = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const simpanLokal = (r) => {
    const a = lokal(); a.push(r);
    try { localStorage.setItem(KEY, JSON.stringify(a.slice(-500))); } catch (e) {}
  };

  async function ambil(params) {
    const u = new URL(api());
    Object.entries(params).forEach(([k, v]) => u.searchParams.set(k, v));
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 8000);
    try {
      const res = await fetch(u, { signal: ctl.signal });
      const j = await res.json();
      if (!j.ok) throw new Error(j.pesan || "gagal");
      return j;
    } finally { clearTimeout(t); }
  }

  /* Waktu selesai terakhir untuk nama + sekolah + paket (ms), dari perangkat dan dari server. */
  const sama = (r, nama, sekolah) => norm(r.nama) === norm(nama) && norm(r.sekolah) === norm(sekolah);

  async function terakhir(nama, sekolah, paketId) {
    let t = Math.max(0, ...lokal().filter((r) => sama(r, nama, sekolah) && r.paketId === paketId).map((r) => r.selesai || 0));
    if (api()) {
      try { const j = await ambil({ aksi: "cek", nama: norm(nama), sekolah: norm(sekolah), paket: paketId }); t = Math.max(t, Number(j.selesai) || 0); }
      catch (e) { /* server tidak terjangkau: pakai data perangkat saja */ }
    }
    return t;
  }

  /* { boleh, bukaPada } — boleh=false jika paket ini selesai kurang dari JEDA menit yang lalu. */
  async function cek(nama, sekolah, paketId) {
    const t = await terakhir(nama, sekolah, paketId);
    const buka = t ? t + jeda() : 0;
    return { boleh: Date.now() >= buka, bukaPada: buka };
  }

  /* Simpan hasil tes. Mengembalikan "server" bila terkirim ke Google Sheets, "lokal" bila hanya di perangkat. */
  async function simpan(r) {
    simpanLokal(r);
    if (!api()) return "lokal";
    try {
      const res = await fetch(api(), { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(r) });
      const j = await res.json();
      return j.ok ? "server" : "lokal";
    } catch (e) { return "lokal"; }
  }

  /* Riwayat milik satu murid (nama + sekolah), terbaru di atas. */
  async function riwayat(nama, sekolah) {
    let a = lokal().filter((r) => sama(r, nama, sekolah));
    let sumber = "lokal";
    if (api()) {
      try {
        const j = await ambil({ aksi: "riwayat", nama: norm(nama), sekolah: norm(sekolah) });
        const ada = new Set(j.data.map((r) => r.id));
        a = j.data.concat(a.filter((r) => !ada.has(r.id)));
        sumber = "server";
      } catch (e) {}
    }
    return { data: a.sort((x, y) => y.selesai - x.selesai), sumber };
  }

  /* Jumlah kunjungan situs (dari Google Sheets). Dihitung sekali per sesi browser. */
  async function kunjungan() {
    if (!api()) return null;
    let baru = false;
    try { baru = !sessionStorage.getItem("stka-kunjung"); sessionStorage.setItem("stka-kunjung", "1"); } catch (e) {}
    try { const j = await ambil({ aksi: "kunjungan", tambah: baru ? "1" : "0" }); return Number(j.total) || 0; }
    catch (e) { return null; }
  }

  return { cek, simpan, riwayat, kunjungan, pakaiServer: () => !!api(), norm };
})();
