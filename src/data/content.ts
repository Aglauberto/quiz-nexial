// Textos da tela inicial e da tela intermediária. Trechos entre **asteriscos** aparecem em negrito.

export const INTRO = {
  eyebrow: 'Diagnóstico para escritórios contábeis',
  title: 'Seu escritório contábil está preparado para crescer em 2027?',
  subtitle:
    'Responda a __6 perguntas__ e descubra quais pontos da gestão podem estar limitando o crescimento do seu escritório.',
  text: 'Leva cerca de 2 minutos. Você vê seu resultado no final, sem precisar deixar seus dados.',
  button: 'Começar diagnóstico',
};

export const REFLECTION = {
  eyebrow: 'Pausa para reflexão',
  title: 'O tempo que a operação toma de você também tem um custo.',
  /** Indexado pela resposta da pergunta do tempo (A=0 ... D=3). */
  byAnswer: [
    {
      figure: null,
      text: 'Você relata menos de 2 horas semanais em problemas evitáveis. Isso pode indicar uma operação bem distribuída. Vale conferir se os processos continuam funcionando sem depender do dono.',
    },
    {
      figure: '104 a 260 h',
      text: 'Se 2 a 5 horas por semana forem consumidas por problemas evitáveis, isso representa aproximadamente **104 a 260 horas em 12 meses**.',
    },
    {
      figure: '312 a 520 h',
      text: 'Se 6 a 10 horas por semana forem consumidas por problemas evitáveis, isso representa aproximadamente **312 a 520 horas em 12 meses**.',
    },
    {
      figure: '+ de 520 h',
      text: 'Mais de 10 horas por semana equivalem a **mais de 520 horas ao longo de 12 meses**, caso essa rotina se mantenha.',
    },
  ] as { figure: string | null; text: string }[],
  footnote:
    'Estimativa ilustrativa baseada no tempo informado, não em horas auditadas. Não representa perda financeira comprovada.',
  button: 'Continuar diagnóstico',
};
