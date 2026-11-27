// Conteúdo da oferta. Dados de data, horário, endereço e checkout vêm das variáveis de ambiente
// (ver src/lib/config.ts). NÃO inventar palestrantes, depoimentos, números ou escassez.

export interface Speaker {
  name: string;
  role: string;
  bio?: string;
  photoUrl?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role?: string;
}

export const OFFER = {
  hook: 'Identificou o que merece atenção? Agora transforme essa clareza em prioridades práticas.',
  name: 'O Novo Jogo do Mercado Contábil',
  description:
    'Imersão presencial de quatro horas para donos de pequenos escritórios contábeis, com três palestras práticas, exercícios e networking.',
  pillars: [
    {
      name: 'Valor que Fideliza',
      text: 'avaliar como os clientes percebem o escritório, seus diferenciais e honorários.',
    },
    {
      name: 'Operação que Gera Resultado',
      text: 'identificar gargalos, retrabalho e indicadores de produtividade e margem.',
    },
    {
      name: 'Crescimento Além da Contabilidade',
      text: 'analisar possibilidades de serviços complementares e novas soluções.',
    },
  ],
  deliverable:
    'Um **Plano Inicial de Transformação Nexial**, reunindo prioridades para competir, operar e crescer melhor.',
  city: 'São Paulo, SP',
  /** Informado pelo solicitante; sujeito à confirmação na página de checkout. */
  price: 'R$ 97',
  ctaLabel: 'Garantir meu ingresso por R$ 97',
  ctaPendingLabel: 'Checkout a configurar',
  ctaNote: 'Você será direcionado à página de pagamento. Valor sujeito à confirmação no checkout.',

  /** Área opcional: preencher somente com informações reais e autorizadas. */
  speakers: [] as Speaker[],
  /** Área opcional: preencher somente com depoimentos reais e autorizados. */
  testimonials: [] as Testimonial[],
};
