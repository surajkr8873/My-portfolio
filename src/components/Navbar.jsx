import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import SoundFX from '../utils/soundFx';

export default function Navbar({ page, activeSection, onNavigateHome, onNavigateContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pillRef = useRef(null);
  const linkRefs = useRef({});
  const pillStateRef = useRef(null);
  const pillAnimRef = useRef(null);

  const moveWaterPill = useCallback((sectionId, animate = true) => {
    const waterPill = pillRef.current;
    const targetLink = sectionId ? linkRefs.current[sectionId] : null;
    if (!waterPill) return;

    if (!targetLink) {
      waterPill.classList.remove('is-visible');
      pillStateRef.current = null;
      return;
    }

    const padX = 4;
    const padY = 2;
    const next = {
      x: targetLink.offsetLeft - padX,
      y: targetLink.offsetTop - padY,
      w: targetLink.offsetWidth + padX * 2,
      h: targetLink.offsetHeight + padY * 2,
    };
    if (!next.w || !next.h) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!pillStateRef.current || !animate || reducedMotion) {
      waterPill.style.width = `${next.w}px`;
      waterPill.style.height = `${next.h}px`;
      waterPill.style.transform = `translate3d(${next.x}px, ${next.y}px, 0)`;
      waterPill.classList.add('is-visible');
      pillStateRef.current = next;
      return;
    }

    const prev = pillStateRef.current;
    if (
      Math.abs(prev.x - next.x) < 1 &&
      Math.abs(prev.y - next.y) < 1 &&
      Math.abs(prev.w - next.w) < 1
    ) {
      return;
    }

    if (pillAnimRef.current) pillAnimRef.current.cancel();

    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const horizontalTravel = Math.abs(dx) >= Math.abs(dy);
    const stretchX = horizontalTravel ? Math.min(1.36, 1.12 + Math.abs(dx) / 520) : 0.88;
    const stretchY = horizontalTravel ? Math.max(0.74, 0.9 - Math.abs(dx) / 1400) : 1.24;
    const midX = prev.x + dx * 0.52;
    const midY = prev.y + dy * 0.52;
    const midW =
      (prev.w + next.w) * 0.5 + (horizontalTravel ? Math.min(28, Math.abs(dx) * 0.14) : 0);
    const midH = (prev.h + next.h) * 0.5;

    pillAnimRef.current = waterPill.animate(
      [
        {
          transform: `translate3d(${prev.x}px, ${prev.y}px, 0) scale(1, 1)`,
          width: `${prev.w}px`,
          height: `${prev.h}px`,
          borderRadius: '54% 46% 52% 48% / 58% 52% 48% 42%',
        },
        {
          transform: `translate3d(${midX}px, ${midY}px, 0) scale(${stretchX.toFixed(3)}, ${stretchY.toFixed(3)})`,
          width: `${midW}px`,
          height: `${midH}px`,
          borderRadius:
            dx >= 0
              ? '42% 58% 58% 42% / 52% 48% 52% 48%'
              : '58% 42% 42% 58% / 48% 52% 48% 52%',
          offset: 0.44,
        },
        {
          transform: `translate3d(${next.x}px, ${next.y}px, 0) scale(0.92, 1.1)`,
          width: `${next.w}px`,
          height: `${next.h}px`,
          borderRadius: '48% 52% 47% 53% / 60% 44% 56% 40%',
          offset: 0.78,
        },
        {
          transform: `translate3d(${next.x}px, ${next.y}px, 0) scale(1, 1)`,
          width: `${next.w}px`,
          height: `${next.h}px`,
          borderRadius: '54% 46% 52% 48% / 58% 52% 48% 42%',
        },
      ],
      { duration: 560, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );

    waterPill.style.width = `${next.w}px`;
    waterPill.style.height = `${next.h}px`;
    waterPill.style.transform = `translate3d(${next.x}px, ${next.y}px, 0)`;
    waterPill.classList.add('is-visible');

    waterPill.classList.remove('is-rippling');
    void waterPill.offsetWidth;
    waterPill.classList.add('is-rippling');

    pillStateRef.current = next;
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targetId = page === 'home' ? activeSection : null;
    const raf = window.requestAnimationFrame(() => moveWaterPill(targetId, Boolean(pillStateRef.current)));
    return () => window.cancelAnimationFrame(raf);
  }, [page, activeSection, moveWaterPill]);

  useEffect(() => {
    const sync = () => {
      moveWaterPill(page === 'home' ? activeSection : null, false);
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(sync);
    }
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [page, activeSection, moveWaterPill]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    SoundFX.clickTap();
    setMenuOpen(false);
    onNavigateHome(id);
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    SoundFX.clickTap();
    setMenuOpen(false);
    onNavigateContact();
  };

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="container nav-inner">
        <a
          href="#home"
          className="brand"
          aria-label={`${PROFILE.name} Home`}
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <span className="brand-text">{PROFILE.initials}</span>
          <span className="brand-corner" aria-hidden="true" />
        </a>

        <nav
          className={`nav-links${menuOpen ? ' open' : ''}`}
          id="navLinks"
          aria-label="Primary Navigation"
        >
          <span ref={pillRef} className="nav-water-pill" aria-hidden="true" />
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              ref={(el) => {
                linkRefs.current[item.id] = el;
              }}
              href={`#${item.id}`}
              className={`nav-link${page === 'home' && activeSection === item.id ? ' active' : ''}`}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href="#contact"
            aria-current={page === 'contact' ? 'page' : undefined}
            className="btn-outline nav-contact-btn"
            onClick={handleContactClick}
          >
            <span>Contact</span>
            <svg
              className="arrow-icon"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" />
            </svg>
          </a>

          <button
            type="button"
            className={`menu-toggle${menuOpen ? ' open' : ''}`}
            id="menuToggle"
            aria-label="Toggle Menu"
            aria-expanded={String(menuOpen)}
            onClick={() => {
              SoundFX.clickTap();
              const nextOpen = !menuOpen;
              setMenuOpen(nextOpen);
              if (nextOpen && page === 'home') {
                window.requestAnimationFrame(() => moveWaterPill(activeSection, false));
              }
            }}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
