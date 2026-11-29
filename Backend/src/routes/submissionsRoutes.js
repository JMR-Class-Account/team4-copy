const { Router } = require('express');
const requireAuth = require('../middleware/Auth');
const { checkId } = require('../controllers/discussionsController');
const submissions = require('../controllers/submissionsController');

const router = Router();

router.get('/:submissionId', requireAuth, checkId('submissionId'), submissions.get); // one result with its code

module.exports = router;
