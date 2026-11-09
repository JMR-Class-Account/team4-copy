const { findUserBySession } = require('../models/usersModel');
const { hashSessionToken } = require('../services/userCredentials');

async function requireAuth(req, res, next) {
    const authorization = req.get('Authorization') || '';
    const match = /^Bearer +([A-Za-z0-9_-]{43})$/i.exec(authorization);

    if (match) {
        const tokenHash = hashSessionToken(match[1]);
        const user = await findUserBySession(tokenHash);

        if (user) {
            req.user = user;
            req.sessionTokenHash = tokenHash;
            return next();
        }
    }

    res.set('WWW-Authenticate', 'Bearer');
    return res.status(401).json({ error: 'A valid session token is required.' });
}

module.exports = requireAuth;
