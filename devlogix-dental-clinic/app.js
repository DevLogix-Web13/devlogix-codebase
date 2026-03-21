const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

const app = express();

// Settings
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));

// Helper function
async function getDb() {
    return open({
        filename: './dental_clinic.db',
        driver: sqlite3.Database
    });
}

// --- ROUTES ---

app.get('/', (req, res) => res.render('login'));

app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const db = await getDb();
    const user = await db.get('SELECT * FROM users WHERE username = ?', [username]);

    if (user && user.password === password) {
        res.redirect('/dashboard'); 
    } else {
        res.send('Login failed. <a href="/">Try again</a>');
    }
});

app.get('/dashboard', async (req, res) => {
    const db = await getDb();
    
    // 1. Get total patients
    const countRow = await db.get('SELECT COUNT(*) as total FROM patients');
    
    // 2. Get patient list
    const patients = await db.all('SELECT * FROM patients ORDER BY id DESC');

    // 3. IMPORTANT: We need to know WHO logged in. 
    // For now, let's fetch the last user who logged in or pass a generic object
    // (In the next step, we will use "Sessions" to remember the specific doctor)
    const currentUser = await db.get('SELECT username, role FROM users ORDER BY id DESC LIMIT 1');

    res.render('dashboard', { 
        user: { 
            username: currentUser.username, 
            role: currentUser.role // This will show 'Stay' or 'Roving'
        }, 
        count: countRow.total,
        patientList: patients 
    });
});

app.get('/add-patient', (req, res) => res.render('add-patient'));

// FIXED: Only one version of Add Patient, including notes
app.post('/add-patient', async (req, res) => {
    const { full_name, phone, notes } = req.body; 
    const db = await getDb();
    await db.run(
        'INSERT INTO patients (full_name, phone, notes) VALUES (?, ?, ?)',
        [full_name, phone, notes]
    );
    res.redirect('/dashboard'); 
});

app.post('/delete-patient/:id', async (req, res) => {
    const db = await getDb();
    await db.run('DELETE FROM patients WHERE id = ?', [req.params.id]);
    res.redirect('/dashboard');
});

// A. Show the Edit Form
app.get('/edit-patient/:id', async (req, res) => {
    const db = await getDb();
    const patient = await db.get('SELECT * FROM patients WHERE id = ?', [req.params.id]);
    res.render('edit-patient', { patient: patient });
});

// B. Save the Changes (FIXED: Only one version, including notes)
app.post('/edit-patient/:id', async (req, res) => {
    const { full_name, phone, notes } = req.body; 
    const db = await getDb();
    await db.run(
        'UPDATE patients SET full_name = ?, phone = ?, notes = ? WHERE id = ?',
        [full_name, phone, notes, req.params.id]
    );
    res.redirect('/dashboard');
});

// 1. Show Signup Page
app.get('/signup', (req, res) => {
    res.render('signup');
});

// 2. Handle Signup Data
app.post('/signup', async (req, res) => {
    const { username, password, role } = req.body;
    const db = await getDb();

    try {
        await db.run(
            'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
            [username, password, role]
        );
        // After signing up, send them to login
        res.send('Account created! <a href="/">Click here to login</a>');
    } catch (err) {
        // This catches if the username is already taken
        res.send('Username already exists. <a href="/signup">Try a different one</a>');
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Clinic System: http://localhost:${PORT}`));