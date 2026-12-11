import PageHeader from '../components/PageHeader';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Reveal from '../components/Reveal';
import DoodleDivider from '../components/DoodleDivider';
import SmartLink from '../components/SmartLink';
import { useContent, fill } from '../content/store';

const pad = (n) => String(n).padStart(2, '0');

export default function Approach() {
  const c = useContent();
  const a = c.approach;
  const lp = c.launchPackage;
  const pr = a.problem;
  const steps = pr.pathwaySteps || [];
  const gap = steps.length > 1 ? 348 / (steps.length - 1) : 0;

  return (
    <>
      <PageHeader label={a.page.label} title={a.page.title} intro={a.page.intro} />

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow={a.principlesTitle.eyebrow} title={a.principlesTitle.title} />
          <div className="grid-4">
            {a.principles.map((p, i) => (
              <Reveal key={i} delay={i * 70}>
                <Card badge={pad(i + 1)} title={p.title} description={p.description} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <Reveal>
            <p className="eyebrow">{pr.eyebrow}</p>
            <h2 style={{ marginTop: '0.6rem' }}>{pr.title}</h2>
            <p style={{ marginTop: '1.25rem' }}>{pr.paragraph1}</p>
            <p style={{ marginTop: '1rem', color: 'var(--ink)', fontWeight: 500 }}>{pr.paragraph2}</p>
          </Reveal>

          <Reveal delay={100}>
            <div className="sketch-card">
              <span className="eyebrow">{pr.pathwayLabel}</span>
              <svg className="sketch-draw" viewBox="0 0 420 220" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M24 110 C 90 110, 120 110, 396 110" stroke="var(--accent)" strokeWidth="2.2" />
                {steps.map((lbl, idx) => {
                  const x = 36 + idx * gap;
                  return (
                    <g key={idx}>
                      <circle cx={x} cy={110} r="8" fill="var(--bg-surface)" stroke="var(--ink)" />
                      <text x={x} y={idx % 2 === 0 ? 84 : 146} textAnchor="middle" fill="var(--ink)" fontSize="11" fontFamily="Space Mono, monospace">
                        {lbl}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <p className="hand-note">{pr.pathwayNote}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow={a.complianceTitle.eyebrow} title={a.complianceTitle.title} intro={a.complianceTitle.intro} />
          <div className="grid-3">
            {a.complianceSteps.map((s, idx) => (
              <Reveal key={idx} delay={idx * 60}>
                <Card badge={`Step ${pad(idx + 1)}`} title={s.title} description={s.description} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DoodleDivider />

      <section id="package" className="section">
        <div className="container">
          <SectionTitle eyebrow={lp.eyebrow} title={lp.name} intro={lp.summary} />

          {(lp.timeline || lp.price) && (
            <p className="caption" style={{ marginBottom: '1.5rem' }}>
              {lp.timeline && <>Timeline: {lp.timeline}</>}{lp.timeline && lp.price && ' · '}{lp.price && <>Price: {lp.price}</>}
            </p>
          )}

          <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
            {lp.process.map((step, i) => (
              <Card key={i} badge={pad(i + 1)} title={step.title} description={step.detail} />
            ))}
          </div>

          <h3 style={{ marginBottom: '1.25rem' }}>{fill(lp.deliverablesTitle, { count: lp.deliverables.length })}</h3>
          <div className="grid-2" style={{ marginBottom: '3rem' }}>
            {lp.deliverables.map((item, i) => (
              <div key={i} className="sketch-card">
                <div className="sketch-card__top">
                  <span className="sketch-card__badge">{pad(i + 1)}</span>
                  <span className="caption">{item.confirmed ? lp.confirmedLabel : lp.proposedLabel}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid-2">
            <div>
              <h3 style={{ marginBottom: '1rem' }}>{lp.addOnsTitle}</h3>
              <ul className="sketch-card__list">
                {lp.addOns.map((addon, i) => (
                  <li key={i}>
                    <span style={{ color: 'var(--accent)' }}>+</span>
                    <span>{addon}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: '2rem' }}>
                <SmartLink to={lp.ctaTo} className="btn btn--primary">{lp.ctaLabel}</SmartLink>
              </div>
            </div>

            <div>
              <h3 style={{ marginBottom: '1rem' }}>{lp.faqTitle}</h3>
              {lp.faq.map((f, i) => (
                <details key={i} className="faq-item" open={i === 0}>
                  <summary>
                    <span>{f.q}</span>
                    <span style={{ color: 'var(--accent)' }}>+</span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
