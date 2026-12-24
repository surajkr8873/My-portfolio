import { useEffect, useState } from 'react';
import { HERO_STATS, PROFILE, SKILL_CATEGORIES } from '../data/portfolioData';
import DottedGlobe from './DottedGlobe';
import Wordmark from './Wordmark';

function StatIcon({ type }) {
  if (type === 'education') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    );
  }
  if (type === 'code') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    );
  }
  if (type === 'shield') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3 4 6v5c0 5 4 8 8 10 4-2 8-5 8-10V6z" />
        <path d="m8.5 12 2.5 2.5 4.5-5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

export default function HeroSection({ wordmarkStart }) {
  const [stageState, setStageState] = useState('waiting'); // waiting | entered | done

  useEffect(() => {
    if (stageState !== 'entered') return undefined;
    const t = window.setTimeout(() => setStageState('done'), 1300);
    return () => window.clearTimeout(t);
  }, [stageState]);

  const stageClass =
    stageState === 'waiting'
      ? ' stage-waiting'
      : stageState === 'entered'
        ? ' stage-entered'
        : '';

  const softwareSkills = SKILL_CATEGORIES[0].items;
  const cyberSkills = SKILL_CATEGORIES[1].items;

  return (
    <>
      <section id="home" className="hero section-full">
        <div className="container hero-container">
          <Wordmark
            text="PORTFOLIO"
            start={wordmarkStart}
            onComplete={() => setStageState('entered')}
          />

          <div className={`hero-grid${stageClass}`}>
            <div className="hero-content">
              <p className="hero-greeting reveal" style={{ '--stage-delay': '0ms' }}>
                Hello, I'm
              </p>
              <h1 className="hero-title hero-name reveal" style={{ '--stage-delay': '85ms' }}>
                {PROFILE.name}
              </h1>
              <p className="hero-roles reveal" style={{ '--stage-delay': '170ms' }}>
                <span>Full-Stack Software Engineer</span>
                <span className="role-sep">/</span>
                <span>Cybersecurity &amp; Ethical Hacking Learner</span>
              </p>
              <p className="hero-bio reveal" style={{ '--stage-delay': '255ms' }}>
                A driven BCA student at IGNOU building strong engineering foundations in Python,
                C++, HTML, CSS, and JavaScript. I craft clean, responsive digital experiences from
                the ground up while actively exploring cybersecurity, ethical hacking, and modern
                system architecture to turn ambitious ideas into reliable, secure real-world
                software.
              </p>

              <div className="hero-cta reveal" style={{ '--stage-delay': '340ms' }}>
                <a href="#projects" className="btn-solid">
                  <span>View Projects</span>
                  <svg
                    className="arrow-icon"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" />
                  </svg>
                </a>
                <a href={PROFILE.resumeUrl} download className="btn-outline">
                  Download Résumé
                </a>
              </div>
            </div>

            <div className="hero-visual reveal" style={{ '--stage-delay': '220ms' }}>
              <DottedGlobe />
            </div>
          </div>

          <div className={`stats-bar${stageClass}`}>
            {HERO_STATS.map((stat, idx) => (
              <div
                key={`${stat.label}-${stat.value}`}
                className="stat-item reveal"
                style={{ '--stage-delay': `${Math.min(idx * 85, 320)}ms` }}
              >
                <div className="stat-icon" aria-hidden="true">
                  <StatIcon type={stat.icon} />
                </div>
                <div className="stat-meta">
                  <span className="stat-label">{stat.label}</span>
                  <strong className="stat-value">{stat.value}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="role-strip reveal" aria-hidden="true">
        <div className="role-strip-row">
          <strong>Software Engineer</strong>
          <div className="role-strip-window">
            <div className="role-strip-track">
              <div className="role-strip-group">
                {softwareSkills.map((s) => (
                  <span key={`sw-a-${s}`}>{s}</span>
                ))}
              </div>
              <div className="role-strip-group">
                {softwareSkills.map((s) => (
                  <span key={`sw-b-${s}`}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="role-strip-row">
          <strong>Cybersecurity</strong>
          <div className="role-strip-window">
            <div className="role-strip-track">
              <div className="role-strip-group">
                {cyberSkills.map((s) => (
                  <span key={`cy-a-${s}`}>{s}</span>
                ))}
              </div>
              <div className="role-strip-group">
                {cyberSkills.map((s) => (
                  <span key={`cy-b-${s}`}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
