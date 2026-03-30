import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';

export default function Pomodoro() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [endTime, setEndTime] = useState(null);

  useEffect(() => {
    let interval = null;
    if (isActive && endTime) {
      interval = setInterval(() => {
        const now = Date.now();
        const diff = Math.round((endTime - now) / 1000);
        
        if (diff <= 0) {
          setIsActive(false);
          setIsBreak(!isBreak);
          const nextDuration = !isBreak ? 5 * 60 : 25 * 60;
          setTimeLeft(nextDuration);
          setEndTime(null);
        } else {
          setTimeLeft(diff);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, endTime, isBreak]);

  const toggleTimer = () => {
    if (!isActive) {
      setEndTime(Date.now() + timeLeft * 1000);
    } else {
      setEndTime(null);
    }
    setIsActive(!isActive);
  };
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(25 * 60);
    setIsBreak(false);
    setEndTime(null);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[70vh]">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Pomodoro Timer</h1>
        <p className="text-slate-500 text-lg font-medium">{isBreak ? "Time for a break! Relax and hydrate." : "Deep focus time. Stay concentrated."}</p>
      </div>

      <motion.div 
        className={`relative w-80 h-80 rounded-full flex items-center justify-center shadow-xl border-4 ${isBreak ? 'border-emerald-200 bg-emerald-50 shadow-emerald-500/10' : 'border-indigo-200 bg-indigo-50 shadow-indigo-500/10'} mb-14 bg-white`}
        animate={{ scale: isActive ? [1, 1.03, 1] : 1 }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className={`text-7xl font-sans font-black tracking-tighter ${isBreak ? 'text-emerald-500' : 'text-indigo-600'}`}>
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </span>
      </motion.div>

      <div className="flex gap-6">
        <button 
          onClick={toggleTimer} 
          className={`w-16 h-16 rounded-full text-white flex items-center justify-center hover:scale-105 transition-all shadow-lg ${isBreak ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/30' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/30'}`}
        >
          {isActive ? <Pause fill="currentColor" size={24} /> : <Play fill="currentColor" size={24} className="ml-1" />}
        </button>
        <button 
          onClick={resetTimer} 
          className="w-16 h-16 rounded-full bg-white border border-slate-200 shadow-sm text-slate-600 flex items-center justify-center hover:text-slate-900 hover:bg-slate-50 hover:scale-105 transition-all"
        >
          <RotateCcw size={24} strokeWidth={2.5}/>
        </button>
      </div>
    </div>
  );
}
