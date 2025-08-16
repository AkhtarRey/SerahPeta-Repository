// server.js
const express = require('express'); // Menggunakan require
const cors = require('cors');       // Menggunakan require
const { chromium } = require('playwright'); // Menggunakan require

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors()); // cors() needs to be called as a function

let globalBrowser = null;
let globalPage = null;

// ================= LOGIN BY EMAIL =================
app.post('/loginByEmail', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email dan password harus diisi.' });
  }

  try {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const userDataDir = './user-data';

    globalBrowser = await chromium.launchPersistentContext(userDataDir, {
      headless: false,
      executablePath: chromePath,
      args: ['--disable-blink-features=AutomationControlled']
    });

    globalPage = await globalBrowser.newPage();

    await globalPage.goto('https://petadasar.atrbpn.go.id/');
    await globalPage.click('xpath=/html/body/div[1]/aside/div/nav/ul/li[5]/a');

    await globalPage.fill('xpath=//*[@id="usr"]', email);
    await globalPage.fill('xpath=//*[@id="pwd"]', password);
    await globalPage.click('xpath=//*[@id="login-tab-pane"]/button[1]');

    await globalPage.waitForSelector('xpath=/html/body/div[1]/aside/div/nav/ul/li[4]/a');

    const loginSuccess = await globalPage.$('xpath=/html/body/div[1]/aside/div/nav/ul/li[4]/a');

    if (loginSuccess) {
      res.json({
        success: true,
        message: 'Login by email berhasil. Browser context siap untuk automation.',
        sessionId: Date.now()
      });
    } else {
      res.json({ success: false, message: 'Login by email gagal.' });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Terjadi kesalahan saat login by email.' });
  }
});

// ================= LOGIN BY NIP =================
app.post('/loginByNIP', async (req, res) => {
  const { NIP, password } = req.body;

  if (!NIP || !password) {
    return res.status(400).json({ error: 'NIP dan password harus diisi.' });
  }

  try {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const userDataDir = './user-data';

    globalBrowser = await chromium.launchPersistentContext(userDataDir, {
      headless: false,
      executablePath: chromePath,
      args: ['--disable-blink-features=AutomationControlled']
    });

    globalPage = await globalBrowser.newPage();

    await globalPage.goto('https://petadasar.atrbpn.go.id/');
    await globalPage.click('xpath=/html/body/div[1]/aside/div/nav/ul/li[5]/a');

    await globalPage.fill('xpath=//*[@id="usr"]', NIP);
    await globalPage.fill('xpath=//*[@id="pwd"]', password);
    await globalPage.click('xpath=//*[@id="login-tab-pane"]/button[2]');

    await globalPage.waitForSelector('xpath=/html/body/div[1]/aside/div/nav/ul/li[4]/a');

    const loginSuccess = await globalPage.$('xpath=/html/body/div[1]/aside/div/nav/ul/li[4]/a');

    if (loginSuccess) {
      res.json({
        success: true,
        message: 'Login by NIP berhasil. Browser context siap untuk automation.',
        sessionId: Date.now()
      });
    } else {
      res.json({ success: false, message: 'Login by NIP gagal.' });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Terjadi kesalahan saat login by NIP.' });
  }
});

// ================= LOGIN BY GOOGLE =================
app.post('/loginByGoogle', async (req, res) => {
  try {
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const userDataDir = './user-data';

    globalBrowser = await chromium.launchPersistentContext(userDataDir, {
      headless: false,
      executablePath: chromePath,
      args: ['--disable-blink-features=AutomationControlled']
    });

    globalPage = await globalBrowser.newPage();

    await globalPage.goto('https://petadasar.atrbpn.go.id/');
    await globalPage.click('xpath=/html/body/div[1]/aside/div/nav/ul/li[5]/a');
    await globalPage.click('xpath=//*[@id="login-tab-pane"]/a');

    await globalPage.waitForSelector('xpath=/html/body/div[1]/aside/div/nav/ul/li[4]/a');

    const loginSuccess = await globalPage.$('xpath=/html/body/div[1]/aside/div/nav/ul/li[4]/a');

    if (loginSuccess) {
      res.json({
        success: true,
        message: 'Login by Google berhasil. Browser context siap untuk automation.',
        sessionId: Date.now()
      });
    } else {
      res.json({ success: false, message: 'Login by Google gagal.' });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Terjadi kesalahan saat login by Google.' });
  }
});

app.post('/automationMBTiles', async (req, res) => {
    try {
        const { resolusi, akurasi, tahunSurvey, sumberData, nomorHP, filePaths } = req.body;

        // filePaths adalah array path file dari frontend
        console.log(`Memproses ${filePaths.length} file(s) MBTiles`);

        if (!globalBrowser || !globalPage) {
            return res.status(400).json({
                error: 'Browser context tidak tersedia. Silakan login terlebih dahulu.'
            });
        }

        const results = [];

        // Loop untuk setiap file path
        for (let i = 0; i < filePaths.length; i++) {
            const filePath = filePaths[i];
            const fileName = filePath.split('\\').pop().split('/').pop(); // ambil nama file

            console.log(`Processing file ${i + 1}/${filePaths.length}: ${fileName}`);

            try {
                // Klik button unggah data
                await globalPage.click('xpath=/html/body/div[1]/aside/div/nav/ul/li[4]/a');

                // Klik button Mbtiles Peta Foto Drone
                await globalPage.click('xpath=/html/body/div/form/input[4]');

                // Tunggu file input muncul
                await globalPage.waitForSelector('input[type="file"]', { timeout: 15000 });

                // Upload file langsung dari path
                await globalPage.setInputFiles('input[type="file"]', filePath);

                // Tunggu button Registrasi Metadata
                await globalPage.waitForSelector('xpath=/html/body/div/section[1]/a', { timeout: 10000 });

                // Klik button Registrasi Metadata
                await globalPage.click('xpath=/html/body/div/section[1]/a');

                // Tunggu form registrasi metadata muncul
                await globalPage.waitForSelector('xpath=//*[@id="f15"]/div[1]/input', { timeout: 10000 });

                // Isi form registrasi metadata
                await globalPage.fill('xpath=//*[@id="f15"]/div[4]/input', resolusi);
                await globalPage.fill('xpath=//*[@id="f15"]/div[5]/input', akurasi);
                await globalPage.fill('xpath=//*[@id="f15"]/div[6]/input', tahunSurvey);
                await globalPage.selectOption('xpath=//*[@id="f15"]/div[7]/select', { index: parseInt(sumberData) });
                await globalPage.fill('xpath=//*[@id="f15"]/div[8]/input', nomorHP);

                // Klik button untuk lanjut
                await globalPage.click('xpath=//*[@id="mslink2"]');

                // Tunggu upload selesai - sesuaikan dengan website
                await globalPage.waitForTimeout(3000);

                // Optional: tunggu sampai ada konfirmasi upload berhasil
                // await globalPage.waitForSelector('.upload-success', { timeout: 30000 });

                results.push({
                    filename: fileName,
                    status: 'success',
                    message: 'File berhasil diupload'
                });

                console.log(`✅ File ${fileName} berhasil diproses`);

            } catch (fileError) {
                console.error(`❌ Error processing file ${fileName}:`, fileError);
                results.push({
                    filename: fileName,
                    status: 'error',
                    message: fileError.message
                });
            }
        }

        const successCount = results.filter(r => r.status === 'success').length;
        const errorCount = results.filter(r => r.status === 'error').length;

        res.json({
            success: true,
            message: `Automation selesai. ${successCount} berhasil, ${errorCount} gagal.`,
            results: results,
            summary: {
                total: filePaths.length,
                success: successCount,
                error: errorCount
            }
        });

    } catch (err) {
        console.error('Error in automationMBTiles:', err);
        return res.status(500).json({
            error: 'Terjadi kesalahan saat menjalankan automation MBTiles.',
            details: err.message
        });
    }
});

app.post('/automationXYZTiles', async (req, res) => {
    try {
        const { resolusi, akurasi, tahunSurvey, sumberData, nomorHP, filePaths } = req.body;

        // filePaths adalah array path file dari frontend
        console.log(`Memproses ${filePaths.length} file(s) MBTiles`);

        if (!globalBrowser || !globalPage) {
            return res.status(400).json({
                error: 'Browser context tidak tersedia. Silakan login terlebih dahulu.'
            });
        }

        const results = [];

        // Loop untuk setiap file path
        for (let i = 0; i < filePaths.length; i++) {
            const filePath = filePaths[i];
            const fileName = filePath.split('\\').pop().split('/').pop(); // ambil nama file

            console.log(`Processing file ${i + 1}/${filePaths.length}: ${fileName}`);

            try {
                // Klik button unggah data
                await globalPage.click('xpath=/html/body/div[1]/aside/div/nav/ul/li[4]/a');

                // Klik button Mbtiles Peta Foto Drone
                await globalPage.click('xpath=/html/body/div/form/a/input');
                await globalPage.click('xpath=/html/body/div/form/input[4]');

                // Tunggu file input muncul
                await globalPage.waitForSelector('input[type="file"]', { timeout: 15000 });

                // Upload file langsung dari path
                await globalPage.setInputFiles('input[type="file"]', filePath);

                // Tunggu button Registrasi Metadata
                await globalPage.waitForSelector('xpath=/html/body/div/section[1]/a', { timeout: 10000 });

                // Klik button Registrasi Metadata
                await globalPage.click('xpath=/html/body/div/section[1]/a');

                // Tunggu form registrasi metadata muncul
                await globalPage.waitForSelector('xpath=//*[@id="f15"]/div[1]/input', { timeout: 10000 });

                // Isi form registrasi metadata
                await globalPage.fill('xpath=//*[@id="f15"]/div[4]/input', resolusi);
                await globalPage.fill('xpath=//*[@id="f15"]/div[5]/input', akurasi);
                await globalPage.fill('xpath=//*[@id="f15"]/div[6]/input', tahunSurvey);
                await globalPage.selectOption('xpath=//*[@id="f15"]/div[7]/select', { index: parseInt(sumberData) });
                await globalPage.fill('xpath=//*[@id="f15"]/div[8]/input', nomorHP);

                // Klik button untuk lanjut
                await globalPage.click('xpath=//*[@id="mslink2"]');

                // Tunggu upload selesai - sesuaikan dengan website
                await globalPage.waitForTimeout(3000);

                // Optional: tunggu sampai ada konfirmasi upload berhasil
                // await globalPage.waitForSelector('.upload-success', { timeout: 30000 });

                results.push({
                    filename: fileName,
                    status: 'success',
                    message: 'File berhasil diupload'
                });

                console.log(`✅ File ${fileName} berhasil diproses`);

            } catch (fileError) {
                console.error(`❌ Error processing file ${fileName}:`, fileError);
                results.push({
                    filename: fileName,
                    status: 'error',
                    message: fileError.message
                });
            }
        }

        const successCount = results.filter(r => r.status === 'success').length;
        const errorCount = results.filter(r => r.status === 'error').length;

        res.json({
            success: true,
            message: `Automation selesai. ${successCount} berhasil, ${errorCount} gagal.`,
            results: results,
            summary: {
                total: filePaths.length,
                success: successCount,
                error: errorCount
            }
        });

    } catch (err) {
        console.error('Error in automationXYZTiles:', err);
        return res.status(500).json({
            error: 'Terjadi kesalahan saat menjalankan automation XYZTiles.',
            details: err.message
        });
    }
});

// Pastikan Anda mengekspor aplikasi Express agar bisa diimpor oleh main.js
// Ini menggantikan app.listen di server.js karena main.js yang akan memulai server.
module.exports = app;
