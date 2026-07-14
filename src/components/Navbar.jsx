import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navStyle = {
    position: 'fixed',
    top: 0,
    width: '100%',
    padding: scrolled ? '1.2rem 3rem' : '2rem 3rem',
    background: scrolled ? 'rgba(18, 18, 18, 0.85)' : 'transparent',
    backdropFilter: scrolled ? 'blur(16px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
    transition: 'all 0.4s ease',
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const logoStyle = {
    fontSize: '1.8rem',
    fontWeight: '700',
    letterSpacing: '1px',
    fontFamily: 'var(--font-heading)'
  };

  const linksStyle = {
    display: 'flex',
    gap: '2.5rem',
    listStyle: 'none'
  };

  const linkItemStyle = {
    fontWeight: '500',
    fontSize: '0.9rem',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    cursor: 'pointer'
  };

  return (
    <nav style={navStyle}>
      <div style={logoStyle} className="text-gradient">BL</div>
      <ul style={linksStyle} className="nav-links" style={{ display: 'flex', gap: '2.5rem', listStyle: 'none', alignItems: 'center' }}>
        <li><a href="#about" style={linkItemStyle}>About</a></li>
        <li><a href="#experience" style={linkItemStyle}>Experience</a></li>
        <li><a href="#projects" style={linkItemStyle}>Projects</a></li>
        <li><a href="#skills" style={linkItemStyle}>Skills</a></li>
        <li><a href="#contact" className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.8rem' }}>Hire Me</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
