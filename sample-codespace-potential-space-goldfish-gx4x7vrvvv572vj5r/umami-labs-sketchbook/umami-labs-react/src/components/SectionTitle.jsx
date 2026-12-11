import Reveal from './Reveal';
import { SquigglyUnderline } from './SketchIcons';
import { BlurText } from './fx';

/** Consistent section heading with Space Mono eyebrow and hand-drawn underline. */
export default function SectionTitle({ eyebrow, title, intro }) {
  return (
    <Reveal className="section-title">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title__heading"><BlurText text={String(title)} /></h2>
      <SquigglyUnderline className="section-title__underline" />
      {intro && <p className="lead section-title__intro">{intro}</p>}
    </Reveal>
  );
}
