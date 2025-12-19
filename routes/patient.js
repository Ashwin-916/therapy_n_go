const express = require("express");
const router = express.Router();
const db = require("../db");
const cache = require("../cache");

/* Add Patient */
router.post("/", (req, res) => {
    const { id, name, disease, notes } = req.body;

    db.run(
        `INSERT INTO patients VALUES (?, ?, ?, ?, ?)`,
        [id, name, disease, notes, new Date().toLocaleString()],
        (err) => {
            if (err) return res.status(500).json(err);

            cache.setPatient(id, req.body);
            res.json({ message: "Patient stored successfully" });
        }
    );
});

/* Get All Patients */
router.get("/", (req, res) => {
    db.all(`SELECT * FROM patients`, (err, rows) => {
        if (err) return res.status(500).json(err);

        rows.forEach(p => cache.setPatient(p.id, p));
        res.json(rows);
    });
});

/* Get Patient by ID */
router.get("/:id", (req, res) => {
    const cached = cache.getPatient(req.params.id);
    if (cached) return res.json(cached);

    db.get(
        `SELECT * FROM patients WHERE id = ?`,
        [req.params.id],
        (err, row) => {
            if (!row) return res.status(404).json({ message: "Not found" });
            cache.setPatient(row.id, row);
            res.json(row);
        }
    );
});

module.exports = router;
