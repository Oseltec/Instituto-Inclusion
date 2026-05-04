import React from 'react';
import { siteData } from '../data/content';
import { Calendar } from 'lucide-react';

const NewsList = () => {
  return (
    <section id="noticias" className="section" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="container">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Últimas Noticias</h2>
        
        <div className="grid md:grid-cols-2">
          {siteData.news.map((item) => (
            <div key={item.id} className="card" style={{ flexDirection: 'row', alignItems: 'center', overflow: 'hidden' }}>
              <div style={{ flex: '0 0 150px', height: '100%' }}>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                  <Calendar size={14} /> {item.date}
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                <p className="text-muted" style={{ fontSize: '0.9rem' }}>{item.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsList;
