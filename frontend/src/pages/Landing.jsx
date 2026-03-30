import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Calendar, BarChart2, Zap } from 'lucide-react';

export default function Landing() {
  const features = [
    { title: 'Goal Tracking', desc: 'Set and track subject-wise goals.', icon: Target },
    { title: 'Study Calendar', desc: 'Schedule sessions easily.', icon: Calendar },
    { title: 'Deep Analytics', desc: 'Visualize your productivity.', icon: BarChart2 },
    { title: 'Smart Reminders', desc: 'Never miss a study session.', icon: Zap },
  ];

  return (
    <div className="min-h-screen bg-prime flex flex-col items-center justify-center relative overflow-hidden text-center">
      <div className="absolute top-0 left-1/4 w-1/2 h-96 bg-indigo-400/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-1/2 h-96 bg-pink-400/20 rounded-full blur-[150px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 px-6 max-w-4xl"
      >
        <h1 className="text-6xl md:text-8xl font-black mb-6 text-slate-900 tracking-tight">
          Study<span className="text-accent">Sync</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-500 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Personalized study planner & goal tracker. Elevate your learning and achieve your academic dreams.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <Link to="/register">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-accent text-white font-bold rounded-2xl shadow-[0_10px_30px_rgba(79,70,229,0.3)] hover:shadow-[0_15px_40px_rgba(79,70,229,0.4)] transition-all text-lg flex items-center gap-2"
            >
              Get Started Free <Zap size={20} />
            </motion.button>
          </Link>
          <Link to="/login">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white border border-slate-200 hover:border-slate-300 shadow-sm text-slate-800 font-bold rounded-2xl transition-all text-lg"
            >
              Login
            </motion.button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {features.map((entry, idx) => {
            const Icon = entry.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + idx * 0.1 }}
                className="bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-accent/40 transition-colors"
              >
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4 text-accent shadow-inner">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-slate-800">{entry.title}</h3>
                <p className="text-slate-500 text-sm">{entry.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </div>
  );
}
