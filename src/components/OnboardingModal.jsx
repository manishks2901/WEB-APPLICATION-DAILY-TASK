import React, { useState } from 'react';
import { motion } from 'framer-motion';

const OPTIONAL_SUBJECTS = [
  "Agriculture", "Animal Husbandry and Veterinary Science", "Anthropology", "Botany", 
  "Chemistry", "Civil Engineering", "Commerce and Accountancy", "Economics", 
  "Electrical Engineering", "Geography", "Geology", "History", "Law", "Management", 
  "Mathematics", "Mechanical Engineering", "Medical Science", "Philosophy", "Physics", 
  "Political Science and International Relations", "Psychology", "Public Administration", 
  "Sociology", "Statistics", "Zoology", "Literature: Assamese", "Literature: Bengali", 
  "Literature: Bodo", "Literature: Dogri", "Literature: Gujarati", "Literature: Hindi", 
  "Literature: Kannada", "Literature: Kashmiri", "Literature: Konkani", "Literature: Maithili", 
  "Literature: Malayalam", "Literature: Manipuri", "Literature: Marathi", "Literature: Nepali", 
  "Literature: Oriya", "Literature: Punjabi", "Literature: Sanskrit", "Literature: Santali", 
  "Literature: Sindhi", "Literature: Tamil", "Literature: Telugu", "Literature: Urdu", "Literature: English"
];

export default function OnboardingModal({ onComplete }) {
  const [name, setName] = useState('');
  const [targetYear, setTargetYear] = useState('2025');
  const [optional, setOptional] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim().toUpperCase();
    if (cleanName && optional) {
      const profile = {
        name: cleanName,
        targetYear: targetYear,
        optional: optional,
        registeredAt: new Date().toISOString()
      };
      localStorage.setItem('upsc_user_profile', JSON.stringify(profile));
      onComplete(profile);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Blurred Backdrop */}
      <div className="absolute inset-0 bg-[#fcfaf5]/90 backdrop-blur-md"></div>

      {/* Modal */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-md bg-[#fffdf5] rounded-[4px] border-2 border-[#1e2d6b] shadow-[0_30px_60px_rgba(30,45,107,0.2)] p-10 text-center"
      >
        <div className="w-16 h-16 mx-auto mb-6 opacity-80" style={{ 
          backgroundImage: 'url(https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg)', 
          backgroundSize: 'contain', 
          backgroundRepeat: 'no-repeat', 
          backgroundPosition: 'center',
          filter: 'sepia(100%) hue-rotate(200deg) saturate(150%) brightness(50%)'
        }} />

        <h1 className="text-2xl font-varela font-bold text-[#1e2d6b] uppercase tracking-wider mb-2">
          New Registration
        </h1>
        <p className="text-[10px] font-space text-[#8a8069] uppercase tracking-widest mb-8">
          Initialize your Aspirant Profile
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 items-center w-full">
          <div className="w-full text-left">
            <label className="block text-[9px] font-space font-bold uppercase tracking-widest text-[#1e2d6b] mb-1 opacity-70">Aspirant Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. HEMANTH" 
              className="w-full text-sm font-space font-bold text-[#1e2d6b] uppercase tracking-widest bg-transparent border-b-2 border-[#d4c5a0] pb-2 outline-none focus:border-[#8c2d33] transition-colors placeholder:opacity-30"
              autoFocus
              maxLength={25}
              required
            />
          </div>

          <div className="w-full text-left">
            <label className="block text-[9px] font-space font-bold uppercase tracking-widest text-[#1e2d6b] mb-1 opacity-70">Target Exam Year</label>
            <select 
              value={targetYear}
              onChange={(e) => setTargetYear(e.target.value)}
              className="w-full text-sm font-space font-bold text-[#1e2d6b] uppercase tracking-widest bg-transparent border-b-2 border-[#d4c5a0] pb-2 outline-none focus:border-[#8c2d33] transition-colors cursor-pointer"
            >
              {[2024, 2025, 2026, 2027, 2028, 2029, 2030].map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          <div className="w-full text-left mb-4">
            <label className="block text-[9px] font-space font-bold uppercase tracking-widest text-[#1e2d6b] mb-1 opacity-70">Optional Subject</label>
            <select 
              value={optional}
              onChange={(e) => setOptional(e.target.value)}
              className="w-full text-sm font-space font-bold text-[#1e2d6b] uppercase tracking-widest bg-transparent border-b-2 border-[#d4c5a0] pb-2 outline-none focus:border-[#8c2d33] transition-colors cursor-pointer"
              required
            >
              <option value="" disabled>SELECT OPTIONAL</option>
              {OPTIONAL_SUBJECTS.map((sub) => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>

          <button 
            type="submit"
            disabled={!name.trim() || !optional}
            className="w-full py-3 bg-[#1e2d6b] text-[#fcfaf5] font-space font-bold uppercase tracking-[0.2em] text-[10px] rounded-[2px] shadow-[0_4px_15px_rgba(30,45,107,0.3)] hover:bg-[#8c2d33] hover:translate-y-[-2px] hover:shadow-[0_6px_20px_rgba(140,45,51,0.4)] disabled:opacity-50 disabled:cursor-not-allowed transition-all mt-2"
          >
            ENTER VAULT
          </button>
        </form>
      </motion.div>
    </div>
  );
}
