import { useRef } from 'react';
import { SECONDARY_EDUCATION } from '../data/portfolioData';

export default function EducationSection() {
  const idCardRef = useRef(null);

  const handleIdPointerMove = (e) => {
    const card = idCardRef.current;
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(700px) rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 14).toFixed(2)}deg) translateY(-3px)`;
  };

  const handleIdPointerLeave = () => {
    if (idCardRef.current) idCardRef.current.style.transform = '';
  };

  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-index">04 // EDUCATION</span>
            <h2 className="section-title">Academic Background</h2>
            <p className="section-subtitle">
              A structured academic progression combining formal computer science coursework with
              hands-on self-learning.
            </p>
          </div>
          <p className="section-note">
            <span>Current programme</span>BCA at IGNOU · 2026–Present
          </p>
        </div>

        <div className="education-bento">
          <article className="card edu-card edu-featured reveal" data-reveal-dir="left">
            <div className="edu-top">
              <div className="edu-icon-box" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div className="edu-meta-right">
                <span className="edu-year">2026 – Present</span>
                <span className="edu-badge edu-badge-active">
                  <span className="status-pulse" />
                  Currently Pursuing
                </span>
              </div>
            </div>

            <div className="edu-featured-body">
              <div className="edu-featured-info">
                <div>
                  <span className="edu-step">01 · UNDERGRADUATE DEGREE</span>
                  <h3 className="edu-degree">Bachelor of Computer Application (BCA)</h3>
                  <p className="edu-school">Indira Gandhi National Open University (IGNOU)</p>
                  <p className="edu-note">
                    Building a strong theoretical and practical core in computer
                    applications—bridging university coursework with real-world full-stack
                    development, Linux workflows, and ethical hacking labs.
                  </p>
                </div>

                <div className="bca-highlights">
                  <div className="bca-stat">
                    <span className="bca-stat-label">Core Track</span>
                    <strong>Full-Stack &amp; DSA</strong>
                  </div>
                  <div className="bca-stat">
                    <span className="bca-stat-label">Specialization</span>
                    <strong>Cybersecurity &amp; Linux</strong>
                  </div>
                  <div className="bca-stat">
                    <span className="bca-stat-label">Approach</span>
                    <strong>Project-Driven</strong>
                  </div>
                </div>

                <div className="bca-roadmap">
                  <div className="bca-roadmap-head">
                    <span>DEGREE ROADMAP</span>
                    <strong>3-Year Programme</strong>
                  </div>
                  <div className="bca-steps">
                    <span className="bca-step-active">01 · Core CS &amp; Programming</span>
                    <span>02 · Databases, Web &amp; Networks</span>
                    <span>03 · Software Systems &amp; Capstone</span>
                  </div>
                </div>
              </div>

              <div
                ref={idCardRef}
                className="student-id-card"
                id="studentIdCard"
                aria-label="IGNOU BCA Student ID Card"
                onPointerMove={handleIdPointerMove}
                onPointerLeave={handleIdPointerLeave}
              >
                <div className="id-slot" aria-hidden="true" />

                <div className="id-header">
                  <div className="id-org">
                    <span className="id-org-code">IGNOU</span>
                    <span className="id-org-label">STUDENT IDENTITY CARD</span>
                  </div>
                  <div className="id-chip" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>

                <div className="id-profile">
                  <div className="id-avatar" aria-hidden="true">
                    <span>SK</span>
                  </div>
                  <div className="id-identity">
                    <strong className="id-name">SURAJ KUMAR</strong>
                    <span className="id-course">Bachelor of Computer Application</span>
                    <span className="id-verified">
                      <span className="status-pulse" />
                      Verified Student
                    </span>
                  </div>
                </div>

                <div className="id-fields">
                  <div>
                    <span className="id-field-label">PROGRAMME</span>
                    <strong>BCA (UG)</strong>
                  </div>
                  <div>
                    <span className="id-field-label">SESSION</span>
                    <strong>2026 – Present</strong>
                  </div>
                  <div>
                    <span className="id-field-label">LOCATION</span>
                    <strong>Patna, Bihar</strong>
                  </div>
                  <div>
                    <span className="id-field-label">FOCUS</span>
                    <strong>SWE &amp; Security</strong>
                  </div>
                </div>

                <div className="id-footer">
                  <div className="id-barcode" aria-hidden="true" />
                  <span className="id-serial">IGNOU // BCA-2026-SK</span>
                </div>
              </div>
            </div>
          </article>

          <div className="education-secondary">
            {SECONDARY_EDUCATION.map((item, idx) => (
              <article
                key={item.step}
                className="card edu-card reveal"
                data-reveal-dir={idx % 2 === 0 ? 'right' : 'left'}
                style={{ '--reveal-delay': `${(idx + 1) * 120}ms` }}
              >
                <div className="edu-meta">
                  <span className="edu-step">{item.step}</span>
                  <span className="edu-year">{item.year}</span>
                </div>
                <h3 className="edu-degree">{item.degree}</h3>
                <p className="edu-school">{item.school}</p>
                <p className="edu-note">{item.note}</p>
                <div className="edu-score-block">
                  <div className="edu-score-header">
                    <span>Board Score</span>
                    <strong>{item.score}</strong>
                  </div>
                  <div className="edu-bar" aria-hidden="true">
                    <span style={{ width: `${item.scorePercent}%` }} />
                  </div>
                </div>
                <div className="edu-tags edu-tags-sm">
                  {item.tags.map((tag, tagIdx) => (
                    <span key={tag} style={{ '--tag-delay': `${200 + tagIdx * 55}ms` }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
