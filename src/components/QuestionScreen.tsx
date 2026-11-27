import type { Question } from '../data/questions';

interface Props {
  question: Question;
  value: number | null;
  isLast: boolean;
  onSelect: (index: number) => void;
  onBack: () => void;
  onNext: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export function QuestionScreen({ question, value, isLast, onSelect, onBack, onNext }: Props) {
  return (
    <form
      className="question"
      onSubmit={(e) => {
        e.preventDefault();
        if (value !== null) onNext();
      }}
    >
      <fieldset>
        <legend>
          <h1 className="question-title" tabIndex={-1} data-screen-heading>
            {question.title}
          </h1>
        </legend>
        <div className="options">
          {question.options.map((option, i) => (
            <label key={i} className={`option${value === i ? ' is-selected' : ''}`}>
              <input
                type="radio"
                name={question.id}
                value={i}
                checked={value === i}
                onChange={() => onSelect(i)}
              />
              <span className="option-letter" aria-hidden="true">
                {LETTERS[i]}
              </span>
              <span className="option-text">{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="nav">
        <button type="button" className="btn btn-ghost" onClick={onBack}>
          Voltar
        </button>
        <button type="submit" className="btn btn-primary" disabled={value === null}>
          {isLast ? 'Ver meu resultado' : 'Continuar'}
        </button>
      </div>
      <p className="hint" aria-live="polite">
        {value === null ? 'Selecione uma opção para continuar.' : '\u00a0'}
      </p>
    </form>
  );
}
