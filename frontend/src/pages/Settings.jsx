import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import { motion } from 'framer-motion';
import { Save, Bell, Mail } from 'lucide-react';

export default function Settings() {
  const { user } = useContext(AuthContext);
  const [reminderTime, setReminderTime] = useState('08:00');
  const [weeklySummary, setWeeklySummary] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await api.get(`/settings/${user.id}`);
        if(data && data.reminder_time) {
          setReminderTime(data.reminder_time.substring(0, 5));
          setWeeklySummary(!!data.weekly_summary_enabled);
        }
      } catch (err) {
        console.error(err);
      }
    };
    if (user) fetchSettings();
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await api.put('/settings', { 
        reminder_time: `${reminderTime}:00`, 
        weekly_summary_enabled: weeklySummary 
      });
      setMessage('Settings updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error(err);
      setMessage('Failed to update settings.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-10">
      <div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Settings</h1>
        <p className="text-slate-500 mt-2 font-medium">Manage your notifications and preferences.</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 md:p-10 rounded-3xl border border-slate-200 shadow-sm"
      >
        <form onSubmit={handleSave} className="space-y-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-800"><Bell className="text-accent" strokeWidth={2.5}/> Daily Reminders</h3>
            <p className="text-sm text-slate-500 mb-5 font-medium">You will receive an email reminder if you have sessions scheduled for the day.</p>
            <label className="block text-sm font-bold text-slate-700 mb-2">Reminder Time</label>
            <input 
              type="time" 
              className="w-full md:w-1/2 bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-900 font-bold focus:outline-none focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all shadow-sm"
              value={reminderTime} onChange={(e) => setReminderTime(e.target.value)} required 
            />
          </div>

          <div className="pt-8 border-t border-slate-200">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-800"><Mail className="text-accent" strokeWidth={2.5}/> Weekly Summary</h3>
            <p className="text-sm text-slate-500 mb-5 font-medium">Receive a comprehensive report of your progress every Sunday.</p>
            <label className="flex items-center gap-3 cursor-pointer group w-fit">
              <div className="relative flex items-center">
                <input 
                  type="checkbox" 
                  className="w-5 h-5 rounded border-slate-300 text-accent focus:ring-accent/20 cursor-pointer"
                  checked={weeklySummary} onChange={(e) => setWeeklySummary(e.target.checked)} 
                />
              </div>
              <span className="text-slate-700 font-bold group-hover:text-slate-900 transition-colors cursor-pointer text-sm">Enable Weekly Summary Email</span>
            </label>
          </div>

          <div className="pt-8 border-t border-slate-200 flex items-center gap-4">
            <button type="submit" className="px-8 py-3 bg-accent hover:bg-indigo-700 text-white font-bold rounded-xl transition-all flex items-center gap-2 shadow-[0_4px_14px_rgba(79,70,229,0.3)]">
              <Save size={20} strokeWidth={2.5} /> Save Changes
            </button>
            {message && <span className="text-emerald-600 font-bold bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100">{message}</span>}
          </div>
        </form>
      </motion.div>
    </div>
  );
}
