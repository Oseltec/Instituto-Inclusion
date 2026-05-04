import React from 'react';
import { BookOpen, User, LogOut } from 'lucide-react';
import { siteData } from '../data/content';

const Navbar = ({ currentView, setCurrentView }) => {
  return (
    <header style={{ 
      background: 'rgba(255, 255, 255, 0.9)', 
      backdropFilter: 'blur(10px)',
      position: 'sticky', 
      top: 0, 
      zIndex: 100,
      borderBottom: '1px solid var(--color-border)',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <div className="container" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '1rem 2rem'
      }}>
        <div 
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
          onClick={() => setCurrentView('home')}
        >
          <div style={{ 
            background: 'var(--color-primary)', 
            color: 'white', 
            padding: '0.5rem', 
            borderRadius: 'var(--radius-md)' 
          }}>
            <BookOpen size={24} />
          </div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-text-main)', margin: 0 }}>
            {siteData.companyName}
          </h1>
        </div>

        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {currentView === 'home' && (
            <>
              <a href="#cursos" style={{ fontWeight: 500, color: 'var(--color-text-main)' }}>Cursos</a>
              <a href="#noticias" style={{ fontWeight: 500, color: 'var(--color-text-main)' }}>Noticias</a>
            </>
          )}
          
          {currentView === 'home' ? (
            <button 
              className="btn btn-primary"
              onClick={() => setCurrentView('dashboard')}
            >
              <User size={18} />
              Mi Portal
            </button>
          ) : (
            <button 
              className="btn btn-outline"
              onClick={() => setCurrentView('home')}
            >
              <LogOut size={18} />
              Cerrar Sesión
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
