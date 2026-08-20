const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 8080;

// Middleware
app.use(cors()); // Agar browser bisa mengakses API
app.use(express.json()); // Agar bisa membaca JSON dari form login
app.use(express.static('src')); // Melayani file statis dari folder src (HTML, CSS, Gambar)

// --- API LOGIN ---
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    // Logika Login Sesuai Permintaan Anda
    if (email === 'admin@gmail.com' && password === 'admin123') {
        return res.json({ success: true, role: 'admin', message: 'Login Admin Berhasil' });
    } else if (email === 'locallift@gmail.com' && password === 'admin123') {
        return res.json({ success: true, role: 'user', message: 'Login User Berhasil' });
    } else {
        return res.status(401).json({ success: false, message: 'Email atau Password salah!' });
    }
});

// --- ROUTING HALAMAN HTML ---
// Halaman Utama
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'index.html'));
});

// Halaman HTML lainnya (login, admin, dll)
app.get('/:page.html', (req, res) => {
    const page = req.params.page;
    res.sendFile(path.join(__dirname, 'src', `${page}.html`));
});

// --- MENJALANKAN SERVER ---
app.listen(PORT, () => {
    console.log(`🚀 Server LocalLift berjalan di http://localhost:${PORT}`);
});