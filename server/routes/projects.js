const express = require("express");
const router = express.Router();
const db = require("../db");

// Obtener todos los proyectos
router.get("/", (req, res) => {
  db.query("SELECT * FROM projects", (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(results);
  });
});

// Crear proyecto
router.post("/", (req, res) => {
  const { name, description, status } = req.body;
  const sql = "INSERT INTO projects (name, description, status) VALUES (?, ?, ?)";

  db.query(sql, [name, description, status], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: "Proyecto creado", id: result.insertId });
  });
});

// Actualizar proyecto
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, description, status } = req.body;
  const sql = "UPDATE projects SET name = ?, description = ?, status = ? WHERE id = ?";

  db.query(sql, [name, description, status, id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: "Proyecto actualizado" });
  });
});

// Eliminar proyecto
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM projects WHERE id = ?", [id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: "Proyecto eliminado" });
  });
});

module.exports = router;