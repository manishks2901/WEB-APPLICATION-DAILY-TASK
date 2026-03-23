import React, { useState, useEffect } from 'react';
import { X, BookOpen, Save } from 'lucide-react';
import { SYLLABUS_DATA } from '../utils/syllabusData';
import { OPTIONAL_SYLLABUS_DATA } from '../utils/optionalSyllabusData';

export default function SyllabusModal({ isOpen, onClose, activeSyllabus }) {
  const [customContent, setCustomContent] = useState('');
  const [saved, setSaved] = useState(false);

  // Load custom content from localStorage when modal opens
  useEffect(() => {
    if (activeSyllabus) {
      const key = `syllabus_custom_${activeSyllabus}`;
      const stored = localStorage.getItem(key);
      if (stored) setCustomContent(stored);
      else setCustomContent('');
      setSaved(false);
    }
  }, [activeSyllabus]);

  const handleSaveCustom = () => {
    const key = `syllabus_custom_${activeSyllabus}`;
    localStorage.setItem(key, customContent);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!isOpen || !activeSyllabus) return null;

  // Check all data sources: main syllabus, optional syllabus, or fallback to editable
  const data = SYLLABUS_DATA[activeSyllabus] || OPTIONAL_SYLLABUS_DATA[activeSyllabus] || null;
  const hasStructuredData = !!data;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#1e2d6b]/60 backdrop-blur-sm cursor-pointer"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-4xl bg-[#fcfaf5] rounded-[4px] border border-[#d4c5a0] shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col max-h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="bg-[#1e2d6b] p-5 md:p-6 flex items-center justify-between shadow-md relative z-10 border-b-4 border-[#8c2d33] flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <BookOpen className="text-[#f4ebd0] flex-shrink-0" size={22} />
            <h2 className="text-base md:text-xl font-varela font-bold text-[#fcfaf5] tracking-widest uppercase truncate">
              {hasStructuredData ? data.title : activeSyllabus}
            </h2>
          </div>
          <button 
            type="button"
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="text-[#f4ebd0] hover:text-white transition-colors bg-black/20 p-2 rounded-full hover:bg-black/40 flex-shrink-0 relative z-[100] cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 relative">

          <div className="relative z-10 font-space text-[#1e2d6b]">

            {/* ════════ STRUCTURED DATA VIEW ════════ */}
            {hasStructuredData && (
              <>
                {/* Mark Scheme Table (for Mains) */}
                {data.markScheme && (
                  <div className="mb-10">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#8c2d33] border-b-2 border-[#8c2d33] pb-2 mb-4">Mark Structure</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-[11px] border-collapse">
                        <thead>
                          <tr className="bg-[#1e2d6b] text-[#fcfaf5]">
                            <th className="p-2 text-left uppercase tracking-wider">Paper</th>
                            <th className="p-2 text-left uppercase tracking-wider">Subject</th>
                            <th className="p-2 text-right uppercase tracking-wider">Marks</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.markScheme.map((row, i) => (
                            <tr key={i} className={`border-b border-[#e2d6b3] ${i % 2 === 0 ? 'bg-[#f8f1e5]' : 'bg-[#fcfaf5]'}`}>
                              <td className="p-2 font-bold uppercase">{row.paper}</td>
                              <td className="p-2">{row.subject}</td>
                              <td className="p-2 text-right font-bold">{row.marks}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Papers & Topics */}
                {data.papers.map((paper, pIndex) => (
                  <div key={pIndex} className="mb-10">
                    <div className="flex items-center gap-3 mb-4 border-b-2 border-dashed border-[#1e2d6b]/30 pb-3">
                      <div className="w-8 h-8 bg-[#1e2d6b] text-[#fcfaf5] rounded-[2px] flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {pIndex + 1}
                      </div>
                      <h3 className="text-sm md:text-base font-varela font-bold uppercase tracking-wide text-[#1e2d6b]">
                        {paper.name}
                      </h3>
                    </div>

                    {paper.purpose && (
                      <p className="text-[11px] italic text-[#8a8069] mb-4 pl-11 leading-relaxed uppercase tracking-wide">
                        {paper.purpose}
                      </p>
                    )}

                    {paper.topics.length > 0 && (
                      <div className="pl-11 space-y-3">
                        {paper.topics.map((topic, tIndex) => (
                          topic.isSectionHeader ? (
                            <div key={tIndex} className="flex items-center gap-3 mt-6 mb-2 pt-4 border-t-2 border-[#1e2d6b]/20">
                              <div className="w-full bg-[#1e2d6b]/10 py-2 px-4 rounded-[2px]">
                                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#1e2d6b]">▎{topic.heading}</span>
                              </div>
                            </div>
                          ) : (
                            <div key={tIndex} className="flex gap-3 items-start border-b border-dotted border-[#d4c5a0] pb-3">
                              <span className="text-[10px] font-bold bg-[#e6dbb9] text-[#1e2d6b] px-2 py-1 rounded-[2px] flex-shrink-0 mt-0.5 uppercase tracking-wider border border-[#c4b590]">
                                {topic.heading.startsWith('Micro') ? '◈' : '●'}
                              </span>
                              <div>
                                <span className={`text-[11px] font-bold uppercase tracking-wider ${topic.heading.startsWith('Micro') ? 'text-[#2b614e]' : 'text-[#8c2d33]'}`}>{topic.heading}: </span>
                                <span className="text-[11px] leading-relaxed">{topic.detail}</span>
                              </div>
                            </div>
                          )
                        ))}
                      </div>
                    )}

                    {paper.topics.length === 0 && (
                      <div className="pl-11 p-6 bg-[#f8f1e5] border border-dashed border-[#d4c5a0] rounded-[2px] text-center">
                        <p className="text-xs text-[#8a8069] uppercase tracking-widest">
                          [ You will add your optional subject syllabus here ]
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </>
            )}

            {/* ════════ EDITABLE / PASTE VIEW (for subjects without pre-loaded data) ════════ */}
            {!hasStructuredData && (
              <div>
                <div className="border-b-2 border-dashed border-[#1e2d6b]/30 pb-4 mb-6">
                  <h3 className="text-lg font-varela font-bold uppercase tracking-widest text-[#8c2d33]">
                    {activeSyllabus}
                  </h3>
                  <p className="text-[11px] text-[#8a8069] mt-2 uppercase tracking-wide">
                    Paper I & II — 250 Marks Each — Total 500 Marks
                  </p>
                </div>

                <p className="text-[10px] text-[#8a8069] uppercase tracking-widest mb-3 flex items-center gap-2">
                  <BookOpen size={12} /> Paste or type your complete syllabus below. It will be saved locally.
                </p>

                <textarea
                  value={customContent}
                  onChange={(e) => setCustomContent(e.target.value)}
                  placeholder={`Paste your ${activeSyllabus} syllabus content here...\n\nExample:\nPaper I:\n1. Topic One — Description\n2. Topic Two — Description\n...\n\nPaper II:\n1. Topic One — Description\n2. Topic Two — Description`}
                  className="w-full min-h-[50vh] border border-[#d4c5a0] bg-[#f8f1e5] p-5 shadow-inner rounded-[2px] font-space text-[12px] text-[#1e2d6b] leading-relaxed resize-y focus:outline-none focus:ring-2 focus:ring-[#1e2d6b]/30 whitespace-pre-wrap"
                  spellCheck={false}
                />

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[9px] font-space text-[#8a8069] uppercase tracking-widest">
                    {customContent.length > 0 ? `${customContent.length} characters` : 'Empty'}
                  </span>
                  <button
                    onClick={handleSaveCustom}
                    className={`flex items-center gap-2 px-5 py-2 rounded-[2px] font-space text-[10px] font-bold uppercase tracking-widest transition-all shadow-md ${
                      saved 
                        ? 'bg-[#2b614e] text-[#fcfaf5]' 
                        : 'bg-[#1e2d6b] text-[#fcfaf5] hover:bg-[#8c2d33]'
                    }`}
                  >
                    <Save size={12} />
                    {saved ? 'SAVED ✓' : 'SAVE SYLLABUS'}
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
