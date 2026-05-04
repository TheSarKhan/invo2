import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useModal } from '../context/ModalContext';
import { useWindowSize } from '../hooks/useWindowSize';

const languages = [
  { code: 'az', label: 'Azərbaycan', short: 'AZ' },
  { code: 'en', label: 'English',    short: 'EN' },
];

function LangDropdown({ lang, toggle }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = languages.find(l => l.code === lang);

  useEffect(() => {
    const handler = e => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const select = (code) => { if (code !== lang) toggle(); setOpen(false); };

  return (
    <div ref={ref} style={{ position: 'relative', zIndex: 200 }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: open ? 'rgba(185,250,60,0.12)' : 'rgba(255,255,255,0.08)',
          border: `1px solid ${open ? 'rgba(185,250,60,0.4)' : 'rgba(255,255,255,0.18)'}`,
          borderRadius: 9, padding: '7px 12px',
          cursor: 'pointer', fontFamily: 'inherit', color: '#fff',
        }}
      >
        <Globe size={14} color="rgba(255,255,255,0.7)" />
        <span style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>
          {current.short}
        </span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={12} color="rgba(255,255,255,0.5)" />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            style={{
              position: 'absolute', top: 'calc(100% + 8px)', right: 0,
              minWidth: 160, background: 'rgba(4,4,80,0.98)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 12, overflow: 'hidden',
              boxShadow: '0 16px 48px rgba(0,0,0,0.6)',
              zIndex: 300,
            }}
          >
            {languages.map((l, i) => (
              <button key={l.code} onClick={() => select(l.code)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', padding: '11px 14px',
                  background: l.code === lang ? 'rgba(185,250,60,0.1)' : 'transparent',
                  border: 'none',
                  borderBottom: i < languages.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
                }}
                onMouseEnter={e => { if (l.code !== lang) e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; }}
                onMouseLeave={e => { if (l.code !== lang) e.currentTarget.style.background = 'transparent'; }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: l.code === lang ? '#B9FA3C' : 'rgba(255,255,255,0.4)', minWidth: 22 }}>{l.short}</span>
                  <span style={{ fontSize: 14, color: l.code === lang ? '#fff' : 'rgba(255,255,255,0.6)', fontWeight: l.code === lang ? 600 : 400 }}>{l.label}</span>
                </div>
                {l.code === lang && <Check size={14} color="#B9FA3C" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const { lang, t, toggle } = useLanguage();
  const { openDemoModal } = useModal();
  const { width } = useWindowSize();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = width <= 900;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    if (!isMobile && menuOpen) setMenuOpen(false);
  }, [isMobile, menuOpen]);

  const navLinks = [
    { label: t.nav.features,   href: '#features' },
    { label: t.nav.howItWorks, href: '#how-it-works' },
    { label: t.nav.industries, href: '#industries' },
    { label: t.nav.platform,   href: '#platform' },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled || menuOpen ? 'rgba(4,4,94,0.96)' : 'rgba(4,4,94,0.4)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: scrolled ? '1px solid rgba(185,250,60,0.12)' : '1px solid transparent',
      }}
    >
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '0 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 66,
      }}>

        {/* Logo */}
        <a href="#hero" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <span style={{ fontSize: isMobile ? 18 : 22, fontWeight: 800, letterSpacing: '-0.5px' }}>
            <span style={{ color: '#fff' }}>Invo</span>
            <span style={{ color: '#B9FA3C' }}>rent</span>
          </span>
        </a>

        {/* Desktop nav links */}
        {!isMobile && (
          <div className="nav-links" style={{ alignItems: 'center', gap: 28 }}>
            {navLinks.map(l => (
              <a key={l.href} href={l.href}
                style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.7)'}
              >{l.label}</a>
            ))}
          </div>
        )}

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>

          {/* Language selector — always visible */}
          <LangDropdown lang={lang} toggle={toggle} />

          {/* CTA button — desktop only */}
          {!isMobile && (
            <button
              className="nav-cta-btn btn-primary"
              onClick={openDemoModal}
              style={{ padding: '9px 20px', fontSize: 14 }}
            >
              {t.nav.cta}
            </button>
          )}

          {/* Hamburger — mobile only */}
          {isMobile && (
            <button
              className="nav-burger"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Menyu"
              style={{
                display: 'inline-flex',
                alignItems: 'center', justifyContent: 'center',
                width: 40, height: 40,
                background: menuOpen ? 'rgba(185,250,60,0.12)' : 'rgba(255,255,255,0.08)',
                border: `1px solid ${menuOpen ? 'rgba(185,250,60,0.4)' : 'rgba(255,255,255,0.18)'}`,
                borderRadius: 9, cursor: 'pointer', color: '#fff', padding: 0,
              }}
            >
              {menuOpen ? <X size={20} color="#fff" /> : <Menu size={20} color="#fff" />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMobile && menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            style={{
              background: 'rgba(4,4,80,0.98)',
              backdropFilter: 'blur(24px)',
              borderTop: '1px solid rgba(185,250,60,0.1)',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '16px 20px 24px', display: 'flex', flexDirection: 'column', gap: 2 }}>
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  style={{
                    color: 'rgba(255,255,255,0.85)', textDecoration: 'none',
                    fontSize: 18, fontWeight: 600,
                    padding: '13px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    display: 'block',
                  }}
                >{l.label}</motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.22 }}
                onClick={() => { openDemoModal(); setMenuOpen(false); }}
                className="btn-primary"
                style={{ marginTop: 20, width: '100%', justifyContent: 'center', fontSize: 15, padding: '13px' }}
              >
                {t.nav.cta}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
