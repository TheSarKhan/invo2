import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Smartphone, Eye, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useWindowSize } from '../hooks/useWindowSize';

const icons = [Smartphone, Eye, TrendingUp];

export default function HowItWorks() {
  const [ref, inView] = useInView(0.12);
  const { t } = useLanguage();
  const { width } = useWindowSize();
  const isMobile = width < 768;
  const h = t.howItWorks;

  return (
    <section id="how-it-works" style={{ padding: isMobile ? '70px 20px' : '110px 24px', background: '#04045E', position: 'relative', overflow: 'hidden' }}>
      <div className="section-divider" />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: isMobile ? 48 : 80 }}
        >
          <span className="section-badge">{h.badge}</span>
          <h2 style={{ fontSize: isMobile ? '28px' : 'clamp(28px, 3.5vw, 44px)', fontWeight: 900, color: '#fff', lineHeight: 1.15, maxWidth: 480, margin: '0 auto', letterSpacing: '-0.5px' }}>
            <span className="gradient-text">{h.h2a}</span>{' '}
            {h.h2b}
          </h2>
        </motion.div>

        <div style={{ position: 'relative' }}>
          {/* Connector line - hide on mobile */}
          {!isMobile && (
            <div style={{ position: 'absolute', top: 44, left: 'calc(16.66% + 20px)', right: 'calc(16.66% + 20px)', height: 1, background: 'linear-gradient(90deg, rgba(185,250,60,0.15), rgba(185,250,60,0.5), rgba(185,250,60,0.15))', zIndex: 0 }} />
          )}

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: isMobile ? 24 : 28, position: 'relative', zIndex: 1 }}>
            {h.steps.map((step, i) => {
              const Icon = icons[i];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 36 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.18 }}
                  style={{ textAlign: 'center' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #B9FA3C, #78fa3c)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 8px rgba(185,250,60,0.08), 0 8px 32px rgba(185,250,60,0.28)', position: 'relative' }}
                    >
                      <Icon size={30} color="#04045E" strokeWidth={2.2} />
                      <div style={{ position: 'absolute', top: -4, right: -4, width: 22, height: 22, borderRadius: '50%', background: '#04045E', border: '2px solid #B9FA3C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 900, color: '#B9FA3C' }}>
                        {i + 1}
                      </div>
                    </motion.div>
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: '24px 22px' }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(185,250,60,0.22)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'}
                  >
                    <div style={{ fontSize: 11, fontWeight: 800, color: 'rgba(185,250,60,0.5)', letterSpacing: 2, marginBottom: 10 }}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: '#fff', marginBottom: 10, lineHeight: 1.4 }}>{step.title}</h3>
                    <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14, lineHeight: 1.7 }}>{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
