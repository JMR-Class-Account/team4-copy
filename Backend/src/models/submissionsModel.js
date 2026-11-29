const pool = require('../config/db');

const summaryColumns = `id, problem_id, language, status, tests_passed, tests_total,
    execution_time_ms, created_at`;

async function create({ userId, problemId, language, source, status, testsPassed, testsTotal, timeMs, errorOutput }) {
    const { rows } = await pool.query(
        `INSERT INTO submissions
            (user_id, problem_id, language, source_code, status, tests_passed, tests_total, execution_time_ms, error_output)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         RETURNING ${summaryColumns}`,
        [userId, problemId, language, source, status, testsPassed, testsTotal, timeMs, errorOutput],
    );
    return rows[0];
}

// A user's attempts on one problem, newest first, without the code.
async function listForUser(userId, problemId) {
    const { rows } = await pool.query(
        `SELECT ${summaryColumns} FROM submissions
         WHERE user_id = $1 AND problem_id = $2
         ORDER BY created_at DESC, id DESC LIMIT 50`,
        [userId, problemId],
    );
    return rows;
}

// One submission with its code, including who owns it (for the permission check).
async function find(id) {
    const { rows } = await pool.query(
        `SELECT ${summaryColumns}, user_id, source_code, error_output FROM submissions WHERE id = $1`,
        [id],
    );
    return rows[0];
}

module.exports = { create, listForUser, find };
