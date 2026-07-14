import React from 'react';
import { MessageSquare, HelpCircle, PhoneCall, Star } from 'lucide-react';

const ExplorePage = () => {
  return (
    <div className="section container" style={{ minHeight: '80vh', paddingTop: '120px', maxWidth: '1400px' }}>
      <h2 className="section-title" style={{ marginBottom: '4rem' }}>
        Portfolio <span className="text-gradient">Exploration</span>
      </h2>
      
      <div className="grid-4" style={{ marginTop: '2rem' }}>
        
        {/* Comments Column (Blue Tint) */}
        <div className="glass-panel" style={{ padding: '2rem', background: 'rgba(59, 130, 246, 0.04)', borderColor: 'rgba(59, 130, 246, 0.15)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
            <MessageSquare size={22} style={{ color: '#3b82f6' }} /> Comments
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flexGrow: 1 }}>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.2rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>"Great portfolio! The hardware projects look very impressive."</p>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.8rem', display: 'block', fontWeight: '500' }}>- Anonymous</span>
            </div>
            
            <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              <textarea placeholder="Leave a public comment..." style={{ width: '100%', padding: '1rem', borderRadius: '8px', background: 'rgba(0,0,0,0.1)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)', resize: 'vertical', minHeight: '100px', fontFamily: 'inherit', outline: 'none' }}></textarea>
              <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.75rem' }}>Post Comment</button>
            </div>
          </div>
        </div>

        {/* Queries Column (Emerald Tint) */}
        <div className="glass-panel" style={{ padding: '2rem', background: 'rgba(16, 185, 129, 0.04)', borderColor: 'rgba(16, 185, 129, 0.15)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
            <HelpCircle size={22} style={{ color: '#10b981' }} /> Queries
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: '1.6' }}>
            Have a question about my projects, embedded systems, or web development experience? Drop your query here.
          </p>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', flexGrow: 1 }}>
            <input type="text" placeholder="Your Name" style={{ width: '100%', padding: '1rem', borderRadius: '8px', background: 'rgba(0,0,0,0.1)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)', fontFamily: 'inherit', outline: 'none' }} />
            <input type="email" placeholder="Your Email" style={{ width: '100%', padding: '1rem', borderRadius: '8px', background: 'rgba(0,0,0,0.1)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)', fontFamily: 'inherit', outline: 'none' }} />
            <textarea placeholder="Your Query..." style={{ width: '100%', padding: '1rem', borderRadius: '8px', background: 'rgba(0,0,0,0.1)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)', resize: 'vertical', minHeight: '120px', fontFamily: 'inherit', outline: 'none', flexGrow: 1 }}></textarea>
            <button type="button" className="btn btn-outline" style={{ width: '100%', marginTop: 'auto', borderColor: '#10b981', color: '#10b981' }}>Submit Query</button>
          </form>
        </div>

        {/* Contact Column (Amethyst Tint) */}
        <div className="glass-panel" style={{ padding: '2rem', background: 'rgba(139, 92, 246, 0.04)', borderColor: 'rgba(139, 92, 246, 0.15)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
            <PhoneCall size={22} style={{ color: '#8b5cf6' }} /> Contact Info
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', flexGrow: 1 }}>
            <div>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Email</h4>
              <a href="mailto:logesh.b2024ece@sece.ac.in" style={{ color: 'var(--text-primary)', fontSize: '1.05rem', wordBreak: 'break-all', textDecoration: 'none' }}>
                logesh.b2024ece@sece.ac.in
              </a>
            </div>
            <div>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Phone</h4>
              <a href="tel:+910000000000" style={{ color: 'var(--text-primary)', fontSize: '1.05rem', textDecoration: 'none' }}>
                +91 0000000000
              </a>
            </div>
            <div>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>Location</h4>
              <p style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>
                Coimbatore, Tamil Nadu, India
              </p>
            </div>
            
            <div style={{ marginTop: 'auto', padding: '1.5rem', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '8px', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
              <p style={{ color: '#c4b5fd', fontSize: '0.9rem', fontWeight: '500', textAlign: 'center', lineHeight: '1.6' }}>
                I am currently open to freelance work, collaborations, and internship opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* Rating Column (Amber Tint) */}
        <div className="glass-panel" style={{ padding: '2rem', background: 'rgba(245, 158, 11, 0.04)', borderColor: 'rgba(245, 158, 11, 0.15)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
            <Star size={22} style={{ color: '#f59e0b' }} /> Rating
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: '1.6' }}>
            How would you rate your experience viewing this portfolio?
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flexGrow: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', padding: '1.5rem', background: 'rgba(0,0,0,0.1)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={28} style={{ color: 'rgba(245, 158, 11, 0.3)', cursor: 'pointer', transition: 'color 0.2s' }} />
              ))}
            </div>
            <textarea placeholder="Any additional feedback?" style={{ width: '100%', padding: '1rem', borderRadius: '8px', background: 'rgba(0,0,0,0.1)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)', resize: 'vertical', minHeight: '100px', fontFamily: 'inherit', outline: 'none' }}></textarea>
            <button type="button" className="btn btn-primary" style={{ width: '100%', marginTop: 'auto', background: '#f59e0b', color: '#451a03', fontWeight: '600', boxShadow: '0 4px 10px rgba(245, 158, 11, 0.2)' }}>Submit Rating</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ExplorePage;
