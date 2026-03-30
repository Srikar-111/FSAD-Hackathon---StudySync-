const express = require('express');
const router = express.Router();
const { scheduleSession, logSession, getSessions } = require('../controllers/sessionController');
const authenticateToken = require('../middleware/authMiddleware');

router.get('/', authenticateToken, getSessions);
router.post('/schedule', authenticateToken, scheduleSession);
router.post('/log', authenticateToken, logSession);

module.exports = router;
