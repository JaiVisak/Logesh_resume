import React from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';

const ProjectsSection = () => {
  const projects = [
    {
      title: "Employee Management Architecture",
      year: "2024",
      image: "/project1.png",
      tech: ["Python", "Tkinter", "SQL", "Database Design"],
      desc: "Built a complete desktop application to manage employee records, attendance, and payroll. I created the frontend using Python and Tkinter, and connected it to an SQL database to handle the data efficiently, making administrative tasks much simpler."
    },
    {
      title: "Real-Time EV Charging IoT Platform",
      year: "2025",
      image: "/project2.png",
      tech: ["ESP32", "Firebase", "Machine Learning", "IoT", "Sensors"],
      desc: "Developed a smart IoT platform for EV charging. It uses hardware sensors (INA219, DS18B20) to monitor battery health in real-time, along with GPS tracking and Firebase for cloud connectivity. I also added machine learning to predict demand and optimize charging slot allocation."
    },
    {
      title: "AQUASENTINAL: AI River Monitoring",
      year: "2024",
      image: "/project3.png",
      tech: ["TinyML", "FFT", "Embedded C", "Hydrophone", "Solar IoT"],
      desc: "Created a remote monitoring system to detect illegal sand mining using underwater sounds. The device runs on solar power and uses TinyML with FFT to analyze acoustic signals from hydrophones. It continuously monitors the area and sends GPS alerts if suspicious activity is detected."
    }
  ];

  return (
    <section id="projects" className="section container">
      <div className="blob blob-2"></div>
      <h2 className="section-title">
        Selected <span className="text-gradient">Engineering Works</span>
      </h2>
      
      <div className="grid-3">
        {projects.map((project, index) => (
          <div key={index} className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--bg-card) 0%, transparent 100%)', zIndex: 1 }}></div>
              <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.8) contrast(1.2)' }} />
              <span className="badge" style={{ position: 'absolute', top: '1rem', right: '1rem', zIndex: 2, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}>
                {project.year}
              </span>
            </div>

            <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ color: 'var(--accent-gold)', fontWeight: '700', fontSize: '1.5rem', fontFamily: 'var(--font-heading)', opacity: 0.6 }}>0{index + 1}</span>
                <h3 style={{ fontSize: '1.3rem', flexGrow: 0, lineHeight: '1.3' }}>{project.title}</h3>
              </div>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {project.tech.map((t, i) => (
                  <span key={i} style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.2rem 0.6rem', borderRadius: '2px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {t}
                  </span>
                ))}
              </div>
              
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2.5rem', flexGrow: 1 }}>
                {project.desc}
              </p>
              
              <div style={{ display: 'flex', gap: '1.5rem', marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.5rem' }}>
                <a href="#" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: '500', transition: 'color 0.3s ease' }} className="hover-gold">
                  <Github size={18} /> Source Code
                </a>
                <a href="#" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: '500', transition: 'color 0.3s ease' }} className="hover-gold">
                  <ExternalLink size={18} /> Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
