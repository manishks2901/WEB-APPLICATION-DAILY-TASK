import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function MonthlyChart({ monthData, entriesData }) {
  // Map monthData to chart format highlighting Cumulative Progress over the month
  const validDays = monthData.filter(d => !d.pad).length;
  let accumulatedCompleted = 0;

  const chartData = monthData.filter(d => !d.pad).map(dayObj => {
    const entry = entriesData[dayObj.date];
    const hasEntry = (entry?.content?.trim() || entry?.title?.trim() || entry?.footer?.trim());
    
    if (hasEntry) {
      accumulatedCompleted++;
    }
    
    return {
      day: dayObj.day,
      progress: validDays > 0 ? Math.round((accumulatedCompleted / validDays) * 100) : 0
    };
  });

  return (
    <div className="w-full bg-[#fcfaf5] p-5 rounded-[2px] border border-[#d4c5a0] shadow-[0_2px_10px_rgba(0,0,0,0.05)] mt-2 mb-8 font-space relative z-10 box-border">
      <h3 className="text-[10px] font-bold text-[#1e2d6b] uppercase tracking-widest mb-4 opacity-80 border-b border-[#e2d6b3] pb-2 text-center">Cumulative Progress Target</h3>
      <div className="w-full h-[120px] text-xs">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1e2d6b" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#1e2d6b" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2d6b3" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#8a8069'}} />
            <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#8a8069'}} tickFormatter={(val) => `${val}%`} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fcfaf5', borderColor: '#d4c5a0', fontFamily: '"Space Mono", monospace', fontSize: '10px' }}
              itemStyle={{ color: '#1e2d6b' }}
              formatter={(value) => [`${value}%`, "Progress"]}
              labelFormatter={(label) => `Day ${label}`}
            />
            <Area type="step" dataKey="progress" stroke="#1e2d6b" strokeWidth={2} fillOpacity={1} fill="url(#colorProgress)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
