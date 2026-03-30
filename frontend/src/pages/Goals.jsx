import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import { motion } from 'framer-motion';
import { Plus, Target, Calendar } from 'lucide-react';

export default function Goals() {
  const { user } = useContext(AuthContext);
  const [goals, setGoals] = useState([]);
  const [subject, setSubject] = useState('');
  const [targetHours, setTargetHours] = useState('');
  const [deadline, setDeadline] = useState('');

  const fetchGoals = async () => {
    try {
      const { data } = await api.get(`/goals/${user.id}`);
      setGoals(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) fetchGoals();
  }, [user]);

  const handleCreateGoal = async (e) => {
    e.preventDefault();
    try {
      await api.post('/goals', { subject_name: subject, target_hours: targetHours, deadline });
      setSubject('');
      setTargetHours('');
      setDeadline('');
      fetchGoals();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10">
      <div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Goal Management</h1>
        <p className="text-slate-500 mt-2">Set realistic targets and deadlines for your subjects.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          className="lg:col-span-1 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm h-fit"
        >
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-800">
            <Plus className="text-accent" /> Create Goal
          </h3>
          <form onSubmit={handleCreateGoal} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Subject Name</label>
              <input 
                type="text" 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-900 focus:outline-none focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/10 transition-all"
                value={subject} onChange={(e) => setSubject(e.target.value)} required 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Target Hours / Week</label>
              <input 
                type="number" step="0.5"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-900 focus:outline-none focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/10 transition-all"
                value={targetHours} onChange={(e) => setTargetHours(e.target.value)} required 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Deadline</label>
              <input 
                type="date" 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-900 focus:outline-none focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/10 transition-all"
                value={deadline} onChange={(e) => setDeadline(e.target.value)} required 
              />
            </div>
            <button type="submit" className="w-full py-3 mt-4 bg-accent hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-[0_4px_14px_rgba(79,70,229,0.3)]">
              Save Goal
            </button>
          </form>
        </motion.div>

        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-bold mb-6 text-slate-800">Active Goals</h3>
          {goals.length === 0 ? (
            <div className="p-10 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-300 text-slate-500 font-medium">
              No goals set yet. Start by creating one from the panel!
            </div>
          ) : (
            goals.map(goal => (
              <motion.div 
                key={goal.id}
                whileHover={{ scale: 1.01 }}
                className="bg-white p-6 rounded-2xl border border-slate-200 flex justify-between items-center shadow-sm"
              >
                <div>
                  <h4 className="text-lg font-bold text-slate-800">{goal.subject_name}</h4>
                  <div className="flex items-center gap-4 text-sm text-slate-500 mt-2 font-medium">
                    <span className="flex items-center gap-1.5"><Target size={16} className="text-accent" /> {goal.target_hours}h target</span>
                    <span className="flex items-center gap-1.5"><Calendar size={16} className="text-orange-500" /> By {new Date(goal.deadline).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className={`px-4 py-1.5 rounded-full text-xs font-bold ${goal.status === 'Active' ? 'bg-indigo-50 text-accent border border-indigo-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'}`}>
                  {goal.status}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
