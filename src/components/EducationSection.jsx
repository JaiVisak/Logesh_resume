import React from 'react';
import { Award, GraduationCap, Code } from 'lucide-react';

const EducationSection = () => {
  const education = [
    { inst: "Sri Eshwar College of Engineering", degree: "Bachelor of Engineering (B.E.)", score: "CGPA: 7.6 (Vth-sem)", year: "2024-2028" },
    { inst: "S.B.O.A Matric & Higher Secondary School", degree: "Higher Secondary Education", score: "90.4%", year: "2023-2024" },
    { inst: "S.B.O.A Matric & Higher Secondary School", degree: "Secondary Education", score: "84.5%", year: "2021-2022" }
  ];

  const profiles = [
    { platform: "Leetcode", details: "Max Rating: 1560 | Global Rank: 232,545 | 30 Solved" },
    { platform: "Skill Rack", details: "730+ Problems Solved | 163 Bronze Badges" },
    { platform: "Oracle", details: "Certified Java Badge" }
  ];

  const certs = [
    { title: "Design Thinking for Beginners", issuer: "Udemy", year: "2026" },
    { title: "Mastering Data Structures & Algorithms", issuer: "Udemy", year: "2025" },
    { title: "Oracle Java Foundations", issuer: "Oracle Mylearn", year: "2025" },
    { title: "The Complete C++ Programming", issuer: "Udemy", year: "2025" },
    { title: "Introduction to C", issuer: "Sololearn", year: "2024" }
  ];

  return (
    <section id="education" className="section container">
      <div className="grid-2" style={{ alignItems: 'flex-start' }}>
        
        {/* Education */}
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem', fontFamily: 'var(--font-heading)' }}>
            <GraduationCap className="text-gradient" size={28} /> Academic Profile
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {education.map((edu, idx) => (
              <div key={idx} style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '2px solid rgba(0,0,0,0.1)' }}>
                <span style={{ position: 'absolute', left: '-7px', top: '0', width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent-blue)' }}></span>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  <h4 style={{ fontSize: '1.15rem', color: 'var(--text-primary)' }}>{edu.inst}</h4>
                  <span className="badge" style={{ fontSize: '0.7rem' }}>{edu.year}</span>
                </div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>{edu.degree}</p>
                <p style={{ color: 'var(--accent-blue)', fontWeight: '600', fontSize: '0.9rem' }}>{edu.score}</p>
              </div>
            ))}
          </div>

          {/* Coding Profiles */}
          <div style={{ marginTop: '4rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem', fontFamily: 'var(--font-heading)' }}>
              <Code className="text-gradient" size={28} /> Competitive Programming
            </h2>
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {profiles.map((prof, idx) => (
                  <li key={idx} style={{ paddingBottom: idx !== profiles.length - 1 ? '1.5rem' : '0', borderBottom: idx !== profiles.length - 1 ? '1px solid rgba(0,0,0,0.05)' : 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <strong style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>{prof.platform}</strong>
                    </div>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{prof.details}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', height: '100%' }}>
          
          {/* Achievements & Certifications */}
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem', fontFamily: 'var(--font-heading)' }}>
              <Award className="text-gradient" size={28} /> Honors & Certifications
            </h2>
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <div style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.8rem', fontSize: '1.1rem' }}>Notable Achievements</h4>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--accent-blue)' }}>🏆</span>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    <strong>1st Prize (₹2,000)</strong> at the National Level Ideathon - ROMEAS'25, RVS Technical Campus, Coimbatore (2025).
                  </p>
                </div>
              </div>
              
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>Licenses & Certifications</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.2rem', fontSize: '0.9rem' }}>
                {certs.map((cert, idx) => (
                  <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: idx !== certs.length - 1 ? '1px dashed rgba(0,0,0,0.05)' : 'none', paddingBottom: idx !== certs.length - 1 ? '0.8rem' : '0' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                      <span style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>{cert.title}</span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{cert.issuer}</span>
                    </div>
                    <span style={{ color: 'var(--accent-blue)', fontSize: '0.8rem', fontWeight: '600' }}>{cert.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
