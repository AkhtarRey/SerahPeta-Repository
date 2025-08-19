// main.js
const { app, BrowserWindow } = require('electron');
const path = require('path');
// Impor server Express Anda
const expressApp = require('./src/server'); // Pastikan ini mengimpor aplikasi express Anda

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200, // Lebar jendela aplikasi
    height: 800, // Tinggi jendela aplikasi
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'), // File preload untuk komunikasi IPC (opsional)
      nodeIntegration: true, // Hati-hati dengan ini, lebih baik pakai contextBridge
      contextIsolation: false // Hati-hati dengan ini, lebih baik pakai contextBridge
    }
  });

  // Muat file index.html dari folder public
  mainWindow.loadFile(path.join(__dirname, 'public', 'index.html'));

  // Buka DevTools (opsional)
  // mainWindow.webContents.openDevTools();
}

// Mulai server Node.js Express saat aplikasi Electron siap
app.whenReady().then(() => {
  const PORT = 3000; // Pastikan ini sama dengan port di server.js Anda
  expressApp.listen(PORT, () => {
    console.log(`Server Express berjalan di http://localhost:${PORT}`);
  });
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
