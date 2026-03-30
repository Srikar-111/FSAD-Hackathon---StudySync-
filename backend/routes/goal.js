const express = require('express');
const router = express.Router();
const { createGoal, getGoals } = require('../controllers/goalController');
const authenticateToken = require('../middleware/authMiddleware');

router.post('/', authenticateToken, createGoal);
router.get('/:userId', authenticateToken, getGoals);

module.exports = router;
