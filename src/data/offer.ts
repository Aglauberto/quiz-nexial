// Conteúdo oficial da oferta e palestrantes (extraído da página oficial do evento).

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
  originalPrice: 'R$ 497',
  price: 'R$ 97',
  ctaLabel: 'Garantir meu ingresso por R$ 97',
  ctaPendingLabel: 'Checkout a configurar',
  ctaNote: 'Você será direcionado à página oficial do evento para concluir sua inscrição.',

  speakers: [
    {
      name: 'Ari Rangel da Silva Junior',
      role: 'CEO Instituto Nexial',
      bio: 'Analista de sistemas, administrador e empresário, com mais de 35 anos de experiência em liderança executiva, conselhos diretivos e transformação organizacional. Atua como conselheiro consultivo, advisor e mentor de empresários e executivos.',
      photoUrl: '/speakers/ari-rangel.jpg',
    },
    {
      name: 'Rodrigo Caparica',
      role: 'Gestão Empresarial',
      bio: 'Especialista em gestão empresarial, liderança e comportamento humano, com 20 anos de experiência em gestão de operações, processos e equipes, com foco em eficiência operacional, desempenho empresarial e resultados sustentáveis.',
      photoUrl: '/speakers/rodrigo-caparica.jpg',
    },
  ] as Speaker[],

  testimonials: [] as Testimonial[],
};
