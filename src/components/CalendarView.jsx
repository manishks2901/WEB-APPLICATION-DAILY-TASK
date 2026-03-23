import React from 'react';
import { motion } from 'framer-motion';
import { getTodayStr } from '../utils/dateHelpers';

export default function CalendarView({ monthData, selectedDate, onSelectDate, entriesData }) {
  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <div className="bg-[#f8f1e5] p-6 rounded-[2px] border border-[#d4c5a0] shadow-[0_4px_10px_rgba(0,0,0,0.05)] mt-4 relative overflow-hidden">
      {/* Decorative dots grid background */}
      <div className="absolute inset-0 opacity-10" style={{ 
        backgroundImage: "radial-gradient(#1e2d6b 1px, transparent 1px)", 
        backgroundSize: "20px 20px" 
      }}></div>
      
      <div className="grid grid-cols-7 gap-y-6 text-center text-xs font-bold font-space text-[#1e2d6b] mb-4 tracking-widest relative z-10 border-b border-[#1e2d6b] border-opacity-30 pb-2">
        {daysOfWeek.map((day, idx) => (
          <div key={`header-${idx}`}>{day}</div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-2 gap-y-4 relative z-10">
        {monthData.map((dayObj, idx) => {
          if (dayObj.pad) {
            return <div key={`pad-${idx}`} className=""></div>;
          }

          const hasEntry = entriesData[dayObj.date]?.content || entriesData[dayObj.date]?.title;
          const isSelected = selectedDate === dayObj.date;
          const isTodayReal = dayObj.date === getTodayStr();

          let bgClass = "bg-transparent text-[#1e2d6b] hover:bg-[#e6dbb9] border border-transparent";
          if (isSelected) {
            bgClass = "bg-[#d4c5a0] text-[#1e2d6b] border border-[#a49673] font-bold shadow-inner";
          } else if (hasEntry) {
            bgClass = "bg-[#2b614e] text-[#fcfaf5] shadow-[0_2px_4px_rgba(43,97,78,0.4)]";
          }

          return (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              key={dayObj.date}
              onClick={() => onSelectDate(dayObj.date)}
              className={`
                relative aspect-square flex flex-col items-center justify-center rounded-[2px] font-space text-sm transition-all
                ${bgClass}
                ${isTodayReal && !isSelected && !hasEntry ? 'border border-dashed border-[#8c2d33]' : ''}
              `}
              title={isTodayReal ? "Today" : ""}
            >
              <span className="leading-none">{dayObj.day}</span>
              {isTodayReal && (
                 <span className="absolute bottom-1 text-[6px] font-bold text-[#8c2d33] uppercase leading-none">Today</span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
