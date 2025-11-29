const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', (req, res) => {
    const query = `
    SELECT m.*, p.nombre AS producto_nombre, p.sku 
    FROM movimientos m 
    JOIN productos p ON m.producto_id = p.id 
    ORDER BY m.fecha DESC
  `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

router.get('/:id', (req, res) => {
    const { id } = req.params;
    const query = `
    SELECT m.*, p.nombre AS producto_nombre 
    FROM movimientos m 
    JOIN productos p ON m.producto_id = p.id 
    WHERE m.id = ?
  `;
    db.query(query, [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ error: 'Movimiento no encontrado' });
        res.json(results[0]);
    });
});

router.post('/', (req, res) => {
    const { producto_id, tipo, cantidad } = req.body;

    if (!producto_id || !tipo || !cantidad) {
        return res.status(400).json({ error: 'Faltan datos obligatorios' });
    }

    if (!['entrada', 'salida'].includes(tipo)) {
        return res.status(400).json({ error: 'Tipo debe ser "entrada" o "salida"' });
    }

    if (cantidad <= 0) {
        return res.status(400).json({ error: 'La cantidad debe ser mayor a 0' });
    }

    db.query(
        'INSERT INTO movimientos (producto_id, tipo, cantidad) VALUES (?, ?, ?)',
        [producto_id, tipo, cantidad],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });

            const operador = tipo === 'entrada' ? '+' : '-';
            db.query(
                `UPDATE productos SET stock = stock ${operador} ? WHERE id = ?`,
                [cantidad, producto_id],
                (err2) => {
                    if (err2) return res.status(500).json({ error: err2.message });
                    res.status(201).json({ message: 'Movimiento registrado y stock actualizado', id: result.insertId });
                }
            );
        }
    );
});

module.exports = router;