import { useEffect, useState } from 'react';
import { CONTACT_OPEN_TAGS, PROFILE } from '../data/portfolioData';
import SoundFX from '../utils/soundFx';
import Wordmark from './Wordmark';

export default function ContactPage() {
  const [wordmarkStart, setWordmarkStart] = useState(false);
  const [stageState, setStageState] = useState('waiting');
  const [istTime, setIstTime] = useState('--:-- IST');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const startTimer = window.setTimeout(() => setWordmarkStart(true), 160);
    return () => window.clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (stageState !== 'entered') return undefined;
    const t = window.setTimeout(() => setStageState('done'), 1300);
    return () => window.clearTimeout(t);
  }, [stageState]);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const day = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          weekday: 'short',
        }).format(now);
        const time = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(now);
        setIstTime(`${day}, ${time.toUpperCase()} IST`);
      } catch {
        setIstTime('IST (UTC+5:30)');
      }
    };
    updateClock();
    const interval = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    SoundFX.clickTap();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  const stageClass =
    stageState === 'waiting'
      ? ' stage-waiting'
      : stageState === 'entered'
        ? ' stage-entered'
        : '';

  return (
    <main id="contact" className="contact-page">
      <div className="container contact-banner">
        <Wordmark
          text="SURAJ KUMAR"
          start={wordmarkStart}
          onComplete={() => setStageState('entered')}
        />
      </div>

      <div className={`container contact-layout${stageClass}`}>
        <div className="contact-left" style={{ '--stage-delay': '0ms' }}>
          <span className="about-status">
            <span className="status-pulse" />
            Available for Internships &amp; Projects
          </span>
          <h1 className="hero-title contact-heading">Get in touch</h1>
          <p className="hero-bio contact-subcopy">
            Have a web project, internship role, or collaboration idea? Reach out directly via
            Gmail, LinkedIn, GitHub, or phone — I'd love to connect.
          </p>

          <div className="contact-meta-grid">
            <div className="contact-meta-box">
              <span className="quick-label">Location</span>
              <strong>{PROFILE.location}</strong>
            </div>
            <div className="contact-meta-box">
              <span className="quick-label">Local Time (IST)</span>
              <strong id="liveIstClock">{istTime}</strong>
            </div>
            <div className="contact-meta-box">
              <span className="quick-label">Response</span>
              <strong>Usually &lt; 24 hrs</strong>
            </div>
          </div>

          <div className="contact-topics-box">
            <span className="quick-label">Open To Discuss</span>
            <div className="contact-open-tags">
              {CONTACT_OPEN_TAGS.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-right" style={{ '--stage-delay': '120ms' }}>
          <div className="contact-methods">
            <a
              href={PROFILE.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ '--stage-delay': '140ms' }}
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M1 5.1C1 3.6 2.6 3 3.8 3.9L12 10l8.2-6.1C21.4 3 23 3.6 23 5.1v13.5c0 .8-.6 1.4-1.4 1.4H18V9.8l-6 4.5-6-4.5V20H2.4c-.8 0-1.4-.6-1.4-1.4Z" />
              </svg>
              <span>
                Gmail
                <small>{PROFILE.email}</small>
              </span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ '--stage-delay': '220ms' }}
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20 2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2ZM8.4 19H5.3V9.6h3.1ZM6.85 8.3a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6ZM19 19h-3v-5c0-1.3-.5-2-1.6-2-1.2 0-1.9.8-1.9 2v5h-3V9.6h2.9v1.3c.6-.9 1.6-1.5 3-1.5 2.5 0 3.6 1.6 3.6 4.3Z" />
              </svg>
              <span>
                LinkedIn
                <small>{PROFILE.name}</small>
              </span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ '--stage-delay': '300ms' }}
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.23-1.62-1.23-1.62-1-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15 1 1.7 2.6 1.2 3.24.92.1-.72.39-1.2.7-1.48-2.48-.28-5.08-1.24-5.08-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.1-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.11-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.27-2.6 5.21-5.09 5.49.4.35.76 1.02.76 2.06v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              <span>
                GitHub
                <small>surajkr8873</small>
              </span>
            </a>

            <a href={PROFILE.phoneHref} style={{ '--stage-delay': '380ms' }}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>
                Phone
                <small>{PROFILE.phone}</small>
              </span>
            </a>
          </div>

          <div className="contact-quick-actions">
            <button
              type="button"
              className="btn-solid copy-email-btn"
              onClick={handleCopyEmail}
            >
              {copied ? 'Email Copied!' : 'Copy Email Address'}
            </button>
            <a href={PROFILE.resumeUrl} download className="btn-outline">
              Download Résumé
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
