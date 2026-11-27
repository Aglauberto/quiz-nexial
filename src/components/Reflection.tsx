import { REFLECTION } from '../data/content';
import { Rich } from './Rich';

interface Props {
  q4Answer: number;
  onBack: () => void;
  onNext: () => void;
}

export function Reflection({ q4Answer, onBack, onNext }: Props) {
  const item = REFLECTION.byAnswer[q4Answer] ?? REFLECTION.byAnswer[0];
  return (
    <section className="reflection">
      <p className="eyebrow">{REFLECTION.eyebrow}</p>
      <h1 tabIndex={-1} data-screen-heading>
        {REFLECTION.title}
      </h1>

      <div className="stat">
        {item.figure && (
          <div className="stat-head">
            <span className="stat-figure">{item.figure}</span>
            <span className="stat-label">em 12 meses</span>
          </div>
        )}
        <p className="stat-text">
          <Rich text={item.text} />
        </p>
      </div>

      <p className="note footnote">{REFLECTION.footnote}</p>

      <div className="nav">
        <button type="button" className="btn btn-ghost" onClick={onBack}>
          Voltar
        </button>
        <button type="button" className="btn btn-primary" onClick={onNext}>
          {REFLECTION.button}
        </button>
      </div>
    </section>
  );
}
