import React, { createContext, useContext, useState } from 'react';

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [activeModal, setActiveModal] = useState(null); // 'demo', 'info', 'privacy', 'terms', 'cookie', null

  const openDemoModal = () => setActiveModal('demo');
  const openInfoModal = () => setActiveModal('info');
  const openPrivacyModal = () => setActiveModal('privacy');
  const openTermsModal = () => setActiveModal('terms');
  const openCookieModal = () => setActiveModal('cookie');
  const closeModal = () => setActiveModal(null);

  return (
    <ModalContext.Provider value={{ 
      activeModal, 
      openDemoModal, 
      openInfoModal, 
      openPrivacyModal, 
      openTermsModal, 
      openCookieModal, 
      closeModal 
    }}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};
