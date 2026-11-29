const { Router } = require('express');
const requireAuth = require('../middleware/Auth');
const discussions = require('../controllers/discussionsController');
const problems = require('../models/problemDirectoryModel');
const testCases = require('../models/testCasesModel');
const submissions = require('../controllers/submissionsController');

const router = Router();
const id = discussions.checkId('problemId');

router.get('/:problemId/discussions', id, requireAuth.optionalAuth, discussions.list);
router.post('/:problemId/discussions', requireAuth, id, discussions.create);

// Practice Arena grading.
router.post('/:problemId/run', requireAuth, id, submissions.runSamples); // Run: sample tests only, not saved
router.post('/:problemId/submissions', requireAuth, id, submissions.submit); // Submit: all tests, saved
router.get('/:problemId/submissions/me', requireAuth, id, submissions.listMine); // my attempts

// Problem list and details. Signed-in users also get `solved` and `attempted` for each problem.
router.get('/', requireAuth.optionalAuth, async (req, res) => res.json({ problems: await problems.list(req.user?.id) }));
router.get('/:problemId', id, requireAuth.optionalAuth, async (req, res) => {
    const problem = await problems.find(req.params.problemId, req.user?.id);
    if (!problem) return res.status(404).json({ error: 'Problem not found.' });
    const samples = await testCases.list(problem.id, { samplesOnly: true });
    res.json({ problem: { ...problem, samples: samples.map(({ input, expected_output }) => ({ input, expected_output })) } });
});

module.exports = router;
