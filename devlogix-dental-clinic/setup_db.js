const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

(async () => {
    const db = await open({
        filename: './dental_clinic.db',
        driver: sqlite3.Database
    });

    // 1. Create Both Tables
    // We must create 'patients' before we can set its sequence
    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE,
            password TEXT,
            role TEXT
        );

        CREATE TABLE IF NOT EXISTS patients (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL,
            phone TEXT,
            notes TEXT,
            last_visit DATE DEFAULT CURRENT_TIMESTAMP
        );
    `);

    // 2. Set the starting ID to 100100
    // This now works because the 'patients' table exists above
    await db.exec("INSERT OR REPLACE INTO sqlite_sequence (name, seq) VALUES ('patients', 100099)");

    // 3. Add Default Doctor (dr_smith)
    await db.run(
        'INSERT OR IGNORE INTO users (username, password, role) VALUES (?, ?, ?)',
        ['dr_smith', 'tooth123', 'Stay']
    );

    console.log("------------------------------------------");
    console.log("✅ Database Initialized Successfully!");
    console.log("✅ Table 'users' created.");
    console.log("✅ Table 'patients' created (Starting ID: 100100).");
    console.log("✅ Default login: dr_smith / tooth123");
    console.log("------------------------------------------");
})();