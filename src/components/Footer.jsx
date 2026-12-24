import { PROFILE } from '../data/portfolioData';

export default function Footer({ page, onBackToTop }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer reveal">
      <div className="container footer-inner">
        <div className="footer-left">
          <a
            href={page === 'contact' ? '#contact' : '#home'}
            className="brand brand-sm"
            aria-label="Back to top"
            onClick={(e) => {
              e.preventDefault();
              onBackToTop();
            }}
          >
            <span className="brand-text">{PROFILE.initials}</span>
            <span className="brand-corner" aria-hidden="true" />
          </a>
          <p className="footer-copy">
            &copy; {year} {PROFILE.name}.
          </p>
        </div>

        <nav className="social-links" aria-label="Social links">
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20 2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2ZM8.4 19H5.3V9.6h3.1ZM6.85 8.3a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6ZM19 19h-3v-5c0-1.3-.5-2-1.6-2-1.2 0-1.9.8-1.9 2v5h-3V9.6h2.9v1.3c.6-.9 1.6-1.5 3-1.5 2.5 0 3.6 1.6 3.6 4.3Z" />
            </svg>
            LinkedIn
          </a>
          <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.23-1.62-1.23-1.62-1-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15 1 1.7 2.6 1.2 3.24.92.1-.72.39-1.2.7-1.48-2.48-.28-5.08-1.24-5.08-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.1-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.11-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.27-2.6 5.21-5.09 5.49.4.35.76 1.02.76 2.06v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
            GitHub
          </a>
          <a href={PROFILE.gmailComposeUrl} target="_blank" rel="noopener noreferrer">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M1 5.1C1 3.6 2.6 3 3.8 3.9L12 10l8.2-6.1C21.4 3 23 3.6 23 5.1v13.5c0 .8-.6 1.4-1.4 1.4H18V9.8l-6 4.5-6-4.5V20H2.4c-.8 0-1.4-.6-1.4-1.4Z" />
            </svg>
            Gmail
          </a>
        </nav>

        <a
          href={page === 'contact' ? '#contact' : '#home'}
          className="back-to-top"
          onClick={(e) => {
            e.preventDefault();
            onBackToTop();
          }}
        >
          <span>Back to top</span>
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
            <path d="M8 12.5V3.5M8 3.5L4 7.5M8 3.5L12 7.5" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
