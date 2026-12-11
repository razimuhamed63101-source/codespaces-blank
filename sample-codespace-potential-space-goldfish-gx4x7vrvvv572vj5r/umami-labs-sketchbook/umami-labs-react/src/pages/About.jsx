import PageHeader from '../components/PageHeader';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Reveal from '../components/Reveal';
import SmartLink from '../components/SmartLink';
import { useContent } from '../content/store';

const pad = (n) => String(n).padStart(2, '0');

export default function About() {
  const a = useContent().about;
  return (
    <>
      <PageHeader label={a.page.label} title={a.page.title} intro={a.page.intro} />

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow={a.why.eyebrow} title={a.why.title} />
          <div className="grid-2">
            {a.why.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <p className="eyebrow">{a.philosophy.eyebrow}</p>
          <h2 style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', marginTop: '0.75rem' }}>
            {a.philosophy.before} {a.philosophy.accent && <em style={{ color: 'var(--accent)' }}>{a.philosophy.accent}</em>} {a.philosophy.after}
          </h2>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow={a.valuesTitle.eyebrow} title={a.valuesTitle.title} />
          <div className="grid-3">
            {a.values.map((v, i) => (
              <Reveal key={i} delay={i * 60}>
                <Card badge={pad(i + 1)} title={v.title} description={v.description} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionTitle eyebrow={a.peopleTitle.eyebrow} title={a.peopleTitle.title} intro={a.peopleTitle.intro} />
          <div className="grid-4">
            {a.disciplines.map((d, idx) => (
              <Reveal key={idx} delay={(idx % 4) * 50}>
                <Card badge={pad(idx + 1)} title={d.title} description={d.note} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow={a.vision.eyebrow} title={a.vision.title} intro={a.vision.intro} />
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <SmartLink to={a.ctaPrimary.to} className="btn btn--primary">{a.ctaPrimary.label}</SmartLink>
            <SmartLink to={a.ctaSecondary.to} className="btn btn--outline">{a.ctaSecondary.label}</SmartLink>
          </div>
        </div>
      </section>
    </>
  );
}
