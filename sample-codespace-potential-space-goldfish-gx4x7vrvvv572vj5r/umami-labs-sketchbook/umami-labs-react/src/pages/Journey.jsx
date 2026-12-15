import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import SmartLink from '../components/SmartLink';
import { useContent } from '../content/store';

const pad = (n) => String(n).padStart(2, '0');

export default function Journey({ embedded = false }) {
  const { page, stages, products } = useContent().journey;
  const [productIndex, setProductIndex] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);

  const product = products[Math.min(productIndex, products.length - 1)];
  const stage = stages[Math.min(stageIndex, stages.length - 1)];
  const si = Math.min(stageIndex, Math.max(stages.length - 1, 0));

  return (
    <>
      {!embedded && <PageHeader label={page.label} title={page.title} intro={page.intro} />}

      <section className="section" id="journey">
        <div className="container">
          <div className="pill-bar" role="tablist" aria-label="Illustrative Products">
            {products.map((p, idx) => (
              <button key={idx} type="button" className={`pill-btn ${idx === productIndex ? 'active' : ''}`} onClick={() => setProductIndex(idx)}>
                {p.name}
              </button>
            ))}
          </div>

          <div className="pill-bar" role="tablist" aria-label="Journey Stages">
            {stages.map((s, idx) => (
              <button key={idx} type="button" className={`pill-btn ${idx === si ? 'active' : ''}`} onClick={() => setStageIndex(idx)}>
                {pad(idx + 1)} · {s.short || s.title}
              </button>
            ))}
          </div>

          {product && stage && (
            <div className="journey-spread">
              <div className="sketch-card">
                <span className="eyebrow">{page.productLabel} · {product.name}</span>
                {product.notes?.[si] && (
                  <p className="hand-note" style={{ fontSize: '1.7rem', color: 'var(--accent)' }}>“{product.notes[si]}”</p>
                )}
                <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px dashed var(--border-ink)' }}>
                  <p className="eyebrow" style={{ marginBottom: '0.85rem' }}>{page.recipeLabel}</p>
                  {(product.recipe || []).map((r, i) => (
                    <div key={i} className="recipe-row">
                      <div className="recipe-row__head">
                        <span>{r.name}</span>
                        <span className="caption">{r.pct}%</span>
                      </div>
                      <div className="recipe-bar">
                        <div className="recipe-bar__fill" style={{ width: `${Math.max(0, Math.min(100, Number(r.pct) || 0))}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sketch-card">
                <div className="sketch-card__top">
                  <span className="sketch-card__badge">Stage {pad(si + 1)} of {pad(stages.length)}</span>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button type="button" className="pill-btn" onClick={() => setStageIndex((si - 1 + stages.length) % stages.length)}>{page.prevLabel}</button>
                    <button type="button" className="pill-btn" onClick={() => setStageIndex((si + 1) % stages.length)}>{page.nextLabel}</button>
                  </div>
                </div>
                <h2>{stage.title}</h2>
                <p className="lead">{stage.happens}</p>

                <div className="grid-2" style={{ marginTop: '1rem' }}>
                  <div>
                    <p className="eyebrow">{page.decisionsLabel}</p>
                    <ul className="sketch-card__list">
                      {(stage.decisions || []).map((d, i) => (
                        <li key={i}><span style={{ color: 'var(--accent)' }}>→</span><span>{d}</span></li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="eyebrow">{page.deliverablesLabel}</p>
                    <ul className="sketch-card__list">
                      {(stage.deliverables || []).map((d, i) => (
                        <li key={i}><span style={{ color: 'var(--accent)' }}>✓</span><span>{d}</span></li>
                      ))}
                    </ul>
                  </div>
                </div>

                {stage.service?.href && (
                  <div className="sketch-card__footer">
                    <SmartLink to={stage.service.href} className="text-link">
                      {page.relatedLabel} {stage.service.label} →
                    </SmartLink>
                  </div>
                )}
              </div>
            </div>
          )}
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
