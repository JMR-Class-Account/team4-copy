const users = require('../models/usersModel');
const { minPasswordLength, maxPasswordLength } = require('../config/usersConfig');
const {
    hashPassword,
    verifyPassword,
    createSessionToken,
    hashSessionToken,
} = require('../services/userCredentials');

function readText(value) {
    return typeof value === 'string' ? value.trim() : '';
}

function isValidEmail(email) {
    return email.length <= 320 && /^[^\s@\x00-\x1f]+@[^\s@\x00-\x1f]+\.[^\s@\x00-\x1f]+$/.test(email);
}

async function register(req, res) {
    const username = readText(req.body?.username);
    const email = readText(req.body?.email);
    const password = req.body?.password;
    const passwordLength = typeof password === 'string' ? Array.from(password).length : 0;

    if (!/^[A-Za-z0-9_]{3,50}$/.test(username)) {
        return res.status(400).json({ error: 'Username must be 3–50 letters, digits, or underscores.' });
    }
    if (!isValidEmail(email)) {
        return res.status(400).json({ error: 'Enter a valid email address.' });
    }
    if (passwordLength < minPasswordLength || passwordLength > maxPasswordLength) {
        return res.status(400).json({
            error: `Password must be ${minPasswordLength}–${maxPasswordLength} characters.`,
        });
    }

    const user = await users.createUser(username, email, await hashPassword(password));
    if (!user) {
        return res.status(409).json({ error: 'Username or email already in use.' });
    }

    return res.status(201).json({ user });
}

async function login(req, res) {
    const email = readText(req.body?.email);
    const password = req.body?.password;
    if (!isValidEmail(email) || typeof password !== 'string' || !password ||
        Array.from(password).length > maxPasswordLength) {
        return res.status(400).json({ error: 'Enter a valid email address and password.' });
    }

    const credentials = await users.findCredentialsByEmail(email);
    const passwordMatches = await verifyPassword(password, credentials?.password_hash);
    if (!credentials || !passwordMatches) {
        return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = createSessionToken();
    const session = await users.createSession(credentials.id, hashSessionToken(token));
    if (!session) {
        return res.status(401).json({ error: 'Invalid email or password.' });
    }

    return res.json({ token, expires_at: session.expires_at });
}

function getCurrentUser(req, res) {
    return res.json({ user: req.user });
}

async function logout(req, res) {
    await users.deleteSession(req.sessionTokenHash);
    return res.status(204).end();
}

module.exports = { register, login, getCurrentUser, logout };
