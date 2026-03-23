import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function StudyHoursChart({ monthData, entriesData }) {
  // Map monthData to chart format highlighting exact daily study minutes
  const chartData = monthData.filter(d => !d.pad).map(dayObj => {
    const entry = entriesData[dayObj.date];
    const studySeconds = entry?.studyTime || 0;
    const studyMinutes = Math.round(studySeconds / 60); 
    
    return {
      day: dayObj.day,
      minutes: studyMinutes
    };
  });

  // Helper to visually format raw minutes into a beautiful layout (e.g. 1h 20m)
  const formatTimeStr = (totalMins) => {
    if (totalMins === 0) return '0m';
    const h = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    if (h > 0 && m > 0) return `${h}h ${m}m`;
    if (h > 0) return `${h}h`;
    return `${m}m`;
  };

  return (
    <div className="w-full bg-[#fcfaf5] p-5 rounded-[2px] border border-[#d4c5a0] shadow-[0_2px_10px_rgba(0,0,0,0.05)] mt-2 mb-8 font-space relative z-10 box-border">
      <h3 className="text-[10px] font-bold text-[#8c2d33] uppercase tracking-widest mb-4 opacity-80 border-b border-[#e2d6b3] pb-2 text-center">Study Time Progress (Daily Tracker)</h3>
      <div className="w-full h-[120px] text-xs">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2d6b3" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#8a8069'}} />
            <YAxis 
              domain={[0, (dataMax) => Math.max(dataMax, 120)]} 
              axisLine={false} 
              tickLine={false} 
              tick={{fill: '#8a8069'}} 
              tickFormatter={(val) => formatTimeStr(val)} 
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fcfaf5', borderColor: '#d4c5a0', fontFamily: '"Space Mono", monospace', fontSize: '10px' }}
              itemStyle={{ color: '#8c2d33' }}
              formatter={(value) => [formatTimeStr(value), "Time Logged"]}
              labelFormatter={(label) => `Day ${label}`}
              cursor={{ fill: '#e6dbb9', opacity: 0.4 }}
            />
            <Bar dataKey="minutes" fill="#8c2d33" radius={[2, 2, 0, 0]} maxBarSize={40} minPointSize={4} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
