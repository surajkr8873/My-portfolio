import { JOURNEY_ITEMS } from '../data/portfolioData';

export default function JourneySection() {
  return (
    <section id="journey" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-index">05 // JOURNEY</span>
            <h2 className="section-title">My Journey</h2>
            <p className="section-subtitle">
              How early curiosity about computers evolved into building real software and learning
              cybersecurity.
            </p>
          </div>
          <p className="section-note">
            <span>Trajectory</span>From first lines of code to full-stack &amp; security
          </p>
        </div>

        <div className="journey-timeline">
          {JOURNEY_ITEMS.map((item, idx) => (
            <div
              key={item.num}
              className="journey-item reveal"
              data-reveal-dir={idx % 2 === 0 ? 'left' : 'right'}
              style={{ '--reveal-delay': `${Math.min(idx * 80, 320)}ms` }}
            >
              <div
                className={`journey-node${
                  item.variant === 'live'
                    ? ' journey-node-live'
                    : item.variant === 'goal'
                      ? ' journey-node-goal'
                      : ''
                }`}
                aria-hidden="true"
              >
                <span>{item.num}</span>
              </div>
              <div
                className={`card journey-card${
                  item.variant === 'live' ? ' journey-card-active' : ''
                }`}
              >
                <div className="journey-card-head">
                  <span className="timeline-date">{item.date}</span>
                  <span
                    className={`journey-tag${
                      item.variant === 'live' ? ' journey-tag-live' : ''
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="journey-chips">
                  {item.chips.map((chip, chipIdx) => (
                    <span key={chip} style={{ '--tag-delay': `${220 + chipIdx * 65}ms` }}>
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
