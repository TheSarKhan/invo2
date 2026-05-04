import React from 'react';
import { useModal } from '../context/ModalContext';
import { FileText, ShieldAlert, Cookie } from 'lucide-react';

const LegalModal = () => {
  const { activeModal, closeModal } = useModal();
  
  const legalTypes = ['privacy', 'terms', 'cookie'];
  if (!legalTypes.includes(activeModal)) return null;

  const content = {
    privacy: {
      title: 'Gizlilik Siyasəti',
      icon: <ShieldAlert size={28} className="gradient-text" />,
      text: [
        'Məlumatların Toplanması: Biz sizin adınız, emailiniz və şirkət məlumatlarınızı yalnız xidmət keyfiyyətini artırmaq üçün toplayırıq.',
        'Təhlükəsizlik: Toplanan bütün məlumatlar ən yüksək səviyyəli şifrələmə üsulları ilə qorunur.',
        'Üçüncü tərəf: Sizin şəxsi məlumatlarınız heç bir halda üçüncü tərəflərə satılmır və ya paylaşılmır.',
        'Məlumatın silinməsi: İstifadəçi istədiyi vaxt öz məlumatlarının sistemimizdən tamamilə silinməsini tələb edə bilər.'
      ]
    },
    terms: {
      title: 'İstifadə Şərtləri',
      icon: <FileText size={28} className="gradient-text" />,
      text: [
        'Xidmətdən İstifadə: Invorent platformasından istifadə edərkən bütün yerli qanunvericilik qaydalarına əməl etməlisiniz.',
        'Hesab Məsuliyyəti: İstifadəçi öz hesab məlumatlarının və şifrəsinin gizli saxlanılmasına görə birbaşa məsuliyyət daşıyır.',
        'Mülkiyyət Hüququ: Platformada olan bütün dizayn və kodlar Invorent-ə məxsusdur və icazəsiz kopyalana bilməz.',
        'Dəyişikliklər: Biz istənilən vaxt bu şərtləri yeniləmə hüququnu özümüzdə saxlayırıq.'
      ]
    },
    cookie: {
      title: 'Cookie Siyasəti',
      icon: <Cookie size={28} className="gradient-text" />,
      text: [
        'Cookie nədir?: Biz saytımızın daha sürətli və fərdi işləməsi üçün kiçik cookie fayllarından istifadə edirik.',
        'Analitika: Google Analytics vasitəsilə anonim olaraq istifadəçi davranışlarını təhlil edirik.',
        'Seçim imkanı: Siz brauzerinizin tənzimləmələrindən cookieləri söndürə bilərsiniz, lakin bu saytın bəzi funksiyalarına təsir edə bilər.',
        'Yaddaş: Bəzi cookielər siz saytdan çıxdıqdan sonra avtomatik silinir, bəziləri isə növbəti girişiniz üçün saxlanılır.'
      ]
    }
  };

  const activeContent = content[activeModal];

  const handleBackdropClick = (e) => {
    if (e.target.className === 'modal-overlay') {
      closeModal();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-content glass legal-modal-content">
        <button className="close-btn" onClick={closeModal}>&times;</button>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '24px' }}>
          <div className="legal-icon-box">{activeContent.icon}</div>
          <h2 className="gradient-text" style={{ margin: 0, fontSize: '28px' }}>{activeContent.title}</h2>
        </div>

        <div className="legal-body">
          {activeContent.text.map((t, i) => (
            <div key={i} className="legal-paragraph">
              <div className="legal-bullet" />
              <p>{t}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '32px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '24px', textAlign: 'right' }}>
          <button className="btn-primary" onClick={closeModal}>Anladım</button>
        </div>
      </div>

      <style jsx>{`
        .legal-modal-content {
          max-width: 600px !important;
        }
        .legal-icon-box {
          background: rgba(185, 250, 60, 0.1);
          width: 54px;
          height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          border: 1px solid rgba(185, 250, 60, 0.2);
        }
        .legal-body {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .legal-paragraph {
          display: flex;
          gap: 16px;
        }
        .legal-bullet {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--lime);
          margin-top: 8px;
          flex-shrink: 0;
          box-shadow: 0 0 10px var(--lime);
        }
        .legal-paragraph p {
          color: var(--text-sub);
          font-size: 15px;
          line-height: 1.6;
          margin: 0;
        }
      `}</style>
    </div>
  );
};

export default LegalModal;
