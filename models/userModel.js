// Hämtar db anslutning
const db = require('../db');

// Hämtar en användare med användarnamn
async function findByUsername(username) {
    const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
    return rows[0];
}

// Skapa ny användare med hashat lösenord
async function create(username, hashedPassword) {
    const [result] = await db.query(
        'INSERT INTO users (username, password) VALUES (?, ?)',
        [username, hashedPassword]
    );
    return result.insertId;
}

module.exports = { findByUsername, create };