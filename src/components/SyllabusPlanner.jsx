import React, { useState, useEffect } from 'react';
import { loadData, saveData } from '../utils/storage';
import { Trash2 } from 'lucide-react';

export default function SyllabusPlanner() {
  const [plannerData, setPlannerData] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    // Load planner data, fallback to empty array if undefined
    const globalData = loadData();
    if (globalData.SYLLABUS_PLANNER) {
      setPlannerData(globalData.SYLLABUS_PLANNER);
    } else {
      // Default placeholder rows
      setPlannerData([
        { id: 1, topic: 'Modern History (Spectrum)', target: 'April', status: 'In Progress' },
        { id: 2, topic: 'Polity (Laxmikanth) Rev', target: 'May', status: 'To Do' },
        { id: 3, topic: 'Mains GS III Basics', target: 'June', status: 'To Do' },
        { id: 4, topic: 'Geography (NCERTs)', target: 'July', status: 'To Do' },
        { id: 5, topic: 'Economy (Mrunal)', target: 'August', status: 'To Do' },
        { id: 6, topic: 'Environment & Ecology', target: 'September', status: 'To Do' },
        { id: 7, topic: 'Art & Culture', target: 'October', status: 'To Do' },
        { id: 8, topic: 'Ethics Case Studies', target: 'November', status: 'To Do' },
        { id: 9, topic: '', target: '', status: '' }
      ]);
    }
  }, []);

  const savePlanner = (newData) => {
    setPlannerData(newData);
    const globalData = loadData();
    globalData.SYLLABUS_PLANNER = newData;
    saveData(globalData);
  };

  const updateRow = (id, field, value) => {
    const newData = plannerData.map(row => 
      row.id === id ? { ...row, [field]: value } : row
    );
    savePlanner(newData);
  };

  const addRow = () => {
    const newId = (plannerData.length > 0 ? Math.max(...plannerData.map(r => r.id)) : 0) + 1;
    const newData = [...plannerData, { id: newId, topic: '', target: '', status: '' }];
    savePlanner(newData);
  };

  const deleteRow = (id) => {
    const newData = plannerData.filter(row => row.id !== id);
    savePlanner(newData);
  };

  return (
    <div className="bg-[#fcfaf5]/90 p-6 rounded-[2px] border border-[#d4c5a0] shadow-md backdrop-blur-md h-full w-full flex flex-col relative overflow-hidden">
      
      {/* Background Radar / Compass Watermark */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] flex items-center justify-center z-0">
        <div className="relative w-[400px] h-[400px]">
          {/* Concentric Circles */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-[2px] border-[#1e2d6b] rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[75%] border-[2px] border-[#1e2d6b] rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] h-[50%] border-[2px] border-[#1e2d6b] rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[25%] h-[25%] border-[2px] border-[#1e2d6b] rounded-full"></div>
          {/* Crosshairs */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-full bg-[#1e2d6b]"></div>
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[2px] bg-[#1e2d6b]"></div>
          {/* Diagonal Crosshairs */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-full bg-[#1e2d6b] rotate-45 transform origin-center"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-full bg-[#1e2d6b] -rotate-45 transform origin-center"></div>
        </div>
      </div>

      <div className="mb-6 flex items-center justify-between border-b border-[#e2d6b3] pb-4 relative z-10">
        <h2 className="text-xl font-varela font-bold text-[#1e2d6b] tracking-tight uppercase">Syllabus Radar</h2>
        <span className="text-[10px] font-space font-bold text-[#1e2d6b] bg-[#e6dbb9] border border-[#c4b590] px-3 py-1 rounded-[2px] uppercase">Upcoming</span>
      </div>

      <div className="flex-grow flex flex-col font-space text-[#1e2d6b] text-xs relative z-10">
        {/* Header Row */}
        <div className="flex border-b-2 border-[#1e2d6b] pb-2 font-bold mb-3 tracking-widest uppercase">
          <div className="flex-[2] px-2">Topic / Subject</div>
          <div className="flex-1 px-2 border-l border-[#d4c5a0]">Month</div>
          <div className="flex-1 px-2 border-l border-[#d4c5a0]">Status</div>
        </div>

        {/* Dynamic Rows (Scrollable) */}
        <div className="flex flex-col flex-grow overflow-y-auto pr-2 justify-start scrollbar-thin scrollbar-thumb-[#1e2d6b]/20 scrollbar-track-transparent">
          {plannerData.map((row) => (
            <div key={row.id} className="flex border-b border-dashed border-[#d4c5a0] pb-2 pt-2 items-center group relative flex-shrink-0">
              <button 
                onClick={() => deleteRow(row.id)}
                className="absolute -left-6 text-[#8c2d33] opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={12} />
              </button>
              <input
                type="text"
                placeholder="Topic..."
                className="flex-[2] bg-transparent outline-none px-2 uppercase placeholder:opacity-40 min-w-0"
                value={row.topic}
                onChange={(e) => updateRow(row.id, 'topic', e.target.value)}
              />
              <input
                type="text"
                placeholder="Month..."
                className="flex-1 bg-transparent border-l border-[#d4c5a0] outline-none px-2 uppercase placeholder:opacity-40 min-w-0"
                value={row.target}
                onChange={(e) => updateRow(row.id, 'target', e.target.value)}
              />
              <select
                className="flex-1 bg-transparent border-l border-[#d4c5a0] outline-none px-2 uppercase text-[#1e2d6b] appearance-none cursor-pointer min-w-0"
                value={row.status}
                onChange={(e) => updateRow(row.id, 'status', e.target.value)}
              >
                <option value="">Status...</option>
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>
          ))}
        </div>
        
        {/* Controls Container (+ Add Target only) */}
        <div className="mt-auto pt-4 w-full flex items-center justify-center gap-4">
          <button 
            onClick={addRow}
            className="w-full py-2 border border-dashed border-[#1e2d6b] opacity-60 hover:opacity-100 hover:bg-[#e6dbb9] transition-all font-space text-[10px] tracking-widest uppercase font-bold text-[#1e2d6b] rounded-[2px]"
          >
            + Add Target
          </button>
        </div>
      </div>
    </div>
  );
}
