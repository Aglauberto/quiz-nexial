import { AXIS_LABEL, LOW_INTENSITY_NOTE, RESULTS } from '../data/results';
import { AXES, MAX_SCORES, type Diagnosis } from '../lib/scoring';
import { Offer } from './Offer';
import { Rich } from './Rich';

interface Props {
  diagnosis: Diagnosis;
  onRestart: () => void;
}

function level(ratio: number): string {
  if (ratio >= 0.6) return 'Muito presente';
  if (ratio >= 0.3) return 'Presente';
  return 'Pouco presente';
}

export function Result({ diagnosis, onRestart }: Props) {
  const content = RESULTS[diagnosis.primary];
  const showLowNote = diagnosis.intensity === 'baixa' && diagnosis.primary !== 'estruturada';

  return (
    <div className="result">
      <header className="result-head">
        <p className="eyebrow">Seu diagnóstico · {content.label}</p>
        <h1 className="result-title" tabIndex={-1} data-screen-heading>
          {content.title}
        </h1>
      </header>

      {showLowNote && <p className="callout">{LOW_INTENSITY_NOTE}</p>}

      <section className="card" aria-label="Diagnóstico prioritário">
        <p className="result-text">{content.text}</p>

        {content.observe && (
          <>
            <h2 className="block-title">O que observar</h2>
            <ul className="observe">
              {content.observe.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        )}

        <div className="connection">
          <h2 className="block-title">Conexão com a imersão</h2>
          <p>
            <Rich text={content.connection} />
          </p>
        </div>

        <a href="#imersao" className="btn btn-ghost btn-block">
          Conhecer a imersão
        </a>
      </section>

      <section className="card" aria-labelledby="map-title">
        <h2 id="map-title" className="section-title">
          Como suas respostas se distribuem
        </h2>
        <ul className="axis-map">
          {AXES.map((axis) => {
            const ratio = diagnosis.scores[axis] / MAX_SCORES[axis];
            return (
              <li key={axis}>
                <div className="axis-row">
                  <span>{AXIS_LABEL[axis]}</span>
                  <span className="axis-level">{level(ratio)}</span>
                </div>
                <div className="axis-track" aria-hidden="true">
                  <div className="axis-fill" style={{ width: `${Math.max(ratio * 100, 4)}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
        <p className="note">
          Leitura heurística das suas respostas, sem validação científica. Serve para orientar a reflexão, não para
          medir resultados financeiros.
        </p>
      </section>

      <Offer />

      <div className="restart-row">
        <button type="button" className="link-btn" onClick={onRestart}>
          Refazer diagnóstico
        </button>
      </div>
    </div>
  );
}
