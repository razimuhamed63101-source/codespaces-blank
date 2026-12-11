import { SquigglyUnderline } from './SketchIcons';
import { SplitText } from './fx';

/** Reusable top banner for every inner page. */
export default function PageHeader({ label, title, intro, aside }) {
  return (
    <header className="page-header">
      <div className="container page-header__inner">
        <div>
          {label && <p className="eyebrow">{label}</p>}
          <h1 className="page-header__title"><SplitText text={String(title)} /></h1>
          <SquigglyUnderline className="section-title__underline" />
          {intro && <p className="lead page-header__intro">{intro}</p>}
        </div>
        {aside && <div>{aside}</div>}
      </div>
    </header>
  );
}
