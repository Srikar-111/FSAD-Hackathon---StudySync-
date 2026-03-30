import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import { motion } from 'framer-motion';
import { Target, Clock, Flame, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(`/analytics/${user.id}`);
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchData();
  }, [user]);

  if (loading) return <div className="p-8 text-center text-slate-500 font-medium">Loading your data...</div>;

  const totalHours = data?.goalsData?.reduce((acc, curr) => acc + parseFloat(curr.actual_hours || 0), 0) || 0;
  const activeGoals = data?.goalsData?.length || 0;
  
  let currScore = 0;
  let hasTrend = data?.dailyTrend?.length > 0;
  
  if (hasTrend) {
    const lastDay = data.dailyTrend[data.dailyTrend.length-1];
    if (lastDay.planned > 0) {
      currScore = (lastDay.actual / lastDay.planned) * 100;
      if (currScore > 100) currScore = 100;
    }
  }
  
  const streak = hasTrend ? "1 Day" : "0 Days";
  
  return (
    <div className="space-y-6 flex-1 w-full max-w-7xl mx-auto pb-10">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Dashboard</h1>
          <p className="text-slate-500">Welcome back to StudySync, <span className="text-accent font-semibold">{user?.name}</span>!</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Total Study Hours" value={`${totalHours.toFixed(1)}h`} icon={Clock} color="text-indigo-600" bg="bg-indigo-50" />
        <MetricCard title="Active Goals" value={activeGoals} icon={Target} color="text-emerald-500" bg="bg-emerald-50" />
        <MetricCard title="Current Streak" value={streak} icon={Flame} color="text-orange-500" bg="bg-orange-50" />
        <MetricCard title="Productivity" value={`${isNaN(currScore) ? 0 : currScore.toFixed(0)}%`} icon={Activity} color="text-blue-500" bg="bg-blue-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
        >
          <h3 className="text-xl font-bold mb-6 text-slate-800">Subject Progress</h3>
          <div className="h-64 flex items-center justify-center">
            {activeGoals > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.goalsData}>
                  <XAxis dataKey="subject_name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', color: '#1e293b' }}/>
                  <Bar dataKey="actual_hours" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Actual" />
                  <Bar dataKey="target_hours" fill="#94a3b8" radius={[4, 4, 0, 0]} name="Target" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-slate-400 font-medium">No active goals yet. Go to Goals to set one!</p>
            )}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
        >
          <h3 className="text-xl font-bold mb-6 text-slate-800">Weekly Trend</h3>
          <div className="h-64 flex items-center justify-center">
            {hasTrend ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.dailyTrend}>
                  <XAxis dataKey="date" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', color: '#1e293b' }}/>
                  <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={3} name="Actual" />
                  <Line type="monotone" dataKey="planned" stroke="#cbd5e1" strokeWidth={2} strokeDasharray="5 5" name="Planned" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-slate-400 font-medium">No recorded study sessions recently.</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon: Icon, color, bg }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-3xl border border-slate-200 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${bg} ${color}`}>
        <Icon size={28} />
      </div>
      <div>
        <h4 className="text-slate-500 text-sm font-semibold">{title}</h4>
        <p className="text-3xl font-black text-slate-900">{value}</p>
      </div>
    </motion.div>
  );
}
