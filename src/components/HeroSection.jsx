import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ExternalLink } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';

const HeroSection = () => {
  const [showContact, setShowContact] = React.useState(false);
  const heroStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: '80px',
    flexWrap: 'wrap',
    gap: '4rem',
  };

  const nameStyle = {
    fontSize: 'clamp(3.5rem, 8vw, 5.5rem)',
    fontWeight: '700',
    lineHeight: '1.1',
    marginBottom: '1rem',
    fontFamily: 'var(--font-heading)'
  };

  const titleStyle = {
    fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
    color: 'var(--text-secondary)',
    marginBottom: '2.5rem',
    fontWeight: '400',
    fontFamily: 'var(--font-main)',
    letterSpacing: '0.5px'
  };

  const descStyle = {
    maxWidth: '650px',
    fontSize: '1.1rem',
    color: 'var(--text-muted)',
    marginBottom: '3rem',
    lineHeight: '1.8'
  };

  const socialStyle = {
    display: 'flex',
    gap: '1.5rem',
    marginTop: '2.5rem'
  };

  const iconStyle = {
    color: 'var(--text-secondary)',
    transition: 'color 0.3s ease, transform 0.3s ease',
    cursor: 'pointer'
  };

  return (
    <section id="about" className="container" style={heroStyle}>
      <div className="blob blob-1"></div>
      
      <div className="animate-fade-in" style={{ flex: '1 1 500px' }}>
        <h4 style={{ color: 'var(--accent-blue)', marginBottom: '1.5rem', fontWeight: '500', letterSpacing: '3px', fontSize: '0.9rem', textTransform: 'uppercase' }}>
          Embedded Systems & Software Engineering
        </h4>
        <h1 style={nameStyle}>Logesh B</h1>
        <h2 style={titleStyle}>Bridging Hardware Innovation & Web Technologies</h2>
        
        <p style={descStyle}>
          An Electronics and Communication Engineering (ECE) undergraduate passionate about bridging hardware and software through Embedded Systems, IoT, AI, and Full-Stack Development. As an NCC Cadet and athlete, I bring discipline, leadership, and a strong drive to build impactful engineering solutions.
        </p>

        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <Link to="/explore" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Explore Portfolio <ExternalLink size={16} />
          </Link>
          <div style={{ position: 'relative' }}>
            <button onClick={() => setShowContact(!showContact)} className="btn btn-outline" style={{ border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer' }}>
              <Mail size={16} /> Contact Me
            </button>
            {showContact && (
              <div style={{ position: 'absolute', top: '110%', left: '0', background: 'var(--bg-card)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: '150px', zIndex: 10, boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
                <a href="tel:+910000000000" className="btn btn-outline" style={{ border: 'none', justifyContent: 'flex-start' }}>📞 Phone</a>
                <a href="mailto:logesh.b2024ece@sece.ac.in" className="btn btn-outline" style={{ border: 'none', justifyContent: 'flex-start' }}>✉️ Email</a>
              </div>
            )}
          </div>
        </div>

        <div style={socialStyle}>
          <a href="https://github.com/logzxh" target="_blank" rel="noopener noreferrer" style={iconStyle} className="social-icon"><Github size={24} /></a>
          <a href="https://www.linkedin.com/in/logesh-b-4483523bb/" target="_blank" rel="noopener noreferrer" style={iconStyle} className="social-icon"><Linkedin size={24} /></a>
        </div>
      </div>
      
      <div className="animate-fade-in delay-1" style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}>
        <div style={{
          position: 'relative',
          width: '100%',
          maxWidth: '480px',
          aspectRatio: '4/3',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
          border: '1px solid rgba(0,0,0,0.05)'
        }}>
          <img 
            src="/logesh_profile.jpeg" 
            alt="Logesh B" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.15)', position: 'relative', zIndex: 0 }} 
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
