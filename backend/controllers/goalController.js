const db = require('../config/db');

const createGoal = async (req, res) => {
  try {
    const { subject_name, target_hours, deadline } = req.body;
    const userId = req.user.id;

    if (!subject_name || !target_hours || !deadline) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    let [subjects] = await db.query('SELECT id FROM subjects WHERE user_id = ? AND subject_name = ?', [userId, subject_name]);
    let subjectId;

    if (subjects.length === 0) {
      const [result] = await db.query('INSERT INTO subjects (user_id, subject_name) VALUES (?, ?)', [userId, subject_name]);
      subjectId = result.insertId;
    } else {
      subjectId = subjects[0].id;
    }

    const [result] = await db.query(
      'INSERT INTO goals (user_id, subject_id, target_hours, deadline) VALUES (?, ?, ?, ?)',
      [userId, subjectId, target_hours, deadline]
    );

    res.status(201).json({ message: 'Goal created successfully', goalId: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

const getGoals = async (req, res) => {
  try {
    const userId = req.params.userId;
    if (parseInt(userId) !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const query = `
      SELECT g.id, g.target_hours, g.deadline, g.status, s.subject_name
      FROM goals g
      JOIN subjects s ON g.subject_id = s.id
      WHERE g.user_id = ?
    `;
    const [goals] = await db.query(query, [userId]);
    res.json(goals);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { createGoal, getGoals };
