import type { Axis } from '../data/questions';
import type { ResultKey } from '../data/results';

/**
 * Classificação heurística (não validada cientificamente), baseada no briefing seção 7,
 * adaptada para 6 perguntas (a pergunta de serviços complementares foi removida).
 * Índices das perguntas: 0=Dono, 1=Desafio 2026, 2=Rentabilidade, 3=Tempo, 4=Honorários, 5=Prioridade 2027.
 * Índices das respostas: A=0, B=1, C=2, D=3.
 * Desafio 2026 (1) e Prioridade 2027 (5) são CATEGORIAS de problema, não escala de gravidade:
 * só somam +2 ao eixo escolhido.
 */

export const QUESTION_COUNT = 6;
export const AXES: readonly Axis[] = ['operacao', 'rentabilidade', 'crescimento'];
export type Scores = Record<Axis, number>;
export type Intensity = 'baixa' | 'moderada' | 'alta';

const Q_CHALLENGE = 1;
const Q_PRIORITY = 5;

/** Perguntas em escala por eixo. Crescimento passa a vir só das categorias declaradas. */
export const GRADED_QUESTIONS: Record<Axis, readonly number[]> = {
  operacao: [0, 3],
  rentabilidade: [2, 4],
  crescimento: [],
};
const ALL_GRADED = [0, 2, 3, 4];
const CHALLENGE_AXIS: readonly Axis[] = ['rentabilidade', 'operacao', 'rentabilidade', 'crescimento'];
const PRIORITY_AXIS: readonly Axis[] = ['operacao', 'rentabilidade', 'rentabilidade', 'crescimento'];
const PRIORITY_BONUS = 2;

export const MAX_SCORES: Scores = { operacao: 10, rentabilidade: 10, crescimento: 4 };

export interface Reason {
  question: number;
  answer: number;
}

export interface Diagnosis {
  primary: ResultKey;
  scores: Scores;
  ranking: Axis[];
  secondary: Axis[];
  reasons: Reason[];
  intensity: Intensity;
}

export function isValidAnswer(v: unknown): v is number {
  return Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 3;
}

export function isComplete(a: readonly (number | null)[]): a is number[] {
  return a.length === QUESTION_COUNT && a.every(isValidAnswer);
}

export function computeScores(a: readonly number[]): Scores {
  const s: Scores = { operacao: 0, rentabilidade: 0, crescimento: 0 };
  for (const axis of AXES) for (const q of GRADED_QUESTIONS[axis]) s[axis] += a[q];
  s[CHALLENGE_AXIS[a[Q_CHALLENGE]]] += PRIORITY_BONUS;
  s[PRIORITY_AXIS[a[Q_PRIORITY]]] += PRIORITY_BONUS;
  return s;
}

function declares(axis: Axis, a: readonly number[]): boolean {
  return CHALLENGE_AXIS[a[Q_CHALLENGE]] === axis || PRIORITY_AXIS[a[Q_PRIORITY]] === axis;
}

/** Quanto uma pergunta contribui para um eixo (-1 = não relacionada). */
function contribution(axis: Axis, q: number, a: readonly number[]): number {
  if (GRADED_QUESTIONS[axis].includes(q)) return a[q];
  if (q === Q_CHALLENGE) return CHALLENGE_AXIS[a[q]] === axis ? PRIORITY_BONUS : -1;
  if (q === Q_PRIORITY) return PRIORITY_AXIS[a[q]] === axis ? PRIORITY_BONUS : -1;
  return -1;
}

/** Um eixo secundário só aparece quando há respostas que o sustentam. */
function isSupported(axis: Axis, a: readonly number[]): boolean {
  const graded = GRADED_QUESTIONS[axis].map((q) => a[q]);
  if (graded.length === 0) return declares(axis, a);
  const max = Math.max(...graded);
  const sum = graded.reduce((x, y) => x + y, 0);
  return max >= 2 || (sum >= 1 && declares(axis, a));
}

function intensityOf(a: readonly number[]): Intensity {
  const graded = ALL_GRADED.map((q) => a[q]);
  const sum = graded.reduce((x, y) => x + y, 0);
  const max = Math.max(...graded);
  if (sum <= 2 && max <= 1) return 'baixa';
  if (sum >= 7) return 'alta';
  return 'moderada';
}

function pickReasons(primary: ResultKey, a: readonly number[]): Reason[] {
  let chosen: number[];
  if (primary === 'estruturada') {
    chosen = [0, 2]; // distribuição de decisões e controle de rentabilidade
  } else {
    chosen = [0, 1, 2, 3, 4, 5]
      .map((q) => ({ q, c: contribution(primary, q, a) }))
      .filter((x) => x.c > 0)
      .sort((x, y) => y.c - x.c || x.q - y.q)
      .slice(0, 2)
      .map((x) => x.q);
    // Completa com prioridades declaradas e, por fim, demais respostas.
    for (const q of [Q_PRIORITY, Q_CHALLENGE, 0, 2, 3, 4]) {
      if (chosen.length >= 2) break;
      if (!chosen.includes(q)) chosen.push(q);
    }
  }
  return chosen.sort((x, y) => x - y).map((q) => ({ question: q, answer: a[q] }));
}

export function diagnose(a: readonly number[]): Diagnosis {
  const scores = computeScores(a);
  const priorityAxis = PRIORITY_AXIS[a[Q_PRIORITY]];
  const challengeAxis = CHALLENGE_AXIS[a[Q_CHALLENGE]];
  // Empates: eixo da prioridade 2027, depois desafio 2026, depois operacao/rentabilidade/crescimento.
  const tieRank = (ax: Axis) =>
    ax === priorityAxis ? 0 : ax === challengeAxis ? 1 : 2 + AXES.indexOf(ax);
  const ranking = [...AXES].sort((x, y) => scores[y] - scores[x] || tieRank(x) - tieRank(y));

  const structured = ALL_GRADED.every((q) => a[q] === 0);
  const primary: ResultKey = structured ? 'estruturada' : ranking[0];
  // No resultado positivo não listamos pontos secundários de atenção.
  const secondary = structured
    ? []
    : ranking.filter((ax) => ax !== primary && isSupported(ax, a)).slice(0, 2);

  return {
    primary,
    scores,
    ranking,
    secondary,
    reasons: pickReasons(primary, a),
    intensity: intensityOf(a),
  };
}
