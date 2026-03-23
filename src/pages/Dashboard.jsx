import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { loadData, saveData } from '../utils/storage';
import { getTodayStr, generateMonth } from '../utils/dateHelpers';
import FlashCard from '../components/FlashCard';
import CalendarView from '../components/CalendarView';
import MonthNavigator from '../components/MonthNavigator';
import ProgressBar from '../components/ProgressBar';
import MonthlyChart from '../components/MonthlyChart';
import TaskProgressBar from '../components/TaskProgressBar';
import SyllabusPlanner from '../components/SyllabusPlanner';
import StudyTimer from '../components/StudyTimer';
import StudyHoursChart from '../components/StudyHoursChart';
import ReportGenerator from '../components/ReportGenerator';
import SyllabusModal from '../components/SyllabusModal';
import TestTrackerModal from '../components/TestTrackerModal';
import TaskManager from '../components/TaskManager';
import { ChevronDown, BookOpen, Target } from 'lucide-react';

export default function Dashboard({ aspirantName, userProfile, onSignOut }) {
  const [entriesData, setEntriesData] = useState({});
  const [selectedDate, setSelectedDate] = useState(getTodayStr());

  // Date states for calendar viewing
  const [displayDate, setDisplayDate] = useState(new Date());

  // Component mount logic
  useEffect(() => {
    // Load initial data
    const data = loadData();
    setEntriesData(data);
  }, []);

  // When changing dates or loaded, safely handle draft state.
  // Note: we'll use `entriesData` as the single source of truth and pass it directly.
  // We don't need a separate draft state if we just auto-save.
  // Let's create an `updateEntry` function instead.

  const currentEntry = entriesData[selectedDate] || { title: '', content: '', footer: '' };

  const handleUpdateEntry = useCallback((updatedEntry) => {
    setEntriesData(prev => {
      // Only keep non-empty entries to save space
      const isCompletelyEmpty = !updatedEntry.content?.trim() && !updatedEntry.title?.trim() && !updatedEntry.footer?.trim();
      let newData = { ...prev };
      
      if (isCompletelyEmpty) {
        delete newData[selectedDate];
      } else {
        newData[selectedDate] = updatedEntry;
      }
      
      saveData(newData); // Immediate autosave
      return newData;
    });
  }, [selectedDate]);

  const handleMonthPrev = () => {
    const nextDate = new Date(displayDate);
    nextDate.setMonth(displayDate.getMonth() - 1);
    setDisplayDate(nextDate);
  };

  const handleMonthNext = () => {
    const nextDate = new Date(displayDate);
    nextDate.setMonth(displayDate.getMonth() + 1);
    setDisplayDate(nextDate);
  };

  const handleMonthCurrent = () => {
    const today = new Date();
    setDisplayDate(today);
    setSelectedDate(getTodayStr());
  };

  // generate month data for calendar
  const monthData = useMemo(() => {
    return generateMonth(displayDate.getFullYear(), displayDate.getMonth());
  }, [displayDate.getFullYear(), displayDate.getMonth()]);

  // Calculate Progress
  const progress = useMemo(() => {
    const validDays = monthData.filter(d => !d.pad).length;
    let completedDays = 0;
    
    monthData.forEach(day => {
      // Check if entry literally contains anything
      if (!day.pad && (entriesData[day.date]?.content?.trim() || entriesData[day.date]?.title?.trim() || entriesData[day.date]?.footer?.trim())) {
        completedDays++;
      }
    });

    return validDays === 0 ? 0 : (completedDays / validDays) * 100;
  }, [monthData, entriesData]);

  // Calculate Year Progress
  const yearProgress = useMemo(() => {
    const year = displayDate.getFullYear();
    const isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
    const daysInYear = isLeap ? 366 : 365;
    
    let yearCompletedDays = 0;
    Object.keys(entriesData).forEach(dateStr => {
      if (dateStr.startsWith(year.toString())) {
        const entry = entriesData[dateStr];
        if (entry?.content?.trim() || entry?.title?.trim() || entry?.footer?.trim()) {
           yearCompletedDays++;
        }
      }
    });

    return (yearCompletedDays / daysInYear) * 100;
  }, [entriesData, displayDate]);

  // Syllabus Modal State
  const [activeSyllabus, setActiveSyllabus] = useState(null);
  const [optionalMenuOpen, setOptionalMenuOpen] = useState(false);
  const [testTrackerOpen, setTestTrackerOpen] = useState(false);

  return (
    <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-6 relative z-10 p-4 md:p-8">
      
      {/* GLOBAL SYLLABUS NAVIGATION HEADER */}
      <div className="w-full bg-[#1e2d6b] p-3 md:p-4 rounded-[4px] shadow-[0_5px_20px_-5px_rgba(30,45,107,0.4)] flex flex-wrap items-center justify-between gap-4 border-b-4 border-[#8c2d33] relative z-40">
        
        {/* Left Nav Group */}
        <div className="flex flex-wrap items-center gap-3 md:gap-6">
          <span className="text-[#fcfaf5] font-varela font-bold tracking-widest text-sm md:text-base mr-2 flex items-center gap-2">
            <BookOpen size={18} /> SYLLABUS VAULT
          </span>
          
          <button 
            onClick={() => setActiveSyllabus('PRELIMS SYLLABUS')}
            className="text-[10px] md:text-xs font-space font-bold text-[#1e2d6b] bg-[#fcfaf5] hover:bg-[#e6dbb9] hover:text-[#8c2d33] transition-all px-4 py-2 rounded-[2px] tracking-widest uppercase shadow-md flex-shrink-0"
          >
            PRELIMS 
          </button>
          
          <button 
            onClick={() => setActiveSyllabus('MAINS SYLLABUS')}
            className="text-[10px] md:text-xs font-space font-bold text-[#1e2d6b] bg-[#fcfaf5] hover:bg-[#e6dbb9] hover:text-[#8c2d33] transition-all px-4 py-2 rounded-[2px] tracking-widest uppercase shadow-md flex-shrink-0"
          >
            MAINS 
          </button>
          
          <div className="relative">
            <button 
              onClick={() => setOptionalMenuOpen(!optionalMenuOpen)}
              className="text-[10px] md:text-xs font-space font-bold text-[#fcfaf5] border border-[#fcfaf5]/40 hover:bg-[#fcfaf5]/20 transition-all px-4 py-2 rounded-[2px] tracking-widest uppercase flex items-center gap-2 flex-shrink-0"
            >
              OPTIONAL <ChevronDown size={14} className={`transform transition-transform ${optionalMenuOpen ? 'rotate-180' : ''}`} />
            </button>
          
          {/* Optional Subjects Dropdown — Full 48 Subjects */}
          {optionalMenuOpen && (
            <div className="absolute top-full right-0 md:left-0 mt-2 w-72 bg-[#fcfaf5] border border-[#1e2d6b] rounded-[2px] shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col z-[100] overflow-hidden">
              <div className="bg-[#1e2d6b] text-[#fcfaf5] px-3 py-2 text-[9px] font-space font-bold tracking-widest uppercase">Select Optional Subject (48)</div>
              <div className="max-h-64 overflow-y-auto">
                {[
                  'Agriculture','Animal Husbandry & Veterinary Science','Anthropology','Botany','Chemistry',
                  'Civil Engineering','Commerce & Accountancy','Economics','Electrical Engineering','Geography',
                  'Geology','History','Law','Management','Mathematics',
                  'Mechanical Engineering','Medical Science','Philosophy','Physics','Political Science & IR',
                  'Psychology','Public Administration','Sociology','Statistics','Zoology',
                  'Literature — Assamese','Literature — Bengali','Literature — Bodo','Literature — Dogri',
                  'Literature — Gujarati','Literature — Hindi','Literature — Kannada','Literature — Kashmiri',
                  'Literature — Konkani','Literature — Maithili','Literature — Malayalam','Literature — Manipuri',
                  'Literature — Marathi','Literature — Nepali','Literature — Oriya','Literature — Punjabi',
                  'Literature — Sanskrit','Literature — Santali','Literature — Sindhi','Literature — Tamil',
                  'Literature — Telugu','Literature — Urdu','Literature — English',
                ].map((subject, i) => (
                  <button 
                    key={i}
                    onClick={() => { setActiveSyllabus(`OPTIONAL: ${subject}`); setOptionalMenuOpen(false); }}
                    className="w-full p-2.5 text-left font-space text-[10px] font-bold text-[#1e2d6b] hover:bg-[#e6dbb9] border-b border-[#e2d6b3] uppercase tracking-wider transition-colors"
                  >
                    {i + 1}. {subject}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {/* Test Score Tracker Button */}
        <button 
          onClick={() => setTestTrackerOpen(true)}
          className="text-[10px] md:text-xs font-space font-bold text-[#8c2d33] bg-[#fcfaf5] hover:bg-[#e6dbb9] transition-all px-4 py-2 rounded-[2px] tracking-widest uppercase shadow-md flex items-center gap-2 flex-shrink-0 ml-2 border border-[#d4c5a0]"
        >
          <Target size={14} /> TEST SCORES
        </button>
        </div>

        {/* Right Nav Group: Profile & Sign Out */}
        {userProfile && (
          <div className="flex items-center gap-4 border-l border-[#fcfaf5]/20 pl-4">
             <div className="text-[10px] font-space font-bold text-[#fcfaf5] uppercase tracking-widest opacity-80">
               <span className="text-[#e2d6b3]">Target {userProfile.targetYear}</span> • {userProfile.optional}
             </div>
             <button 
               onClick={onSignOut}
               className="text-[9px] font-space text-[#fcfaf5] hover:text-[#e2d6b3] uppercase tracking-widest bg-[#fcfaf5]/10 hover:bg-[#fcfaf5]/20 px-3 py-1.5 rounded-[2px] transition-all border border-[#fcfaf5]/20"
             >
               Sign Out
             </button>
          </div>
        )}
      </div>

      {/* TOP ROW: 3 Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full">
        {/* Left Sidebar: Calendar & Progress (Col Span 3) */}
        <div className="lg:col-span-3 flex flex-col h-full">
          
          <div className="bg-[#fcfaf5]/90 p-6 rounded-[2px] border border-[#d4c5a0] shadow-md backdrop-blur-md h-full flex flex-col">
            <MonthNavigator 
              displayMonth={displayDate.getMonth()}
              displayYear={displayDate.getFullYear()}
              onPrev={handleMonthPrev}
              onNext={handleMonthNext}
              onCurrent={handleMonthCurrent}
            />
            
            <div className="flex-grow">
              <CalendarView 
                monthData={monthData}
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
                entriesData={entriesData}
              />
            </div>

            <div className="mt-8 mb-4 space-y-4">
              <ProgressBar label="Month Progress" progress={progress} colorClass="bg-[#2b614e] shadow-[0_2px_10px_rgba(43,97,78,0.2)]" />
              <ProgressBar label="Annual Horizon" progress={yearProgress} colorClass="bg-[#8c2d33] shadow-[0_2px_10px_rgba(140,45,51,0.2)]" />
              <TaskProgressBar />
            </div>

            <div className="mt-6 flex flex-col gap-3">
               <div className="p-4 bg-[#f8f1e5] rounded-[4px] border border-[#d4c5a0] shadow-[inset_0_2px_10px_rgba(255,255,255,0.8)] relative mt-4">
                  <div className="-top-3 left-4 absolute bg-[#e6dbb9] border border-[#c4b590] w-12 h-6 flex justify-center items-center rounded-sm">
                    <span className="text-[10px] font-space font-bold tracking-widest text-[#1e2d6b]">TIP</span>
                  </div>
                 <p className="text-xs font-space text-[#1e2d6b] tracking-wide mt-2 leading-relaxed uppercase">
                   Small habits = AIR 1. Keep promises to yourself. Focus on Mains.
                 </p>
               </div>
            </div>
          </div>

        </div>

        {/* Middle: Flashcard Edit (Col Span 5) */}
        <div className="lg:col-span-5 flex flex-col min-h-full">
          <FlashCard 
            date={selectedDate}
            entry={currentEntry}
            onChange={handleUpdateEntry}
            onSave={() => { /* Autosave handled but we can trigger visual feedback here */ }}
            aspirantName={aspirantName}
          />
        </div>

        {/* Right Sidebar: Syllabus Planner + Task Manager (Col Span 4) */}
        <div className="lg:col-span-4 flex flex-col gap-6 min-h-full">
          <SyllabusPlanner />
          <TaskManager />
        </div>
      </div>

      {/* BOTTOM ROW: Full Width Graphs Stacked */}
      <div className="w-full flex justify-end">
        <ReportGenerator 
          aspirantName={aspirantName} 
          userProfile={userProfile} 
          entriesData={entriesData} 
          monthData={monthData} 
        />
      </div>
      <div className="w-full flex flex-col gap-4 mb-16 mt-2">
        <MonthlyChart monthData={monthData} entriesData={entriesData} />
        <StudyHoursChart monthData={monthData} entriesData={entriesData} />
      </div>

      {/* Floating Minimize/Maximize Study Watch */}
      <StudyTimer entriesData={entriesData} setEntriesData={setEntriesData} />

      {/* Pop-up Syllabus Vault */}
      <SyllabusModal 
        isOpen={!!activeSyllabus} 
        activeSyllabus={activeSyllabus} 
        onClose={() => setActiveSyllabus(null)} 
      />

      {/* Pop-up Test Tracker */}
      <TestTrackerModal 
        isOpen={testTrackerOpen} 
        onClose={() => setTestTrackerOpen(false)} 
      />

    </div>
  );
}
