# Portofolio Fabio Gusman

Website portofolio pribadi **Fabio Gusman** (Information Systems — Universitas Cakrawala) dengan fitur upload proyek dan galeri foto dokumentasi.

## Menjalankan Secara Lokal (Untuk Upload Proyek & Foto)

1. Jalankan `start-portfolio.bat` atau jalankan di terminal:
   ```bash
   node server.js
   ```
2. Buka `http://localhost:3000` di browser.
3. Upload foto profil, proyek baru, atau tambahkan foto ke proyek yang sudah ada. Semua file otomatis tersimpan ke folder `uploads/`, `data/projects.json`, dan `data/profile.json`.

## Publikasi ke GitHub Pages (`github.io`)

1. Buat repository baru di GitHub bernama `<username>.github.io` (Public).
2. Hubungkan remote & push dari folder `portfolio`:
   ```bash
   git remote add origin https://github.com/<username>/<username>.github.io.git
   git push -u origin main
   ```
3. Buka **Settings → Pages** di GitHub, pilih branch `main` dan folder `/ (root)`, lalu **Save**.
4. Setiap kali menambah proyek/foto baru di `http://localhost:3000`, jalankan `git add . && git commit -m "Update portofolio" && git push`.
