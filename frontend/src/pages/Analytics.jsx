import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip as ReTooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts';

const COLORS = ['#4f46e5', '#ec4899', '#f59e0b', '#10b981', '#8b5cf6'];

export default function Analytics() {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(`/analytics/${user.id}`);
        const formattedData = { ...res.data };
        
        if (formattedData.subjectDist) {
          formattedData.subjectDist = formattedData.subjectDist.map(item => ({
            ...item,
            total_hours: parseFloat(item.total_hours) || 0
          }));
        }
        
        setData(formattedData);
      } catch (err) {
        console.error(err);
      }
    };
    if (user) fetchData();
  }, [user]);

  if (!data) return <div className="p-8 text-center text-slate-500 font-medium">Loading analytics...</div>;

  const hasSubjects = data.subjectDist?.length > 0;
  const hasGoals = data.goalsData?.length > 0;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10">
      <div>
        <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Deep Analytics</h1>
        <p className="text-slate-500 mt-2 font-medium">Understand your study habits and time allocation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
        >
          <h3 className="text-xl font-bold mb-6 text-slate-800">Time Distribution by Subject</h3>
          <div className="h-72 flex items-center justify-center">
            {hasSubjects ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.subjectDist}
                    cx="50%" cy="50%"
                    innerRadius={70} outerRadius={110}
                    paddingAngle={5}
                    dataKey="total_hours" nameKey="subject_name"
                  >
                    {data.subjectDist.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <ReTooltip contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', color: '#1e293b' }}/>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center px-4">
                <p className="text-slate-400 font-bold text-lg mb-2">No Subject Data</p>
                <p className="text-slate-400 text-sm">Log some study sessions first to see your time distribution.</p>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
        >
          <h3 className="text-xl font-bold mb-6 text-slate-800">Subject Goal Completion</h3>
          <div className="h-72 flex items-center justify-center">
            {hasGoals ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.goalsData} layout="vertical" margin={{ left: 20 }}>
                  <XAxis type="number" stroke="#94a3b8" fontSize={12} />
                  <YAxis dataKey="subject_name" type="category" stroke="#64748b" width={80} fontSize={12} fontWeight={600} />
                  <ReTooltip cursor={{fill: '#f8fafc'}} contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', color: '#1e293b' }}/>
                  <Bar dataKey="actual_hours" fill="#10b981" radius={[0, 6, 6, 0]} name="Actual" />
                  <Bar dataKey="target_hours" fill="#cbd5e1" radius={[0, 6, 6, 0]} name="Target" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
               <div className="text-center px-4">
                  <p className="text-slate-400 font-bold text-lg mb-2">No Goals Available</p>
                  <p className="text-slate-400 text-sm">Create goals to see how you track against them.</p>
               </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
