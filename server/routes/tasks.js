const express = require("express");
const router = express.Router();
const db = require("../db");

// Obtener todas las tareas
router.get("/", (req, res) => {
  db.query("SELECT * FROM tasks", (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(results);
  });
});

// Crear tarea
router.post("/", (req, res) => {
  const { title, status, project_id, user_id } = req.body;
  const sql = "INSERT INTO tasks (title, status, project_id, user_id) VALUES (?, ?, ?, ?)";

  db.query(sql, [title, status, project_id, user_id], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: "Tarea creada", id: result.insertId });
  });
});

// Actualizar tarea
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { title, status, project_id, user_id } = req.body;
  const sql = "UPDATE tasks SET title = ?, status = ?, project_id = ?, user_id = ? WHERE id = ?";

  db.query(sql, [title, status, project_id, user_id, id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: "Tarea actualizada" });
  });
});

// Eliminar tarea
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM tasks WHERE id = ?", [id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: "Tarea eliminada" });
  });
});

module.exports = router;