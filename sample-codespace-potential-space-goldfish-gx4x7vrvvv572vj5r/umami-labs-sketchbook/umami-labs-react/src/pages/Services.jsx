import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import Reveal from '../components/Reveal';
import SmartLink from '../components/SmartLink';
import { useContent, fill } from '../content/store';

export default function Services() {
  const c = useContent();
  const { categories, featureServices, stages: stageMeta, page } = c.services;
  const [stageFilter, setStageFilter] = useState('all');
  const [query, setQuery] = useState('');

  const allItems = [
    ...categories.map((x) => ({ ...x, href: `/services/${x.slug}` })),
    ...featureServices.map((f) => ({ ...f, services: [] })),
  ];

  const q = query.trim().toLowerCase();
  const has = (v) => String(v || '').toLowerCase().includes(q);
  const filtered = allItems.filter((item) => {
    const stageOk = stageFilter === 'all' || item.stage === stageFilter;
    const textOk = !q || has(item.title) || has(item.summary) || (item.services || []).some(has);
    return stageOk && textOk;
  });

  return (
    <>
      <PageHeader label={fill(page.label, { count: allItems.length })} title={fill(page.title, { count: allItems.length })} intro={page.intro} />

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gap: '1.25rem', marginBottom: '2.5rem' }}>
            <input
              type="search"
              className="sketch-input"
              placeholder={page.searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search capabilities"
            />
            <div className="pill-bar" style={{ marginBottom: 0 }}>
              <button type="button" className={`pill-btn ${stageFilter === 'all' ? 'active' : ''}`} onClick={() => setStageFilter('all')}>
                {page.allLabel} ({allItems.length})
              </button>
              {Object.entries(stageMeta).map(([key, meta]) => (
                <button key={key} type="button" className={`pill-btn ${stageFilter === key ? 'active' : ''}`} onClick={() => setStageFilter(key)}>
                  {meta.n} {meta.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-3">
            {filtered.map((item, i) => (
              <Reveal key={`${item.slug}-${i}`}>
                <Card
                  badge={`${item.n} · ${stageMeta[item.stage]?.name || 'Service'}`}
                  title={item.title}
                  description={item.summary}
                  items={(item.services || []).slice(0, 4)}
                  linkTo={item.href}
                  linkLabel={page.cardLinkLabel}
                />
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 && <p className="lead">{page.emptyText}</p>}
        </div>
      </section>

      <section className="section section--tint">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>
          <h2>{page.ctaTitle}</h2>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <SmartLink to={page.ctaPrimary.to} className="btn btn--primary">{page.ctaPrimary.label}</SmartLink>
            <SmartLink to={page.ctaSecondary.to} className="btn btn--outline">{page.ctaSecondary.label}</SmartLink>
          </div>
        </div>
      </section>
    </>
  );
}
