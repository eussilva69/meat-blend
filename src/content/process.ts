/** Etapas, passos e dicas. O que falta confirmar está em pendencias.ts. */

export type StepItem = { title: string; text: string };

/** Home: resumo do processo (o completo está em /qualidade). */
export const processSteps: StepItem[] = [
  { title: 'Corte', text: 'Carne bovina escolhida pela gordura, pela cor e pela textura.' },
  { title: 'Moagem', text: 'Carne bem fria, na espessura certa de cada blend.' },
  { title: 'Balança', text: 'Disco, bolinha ou granel, no peso da ficha técnica.' },
  { title: 'Freezer', text: 'Embalado, congelado e entregue congelado.' },
];

/** /hamburguerias: do contato ao pedido recorrente. */
export const howItWorksSteps: StepItem[] = [
  { title: 'Conversa', text: 'Você conta o cardápio, o volume e o estilo do burger.' },
  { title: 'Amostra', text: 'A gente indica o blend e manda a amostra pra sua chapa.' },
  { title: 'Ajuste', text: 'Gordura, moagem e peso mudam até ficar do seu jeito.' },
  { title: 'Fornecimento', text: 'Entrega programada, sempre com a mesma ficha técnica.' },
];

/** Landing page: três passos. */
export const lpSteps: StepItem[] = [
  { title: 'Conte sua operação', text: 'Estilo de burger, volume e cidade, no formulário ou no WhatsApp.' },
  { title: 'Teste na sua chapa', text: 'A gente indica o blend e manda a amostra. Você testa no seu ponto.' },
  { title: 'Receba no seu ritmo', text: 'Aprovou? A gente combina peso, formato e dia de entrega.' },
];

/** /qualidade: as seis etapas. */
export const qualityTimeline: StepItem[] = [
  {
    title: 'Seleção dos cortes',
    text: 'Carne bovina escolhida pela gordura, pela cor e pela textura.',
  },
  {
    title: 'Limpeza e padronização',
    text: 'Saem nervos, cartilagens e excessos. Cada corte entra na proporção da ficha técnica.',
  },
  {
    title: 'Moagem controlada',
    text: 'Carne bem fria, na espessura certa de cada blend. O frio segura a textura e o suco.',
  },
  {
    title: 'Porcionamento',
    text: 'Tudo passa pela balança. Disco, bolinha ou granel, no peso combinado.',
  },
  {
    title: 'Embalagem e congelamento',
    text: 'Papel entre os discos, embalagem fechada e congelamento rápido. Cada lote sai identificado.',
  },
  {
    title: 'Entrega',
    text: 'Viaja congelado e chega congelado, no dia combinado.',
  },
];

/** /blends: na chapa. */
export const griddleTips: StepItem[] = [
  { title: 'Chapa bem quente', text: 'Entre 200 °C e 230 °C. A crosta sai antes de o miolo passar do ponto.' },
  {
    title: 'Não aperte o disco',
    text: 'Só o smash se esmaga, e no primeiro minuto. Nos outros, apertar joga o suco fora.',
  },
  {
    title: 'Sal na hora',
    text: 'Tempere na boca da chapa. Sal misturado antes deixa a carne com textura de linguiça.',
  },
  {
    title: 'Vire uma vez só',
    text: 'Deixe selar bem antes. Quanto menos mexe, mais suco fica.',
  },
];

/** /qualidade: na cozinha do cliente. */
export const storageTips: StepItem[] = [
  { title: 'Freezer a −18 °C', text: 'Guarde congelado, na embalagem original, até a data impressa na etiqueta.' },
  { title: 'Descongele na geladeira', text: 'Entre 0 °C e 5 °C, nunca em temperatura ambiente ou água morna.' },
  { title: 'Não recongele', text: 'Depois de descongelado, mantenha entre 0 °C e 5 °C e use logo.' },
  {
    title: 'Termômetro na chapa',
    text: 'A referência de boas práticas da Anvisa (RDC 216/2004) é chegar a pelo menos 70 °C em todas as partes do alimento. Se a casa serve ao ponto, informe o cliente no cardápio.',
  },
];
