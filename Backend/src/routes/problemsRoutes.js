const { Router } = require('express');
const requireAuth = require('../middleware/Auth');
const discussions = require('../controllers/discussionsController');
const problems = require('../models/problemDirectoryModel');

const router = Router();
const id = discussions.checkId('problemId');

router.get('/:problemId/discussions', id, requireAuth.optionalAuth, discussions.list);
router.post('/:problemId/discussions', requireAuth, id, discussions.create);

// Read-only entry points for the discussion UI until the Practice Arena is integrated.
router.get('/', async (req, res) => res.json({ problems: await problems.list() }));
router.get('/:problemId', id, async (req, res) => {
    const problem = await problems.find(req.params.problemId);
    if (!problem) return res.status(404).json({ error: 'Problem not found.' });
    res.json({ problem });
});

module.exports = router;
