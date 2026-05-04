import React from 'react';
import { useModal } from '../context/ModalContext';
import { CheckCircle, Zap, Shield, BarChart3, Users, Smartphone } from 'lucide-react';

const InfoModal = () => {
  const { activeModal, closeModal, openDemoModal } = useModal();
  const isModalOpen = activeModal === 'info';

  if (!isModalOpen) return null;

  const features = [
    { icon: <Zap size={20} />, title: 'Real-time Sinxronizasiya', desc: 'ERP məlumatlarınız millisaniyələr ərzində investor panelinə ötürülür.' },
    { icon: <Shield size={20} />, title: 'Maksimum Təhlükəsizlik', desc: 'Bütün məlumatlar AES-256 bank səviyyəli şifrələmə ilə qorunur.' },
    { icon: <BarChart3 size={20} />, title: 'AI Analitika', desc: 'Süni intellekt gələcək maliyyə risklərini və imkanlarını əvvəlcədən təxmin edir.' },
    { icon: <Users size={20} />, title: 'Investor Portfeli', desc: 'İnvestorlar birdən çox biznesi tək bir dashboard-dan izləyə bilər.' },
    { icon: <Smartphone size={20} />, title: 'Mobil Uyğunluq', desc: 'Dünyanın istənilən yerindən, istənilən cihazdan tam nəzarət imkanı.' },
    { icon: <CheckCircle size={20} />, title: 'Avtomatik Hesabat', desc: 'P&L, Cash Flow və digər maliyyə hesabatları hər saniyə hazırdır.' }
  ];

  const handleBackdropClick = (e) => {
    if (e.target.className === 'modal-overlay') {
      closeModal();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-content glass info-modal-content">
        <button className="close-btn" onClick={closeModal}>&times;</button>
        
        <div className="info-header">
          <h2 className="gradient-text">Niyə Invorent?</h2>
          <p>Biznesiniz və investorlarınız üçün tam şəffaflıq ekosistemi yaradın.</p>
        </div>

        <div className="info-grid">
          {features.map((f, i) => (
            <div key={i} className="info-item">
              <div className="info-icon">{f.icon}</div>
              <div className="info-text">
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="info-footer">
          <div className="info-cta-box">
            <p>Hələ də suallarınız var? Bizimlə əlaqə saxlayın və ya pulsuz demo tələb edin.</p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
              <button className="btn-primary" onClick={openDemoModal}>Demo İstəyin</button>
              <button className="btn-secondary" onClick={closeModal}>Bağla</button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .info-modal-content {
          max-width: 800px !important;
          max-height: 90vh;
          overflow-y: auto;
        }
        .info-header {
          margin-bottom: 32px;
        }
        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-bottom: 32px;
        }
        .info-item {
          display: flex;
          gap: 16px;
          background: rgba(255, 255, 255, 0.03);
          padding: 20px;
          border-radius: var(--radius-md);
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: var(--transition);
        }
        .info-item:hover {
          background: rgba(185, 250, 60, 0.05);
          border-color: rgba(185, 250, 60, 0.2);
          transform: translateY(-2px);
        }
        .info-icon {
          color: var(--lime);
          background: rgba(185, 250, 60, 0.1);
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          flex-shrink: 0;
        }
        .info-text h3 {
          font-size: 16px;
          font-weight: 700;
          margin-bottom: 6px;
          color: var(--white);
        }
        .info-text p {
          font-size: 13px;
          color: var(--text-sub);
          line-height: 1.5;
          margin-bottom: 0;
        }
        .info-footer {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding-top: 32px;
        }
        .info-cta-box {
          background: linear-gradient(135deg, rgba(185, 250, 60, 0.08), transparent);
          padding: 24px;
          border-radius: var(--radius-md);
          border: 1px solid rgba(185, 250, 60, 0.1);
        }
        
        @media (max-width: 650px) {
          .info-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default InfoModal;
