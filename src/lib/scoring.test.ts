import { describe, expect, it } from 'vitest';
import { computeScores, diagnose, isComplete } from './scoring';

// Respostas: índices 0..3 (A..D) para as 6 perguntas:
// [Dono, Desafio 2026, Rentabilidade, Tempo, Honorários, Prioridade 2027]
describe('computeScores', () => {
  it('não soma Desafio/Prioridade como escala de gravidade', () => {
    expect(computeScores([0, 3, 0, 0, 0, 3])).toEqual({ operacao: 0, rentabilidade: 0, crescimento: 4 });
  });

  it('aplica a fórmula', () => {
    // Dono=C(2), Desafio=A(rent+2), Rent=B(1), Tempo=D(3), Honor=C(2), Prior=C(rent+2)
    expect(computeScores([2, 0, 1, 3, 2, 2])).toEqual({ operacao: 5, rentabilidade: 7, crescimento: 0 });
  });
});

describe('diagnose: 4 cenários', () => {
  it('A. operação dependente do dono', () => {
    const d = diagnose([3, 1, 0, 3, 0, 0]);
    expect(d.primary).toBe('operacao');
    expect(d.reasons.map((r) => r.question)).toEqual([0, 3]);
  });

  it('B. rentabilidade e valor percebido', () => {
    const d = diagnose([0, 0, 3, 0, 3, 1]);
    expect(d.primary).toBe('rentabilidade');
    expect(d.reasons.map((r) => r.question)).toEqual([2, 4]);
  });

  it('C. crescimento além dos serviços tradicionais', () => {
    const d = diagnose([1, 3, 1, 0, 0, 3]);
    expect(d.primary).toBe('crescimento');
    expect(d.reasons.map((r) => r.question)).toEqual([1, 5]);
  });

  it('D. gestão estruturada, mesmo com ambições declaradas', () => {
    for (const q2 of [0, 1, 2, 3])
      for (const q6 of [0, 1, 2, 3]) {
        const d = diagnose([0, q2, 0, 0, 0, q6]);
        expect(d.primary).toBe('estruturada');
        expect(d.secondary).toEqual([]);
        expect(d.reasons.map((r) => r.question)).toEqual([0, 2]);
      }
  });
});

describe('diagnose: empates e respostas majoritariamente A', () => {
  it('empate: vence o eixo da prioridade 2027', () => {
    // op = 1+0+2(Prior=A) = 3 | rent = 1+0+2(Desafio=A) = 3
    const d = diagnose([1, 0, 1, 0, 0, 0]);
    expect(d.scores).toEqual({ operacao: 3, rentabilidade: 3, crescimento: 0 });
    expect(d.primary).toBe('operacao');
  });

  it('empate fora do eixo da prioridade: vence o eixo do desafio', () => {
    // op = 3 | rent = 1+2(Desafio=A) = 3 | cresc = 2(Prior=D)
    const d = diagnose([3, 0, 1, 0, 0, 3]);
    expect(d.primary).toBe('rentabilidade');
  });

  it('empate sem declarações: ordem operacao > rentabilidade', () => {
    // Desafio=D e Prior=D vão para crescimento: op=2, rent=2, cresc=4
    const d = diagnose([2, 3, 2, 0, 0, 3]);
    expect(d.ranking).toEqual(['crescimento', 'operacao', 'rentabilidade']);
  });

  it('maioria A com um B gera resultado de baixa intensidade (sem crise)', () => {
    const d = diagnose([1, 0, 0, 0, 0, 0]);
    expect(d.intensity).toBe('baixa');
    expect(d.primary).not.toBe('estruturada');
  });

  it('respostas intensas geram intensidade alta', () => {
    expect(diagnose([3, 1, 3, 3, 3, 0]).intensity).toBe('alta');
  });
});

describe('diagnose: todas as 4.096 combinações', () => {
  it('produz resultados consistentes', () => {
    for (let n = 0; n < 4 ** 6; n++) {
      const a = Array.from({ length: 6 }, (_, i) => Math.floor(n / 4 ** i) % 4);
      expect(isComplete(a)).toBe(true);
      const d = diagnose(a);
      const structured = [0, 2, 3, 4].every((q) => a[q] === 0);
      expect(d.primary === 'estruturada').toBe(structured);
      expect(d.reasons).toHaveLength(2);
      expect(new Set(d.reasons.map((r) => r.question)).size).toBe(2);
      expect(d.secondary.length).toBeLessThanOrEqual(2);
      expect(d.secondary).not.toContain(d.primary);
      if (!structured) expect(d.primary).toBe(d.ranking[0]);
      if (structured) expect(d.intensity).toBe('baixa');
    }
  });
});

describe('isComplete', () => {
  it('rejeita respostas faltantes ou inválidas', () => {
    expect(isComplete([0, 0, 0, 0, 0, null])).toBe(false);
    expect(isComplete([0, 0, 0, 0, 0, 4])).toBe(false);
    expect(isComplete([0, 0, 0, 0, 0])).toBe(false);
  });
});
