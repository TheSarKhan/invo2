import React, { useState, useEffect } from 'react';
import { useModal } from '../context/ModalContext';
import emailjs from '@emailjs/browser';

const DemoModal = () => {
  const { activeModal, closeModal } = useModal();
  const isModalOpen = activeModal === 'demo';
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: ''
  });

  // Reset form when modal opens/closes
  useEffect(() => {
    if (!isModalOpen) {
      setTimeout(() => {
        setStatus('idle');
        setFormData({ name: '', company: '', email: '', phone: '', message: '' });
      }, 300);
    }
  }, [isModalOpen]);

  if (!isModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');

    // EmailJS konfiqurasiyası
    // QEYD: Bura öz EmailJS məlumatlarınızı daxil etməlisiniz:
    const SERVICE_ID = "service_b60nmbe"; 
    const TEMPLATE_ID = "template_25tjtwf";
    const PUBLIC_KEY = "f_IcvZiNORkj3RaPJ";

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      company: formData.company,
      phone: formData.phone,
      message: formData.message,
      to_email: 'serxan.babayev.06@gmail.com'
    };

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setStatus('success');
        // Modalın avtomatik bağlanması (2 saniyə sonra)
        setTimeout(() => closeModal(), 2500);
      }, (err) => {
        console.log('FAILED...', err);
        // Əgər hələ EmailJS qurulmayıbsa, test üçün uğurlu kimi göstərək (və ya xəta verək)
        // İndi real xətanı göstəririk
        setStatus('error');
      });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBackdropClick = (e) => {
    if (e.target.className === 'modal-overlay') {
      closeModal();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-content glass">
        <button className="close-btn" onClick={closeModal}>&times;</button>
        
        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div style={{ fontSize: '64px', marginBottom: '20px' }}>✅</div>
            <h2 className="gradient-text">Təşəkkür edirik!</h2>
            <p>Müraciətiniz qəbul olundu. Sizinlə tezliklə əlaqə saxlayacağıq.</p>
            <button className="btn-primary" onClick={closeModal} style={{ marginTop: '20px' }}>Bağla</button>
          </div>
        ) : (
          <>
            <h2 className="gradient-text">Demo İstəyin</h2>
            <p>Zəhmət olmasa aşağıdakı məlumatları daxil edin. Sizinlə tezliklə əlaqə saxlayacağıq.</p>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Ad Soyad</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  disabled={status === 'loading'}
                  placeholder="Ad və Soyadınız"
                  value={formData.name} 
                  onChange={handleChange} 
                />
              </div>
              <div className="form-group">
                <label>Şirkət</label>
                <input 
                  type="text" 
                  name="company" 
                  required 
                  disabled={status === 'loading'}
                  placeholder="Şirkətinizin adı"
                  value={formData.company} 
                  onChange={handleChange} 
                />
              </div>
              <div className="form-group">
                <label>Mail ünvanı</label>
                <input 
                  type="email" 
                  name="email" 
                  required 
                  disabled={status === 'loading'}
                  placeholder="email@example.com"
                  value={formData.email} 
                  onChange={handleChange} 
                />
              </div>
              <div className="form-group">
                <label>Əlaqə nömrəsi</label>
                <input 
                  type="tel" 
                  name="phone" 
                  required 
                  disabled={status === 'loading'}
                  placeholder="+994 (__) ___ __ __"
                  value={formData.phone} 
                  onChange={handleChange} 
                />
              </div>
              <div className="form-group">
                <label>Mesaj</label>
                <textarea 
                  name="message" 
                  rows="3" 
                  disabled={status === 'loading'}
                  placeholder="Əlavə qeydləriniz..."
                  value={formData.message} 
                  onChange={handleChange}
                ></textarea>
              </div>

              {status === 'error' && (
                <p style={{ color: '#ff4d4d', fontSize: '13px', marginBottom: '15px' }}>
                  Xəta baş verdi. Zəhmət olmasa bir az sonra yenidən cəhd edin.
                </p>
              )}

              <button 
                type="submit" 
                className="btn-primary" 
                disabled={status === 'loading'}
                style={{ width: '100%', marginTop: '10px', justifyContent: 'center' }}
              >
                {status === 'loading' ? 'Göndərilir...' : 'Göndər'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default DemoModal;
