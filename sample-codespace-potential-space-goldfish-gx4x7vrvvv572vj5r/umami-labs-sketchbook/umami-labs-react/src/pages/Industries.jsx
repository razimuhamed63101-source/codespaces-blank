import PageHeader from '../components/PageHeader';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Reveal from '../components/Reveal';
import SmartLink from '../components/SmartLink';
import { useContent, getCategory, fill } from '../content/store';

const pad = (n) => String(n).padStart(2, '0');

export default function Industries() {
  const c = useContent();
  const { page, list } = c.industries;
  const specialized = getCategory(c, page.specialisedSlug);

  return (
    <>
      <PageHeader label={fill(page.label, { count: list.length })} title={page.title} intro={page.intro} />

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {list.map((ind, idx) => (
              <Reveal key={idx} delay={(idx % 3) * 60}>
                <Card
                  badge={pad(idx + 1)}
                  title={ind.name}
                  description={ind.note}
                  linkTo={`/contact?category=${encodeURIComponent(ind.name || '')}`}
                  linkLabel={page.cardLinkLabel}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {specialized && (
        <section className="section section--tint">
          <div className="container">
            <SectionTitle eyebrow={page.specialisedEyebrow} title={page.specialisedTitle} intro={specialized.intro} />
            <div className="grid-3">
              {(specialized.services || []).map((item, idx) => (
                <div key={idx} className="sketch-card">
                  <span className="eyebrow">{pad(idx + 1)}</span>
                  <h3>{item}</h3>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '2.5rem' }}>
              <SmartLink to={`/contact?service=${specialized.slug}`} className="btn btn--primary">{page.specialisedCta}</SmartLink>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
