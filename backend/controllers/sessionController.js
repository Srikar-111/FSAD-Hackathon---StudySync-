const db = require('../config/db');

const scheduleSession = async (req, res) => {
  try {
    const { subject_name, planned_date, planned_hours } = req.body;
    const userId = req.user.id;

    if (!subject_name || !planned_date || !planned_hours) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    let [subjects] = await db.query('SELECT id FROM subjects WHERE user_id = ? AND subject_name = ?', [userId, subject_name]);
    if (subjects.length === 0) {
      return res.status(400).json({ error: 'Subject not found. Create a goal first.' });
    }
    const subjectId = subjects[0].id;

    const [result] = await db.query(
      'INSERT INTO study_sessions (user_id, subject_id, planned_date, planned_hours) VALUES (?, ?, ?, ?)',
      [userId, subjectId, planned_date, planned_hours]
    );

    res.status(201).json({ message: 'Session scheduled successfully', sessionId: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

const logSession = async (req, res) => {
  try {
    const { sessionId, actual_hours, notes } = req.body;
    const userId = req.user.id;

    if (!sessionId || actual_hours === undefined) {
      return res.status(400).json({ error: 'Session ID and actual hours are required' });
    }

    const [sessions] = await db.query('SELECT * FROM study_sessions WHERE id = ? AND user_id = ?', [sessionId, userId]);
    if (sessions.length === 0) {
      return res.status(404).json({ error: 'Session not found' });
    }

    await db.query(
      'UPDATE study_sessions SET actual_hours = ?, notes = ?, status = ? WHERE id = ?',
      [actual_hours, notes, 'Completed', sessionId]
    );

    res.json({ message: 'Session logged successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

const getSessions = async (req, res) => {
  try {
    const userId = req.user.id;
    const [sessions] = await db.query(`
      SELECT s.*, sub.subject_name 
      FROM study_sessions s 
      JOIN subjects sub ON s.subject_id = sub.id 
      WHERE s.user_id = ?
    `, [userId]);
    res.json(sessions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { scheduleSession, logSession, getSessions };
