const pool = require('../config/db');

// The problem's time limit and required language (null = any), or undefined if there is no such problem.
async function findProblemLimits(problemId) {
    const { rows } = await pool.query('SELECT id, time_limit_ms, language FROM problems WHERE id = $1', [problemId]);
    return rows[0];
}

// Tests in order. Pass samplesOnly to get just the ones students may see.
async function list(problemId, { samplesOnly = false } = {}) {
    const { rows } = await pool.query(
        `SELECT id, position, input, expected_output, is_sample
         FROM problem_test_cases
         WHERE problem_id = $1 AND ($2::boolean = FALSE OR is_sample)
         ORDER BY position`,
        [problemId, samplesOnly],
    );
    return rows;
}

module.exports = { findProblemLimits, list };
