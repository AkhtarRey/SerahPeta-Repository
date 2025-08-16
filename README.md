# SerahPeta Automation (Electron Desktop App)

Aplikasi desktop ini memungkinkan otomatisasi proses login dan unggah data MBTiles/XYZTiles ke platform Petadasar ATRBPN menggunakan Playwright, dibungkus dalam aplikasi Electron.

---

## Fitur

* **Login Fleksibel**: Mendukung login melalui email, NIP, atau akun Google.
* **Automasi Unggah Data**: Memproses unggah file MBTiles dan XYZTiles dengan metadata terkait (resolusi, akurasi, tahun survey, sumber data, nomor HP).
* **Aplikasi Desktop**: Dibangun dengan Electron, memungkinkan akses ke file sistem lokal untuk proses unggah.
* **Antarmuka Pengguna Intuitif**: Frontend HTML/CSS (Tailwind CSS) yang responsif dan mudah digunakan.

---

## Struktur Proyek

your-desktop-app/├── public/                # File frontend (HTML, CSS, JS klien)│   └── index.html         # Antarmuka pengguna├── src/│   └── server.js          # Backend Node.js dengan logika Playwright├── main.js                # File utama Electron (proses utama)├── package.json           # Konfigurasi proyek dan dependensi├── .gitignore             # File yang diabaikan oleh Git└── README.md              # Dokumentasi proyek ini
---

## Persyaratan Sistem

* **Node.js** (v14 atau lebih tinggi, direkomendasikan versi LTS)
* **npm** (biasanya terinstal bersama Node.js) atau **Yarn**
* **Google Chrome Browser**: Playwright akan menggunakan Chrome yang terinstal di sistem Anda. Pastikan jalur `chromePath` di `server.js` sesuai dengan instalasi Chrome Anda.

---

## Setup Proyek

1.  **Clone Repositori**:
    ```bash
    git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
    cd your-repo-name # Ganti dengan nama folder proyek Anda
    ```
2.  **Instal Dependensi**:
    Buka terminal di folder root proyek Anda (`your-desktop-app/`) dan jalankan:
    ```bash
    npm install
    # atau
    yarn install
    ```

---

## Menjalankan Aplikasi (Mode Pengembangan)

Untuk menjalankan aplikasi dalam mode pengembangan:

```bash
npm start
# atau
yarn start
Ini akan membuka jendela aplikasi desktop Electron dan menjalankan server Express internal. Anda akan melihat output konsol dari server di terminal.

Membangun Aplikasi (File Executable)
Untuk membangun aplikasi menjadi file executable (.exe untuk Windows, .dmg untuk macOS, dll.):
npm run build
# atau
yarn build

Hasil build akan ditemukan di folder dist/ di root proyek Anda.

Catatan Penting untuk Windows (jika terjadi error izin):
Jika Anda mengalami error yang berkaitan dengan izin (Cannot create symbolic link atau serupa) saat menjalankan npm run build, coba jalankan terminal atau Command Prompt sebagai Administrator dan ulangi perintah build.

Konfigurasi Penting
src/server.js:
- Pastikan chromePath di dalam server.js menunjuk ke lokasi instalasi Google Chrome yang benar di sistem Anda (misalnya, C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe di Windows).
- globalBrowser dan globalPage digunakan untuk mempertahankan sesi browser Playwright setelah login, memungkinkan operasi otomatisasi berikutnya.
- Pastikan module.exports = app; ada di akhir file server.js agar aplikasi Express dapat diimpor oleh main.js.

Jalur File untuk Unggah:
- Karena ini adalah aplikasi Electron, frontend dapat mengirimkan jalur file lokal (misalnya, C:\Users\...\file.mbtiles) ke backend. Pastikan file yang Anda pilih dapat diakses oleh proses Electron.

Kontribusi
Kontribusi dipersilakan! Silakan buka issue atau pull request untuk perbaikan, fitur baru, atau bug fix.

Lisensi
Proyek ini dilisensikan di bawah wikrana.id