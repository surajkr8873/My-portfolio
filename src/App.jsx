import { useCallback, useEffect, useRef, useState } from 'react';
import AboutSection from './components/AboutSection';
import ContactPage from './components/ContactPage';
import EducationSection from './components/EducationSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import JourneySection from './components/JourneySection';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import WelcomeScreen from './components/WelcomeScreen';
import SoundFX from './utils/soundFx';

const CLICK_HAPTIC_SELECTOR = [
  '.card',
  '.pillar-box',
  '.quick-item',
  '.stat-item',
  '.skill-panel li',
  '.project-phone',
  '.tech-tags span',
  '.student-id-card',
  '.edu-tags span',
  '.journey-node',
  '.journey-chips span',
  '.contact-methods a',
  '.btn-solid',
  '.btn-outline',
].join(', ');

function getInitialPage() {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash === '#contact' ? 'contact' : 'home';
}

export default function App() {
  const [page, setPage] = useState(getInitialPage);
  const [showWelcome, setShowWelcome] = useState(() => getInitialPage() === 'home');
  const [homeWordmarkStart, setHomeWordmarkStart] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const progressRef = useRef(null);
  const dotGridRef = useRef(null);
  const navLockUntilRef = useRef(0);

  // Sync page title & hash changes (browser back/forward support)
  useEffect(() => {
    document.title =
      page === 'contact'
        ? 'Contact Suraj Kumar'
        : 'Suraj Kumar — Full-Stack Software Engineer';
  }, [page]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#contact') {
        setPage('contact');
        setShowWelcome(false);
      } else {
        setPage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll progress bar & subtle dotted-grid parallax
  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      ticking = false;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (dotGridRef.current) {
        dotGridRef.current.style.backgroundPosition = `0px ${(-scrollTop * 0.15).toFixed(1)}px`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [page]);

  // Delegated click-only haptic sound + card cursor spotlight sheen
  useEffect(() => {
    const onPointerDown = (e) => {
      const target = e.target?.closest?.(CLICK_HAPTIC_SELECTOR);
      if (target) SoundFX.clickTap();
    };

    const onPointerMove = (e) => {
      const card = e.target?.closest?.('.card, .contact-methods a');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
    };

    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  // Bidirectional Scroll Reveal (Up-to-Down & Down-to-Up) + Section Scroll-Spy
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      elements.forEach((el) => el.classList.add('visible'));
    } else {
      const vh = window.innerHeight || 800;
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        el.dataset.scrollPos = rect.top < vh * 0.5 ? 'above' : 'below';
      });

      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target;
            if (entry.isIntersecting) {
              el.classList.add('visible');
            } else {
              const rect = entry.boundingClientRect;
              const viewH = entry.rootBounds ? entry.rootBounds.height : window.innerHeight;
              if (rect.bottom <= 0) {
                el.dataset.scrollPos = 'above';
                el.classList.remove('visible');
              } else if (rect.top >= viewH) {
                el.dataset.scrollPos = 'below';
                el.classList.remove('visible');
              }
            }
          });
        },
        { threshold: 0.06, rootMargin: '0px 0px -18px 0px' }
      );

      elements.forEach((el) => revealObserver.observe(el));

      let spyObserver = null;
      if (page === 'home') {
        const sections = Array.from(document.querySelectorAll('main section[id]'));
        spyObserver = new IntersectionObserver(
          (entries) => {
            if (performance.now() < navLockUntilRef.current) return;
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                if (id) setActiveSection(id);
              }
            });
          },
          { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
        );
        sections.forEach((sec) => spyObserver.observe(sec));
      }

      return () => {
        revealObserver.disconnect();
        spyObserver?.disconnect();
      };
    }

    return undefined;
  }, [page]);

  const handleNavigateHome = useCallback(
    (sectionId = 'home') => {
      navLockUntilRef.current = performance.now() + 800;
      setActiveSection(sectionId);

      if (page !== 'home') {
        setShowWelcome(false);
        setHomeWordmarkStart(true);
        setPage('home');
        window.history.replaceState(null, '', `#${sectionId}`);
        window.setTimeout(() => {
          const target = document.getElementById(sectionId);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      } else {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    },
    [page]
  );

  const handleNavigateContact = useCallback(() => {
    setShowWelcome(false);
    setPage('contact');
    window.history.replaceState(null, '', '#contact');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleBackToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (page === 'home') {
      navLockUntilRef.current = performance.now() + 800;
      setActiveSection('home');
    }
  }, [page]);

  return (
    <>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <div ref={dotGridRef} className="dot-grid-bg" aria-hidden="true" />

      {showWelcome && (
        <WelcomeScreen
          onExitStart={() => setHomeWordmarkStart(true)}
          onDone={() => setShowWelcome(false)}
        />
      )}

      <Navbar
        page={page}
        activeSection={activeSection}
        onNavigateHome={handleNavigateHome}
        onNavigateContact={handleNavigateContact}
      />

      {page === 'home' ? (
        <main>
          <HeroSection wordmarkStart={homeWordmarkStart} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <JourneySection />
        </main>
      ) : (
        <ContactPage key="contact-page" />
      )}

      <Footer page={page} onBackToTop={handleBackToTop} />
    </>
  );
}
