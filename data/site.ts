export const WHATS = "5551998866944";
export const WHATS_LABEL = "(51) 99886-6944";
export const ENDERECO = "Rua Henrique Dias, 213 — Vila Nova, Novo Hamburgo/RS";

export type Servico = {
  id: string;
  nome: string;
  curto: string;
  detalhe: string;
  pontos: string[];
};

export const SERVICOS: Servico[] = [
  {
    id: "creche",
    nome: "Creche-escola",
    curto: "O dia inteiro de liberdade, socialização e aprendizado",
    detalhe:
      "Na creche, brincar também é aprender: espaço amplo com natureza para correr e socializar, estímulos na medida e os primeiros comandos básicos na rotina — sempre respeitando o ritmo de cada pet.",
    pontos: ["Socialização com os aumigos", "Comandos básicos na rotina", "Descanso e baixa estimulação"],
  },
  {
    id: "hospedagem",
    nome: "Hospedagem",
    curto: "Vai viajar? Ele também tira férias, como parte da família",
    detalhe:
      "Hospedagem com rotina de alimentação cuidada, frutinha, descanso confortável e carinho o dia todo — e atualizações para você acompanhar de perto as férias do seu aumigo. Em dezembro, funcionamento normal com hospedagem 24h.",
    pontos: ["Dezembro com hospedagem 24h", "Alimentação e frutinha na rotina", "Atualizações para o tutor"],
  },
  {
    id: "adestramento",
    nome: "Adestramento",
    curto: "Autocontrole, foco e bons hábitos para a vida toda",
    detalhe:
      "Senta, deita, fica, aguarde: comandos que vão além da obediência e desenvolvem autocontrole e equilíbrio dentro e fora de casa. Na creche em grupo e, para quem precisa, individual e personalizado como serviço à parte.",
    pontos: ["Grupo dentro da creche", "Individual personalizado à parte", "Limites sem perder a alegria"],
  },
  {
    id: "taxi",
    nome: "Táxi Dog",
    curto: "Busca e leva, para a rotina caber no seu dia",
    detalhe:
      "Táxi Dog disponível para buscar e levar seu pet, para a creche e a hospedagem caberem na sua rotina sem virar mais uma corrida no dia.",
    pontos: ["Busca e leva", "Combine no agendamento", "Rotina sem correria"],
  },
];

export const ROTINA = [
  {
    hora: "Chegada",
    titulo: "Adaptação no tempo dele",
    texto: "Cada pet tem seu ritmo para se sentir seguro. Carinho, atenção e acompanhamento até conhecer os aumigos e criar vínculos.",
  },
  {
    hora: "Manhã",
    titulo: "Sol, natureza e liberdade",
    texto: "Espaço amplo para correr, explorar, socializar e simplesmente ser cachorro — com supervisão e cuidado.",
  },
  {
    hora: "Aprendizado",
    titulo: "Comandos com carinho",
    texto: "Senta, deita, fica e aguarde na rotina: autocontrole, foco e convivência tranquila dentro e fora de casa.",
  },
  {
    hora: "Alimentação",
    titulo: "Hora de recarregar",
    texto: "Alimentação com cuidado e lanchinho de frutas, porque cada detalhe conta como se fosse da nossa família.",
  },
  {
    hora: "Descanso",
    titulo: "Baixa estimulação",
    texto: "Nem só de brincadeira vive um cão feliz: depois das atividades, tempo livre para desligar, descansar e escolher o que fazer.",
  },
];

export const FAQ = [
  {
    p: "Como funciona a adaptação de um pet novo?",
    r: "No ritmo dele. Acompanhamos o processo com carinho e atenção enquanto ele conhece os novos aumigos, explora os espaços e cria vínculos — o objetivo é que ele se sinta em casa, não apenas venha para a creche.",
  },
  {
    p: "Vocês funcionam no fim de ano?",
    r: "Em dezembro, funcionamento normal com Day Care (creche) e hospedagem 24h, segundo aviso da casa. Para datas de festa e viagem, reserve com antecedência pelo WhatsApp — vagas de hospedagem são limitadas.",
  },
  {
    p: "O adestramento está incluso na creche?",
    r: "Todo aluno da creche aprende e pratica comandos básicos e bons comportamentos na rotina. O adestramento individual, personalizado para cada cão, é um serviço à parte.",
  },
  {
    p: "Vocês buscam e levam o pet?",
    r: "Sim, o Táxi Dog está disponível. Combine busca e entrega no agendamento pelo WhatsApp.",
  },
  {
    p: "Como agendo uma visita ou reserva?",
    r: "Pelo WhatsApp (51) 99886-6944. Conte o serviço, o porte e a idade do seu pet e o período que você precisa — a casa confirma disponibilidade e próximos passos.",
  },
];
