const { createHash, randomBytes, scrypt, timingSafeEqual } = require('node:crypto');
const { promisify } = require('node:util');

const deriveKey = promisify(scrypt);
const scryptOptions = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };
const keyLength = 64;

// Do the same password work when an account does not exist.
const dummyPasswordHash = `scrypt:${'00'.repeat(16)}:${'00'.repeat(keyLength)}`;

async function hashPassword(password) {
    const salt = randomBytes(16);
    const key = await deriveKey(password, salt, keyLength, scryptOptions);
    return `scrypt:${salt.toString('hex')}:${key.toString('hex')}`;
}

async function verifyPassword(password, passwordHash) {
    const match = /^scrypt:([0-9a-f]{32}):([0-9a-f]{128})$/.exec(passwordHash || '');
    const [, salt, expectedKey] = match || dummyPasswordHash.split(':');
    const key = await deriveKey(password, Buffer.from(salt, 'hex'), keyLength, scryptOptions);
    return timingSafeEqual(key, Buffer.from(expectedKey, 'hex')) && Boolean(match);
}

function createSessionToken() {
    return randomBytes(32).toString('base64url');
}

function hashSessionToken(token) {
    return createHash('sha256').update(token).digest('hex');
}

module.exports = { hashPassword, verifyPassword, createSessionToken, hashSessionToken };
