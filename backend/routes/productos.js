const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', (req, res) => {
    const query = `
    SELECT p.*, c.nombre AS categoria_nombre 
    FROM productos p 
    LEFT JOIN categorias c ON p.categoria_id = c.id 
    ORDER BY p.nombre
  `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

router.get('/:id', (req, res) => {
    const { id } = req.params;
    const query = `
    SELECT p.*, c.nombre AS categoria_nombre 
    FROM productos p 
    LEFT JOIN categorias c ON p.categoria_id = c.id 
    WHERE p.id = ?
  `;
    db.query(query, [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ error: 'Producto no encontrado' });
        res.json(results[0]);
    });
});

router.post('/', (req, res) => {
    const { sku, nombre, precio, stock, categoria_id } = req.body;

    if (!sku || !nombre || !precio || categoria_id === undefined) {
        return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const query = `
    INSERT INTO productos (sku, nombre, precio, stock, categoria_id) 
    VALUES (?, ?, ?, ?, ?)
  `;

    db.query(query, [sku, nombre, precio, stock || 0, categoria_id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Producto creado', id: result.insertId });
    });
});

module.exports = router;