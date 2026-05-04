import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useInView } from '../hooks/useInView';
import { BarChart3, Users, FileText, Package, Database, Cpu, LineChart, Shield, Clock, CheckCircle, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useWindowSize } from '../hooks/useWindowSize';

const featureIcons = [BarChart3, Users, FileText, Package];
const statIcons    = [Clock, CheckCircle, Shield, TrendingUp];
const flowIcons    = [Database, Cpu, LineChart];

const flowStyles = [
  { iconColor: 'rgba(255,255,255,0.55)', labelColor: '#fff',    tag: null },
  { iconColor: '#B9FA3C',                labelColor: '#B9FA3C', tag: 'AI' },
  { iconColor: '#60a5fa',                labelColor: '#fff',    tag: null },
];

const PHASES = {
  wait0:   { next: 'travel0', duration: 2000, activeNode: 0, dotIndex: null },
  travel0: { next: 'pause',   duration: 1000, activeNode: 0, dotIndex: 0    },
  pause:   { next: 'travel1', duration: 400,  activeNode: 1, dotIndex: null },
  travel1: { next: 'wait2',   duration: 1000, activeNode: 1, dotIndex: 1    },
  wait2:   { next: 'wait0',   duration: 2000, activeNode: 2, dotIndex: null },
};

function DataFlowPipeline({ steps, inView }) {
  const [phase, setPhase] = useState('wait0');

  useEffect(() => {
    if (!inView) return;
    const cfg = PHASES[phase];
    const timer = setTimeout(() => setPhase(cfg.next), cfg.duration);
    return () => clearTimeout(timer);
  }, [phase, inView]);

  const { activeNode, dotIndex } = PHASES[phase];
  const ACTIVE_BORDER  = 'rgba(185,250,60,0.7)';
  const DEFAULT_BORDER = 'rgba(255,255,255,0.08)';
  const ACTIVE_GLOW    = '0 0 0 1px rgba(185,250,60,0.2), 0 0 24px rgba(185,250,60,0.18)';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {steps.map((step, i) => {
        const Icon     = flowIcons[i];
        const s        = flowStyles[i];
        const isLast   = i === steps.length - 1;
        const isActive = activeNode === i;

        return (
          <div key={step.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: `1px solid ${isActive ? ACTIVE_BORDER : DEFAULT_BORDER}`, borderRadius: 16, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16, position: 'relative', boxShadow: isActive ? ACTIVE_GLOW : 'none', transition: 'border-color 0.3s ease, box-shadow 0.3s ease' }}
            >
              <div style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0, background: isActive ? 'rgba(185,250,60,0.12)' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s ease' }}>
                <Icon size={22} color={isActive ? '#B9FA3C' : s.iconColor} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                  <span style={{ color: isActive ? '#fff' : s.labelColor, fontWeight: 700, fontSize: 14, transition: 'color 0.3s' }}>{step.label}</span>
                  {s.tag && <span style={{ fontSize: 10, fontWeight: 700, color: '#04045E', background: '#B9FA3C', borderRadius: 4, padding: '1px 6px' }}>{s.tag}</span>}
                </div>
                <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, lineHeight: 1.4 }}>{step.sub}</span>
              </div>
              <div style={{ width: 24, height: 24, borderRadius: '50%', flexShrink: 0, border: `1px solid ${isActive ? ACTIVE_BORDER : DEFAULT_BORDER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: isActive ? '#B9FA3C' : 'rgba(255,255,255,0.3)', transition: 'border-color 0.3s, color 0.3s' }}>
                {i + 1}
              </div>
            </motion.div>

            {!isLast && (
              <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: i * 0.2 + 0.3 }} style={{ position: 'relative', height: 48, width: 2 }}>
                <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, transform: 'translateX(-50%)', background: 'linear-gradient(180deg, rgba(185,250,60,0.4), rgba(185,250,60,0.15))' }} />
                <AnimatePresence>
                  {dotIndex === i && (
                    <motion.div key={`dot-${i}`} initial={{ top: '0%', opacity: 0 }} animate={{ top: '100%', opacity: 1 }} exit={{ opacity: 0 }} transition={{ top: { duration: 1, ease: 'easeInOut' }, opacity: { duration: 0.2 } }} style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', width: 8, height: 8, borderRadius: '50%', background: '#B9FA3C', boxShadow: '0 0 8px rgba(185,250,60,0.9)' }} />
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function Solution() {
  const [ref, inView] = useInView(0.15);
  const { t } = useLanguage();
  const { width } = useWindowSize();
  const isMobile = width < 768;
  const s = t.solution;

  return (
    <section style={{ padding: isMobile ? '70px 20px' : '100px 24px', background: '#04045E', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 700, height: 700, background: 'radial-gradient(circle, rgba(185,250,60,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: isMobile ? 40 : 64 }}>
          <span className="section-badge">{s.badge}</span>
          <h2 style={{ fontSize: isMobile ? '28px' : 'clamp(28px, 3.5vw, 44px)', fontWeight: 900, color: '#fff', lineHeight: 1.2, maxWidth: 620, margin: '0 auto', letterSpacing: '-0.5px' }}>
            {s.h2a}{' '}<span className="gradient-text">{s.h2b}</span>{' '}{s.h2c}
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? 32 : 64, alignItems: 'center' }}>
          {/* Feature list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {s.features.map((f, i) => {
              const Icon = featureIcons[i];
              return (
                <motion.div key={f.title} initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.1 }} whileHover={{ x: 6 }}
                  style={{ display: 'flex', gap: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '16px 20px', cursor: 'default' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(185,250,60,0.3)'; e.currentTarget.style.background = 'rgba(185,250,60,0.04)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(185,250,60,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={22} color="#B9FA3C" />
                  </div>
                  <div>
                    <p style={{ color: '#fff', fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{f.title}</p>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, lineHeight: 1.6 }}>{f.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right panel */}
          <motion.div initial={{ opacity: 0, x: isMobile ? 0 : 30, y: isMobile ? 30 : 0 }} animate={inView ? { opacity: 1, x: 0, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}
            style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(185,250,60,0.1)', borderRadius: 24, padding: isMobile ? '24px 20px' : '32px 28px', position: 'relative', overflow: 'hidden' }}
          >
            <div style={{ position: 'absolute', top: 0, left: '20%', right: '20%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(185,250,60,0.35), transparent)' }} />
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, letterSpacing: 1.8, textTransform: 'uppercase', marginBottom: 24, textAlign: 'center' }}>{s.flowLabel}</p>
            <DataFlowPipeline steps={s.flowSteps} inView={inView} />
            <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {s.stats.map((stat, i) => {
                const Icon = statIcons[i];
                return (
                  <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '12px 14px', textAlign: 'center' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, marginBottom: 5 }}>
                      <Icon size={11} color="rgba(185,250,60,0.55)" />
                      <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10, letterSpacing: 0.5 }}>{stat.label.toUpperCase()}</p>
                    </div>
                    <p style={{ color: '#B9FA3C', fontWeight: 800, fontSize: 19, lineHeight: 1, marginBottom: 3 }}>{stat.val}</p>
                    <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: 11 }}>{stat.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
