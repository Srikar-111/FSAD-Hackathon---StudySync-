import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import { motion } from 'framer-motion';
import { format, startOfWeek, addDays, startOfMonth, endOfMonth, endOfWeek, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight, Plus, CheckCircle } from 'lucide-react';

export default function StudyCalendar() {
  const { user } = useContext(AuthContext);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [sessions, setSessions] = useState([]);
  const [goals, setGoals] = useState([]);
  
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  
  const [newSession, setNewSession] = useState({ subject_name: '', planned_date: format(new Date(), 'yyyy-MM-dd'), planned_hours: 1 });
  const [logData, setLogData] = useState({ actual_hours: 1, notes: '' });

  const fetchData = async () => {
    try {
      const [resGoals, resSessions] = await Promise.all([
        api.get(`/goals/${user.id}`),
        api.get(`/sessions`)
      ]);
      setGoals(resGoals.data);
      setSessions(resSessions.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  const handleSchedule = async (e) => {
    e.preventDefault();
    try {
      await api.post('/sessions/schedule', newSession);
      setShowScheduleModal(false);
      fetchData(); // Refresh to get real IDs
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to schedule');
    }
  };

  const handleLogSession = async (e) => {
    e.preventDefault();
    try {
      if (!selectedSession) return;
      await api.post('/sessions/log', { 
        sessionId: selectedSession.id, 
        actual_hours: logData.actual_hours, 
        notes: logData.notes 
      });
      setShowLogModal(false);
      fetchData(); // Refresh UI to trigger Analytics update
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to log session');
    }
  };

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const dateFormat = 'd';
  const rows = [];
  let days = [];
  let day = startDate;

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      const formattedDate = format(day, dateFormat);
      const cloneDay = day;
      
      const daySessions = sessions.filter(s => {
        if (!s.planned_date) return false;
        const sessionDate = new Date(s.planned_date);
        return isSameDay(sessionDate, cloneDay);
      });

      days.push(
        <div 
          key={day.toString()} 
          className={`min-h-[100px] p-3 border border-slate-200/60 transition-colors ${!isSameMonth(day, monthStart) ? 'bg-slate-50/50 text-slate-400' : 'bg-white text-slate-800'} ${isSameDay(day, new Date()) ? 'ring-2 ring-accent bg-indigo-50/30' : ''} hover:bg-slate-50 cursor-pointer`}
          onClick={(e) => { 
            // Only trigger wrapper click if we didn't click inside a session bubble
            if(e.target === e.currentTarget || e.target.parentElement === e.currentTarget ) {
              setNewSession({...newSession, planned_date: format(cloneDay, 'yyyy-MM-dd')}); 
              setShowScheduleModal(true); 
            }
          }}
        >
          <div className="flex justify-end"><span className={`text-sm font-bold ${isSameDay(day, new Date()) ? 'text-accent' : ''}`}>{formattedDate}</span></div>
          <div className="mt-2 space-y-1.5 flex flex-col items-start w-full">
            {daySessions.map(s => {
              const isCompleted = s.status === 'Completed';
              return (
                <div 
                  key={s.id} 
                  onClick={(e) => {
                    e.stopPropagation();
                    if(!isCompleted) {
                      setSelectedSession(s);
                      setLogData({ actual_hours: s.planned_hours, notes: '' });
                      setShowLogModal(true);
                    }
                  }}
                  className={`text-[11px] p-1.5 font-bold rounded border truncate w-full shadow-sm cursor-pointer transition-transform hover:scale-[1.02] flex items-center justify-between gap-1
                    ${isCompleted 
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-200/80 cursor-default' 
                      : 'bg-indigo-50 text-indigo-700 border-indigo-200/80 hover:bg-indigo-100'
                    }`}
                >
                  <span className="truncate">{s.subject_name} ({isCompleted ? s.actual_hours : s.planned_hours}h)</span>
                  {isCompleted && <CheckCircle size={12} className="shrink-0" />}
                </div>
              );
            })}
          </div>
        </div>
      );
      day = addDays(day, 1);
    }
    rows.push(<div className="grid grid-cols-7" key={day.toString()}>{days}</div>);
    days = [];
  }

  return (
    <div className="max-w-6xl mx-auto pb-10">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Study Calendar</h1>
          <p className="text-slate-500 mt-2 font-medium">Plan and <span className="text-accent">log actual hours</span> to see your progress!</p>
        </div>
        <button onClick={() => setShowScheduleModal(true)} className="flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-[0_4px_14px_rgba(79,70,229,0.3)]">
          <Plus size={18} strokeWidth={3} /> Add Session
        </button>
      </div>

      <div className="bg-white shadow-sm rounded-3xl border border-slate-200 overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-slate-200">
          <button onClick={prevMonth} className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 hover:text-slate-800 transition-colors"><ChevronLeft strokeWidth={2.5}/></button>
          <h2 className="text-xl font-bold text-slate-800 tracking-tight">{format(currentDate, 'MMMM yyyy')}</h2>
          <button onClick={nextMonth} className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 hover:text-slate-800 transition-colors"><ChevronRight strokeWidth={2.5}/></button>
        </div>

        <div className="grid grid-cols-7 bg-slate-50/80 border-b border-slate-200">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="p-3 text-center text-sm font-bold text-slate-500 uppercase tracking-widest">{d}</div>
          ))}
        </div>

        <div className="flex flex-col">
          {rows}
        </div>
      </div>

      {showScheduleModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="bg-white border border-slate-200 p-8 rounded-3xl w-full max-w-md shadow-2xl">
            <h3 className="text-2xl font-black mb-6 text-slate-900">Schedule Session</h3>
            <form onSubmit={handleSchedule} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Subject Goal</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 text-slate-900 font-medium focus:outline-none focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all shadow-sm"
                  value={newSession.subject_name}
                  onChange={(e) => setNewSession({...newSession, subject_name: e.target.value})}
                  required
                >
                  <option value="" disabled>Select a subject</option>
                  {goals.map(g => <option key={g.id} value={g.subject_name}>{g.subject_name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Date</label>
                <input 
                  type="date" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 text-slate-900 font-medium focus:outline-none focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all shadow-sm"
                  value={newSession.planned_date} onChange={(e) => setNewSession({...newSession, planned_date: e.target.value})} required 
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Planned Hours</label>
                <input 
                  type="number" step="0.5" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 text-slate-900 font-medium focus:outline-none focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all shadow-sm"
                  value={newSession.planned_hours} onChange={(e) => setNewSession({...newSession, planned_hours: parseFloat(e.target.value)})} required 
                />
              </div>
              <div className="flex justify-end gap-3 mt-8">
                <button type="button" onClick={() => setShowScheduleModal(false)} className="px-5 py-2.5 hover:bg-slate-100 rounded-xl text-slate-600 font-bold transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2.5 bg-accent hover:bg-indigo-700 rounded-xl text-white font-bold transition-all shadow-[0_4px_14px_rgba(79,70,229,0.3)]">Schedule</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {showLogModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="bg-white border border-slate-200 p-8 rounded-3xl w-full max-w-md shadow-2xl">
            <h3 className="text-2xl font-black mb-2 text-slate-900">Mark Completed</h3>
            <p className="text-slate-500 font-medium mb-6">Log your actual studying time for <span className="text-accent font-bold">{selectedSession?.subject_name}</span>. This updates your progress!</p>
            <form onSubmit={handleLogSession} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Actual Hours Studied</label>
                <input 
                  type="number" step="0.5" min="0.1"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 text-slate-900 font-medium focus:outline-none focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all shadow-sm"
                  value={logData.actual_hours} onChange={(e) => setLogData({...logData, actual_hours: parseFloat(e.target.value)})} required 
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Notes (Optional)</label>
                <textarea 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 text-slate-900 font-medium focus:outline-none focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all shadow-sm"
                  placeholder="What did you cover?"
                  rows={3}
                  value={logData.notes} onChange={(e) => setLogData({...logData, notes: e.target.value})} 
                />
              </div>
              <div className="flex justify-end gap-3 mt-8">
                <button type="button" onClick={() => setShowLogModal(false)} className="px-5 py-2.5 hover:bg-slate-100 rounded-xl text-slate-600 font-bold transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 rounded-xl text-white font-bold transition-all shadow-[0_4px_14px_rgba(16,185,129,0.3)]">Complete</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
