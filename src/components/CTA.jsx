import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ArrowRight, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useModal } from '../context/ModalContext';
import { useWindowSize } from '../hooks/useWindowSize';

export default function CTA() {
  const [ref, inView] = useInView(0.2);
  const { t } = useLanguage();
  const { openDemoModal, openInfoModal } = useModal();
  const { width } = useWindowSize();
  const isMobile = width < 640;
  const c = t.cta;

  return (
    <section style={{ padding: isMobile ? '70px 20px' : '110px 24px', background: 'linear-gradient(180deg, #04045E 0%, #060670 100%)', position: 'relative', overflow: 'hidden' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          maxWidth: 780, margin: '0 auto', textAlign: 'center',
          background: 'linear-gradient(145deg, rgba(185,250,60,0.08), rgba(185,250,60,0.02))',
          border: '1px solid rgba(185,250,60,0.2)',
          borderRadius: 32,
          padding: isMobile ? '48px 24px' : '80px 56px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 540, height: 540, background: 'radial-gradient(circle, rgba(185,250,60,0.07) 0%, transparent 68%)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: 0, left: '15%', right: '15%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(185,250,60,0.5), transparent)' }} />

        <motion.div
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 3.5, repeat: Infinity }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(185,250,60,0.1)', border: '1px solid rgba(185,250,60,0.3)', borderRadius: 99, padding: '6px 16px', marginBottom: 28 }}
        >
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#B9FA3C', display: 'inline-block' }} />
          <span style={{ color: '#B9FA3C', fontSize: 13, fontWeight: 600 }}>{c.badge}</span>
        </motion.div>

        <h2 style={{ fontSize: isMobile ? '26px' : 'clamp(30px, 4vw, 50px)', fontWeight: 900, color: '#fff', lineHeight: 1.1, marginBottom: 18, letterSpacing: '-1px' }}>
          {c.h2a}{' '}
          <span className="gradient-text">{c.h2b}</span>
        </h2>

        <p style={{ fontSize: isMobile ? 15 : 17, color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, marginBottom: 44, maxWidth: 480, margin: '0 auto 44px' }}>
          {c.subtitle}
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={openDemoModal} className="btn-primary" style={{ fontSize: isMobile ? 14 : 16, padding: isMobile ? '12px 24px' : '15px 32px' }}>
            <Calendar size={18} /> {c.btn1} <ArrowRight size={17} />
          </button>
          <button onClick={openInfoModal} className="btn-secondary" style={{ fontSize: isMobile ? 14 : 16, padding: isMobile ? '11px 24px' : '13px 32px' }}>
            {c.btn2}
          </button>
        </div>

        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13, marginTop: 26 }}>
          {c.footnote}
        </p>
      </motion.div>
    </section>
  );
}
