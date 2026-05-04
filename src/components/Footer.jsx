import React from 'react';
import { siteData } from '../data/content';
import { BookOpen, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ 
      backgroundColor: '#292421', 
      color: '#fff',
      padding: '4rem 0 2rem 0',
      marginTop: 'auto'
    }}>
      <div className="container grid md:grid-cols-3" style={{ marginBottom: '3rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <BookOpen size={24} color="var(--color-secondary)" />
            <h3 style={{ fontSize: '1.25rem', margin: 0, color: '#fff' }}>{siteData.companyName}</h3>
          </div>
          <p style={{ color: '#a09c99', fontSize: '0.9rem', maxWidth: '300px' }}>
            Promoviendo la equidad y el aprendizaje a través de la educación y herramientas inclusivas de vanguardia.
          </p>
        </div>

        <div>
          <h4 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1.1rem' }}>Enlaces Rápidos</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><a href="#cursos" style={{ color: '#a09c99' }}>Oferta de Cursos</a></li>
            <li><a href="#noticias" style={{ color: '#a09c99' }}>Noticias y Actualidad</a></li>
            <li><a href="#" style={{ color: '#a09c99' }}>Política de Privacidad</a></li>
            <li><a href="#" style={{ color: '#a09c99' }}>Términos y Condiciones</a></li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1.1rem' }}>Contacto</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#a09c99', fontSize: '0.9rem' }}>
              <Mail size={16} /> {siteData.contactEmail}
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#a09c99', fontSize: '0.9rem' }}>
              <Phone size={16} /> +52 (55) 1234 5678
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#a09c99', fontSize: '0.9rem' }}>
              <MapPin size={16} /> Ciudad de México, México
            </li>
          </ul>
        </div>
      </div>

      <div className="container" style={{ borderTop: '1px solid #403a36', paddingTop: '2rem', textAlign: 'center', color: '#8a8683', fontSize: '0.85rem' }}>
        &copy; {new Date().getFullYear()} {siteData.companyName}. Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;
