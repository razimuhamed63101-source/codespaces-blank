import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import Reveal from '../components/Reveal';
import SmartLink from '../components/SmartLink';
import { useContent } from '../content/store';

export default function Marketing() {
  const m = useContent().marketing;
  const cta = <SmartLink to={m.cta.to} className="btn btn--primary">{m.cta.label}</SmartLink>;
  return (
    <>
      <PageHeader label={m.page.label} title={m.page.title} intro={m.page.intro} aside={cta} />

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {m.pillars.map((pillar, idx) => (
              <Reveal key={idx} delay={(idx % 2) * 70}>
                <Card badge={pillar.n} icon="megaphone" title={pillar.title} items={pillar.items} linkTo={m.cta.to} linkLabel={m.cardLinkLabel} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>
          <h2>{m.bottomTitle}</h2>
          {cta}
        </div>
      </section>
    </>
  );
}
