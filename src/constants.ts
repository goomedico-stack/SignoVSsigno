
export type SignID = 'aries' | 'taurus' | 'gemini' | 'cancer' | 'leo' | 'virgo' | 'libra' | 'scorpio' | 'sagittarius' | 'capricorn' | 'aquarius' | 'pisces';

export interface SignData {
  id: SignID;
  name: string;
  emoji: string;
  element: 'fire' | 'earth' | 'air' | 'water';
  traits: string[];
  situations: {
    amor: string;
    familia: string;
    brigas: string;
    projetos: string;
    traicoes: string;
    sonhos: string;
  };
  wellbeing: {
    mental: string;
    physical: string;
  };
}

export const SIGNS: Record<SignID, SignData> = {
  aries: {
    id: 'aries',
    name: 'Áries',
    emoji: '♈',
    element: 'fire',
    traits: ['Impulsivo', 'Corajoso', 'Líder', 'Impaciente'],
    situations: {
      amor: 'Ama com intensidade, mas pode se entediar se a rotina se instalar. Precisa de desafios.',
      familia: 'É o protetor, mas suas explosões podem assustar os mais sensíveis.',
      brigas: 'Briga na hora, fala o que pensa e esquece 5 minutos depois. Não guarda mágoa, mas fere.',
      projetos: 'Inicia tudo com 200% de energia, mas luta para terminar se o brilho inicial sumir.',
      traicoes: 'Dificilmente planeja. Se trai, é faísca do momento. Se traído, o orgulho explode.',
      sonhos: 'Sonha com conquistas grandiosas e ser o número um no que faz.'
    },
    wellbeing: {
      mental: 'Cuidado com o burnout por querer resolver tudo sozinho.',
      physical: 'Esportes de alta intensidade são essenciais para descarregar a energia.'
    }
  },
  taurus: {
    id: 'taurus',
    name: 'Touro',
    emoji: '♉',
    element: 'earth',
    traits: ['Persistente', 'Leal', 'Teimoso', 'Sensual'],
    situations: {
      amor: 'Busca segurança e prazer físico. É o signo da estabilidade e do carinho constante.',
      familia: 'O porto seguro da casa. Valoriza tradições e o conforto de todos.',
      brigas: 'Demora a explodir, mas quando acontece, é um terremoto. Difícil de perdoar.',
      projetos: 'Lento para começar, mas não para até ver o resultado materializado.',
      traicoes: 'Preza muito pela lealdade. Trair vai contra sua natureza de estabilidade.',
      sonhos: 'Sonha com uma vida estável, bela e cercada de luxo e boa comida.'
    },
    wellbeing: {
      mental: 'Aprenda a desapegar; a teimosia pode ser uma prisão emocional.',
      physical: 'Caminhadas na natureza ajudam a aterrar as emoções.'
    }
  },
  gemini: {
    id: 'gemini',
    name: 'Gêmeos',
    emoji: '♊',
    element: 'air',
    traits: ['Comunicativo', 'Curioso', 'Adaptável', 'Inconstante'],
    situations: {
      amor: 'Precisa de conexão intelectual. Se a conversa acabar, o interesse morre.',
      familia: 'O comunicador. Sempre tem uma novidade ou um comentário engraçado.',
      brigas: 'Usa as palavras como facas. Pode debater exaustivamente até o outro cansar.',
      projetos: 'Faz dez coisas ao mesmo tempo. A dispersão é seu maior inimigo.',
      traicoes: 'A curiosidade pode levá-lo a caminhos perigosos. Adora o flerte.',
      sonhos: 'Sonha em saber de tudo um pouco e viajar pelo mundo das ideias.'
    },
    wellbeing: {
      mental: 'Meditação é vital para acalmar a mente que nunca para.',
      physical: 'Atividades que envolvam coordenação e mente, como dança ou tênis.'
    }
  },
  cancer: {
    id: 'cancer',
    name: 'Câncer',
    emoji: '♋',
    element: 'water',
    traits: ['Emotivo', 'Protetor', 'Intuitivo', 'Rancoroso'],
    situations: {
      amor: 'Mergulha fundo. Busca fusão emocional e uma casa para chamar de sua.',
      familia: 'É a alma da família. Sente a dor dos outros como se fosse sua.',
      brigas: 'Recua para dentro da casca. Usa o silêncio punitivo ou a chantagem emocional.',
      projetos: 'Trabalha melhor quando sente que o projeto tem um propósito humano.',
      traicoes: 'Trai se se sentir carente ou abandonado emocionalmente. Sofre muito se traído.',
      sonhos: 'Sonha com um refúgio seguro e harmonia total com quem ama.'
    },
    wellbeing: {
      mental: 'Não guarde mágoas do passado; o excesso de nostalgia pesa.',
      physical: 'Natação ou banhos relaxantes ajudam a equilibrar o estado emocional.'
    }
  },
  leo: {
    id: 'leo',
    name: 'Leão',
    emoji: '♌',
    element: 'fire',
    traits: ['Generoso', 'Criativo', 'Orgulhoso', 'Dramático'],
    situations: {
      amor: 'Quer ser o centro do mundo do parceiro. Ama com pompa e circunstância.',
      familia: 'O rei/rainha generoso. Faz tudo para que sua "matilha" brilhe.',
      brigas: 'O drama é certo. O orgulho ferido é a causa de 90% das discussões.',
      projetos: 'Precisa de reconhecimento. Se não for elogiado, perde o estímulo.',
      traicoes: 'O ego pode levá-lo a buscar validação externa. Mas preza pela honra.',
      sonhos: 'Sonha com o palco, o sucesso e deixar um legado marcante.'
    },
    wellbeing: {
      mental: 'Sua autoestima não pode depender apenas do aplauso alheio.',
      physical: 'Atividades que permitam expressão criativa ou destaque físico.'
    }
  },
  virgo: {
    id: 'virgo',
    name: 'Virgem',
    emoji: '♍',
    element: 'earth',
    traits: ['Analítico', 'Prestativo', 'Crítico', 'Perfeccionista'],
    situations: {
      amor: 'Demonstra amor através de atos de serviço e cuidado com os detalhes.',
      familia: 'Organiza a vida de todos. É quem resolve os problemas práticos.',
      brigas: 'Aponta falhas com precisão cirúrgica. Pode ser muito frio na discussão.',
      projetos: 'O melhor executor. Planeja cada passo para evitar erros.',
      traicoes: 'Raramente trai por impulso. Analisa tanto que acaba desistindo da ideia.',
      sonhos: 'Sonha com a ordem perfeita e a utilidade máxima de sua existência.'
    },
    wellbeing: {
      mental: 'Cuidado com a autocrítica excessiva; você não é uma máquina.',
      physical: 'Rotinas de yoga ou check-ups regulares trazem paz de espírito.'
    }
  },
  libra: {
    id: 'libra',
    name: 'Libra',
    emoji: '♎',
    element: 'air',
    traits: ['Diplomata', 'Charmoso', 'Indeciso', 'Evita conflitos'],
    situations: {
      amor: 'O signo do "nós". Não sabe viver sem parceria, mas teme a entrega total.',
      familia: 'O mediador. Tenta manter a paz a qualquer custo, às vezes omitindo-se.',
      brigas: 'Odeia gritos. Tenta racionalizar ou foge do embate direto.',
      projetos: 'Excelente em parcerias, mas sofre para tomar decisões finais sozinho.',
      traicoes: 'Pode se envolver em triângulos por incapacidade de dizer "não".',
      sonhos: 'Sonha com a harmonia estética e relacionamentos perfeitos.'
    },
    wellbeing: {
      mental: 'Aprenda que conflitos são necessários para o crescimento real.',
      physical: 'Ambientes bonitos e música suave melhoram seu bem-estar.'
    }
  },
  scorpio: {
    id: 'scorpio',
    name: 'Escorpião',
    emoji: '♏',
    element: 'water',
    traits: ['Intenso', 'Magnético', 'Vingativo', 'Transformador'],
    situations: {
      amor: 'Tudo ou nada. Paixão avassaladora, ciúme profundo e lealdade cega.',
      familia: 'Protege os seus até a morte, mas guarda os segredos da família a sete chaves.',
      brigas: 'Não esquece nunca. Se atacado, vai esperar o momento certo para o troco.',
      projetos: 'Trabalha nas sombras. Tem uma resiliência e foco inabaláveis.',
      traicoes: 'Traição para Escorpião é o pecado capital. Resposta: destruição total.',
      sonhos: 'Sonha em desvendar mistérios e ter poder sobre sua própria vida.'
    },
    wellbeing: {
      mental: 'Transforme sua dor em poder; não se afogue no próprio veneno.',
      physical: 'Atividades intensas ou artes marciais ajudam a canalizar o poder.'
    }
  },
  sagittarius: {
    id: 'sagittarius',
    name: 'Sagitário',
    emoji: '♐',
    element: 'fire',
    traits: ['Otimista', 'Livre', 'Sincericida', 'Exagerado'],
    situations: {
      amor: 'Ama a liberdade mais que tudo. O parceiro precisa ser um companheiro de aventura.',
      familia: 'O tio/tia engraçado que traz histórias de viagens e filosofias de vida.',
      brigas: 'Diz a verdade nua e crua, sem filtros. Pode ser muito arrogante.',
      projetos: 'Visão macro excelente. Detalhes burocráticos o fazem querer fugir.',
      traicoes: 'O desejo de aventura e novidade pode ser um desafio à fidelidade.',
      sonhos: 'Sonha com a expansão infinita, a verdade e horizontes distantes.'
    },
    wellbeing: {
      mental: 'Nem tudo é uma festa; aprenda a lidar com as responsabilidades chatas.',
      physical: 'Esportes ao ar livre e contato com cavalos ou grandes espaços.'
    }
  },
  capricorn: {
    id: 'capricorn',
    name: 'Capricórnio',
    emoji: '♑',
    element: 'earth',
    traits: ['Ambicioso', 'Disciplinado', 'Pessimista', 'Resiliente'],
    situations: {
      amor: 'Demora a abrir o coração. Vê o amor como uma construção de longo prazo.',
      familia: 'O patriarca/matriarca responsável. O sustento e a estrutura da casa.',
      brigas: 'Usa a lógica e o desprezo. Silêncio gélido que corta como gelo.',
      projetos: 'Estrategista nato. Sobe a montanha um passo de cada vez, sem pressa.',
      traicoes: 'Vê a traição como uma quebra de contrato e perda de tempo inútil.',
      sonhos: 'Sonha com o topo da montanha, status e respeito conquistado.'
    },
    wellbeing: {
      mental: 'Permita-se descansar; a vida não é apenas trabalho e dever.',
      physical: 'Cuidado com as articulações e joelhos; ossos são seu ponto fraco.'
    }
  },
  aquarius: {
    id: 'aquarius',
    name: 'Aquário',
    emoji: '♒',
    element: 'air',
    traits: ['Inovador', 'Independente', 'Rebelde', 'Desapegado'],
    situations: {
      amor: 'Amizade colorida que evolui. Precisa de espaço e inovação constante.',
      familia: 'A ovelha negra ou o gênio da família. Questiona todas as regras.',
      brigas: 'Se desliga emocionalmente. Age como se a pessoa nem existisse.',
      projetos: 'Ideias visionárias que estão 10 anos à frente do tempo presente.',
      traicoes: 'Pode trair mentalmente ou por rebeldia contra normas sociais.',
      sonhos: 'Sonha com a revolução, a liberdade coletiva e o futuro tecnológico.'
    },
    wellbeing: {
      mental: 'Conecte-se com suas emoções; nem tudo pode ser racionalizado.',
      physical: 'Práticas de respiração e exercícios que estimulem a circulação.'
    }
  },
  pisces: {
    id: 'pisces',
    name: 'Peixes',
    emoji: '♓',
    element: 'water',
    traits: ['Empático', 'Sonhador', 'Vulnerável', 'Escapista'],
    situations: {
      amor: 'O romântico incurável. Às vezes se apaixona por uma projeção mental.',
      familia: 'O que absorve toda a energia da casa. Precisa de momentos de isolamento.',
      brigas: 'Chora ou se faz de vítima. Absorve a agressividade do outro e adoece.',
      projetos: 'Criação artística e intuitiva pura. Dificuldade com prazos rígidos.',
      traicoes: 'Pode se perder em fantasias e viver vidas paralelas no submundo.',
      sonhos: 'Sonha com a unidade cósmica, arte e um mundo sem dor.'
    },
    wellbeing: {
      mental: 'Aprenda a dizer não; o mundo não é sua responsabilidade emocional.',
      physical: 'Sono de qualidade é sagrado; seus sonhos são mensagens vitais.'
    }
  }
};
