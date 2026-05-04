import React from 'react';
import { siteData } from '../data/content';
import { Video, FileText, Download, PlayCircle } from 'lucide-react';

const StudentDashboard = () => {
  // Simulando los cursos en los que el alumno está inscrito
  const enrolledCourses = [siteData.courses[0], siteData.courses[1]];

  return (
    <div className="container section">
      <div style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Mi Portal</h2>
        <p className="text-muted">Bienvenido a tu panel de estudiante. Aquí encontrarás tus clases en vivo y materiales.</p>
      </div>

      <div className="grid md:grid-cols-2">
        {enrolledCourses.map(course => (
          <div key={course.id} className="card" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', marginBottom: '2rem' }}>
              <div style={{ 
                width: '64px', height: '64px', borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0 
              }}>
                <img src={course.image} alt={course.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{course.title}</h3>
                <p className="text-muted" style={{ fontSize: '0.9rem' }}>Instructor: {course.instructor}</p>
              </div>
            </div>

            <div style={{ background: 'var(--color-background)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '1rem' }}>
                <Video size={18} color="var(--color-primary)" /> Próxima Clase en Vivo
              </h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>Sábado 20 de Mayo, 10:00 AM (Zoom)</p>
              <button className="btn btn-primary" style={{ width: '100%' }}>
                <PlayCircle size={18} /> Unirse a la sesión
              </button>
            </div>

            <div>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '1rem' }}>
                <FileText size={18} color="var(--color-secondary)" /> Materiales del Curso
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {course.materials.map((material, index) => (
                  <li key={index} style={{ 
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                    padding: '0.75rem 0', borderBottom: index < course.materials.length - 1 ? '1px solid var(--color-border)' : 'none'
                  }}>
                    <span style={{ fontSize: '0.9rem' }}>{material}</span>
                    <button style={{ color: 'var(--color-primary)' }} title="Descargar">
                      <Download size={18} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentDashboard;
