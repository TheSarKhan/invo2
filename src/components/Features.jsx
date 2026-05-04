import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { LayoutDashboard, DollarSign, FileBarChart, Cpu, Bell, Brain } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useWindowSize } from '../hooks/useWindowSize';

const icons = [LayoutDashboard, DollarSign, FileBarChart, Cpu, Bell, Brain];

export default function Features() {
  const [ref, inView] = useInView(0.08);
  const { t } = useLanguage();
  const { width } = useWindowSize();
  const isMobile = width < 640;
  const isTablet = width < 1024;
  const f = t.features;

  const cols = isMobile ? '1fr' : isTablet ? '1fr 1fr' : 'repeat(3, 1fr)';

  return (
    <section id="features" style={{ padding: isMobile ? '70px 20px' : '110px 24px', background: 'linear-gradient(180deg, #04045E 0%, #060670 100%)', position: 'relative' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: isMobile ? 40 : 72 }}
        >
          <span className="section-badge">{f.badge}</span>
          <h2 style={{ fontSize: isMobile ? '28px' : 'clamp(28px, 3.5vw, 44px)', fontWeight: 900, color: '#fff', lineHeight: 1.15, maxWidth: 480, margin: '0 auto', letterSpacing: '-0.5px' }}>
            {f.h2a}{' '}
            <span className="gradient-text">{f.h2b}</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: cols, gap: isMobile ? 14 : 20 }}>
          {f.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: '28px 26px', cursor: 'default', position: 'relative', overflow: 'hidden' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(185,250,60,0.28)'; e.currentTarget.style.background = 'rgba(185,250,60,0.05)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
              >
                <div style={{ width: 48, height: 48, borderRadius: 13, background: 'rgba(185,250,60,0.1)', border: '1px solid rgba(185,250,60,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                  <Icon size={22} color="#B9FA3C" strokeWidth={2} />
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: '#fff', marginBottom: 8 }}>{item.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14, lineHeight: 1.7 }}>{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
