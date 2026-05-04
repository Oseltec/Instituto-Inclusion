import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteData } from '../data/content';

const Hero = ({ setCurrentView }) => {
  return (
    <section className="section" style={{ 
      background: 'linear-gradient(135deg, #FFFDF8 0%, #FDEEE9 100%)',
      padding: '6rem 0',
      borderBottom: '1px solid var(--color-border)'
    }}>
      <div className="container" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '4rem',
        flexWrap: 'wrap'
      }}>
        <div style={{ flex: '1 1 400px' }} className="animate-fade-in">
          <span style={{ 
            color: 'var(--color-primary)', 
            fontWeight: 700, 
            letterSpacing: '1px',
            textTransform: 'uppercase',
            fontSize: '0.875rem'
          }}>
            Bienvenidos al Instituto
          </span>
          <h2 style={{ 
            fontSize: '3.5rem', 
            fontWeight: 800, 
            lineHeight: 1.1,
            margin: '1rem 0 1.5rem 0',
            color: 'var(--color-text-main)'
          }}>
            {siteData.tagline}
          </h2>
          <p className="text-muted" style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '500px' }}>
            Formamos profesionales capacitados para crear entornos educativos inclusivos. Únete a nuestra comunidad y transforma la educación.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#cursos" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
              Ver Cursos
            </a>
            <button className="btn btn-secondary" onClick={() => setCurrentView('dashboard')}>
              Ingresar al Portal <ArrowRight size={18} />
            </button>
          </div>
        </div>
        
        <div style={{ flex: '1 1 400px' }} className="animate-fade-in">
          <div style={{ 
            position: 'relative',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-lg)'
          }}>
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" 
              alt="Grupo diverso de estudiantes" 
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
            {/* Decoración Glassmorphism */}
            <div className="glass-panel" style={{
              position: 'absolute',
              bottom: '2rem',
              left: '-2rem',
              padding: '1rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--color-accent)' }}></div>
              <span style={{ fontWeight: 600 }}>Cursos en vivo por Zoom</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
