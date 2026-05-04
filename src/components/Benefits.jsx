import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { useLanguage } from '../context/LanguageContext';
import { useWindowSize } from '../hooks/useWindowSize';

export default function Benefits() {
  const [ref, inView] = useInView(0.08);
  const { t } = useLanguage();
  const { width } = useWindowSize();
  const isMobile = width < 640;
  const isTablet = width < 1024;
  const b = t.benefits;

  const cols = isMobile ? '1fr 1fr' : isTablet ? '1fr 1fr' : 'repeat(4, 1fr)';

  return (
    <section style={{ padding: isMobile ? '70px 20px' : '110px 24px', background: 'linear-gradient(180deg, #060670 0%, #04045E 100%)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: isMobile ? 40 : 72 }}
        >
          <span className="section-badge">{b.badge}</span>
          <h2 style={{ fontSize: isMobile ? '28px' : 'clamp(28px, 3.5vw, 44px)', fontWeight: 900, color: '#fff', lineHeight: 1.15, maxWidth: 440, margin: '0 auto', letterSpacing: '-0.5px' }}>
            {b.h2a}{' '}
            <span className="gradient-text">{b.h2b}</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: cols, gap: isMobile ? 14 : 20 }}>
          {b.items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(185,250,60,0.12)', borderRadius: 20, padding: isMobile ? '24px 18px' : '32px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden', cursor: 'default' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(185,250,60,0.3)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(185,250,60,0.08)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(185,250,60,0.12)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: 2, background: 'linear-gradient(90deg, transparent, #B9FA3C, transparent)' }} />
              <div style={{ fontSize: isMobile ? 28 : 36, fontWeight: 900, color: '#B9FA3C', lineHeight: 1, marginBottom: 14, letterSpacing: '-1px' }}>
                {item.value}
              </div>
              <h3 style={{ fontSize: isMobile ? 13 : 15, fontWeight: 700, color: '#fff', marginBottom: 8 }}>{item.label}</h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: isMobile ? 12 : 13, lineHeight: 1.65 }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
