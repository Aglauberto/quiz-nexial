import { useEffect, useMemo, useRef, useState } from 'react';
import { ConsentBanner } from './components/ConsentBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Intro } from './components/Intro';
import { Progress } from './components/Progress';
import { QuestionScreen } from './components/QuestionScreen';
import { Reflection } from './components/Reflection';
import { Result } from './components/Result';
import { QUESTIONS, TOTAL_QUESTIONS } from './data/questions';
import { config } from './lib/config';
import { diagnose, isComplete, isValidAnswer } from './lib/scoring';
import { loadSession, removeSession, saveSession } from './lib/storage';
import { track } from './lib/tracking';

/** A tela de reflexão fica após a pergunta do tempo (4ª) e não conta como pergunta. */
const SEQUENCE = ['intro', 'q0', 'q1', 'q2', 'q3', 'reflection', 'q4', 'q5', 'result'] as const;
type Step = (typeof SEQUENCE)[number];

const STATE_KEY = 'nexial_quiz_state_v2';

interface QuizState {
  pos: number;
  answers: (number | null)[];
}

const emptyState = (): QuizState => ({ pos: 0, answers: Array(TOTAL_QUESTIONS).fill(null) });
const questionIndex = (step: Step): number | null => (step.startsWith('q') ? Number(step.slice(1)) : null);

/** Restaura da sessão e garante que nenhuma etapa seja alcançada sem as respostas anteriores. */
function restoreState(): QuizState {
  const saved = loadSession<QuizState>(STATE_KEY);
  if (!saved || !Array.isArray(saved.answers) || saved.answers.length !== TOTAL_QUESTIONS) return emptyState();
  const answers = saved.answers.map((v) => (isValidAnswer(v) ? v : null));
  let pos = Number.isInteger(saved.pos) ? Math.min(Math.max(saved.pos, 0), SEQUENCE.length - 1) : 0;
  for (let p = 0; p < pos; p++) {
    const qi = questionIndex(SEQUENCE[p]);
    if (qi !== null && answers[qi] === null) {
      pos = p;
      break;
    }
  }
  return { pos, answers };
}

export default function App() {
  const [state, setState] = useState<QuizState>(restoreState);
  const step = SEQUENCE[state.pos];
  const qi = questionIndex(step);
  const prevPos = useRef(state.pos);

  const diagnosis = useMemo(
    () => (isComplete(state.answers) ? diagnose(state.answers) : null),
    [state.answers],
  );

  useEffect(() => saveSession(STATE_KEY, state), [state]);

  useEffect(() => track('PageView', undefined, { once: 'pageview', scope: 'page' }), []);

  // Ao trocar de tela: volta ao topo e move o foco para o título (leitores de tela).
  useEffect(() => {
    if (prevPos.current === state.pos) return;
    prevPos.current = state.pos;
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() =>
      document.querySelector<HTMLElement>('[data-screen-heading]')?.focus({ preventScroll: true }),
    );
  }, [state.pos]);

  useEffect(() => {
    if (step === 'reflection') track('QuizMidpoint', undefined, { once: 'midpoint' });
    if (step === 'result' && diagnosis) {
      track('QuizResultViewed', config.sendResultAxis ? { result_axis: diagnosis.primary } : undefined, {
        once: 'result',
      });
    }
  }, [step, diagnosis]);

  const go = (delta: number) =>
    setState((s) => ({ ...s, pos: Math.min(Math.max(s.pos + delta, 0), SEQUENCE.length - 1) }));

  const start = () => {
    try {
      if (!window.sessionStorage.getItem('nexial_quiz_started')) {
        track('QuizStart', { content_name: 'Diagnostico Nexial' }, { once: 'start' });
        window.sessionStorage.setItem('nexial_quiz_started', '1');
      }
    } catch {
      track('QuizStart', { content_name: 'Diagnostico Nexial' }, { once: 'start' });
    }
    go(1);
  };

  const select = (index: number) => {
    if (qi === null) return;
    setState((s) => {
      const answers = [...s.answers];
      answers[qi] = index;
      return { ...s, answers };
    });
  };

  const next = () => {
    if (qi !== null) {
      if (state.answers[qi] === null) return;
      track('QuizQuestionAnswered', { question_number: qi + 1 }, { once: `q${qi + 1}` });
      if (qi === TOTAL_QUESTIONS - 1) track('QuizComplete', undefined, { once: 'complete' });
    }
    go(1);
  };

  const restart = () => {
    removeSession(STATE_KEY);
    setState(emptyState());
  };

  let screen;
  if (step === 'intro') {
    screen = <Intro onStart={start} />;
  } else if (qi !== null) {
    screen = (
      <QuestionScreen
        question={QUESTIONS[qi]}
        value={state.answers[qi]}
        isLast={qi === TOTAL_QUESTIONS - 1}
        onSelect={select}
        onBack={() => go(-1)}
        onNext={next}
      />
    );
  } else if (step === 'reflection') {
    screen = <Reflection q4Answer={state.answers[3] ?? 0} onBack={() => go(-1)} onNext={() => go(1)} />;
  } else if (diagnosis) {
    screen = <Result diagnosis={diagnosis} />;
  } else {
    screen = (
      <section>
        <h1 tabIndex={-1} data-screen-heading>
          Faltam respostas para mostrar o resultado.
        </h1>
        <button type="button" className="btn btn-primary" onClick={restart}>
          Recomeçar diagnóstico
        </button>
      </section>
    );
  }

  return (
    <>
      <Header />
      <main className={step === 'result' ? 'is-wide' : undefined}>
        {qi !== null && <Progress current={qi + 1} total={TOTAL_QUESTIONS} label={`Pergunta ${qi + 1} de ${TOTAL_QUESTIONS}`} />}
        {step === 'reflection' && <Progress current={4} total={TOTAL_QUESTIONS} label="Pausa para reflexão" />}
        <div key={step} className="screen">
          {screen}
        </div>
      </main>
      <Footer />
      <ConsentBanner />
    </>
  );
}
