import React from 'react';
import { siteData } from '../data/content';
import { Clock, User } from 'lucide-react';

const CourseList = ({ onBuyClick }) => {
  return (
    <section id="cursos" className="section" style={{ backgroundColor: '#fff' }}>
      <div className="container">
        <div className="text-center mb-8">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Oferta de Cursos</h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Nuestros cursos están diseñados para brindar herramientas prácticas y teóricas sobre la inclusión educativa.
          </p>
        </div>

        <div className="grid md:grid-cols-3">
          {siteData.courses.map((course) => (
            <div key={course.id} className="card">
              <img 
                src={course.image} 
                alt={course.title} 
                style={{ height: '200px', objectFit: 'cover', width: '100%' }}
              />
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{course.title}</h3>
                <p className="text-muted mb-3" style={{ fontSize: '0.9rem', flex: 1 }}>{course.description}</p>
                
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Clock size={16} /> {course.duration}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <User size={16} /> {course.instructor}
                  </div>
                </div>

                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--color-border)'
                }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                    ${course.price} <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{course.currency}</span>
                  </span>
                  <button 
                    className="btn btn-primary" 
                    style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)' }}
                    onClick={() => onBuyClick(course)}
                  >
                    Inscribirse
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseList;
