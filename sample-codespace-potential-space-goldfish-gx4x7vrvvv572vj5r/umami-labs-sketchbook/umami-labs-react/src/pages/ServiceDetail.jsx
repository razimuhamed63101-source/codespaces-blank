import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import { useContent, getCategory, hrefFor, titleFor } from '../content/store';

export default function ServiceDetail() {
  const { slug } = useParams();
  const c = useContent();
  const d = c.services.detail;
  const stageMeta = c.services.stages;
  const category = getCategory(c, slug);

  if (!category) {
    return (
      <section className="section">
        <div className="container">
          <h1>{d.notFoundTitle}</h1>
          <p className="lead" style={{ marginTop: '1rem' }}>{d.notFoundText}</p>
          <Link to="/services" className="btn btn--primary" style={{ marginTop: '1.5rem' }}>{d.backLabel}</Link>
        </div>
      </section>
    );
  }

  const stageName = stageMeta[category.stage]?.name;
  return (
    <>
      <PageHeader
        label={`${category.n || ''}${stageName ? ` / ${stageName} Stage` : ''}`}
        title={category.title}
        intro={category.intro}
        aside={
          <Link to={`/contact?service=${category.slug}`} className="btn btn--primary">
            {category.cta?.label || d.defaultCtaLabel} →
          </Link>
        }
      />

      <section className="section">
        <div className="container grid-2">
          <div>
            <h2>{d.coverTitle}</h2>
            <p style={{ marginTop: '0.75rem' }}>{category.summary}</p>
            <ul className="sketch-card__list" style={{ marginTop: '1.5rem' }}>
              {(category.services || []).map((svc, i) => (
                <li key={i}>
                  <span style={{ color: 'var(--accent)' }}>✓</span>
                  <span>{svc}</span>
                </li>
              ))}
            </ul>
          </div>

          {(category.questions || []).length > 0 && (
            <div>
              <h2>{d.questionsTitle}</h2>
              <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {category.questions.map((q, idx) => (
                  <div key={idx} className="sketch-card">
                    <span className="eyebrow">{d.questionLabel} {String(idx + 1).padStart(2, '0')}</span>
                    <p style={{ color: 'var(--ink)', fontWeight: 500 }}>{q}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {(category.related || []).length > 0 && (
        <section className="section section--tint">
          <div className="container">
            <h2 style={{ marginBottom: '2rem' }}>{d.relatedTitle}</h2>
            <div className="grid-3">
              {category.related.map((relSlug, i) => (
                <Card key={i} title={titleFor(c, relSlug)} linkTo={hrefFor(c, relSlug)} linkLabel={d.relatedLinkLabel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
