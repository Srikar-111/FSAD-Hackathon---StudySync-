const cron = require('node-cron');
const db = require('../config/db');

const sendEmail = (to, subject, text) => {
  console.log(`\n============================`);
  console.log(`[EMAIL SENT] To: ${to} | Subject: ${subject}`);
  console.log(`Body: ${text}`);
  console.log(`============================\n`);
};

const startCronJobs = () => {
  cron.schedule('0 * * * *', async () => {
    try {
      const currentHour = new Date().getHours();
      const fetchTime = `${currentHour.toString().padStart(2, '0')}:00:00`;
      
      const [users] = await db.query('SELECT id, email, name FROM users WHERE reminder_time = ?', [fetchTime]);
      
      for (const user of users) {
        const dateStr = new Date().toISOString().split('T')[0];
        const [sessions] = await db.query('SELECT id FROM study_sessions WHERE user_id = ? AND planned_date = ?', [user.id, dateStr]);
        
        if (sessions.length > 0) {
          sendEmail(user.email, 'StudySync Daily Reminder', `Hi ${user.name}, you have ${sessions.length} study sessions planned for today. Good luck!`);
        }
      }
    } catch (error) {
      console.error('Error in daily cron:', error);
    }
  });

  cron.schedule('0 18 * * 0', async () => {
    try {
      const [users] = await db.query('SELECT id, email, name FROM users WHERE weekly_summary_enabled = 1');
      
      const pastWeek = new Date();
      pastWeek.setDate(pastWeek.getDate() - 7);
      const dateStr = pastWeek.toISOString().split('T')[0];

      for (const user of users) {
        const [sessions] = await db.query('SELECT SUM(planned_hours) as p, SUM(actual_hours) as a FROM study_sessions WHERE user_id = ? AND planned_date >= ?', [user.id, dateStr]);
        
        const planned = sessions[0]?.p || 0;
        const actual = sessions[0]?.a || 0;
        const score = planned > 0 ? ((actual / planned) * 100).toFixed(1) : 0;

        sendEmail(user.email, 'StudySync Weekly Summary', `Hi ${user.name}, this week you planned ${planned} hours and actually studied for ${actual} hours. Productivity Score: ${score}%`);
      }
    } catch (error) {
      console.error('Error in weekly cron:', error);
    }
  });
  
  console.log('Cron jobs scheduled successfully!');
};

module.exports = startCronJobs;
