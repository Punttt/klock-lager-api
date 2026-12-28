// Hämtar db anslutning
const db = require('../db');

// Hämtar alla produkter
async function getAll() {
    const [rows] = await db.query('SELECT * FROM products');
    return rows;
}

// Hämtar en specifik produkt med givet id
async function getById(id) {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
}

// POST - lägg till produkt
async function create(name, brand, description, price, quantity, image_url, category_id) {
    const [result] = await db.query(
        'INSERT INTO products (name, brand, description, price, quantity, image_url, category_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [name, brand, description, price, quantity, image_url, category_id]
    );
    return result.insertId;
}

// PUT - uppdatera befintlig produkt
async function update(id, name, brand, description, price, quantity, image_url, category_id) {
    const [result] = await db.query(
        'UPDATE products SET name = ?, brand = ?, description = ?, price = ?, quantity = ?, image_url = ?, category_id = ? WHERE id = ?',
        [name, brand, description, price, quantity, image_url, category_id, id]
    );
    return result.affectedRows;
}

// PATCH - uppdatera endast lagersaldot
async function updateQuantity(id, quantity) {
    const [result] = await db.query(
        'UPDATE products SET quantity = ? WHERE id = ?',
        [quantity, id]
    );
    return result.affectedRows;
}

// DELETE - ta bort produkt med angivet id
async function remove(id) {
    const [result] = await db.query('DELETE FROM products WHERE id = ?', [id]);
    return result.affectedRows;
}

module.exports = { getAll, getById, create, update, updateQuantity, remove };