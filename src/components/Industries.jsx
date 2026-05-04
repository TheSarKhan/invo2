import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { HardHat, Truck, Factory, ShoppingCart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useWindowSize } from '../hooks/useWindowSize';

const icons  = [HardHat, Truck, Factory, ShoppingCart];
const colors = ['#f59e0b', '#B9FA3C', '#60a5fa', '#a78bfa'];

export default function Industries() {
  const [ref, inView] = useInView(0.12);
  const { t } = useLanguage();
  const { width } = useWindowSize();
  const isMobile = width < 640;
  const isTablet = width < 1024;
  const ind = t.industries;

  const cols = isMobile ? '1fr 1fr' : isTablet ? '1fr 1fr' : 'repeat(4, 1fr)';

  return (
    <section id="industries" style={{ padding: isMobile ? '70px 20px' : '110px 24px', background: '#04045E', position: 'relative' }}>
      <div className="section-divider" />
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: isMobile ? 40 : 72 }}
        >
          <span className="section-badge">{ind.badge}</span>
          <h2 style={{ fontSize: isMobile ? '28px' : 'clamp(28px, 3.5vw, 44px)', fontWeight: 900, color: '#fff', lineHeight: 1.15, maxWidth: 500, margin: '0 auto', letterSpacing: '-0.5px' }}>
            {ind.h2a}{' '}
            <span className="gradient-text">{ind.h2b}</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: cols, gap: isMobile ? 14 : 20 }}>
          {ind.items.map((item, i) => {
            const Icon = icons[i];
            const color = colors[i];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: isMobile ? '22px 16px' : '28px 22px', textAlign: 'center', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${color}35`; e.currentTarget.style.boxShadow = `0 20px 56px ${color}12`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: `${color}12`, border: `1.5px solid ${color}28`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                  <Icon size={28} color={color} strokeWidth={1.8} />
                </div>
                <h3 style={{ fontSize: isMobile ? 14 : 17, fontWeight: 700, color: '#fff', marginBottom: 10 }}>{item.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: isMobile ? 12 : 13, lineHeight: 1.7 }}>{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
