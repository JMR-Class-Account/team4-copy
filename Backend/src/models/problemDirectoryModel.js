const pool = require('../config/db');

// For a signed-in user, whether they have solved (any accepted submission) or tried each problem.
// Without a user, both are false.
const progressColumns = `
    EXISTS (SELECT 1 FROM submissions s WHERE s.problem_id = p.id AND s.user_id = $1 AND s.status = 'accepted') AS solved,
    EXISTS (SELECT 1 FROM submissions s WHERE s.problem_id = p.id AND s.user_id = $1) AS attempted`;

// Every problem, grouped by language section ("any language" problems first), then oldest first.
async function list(userId = null) {
    const { rows } = await pool.query(
        `SELECT p.id, p.title, p.difficulty, p.language, ${progressColumns}
         FROM problems p
         ORDER BY p.language NULLS FIRST, p.id
         LIMIT 500`,
        [userId],
    );
    return rows;
}

async function find(id, userId = null) {
    const { rows } = await pool.query(
        `SELECT p.id, p.title, p.difficulty, p.description_md, p.language, p.starter_code, p.time_limit_ms, ${progressColumns}
         FROM problems p WHERE p.id = $2`,
        [userId, id],
    );
    return rows[0];
}

module.exports = { list, find };
