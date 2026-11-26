const { Router } = require('express');
const requireAuth = require('../middleware/Auth');
const controller = require('../controllers/discussionsController');

const router = Router();
const id = controller.checkId('discussionId');
router.get('/:discussionId', id, requireAuth.optionalAuth, controller.get);
router.patch('/:discussionId', requireAuth, id, controller.update);
router.delete('/:discussionId', requireAuth, id, controller.remove);
router.post('/:discussionId/replies', requireAuth, id, controller.reply);
router.put('/:discussionId/vote', requireAuth, id, controller.vote);
module.exports = router;
