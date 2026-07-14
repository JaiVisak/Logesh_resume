import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer id="contact" style={{ 
      background: '#0a0a0a', 
      padding: '6rem 0 3rem 0', 
      borderTop: '1px solid rgba(255,255,255,0.03)',
      marginTop: '6rem'
    }}>
      <div className="container">
        <div className="grid-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '4rem', marginBottom: '3rem' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }} className="text-gradient">Logesh B</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '400px', fontSize: '1.05rem', lineHeight: '1.8' }}>
              Building embedded systems, IoT platforms, and web applications. Open to new opportunities and collaborations.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', justifyContent: 'center' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1.2rem', fontFamily: 'var(--font-heading)', letterSpacing: '1px' }}>LET'S CONNECT</h3>
            <a href="mailto:logesh.b2024ece@sece.ac.in" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)', fontSize: '1.1rem', transition: 'color 0.3s ease' }}>
              <Mail size={20} color="var(--accent-gold)" /> logesh.b2024ece@sece.ac.in
            </a>
            <a href="tel:+917418254717" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)', fontSize: '1.1rem', transition: 'color 0.3s ease' }}>
              <Phone size={20} color="var(--accent-gold)" /> +91 7418254717
            </a>
            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.5rem' }}>
              <a href="https://github.com/logzxh" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '0.8rem', borderRadius: '50%' }}><Github size={20} /></a>
              <a href="https://www.linkedin.com/in/logesh-b-4483523bb/" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '0.8rem', borderRadius: '50%' }}><Linkedin size={20} /></a>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem', letterSpacing: '0.5px' }}>
          <span>&copy; {new Date().getFullYear()} Logesh B All rights reserved.</span>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <button 
              onClick={() => { localStorage.removeItem('visitorRole'); window.location.reload(); }}
              style={{ background: 'none', border: 'none', color: 'var(--accent-blue)', cursor: 'pointer', fontSize: '0.85rem', padding: 0 }}
              className="hover-gold"
            >
              Change Visitor Role
            </button>
            <span>Engineered with React & Vite.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
