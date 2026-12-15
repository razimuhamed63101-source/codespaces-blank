import { useState } from 'react';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Reveal from '../components/Reveal';
import SmartLink from '../components/SmartLink';
import { CountUp, tiltHandlers } from '../components/fx';
import { SketchIcon } from '../components/SketchIcons';
import { useContent, getArticles } from '../content/store';

export default function Home() {
  const c = useContent();
  const h = c.home;
  const [selectedStage, setSelectedStage] = useState(0);
  const stages = h.roadmapSection?.stages || [];
  const active = stages[Math.min(selectedStage, Math.max(stages.length - 1, 0))];
  const clients = (h.clients || []).filter((client) => client.published !== false && client.name);
  const team = (h.team || []).filter((person) => person.published !== false && person.name);
  const metrics = [
    [c.services.categories.length, h.stats?.services || 'Service disciplines'],
    [h.pillars.length, h.stats?.pillars || 'Core pillars'],
    [c.industries.list.length, h.stats?.industries || 'Industry categories'],
    [getArticles(c).length, h.stats?.articles || 'Practical insights'],
  ];

  return (
    <>
      <Hero />

      {h.stats?.show !== false && (
        <section className="home-impact" aria-label="Our expertise at a glance">
          <div className="container home-impact__grid">
            {metrics.map(([number, label]) => (
              <div className="home-impact__metric" key={label}>
                <strong><CountUp to={number} /></strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="section home-focus">
        <div className="container">
          <SectionTitle
            eyebrow={h.pillarsSection.eyebrow}
            title={h.pillarsSection.title}
            intro="From the first recipe to market launch, four connected disciplines guide every decision."
          />
          <div className="home-focus__grid">
            {h.pillars.map((pillar, i) => (
              <Reveal key={pillar.n || i} delay={i * 60}>
                <SmartLink to={pillar.to} className="sketch-card home-focus__item" {...tiltHandlers()}>
                  <div className="sketch-card__top">
                    <span className="sketch-card__badge">{pillar.n || String(i + 1).padStart(2, '0')}</span>
                    {pillar.icon && <SketchIcon name={pillar.icon} size={42} />}
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <span className="text-link home-focus__link">Explore discipline <span aria-hidden="true">↗</span></span>
                </SmartLink>
              </Reveal>
            ))}
          </div>
          <SmartLink to="/services" className="text-link home-focus__more">Explore all services →</SmartLink>
        </div>
      </section>

      {stages.length > 0 && (
        <section className="section section--tint home-roadmap">
          <div className="container">
            <SectionTitle
              eyebrow={h.roadmapSection.eyebrow}
              title={h.roadmapSection.title}
              intro={h.roadmapSection.intro}
            />
            <div className="home-roadmap__steps" role="group" aria-label="Explore project stages">
              {stages.map((stage, idx) => (
                <button
                  type="button"
                  key={idx}
                  className={`sketch-card home-roadmap__step ${selectedStage === idx ? 'is-active' : ''}`}
                  {...tiltHandlers()}
                  onClick={() => setSelectedStage(idx)}
                  aria-pressed={selectedStage === idx}
                >
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  {stage.title}
                </button>
              ))}
            </div>
            {active && (
              <div className="sketch-card home-roadmap__detail" {...tiltHandlers()} aria-live="polite">
                <div>
                  <p className="eyebrow">Stage {String(selectedStage + 1).padStart(2, '0')}</p>
                  <h3>{active.title}</h3>
                  <p>{active.detail}</p>
                </div>
                {active.to && <SmartLink to={active.to} className="btn btn--outline">Explore this stage →</SmartLink>}
              </div>
            )}
            <div className="home-roadmap__links">
              <SmartLink to={h.roadmapSection.ctaTo || '/journey'} className="text-link">{h.roadmapSection.ctaLabel || 'Explore the full journey'} →</SmartLink>
              <SmartLink to="/navigator" className="text-link">Find your next step →</SmartLink>
            </div>
          </div>
        </section>
      )}

      <section className="section home-clients">
        <div className="container">
          <SectionTitle
            eyebrow={h.clientsSection?.eyebrow || 'Our Work'}
            title={h.clientsSection?.title || 'Our Clients'}
            intro={h.clientsSection?.intro}
          />
          {clients.length > 0 && (
            <div className="home-clients__grid">
              {clients.map((client, i) => (
                <Reveal key={client.name + i} delay={i * 60}>
                  <article className="sketch-card home-clients__card" {...tiltHandlers()}>
                    {client.logoUrl && <img src={client.logoUrl} alt={client.name + ' logo'} loading="lazy" />}
                    <h3>{client.name}</h3>
                    {client.sector && <p className="caption">{client.sector}</p>}
                    {client.feedback && (
                      <blockquote>“{client.feedback}”</blockquote>
                    )}
                    {client.feedback && client.reviewer && <p className="home-clients__credit">— {client.reviewer}</p>}
                  </article>
                </Reveal>
              ))}
            </div>
          )}
          <div className="home-clients__cta">
            <p>{clients.length ? 'Your product could be next.' : h.clientsSection?.empty || 'Verified client stories will be added here.'}</p>
            <SmartLink to={h.clientsSection?.ctaTo || '/contact'} className="btn btn--primary">{h.clientsSection?.ctaLabel || 'Discuss a Project'}</SmartLink>
          </div>
        </div>
      </section>

      {h.teamSection?.show && team.length > 0 && (
        <section className="section section--tint home-team">
          <div className="container">
            <SectionTitle eyebrow={h.teamSection.eyebrow} title={h.teamSection.title} intro={h.teamSection.intro} />
            <div className="home-clients__grid">
              {team.map((person, i) => (
                <article className="sketch-card home-clients__card" {...tiltHandlers()} key={person.name + i}>
                  {person.photoUrl && <img src={person.photoUrl} alt={person.name} loading="lazy" />}
                  <h3>{person.name}</h3>
                  {person.role && <p>{person.role}</p>}
                  {person.bio && <p>{person.bio}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section home-next">
        <div className="container home-next__inner">
          <div>
            <p className="eyebrow">Ready to Build?</p>
            <h2>Tell Us What You're Creating.</h2>
            <p>We'll help identify the right next step, from concept to production.</p>
          </div>
          <SmartLink to="/contact" className="btn btn--primary">Start a Project →</SmartLink>
        </div>
      </section>
    </>
  );
}
