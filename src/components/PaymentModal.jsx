import React, { useState } from 'react';
import { X, CreditCard, ShieldCheck } from 'lucide-react';

const PaymentModal = ({ course, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePayment = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simular proceso de pago
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => onClose(), 2500);
    }, 1500);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0,0,0,0.5)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem'
    }}>
      <div className="card animate-fade-in" style={{ 
        width: '100%', 
        maxWidth: '450px',
        backgroundColor: '#fff',
        position: 'relative'
      }}>
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--color-text-muted)' }}
        >
          <X size={24} />
        </button>

        <div style={{ padding: '2rem 2rem 1.5rem', borderBottom: '1px solid var(--color-border)', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Completar Inscripción</h3>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>{course.title}</p>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text-main)', marginTop: '1rem' }}>
            ${course.price} <span style={{ fontSize: '1rem', fontWeight: 500 }}>{course.currency}</span>
          </div>
        </div>

        <div style={{ padding: '2rem' }}>
          {success ? (
            <div className="text-center" style={{ color: 'var(--color-accent)' }}>
              <ShieldCheck size={64} style={{ margin: '0 auto 1rem' }} />
              <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>¡Pago Exitoso!</h4>
              <p>Te hemos enviado el recibo y las instrucciones de acceso a tu correo.</p>
            </div>
          ) : (
            <form onSubmit={handlePayment}>
              <div className="mb-3">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>Correo electrónico</label>
                <input 
                  type="email" 
                  required
                  placeholder="tu@correo.com"
                  style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }} 
                />
              </div>
              <div className="mb-4">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>Nombre completo</label>
                <input 
                  type="text" 
                  required
                  placeholder="Tal como aparece en tu tarjeta"
                  style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }} 
                />
              </div>

              <button 
                type="submit" 
                className="btn btn-mp" 
                style={{ width: '100%', padding: '1rem' }}
                disabled={loading}
              >
                {loading ? 'Procesando...' : (
                  <>
                    <CreditCard size={20} />
                    Pagar con Mercado Pago
                  </>
                )}
              </button>
              
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                <ShieldCheck size={14} /> Pago seguro procesado por Mercado Pago
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
