//draft/default needed
const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/Auth');
const requireAdmin = require('../middleware/requireAdmin');
const
{
  competitionId,
  getCompetition,
  createCompetition,
  updateCompetition,
  deleteCompetition,
} = require('../controllers/coursesController');

router.get('/', listCompetitions);
router.get('/:competitionId', getCompetition);
router.post('/', requireAuth, requireAdmin, createCompetition);
router.patch('/:competitionId', requireAuth, requireAdmin, updateCompetition);

router.post
(
  '/:competitionId/registrations',
  requireAuth,
  registerForCompetition
);

router.get('/:competitionId/leaderboard', getLeaderboard);

//this is more of a skeleton atm, change when needed (it prob will)