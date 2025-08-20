// server.js
const express = require('express'); // Menggunakan require
const cors = require('cors');       // Menggunakan require
const { chromium } = require('playwright'); // Menggunakan require
const path = require('path'); // Tambahkan modul path

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors()); // cors() needs to be called as a function

let globalBrowser = null;
let globalPage = null;

// Fungsi untuk menentukan jalur Chrome secara dinamis
const getChromePath = () => {
    // Coba baca dari variabel lingkungan yang diatur oleh Electron atau skrip startup
    // Misalnya, Electron bisa mengatur process.env.PLAYWRIGHT_CHROME_PATH = app.getPath('exe');
    // Atau jika Anda ingin Playwright menggunakan browser bawaan Electron:
    // process.env.PLAYWRIGHT_CHROME_PATH = path.join(process.resourcesPath, 'app.asar.unpacked', 'node_modules', 'playwright', '.local-browsers', 'chromium-XXXXXX', 'chrome-win', 'chrome.exe');
    // Namun, cara paling umum dan direkomendasikan adalah dengan membiarkan Playwright mendeteksi.

    let chromePath = process.env.PLAYWRIGHT_CHROME_PATH;

    if (chromePath) {
        console.log(`Menggunakan Chrome dari variabel lingkungan: ${chromePath}`);
        return chromePath;
    } else {
        // Jika variabel lingkungan tidak diatur, biarkan Playwright mencari executable secara otomatis.
        // Ini sering kali berfungsi dengan baik di lingkungan Electron karena Playwright
        // biasanya akan menggunakan Chromium yang sudah ada atau yang dibundel.
        console.log('Variabel lingkungan PLAYWRIGHT_CHROME_PATH tidak ditemukan. Playwright akan mencoba mendeteksi Chrome secara otomatis.');
        return undefined; // Set ke undefined agar Playwright menggunakan default detection
    }
};

// ================= LOGIN BY EMAIL =================
app.post('/loginByEmail', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email dan password harus diisi.' });
    }

    try {
        // Panggil fungsi untuk mendapatkan jalur Chrome
        const chromePath = getChromePath();
        const userDataDir = './user-data';

        globalBrowser = await chromium.launchPersistentContext(userDataDir, {
            headless: false,
            executablePath: chromePath, // Gunakan jalur yang didapat secara dinamis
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
        // Panggil fungsi untuk mendapatkan jalur Chrome
        const chromePath = getChromePath();
        const userDataDir = './user-data';

        globalBrowser = await chromium.launchPersistentContext(userDataDir, {
            headless: false,
            executablePath: chromePath, // Gunakan jalur yang didapat secara dinamis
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
        // Panggil fungsi untuk mendapatkan jalur Chrome
        const chromePath = getChromePath();
        const userDataDir = './user-data';

        globalBrowser = await chromium.launchPersistentContext(userDataDir, {
            headless: false,
            executablePath: chromePath, // Gunakan jalur yang didapat secara dinamis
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
                // await globalPage.getByRole('Button', { name: 'Unggah Data' }).click();
                // await globalPage.getByText('Unggah Data').click();

                // Tunggu tombol input Mbtiles Peta Foto Drones muncul
                await globalPage.waitForSelector('xpath=/html/body/div/form/input[4]');
                
                // Klik button Mbtiles Peta Foto Drone
                // await globalPage.click('xpath=/html/body/div/form/input[4]');
                // await globalPage.getByRole('Button', { name: 'Mbtiles Peta Foto Drone' }).click();
                // await globalPage.getByText('Mbtiles Peta Foto Drone').click();
                await globalPage.locator('input[value="Mbtiles Peta Foto Drones"]').click();

                // Tunggu file input muncul
                await globalPage.waitForSelector('input[type="file"]');

                // Upload file langsung dari path
                await globalPage.setInputFiles('input[type="file"]', filePath);

                // Tunggu button Registrasi Metadata
                await globalPage.waitForSelector('xpath=/html/body/div/section[1]/a');
                // await globalPage.getByText('Registrasi Metadata').waitFor();

                // Klik button Registrasi Metadata
                await globalPage.click('xpath=/html/body/div/section[1]/a');
                // await globalPage.getByText('Registrasi Metadata', { exact: true }).click();

                // Tunggu form registrasi metadata muncul
                await globalPage.waitForSelector('xpath=//*[@id="f15"]/div[1]/input');
                // await globalPage.getByText('Nama Lokasi').waitFor();

                // Isi form registrasi metadata
                await globalPage.fill('xpath=//*[@id="f15"]/div[4]/input', resolusi);
                await globalPage.fill('xpath=//*[@id="f15"]/div[5]/input', akurasi);
                await globalPage.fill('xpath=//*[@id="f15"]/div[6]/input', tahunSurvey);
                await globalPage.fill('xpath=//*[@id="f15"]/div[8]/input', nomorHP);
                // await globalPage.getByPlaceholder('Isikan Resolusi Peta').fill(resolusi);
                // await globalPage.getByPlaceholder('Isikan Akurasi Peta').fill(akurasi);
                // await globalPage.getByPlaceholder('Isikan Tahun Survey').fill(tahunSurvey);
                // await globalPage.getByPlaceholder('Isikan Nomor HP').fill(nomorHP);
                // Untuk <select>, gunakan CSS selector yang andal jika tidak ada placeholder
                // await globalPage.locator('select.sumber-data').selectOption({ index: parseInt(sumberData) });
                await globalPage.selectOption('xpath=//*[@id="f15"]/div[7]/select', { index: parseInt(sumberData) });

                // Klik button untuk lanjut
                // await globalPage.click('xpath=//*[@id="mslink2"]');

                await globalPage.getByText('upload', { exact: true }).click();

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
                // await globalPage.click('xpath=/html/body/div/form/a/input');
                // await globalPage.click('xpath=/html/body/div/form/input[4]');

                const iframe1 = globalPage.frameLocator('iframe');
                const button1 = iframe1.locator('input[value="XYZ DTM"]');
                await button1.click();
                const iframe2 = globalPage.frameLocator('iframe');
                const button2 = iframe2.locator('input[value="Pilih File XYZ-DTM"]');
                await button2.click();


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
                // await globalPage.click('xpath=//*[@id="mslink2"]');

                await globalPage.getByText('upload', { exact: true }).click();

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

// app.post('/testing', async (req, res) => {
//     try {
//         if (!globalBrowser || !globalPage) {
//             return res.status(400).json({
//                 error: 'Browser context tidak tersedia. Silakan login terlebih dahulu.'
//             });
//         }

//         await globalPage.click('xpath=/html/body/div/aside/div/nav/ul/li[2]/a');

//         await globalPage.getByText('Video Panduan', { exact: true }).click();

//         res.json({
//             success: true,
//             message: 'Automation selesai.'
//         });
//     } catch (err) {
//         console.error('Error in automationXYZTiles:', err);
//         return res.status(500).json({
//             error: 'Terjadi kesalahan saat menjalankan automation XYZTiles.',
//             details: err.message
//         });
//     }
// });

// Pastikan Anda mengekspor aplikasi Express agar bisa diimpor oleh main.js
// Ini menggantikan app.listen di server.js karena main.js yang akan memulai server.
module.exports = app;
