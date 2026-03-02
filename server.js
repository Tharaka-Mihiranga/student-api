const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Serve HTML files
app.use(express.static('public'));

// MySQL Connection (XAMPP)
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'university_db'
});

// Connect to MySQL
db.connect(err => {
    if (err) {
        console.log("Database Error:", err);
    } else {
        console.log("MySQL Connected");
    }
});

// Search student by ID
app.get("/student/:id", (req, res) => {
    const id = req.params.id;

    const sql = "SELECT * FROM students WHERE id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) {
            res.send(err);
        } else {
            res.json(result);
        }
    });
});

// Get all students
app.get('/students', (req, res) => {
    db.query("SELECT * FROM students", (err, result) => {
        if (err) {
            res.status(500).json(err);
            return;
        }
        res.json(result);
    });
});

// Add student
app.post('/students', (req, res) => {
    const { name, email, course } = req.body;

    db.query(
        "INSERT INTO students (name,email,course) VALUES (?,?,?)",
        [name, email, course],
        () => {
            res.json({ message: "Student Added" });
        }
    );
});

// Update student
app.put('/students/:id', (req, res) => {
    const { name, email, course } = req.body;

    db.query(
        "UPDATE students SET name=?, email=?, course=? WHERE id=?",
        [name, email, course, req.params.id],
        () => {
            res.json({ message: "Student Updated" });
        }
    );
});

// Delete student
app.delete('/students/:id', (req, res) => {
    db.query(
        "DELETE FROM students WHERE id=?",
        [req.params.id],
        () => {
            res.json({ message: "Student Deleted" });
        }
    );
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});