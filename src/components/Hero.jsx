import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useModal } from '../context/ModalContext';
import { useWindowSize } from '../hooks/useWindowSize';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

function DashboardMockup() {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        position: 'relative',
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(24px)',
        border: '1px solid rgba(185,250,60,0.18)',
        borderRadius: 24,
        padding: 24,
        maxWidth: 460,
        width: '100%',
        boxShadow: '0 32px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, marginBottom: 3, letterSpacing: 0.5 }}>INVESTOR DASHBOARD</p>
          <p style={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>Q1 2024 Overview</p>
        </div>
        <motion.div
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ background: 'rgba(185,250,60,0.12)', border: '1px solid rgba(185,250,60,0.3)', borderRadius: 99, padding: '4px 11px', fontSize: 12, color: '#B9FA3C', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#B9FA3C', display: 'inline-block' }} />
          Live
        </motion.div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 18 }}>
        {[
          { label: 'Revenue', value: '$2.4M', change: '+18%' },
          { label: 'ROI', value: '32%', change: '+5%' },
          { label: 'Assets', value: '147', change: '+12' },
        ].map(card => (
          <div key={card.label} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '10px 12px' }}>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, marginBottom: 5 }}>{card.label}</p>
            <p style={{ color: '#fff', fontWeight: 800, fontSize: 17, marginBottom: 3 }}>{card.value}</p>
            <p style={{ color: '#B9FA3C', fontSize: 11, fontWeight: 600 }}>↑ {card.change}</p>
          </div>
        ))}
      </div>

      <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: '14px 14px 10px', marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>Cash Flow</p>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10 }}>Last 6 months</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 52 }}>
          {[40, 65, 50, 80, 70, 95].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.7, delay: i * 0.08 + 0.6 }}
              style={{ flex: 1, background: i === 5 ? 'linear-gradient(180deg, #B9FA3C, #78fa3c)' : 'rgba(185,250,60,0.22)', borderRadius: 4, minHeight: 4 }}
            />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 7 }}>
          {['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => (
            <span key={m} style={{ color: 'rgba(255,255,255,0.25)', fontSize: 10 }}>{m}</span>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        {[
          { label: 'Excavators', status: 'Active', count: 12, ok: true },
          { label: 'Cranes', status: 'Maintenance', count: 3, ok: false },
        ].map(eq => (
          <div key={eq.label} style={{ flex: 1, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 10, padding: 10 }}>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: 600, marginBottom: 3 }}>{eq.label}</p>
            <p style={{ color: eq.ok ? '#B9FA3C' : '#f59e0b', fontSize: 10, marginBottom: 5 }}>● {eq.status}</p>
            <p style={{ color: '#fff', fontSize: 22, fontWeight: 800 }}>{eq.count}</p>
          </div>
        ))}
      </div>

      <motion.div
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        style={{ position: 'absolute', top: -14, right: -14, background: 'linear-gradient(135deg, #B9FA3C, #78fa3c)', color: '#04045E', fontWeight: 800, fontSize: 12, padding: '7px 14px', borderRadius: 99, boxShadow: '0 4px 20px rgba(185,250,60,0.45)' }}
      >
        Real-time ✓
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const { t } = useLanguage();
  const { openDemoModal, openInfoModal } = useModal();
  const { width } = useWindowSize();
  const isMobile = width < 768;
  const isTablet = width < 1024;
  const h = t.hero;

  return (
    <section id="hero" style={{ minHeight: '100vh', background: 'linear-gradient(145deg, #04045E 0%, #0A0A78 55%, #060665 100%)', display: 'flex', alignItems: 'center', padding: isMobile ? '100px 20px 60px' : '120px 24px 90px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '15%', left: '5%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(185,250,60,0.07) 0%, transparent 65%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '5%', right: '0%', width: 700, height: 700, background: 'radial-gradient(circle, rgba(10,10,120,0.55) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: isTablet ? '1fr' : '1fr 1fr', gap: isTablet ? 48 : 64, alignItems: 'center' }}>
        {/* Left */}
        <div style={{ textAlign: isTablet ? 'center' : 'left', display: 'flex', flexDirection: 'column', alignItems: isTablet ? 'center' : 'flex-start' }}>
          <motion.div {...fadeUp(0.1)}>
            <span className="section-badge">{h.badge}</span>
          </motion.div>

          <motion.h1 {...fadeUp(0.2)} style={{ fontSize: isMobile ? '36px' : 'clamp(38px, 4.2vw, 58px)', fontWeight: 900, lineHeight: 1.08, color: '#fff', marginBottom: 22, letterSpacing: '-1.5px' }}>
            {h.h1a}{' '}
            <span className="gradient-text">{h.h1b}</span>{' '}
            {h.h1c}
          </motion.h1>

          <motion.p {...fadeUp(0.3)} style={{ fontSize: isMobile ? 15 : 17, color: 'rgba(255,255,255,0.62)', lineHeight: 1.75, marginBottom: 38, maxWidth: 460 }}>
            {h.subtitle}
          </motion.p>

          <motion.div {...fadeUp(0.38)} style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: isTablet ? 'center' : 'flex-start' }}>
            <button onClick={openDemoModal} className="btn-primary">
              {h.btn1} <ArrowRight size={17} />
            </button>
            <button onClick={openInfoModal} className="btn-secondary">
              {h.btn2}
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div {...fadeUp(0.48)} style={{ marginTop: 52, display: 'flex', gap: 0, width: '100%', maxWidth: isTablet ? 420 : '100%' }}>
            {[
              { value: h.stat1val, label: h.stat1label },
              { value: h.stat2val, label: h.stat2label },
              { value: h.stat3val, label: h.stat3label },
            ].map((s, i) => (
              <div key={s.label} style={{ flex: 1, paddingRight: isMobile ? 12 : 24, borderRight: i < 2 ? '1px solid rgba(255,255,255,0.08)' : 'none', paddingLeft: i > 0 ? (isMobile ? 12 : 24) : 0 }}>
                <p style={{ fontSize: isMobile ? 22 : 28, fontWeight: 900, color: '#B9FA3C', letterSpacing: '-0.5px', lineHeight: 1 }}>{s.value}</p>
                <p style={{ fontSize: isMobile ? 11 : 13, color: 'rgba(255,255,255,0.45)', marginTop: 5 }}>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right - hide on mobile to save space */}
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0, x: 48, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <DashboardMockup />
          </motion.div>
        )}
      </div>
    </section>
  );
}
