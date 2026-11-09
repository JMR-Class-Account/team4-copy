const { Router } = require('express');
const requireAuth = require('../middleware/Auth');
const { register, login, getCurrentUser, logout } = require('../controllers/usersController');

const router = Router();

router.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
});

router.post('/register', register);
router.post('/login', login);
router.get('/me', requireAuth, getCurrentUser);
router.post('/logout', requireAuth, logout);

module.exports = router;
