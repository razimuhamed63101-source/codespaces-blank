import PageHeader from '../components/PageHeader';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Reveal from '../components/Reveal';
import SmartLink from '../components/SmartLink';
import { useContent } from '../content/store';

const pad = (n) => String(n).padStart(2, '0');

export default function Manufacturing() {
  const m = useContent().manufacturing;
  return (
    <>
      <PageHeader label={m.page.label} title={m.page.title} intro={m.page.intro} />

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow={m.scopeTitle.eyebrow} title={m.scopeTitle.title} />
          <div className="grid-2">
            {m.services.map((svc, idx) => (
              <Reveal key={idx} delay={(idx % 2) * 50}>
                <div className="sketch-card" style={{ flexDirection: 'row', alignItems: 'center', gap: '1rem' }}>
                  <span className="sketch-card__badge">{pad(idx + 1)}</span>
                  <span style={{ fontWeight: 600, fontSize: '1.08rem' }}>{svc}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionTitle eyebrow={m.stepsTitle.eyebrow} title={m.stepsTitle.title} />
          <div className="grid-3">
            {m.steps.map((step, i) => (
              <Reveal key={i} delay={(i % 3) * 70}>
                <Card badge={`Step ${pad(i + 1)}`} title={step.title} description={step.description} />
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: '3rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>
            <div>
              {m.note && <p className="hand-note" style={{ fontSize: '1.65rem' }}>{m.note}</p>}
              {m.caption && <p className="caption" style={{ marginTop: '0.5rem', color: 'var(--ink-muted)' }}>{m.caption}</p>}
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <SmartLink to={m.ctaPrimary.to} className="btn btn--primary">{m.ctaPrimary.label}</SmartLink>
              <SmartLink to={m.ctaSecondary.to} className="btn btn--outline">{m.ctaSecondary.label}</SmartLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
