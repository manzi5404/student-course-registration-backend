const express = require("express");
const db = require("./db");

const app = express();
app.use(express.json());

// REGISTER STUDENT
app.post("/students", (req, res) => {
  const { name, email, phone } = req.body;
  const sql = "INSERT INTO students (name, email, phone) VALUES (?, ?, ?)";
  db.query(sql, [name, email, phone], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student registered" });
  });
});

// LIST STUDENTS
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// ENROLL STUDENT
app.post("/enrollments", (req, res) => {
  const { student_id, course_id } = req.body;
  const sql = `
    INSERT INTO enrollments (student_id, course_id, enrollment_date)
    VALUES (?, ?, CURDATE())
  `;
  db.query(sql, [student_id, course_id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student enrolled" });
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
// UPDATE STUDENT
app.put("/students/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, phone } = req.body;
  const sql = "UPDATE students SET name=?, email=?, phone=? WHERE id=?";
  db.query(sql, [name, email, phone, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student updated" });
  });
});
// DELETE STUDENT
app.delete("/students/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM students WHERE id=?";
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student deleted" });
  });
});
