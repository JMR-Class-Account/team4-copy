const pool = require('../config/db');

const postColumns = `d.*, u.username, COALESCE(u.reputation, 0) AS reputation,
    COALESCE((SELECT SUM(vote)::integer FROM discussion_votes WHERE discussion_id = d.id), 0) AS score,
    COALESCE((SELECT vote FROM discussion_votes WHERE discussion_id = d.id AND user_id = $1), 0) AS my_vote`;

async function problemExists(id) {
    const result = await pool.query('SELECT 1 FROM problems WHERE id = $1', [id]);
    return result.rowCount > 0;
}

async function list(problemId, category, sort, viewerId, before) {
    const order = sort === 'top' ? 'score DESC, d.id DESC' : 'd.id DESC';
    const result = await pool.query(
        `SELECT ${postColumns} FROM discussions d LEFT JOIN users u ON u.id = d.author_id
         WHERE d.problem_id = $2 AND d.category = $3
         ORDER BY ${order} LIMIT 21 OFFSET $4`,
        [viewerId, problemId, category, before],
    );
    return result.rows;
}

async function find(id, viewerId) {
    const result = await pool.query(
        `SELECT ${postColumns} FROM discussions d LEFT JOIN users u ON u.id = d.author_id WHERE d.id = $2`,
        [viewerId, id],
    );
    return result.rows[0];
}

async function create(problemId, authorId, category, title, content) {
    const result = await pool.query(
        `INSERT INTO discussions (problem_id, author_id, category, title, content_md)
         SELECT id, $2, $3, $4, $5 FROM problems WHERE id = $1 RETURNING *`,
        [problemId, authorId, category, title, content],
    );
    return result.rows[0];
}

async function update(id, authorId, changes) {
    const result = await pool.query(
        `UPDATE discussions SET title = COALESCE($3, title), content_md = COALESCE($4, content_md),
         updated_at = CURRENT_TIMESTAMP WHERE id = $1 AND author_id = $2 RETURNING *`,
        [id, authorId, changes.title ?? null, changes.content_md ?? null],
    );
    return result.rows[0];
}

async function remove(id, actorId) {
    const result = await pool.query(
        `DELETE FROM discussions WHERE id = $1 AND
         (author_id = $2 OR EXISTS (SELECT 1 FROM users WHERE id = $2 AND role = 'admin'))`,
        [id, actorId],
    );
    return result.rowCount > 0;
}

async function listReplies(id) {
    const result = await pool.query(
        `SELECT r.*, u.username, COALESCE(u.reputation, 0) AS reputation
         FROM discussion_replies r LEFT JOIN users u ON u.id = r.author_id
         WHERE r.discussion_id = $1 ORDER BY r.id`,
        [id],
    );
    return result.rows;
}

async function createReply(id, actorId, content) {
    const result = await pool.query(
        `INSERT INTO discussion_replies (discussion_id, author_id, content_md)
         SELECT id, $2, $3 FROM discussions WHERE id = $1 RETURNING *`,
        [id, actorId, content],
    );
    return result.rows[0];
}

module.exports = { problemExists, list, find, create, update, remove, listReplies, createReply };
