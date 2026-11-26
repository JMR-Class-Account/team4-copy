const pool = require('../config/db');

async function listForUser(userId) {
    const { rows } = await pool.query(
        `SELECT b.name, b.description, ub.awarded_at
         FROM user_badges ub JOIN badges b ON b.id = ub.badge_id
         WHERE ub.user_id = $1 ORDER BY ub.awarded_at, b.id`,
        [userId],
    );
    return rows;
}

module.exports = { listForUser };
