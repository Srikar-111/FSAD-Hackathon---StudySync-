const express = require('express');
const router = express.Router();
const { updateSettings, getSettings } = require('../controllers/settingsController');
const authenticateToken = require('../middleware/authMiddleware');

router.put('/', authenticateToken, updateSettings);
router.get('/:userId', authenticateToken, getSettings);

module.exports = router;
