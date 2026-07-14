import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import ExplorePage from './components/ExplorePage';

function HomePage({ visitorRole }) {
  return (
    <>
      <HeroSection />
      {visitorRole !== 'Others' && (
        <>
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
        </>
      )}
    </>
  );
}

function App() {
  const [visitorRole, setVisitorRole] = useState(() => {
    return localStorage.getItem('visitorRole') || null;
  });
  
  const [showGateway, setShowGateway] = useState(() => {
    return !localStorage.getItem('visitorRole');
  });

  const handleRoleSelect = (role) => {
    setVisitorRole(role);
    localStorage.setItem('visitorRole', role);
    setShowGateway(false);
  };

  const roles = ["Resource Person", "Business", "Job Related", "Class Advisor", "Student", "Others"];

  return (
    <>
      {showGateway && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.95)', backdropFilter: 'blur(10px)', zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
          <div className="glass-panel" style={{ padding: '3rem', maxWidth: '600px', width: '100%', textAlign: 'center', animation: 'fadeIn 0.5s ease-out', background: 'var(--bg-card)', borderTop: '4px solid var(--accent-blue)' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }} className="text-gradient">Welcome!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>Please select how you are visiting today:</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
              {roles.map((role) => (
                <button 
                  key={role} 
                  onClick={() => handleRoleSelect(role)}
                  className="btn btn-outline"
                  style={{ padding: '1rem', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)', fontSize: '1rem' }}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage visitorRole={visitorRole} />} />
          <Route path="/explore" element={<ExplorePage />} />
        </Routes>
      </main>
      <Footer />
      <ThemeToggle />
    </>
  );
}

export default App;
