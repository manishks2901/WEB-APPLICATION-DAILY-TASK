import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Square, RotateCcw, Maximize2, Minimize2, Clock } from 'lucide-react';
import { getTodayStr } from '../utils/dateHelpers';
import { loadData, saveData } from '../utils/storage';

export default function StudyTimer({ entriesData, setEntriesData }) {
  const [isMinimized, setIsMinimized] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0); // in seconds
  const timerRef = useRef(null);
  
  const today = getTodayStr();

  // Load initial time for today
  useEffect(() => {
    if (entriesData[today]?.studyTime) {
      setElapsed(entriesData[today].studyTime);
    } else {
      setElapsed(0);
    }
  }, [today, entriesData]);

  // Timer logic
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setElapsed(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  // Save to global data periodically (every 5 seconds) 
  // and when pausing to avoid writing to localStorage every single second
  useEffect(() => {
    if (isRunning && elapsed > 0 && elapsed % 5 === 0) {
      saveTimeToGlobal(elapsed);
    }
  }, [elapsed, isRunning]);

  const saveTimeToGlobal = (timeInSeconds) => {
    setEntriesData(prev => {
      const todayEntry = prev[today] || {};
      const updatedData = {
        ...prev,
        [today]: { ...todayEntry, studyTime: timeInSeconds }
      };
      
      saveData(updatedData);
      
      return updatedData;
    });
  };

  const handleToggle = () => {
    if (isRunning) {
      setIsRunning(false);
      saveTimeToGlobal(elapsed);
    } else {
      setIsRunning(true);
    }
  };

  const handleStop = () => {
    setIsRunning(false);
    if (confirm("Reset the study timer for today to 00:00:00?")) {
      setElapsed(0);
      saveTimeToGlobal(0);
    } else {
      saveTimeToGlobal(elapsed);
    }
  };

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  if (isMinimized) {
    return (
      <div 
        onClick={() => setIsMinimized(false)}
        className="fixed bottom-6 right-6 z-50 bg-[#1e2d6b] text-[#fcfaf5] rounded-[2px] shadow-[0_4px_15px_rgba(0,0,0,0.2)] p-3 cursor-pointer hover:scale-105 transition-transform border border-[#d4c5a0] flex items-center gap-3 group"
        title="Maximize Study Watch"
      >
        <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-red-500 animate-pulse' : 'bg-gray-400'}`}></div>
        <Clock size={16} />
        <span className="font-space font-bold tracking-widest text-xs">
          {formatTime(elapsed)}
        </span>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-[#fcfaf5] border-2 border-[#1e2d6b] rounded-[2px] shadow-[10px_10px_0_rgba(30,45,107,0.2)] w-64 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-[#1e2d6b] text-[#fcfaf5] p-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
           <Clock size={14} />
           <span className="font-space font-bold text-[10px] tracking-widest uppercase">Study Watch</span>
        </div>
        <button onClick={() => setIsMinimized(true)} className="hover:text-[#d4c5a0] transition-colors">
          <Minimize2 size={14} />
        </button>
      </div>

      {/* Timer Display */}
      <div className="p-6 flex flex-col items-center justify-center bg-white border-b border-[#e2d6b3]">
        <div className="font-space text-4xl font-bold text-[#1e2d6b] tracking-wider">
          {formatTime(elapsed)}
        </div>
        <div className="text-[9px] font-space text-[#8a8069] tracking-widest uppercase mt-2">
          {isRunning ? 'Currently Tracking...' : 'Timer Paused'}
        </div>
      </div>

      {/* Controls */}
      <div className="p-4 bg-[#f8f1e5] flex items-center justify-center gap-6">
        <button 
          onClick={handleToggle}
          title={isRunning ? "Pause Watch" : "Start Watch"}
          className={`flex items-center justify-center w-12 h-12 rounded-full border-2 border-[#1e2d6b] shadow-[0_2px_5px_rgba(0,0,0,0.1)] transition-transform hover:scale-105 active:scale-95 ${isRunning ? 'bg-[#fcfaf5] text-[#1e2d6b]' : 'bg-[#1e2d6b] text-[#fcfaf5]'}`}
        >
          {isRunning ? <Pause size={20} fill="currentColor" className="mr-0.5" /> : <Play size={20} fill="currentColor" className="ml-1" />}
        </button>

        <button 
          onClick={handleStop}
          title="Stop & Reset Watch"
          className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-[#8c2d33] bg-[#fcfaf5] text-[#8c2d33] shadow-[0_2px_5px_rgba(0,0,0,0.1)] transition-transform hover:scale-105 active:scale-95 hover:bg-[#8c2d33] hover:text-[#fcfaf5]"
        >
          <Square size={16} fill="currentColor" />
        </button>
      </div>
    </div>
  );
}
