interface Props {
  current: number;
  total: number;
  label: string;
}

export function Progress({ current, total, label }: Props) {
  return (
    <div className="progress">
      <div className="progress-meta">
        <span>{label}</span>
        <span aria-hidden="true">
          {current}/{total}
        </span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-label="Progresso do diagnóstico"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={current}
        aria-valuetext={`Pergunta ${current} de ${total}`}
      >
        <div className="progress-fill" style={{ width: `${(current / total) * 100}%` }} />
      </div>
    </div>
  );
}
