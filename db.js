const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./aac.db", (err) => {
    if (err) console.error(err);
    else console.log("✅ SQLite Database Connected");
});

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS patients (
            id TEXT PRIMARY KEY,
            name TEXT,
            disease TEXT,
            notes TEXT,
            dateAdded TEXT
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS medical_reports (
            report_id INTEGER PRIMARY KEY AUTOINCREMENT,
            patient_id TEXT,
            report_type TEXT,
            data TEXT,
            created_at TEXT
        )
    `);
});

module.exports = db;
