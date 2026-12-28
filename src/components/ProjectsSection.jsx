import { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import SoundFX from '../utils/soundFx';

const viewProjectLabel = (
  <>
    View Project
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 15 15 5M5 5h10v10" />
    </svg>
  </>
);

export default function ProjectsSection() {
  const [current, setCurrent] = useState(0);
  const pagesRef = useRef(null);
  const dragStartRef = useRef({ x: null, y: null });
  const suppressClickRef = useRef(false);
  const wheelLockedRef = useRef(false);

  const total = PROJECTS.length;

  const select = useCallback(
    (nextIndex) => {
      const normalized = ((nextIndex % total) + total) % total;
      setCurrent(normalized);
      SoundFX.bookFlip();
      if (pagesRef.current) pagesRef.current.scrollTop = 0;
    },
    [total]
  );

  const previousIndex = (current - 1 + total) % total;
  const nextIndex = (current + 1) % total;
  const activeProject = PROJECTS[current];

  const handleStageWheel = useCallback(
    (event) => {
      if (Math.abs(event.deltaX) < 18 || Math.abs(event.deltaX) < Math.abs(event.deltaY)) return;
      event.preventDefault();
      if (wheelLockedRef.current) return;
      wheelLockedRef.current = true;
      select(current + (event.deltaX > 0 ? 1 : -1));
      window.setTimeout(() => {
        wheelLockedRef.current = false;
      }, 320);
    },
    [current, select]
  );

  const stageRef = useRef(null);
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    stage.addEventListener('wheel', handleStageWheel, { passive: false });
    return () => stage.removeEventListener('wheel', handleStageWheel);
  }, [handleStageWheel]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      select(current + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      select(current - 1);
    }
  };

  const handlePointerDown = (event) => {
    if (event.button !== 0) return;
    dragStartRef.current = { x: event.clientX, y: event.clientY };
    suppressClickRef.current = false;
  };

  const handlePointerUp = (event) => {
    const { x, y } = dragStartRef.current;
    if (x === null) return;
    const dx = event.clientX - x;
    const dy = event.clientY - y;
    dragStartRef.current = { x: null, y: null };
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      suppressClickRef.current = true;
      select(current + (dx < 0 ? 1 : -1));
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 250);
    }
  };

  const handlePointerCancel = () => {
    dragStartRef.current = { x: null, y: null };
    suppressClickRef.current = false;
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-index">03 // PROJECTS</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Practical builds focused on clean design, responsiveness, and real-world utility.
            </p>
          </div>
          <p className="section-note">
            <span>Source code</span>
            <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
              Explore my GitHub ↗
            </a>
          </p>
        </div>

        <div className="project-book" onKeyDown={handleKeyDown}>
          <div className="project-preview reveal" data-reveal-dir="left">
            <div className="project-phone">
              <div
                ref={pagesRef}
                className="project-pages"
                role="region"
                aria-label="Project preview"
                tabIndex={0}
              >
                {PROJECTS.map((project, idx) => (
                  <article
                    key={project.id}
                    id={project.id}
                    aria-labelledby={`title-${project.id}`}
                    hidden={idx !== current}
                  >
                    <img
                      className="project-cover"
                      src={project.image}
                      alt={project.imageAlt}
                      width={project.width}
                      height={project.height}
                      loading="lazy"
                    />
                    <h3 className="project-title" id={`title-${project.id}`}>
                      {project.title}
                    </h3>
                    <p className="project-summary">{project.summary}</p>
                    {project.bullets && (
                      <ul className="project-bullets">
                        {project.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                    {project.tags && (
                      <div className="project-footer">
                        <div className="tech-tags">
                          {project.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                        {project.linkUrl && (
                          <a
                            href={project.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            <span>{project.linkLabel}</span>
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
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
            {activeProject.liveUrl ? (
              <a
                className="btn-outline project-cta"
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {viewProjectLabel}
              </a>
            ) : (
              <button type="button" className="btn-outline project-cta" disabled>
                {viewProjectLabel}
              </button>
            )}
          </div>

          <div
            className="project-shelf reveal"
            data-reveal-dir="right"
            style={{ '--reveal-delay': '140ms' }}
          >
            <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
              <defs>
                <symbol id="mark-project-portfolio" viewBox="0 0 32 32">
                  <rect x="3" y="5" width="26" height="22" rx="3" />
                  <path d="M3 11h26m-17 5-3 3 3 3m8-6 3 3-3 3" />
                </symbol>
                <symbol id="mark-project-currency" viewBox="0 0 32 32">
                  <path d="M4 10h23l-5-5m6 17H5l5 5" />
                  <circle cx="16" cy="16" r="3" />
                </symbol>
                <symbol id="mark-project-agent" viewBox="0 0 32 32">
                  <path d="M5 6h22v16H14l-7 5v-5H5z" />
                  <path d="m16 9 1.4 3.6L21 14l-3.6 1.4L16 19l-1.4-3.6L11 14l3.6-1.4z" />
                </symbol>
                <symbol id="mark-project-store" viewBox="0 0 32 32">
                  <path d="M7 11h18l2 17H5zM12 13V9a4 4 0 0 1 8 0v4" />
                </symbol>
                <symbol id="mark-project-edupath" viewBox="0 0 32 32">
                  <path d="M16 9c-4-3-8-4-13-3v18c5-1 9 0 13 3 4-3 8-4 13-3V6c-5-1-9 0-13 3zm0 0v18" />
                </symbol>
              </defs>
            </svg>

            <div
              ref={stageRef}
              className="book-stage"
              role="group"
              aria-label="Project covers"
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
            >
              {PROJECTS.map((project, idx) => {
                let slot = 'back';
                if (idx === current) slot = 'front';
                else if (idx === previousIndex) slot = 'left';
                else if (idx === nextIndex) slot = 'right';

                return (
                  <button
                    key={project.id}
                    type="button"
                    className="project-volume"
                    aria-controls={project.id}
                    aria-pressed={String(idx === current)}
                    data-slot={slot}
                    disabled={slot === 'back'}
                    onClick={() => {
                      if (suppressClickRef.current) {
                        suppressClickRef.current = false;
                        return;
                      }
                      if (idx !== current) select(idx);
                    }}
                  >
                    <span className="book-author">Author · {PROFILE.name}</span>
                    <svg viewBox="0 0 32 32" aria-hidden="true">
                      <use href={`#mark-${project.id}`} />
                    </svg>
                    <strong>{project.title}</strong>
                  </button>
                );
              })}
            </div>

            <div className="book-navigation" role="group" aria-label="Browse project books">
              <button
                type="button"
                className="previous-book"
                aria-label="Previous project book"
                onClick={() => select(current - 1)}
              >
                ←
              </button>
              <span
                className="book-position"
                aria-live="polite"
                aria-atomic="true"
                aria-label={`${activeProject.title}, ${current + 1} / ${total}`}
              >
                {current + 1} / {total}
              </span>
              <button
                type="button"
                className="next-book"
                aria-label="Next project book"
                onClick={() => select(current + 1)}
              >
                →
              </button>
            </div>
            <p className="book-hint">Click side book, drag, or use arrows to browse</p>
          </div>
        </div>
      </div>
    </section>
  );
}
