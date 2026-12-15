import PageHeader from '../components/PageHeader';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Reveal from '../components/Reveal';
import SmartLink from '../components/SmartLink';
import Journey from './Journey';
import { useContent } from '../content/store';

const pad = (n) => String(n).padStart(2, '0');

export default function Approach() {
  const { approach: a, launchPackage: lp } = useContent();
  return (
    <>
      <PageHeader label="Approach & Journey" title={a.page.title} intro={a.page.intro} />
      <section className="section" style={{paddingBlock:'3rem'}}>
        <div className="container">
          <SectionTitle eyebrow={a.principlesTitle.eyebrow} title={a.principlesTitle.title} />
          <div className="grid-4">
            {a.principles.map((p,i) => (
              <Reveal key={i} delay={i*70}><Card badge={pad(i+1)} title={p.title} description={p.description} /></Reveal>
            ))}
          </div>
        </div>
      </section>
      <Journey embedded />
      <section id="package" className="section" style={{paddingBlock:'3rem'}}>
        <div className="container">
          <SectionTitle eyebrow={lp.eyebrow} title={lp.name} intro={lp.summary} />
          <details className="faq-item">
            <summary>Explore the package and deliverables <span aria-hidden="true">+</span></summary>
            <div className="grid-2" style={{marginTop:'1.25rem'}}>
              {lp.deliverables.map((d,i) => <Card key={i} badge={pad(i+1)} title={d.title} description={d.detail} />)}
            </div>
          </details>
          <SmartLink to={lp.ctaTo} className="btn btn--primary">{lp.ctaLabel}</SmartLink>
        </div>
      </section>
    </>
  );
}
