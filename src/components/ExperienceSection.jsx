import React from 'react';

const ExperienceSection = () => {
  return (
    <section id="experience" className="section container">
      <h2 className="section-title">
        Professional <span className="text-gradient">Experience</span>
      </h2>
      
      <div className="glass-panel" style={{ overflow: 'hidden', padding: 0 }}>
        <div className="grid-2" style={{ gap: 0, alignItems: 'stretch' }}>
          
          <div style={{ position: 'relative', minHeight: '100%', display: 'flex' }}>
            <img 
              src="/internship.png" 
              alt="Automotive R&D Electronics" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent 0%, var(--bg-glass) 100%)' }}></div>
          </div>
          
          <div style={{ padding: '4rem 3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.8rem', marginBottom: '0.25rem', fontFamily: 'var(--font-heading)' }}>Industrial Trainee (R&D)</h3>
                <h4 style={{ color: 'var(--accent-blue)', fontWeight: '500', fontSize: '1.1rem', letterSpacing: '0.5px' }}>India Nippon Electricals Ltd. (INEL), Hosur</h4>
              </div>
              <span className="badge">2025</span>
            </div>
            
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '2rem' }}>
              During my time in the R&D department, I got hands-on with automotive electronics and ECU architectures. My day-to-day involved testing and validating embedded circuits, which gave me a really clear picture of how automotive products go from a simple idea to a fully functioning system.
            </p>
            
            <h5 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Core Competencies Acquired</h5>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {["RL78 Microcontrollers", "Embedded C", "Hardware Diagnostics", "CAN / SPI / I²C", "CS+ IDE", "Oscilloscopes"].map((skill, i) => (
                <span key={i} style={{ 
                  fontSize: '0.8rem', 
                  color: 'var(--text-secondary)', 
                  background: 'rgba(0,0,0,0.03)', 
                  border: '1px solid rgba(0,0,0,0.1)', 
                  padding: '0.3rem 0.8rem', 
                  borderRadius: '30px' 
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
