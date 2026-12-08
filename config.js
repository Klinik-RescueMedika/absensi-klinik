/*
 * BERKAS PENGATURAN APLIKASI (satu-satunya berkas yang perlu diedit tim deployment)
 * ---------------------------------------------------------------------------
 * Ganti nilai API_URL dengan alamat "Web app URL" hasil deploy Google Apps Script.
 * Alamat harus berakhiran /exec  (BUKAN /dev).
 * Contoh bentuk:  https://script.google.com/macros/s/AKfycb.../exec
 *
 * Berkas ini bersifat publik (ikut tampil di GitHub Pages). JANGAN menaruh
 * kode akses petugas atau PIN admin di sini.
 */
window.APP_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbwbiss0NBV03aY_zVFQZRcvL1gb2zcvCbdFTpswkIOX65xSiyU1hzrQrWzub5sOFq1c/exec",
  VERSI_FRONTEND: "1.0.0"
};
