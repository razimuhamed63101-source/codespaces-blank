import PageHeader from '../components/PageHeader';
import { useContent } from '../content/store';

export default function Privacy() {
  const p = useContent().privacy;
  return (
    <>
      <PageHeader label={p.label} title={p.title} />
      <section className="section">
        <div className="container article-prose">
          {p.sections.map((s, i) => (
            <div key={i}>
              <h2>{s.heading}</h2>
              <p style={{ marginTop: '0.5rem' }}>{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
