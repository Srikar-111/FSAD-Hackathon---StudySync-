const db = require('../config/db');

const updateSettings = async (req, res) => {
  try {
    const userId = req.user.id;
    const { reminder_time, weekly_summary_enabled } = req.body;

    await db.query(
      'UPDATE users SET reminder_time = ?, weekly_summary_enabled = ? WHERE id = ?',
      [reminder_time, weekly_summary_enabled, userId]
    );
    res.json({ message: 'Settings updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

const getSettings = async (req, res) => {
  try {
    const userId = req.params.userId;
    if (parseInt(userId) !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    
    const [users] = await db.query('SELECT reminder_time, weekly_summary_enabled FROM users WHERE id = ?', [userId]);
    if (users.length === 0) return res.status(404).json({ error: 'User not found' });
    res.json(users[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { updateSettings, getSettings };
