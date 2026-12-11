import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import Reveal from '../components/Reveal';
import { useContent, getArticles, formatDate, readingTime } from '../content/store';

export default function Insights() {
  const c = useContent();
  const { page, categories } = c.insights;
  const [selected, setSelected] = useState('All');
  const articles = getArticles(c);
  const visible = selected === 'All' ? articles : articles.filter((a) => a.category === selected);

  return (
    <>
      <PageHeader label={page.label} title={page.title} intro={page.intro} />

      <section className="section">
        <div className="container">
          <div className="pill-bar">
            <button type="button" className={`pill-btn ${selected === 'All' ? 'active' : ''}`} onClick={() => setSelected('All')}>
              {page.allLabel} ({articles.length})
            </button>
            {categories.map((cat, i) => (
              <button key={i} type="button" className={`pill-btn ${selected === cat ? 'active' : ''}`} onClick={() => setSelected(cat)}>
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-2">
            {visible.map((article, i) => (
              <Reveal key={`${article.slug}-${i}`}>
                <Card
                  badge={`${article.category} · ${formatDate(article.date)} · ${readingTime(article)} ${page.minReadLabel}`}
                  title={article.title}
                  description={article.dek}
                  linkTo={`/insights/${article.slug}`}
                  linkLabel={page.cardLinkLabel}
                />
              </Reveal>
            ))}
          </div>

          {visible.length === 0 && <p className="lead">{page.emptyText}</p>}
        </div>
      </section>
    </>
  );
}
