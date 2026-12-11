import { useState } from 'react';
import Link from '../components/SmartLink';
import PageHeader from '../components/PageHeader';
import { useContent, fill } from '../content/store';

export default function Navigator() {
  const n = useContent().navigator;
  const { page, buildOptions: BUILD_OPTIONS, stageOptions: STAGE_OPTIONS, needOptions: NEED_OPTIONS } = n;
  const R = n.roadmap;
  const [build, setBuild] = useState('product');
  const [stage, setStage] = useState('idea');
  const [needs, setNeeds] = useState(['formulation', 'regulatory']);

  const toggleNeed = (id) => {
    setNeeds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const roadmap = [];
  const add = (step) => step && step.title && roadmap.push(step);
  if (stage === 'idea') add(R.discovery);
  if (needs.includes('formulation') || stage === 'idea' || stage === 'formulation') add(R.formulation);
  if (needs.includes('regulatory') || stage === 'compliance') add(R.regulatory);
  if (needs.includes('costing') || needs.includes('packaging')) add(R.packaging);
  if (needs.includes('manufacturing') || build === 'facility' || stage === 'scale') add(build === 'facility' ? R.plant : R.copacker);
  if (needs.includes('branding') || build === 'brand') add(R.branding);

  return (
    <>
      <PageHeader label={page.label} title={page.title} intro={page.intro} />

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div className="sketch-card">
            <div>
              <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>{page.question1}</p>
              <div className="pill-bar">
                {BUILD_OPTIONS.map((o) => (
                  <button key={o.id} type="button" className={`pill-btn ${build === o.id ? 'active' : ''}`} onClick={() => setBuild(o.id)}>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>{page.question2}</p>
              <div className="pill-bar">
                {STAGE_OPTIONS.map((o) => (
                  <button key={o.id} type="button" className={`pill-btn ${stage === o.id ? 'active' : ''}`} onClick={() => setStage(o.id)}>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>{page.question3}</p>
              <div className="pill-bar" style={{ marginBottom: 0 }}>
                {NEED_OPTIONS.map((o) => (
                  <button key={o.id} type="button" className={`pill-btn ${needs.includes(o.id) ? 'active' : ''}`} onClick={() => toggleNeed(o.id)}>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="sketch-card">
            <div className="sketch-card__top">
              <span className="eyebrow">{page.sequenceLabel}</span>
              <span className="sketch-card__badge">{fill(page.stepsBadge, { count: roadmap.length })}</span>
            </div>
            <h2>{page.roadmapTitle}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
              {roadmap.map((step, idx) => (
                <div key={idx} style={{ paddingBottom: '1rem', borderBottom: '1px dashed var(--border-ink)' }}>
                  <p className="caption">{page.stepLabel} {String(idx + 1).padStart(2, '0')}</p>
                  <h3 style={{ marginTop: '0.25rem' }}>{step.title}</h3>
                  <p style={{ marginTop: '0.35rem' }}>{step.detail}</p>
                  {step.to && <Link to={step.to} className="text-link" style={{ marginTop: '0.5rem' }}>
                    {page.exploreLabel}
                  </Link>}
                </div>
              ))}
            </div>
            <div className="sketch-card__footer">
              <Link to="/contact" className="btn btn--primary">
                {page.ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
