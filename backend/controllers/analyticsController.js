const db = require('../config/db');

const getAnalytics = async (req, res) => {
  try {
    const userId = req.params.userId;
    if (parseInt(userId) !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const [subjectDist] = await db.query(`
      SELECT s.subject_name, SUM(ss.actual_hours) as total_hours
      FROM study_sessions ss
      JOIN subjects s ON ss.subject_id = s.id
      WHERE ss.user_id = ? AND ss.status = 'Completed'
      GROUP BY s.subject_name
    `, [userId]);

    const [goalsData] = await db.query(`
      SELECT s.subject_name, g.target_hours, SUM(IFNULL(ss.actual_hours, 0)) as actual_hours
      FROM goals g
      JOIN subjects s ON g.subject_id = s.id
      LEFT JOIN study_sessions ss ON ss.subject_id = g.subject_id AND ss.user_id = g.user_id AND ss.status = 'Completed'
      WHERE g.user_id = ?
      GROUP BY g.id
    `, [userId]);

    const [dailyTrend] = await db.query(`
      SELECT DATE_FORMAT(planned_date, '%Y-%m-%d') as date, SUM(planned_hours) as planned, SUM(actual_hours) as actual
      FROM study_sessions
      WHERE user_id = ? AND status = 'Completed'
      GROUP BY planned_date
      ORDER BY planned_date ASC LIMIT 7
    `, [userId]);

    res.json({ subjectDist, goalsData, dailyTrend });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getAnalytics };
