# Memasang pencatat nilai di Google Sheets (±5 menit)

Setelah ini, setiap murid yang menyelesaikan tes akan otomatis tercatat di spreadsheet Ibu,
dan batas mengulang paket 1 jam berlaku di perangkat mana pun.

1. Buka https://sheets.new lalu beri nama, misalnya **Nilai Simulasi TKA SD**.
2. Klik menu **Extensions → Apps Script**.
3. Hapus isi editor, lalu tempel seluruh isi file `apps-script/Code.gs` dari repo ini. Klik ikon **Simpan**.
4. Klik **Deploy → New deployment**. Pada ikon roda gigi pilih **Web app**, lalu isi:
   - Description: `Simulasi TKA SD`
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Klik **Deploy**, lalu **Authorize access** dan pilih akun Google Ibu.
   Jika muncul "Google hasn't verified this app", klik **Advanced → Go to ... (unsafe)**. Ini aman karena skripnya milik Ibu sendiri.
6. Salin **Web app URL** (berakhiran `/exec`) dan kirim ke Claude. URL itu akan dipasang di `js/config.js`.

Sheet **Riwayat** akan dibuat otomatis saat nilai pertama masuk. Kolomnya: waktu selesai, nama, asal sekolah,
jenis kelamin, mapel, paket, nilai, benar, salah, kosong, durasi, waktu habis.

Catatan:
- Kalau nanti `Code.gs` diubah, pilih **Deploy → Manage deployments → Edit → Version: New version** supaya URL-nya tetap sama.
- Siapa pun yang tahu nama dan asal sekolah seorang murid bisa melihat riwayat nilainya di halaman Riwayat Nilai.
  Nilai lengkap semua murid hanya ada di spreadsheet Ibu.
- Jumlah kunjungan situs juga dihitung oleh skrip yang sama dan tampil di bawah copyright pada halaman depan.
  Satu murid dihitung sekali setiap kali membuka situs (bukan setiap pindah halaman).
