import React, { useState, useRef } from 'react';
import { Download, FileText, CheckCircle, Clock, Target, BookOpen } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ReportGenerator({ aspirantName, userProfile, entriesData, monthData }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const reportRef = useRef(null);

  // Compute stats
  const totalDays = Object.keys(entriesData).length;
  let totalMinutes = 0;
  let completedTasks = 0;
  let totalTasks = 0;
  
  // Syllabus Stats
  let totalPlannerItems = 0;
  let completedPlannerItems = 0;
  let inProgressPlannerItems = 0;

  // Test Stats
  let totalTests = 0;
  let avgTestScore = 0;
  let avgTestAccuracy = 0;

  try {
    const storedTasks = localStorage.getItem('upsc_daily_tasks');
    if (storedTasks) {
      const parsed = JSON.parse(storedTasks);
      totalTasks = parsed.length;
      completedTasks = parsed.filter(t => t.done).length;
    }

    const _global = localStorage.getItem('upsc_global_data');
    if (_global) {
      const parsedData = JSON.parse(_global);
      if (parsedData.SYLLABUS_PLANNER) {
        const rows = parsedData.SYLLABUS_PLANNER.filter(r => r.topic?.trim() !== '');
        totalPlannerItems = rows.length;
        completedPlannerItems = rows.filter(r => r.status === 'Done').length;
        inProgressPlannerItems = rows.filter(r => r.status === 'In Progress').length;
      }
    }

    const storedTests = localStorage.getItem('upsc_test_scores');
    if (storedTests) {
      const parsedTests = JSON.parse(storedTests);
      totalTests = parsedTests.length;
      if (totalTests > 0) {
        avgTestScore = Number((parsedTests.reduce((acc, t) => acc + t.score, 0) / totalTests).toFixed(1));
        
        let totalC = 0, totalA = 0;
        parsedTests.forEach(t => { totalC += t.correct; totalA += t.attempted; });
        if (totalA > 0) avgTestAccuracy = Math.round((totalC / totalA) * 100);
      }
    }
  } catch(e) {}

  Object.values(entriesData).forEach(env => {
    if (env.studyTime) totalMinutes += Math.round(env.studyTime / 60);
  });
  
  const totalHours = Math.floor(totalMinutes / 60);
  const totalRemainingMins = totalMinutes % 60;

  // Chart data
  const chartData = monthData.filter(d => !d.pad).map(dayObj => {
    const entry = entriesData[dayObj.date];
    return {
      day: dayObj.day,
      hours: entry?.studyTime ? Math.round((entry.studyTime / 60) * 10) / 10 : 0,
      hasEntry: !!entry?.title ? 1 : 0
    };
  });

  const handleDownloadPDF = async () => {
    setIsGenerating(true);
    
    // Give Recharts 500ms to animate and render correctly before capturing
    setTimeout(async () => {
      try {
        const element = reportRef.current;
        const canvas = await html2canvas(element, { 
          scale: 2, // High resolution
          useCORS: true,
          logging: false 
        });
        
        const imgData = canvas.toDataURL('image/png');
        // A4 size: 210mm x 297mm
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`UPSC_Aspirant_Report_${new Date().toLocaleDateString().replace(/\//g, '-')}.pdf`);
      } catch (error) {
        console.error("PDF Generation failed", error);
        alert("Failed to generate PDF. Check console.");
      } finally {
        setIsGenerating(false);
      }
    }, 500);
  };

  return (
    <>
      {/* The Button */}
      <button 
        onClick={handleDownloadPDF}
        disabled={isGenerating}
        className={`flex items-center gap-2 px-6 py-3 rounded-[2px] font-space font-bold uppercase tracking-widest text-[11px] transition-all shadow-md
          ${isGenerating 
            ? 'bg-[#8c2d33] text-[#fcfaf5] cursor-not-allowed opacity-80' 
            : 'bg-[#1e2d6b] text-[#fcfaf5] hover:bg-[#8c2d33] hover:translate-y-[-1px] hover:shadow-[0_4px_15px_rgba(30,45,107,0.3)]'
          }`}
      >
        {isGenerating ? (
          <><div className="w-4 h-4 rounded-full border-2 border-t-transparent border-white animate-spin"></div> GENERATING PDF...</>
        ) : (
          <><Download size={16} /> GENERATE PDF REPORT</>
        )}
      </button>

      {/* The Hidden A4 Report Template (Rendered off-screen for html2canvas) */}
      <div 
        className="fixed top-0 left-0 pointer-events-none" 
        style={{ zIndex: -9999, opacity: isGenerating ? 1 : 0.001, transform: 'translateX(-9999px)' }}
      >
        {/* A4 is ~794px width by 1123px height at 96 DPI, let's use standard dimensions */}
        <div 
          ref={reportRef} 
          className="bg-[#fcfaf5] w-[794px] min-h-[1123px] relative z-10 px-12 py-10 flex flex-col font-space border-8 border-[#1e2d6b]"
        >
          {/* Header */}
          <div className="flex justify-between items-start border-b-4 border-[#8c2d33] pb-6 mb-8">
            <div>
              <h1 className="text-4xl font-varela font-bold text-[#1e2d6b] uppercase tracking-wider mb-2">Aspirant Progress Report</h1>
              <p className="text-[#8a8069] font-bold tracking-widest uppercase">Target Year: {userProfile?.targetYear || 'Unknown'} • Opt: {userProfile?.optional || 'TBD'}</p>
            </div>
            <div className="text-right">
              <h2 className="text-2xl font-bold text-[#8c2d33] uppercase">{aspirantName || 'Aspirant'}</h2>
              <p className="text-[#8a8069] text-sm mt-1 uppercase">Generated: {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          {/* Core Stats Row */}
          <div className="grid grid-cols-3 gap-6 mb-10">
             <div className="bg-[#e6dbb9]/30 border border-[#d4c5a0] p-6 rounded-[2px] text-center">
                <FileText className="mx-auto text-[#1e2d6b] mb-3" size={32} />
                <div className="text-3xl font-bold text-[#1e2d6b]">{totalDays}</div>
                <div className="text-[10px] uppercase font-bold text-[#8a8069] tracking-widest mt-2">Log Entries</div>
             </div>
             <div className="bg-[#e6dbb9]/30 border border-[#d4c5a0] p-6 rounded-[2px] text-center">
                <Clock className="mx-auto text-[#8c2d33] mb-3" size={32} />
                <div className="text-3xl font-bold text-[#8c2d33]">{totalHours}h {totalRemainingMins}m</div>
                <div className="text-[10px] uppercase font-bold text-[#8a8069] tracking-widest mt-2">Total Study Watch</div>
             </div>
             <div className="bg-[#e6dbb9]/30 border border-[#d4c5a0] p-6 rounded-[2px] text-center">
                <CheckCircle className="mx-auto text-[#2b614e] mb-3" size={32} />
                <div className="text-3xl font-bold text-[#2b614e]">{completedTasks}/{totalTasks}</div>
                <div className="text-[10px] uppercase font-bold text-[#8a8069] tracking-widest mt-2">Tasks Cleared</div>
             </div>
          </div>

          {/* Expanded Analysis Row: Syllabus & Tests */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            {/* Syllabus Tracking Block */}
            <div className="bg-white border border-[#d4c5a0] p-5 shadow-sm">
               <h3 className="flex items-center gap-2 text-xs font-bold text-[#1e2d6b] uppercase tracking-widest mb-4 border-b border-dashed border-[#d4c5a0] pb-2">
                 <BookOpen size={14} className="text-[#8c2d33]" /> Syllabus Completion Radar
               </h3>
               
               <div className="flex items-center justify-between mb-2">
                 <span className="text-[10px] uppercase font-bold text-[#8a8069] tracking-wider">Total Active Targets</span>
                 <span className="text-lg font-bold text-[#1e2d6b]">{totalPlannerItems}</span>
               </div>
               <div className="flex items-center justify-between mb-2">
                 <span className="text-[10px] uppercase font-bold text-[#8a8069] tracking-wider">Currently In Progress</span>
                 <span className="text-sm font-bold text-[#8c2d33]">{inProgressPlannerItems}</span>
               </div>
               <div className="flex items-center justify-between mt-4 border-t border-[#e2d6b3] pt-3">
                 <span className="text-[10px] uppercase font-bold text-[#2b614e] tracking-wider">Syllabus Milestones Completed</span>
                 <span className="text-xl font-bold text-[#2b614e]">{completedPlannerItems}</span>
               </div>
               {/* Small progress bar */}
               <div className="w-full h-1.5 bg-[#e2d6b3] mt-2 rounded-full overflow-hidden">
                 <div className="h-full bg-[#2b614e]" style={{ width: `${totalPlannerItems > 0 ? (completedPlannerItems/totalPlannerItems)*100 : 0}%` }}></div>
               </div>
            </div>

            {/* Test Stats Block */}
            <div className="bg-white border border-[#d4c5a0] p-5 shadow-sm">
               <h3 className="flex items-center gap-2 text-xs font-bold text-[#1e2d6b] uppercase tracking-widest mb-4 border-b border-dashed border-[#d4c5a0] pb-2">
                 <Target size={14} className="text-[#8c2d33]" /> Test Score Analytics
               </h3>
               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <div className="text-[10px] uppercase tracking-widest text-[#8a8069] font-bold mb-1">Mocks Attempted</div>
                   <div className="text-2xl font-bold text-[#1e2d6b]">{totalTests}</div>
                 </div>
                 <div>
                   <div className="text-[10px] uppercase tracking-widest text-[#8a8069] font-bold mb-1">Avg Accuracy</div>
                   <div className="text-2xl font-bold text-[#2b614e]">{avgTestAccuracy}%</div>
                 </div>
               </div>
               <div className="mt-4 pt-3 border-t border-[#e2d6b3]">
                 <div className="text-[10px] uppercase tracking-widest text-[#8a8069] font-bold mb-1">Average Net Score</div>
                 <div className="text-xl font-bold text-[#8c2d33]">{avgTestScore} <span className="text-[10px] text-[#8a8069]">Marks</span></div>
               </div>
            </div>
          </div>

          {/* Study Watch Chart */}
          <div className="w-full bg-white p-6 border border-[#d4c5a0] shadow-sm mb-10">
            <h3 className="text-lg font-bold text-[#1e2d6b] uppercase tracking-widest mb-6 text-center border-b border-dashed border-[#d4c5a0] pb-2">Monthly Study Duration (Minutes)</h3>
            <div className="h-64 w-full">
              {/* Force fixed width/height for Recharts in print mode */}
              <BarChart width={650} height={250} data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e6dbb9" />
                <XAxis dataKey="day" tick={{fill: '#8a8069', fontSize: 10}} />
                <YAxis tick={{fill: '#8a8069', fontSize: 10}} />
                <Bar dataKey="hours" fill="#8c2d33" maxBarSize={30} radius={[2, 2, 0, 0]} />
              </BarChart>
            </div>
          </div>

           {/* Consistency Graph */}
           <div className="w-full bg-white p-6 border border-[#d4c5a0] shadow-sm mb-10">
            <h3 className="text-lg font-bold text-[#1e2d6b] uppercase tracking-widest mb-6 text-center border-b border-dashed border-[#d4c5a0] pb-2">Daily Log Consistency</h3>
            <div className="h-48 w-full">
              <BarChart width={650} height={180} data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e6dbb9" />
                <XAxis dataKey="day" tick={{fill: '#8a8069', fontSize: 10}} />
                <YAxis domain={[0, 1]} ticks={[0, 1]} tick={{fill: '#8a8069', fontSize: 10}} tickFormatter={(val) => val === 1 ? 'Yes' : 'No'} />
                <Bar dataKey="hasEntry" fill="#2b614e" maxBarSize={30} radius={[2, 2, 0, 0]} />
              </BarChart>
            </div>
          </div>

          {/* Signoff / Footer */}
          <div className="mt-auto text-center border-t border-dashed border-[#8a8069] pt-6 opacity-80">
            <p className="text-xs font-bold tracking-widest uppercase text-[#1e2d6b]">Powered by UPSC Aspirant Stack</p>
            <p className="text-[9px] tracking-widest uppercase text-[#8a8069] mt-2">"Small daily habits = AIR 1"</p>
          </div>

        </div>
      </div>
    </>
  );
}
