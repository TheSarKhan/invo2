import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useModal } from '../context/ModalContext';
import { useWindowSize } from '../hooks/useWindowSize';

export default function Footer() {
  const { t } = useLanguage();
  const { openPrivacyModal, openTermsModal, openCookieModal } = useModal();
  const { width } = useWindowSize();
  const isMobile = width < 768;
  const f = t.footer;

  const handleLegalClick = (link) => {
    if (link.includes('Gizlilik') || link.includes('Privacy')) openPrivacyModal();
    else if (link.includes('İstifadə') || link.includes('Terms')) openTermsModal();
    else if (link.includes('Cookie')) openCookieModal();
  };

  return (
    <footer style={{ background: '#020230', borderTop: '1px solid rgba(185,250,60,0.1)', padding: isMobile ? '48px 20px 28px' : '64px 24px 36px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : '1.6fr 1fr 1fr 1fr', gap: isMobile ? 32 : 48, marginBottom: 40 }}>
          {/* Brand - full width on mobile */}
          <div style={{ gridColumn: isMobile ? '1 / -1' : 'auto' }}>
            <a href="#hero" style={{ display: 'inline-block', marginBottom: 16, textDecoration: 'none' }}>
              <span style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.5px' }}>
                <span style={{ color: '#fff' }}>Invo</span><span style={{ color: '#B9FA3C' }}>rent</span>
              </span>
            </a>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, lineHeight: 1.75, maxWidth: 260, marginBottom: 0 }}>
              {f.brandDesc}
            </p>
          </div>

          {f.groups.map(g => (
            <div key={g.title}>
              <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 14, marginBottom: 18, letterSpacing: 0.2 }}>{g.title}</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {g.links.map(l => (
                  <button key={l} style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, transition: 'color 0.2s', background: 'none', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'left', fontFamily: 'inherit' }}
                    onMouseEnter={e => e.target.style.color = '#B9FA3C'}
                    onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div style={{ padding: '22px 0', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: 24, display: 'flex', gap: isMobile ? 16 : 36, flexWrap: 'wrap' }}>
          {[
            { icon: Mail, text: 'invorent@gmail.com' },
            { icon: Phone, text: '+994 50 201 71 64' },
            { icon: MapPin, text: 'Bakı, Azərbaycan' },
          ].map(({ icon: Icon, text }) => (
            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icon size={15} color="#B9FA3C" />
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: isMobile ? 13 : 14 }}>{text}</span>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'center', gap: 12 }}>
          <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: 13 }}>{f.copyright}</p>
          <div style={{ display: 'flex', gap: isMobile ? 16 : 24, flexWrap: 'wrap' }}>
            {f.legal.map(l => (
              <button key={l}
                onClick={() => handleLegalClick(l)}
                style={{ color: 'rgba(255,255,255,0.28)', fontSize: 13, transition: 'color 0.2s', background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'inherit' }}
                onMouseEnter={e => e.target.style.color = '#B9FA3C'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.28)'}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
