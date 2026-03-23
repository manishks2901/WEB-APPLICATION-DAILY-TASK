import React, { useState, useEffect } from 'react';

export default function TaskProgressBar() {
  const [taskProgress, setTaskProgress] = useState(0);
  const [label, setLabel] = useState('Tasks Cleared: 0/0');

  useEffect(() => {
    const update = () => {
      try {
        const stored = localStorage.getItem('upsc_daily_tasks');
        if (stored) {
          const tasks = JSON.parse(stored);
          const total = tasks.length;
          const done = tasks.filter(t => t.done).length;
          setTaskProgress(total === 0 ? 0 : (done / total) * 100);
          setLabel(`Tasks Cleared: ${done}/${total}`);
        } else {
          setTaskProgress(0);
          setLabel('Tasks Cleared: 0/0');
        }
      } catch(e) {}
    };

    update();
    // Listen for storage changes every 2 seconds to stay in sync
    const interval = setInterval(update, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-[9px] font-space font-bold text-[#1e2d6b] uppercase tracking-widest opacity-70">{label}</span>
        <span className="text-[9px] font-space font-bold text-[#1e2d6b] uppercase tracking-widest">{Math.round(taskProgress)}%</span>
      </div>
      <div className="w-full bg-[#e6dbb9] rounded-full h-2 overflow-hidden shadow-inner">
        <div 
          className="h-full bg-[#1e2d6b] shadow-[0_2px_10px_rgba(30,45,107,0.3)] rounded-full transition-all duration-500"
          style={{ width: `${taskProgress}%` }}
        />
      </div>
    </div>
  );
}
