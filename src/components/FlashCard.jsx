import React from 'react';
import { motion } from 'framer-motion';
import { getQuoteForDate } from '../utils/quotes';
import { getTodayStr } from '../utils/dateHelpers';

export default function FlashCard({ date, entry, onChange, onSave, aspirantName }) {
  const displayDate = new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).toUpperCase();

  const isToday = date === getTodayStr();

  // Handle Enter key or general changes for textarea
  const handleContentChange = (e) => {
    onChange({ ...entry, content: e.target.value });
  };

  const hasContent = entry?.title?.trim() || entry?.content?.trim() || entry?.footer?.trim();

  // Emblem of India SVG URL
  const emblemUrl = "https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg";

  // Dynamic Daily Quote Placeholder
  const dailyQuotePlaceholder = getQuoteForDate(date);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#fffdf5] relative p-10 pt-16 mt-6 lg:mt-0 rounded-[4px] shadow-[2px_5px_15px_rgba(0,0,0,0.1)] w-full h-full max-w-full flex-1 mx-0 flex flex-col items-center border border-[#e8dccb] overflow-hidden"
      style={{
        boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1), inset 0 0 20px rgba(0,0,0,0.02)"
      }}
    >
      {/* Metallic Clip Design */}
      <div className="absolute top-[-30px] left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer z-20" onClick={onSave} title={hasContent ? "Save Changes" : "Nothing to save"}>
         {/* Top round handle part of clip */}
         <div className="w-12 h-14 bg-gradient-to-b from-[#e2e2e2] to-[#b3b3b3] rounded-t-full rounded-b-sm border border-[#a0a0a0] shadow-sm flex items-center justify-center relative -mb-3 z-0">
             <div className="w-5 h-5 rounded-full bg-gradient-to-b from-[#b3b3b3] to-[#808080] shadow-inner flex items-center justify-center">
                 <div className="w-2 h-2 rounded-full bg-gray-900 opacity-60"></div>
             </div>
         </div>
         {/* Main wide clip body attaching to paper */}
         <div className="w-24 h-6 bg-gradient-to-b from-[#d1d1d1] to-[#a3a3a3] border-b-2 border-[#808080] border-x border-[#b0b0b0] rounded-[2px] shadow-[0_5px_10px_rgba(0,0,0,0.2)] flex items-end px-1 pb-[2px] z-10">
             <div className="w-full h-[2px] bg-white opacity-40 rounded-full"></div>
         </div>
         {/* Visual hover tip */}
         <div className="absolute -top-6 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 hover:opacity-100 transition-opacity font-space pointer-events-none whitespace-nowrap">
           Click to Save
         </div>
      </div>

      {/* Background Watermark (Emblem + UPSC Symbol) */}
      <div className="absolute inset-0 z-0 pointer-events-none flex flex-col items-center justify-center overflow-hidden opacity-[0.06] select-none">
        <img 
          src={emblemUrl} 
          alt="Background Watermark" 
          className="w-[30%] max-w-[200px] object-contain filter contrast-125 mix-blend-multiply mb-4"
        />
        <div className="text-[60px] md:text-[100px] font-varela font-extrabold tracking-[0.4em] text-[#1e2d6b] uppercase">
          UPSC
        </div>
      </div>

      {/* Header Info */}
      <div className="text-center mb-6 relative z-10 flex flex-col items-center">
        <img 
          src={emblemUrl} 
          alt="National Emblem" 
          className="h-16 mb-2 opacity-80" 
          style={{ mixBlendMode: 'multiply' }}
        />
        <h1 className="text-2xl text-[#1e2d6b] font-varela leading-tight tracking-[-0.5px]">
          union public service<br />
          commission
        </h1>
      </div>

      {/* Dashed Separator */}
      <div className="w-full border-b border-dashed border-[#1e2d6b] opacity-60 mb-6 relative z-10"></div>

      {/* Details Area */}
      <div className="w-full text-left font-space text-[#1e2d6b] text-sm mb-6 uppercase tracking-wider space-y-2 relative z-10">
        <div className="flex gap-4">
          <span className="opacity-80 w-24">DATE:</span>
          <span>{isToday ? `TODAY (${displayDate})` : displayDate}</span>
        </div>
        <div className="flex gap-4">
          <span className="opacity-80 w-24">ASPIRANT:</span>
          <span>HEY {aspirantName || 'ASPIRANT'}</span>
        </div>
      </div>

      {/* Dashed Separator */}
      <div className="w-full border-b border-dashed border-[#1e2d6b] opacity-60 mb-8 relative z-10"></div>

      {/* Content Area */}
      <div className="w-full flex-grow space-y-6 min-h-[250px] flex flex-col relative z-20">
        <input 
          type="text" 
          placeholder="ENTER TOPIC..."
          className="w-full text-lg font-varela font-bold text-[#1e2d6b] bg-transparent outline-none placeholder:opacity-40 uppercase tracking-wide"
          value={entry?.title || ''}
          onChange={(e) => onChange({ ...entry, title: e.target.value })}
        />

        <textarea
          className="w-full flex-grow resize-none font-space text-[#1e2d6b] bg-transparent outline-none placeholder:opacity-40 uppercase tracking-wider text-sm leading-8"
          placeholder="WRITE EVERYTHING DOWN...&#10;SYLLABUS COVERED, REVISION&#10;PRIORITISE WHAT MATTERS"
          value={entry?.content || ''}
          onChange={handleContentChange}
        />
      </div>

      {/* Footer Insight & Save Button Area */}
      <div className="w-full relative z-10 flex flex-col md:flex-row gap-4 items-center justify-between mt-auto pt-6 border-t border-dashed border-[#1e2d6b] border-opacity-60">
         <div className="w-full text-left truncate flex-1 pr-4">
             <input 
                type="text" 
                placeholder={`"${dailyQuotePlaceholder.toLowerCase()}"`}
                className="w-full text-xs font-space text-[#1e2d6b] bg-transparent outline-none placeholder:opacity-50 lowercase tracking-wide text-left italic hover:bg-[#e6dbb9] hover:bg-opacity-30 rounded transition-colors px-1"
                value={entry?.footer || ''}
                onChange={(e) => onChange({ ...entry, footer: e.target.value })}
                title="Write your own custom daily thought, or leave blank to ponder today's quoted thought"
              />
         </div>
          <button 
            onClick={onSave}
            title="Save Task Entry"
            className="flex-shrink-0 px-6 py-2 bg-[#1e2d6b] text-[#fcfaf5] font-space font-bold uppercase tracking-wider text-[10px] rounded-[2px] shadow-[2px_2px_0_rgba(30,45,107,0.3)] hover:translate-y-[1px] hover:shadow-[1px_1px_0_rgba(30,45,107,0.3)] active:translate-y-[2px] active:shadow-none transition-all flex items-center gap-2"
          >
            <span>LOG ENTRY</span>
          </button>
      </div>

    </motion.div>
  );
}
