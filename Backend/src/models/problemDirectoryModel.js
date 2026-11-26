const pool = require('../config/db');

async function list() {
    const { rows } = await pool.query('SELECT id, title, difficulty FROM problems ORDER BY id LIMIT 100');
    return rows;
}

async function find(id) {
    const { rows } = await pool.query('SELECT id, title, difficulty, description_md FROM problems WHERE id = $1', [id]);
    return rows[0];
}

module.exports = { list, find };
