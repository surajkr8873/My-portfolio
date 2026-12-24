import { ABOUT_PILLARS, ABOUT_QUICK_FACTS, PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-index">01 // ABOUT</span>
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">
              Blending software craftsmanship with a security-first mindset to build reliable
              digital experiences.
            </p>
          </div>
          <p className="section-note">
            <span>Mindset</span>Build fast, think deeply, and secure every layer
          </p>
        </div>

        <div className="about-bento">
          <div className="card about-main reveal" data-reveal-dir="left">
            <div className="about-top-row">
              <div className="card-tag">Who I Am</div>
              <span className="about-status">
                <span className="status-pulse" />
                Open to Projects &amp; Internships
              </span>
            </div>
            <h3 className="about-headline">
              Engineering clean software — and learning how systems stay secure.
            </h3>
            <p className="about-lead">
              I'm <strong>{PROFILE.name}</strong>, a Bachelor of Computer Application (BCA) student
              at IGNOU from <strong>Patna, Bihar</strong>. I love transforming raw curiosity into
              working code—whether it's designing smooth, responsive interfaces or dissecting how
              networks, Linux systems, and applications operate beneath the surface.
            </p>
            <p className="about-text">
              My toolkit combines <strong>Python</strong>, <strong>C++</strong>, and{' '}
              <strong>JavaScript</strong> with version control on <strong>Git/GitHub</strong> and
              daily practice on <strong>Linux</strong>. Instead of just writing code that works, I
              focus on writing software that scales cleanly, solves real problems, and respects
              security from day one.
            </p>

            <div className="about-pillars">
              {ABOUT_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.num}
                  className="pillar-box reveal"
                  style={{ '--reveal-delay': `${idx * 110}ms` }}
                >
                  <span className="pillar-num">{pillar.num}</span>
                  <strong>{pillar.title}</strong>
                  <p>{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="about-side">
            <div className="card terminal-card reveal" data-reveal-dir="right">
              <div className="terminal-header">
                <div className="terminal-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="terminal-title">suraj@linux: ~/profile</span>
              </div>
              <div className="terminal-body">
                <div className="term-line" style={{ '--term-delay': '160ms' }}>
                  <span className="term-prompt">$</span> whoami
                </div>
                <div className="term-output" style={{ '--term-delay': '275ms' }}>
                  Suraj Kumar — Aspiring Full-Stack Engineer &amp; Ethical Hacker
                </div>

                <div className="term-line" style={{ '--term-delay': '390ms' }}>
                  <span className="term-prompt">$</span> cat profile.json
                </div>
                <pre className="term-json" style={{ '--term-delay': '505ms' }}>
{`{
  "base": "Patna, Bihar, India",
  "degree": "BCA @ IGNOU (2026–Present)",
  "core": ["Python", "C++", "JavaScript"],
  "environment": ["Linux", "Git", "GitHub"],
  "mission": "Build · Break · Secure"
}`}
                </pre>

                <div className="term-line" style={{ '--term-delay': '620ms' }}>
                  <span className="term-prompt">$</span> echo $CURRENT_VIBE
                </div>
                <div className="term-output" style={{ '--term-delay': '735ms' }}>
                  Shipping creative web apps &amp; exploring cybersecurity labs
                  <span className="term-blink">▋</span>
                </div>
              </div>
            </div>

            <div
              className="card about-quick-card reveal"
              data-reveal-dir="right"
              style={{ '--reveal-delay': '120ms' }}
            >
              <div className="quick-grid">
                {ABOUT_QUICK_FACTS.map((fact, idx) => (
                  <div
                    key={fact.label}
                    className="quick-item reveal"
                    style={{ '--reveal-delay': `${idx * 85}ms` }}
                  >
                    <span className="quick-label">{fact.label}</span>
                    <strong>{fact.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
