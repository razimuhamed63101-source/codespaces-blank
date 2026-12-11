import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import DoodleDivider from '../components/DoodleDivider';
import Reveal from '../components/Reveal';
import SmartLink from '../components/SmartLink';
import { CountUp } from '../components/fx';
import { useContent, getArticles, fill } from '../content/store';

export default function Home() {
  const c = useContent();
  const h = c.home;
  const categories = c.services.categories;
  const allServices = categories.length + c.services.featureServices.length;
  const industries = c.industries.list;
  const articles = getArticles(c);

  const ss = h.servicesSection;
  const is = h.industriesSection;
  const ins = h.insightsSection;
  const ps = h.pillarsSection;

  return (
    <>
      <Hero />

      {h.stats?.show !== false && (
        <section className="statstrip" aria-label={`${c.site.name} at a glance`}>
          <div className="container statstrip__grid">
            {[
              [categories.length, h.stats.services],
              [h.pillars.length, h.stats.pillars],
              [industries.length, h.stats.industries],
              [articles.length, h.stats.articles],
            ].map(([n, label], i) => (
              <div className="stat" key={i}>
                <strong><CountUp to={n} /></strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Four pillars */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow={ps.eyebrow} title={ps.title} intro={ps.intro} />
          <div className="grid-4">
            {h.pillars.map((p, idx) => (
              <Reveal key={idx} delay={idx * 70}>
                <Card badge={p.n} icon={p.icon} title={p.title} description={p.description} items={p.items} linkTo={p.to} linkLabel="View More" />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-note" delay={120}>
            <div style={{ marginTop: '2.25rem', display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
              {ps.note && <span className="hand-note">{ps.note}</span>}
              {ps.linkLabel && <SmartLink to={ps.linkTo} className="text-link">{ps.linkLabel}</SmartLink>}
            </div>
          </Reveal>
        </div>
      </section>

      <DoodleDivider />

      {/* Services preview */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow={fill(ss.eyebrow, { count: allServices })} title={fill(ss.title, { count: allServices })} intro={ss.intro} />
          <div className="grid-3">
            {categories.slice(0, Number(ss.featuredCount) || 3).map((svc, idx) => (
              <Reveal key={svc.slug || idx} delay={idx * 70}>
                <Card badge={svc.n} title={svc.title} description={svc.summary} linkTo={`/services/${svc.slug}`} linkLabel={ss.cardLinkLabel} />
              </Reveal>
            ))}
          </div>
          {ss.buttonLabel && (
            <div style={{ marginTop: '2.25rem' }}>
              <SmartLink to="/services" className="btn btn--outline">{fill(ss.buttonLabel, { count: allServices })}</SmartLink>
            </div>
          )}
        </div>
      </section>

      {/* Tools */}
      {h.tools.length > 0 && (
        <section className="section section--tint">
          <div className="container grid-2">
            {h.tools.map((t, idx) => (
              <Reveal key={idx} delay={idx * 90}>
                <Card badge={t.badge} icon={t.icon} title={t.title} description={t.description} linkTo={t.to} linkLabel={t.linkLabel} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Industries preview */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow={fill(is.eyebrow, { count: industries.length })} title={fill(is.title, { count: industries.length })} intro={is.intro} />
          <div className="grid-4">
            {industries.slice(0, Number(is.featuredCount) || 4).map((ind, idx) => (
              <Reveal key={idx} delay={idx * 60}>
                <Card badge={String(idx + 1).padStart(2, '0')} title={ind.name} description={ind.note} linkTo="/industries" linkLabel={is.cardLinkLabel} />
              </Reveal>
            ))}
          </div>
          {is.buttonLabel && (
            <div style={{ marginTop: '2.25rem' }}>
              <SmartLink to="/industries" className="btn btn--outline">{fill(is.buttonLabel, { count: industries.length })}</SmartLink>
            </div>
          )}
        </div>
      </section>

      <DoodleDivider />

      {/* Beyond the lab */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow={h.beyondSection.eyebrow} title={h.beyondSection.title} intro={h.beyondSection.intro} />
          <div className="grid-3">
            {h.beyondCards.map((b, idx) => (
              <Reveal key={idx} delay={idx * 80}>
                <Card badge={b.badge} icon={b.icon} title={b.title} description={b.description} linkTo={b.to} linkLabel={b.linkLabel} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="section section--tint">
        <div className="container">
          <SectionTitle eyebrow={ins.eyebrow} title={ins.title} intro={ins.intro} />
          <div className="grid-3">
            {articles.slice(0, Number(ins.featuredCount) || 3).map((article, idx) => (
              <Reveal key={article.slug || idx} delay={idx * 70}>
                <Card badge={article.category} title={article.title} description={article.dek} linkTo={`/insights/${article.slug}`} linkLabel={ins.cardLinkLabel} />
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {h.bottomButtons.map((b, i) => (
              <SmartLink key={i} to={b.to} className={`btn ${b.style === 'primary' ? 'btn--primary' : 'btn--outline'}`}>{b.label}</SmartLink>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
