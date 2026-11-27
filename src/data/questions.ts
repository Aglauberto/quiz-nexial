// Perguntas do briefing (a original "Serviços complementares" foi removida a pedido: quiz com 6).
// Índices das opções: A=0, B=1, C=2, D=3.

export type Axis = 'operacao' | 'rentabilidade' | 'crescimento';

export interface Question {
  id: string;
  theme: string;
  title: string;
  options: [string, string, string, string];
  /** Frase usada em "Por que apareceu este resultado" antes da resposta citada. */
  citation: string;
}

export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    theme: 'Dependência do dono',
    title: 'Se você ficasse uma semana fora do escritório, o que aconteceria?',
    options: [
      'Tudo funcionaria normalmente.',
      'A equipe precisaria falar comigo algumas vezes.',
      'Várias decisões ficariam paradas.',
      'Eu nem consigo imaginar ficar uma semana fora.',
    ],
    citation: 'Ao imaginar uma semana fora do escritório, você respondeu',
  },
  {
    id: 'q2',
    theme: 'Principal desafio no ano',
    title: 'Pensando em 2026, qual foi a maior dificuldade do seu escritório?',
    options: [
      'A equipe trabalhou muito, mas o lucro não acompanhou.',
      'Continuei resolvendo quase tudo sozinho.',
      'Tive dificuldade para aumentar os honorários.',
      'Não consegui criar novas fontes de receita.',
    ],
    citation: 'Sobre a maior dificuldade de 2026, você apontou',
  },
  {
    id: 'q3',
    theme: 'Visibilidade da rentabilidade',
    title: 'Hoje, você sabe exatamente quais clientes dão mais lucro ao seu escritório?',
    options: [
      'Sim, acompanho esse indicador.',
      'Tenho uma ideia, mas não tenho números precisos.',
      'Sei quanto cada cliente paga, mas não quanto custa atendê-lo.',
      'Nunca fiz essa análise.',
    ],
    citation: 'Sobre saber quais clientes dão mais lucro, você respondeu',
  },
  {
    id: 'q4',
    theme: 'Tempo desperdiçado',
    title:
      'Quantas horas por semana você acredita que perde resolvendo problemas que poderiam ser evitados?',
    options: ['Menos de 2 horas.', 'De 2 a 5 horas.', 'De 6 a 10 horas.', 'Mais de 10 horas.'],
    citation: 'Sobre o tempo semanal com problemas evitáveis, você estimou',
  },
  {
    id: 'q5',
    theme: 'Honorários e percepção de valor',
    title: 'Quando um cliente questiona seus honorários, o que costuma acontecer?',
    options: [
      'Consigo demonstrar o valor da entrega.',
      'Preciso negociar ou oferecer algum desconto.',
      'Tenho dificuldade para justificar o preço.',
      'Já perdi clientes por essa razão.',
    ],
    citation: 'Quando um cliente questiona os honorários, você disse que',
  },
  {
    id: 'q6',
    theme: 'Prioridade para 2027',
    title:
      'Se o seu escritório continuar funcionando exatamente como hoje durante 2027, qual é a sua maior preocupação?',
    options: [
      'Continuar trabalhando demais.',
      'Aumentar o faturamento sem melhorar o lucro.',
      'Perder clientes para concorrentes.',
      'Não conseguir aproveitar oportunidades de crescimento.',
    ],
    citation: 'Sobre sua maior preocupação para 2027, você indicou',
  },
];

export const TOTAL_QUESTIONS = QUESTIONS.length;
