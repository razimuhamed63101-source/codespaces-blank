import Link from './SmartLink';
import { SketchIcon, SLUG_ICON } from './SketchIcons';
import { tiltHandlers } from './fx';

/** Reusable hand-drawn outline card used across Home and inner pages. */
export default function Card({ badge, icon: iconProp, title, description, items, linkTo, linkLabel = 'View More' }) {
  const icon = iconProp || SLUG_ICON[(linkTo || '').split('/').filter(Boolean).pop()];
  return (
    <article className="sketch-card" {...tiltHandlers()}>
      {(badge || icon) && (
        <div className="sketch-card__top">
          {badge && <span className="sketch-card__badge">{badge}</span>}
          {icon && <SketchIcon name={icon} size={42} />}
        </div>
      )}
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {items && items.length > 0 && (
        <ul className="sketch-card__list">
          {items.map((item, i) => (
            <li key={i}>
              <span aria-hidden="true" style={{ color: 'var(--accent)' }}>✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {linkTo && (
        <div className="sketch-card__footer">
          <Link to={linkTo} className="text-link">
            {linkLabel} <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </article>
  );
}
