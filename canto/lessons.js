/* Conteúdo das aulas. Cada lição é uma lista de atividades.
   Tipos: card, quiz, breath, sss, hold, notes, stacc, siren, messa, ear */

const UNITS = [
  { name: 'Base: corpo e ar', goal: 'Postura, respiração e suas primeiras notas.', lessons: [
    { id: 'postura', name: 'Postura', acts: [
      { t: 'card', art: 'voz', title: 'O corpo é o instrumento', body: ['Sua voz nasce no corpo todo.', 'Uma boa postura deixa o ar passar livre.'] },
      { t: 'card', art: 'postura', title: 'Pés e joelhos', body: ['Pés na largura dos ombros.', 'Joelhos soltos, sem travar.', 'Peso dividido nos dois pés.'] },
      { t: 'card', art: 'postura', title: 'Tronco e cabeça', body: ['Peito aberto, sem estufar.', 'Ombros baixos e soltos.', 'Queixo paralelo ao chão.'] },
      { t: 'quiz', q: 'Como ficam os joelhos ao cantar?', opts: ['Travados e esticados', 'Soltos, levemente flexionados', 'Bem dobrados'], a: 1, why: 'Joelho travado cria tensão no corpo todo.' },
      { t: 'quiz', q: 'E os ombros?', opts: ['Erguidos', 'Puxados para trás com força', 'Baixos e soltos'], a: 2, why: 'Ombro erguido aperta o pescoço e a garganta.' }
    ]},
    { id: 'resp1', name: 'Respiração', acts: [
      { t: 'card', art: 'diafragma', title: 'O diafragma', body: ['É um músculo embaixo dos pulmões.', 'Quando você inspira, ele desce.', 'A barriga e as costelas se expandem.'] },
      { t: 'card', art: 'diafragma', title: 'Teste com a mão', body: ['Ponha a mão na barriga.', 'Inspire pelo nariz.', 'A mão vai para frente.', 'Os ombros não sobem.'] },
      { t: 'breath', inhale: 4, hold: 0, exhale: 4, rounds: 3 },
      { t: 'quiz', q: 'Ao inspirar para cantar, o que se expande?', opts: ['Os ombros', 'A barriga e as costelas', 'Só o peito'], a: 1, why: 'O ar desce. Os ombros ficam parados.' },
      { t: 'breath', inhale: 4, hold: 2, exhale: 6, rounds: 3 }
    ]},
    { id: 'voz1', name: 'Sua voz', acts: [
      { t: 'card', art: 'sirene', title: 'Extensão', body: ['Extensão vai da sua nota mais grave à mais aguda.', 'Vamos medir com uma sirene.'] },
      { t: 'siren', vowel: 'uuu' },
      { t: 'card', art: 'voz', title: 'Cante no conforto', body: ['Fique sempre no seu conforto.', 'Se doer ou arranhar, pare.'] },
      { t: 'hold', note: 0, secs: 3, vowel: 'á' }
    ]},
    { id: 'afin1', name: 'Primeiras notas', acts: [
      { t: 'card', art: 'onda', title: 'Afinação', body: ['Afinar é cantar a mesma nota que ouviu.', 'Ouça.', 'Imagine a nota.', 'Cante.'] },
      { t: 'notes', seq: [0, 2, 4, 2, 0], vowel: 'ná' },
      { t: 'hold', note: 2, secs: 4, vowel: 'á' },
      { t: 'notes', seq: [0, 4, 2, 0], vowel: 'ná' }
    ]}
  ]},
  { name: 'Fôlego e apoio', goal: 'Controlar o ar para a nota ficar firme.', lessons: [
    { id: 'apoio', name: 'Apoio', acts: [
      { t: 'card', art: 'apoio', title: 'O que é apoio', body: ['Apoio é controlar a saída do ar.', 'O ar sai devagar e constante.', 'Como um balão soltando ar aos poucos.'] },
      { t: 'card', art: 'apoio', title: 'Onde sentir', body: ['A barriga e a cintura trabalham.', 'As costelas ficam abertas o máximo possível.'] },
      { t: 'quiz', q: 'Ao cantar, o ar deve sair...', opts: ['Todo de uma vez', 'Devagar e constante', 'Preso na garganta'], a: 1, why: 'Ar constante deixa a nota firme.' },
      { t: 'breath', inhale: 4, hold: 0, exhale: 8, rounds: 2, sss: true }
    ]},
    { id: 'sss1', name: 'Fôlego no sss', acts: [
      { t: 'card', art: 'sss', title: 'Exercício do sss', body: ['Inspire pela barriga.', 'Solte o ar num "sss" fraco e constante.', 'O app mede o tempo e a firmeza.'] },
      { t: 'sss', target: 12 },
      { t: 'sss', target: 15 }
    ]},
    { id: 'hold2', name: 'Nota firme', acts: [
      { t: 'card', art: 'onda', title: 'Nota sustentada', body: ['Segure uma nota sem tremer.', 'Ar constante deixa a nota firme.'] },
      { t: 'hold', note: 2, secs: 5, vowel: 'á' },
      { t: 'hold', note: 4, secs: 6, vowel: 'ó' },
      { t: 'hold', note: 0, secs: 8, vowel: 'á' }
    ]},
    { id: 'messa1', name: 'Volume', acts: [
      { t: 'card', art: 'messa', title: 'Messa di voce', body: ['A nota começa fraca.', 'Cresce até forte.', 'Volta a ficar fraca.', 'A nota não muda.'] },
      { t: 'messa', note: 2, secs: 8 },
      { t: 'quiz', q: 'Na messa di voce, o que muda?', opts: ['A nota', 'O volume', 'A vogal'], a: 1, why: 'Só o volume muda. A nota fica igual.' },
      { t: 'messa', note: 4, secs: 8 }
    ]}
  ]},
  { name: 'Ouvido e afinação', goal: 'Ouvir melhor para cantar afinado.', lessons: [
    { id: 'ouv1', name: 'Agudo ou grave', acts: [
      { t: 'card', art: 'ouvido', title: 'Treine o ouvido', body: ['Cantar afinado começa no ouvido.', 'Você vai ouvir duas notas.', 'Diga se a segunda é mais aguda ou mais grave.'] },
      { t: 'ear', mode: 'higher', rounds: 6, min: 3, max: 7 }
    ]},
    { id: 'esc1', name: 'Escala', acts: [
      { t: 'card', art: 'escada', title: 'Escala de 5 notas', body: ['Dó, Ré, Mi, Fá, Sol.', 'Depois volta.', 'Suba sem forçar a garganta.'] },
      { t: 'notes', seq: [0, 2, 4, 5, 7, 5, 4, 2, 0], vowel: 'ná' }
    ]},
    { id: 'ouv2', name: 'Igual ou diferente', acts: [
      { t: 'card', art: 'ouvido', title: 'Diferenças pequenas', body: ['Agora as notas ficam mais próximas.', 'Ouça com atenção.', 'Pode repetir quantas vezes quiser.'] },
      { t: 'ear', mode: 'same', rounds: 6 },
      { t: 'ear', mode: 'higher', rounds: 5, min: 1, max: 2 }
    ]},
    { id: 'arp1', name: 'Arpejo', acts: [
      { t: 'card', art: 'escada', title: 'Arpejo', body: ['Saltos maiores: Dó, Mi, Sol.', 'Pense na nota antes de cantar.', 'Abra a boca na nota aguda.'] },
      { t: 'notes', seq: [0, 4, 7, 4, 0], vowel: 'ná' },
      { t: 'notes', seq: [0, 4, 7, 12, 7, 4, 0], vowel: 'ná' }
    ]}
  ]},
  { name: 'Ressonância', goal: 'Voz cheia e com brilho, sem esforço.', lessons: [
    { id: 'res1', name: 'A máscara', acts: [
      { t: 'card', art: 'mascara', title: 'Ressonância', body: ['É onde o som vibra e ganha força.', 'Boca, nariz e rosto funcionam como caixa de som.'] },
      { t: 'card', art: 'mascara', title: 'Sinta a vibração', body: ['Feche a boca e faça "mmm".', 'Sinta cócegas nos lábios e no nariz.', 'Essa região se chama máscara.'] },
      { t: 'quiz', q: 'No "mmm" bem colocado, o que vibra?', opts: ['A barriga', 'Os lábios e o nariz', 'Os ombros'], a: 1, why: 'A vibração na máscara mostra boa ressonância.' },
      { t: 'hold', note: 2, secs: 5, vowel: 'mmm' }
    ]},
    { id: 'hum1', name: 'Boca fechada', acts: [
      { t: 'card', art: 'mascara', title: 'Escala em "mmm"', body: ['Mantenha a vibração nos lábios.', 'Dentes separados por dentro.', 'Língua solta.'] },
      { t: 'notes', seq: [0, 2, 4, 5, 7, 5, 4, 2, 0], vowel: 'mmm' }
    ]},
    { id: 'vog1', name: 'Vogais', acts: [
      { t: 'card', art: 'boca', title: 'Troque a vogal', body: ['Mude a vogal sem mudar a nota.', 'A garganta fica aberta em todas.'] },
      { t: 'hold', note: 2, secs: 10, vowels: ['á', 'é', 'í', 'ó', 'ú'] },
      { t: 'hold', note: 4, secs: 10, vowels: ['ú', 'ó', 'á', 'é', 'í'] }
    ]},
    { id: 'boc1', name: 'Garganta aberta', acts: [
      { t: 'card', art: 'boca', title: 'O bocejo', body: ['Comece a bocejar.', 'Sinta o fundo da boca abrir.', 'Esse espaço deixa a voz cheia.'] },
      { t: 'quiz', q: 'O que ajuda a abrir a garganta?', opts: ['Apertar o pescoço', 'O início do bocejo', 'Cantar mais forte'], a: 1, why: 'O bocejo levanta o palato e abre espaço.' },
      { t: 'notes', seq: [0, 4, 7, 4, 0], vowel: 'ó' }
    ]}
  ]},
  { name: 'Registros', goal: 'Passar do grave ao agudo sem quebrar.', lessons: [
    { id: 'reg1', name: 'Peito e cabeça', acts: [
      { t: 'card', art: 'registros', title: 'Voz de peito', body: ['Notas graves.', 'Vibra no peito.', 'Parece a voz da fala.'] },
      { t: 'card', art: 'registros', title: 'Voz de cabeça', body: ['Notas agudas.', 'Vibra na cabeça.', 'Som mais leve.'] },
      { t: 'card', art: 'registros', title: 'Voz mista', body: ['Mistura os dois.', 'Deixa subir sem a voz quebrar.'] },
      { t: 'quiz', q: 'Onde vibra a voz de peito?', opts: ['No peito', 'Na cabeça', 'Na barriga'], a: 0, why: 'Por isso o nome: voz de peito.' },
      { t: 'quiz', q: 'Para que serve a voz mista?', opts: ['Cantar mais alto', 'Ir do grave ao agudo sem quebra', 'Descansar a voz'], a: 1, why: 'Ela une os dois registros.' }
    ]},
    { id: 'lip1', name: 'Vibração de lábios', acts: [
      { t: 'card', art: 'labios', title: 'O "brrr"', body: ['Solte os lábios e sopre fazendo "brrr".', 'Como um cavalo.', 'Ajuda a passar de registro sem esforço.', 'Se não sair, use "uuu".'] },
      { t: 'siren', vowel: 'brrr' },
      { t: 'notes', seq: [0, 4, 7, 12, 7, 4, 0], vowel: 'brrr' }
    ]},
    { id: 'pas1', name: 'A passagem', acts: [
      { t: 'card', art: 'escada', title: 'A passagem', body: ['É onde a voz muda de registro.', 'Ela pode falhar ou quebrar.', 'Cante leve nessa região.'] },
      { t: 'notes', seq: [0, 2, 4, 5, 7, 9, 11, 12, 11, 9, 7, 5, 4, 2, 0], vowel: 'ú' }
    ]},
    { id: 'ext2', name: 'Mais extensão', acts: [
      { t: 'card', art: 'sirene', title: 'Expandir', body: ['A extensão cresce com treino.', 'Nunca force o agudo.'] },
      { t: 'siren', vowel: 'uuu' },
      { t: 'notes', seq: [0, 7, 12, 7, 0], vowel: 'ê' }
    ]}
  ]},
  { name: 'Agilidade', goal: 'Notas curtas, rápidas e bem articuladas.', lessons: [
    { id: 'stac1', name: 'Staccato', acts: [
      { t: 'card', art: 'staccato', title: 'Staccato', body: ['Notas curtas e soltas.', 'Use "ha".', 'A barriga dá um pulinho em cada nota.', 'A garganta não aperta.'] },
      { t: 'stacc', seq: [0, 2, 4, 5, 7] },
      { t: 'stacc', seq: [0, 4, 7, 4, 0] }
    ]},
    { id: 'agil1', name: 'Escala rápida', acts: [
      { t: 'card', art: 'escada', title: 'Mais rápido', body: ['Agora cada nota dura menos.', 'Mantenha a afinação.'] },
      { t: 'notes', seq: [0, 2, 4, 5, 7, 5, 4, 2, 0], vowel: 'lá', fast: true }
    ]},
    { id: 'dic1', name: 'Dicção', acts: [
      { t: 'card', art: 'boca', title: 'Articule', body: ['Use lábios, língua e dentes.', 'O queixo fica solto.'] },
      { t: 'card', art: 'boca', title: 'Trava-língua', body: ['Fale devagar:', '"O rato roeu a roupa do rei de Roma."', 'Depois mais rápido.'] },
      { t: 'quiz', q: 'Na dicção, o queixo fica...', opts: ['Solto', 'Travado', 'Empurrado para frente'], a: 0, why: 'Queixo tenso aperta a garganta.' },
      { t: 'notes', seq: [0, 2, 4, 2, 0], vowel: 'lá', fast: true }
    ]}
  ]},
  { name: 'Expressão e saúde', goal: 'Vibrato, cuidado com a voz e prova final.', lessons: [
    { id: 'vib1', name: 'Vibrato', acts: [
      { t: 'card', art: 'vibrato', title: 'Vibrato', body: ['É uma ondulação natural da nota.', 'Surge com ar constante e garganta solta.', 'Não force. Ele vem com o tempo.'] },
      { t: 'hold', note: 2, secs: 6, vowel: 'á', vib: true },
      { t: 'hold', note: 4, secs: 6, vowel: 'ó', vib: true }
    ]},
    { id: 'saude', name: 'Saúde vocal', acts: [
      { t: 'card', art: 'agua', title: 'Cuide da voz', body: ['Beba água ao longo do dia.', 'Aqueça antes de cantar.', 'Evite gritar e pigarrear.'] },
      { t: 'card', art: 'agua', title: 'Descanso', body: ['Dor ou rouquidão: pare e descanse.', 'Rouquidão por mais de 15 dias: procure um otorrino.'] },
      { t: 'quiz', q: 'Antes de cantar, o ideal é...', opts: ['Aquecer a voz', 'Tomar algo gelado', 'Começar pelo mais agudo'], a: 0, why: 'O aquecimento prepara a musculatura.' },
      { t: 'quiz', q: 'Rouquidão por mais de 15 dias...', opts: ['É normal', 'Pede avaliação de um otorrino', 'Passa cantando mais'], a: 1, why: 'Pode ser sinal de lesão. Procure um médico.' }
    ]},
    { id: 'prova', name: 'Prova final', acts: [
      { t: 'card', art: 'voz', title: 'Prova final', body: ['Tudo o que você treinou.', 'Respire e cante no seu conforto.'] },
      { t: 'sss', target: 15 },
      { t: 'hold', note: 4, secs: 6, vowel: 'á' },
      { t: 'notes', seq: [0, 4, 7, 12, 7, 4, 0], vowel: 'ná' },
      { t: 'messa', note: 2, secs: 8 },
      { t: 'ear', mode: 'higher', rounds: 5, min: 1, max: 3 },
      { t: 'stacc', seq: [0, 2, 4, 2, 0] }
    ]}
  ]}
];

/* Treinos livres */
const PRACTICE = [
  { id: 'aquec', name: 'Aquecimento do dia', sub: 'Uns 5 minutos. Faça antes de cantar.', acts: [
    { t: 'breath', inhale: 4, hold: 2, exhale: 6, rounds: 2 },
    { t: 'sss', target: 10 },
    { t: 'siren', vowel: 'brrr' },
    { t: 'hold', note: 0, secs: 4, vowel: 'mmm' },
    { t: 'notes', seq: [0, 2, 4, 5, 7, 5, 4, 2, 0], vowel: 'ná' }
  ]},
  { id: 'aval', name: 'Avaliação vocal', sub: 'Mede suas 7 habilidades. Uns 6 minutos.', acts: [
    { t: 'card', art: 'voz', title: 'Avaliação vocal', body: ['São 6 testes curtos.', 'O resultado vai para o seu Perfil.', 'Cante no seu conforto.'] },
    { t: 'siren', vowel: 'uuu' },
    { t: 'hold', note: 2, secs: 6, vowel: 'á' },
    { t: 'notes', seq: [0, 4, 7, 4, 0], vowel: 'ná' },
    { t: 'ear', mode: 'higher', rounds: 5, min: 1, max: 4 },
    { t: 'sss', target: 15 },
    { t: 'messa', note: 2, secs: 8 },
    { t: 'stacc', seq: [0, 2, 4, 2, 0] }
  ]},
  { id: 'livre-ouvido', name: 'Treino de ouvido', sub: 'Agudo ou grave. Sem cantar.', acts: [
    { t: 'ear', mode: 'higher', rounds: 8, min: 1, max: 5 }
  ]},
  { id: 'livre-ext', name: 'Medir extensão', sub: 'Sirene de 15 segundos.', acts: [
    { t: 'siren', vowel: 'uuu' }
  ]}
];

/* Ilustrações simples, traço preto */
const ART = (() => {
  const s = (inner) => `<svg viewBox="0 0 240 150" role="img" aria-hidden="true" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  const g = '#1f8a4c', gb = '#d9efe1';
  const head = (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="#fff"/>`;
  return {
    voz: s(`<path d="M70 120 C70 90 80 80 96 76" /><circle cx="100" cy="56" r="22" fill="#fff"/><path d="M118 62 l6 4 -6 3"/><path d="M140 50 q10 14 0 28" stroke="${g}"/><path d="M156 40 q16 24 0 48" stroke="${g}"/><path d="M172 30 q22 34 0 68" stroke="${g}"/>`),
    postura: s(`<line x1="120" y1="8" x2="120" y2="146" stroke="${g}" stroke-dasharray="4 6"/>${head(120, 26)}<path d="M120 42 v52 M96 56 h48 M104 56 l-8 34 M136 56 l8 34 M120 94 l-16 50 M120 94 l16 50"/><path d="M92 146 h24 M124 146 h24"/>`),
    diafragma: s(`<path d="M70 20 q50 -10 100 0 v110 q-50 14 -100 0 z" fill="#fff"/><path d="M118 30 q-38 4 -36 60 q18 6 36 -6 z" fill="${gb}"/><path d="M122 30 q38 4 36 60 q-18 6 -36 -6 z" fill="${gb}"/><path d="M78 104 q42 -30 84 0" stroke="${g}" stroke-width="4"/><path d="M120 108 v28 m-8 -8 l8 8 8 -8" stroke="${g}"/>`),
    apoio: s(`<path d="M120 22 c34 0 46 30 40 52 c-6 22 -26 34 -40 34 c-14 0 -34 -12 -40 -34 c-6 -22 6 -52 40 -52 z" fill="${gb}"/><path d="M120 108 l-6 10 h12 z"/><path d="M120 118 q-8 10 0 18 q8 8 0 12" stroke="${g}"/><path d="M146 126 h40 M150 136 h28" stroke="${g}" stroke-dasharray="2 8"/>`),
    sss: s(`<path d="M40 75 q14 -24 28 0 q-14 24 -28 0" fill="#fff"/><path d="M60 75 h4"/><path d="M84 75 h130" stroke="${g}" stroke-width="5"/><path d="M84 60 h130 M84 90 h130" stroke="#dcdcd8"/><text x="150" y="118" font-family="Poppins,sans-serif" font-size="22" fill="#111" stroke="none" text-anchor="middle">sssss</text>`),
    messa: s(`<path d="M30 75 L210 40 M30 75 L210 110" stroke="#dcdcd8"/><path d="M30 75 L120 40 L210 75 L120 110 Z" fill="${gb}" stroke="${g}"/><line x1="30" y1="75" x2="210" y2="75"/><text x="30" y="135" font-size="16" font-family="Poppins,sans-serif" fill="#111" stroke="none">fraco</text><text x="120" y="135" font-size="16" font-family="Poppins,sans-serif" fill="#111" stroke="none" text-anchor="middle">forte</text><text x="210" y="135" font-size="16" font-family="Poppins,sans-serif" fill="#111" stroke="none" text-anchor="end">fraco</text>`),
    ouvido: s(`<path d="M88 40 c0 -26 50 -30 54 4 c3 22 -18 28 -20 46 c-2 18 -12 30 -28 22" fill="#fff"/><path d="M104 46 c0 -12 22 -12 22 2 c0 10 -12 12 -12 22"/><circle cx="176" cy="96" r="9" fill="#111"/><path d="M185 96 v-44"/><circle cx="206" cy="80" r="9" fill="${g}" stroke="${g}"/><path d="M215 80 v-44" stroke="${g}"/>`),
    mascara: s(`<path d="M150 20 c-40 0 -60 28 -60 60 c0 18 4 26 -6 40 l12 6 v14 c20 6 38 2 50 -6" fill="#fff"/><path d="M150 20 c30 4 40 40 30 70 c-6 18 -14 30 -30 44"/><path d="M100 70 q22 -8 44 0 q-6 24 -22 26 q-16 -2 -22 -26" fill="${gb}" stroke="${g}"/><path d="M52 60 q-8 14 0 28 M38 52 q-14 22 0 44" stroke="${g}"/>`),
    boca: s(`<ellipse cx="120" cy="78" rx="62" ry="44" fill="#fff"/><ellipse cx="120" cy="84" rx="40" ry="28" fill="${gb}" stroke="${g}"/><path d="M96 98 q24 12 48 0" /><path d="M120 46 v-30 m-8 8 l8 -8 8 8" stroke="${g}"/>`),
    registros: s(`<path d="M30 130 h60 v-36 h60 v-36 h60" stroke-width="4"/><text x="60" y="122" font-size="16" font-family="Poppins,sans-serif" fill="#111" stroke="none" text-anchor="middle">peito</text><text x="120" y="86" font-size="16" font-family="Poppins,sans-serif" fill="${g}" stroke="none" text-anchor="middle">mista</text><text x="180" y="50" font-size="16" font-family="Poppins,sans-serif" fill="#111" stroke="none" text-anchor="middle">cabeça</text><path d="M40 112 Q120 100 200 34" stroke="${g}" stroke-dasharray="3 7"/>`),
    labios: s(`<path d="M60 75 q60 -40 120 0 q-60 40 -120 0 z" fill="#fff"/><path d="M60 75 q60 8 120 0"/><path d="M192 60 l12 -6 M196 75 h16 M192 90 l12 6" stroke="${g}"/><path d="M48 60 l-12 -6 M44 75 h-16 M48 90 l-12 6" stroke="${g}"/>`),
    staccato: s(`<line x1="20" y1="120" x2="220" y2="120" stroke="#dcdcd8"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${40 + i * 40}" cy="${110 - i * 18}" r="9" fill="#111"/><path d="M${49 + i * 40} ${110 - i * 18} v-34"/><circle cx="${40 + i * 40}" cy="${130 - i * 18}" r="3" fill="${g}" stroke="${g}"/>`).join('')}`),
    vibrato: s(`<path d="M20 75 h40 ${Array.from({ length: 7 }, () => 'q11 -18 22 0 q11 18 22 0').join(' ')}" stroke="${g}" stroke-width="4"/><line x1="20" y1="75" x2="220" y2="75" stroke="#dcdcd8"/>`),
    sirene: s(`<line x1="20" y1="130" x2="220" y2="130" stroke="#dcdcd8"/><path d="M24 126 C70 126 90 120 120 76 C150 32 170 22 216 20" stroke="${g}" stroke-width="5"/><circle cx="216" cy="20" r="6" fill="#111"/><circle cx="24" cy="126" r="6" fill="#111"/>`),
    onda: s(`<rect x="20" y="66" width="200" height="18" fill="${gb}" stroke="none"/><line x1="20" y1="75" x2="220" y2="75" stroke="${g}"/><path d="M20 120 C60 120 70 70 110 78 C140 84 160 74 220 75" stroke-width="4"/>`),
    escada: s(`${[0, 1, 2, 3, 4].map(i => `<rect x="${24 + i * 40}" y="${120 - i * 22}" width="34" height="${12}" fill="${i === 4 ? g : '#fff'}"/>`).join('')}<text x="40" y="146" font-size="14" font-family="Poppins,sans-serif" fill="#111" stroke="none" text-anchor="middle">Dó</text><text x="200" y="64" font-size="14" font-family="Poppins,sans-serif" fill="#111" stroke="none" text-anchor="middle">Sol</text>`),
    agua: s(`<path d="M90 30 h60 l-8 104 h-44 z" fill="#fff"/><path d="M95 66 h50 l-5 64 h-40 z" fill="${gb}" stroke="none"/><path d="M95 66 h50"/><path d="M180 40 c10 14 14 22 14 30 a14 14 0 0 1 -28 0 c0 -8 4 -16 14 -30 z" fill="${gb}" stroke="${g}"/>`)
  };
})();
