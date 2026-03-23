import React from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { getMonthName } from '../utils/dateHelpers';

export default function MonthNavigator({ displayMonth, displayYear, onPrev, onNext, onCurrent }) {
  const currentRealDate = new Date();
  const isCurrentMonth = displayMonth === currentRealDate.getMonth() && displayYear === currentRealDate.getFullYear();

  return (
    <div className="flex items-center justify-between mb-6 px-1 lg:px-2 py-2 bg-[#f8f1e5] border border-[#d4c5a0] rounded-[2px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] sticky top-4 z-50 backdrop-blur-sm">
      <button 
        onClick={onPrev}
        className="p-1 hover:bg-[#e6dbb9] rounded-full transition-colors text-[#1e2d6b] opacity-70 hover:opacity-100 flex-shrink-0"
      >
        <ChevronLeft size={20} />
      </button>

      <div className="flex flex-col items-center justify-center min-w-0 px-2 text-center">
        <h3 className="text-md lg:text-xl font-varela font-bold text-[#1e2d6b] tracking-tight uppercase truncate max-w-full">
          {getMonthName(displayMonth)} {displayYear}
        </h3>
        {!isCurrentMonth && (
          <button 
            onClick={onCurrent}
            title="Jump back to the current real-world month and date"
            className="mt-1 text-[8px] font-space font-bold text-[#1e2d6b] bg-[#e6dbb9] border border-[#c4b590] px-2 py-0.5 rounded-[2px] uppercase tracking-widest hover:bg-[#dcca9f] transition-colors flex items-center justify-center gap-1 shrink-0 shadow-sm"
          >
            <CalendarIcon size={8} /> RECENTER TO TODAY
          </button>
        )}
      </div>

      <button 
        onClick={onNext}
        className="p-2 hover:bg-[#e6dbb9] rounded-full transition-colors text-[#1e2d6b] opacity-70 hover:opacity-100"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
