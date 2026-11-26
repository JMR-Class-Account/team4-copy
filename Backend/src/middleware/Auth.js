const { findUserBySession } = require('../models/usersModel');
const { hashSessionToken } = require('../services/userCredentials');

async function readSession(req) {
    const authorization = req.get('Authorization') || '';
    const match = /^Bearer +([A-Za-z0-9_-]{43})$/i.exec(authorization);

    if (match) {
        const tokenHash = hashSessionToken(match[1]);
        const user = await findUserBySession(tokenHash);

        if (user) {
            req.user = user;
            req.sessionTokenHash = tokenHash;
            return user;
        }
    }

}

async function optionalAuth(req, res, next) {
    if (req.get('Authorization')) res.set('Cache-Control', 'no-store');
    await readSession(req);
    next();
}

async function requireAuth(req, res, next) {
    if (await readSession(req)) return next();
    res.set('WWW-Authenticate', 'Bearer');
    return res.status(401).json({ error: 'A valid session token is required.' });
}

module.exports = requireAuth;

module.exports.optionalAuth = optionalAuth;
