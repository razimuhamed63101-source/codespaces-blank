import Reveal from './Reveal';

/** Hand-drawn squiggly line divider with a small star flourish. */
export default function DoodleDivider() {
  return (
    <Reveal className="doodle-divider">
      <svg className="sketch-draw" viewBox="0 0 520 24" fill="none" aria-hidden="true">
        <path
          d="M4 12 Q 36 5, 68 12 T 132 12 T 196 12 T 236 12"
          stroke="var(--border-ink)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M260 4 L262.5 9.5 L268 12 L262.5 14.5 L260 20 L257.5 14.5 L252 12 L257.5 9.5 Z"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M284 12 Q 316 19, 348 12 T 412 12 T 476 12 T 516 12"
          stroke="var(--border-ink)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </Reveal>
  );
}
