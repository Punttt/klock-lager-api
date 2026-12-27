// Hämtar db anslutning
const db = require('../db');

// Hämtar alla kategorier
async function getAll() {
    const [rows] = await db.query('SELECT * FROM categories');
    return rows;
}

// Hämtar en specifik kategori med givet id
async function getById(id) {
    const [rows] = await db.query('SELECT * FROM categories WHERE id = ?', [id]);
    return rows[0];
}

// POST - lägg till kategori
async function create(name, description) {
    const [result] = await db.query(
        'INSERT INTO categories (name, description) VALUES (?, ?)',
        [name, description]
    );
    return result.insertId; // ID:t som databasen gav den nya kategorin
}

// PUT - uppdatera befintlig kategori
async function update(id, name, description) {
    const [result] = await db.query(
        'UPDATE categories SET name = ?, description = ? WHERE id = ?',
        [name, description, id]
    );
    return result.affectedRows; // 0 om ingen kategori med angivet id finns
}

// DELETE - ta bort kategori med angivet id
async function remove(id) {
    const [result] = await db.query(
        'DELETE FROM categories WHERE id = ?', [id]
    );
    return result.affectedRows; // 0 om ingen kategori med angivet id finns
}

module.exports = { getAll, getById, create, update, remove };