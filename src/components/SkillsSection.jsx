import { useRef } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import SoundFX from '../utils/soundFx';

function SkillPanel({ category, index }) {
  const detailsRef = useRef(null);
  const summaryRef = useRef(null);
  const listRef = useRef(null);
  const panelAnimRef = useRef(null);
  const chipAnimsRef = useRef([]);

  const cancelAll = () => {
    if (panelAnimRef.current) {
      panelAnimRef.current.cancel();
      panelAnimRef.current = null;
    }
    chipAnimsRef.current.forEach((a) => a.cancel());
    chipAnimsRef.current = [];
  };

  const handleToggle = (event) => {
    event.preventDefault();
    const panel = detailsRef.current;
    const summary = summaryRef.current;
    const list = listRef.current;
    if (!panel || !summary || !list) return;

    cancelAll();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      panel.open = !panel.open;
      SoundFX.panelToggle(panel.open);
      return;
    }

    const items = Array.from(list.children);
    const startHeight = panel.offsetHeight;

    if (panel.open) {
      SoundFX.panelToggle(false);
      const endHeight = summary.offsetHeight + 2;

      chipAnimsRef.current = items.map((item, idx) =>
        item.animate(
          [
            { opacity: 1, transform: 'translateY(0) scale(1)' },
            { opacity: 0, transform: 'translateY(-8px) scale(0.92)' },
          ],
          {
            duration: 180,
            delay: Math.min(idx * 10, 90),
            easing: 'ease-in',
            fill: 'forwards',
          }
        )
      );

      panelAnimRef.current = panel.animate(
        { height: [`${startHeight}px`, `${endHeight}px`] },
        { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
      panelAnimRef.current.onfinish = () => {
        panel.open = false;
        panel.style.height = '';
        cancelAll();
      };
    } else {
      SoundFX.panelToggle(true);
      panel.open = true;
      const endHeight = panel.offsetHeight;

      panelAnimRef.current = panel.animate(
        { height: [`${startHeight}px`, `${endHeight}px`] },
        { duration: 400, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      );
      panelAnimRef.current.onfinish = () => {
        panel.style.height = '';
        panelAnimRef.current = null;
      };

      chipAnimsRef.current = items.map((item, idx) =>
        item.animate(
          [
            { opacity: 0, transform: 'translateY(18px) scale(0.84)' },
            { opacity: 1, transform: 'translateY(-2px) scale(1.03)', offset: 0.72 },
            { opacity: 1, transform: 'translateY(0) scale(1)' },
          ],
          {
            duration: 420,
            delay: Math.min(40 + idx * 26, 390),
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'backwards',
          }
        )
      );
    }
  };

  return (
    <details
      ref={detailsRef}
      className="skill-panel reveal"
      data-reveal-dir={index % 2 === 0 ? 'left' : 'right'}
      style={{ '--reveal-delay': `${index * 110}ms` }}
    >
      <summary ref={summaryRef} onClick={handleToggle}>
        <span className="skill-summary-title">{category.title}</span>
        <span className="skill-summary-meta">{category.countLabel}</span>
      </summary>
      <ul ref={listRef} id={category.id}>
        {category.items.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </details>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-index">02 // SKILLS</span>
            <h2 className="section-title">Technical Skills</h2>
            <p className="section-subtitle">
              Select a category to explore the tools I use and the fundamentals I’m learning.
            </p>
          </div>
          <p className="section-note">
            <span>Learning focus</span>Full-stack development and cybersecurity
          </p>
        </div>

        <div className="skill-panels">
          {SKILL_CATEGORIES.map((category, idx) => (
            <SkillPanel key={category.id} category={category} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
