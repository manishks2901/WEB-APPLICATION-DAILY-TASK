import React, { useState, useEffect } from 'react';
import { X, Target, Plus, BarChart2, CheckCircle, AlertCircle, Trash2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function TestTrackerModal({ isOpen, onClose }) {
  const [tests, setTests] = useState([]);
  const [showForm, setShowForm] = useState(false);
  
  // New Test Form State
  const [formData, setFormData] = useState({
    name: '',
    type: 'Full Length',
    totalQs: 100,
    attempted: 0,
    correct: 0,
    logicalGuesses: 0,
    eliminations: 0,
    mistakes: ''
  });

  useEffect(() => {
    if (isOpen) {
      const stored = localStorage.getItem('upsc_test_scores');
      if (stored) {
        try { setTests(JSON.parse(stored)); } catch(e) {}
      }
    }
  }, [isOpen]);

  const saveTests = (newTests) => {
    setTests(newTests);
    localStorage.setItem('upsc_test_scores', JSON.stringify(newTests));
  };

  const calculateScore = (correct, attempted) => {
    const wrong = attempted - correct;
    const score = (correct * 2) - (wrong * 0.666);
    return Math.max(0, Number(score.toFixed(2))); // Prevent negative total basically, or allow negative
  };

  const handleAddTest = (e) => {
    e.preventDefault();
    const wrong = formData.attempted - formData.correct;
    if (wrong < 0) {
      alert("Correct answers cannot exceed Attempted questions!");
      return;
    }

    const newTest = {
      id: Date.now(),
      date: new Date().toISOString(),
      name: formData.name || `Mock Test ${tests.length + 1}`,
      type: formData.type,
      totalQs: formData.totalQs,
      attempted: formData.attempted,
      correct: formData.correct,
      wrong: wrong,
      logicalGuesses: formData.logicalGuesses,
      eliminations: formData.eliminations,
      mistakes: formData.mistakes,
      score: calculateScore(formData.correct, formData.attempted)
    };

    saveTests([newTest, ...tests]);
    setShowForm(false);
    
    // Reset Form
    setFormData({
      name: '',
      type: 'Full Length',
      totalQs: 100,
      attempted: 0,
      correct: 0,
      logicalGuesses: 0,
      eliminations: 0,
      mistakes: ''
    });
  };

  const handleDelete = (id) => {
    if (confirm("Delete this test record?")) {
      saveTests(tests.filter(t => t.id !== id));
    }
  };

  if (!isOpen) return null;

  // Chart Data mapping (Reverse to show chronological left-to-right)
  const chartData = [...tests].reverse().map((t, index) => ({
    name: `T${index + 1}`,
    score: t.score,
    fullName: t.name
  }));

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#1e2d6b]/80 backdrop-blur-md cursor-pointer"
        onClick={onClose}
      ></div>

      {/* Modal Box */}
      <div className="relative w-full max-w-6xl h-[90vh] bg-[#fcfaf5] rounded-[4px] border-4 border-[#1e2d6b] shadow-[0_30px_60px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden pointer-events-auto">
        
        {/* Header */}
        <div className="bg-[#1e2d6b] p-5 flex items-center justify-between border-b-4 border-[#8c2d33] flex-shrink-0">
          <div className="flex items-center gap-3">
            <Target className="text-[#f4ebd0]" size={24} />
            <h2 className="text-xl md:text-2xl font-varela font-bold text-[#fcfaf5] tracking-widest uppercase">
              Mock Test Analytics Vault
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="text-[#f4ebd0] hover:text-white bg-black/20 p-2 rounded-full hover:bg-black/40 transition-colors cursor-pointer"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col lg:flex-row gap-8 font-space text-[#1e2d6b]">
          
          {/* Left Column: Test List & Graph */}
          <div className="flex-1 flex flex-col gap-8 min-w-0">
            
            {/* Header / Add Button */}
            <div className="flex justify-between items-center border-b-2 border-dashed border-[#d4c5a0] pb-4">
               <div>
                  <h3 className="text-xl font-bold uppercase tracking-widest text-[#8c2d33]">Test History</h3>
                  <p className="text-[11px] uppercase tracking-widest text-[#8a8069] mt-1">{tests.length} Tests Logged</p>
               </div>
               <button 
                 onClick={() => setShowForm(!showForm)}
                 className="flex items-center gap-2 bg-[#2b614e] text-[#fcfaf5] px-4 py-2 rounded-[2px] text-xs font-bold uppercase tracking-widest hover:bg-[#1e2d6b] transition-colors shadow-sm"
               >
                 {showForm ? <X size={14} /> : <Plus size={14} />}
                 {showForm ? 'Cancel Test Log' : 'Log New Test'}
               </button>
            </div>

            {/* Progress Graph */}
            {tests.length > 0 && !showForm && (
              <div className="w-full bg-white p-6 border border-[#d4c5a0] shadow-[0_2px_10px_rgba(0,0,0,0.05)] rounded-[2px]">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e2d6b] mb-4">
                  <BarChart2 size={16} className="text-[#8c2d33]" /> Score Progression Trajectory
                </h4>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e6dbb9" />
                      <XAxis dataKey="name" tick={{fill: '#8a8069', fontSize: 10}} axisLine={false} tickLine={false} />
                      <YAxis tick={{fill: '#8a8069', fontSize: 10}} axisLine={false} tickLine={false} domain={[0, 200]} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#fcfaf5', borderColor: '#d4c5a0', fontFamily: '"Space Mono", monospace', fontSize: '10px' }}
                        cursor={{ fill: '#e6dbb9', opacity: 0.4 }}
                        formatter={(value) => [`${value} Marks`, "Net Score"]}
                      />
                      <Bar dataKey="score" fill="#1e2d6b" radius={[2, 2, 0, 0]} maxBarSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Test Cards List */}
            {!showForm && (
              <div className="flex flex-col gap-4">
                {tests.length === 0 ? (
                  <div className="p-10 border border-dashed border-[#d4c5a0] text-center bg-[#f8f1e5] rounded-[2px]">
                    <Target className="mx-auto text-[#8a8069] opacity-50 mb-3" size={32} />
                    <p className="text-sm font-bold uppercase tracking-widest text-[#8a8069]">No mock tests logged yet</p>
                    <p className="text-[10px] uppercase tracking-widest text-[#8a8069] mt-2 opacity-80">Click 'Log New Test' to add your first score.</p>
                  </div>
                ) : (
                  tests.map((test) => (
                    <div key={test.id} className="bg-white border border-[#d4c5a0] p-5 rounded-[2px] shadow-sm flex flex-col gap-4 relative group hover:border-[#8c2d33] transition-colors">
                      <button 
                        onClick={() => handleDelete(test.id)}
                        className="absolute top-4 right-4 text-[#8a8069] hover:text-[#8c2d33] opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete Test"
                      >
                        <Trash2 size={16} />
                      </button>

                      {/* Card Header */}
                      <div className="flex justify-between items-start border-b border-[#e2d6b3] pb-3">
                        <div>
                          <h4 className="font-varela text-lg font-bold text-[#1e2d6b] uppercase tracking-wide">{test.name}</h4>
                          <span className="inline-block mt-1 text-[9px] font-bold text-[#8c2d33] bg-[#f4ebd0] px-2 py-1 rounded-sm tracking-widest uppercase">
                            {test.type}
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-[#2b614e] tracking-tight">{test.score.toFixed(1)}</div>
                          <div className="text-[9px] uppercase tracking-widest text-[#8a8069] font-bold">Net Score</div>
                        </div>
                      </div>

                      {/* Card Stats Grid */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                         <div className="bg-[#f8f1e5] p-2 rounded-sm border border-[#e2d6b3]">
                            <div className="text-sm border-b border-[#d4c5a0] pb-1 mb-1 border-dashed">{test.attempted}/{test.totalQs}</div>
                            <div className="text-[8px] uppercase tracking-widest text-[#8a8069] font-bold">Attempted</div>
                         </div>
                         <div className="bg-[#f8f1e5] p-2 rounded-sm border border-[#e2d6b3]">
                            <div className="text-sm border-b border-green-300 pb-1 mb-1 border-dashed text-green-700">{test.correct}</div>
                            <div className="text-[8px] uppercase tracking-widest text-[#8a8069] font-bold">Correct</div>
                         </div>
                         <div className="bg-[#f8f1e5] p-2 rounded-sm border border-[#e2d6b3]">
                            <div className="text-sm border-b border-red-300 pb-1 mb-1 border-dashed text-red-700">{test.wrong}</div>
                            <div className="text-[8px] uppercase tracking-widest text-[#8a8069] font-bold">Wrong</div>
                         </div>
                         <div className="bg-[#f8f1e5] p-2 rounded-sm border border-[#e2d6b3]">
                            <div className="text-sm border-b border-purple-300 pb-1 mb-1 border-dashed text-purple-700">{test.correct > 0 ? ((test.correct / test.attempted) * 100).toFixed(0) : 0}%</div>
                            <div className="text-[8px] uppercase tracking-widest text-[#8a8069] font-bold">Accuracy</div>
                         </div>
                      </div>

                      {/* Strategy Stats */}
                      <div className="flex flex-wrap gap-4 pt-2">
                        <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-[#8c2d33] tracking-wider">
                          <AlertCircle size={12} /> Logical Guesses (Correct): <span className="text-[#1e2d6b]">{test.logicalGuesses}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-[#2b614e] tracking-wider">
                          <CheckCircle size={12} /> Elimination Success: <span className="text-[#1e2d6b]">{test.eliminations}</span>
                        </div>
                      </div>

                      {/* Mistakes Log */}
                      {test.mistakes && (
                        <div className="mt-2 bg-[#fffdf5] border border-dashed border-[#8c2d33]/40 p-3 rounded-sm">
                          <div className="text-[9px] uppercase tracking-widest text-[#8c2d33] font-bold mb-1">Mistakes & Learnings</div>
                          <p className="text-xs leading-relaxed text-[#1e2d6b] whitespace-pre-wrap">{test.mistakes}</p>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Right Column: Add Test Form (Overlay or Side Panel) */}
          {showForm && (
            <div className="w-full lg:w-96 flex-shrink-0 bg-white border border-[#1e2d6b] rounded-[2px] shadow-[10px_10px_0_rgba(30,45,107,0.1)] p-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#1e2d6b] mb-6 border-b-2 border-[#1e2d6b] pb-2">
                Log Mock Test Data
              </h3>
              
              <form onSubmit={handleAddTest} className="space-y-5">
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-[#8a8069] mb-1">Test Name / Source</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g. Vision IAS Abhyaas 1"
                    className="w-full bg-[#f8f1e5] border border-[#d4c5a0] rounded-sm px-3 py-2 text-xs uppercase tracking-wider focus:outline-none focus:border-[#1e2d6b]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-[#8a8069] mb-1">Type</label>
                    <select 
                       value={formData.type}
                       onChange={e => setFormData({...formData, type: e.target.value})}
                       className="w-full bg-[#f8f1e5] border border-[#d4c5a0] rounded-sm px-3 py-2 text-xs uppercase tracking-wider focus:outline-none focus:border-[#1e2d6b] cursor-pointer"
                    >
                      <option>Full Length</option>
                      <option>Sectional</option>
                      <option>CSAT</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-[#8a8069] mb-1">Total Qs</label>
                    <input 
                      type="number" 
                      required min="1"
                      value={formData.totalQs}
                      onChange={e => setFormData({...formData, totalQs: parseInt(e.target.value) || 0})}
                      className="w-full bg-[#f8f1e5] border border-[#d4c5a0] rounded-sm px-3 py-2 text-xs uppercase tracking-wider focus:outline-none focus:border-[#1e2d6b]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-dashed border-[#d4c5a0] pt-4 mt-2">
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-[#1e2d6b] mb-1">Attempted</label>
                    <input 
                      type="number" 
                      required min="0" max={formData.totalQs}
                      value={formData.attempted}
                      onChange={e => setFormData({...formData, attempted: parseInt(e.target.value) || 0})}
                      className="w-full bg-[#f8f1e5] border border-[#1e2d6b]/50 rounded-sm px-3 py-2 text-xs font-bold focus:outline-none focus:border-[#1e2d6b]"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-green-700 mb-1">Correct</label>
                    <input 
                      type="number" 
                      required min="0" max={formData.attempted}
                      value={formData.correct}
                      onChange={e => setFormData({...formData, correct: parseInt(e.target.value) || 0})}
                      className="w-full bg-[#f8f1e5] border border-green-500/50 rounded-sm px-3 py-2 text-xs font-bold text-green-700 focus:outline-none focus:border-green-600"
                    />
                  </div>
                </div>
                
                <div className="text-[10px] text-center font-bold uppercase tracking-widest opacity-80 mt-[-10px]">
                  Wrong: <span className="text-red-600">{Math.max(0, formData.attempted - formData.correct)}</span> 
                  &nbsp; | &nbsp; 
                  Est. Score: <span className="text-[#1e2d6b]">{(calculateScore(formData.correct, formData.attempted)).toFixed(2)}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-[#e2d6b3] pt-4 mt-2">
                  <div title="How many times did a logical guess turn out right?">
                    <label className="block text-[8px] font-bold uppercase tracking-widest text-[#8c2d33] mb-1">Logical Guesses (Right)</label>
                    <input 
                      type="number" min="0"
                      value={formData.logicalGuesses}
                      onChange={e => setFormData({...formData, logicalGuesses: parseInt(e.target.value) || 0})}
                      className="w-full bg-[#f8f1e5] border border-[#d4c5a0] rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-[#8c2d33]"
                    />
                  </div>
                  <div title="How many questions did you solve primarily by elimination?">
                    <label className="block text-[8px] font-bold uppercase tracking-widest text-[#2b614e] mb-1">Elimination (Right)</label>
                    <input 
                      type="number" min="0"
                      value={formData.eliminations}
                      onChange={e => setFormData({...formData, eliminations: parseInt(e.target.value) || 0})}
                      className="w-full bg-[#f8f1e5] border border-[#d4c5a0] rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-[#2b614e]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-[#8a8069] mb-1">Mistakes & Strategy Review</label>
                  <textarea 
                    value={formData.mistakes}
                    onChange={e => setFormData({...formData, mistakes: e.target.value})}
                    placeholder="e.g. Silly mistake in Polity framing. Read 'NOT correct' as 'correct'. Revise Parliament chapter."
                    className="w-full bg-[#f8f1e5] border border-[#d4c5a0] rounded-sm px-3 py-2 text-xs uppercase tracking-wider focus:outline-none focus:border-[#1e2d6b] min-h-[80px] resize-y"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#1e2d6b] text-[#fcfaf5] py-3 rounded-[2px] text-xs font-bold uppercase tracking-widest hover:bg-[#8c2d33] transition-colors shadow-md mt-4"
                >
                  SAVE TEST RECORD
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
