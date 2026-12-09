# Portofolio Fabio Gusman

Website portofolio statis untuk **Fabio Gusman** (Information Systems — Universitas Cakrawala).

## Cara Mengubah Deskripsi, Foto, atau Link GitHub
Kamu **tidak perlu mengubah `index.html` atau `styles.css`**. Cukup edit file **`data.js`**:

1. **Menambah Foto Hasil Proyek:**
   - Simpan file gambar (PNG/JPG/WEBP) ke folder `assets/projects/`.
   - Tambahkan ke daftar `photos` pada proyek terkait di `data.js`:
     ```js
     photos: [
       { src: 'assets/projects/tampilan-utama.png', caption: 'Halaman Utama' }
     ]
     ```
2. **Menambah Link GitHub Proyek & Profil:**
   - Isi `github: 'https://github.com/username'` pada bagian `profile` di `data.js`.
   - Isi `githubUrl: 'https://github.com/username/nama-repo'` pada tiap proyek di `data.js`.
3. **Mengganti Foto Profil:**
   - Simpan foto ke folder `assets/` lalu isi `photo: 'assets/nama-foto.jpg'` pada bagian `profile` di `data.js`.

## Cara Membuka
- Buka `index.html` langsung di browser, atau jalankan `start-portfolio.bat` (`http://localhost:3000`).
- Untuk publikasi gratis, upload seluruh isi folder `portfolio/` ke repository `<username>.github.io` di GitHub dan aktifkan GitHub Pages.
