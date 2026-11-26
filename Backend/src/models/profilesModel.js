const pool = require('../config/db');

async function find(id) {
    const { rows } = await pool.query(
        `SELECT id, username, reputation,
           (SELECT COUNT(DISTINCT problem_id)::integer FROM submissions
            WHERE user_id = users.id AND status = 'accepted') AS problems_solved
         FROM users WHERE id = $1`, [id],
    );
    return rows[0];
}

async function recentActivity(id) {
    const [submissions, posts] = await Promise.all([
        pool.query(
            `SELECT s.id, s.problem_id, p.title, s.language, s.status, s.created_at
             FROM submissions s JOIN problems p ON p.id = s.problem_id
             WHERE s.user_id = $1 ORDER BY s.created_at DESC, s.id DESC LIMIT 5`, [id],
        ),
        pool.query(
            `SELECT id, problem_id, title, category, created_at FROM discussions
             WHERE author_id = $1 ORDER BY created_at DESC, id DESC LIMIT 5`, [id],
        ),
    ]);
    return { recent_submissions: submissions.rows, recent_posts: posts.rows };
}

async function updateUsername(id, username) {
    const { rows } = await pool.query(
        'UPDATE users SET username = $2 WHERE id = $1 RETURNING id, username',
        [id, username],
    );
    return rows[0];
}

module.exports = { find, recentActivity, updateUsername };
