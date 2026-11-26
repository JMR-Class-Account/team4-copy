const pool = require('../config/db');
const { sessionLifetimeHours } = require('../config/usersConfig');

const publicColumns = 'id, username, email, reputation, created_at';

async function createUser(username, email, passwordHash) {
    const result = await pool.query(
        `INSERT INTO users (username, email, password_hash)
         VALUES ($1, $2, $3)
         ON CONFLICT DO NOTHING
         RETURNING ${publicColumns}`,
        [username, email, passwordHash],
    );

    return result.rows[0];
}

async function findCredentialsByEmail(email) {
    const result = await pool.query(
        'SELECT id, password_hash FROM users WHERE email = $1',
        [email],
    );

    return result.rows[0];
}

async function createSession(userId, tokenHash) {
    const result = await pool.query(
        `INSERT INTO user_sessions (token_hash, user_id, expires_at)
         SELECT $1, id, CURRENT_TIMESTAMP + $3 * INTERVAL '1 hour'
         FROM users
         WHERE id = $2
         RETURNING expires_at`,
        [tokenHash, userId, sessionLifetimeHours],
    );

    return result.rows[0];
}

async function findUserBySession(tokenHash) {
    const result = await pool.query(
        `SELECT users.id, users.username, users.email, users.reputation, users.created_at, users.role
         FROM user_sessions
         JOIN users ON users.id = user_sessions.user_id
         WHERE user_sessions.token_hash = $1
           AND user_sessions.expires_at > CURRENT_TIMESTAMP`,
        [tokenHash],
    );

    return result.rows[0];
}

async function deleteSession(tokenHash) {
    await pool.query('DELETE FROM user_sessions WHERE token_hash = $1', [tokenHash]);
}

module.exports = {
    createUser,
    findCredentialsByEmail,
    createSession,
    findUserBySession,
    deleteSession,
};
