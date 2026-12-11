import { useCallback, useRef, useState } from 'react';
import JarScroll from './JarScroll';
import { SquigglyUnderline } from './SketchIcons';
import { SplitText } from './fx';
import SmartLink from './SmartLink';
import { useContent } from '../content/store';

const AT = [0, 0.28, 0.5, 0.78]; // scroll progress where the first four steps light up (matches the video)
const atFor = (n) => (n <= AT.length ? AT.slice(0, n) : Array.from({ length: n }, (_, i) => (i / n) * 0.85));
const letters = (t) => String(t || '').replace(/\s/g, '').length;

export default function Hero() {
  const { home } = useContent();
  const h = home.hero;
  const STEPS = h.jarSteps || [];
  const at = atFor(STEPS.length);
  const trackRef = useRef(null);
  const [step, setStep] = useState(0);
  const [hint, setHint] = useState(true);
  const onProgress = useCallback((p) => {
    setStep(at.reduce((n, t, i) => (p >= t ? i : n), 0));
    setHint(p < 0.02);
  }, [at.length]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <section className="hero" ref={trackRef} aria-labelledby="hero-heading">
      <div className="hero__sticky">
      <div className="container hero__grid">
        <div>
          <p className="eyebrow">{h.eyebrow}</p>
          <h1 id="hero-heading" className="hero__title">
            {h.titleBefore && <><SplitText text={h.titleBefore} />{' '}</>}
            {h.titleAccent && (
              <span className="hero__accent-word">
                <SplitText text={h.titleAccent} start={letters(h.titleBefore)} />
                <SquigglyUnderline className="section-title__underline" />
              </span>
            )}{' '}
            {h.titleAfter && <SplitText text={h.titleAfter} start={letters(h.titleBefore) + letters(h.titleAccent)} />}
          </h1>
          <p className="lead hero__lead">{h.lead}</p>
          <div className="hero__cta-row">
            {h.primaryCta?.label && (
              <SmartLink to={h.primaryCta.to} className="btn btn--primary">{h.primaryCta.label}</SmartLink>
            )}
            {h.secondaryCta?.label && (
              <SmartLink to={h.secondaryCta.to} className="btn btn--outline">{h.secondaryCta.label}</SmartLink>
            )}
          </div>
          <ul className="hero__chips" aria-label="Core Services">
            {(h.chips || []).map((item, i) => (
              <li key={`${item.to}-${i}`}>
                <SmartLink to={item.to} className="hero__chip">
                  {item.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="jar-stage">
          <JarScroll trackRef={trackRef} onProgress={onProgress} />
          <ol className="jar-steps" aria-label="From idea to factory">
            {STEPS.map((t, i) => (
              <li key={i} className={i === step ? 'is-on' : i < step ? 'is-done' : ''}>
                <span>{i + 1}.</span> {t}
              </li>
            ))}
          </ol>
          <p className={`jar-hint ${hint ? '' : 'is-gone'}`} aria-hidden="true">{h.jarHint}</p>
        </div>
      </div>
      </div>
    </section>
  );
}
