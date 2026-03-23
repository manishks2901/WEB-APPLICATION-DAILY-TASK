import React from 'react';

export default function ProgressBar({ progress, label, colorClass = "bg-pastel-pink" }) {
  // Ensure progress is bounded to [0, 100]
  const boundedProgress = Math.max(0, Math.min(100, Math.round(progress)));

  return (
    <div className="w-full font-space">
      <div className="flex justify-between items-center mb-2">
        <span className="text-[10px] uppercase tracking-widest text-[#1e2d6b] font-bold opacity-80">{label}</span>
        <span className="text-[10px] uppercase font-bold text-[#1e2d6b]">{boundedProgress}%</span>
      </div>
      <div className="w-full bg-[#e6dbb9] border border-[#d4c5a0] rounded-[2px] h-3 overflow-hidden shadow-inner">
        <div
          className={`h-full ${colorClass} transition-all duration-1000 ease-out`}
          style={{ width: `${boundedProgress}%` }}
        />
      </div>
    </div>
  );
}
