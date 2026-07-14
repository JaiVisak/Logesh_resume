import React, { useState } from 'react';

const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  const skillCategories = [
    {
      title: "Core Languages",
      skills: ["C", "C++", "Embedded C", "Javascript", "Java", "Verilog"]
    },
    {
      title: "Frameworks & Web",
      skills: ["Spring Boot", "Node.js", "Express", "React.js", "HTML5", "CSS3"]
    },
    {
      title: "Databases & Architecture",
      skills: ["SQL", "MongoDB", "Data Structures", "OOP Principles", "DBMS"]
    },
    {
      title: "Hardware & Tools",
      skills: ["ESP32", "Git / GitHub", "Postman", "CI/CD (Actions)", "Multisim", "VS Code"]
    }
  ];

  return (
    <section id="skills" className="section container">
      <h2 className="section-title">
        Technical <span className="text-gradient">Expertise</span>
      </h2>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
        {skillCategories.map((category, idx) => (
          <button 
            key={idx} 
            onClick={() => setActiveTab(idx)}
            className={`btn ${activeTab === idx ? 'btn-primary' : 'btn-outline'}`}
            style={{ 
              padding: '0.75rem 1.5rem', 
              border: activeTab !== idx ? '1px solid rgba(255,255,255,0.1)' : 'none' 
            }}
          >
            {category.title}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="glass-panel" style={{ padding: '3rem', borderTop: '4px solid var(--accent-blue)', animation: 'fadeIn 0.4s ease-out' }}>
          <h3 style={{ marginBottom: '2rem', color: 'var(--text-primary)', fontSize: '1.5rem', fontFamily: 'var(--font-heading)', textAlign: 'center' }}>
            {skillCategories[activeTab].title}
          </h3>
          <ul style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '2rem' }}>
            {skillCategories[activeTab].skills.map((skill, i) => (
              <li key={i} style={{ 
                color: 'var(--text-secondary)',
                fontSize: '1.1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-blue)' }}></span>
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
