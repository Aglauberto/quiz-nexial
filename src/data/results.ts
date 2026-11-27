import type { Axis } from './questions';

export type ResultKey = Axis | 'estruturada';

export interface ResultContent {
  label: string;
  title: string;
  text: string;
  observe?: string[];
  /** Trechos entre **asteriscos** aparecem em negrito. */
  connection: string;
}

export const RESULTS: Record<ResultKey, ResultContent> = {
  operacao: {
    label: 'Operação dependente do dono',
    title: 'Seu próximo avanço pode começar na forma como o escritório funciona sem você.',
    text: 'Pelas suas respostas, a centralização de decisões e o tempo gasto com problemas recorrentes merecem atenção. Quando o dono precisa resolver tudo, sobra menos espaço para planejar, acompanhar indicadores e desenvolver o negócio.',
    observe: [
      'Quais decisões ficam paradas?',
      'Quais tarefas voltam para sua mesa?',
      'Quais processos precisam de responsáveis claros?',
    ],
    connection:
      'Na palestra **Operação que Gera Resultado**, você vai avaliar gargalos, responsabilidades, produtividade e possibilidades de melhoria.',
  },
  rentabilidade: {
    label: 'Rentabilidade e valor percebido',
    title: 'Trabalhar mais não garante que o escritório esteja ganhando melhor.',
    text: 'Suas respostas indicam que acompanhar margens, entender o custo de atendimento ou demonstrar o valor dos serviços pode ser uma prioridade. Sem essa clareza, fica difícil decidir quais ajustes realmente melhoram o resultado.',
    observe: [
      'Você conhece o custo de cada cliente?',
      'Os honorários refletem o trabalho realizado?',
      'O cliente percebe seus diferenciais?',
    ],
    connection:
      'As palestras **Valor que Fideliza** e **Operação que Gera Resultado** ajudam a examinar diferenciação, escopo, processos e margem.',
  },
  crescimento: {
    label: 'Crescimento além dos serviços tradicionais',
    title: 'Pode haver oportunidades de crescimento dentro da sua própria carteira de clientes.',
    text: 'Suas respostas mostram interesse em diversificar a entrega, mas isso precisa começar entendendo as necessidades reais dos clientes e a viabilidade de novas soluções.',
    observe: [
      'Quais necessidades dos clientes ainda ficam sem resposta?',
      'Quais serviços complementares fariam sentido para sua estrutura?',
      'O que exigiria uma parceria?',
    ],
    connection:
      'Na palestra **Crescimento Além da Contabilidade**, você vai explorar oportunidades, serviços consultivos e possibilidades de parceria.',
  },
  estruturada: {
    label: 'Gestão relativamente estruturada',
    title: 'Seu escritório já demonstra sinais de uma gestão organizada.',
    text: 'Suas respostas indicam boas práticas de distribuição de decisões, controle e diferenciação. O próximo passo é avaliar o que pode ser aperfeiçoado e quais oportunidades merecem prioridade.',
    connection:
      'A imersão pode ajudar a revisar indicadores, fortalecer diferenciais e explorar caminhos sustentáveis de crescimento.',
  },
};

/** Pontos secundários: exibidos só quando as respostas os sustentam. */
export const SECONDARY: Record<Axis, { label: string; text: string }> = {
  operacao: {
    label: 'Operação e dependência do dono',
    text: 'Algumas respostas indicam decisões ou problemas recorrentes que ainda passam por você.',
  },
  rentabilidade: {
    label: 'Rentabilidade e valor percebido',
    text: 'Vale olhar com mais atenção para o custo de atendimento, os honorários e a forma como o cliente percebe sua entrega.',
  },
  crescimento: {
    label: 'Crescimento além da contabilidade',
    text: 'Há espaço para avaliar, com critério, necessidades da carteira que ainda não são atendidas.',
  },
};

export const AXIS_LABEL: Record<Axis, string> = {
  operacao: 'Operação',
  rentabilidade: 'Rentabilidade e valor',
  crescimento: 'Crescimento',
};

export const LOW_INTENSITY_NOTE =
  'Suas respostas mostram uma base relativamente organizada. O ponto abaixo é uma oportunidade de aperfeiçoamento, não um sinal de crise.';
