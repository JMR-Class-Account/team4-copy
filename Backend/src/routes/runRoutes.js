const { Router } = require('express');
const requireAuth = require('../middleware/Auth');
const { languages, runCode } = require('../controllers/runController');

const router = Router();

router.get('/languages', languages); // languages the editor's picker can offer
router.post('/', requireAuth, runCode); // Run button: run code once, nothing saved

module.exports = router;
