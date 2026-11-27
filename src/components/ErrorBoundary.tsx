import { Component, type ReactNode } from 'react';

const STORAGE_KEYS = ['nexial_quiz_state_v2', 'nexial_quiz_state_v1'];

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error(error);
  }

  private reset = () => {
    try {
      STORAGE_KEYS.forEach((k) => window.sessionStorage.removeItem(k));
    } catch {
      /* ignora */
    }
    window.location.reload();
  };

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="error-page">
        <p className="eyebrow">Algo não saiu como esperado</p>
        <h1>Não foi possível carregar o diagnóstico.</h1>
        <p className="lead">Tente recomeçar. Suas respostas anteriores serão apagadas deste navegador.</p>
        <button type="button" className="btn btn-primary" onClick={this.reset}>
          Recomeçar diagnóstico
        </button>
      </main>
    );
  }
}
