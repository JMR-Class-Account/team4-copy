const pool = require('../config/db');

async function setVote(discussionId, userId, vote) {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        const { rows: [post] } = await client.query(
            'SELECT author_id FROM discussions WHERE id = $1 FOR UPDATE',
            [discussionId],
        );
        if (!post || post.author_id === userId) {
            await client.query('ROLLBACK');
            return { status: post ? 'self' : 'missing' };
        }
        if (vote === 0) {
            await client.query('DELETE FROM discussion_votes WHERE discussion_id = $1 AND user_id = $2',
                [discussionId, userId]);
        } else {
            await client.query(
                `INSERT INTO discussion_votes (discussion_id, user_id, vote) VALUES ($1, $2, $3)
                 ON CONFLICT (discussion_id, user_id) DO UPDATE SET vote = EXCLUDED.vote`,
                [discussionId, userId, vote],
            );
        }
        const { rows: [result] } = await client.query(
            'SELECT COALESCE(SUM(vote)::integer, 0) AS score FROM discussion_votes WHERE discussion_id = $1',
            [discussionId],
        );
        await client.query('COMMIT');
        return { score: result.score, my_vote: vote };
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
}

module.exports = { setVote };
