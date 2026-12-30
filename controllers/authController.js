// Hanterar registrering och inloggning
const bcrypt = require('bcrypt');
const User = require('../models/userModel');

// POST /register
async function register(request, reply) {
    const { username, password } = request.body;

    // Kontrollera att användarnamnet inte redan finns
    const existing = await User.findByUsername(username);
    if (existing) {
        return reply.code(409).send({ error: 'Användarnamnet är upptaget' });
    }

    // Hasha lösenordet innan det sparas (10 = antal saltrundor)
    const hashedPassword = await bcrypt.hash(password, 10);
    const id = await User.create(username, hashedPassword);

    return reply.code(201).send({ message: 'Användaren har skapats', id, username });
}

// POST /login
async function login(request, reply) {
    const { username, password } = request.body;

    // Hämta användaren och jämför lösenordet med hashen i databasen
    const user = await User.findByUsername(username);
    const passwordOk = user && await bcrypt.compare(password, user.password);

    // Samma felmeddelande oavsett om användaren eller lösenordet är fel
    if (!passwordOk) {
        return reply.code(401).send({ error: 'Fel användarnamn eller lösenord' });
    }

    // Skapa en JWT-token som gäller i 8 timmar (en arbetsdag)
    const token = await reply.jwtSign({ id: user.id, username: user.username }, { expiresIn: '8h' });

    return { message: 'Inloggningen lyckades', token, username: user.username };
}

module.exports = { register, login };