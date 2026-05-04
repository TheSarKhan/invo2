import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Shield, Zap, Lock, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useWindowSize } from '../hooks/useWindowSize';

const icons = [Shield, Zap, Lock, Layers];
const badges = ['Maksimum Təhlükəsizlik', 'Məlumatların Gizliliyi', '7/24 Fasiləsiz Giriş', 'Yüksək Səviyyəli Şifrələmə', 'Avtomatik Yedəkləmə'];

export default function Trust() {
  const [ref, inView] = useInView(0.12);
  const { t } = useLanguage();
  const { width } = useWindowSize();
  const isMobile = width < 768;
  const tr = t.trust;

  return (
    <section style={{ padding: isMobile ? '70px 20px' : '110px 24px', background: '#04045E', position: 'relative' }}>
      <div className="section-divider" />
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: isMobile ? 40 : 72 }}
        >
          <span className="section-badge">{tr.badge}</span>
          <h2 style={{ fontSize: isMobile ? '28px' : 'clamp(28px, 3.5vw, 44px)', fontWeight: 900, color: '#fff', lineHeight: 1.15, maxWidth: 500, margin: '0 auto', letterSpacing: '-0.5px' }}>
            <span className="gradient-text">{tr.h2a}</span>{' '}
            {tr.h2b}
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: 16, marginBottom: 48 }}>
          {tr.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                style={{ display: 'flex', gap: 18, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: '22px 24px', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(185,250,60,0.28)'; e.currentTarget.style.background = 'rgba(185,250,60,0.04)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
              >
                <div style={{ width: 46, height: 46, borderRadius: 12, background: 'rgba(185,250,60,0.1)', border: '1px solid rgba(185,250,60,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={21} color="#B9FA3C" strokeWidth={1.8} />
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 5 }}>{item.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14, lineHeight: 1.65 }}>{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            marginTop: isMobile ? 40 : 80,
            paddingTop: isMobile ? 32 : 60,
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: isMobile ? '24px 16px' : '40px 60px'
          }}
        >
          {badges.map(badge => (
            <div key={badge} style={{ position: 'relative', paddingLeft: '20px' }}>
              <div style={{ position: 'absolute', left: 0, top: '10px', width: 10, height: 2, background: '#B9FA3C', boxShadow: '0 0 12px rgba(185,250,60,0.5)' }} />
              <h3 style={{ color: '#fff', fontSize: isMobile ? '14px' : '18px', fontWeight: 800, marginBottom: '6px', letterSpacing: '-0.3px', textTransform: 'uppercase', opacity: 0.95 }}>
                {badge}
              </h3>
              <div style={{ width: '32px', height: '1px', background: 'rgba(185,250,60,0.2)' }} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
