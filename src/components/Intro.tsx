import { INTRO } from '../data/content';
import { Rich } from './Rich';

export function Intro({ onStart }: { onStart: () => void }) {
  return (
    <section className="intro">
      <p className="eyebrow">{INTRO.eyebrow}</p>
      <h1 tabIndex={-1} data-screen-heading>
        {INTRO.title}
      </h1>
      <p className="lead">
        <Rich text={INTRO.subtitle} />
      </p>
      <p className="intro-text">{INTRO.text}</p>
      <button type="button" className="btn btn-primary btn-start" onClick={onStart}>
        {INTRO.button}
        <span aria-hidden="true">→</span>
      </button>
    </section>
  );
}
