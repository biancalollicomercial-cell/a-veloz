export const interesses = ["Estratégia", "Equipes", "Palco"] as const;
export type Interesse = (typeof interesses)[number];

export const frentes = [
  { id: "estrategia", n: "01", nome: "Estratégia", para: "Para empresas, profissionais e lideranças que precisam entender, organizar e desenvolver o comercial." },
  { id: "equipes", n: "02", nome: "Equipes", para: "Para times e líderes que vendem todo dia e querem vender melhor." },
  { id: "palco", n: "03", nome: "Palco", para: "Para eventos, convenções e encontros que querem gente saindo com caderno cheio." },
];

export const servicosEstrategia = [
  {
    nome: "Diagnóstico Comercial",
    texto: "Eu entro, olho e escuto. Encontro os gargalos, analiso os processos e devolvo recomendações em ordem de prioridade, com um plano de ação que cabe na sua rotina.",
    detalhe: "Você sai sabendo o que fazer primeiro.",
  },
  {
    nome: "Consultoria",
    texto: "Tem empresa que precisa de direção. Tem empresa que precisa de alguém do lado enquanto muda. E tem empresa que precisa desmontar e montar de novo.",
    detalhe: "Formatos: direcionamento, acompanhamento, estruturação ou reestruturação.",
  },
  {
    nome: "Mentoria em Grupo",
    texto: "Gente de realidades diferentes na mesma conversa. Um traz a dúvida, o outro já passou por ela, e todo mundo aplica antes do próximo encontro.",
    detalhe: "Desenvolvimento coletivo, troca e prática.",
  },
  {
    nome: "Mentoria Individual",
    texto: "Só você e eu, olhando para a sua carteira, a sua agenda e a sua próxima ligação. Para profissionais e lideranças que querem evoluir com alguém por perto.",
    detalhe: "Acompanhamento próximo, no seu caso real.",
  },
];

export const treinamentos = [
  { valor: "2", unidade: "horas", peso: 2 },
  { valor: "4", unidade: "horas", peso: 4 },
  { valor: "8", unidade: "horas", peso: 8 },
];
export const acompanhamentos = [
  { valor: "30", unidade: "dias", peso: 1 },
  { valor: "90", unidade: "dias", peso: 3 },
  { valor: "6", unidade: "meses", peso: 6 },
];
export const conteudosEquipe = [
  "prospecção", "abordagem", "qualificação", "venda consultiva", "negociação", "objeções",
  "follow-up", "fechamento", "atendimento", "pós-venda", "gestão comercial",
];

export const temasPalco = [
  "Prospecção que gera oportunidades",
  "Abordagem comercial e conexão",
  "Venda consultiva",
  "Negociação e quebra de objeções",
  "Follow-up",
  "Fechamento",
  "Atendimento que vende",
  "Mentalidade e performance comercial",
  "Pós-venda e fidelização",
  "Da venda à liderança",
  "Geração Z no time de vendas",
];

export const etapas = [
  { nome: "Diagnóstico", texto: "Primeiro eu escuto. O time, a liderança, as ligações, os números. O problema que me contam na primeira reunião raramente é o único." },
  { nome: "Estratégia", texto: "Com o cenário na mesa, a gente decide para onde ir e, principalmente, o que fica para depois." },
  { nome: "Desenvolvimento", texto: "Hora de preparar as pessoas. Treino, repertório e conversa difícil simulada antes de acontecer com o cliente." },
  { nome: "Implementação", texto: "O plano sai do slide e vai para a rotina. Eu acompanho de perto, porque é aqui que quase todo projeto morre." },
  { nome: "Reestruturação", texto: "O que a prática mostrou que não serve, muda. Sem apego, mesmo que a ideia tenha sido minha." },
  { nome: "Evolução", texto: "O time caminha com as próprias pernas e continua melhorando depois que eu saio da sala." },
];

export const processo = [
  { nome: "Planejamento e organização comercial", fala: "Se a semana começa com “por onde eu começo?”, a venda já começou atrasada." },
  { nome: "Prospecção ativa", fala: "Depender só de indicação é deixar o seu mês na mão dos outros." },
  { nome: "Abordagem", fala: "Os primeiros segundos decidem se você vai ter os próximos minutos." },
  { nome: "Qualificação", fala: "Nem todo mundo que responde é cliente. Descobrir isso cedo salva a sua semana." },
  { nome: "Construção de valor", fala: "Quando o cliente só pergunta o preço, foi só isso que ele conseguiu enxergar." },
  { nome: "Apresentação de soluções", fala: "Mostrar tudo o que você faz cansa. Mostrar o que resolve o problema dele vende." },
  { nome: "Negociação", fala: "Desconto dado cedo ensina o cliente a pedir mais." },
  { nome: "Gestão de objeções", fala: "“Vou pensar” quase sempre é uma pergunta que ninguém fez." },
  { nome: "Follow-up", fala: "“Oi, alguma novidade?” não conta como follow-up." },
  { nome: "Fechamento", fala: "Tem venda que se perde porque ninguém pediu o sim." },
  { nome: "Atendimento", fala: "O cliente lembra de como foi tratado no dia em que deu problema." },
  { nome: "Pós-venda", fala: "Sumir depois do pix é o jeito mais caro de economizar tempo." },
  { nome: "Retenção e recorrência", fala: "Cliente que volta começou a ser conquistado no dia seguinte à compra." },
  { nome: "Gestão e desenvolvimento de equipes", fala: "Cobrar, todo mundo sabe. Ensinar enquanto cobra dá mais trabalho e funciona melhor." },
];
