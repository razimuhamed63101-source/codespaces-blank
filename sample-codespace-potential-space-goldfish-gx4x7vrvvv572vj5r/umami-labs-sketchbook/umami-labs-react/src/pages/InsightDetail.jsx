import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import { useContent, getArticle, getArticles, formatDate, readingTime } from '../content/store';

export default function InsightDetail() {
  const { slug } = useParams();
  const c = useContent();
  const page = c.insights.page;
  const article = getArticle(c, slug);

  if (!article) {
    return (
      <section className="section">
        <div className="container">
          <h1>{page.notFoundTitle}</h1>
          <Link to="/insights" className="btn btn--primary" style={{ marginTop: '1.5rem' }}>{page.backLabel}</Link>
        </div>
      </section>
    );
  }

  const related = getArticles(c).filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        label={`${article.category} · ${formatDate(article.date)} · ${readingTime(article)} ${page.minReadLabel}`}
        title={article.title}
        intro={article.dek}
      />

      <section className="section">
        <div className="container">
          {article.author && <p className="caption" style={{ marginBottom: '1.5rem' }}>{article.author}</p>}
          <article className="article-prose">
            {(article.body || []).map((block, i) => {
              if (block.type === 'h2') return <h2 key={i} id={block.id}>{block.text}</h2>;
              if (block.type === 'quote') return <blockquote key={i}>“{block.text}”</blockquote>;
              if (block.type === 'list') {
                return (
                  <ul key={i}>
                    {(block.items || []).map((it, j) => <li key={j}>{it}</li>)}
                  </ul>
                );
              }
              return <p key={i}>{block.text}</p>;
            })}
          </article>

          <div className="sketch-card" style={{ marginTop: '3.5rem', maxWidth: '42rem' }}>
            <span className="eyebrow">{page.ctaEyebrow}</span>
            <h3>{page.ctaTitle}</h3>
            <div className="sketch-card__footer">
              <Link to="/contact" className="btn btn--primary">{page.ctaLabel}</Link>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--tint">
          <div className="container">
            <h2 style={{ marginBottom: '2rem' }}>{page.relatedTitle}</h2>
            <div className="grid-3">
              {related.map((r, i) => (
                <Card key={i} badge={r.category} title={r.title} description={r.dek} linkTo={`/insights/${r.slug}`} linkLabel={page.relatedLinkLabel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
