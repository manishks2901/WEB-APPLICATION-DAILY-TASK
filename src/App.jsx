import React, { useState, useEffect } from 'react';
import Dashboard from './pages/Dashboard';
import OnboardingModal from './components/OnboardingModal';

export default function App() {
  const emblemUrl = "https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg";

  // Simple state for editable global sticky notes
  const [stickies, setStickies] = useState({
    note1: 'GS\nPAPER\nIV',
    note2: 'PYQ\nLOG'
  });

  useEffect(() => {
    const savedNotes = localStorage.getItem('upsc_stickies');
    if (savedNotes) {
      setStickies(JSON.parse(savedNotes));
    }
  }, []);

  const updateSticky = (key, value) => {
    const newStickies = { ...stickies, [key]: value };
    setStickies(newStickies);
    localStorage.setItem('upsc_stickies', JSON.stringify(newStickies));
  };

  const [userProfile, setUserProfile] = useState(null);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    // Migration: If they only had the old name string, clear it and force full registration
    const oldName = localStorage.getItem('upsc_aspirant_name');
    if (oldName && !localStorage.getItem('upsc_user_profile')) {
      localStorage.removeItem('upsc_aspirant_name');
    }

    const savedProfile = localStorage.getItem('upsc_user_profile');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    } else {
      setShowOnboarding(true);
    }
  }, []);

  const handleProfileSubmit = (profile) => {
    setUserProfile(profile);
    setShowOnboarding(false);
  };

  const handleSignOut = () => {
    if (confirm('Are you sure you want to sign out and clear your profile?')) {
      localStorage.removeItem('upsc_user_profile');
      setUserProfile(null);
      setShowOnboarding(true);
    }
  };

  return (
    <div className="min-h-screen py-8 relative font-varela">
      {/* Sticky notes removed as per user request */}

      <header className="mb-10 text-center md:text-left flex flex-col md:flex-row items-center gap-4 relative z-20 px-4 md:px-12 pt-4">
        <div className="w-16 h-16 opacity-80 mix-blend-multiply flex-shrink-0" style={{ backgroundImage: `url(${emblemUrl})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', filter: 'sepia(100%) hue-rotate(200deg) saturate(150%) brightness(50%)' }} />
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-varela font-bold text-[#1e2d6b] drop-shadow-sm mb-1 tracking-tight">UPSC Aspirant Stack</h1>
          <p className="text-sm font-space tracking-widest text-[#1e2d6b] opacity-70 font-semibold uppercase">Daily Reset & Strategy Log</p>
        </div>
      </header>

      <main className="w-full xl:max-w-[95%] 2xl:max-w-[1800px] mx-auto">
        <Dashboard 
          aspirantName={userProfile?.name} 
          userProfile={userProfile} 
          onSignOut={handleSignOut} 
        />
      </main>
      
      {showOnboarding && <OnboardingModal onComplete={handleProfileSubmit} />}
      
      {/* Background decorations - slightly more subdued and academic in tone */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1] overflow-hidden opacity-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#d6e0f0] rounded-full blur-[100px]" />
        <div className="absolute top-[20%] right-[-10%] w-[30%] h-[50%] bg-[#ead6c3] rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[30%] bg-[#b8c9e1] rounded-full blur-[100px]" />
      </div>
    </div>
  );
}
