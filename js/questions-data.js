/**
 * Banco de Perguntas Científicas - Biofísica e Bioquímica para Enfermagem (1º Ano)
 * Conteúdo estritamente alinhado com o Programa da Unidade Curricular.
 *
 * Cada questão contém:
 * - id: Identificador único
 * - topicId: ID do tópico (Biofísica: 1 a 5; Bioquímica: 11 a 19, em que 11 = Tópico 1)
 * - question: Enunciado claro e cientificamente rigoroso
 * - options: Array com exatamente 4 opções de resposta
 * - correctIndex: Índice da resposta correta (0 a 3)
 * - explanation: Justificação científica detalhada da opção correta
 * - distractorAnalysis: Explicação do porquê de cada distrator estar incorreto
 * - nursingApplication: Aplicação clínica direta à prática diária de Enfermagem
 */

const TOPICS_DATA = [
  {
    id: 1,
    title: "Força, Estado de Equilíbrio, Equilíbrio de Forças e Alavancas",
    shortTitle: "Força, Equilíbrio e Alavancas",
    icon: "⚖️",
    description: "Conceito de Mecânica e Força, Leis de Newton, Forças Fundamentais e Atrito, Condições de Equilíbrio, Centro de Gravidade e Alavancas Biomecânicas (1.ª, 2.ª e 3.ª classe, braços de força, momentos e vantagem mecânica)."
  },
  {
    id: 2,
    title: "Elasticidade dos Corpos, Resistência dos Materiais e Aplicação ao Sistema Osteomedular",
    shortTitle: "Elasticidade e Sistema Osteomedular",
    icon: "📐",
    description: "Reologia e comportamento mecânico dos materiais, sólidos de Euclides e Hooke, plasticidade e viscoelasticidade, as 5 grandes deformações, Lei de Hooke (F = k·ΔL) e Módulo de Young (σ = E·ε), estrutura bifásica do osso e resistência do sistema osteomedular."
  },
  {
    id: 3,
    title: "Hidrodinâmica",
    shortTitle: "Hidrodinâmica",
    icon: "❤️",
    description: "Viscosidade e viscosidade do sangue (hematócrito), regimes laminar e turbulento, número de Reynolds, regimes no sistema circulatório, caudal, lei de Poiseuille e resistência hidráulica, cateteres e sons de Korotkoff."
  },
  {
    id: 4,
    title: "Hidrostática",
    shortTitle: "Hidrostática",
    icon: "💧",
    description: "Pressão hidrostática fundamental (Δp = ρ·g·h), Princípio de Pascal, Princípio de Arquimedes e aplicações clínicas à pressão arterial e venosa, coluna hidrostática gravitacional, fluidoterapia e punções."
  },
  {
    id: 5,
    title: "Física Atómica e Nuclear",
    shortTitle: "Física Atómica e Nuclear",
    icon: "⚛️",
    description: "Núcleo atómico e forças nucleares, isótopos, isóbaros e isótonos, partículas α, β e radiação γ, Raios X, efeitos biológicos das radiações ionizantes, radioisótopos em medicina nuclear e radioproteção (ALARA)."
  },
  {
    id: 11,
    subject: "bioquimica",
    title: "Introdução à Bioquímica e Compostos Orgânicos",
    shortTitle: "Introdução e Compostos Orgânicos",
    icon: "🧬",
    description: "Célula e organelos, ramos da Bioquímica e metabolismo, insulina e regulação da glicemia, bioelementos, química do carbono, hidrocarbonetos, compostos aromáticos e grupos funcionais (álcoois, éteres, aldeídos, cetonas, ácidos carboxílicos, ésteres, aminas e amidas)."
  },
  {
    id: 12,
    subject: "bioquimica",
    title: "Carbono, Interações Não Covalentes e Água",
    shortTitle: "Carbono, Interações e Água",
    icon: "💧",
    description: "Hibridação do carbono, nomenclatura IUPAC, isomeria e quiralidade, propriedades da água, soluções e osmose, interações não covalentes, ácidos, bases e pH, tampões e gasometria, e organização dos sistemas biológicos."
  }
];


// =========================================================================
// CONTROLO DE ACESSO DO DOCENTE POR TÓPICO
// =========================================================================
// Define quais os tópicos atualmente acessíveis aos estudantes.
// Biofísica: tópicos 1 a 5. Bioquímica: tópicos 1 e 2 (IDs 11 e 12). 200 questões cada.
const UNLOCKED_TOPIC_IDS = [1, 2, 3, 4, 5, 11, 12];

// Banco integral de questões por tópico (totalmente preservado para desbloqueio futuro)
const ALL_TOPIC_COLLECTIONS = {
  1: TOPIC_1_QUESTIONS,
  2: TOPIC_2_QUESTIONS,
  3: TOPIC_3_QUESTIONS,
  4: TOPIC_4_QUESTIONS,
  5: TOPIC_5_QUESTIONS,
  11: BQ_TOPIC_1_QUESTIONS,
  12: BQ_TOPIC_2_QUESTIONS
};

// =========================================================================
// UNIDADES CURRICULARES (BIOFÍSICA | BIOQUÍMICA)
// =========================================================================
// Os quizzes, resumos, pesquisa, fichas e estatísticas mostram só a unidade
// curricular ativa. IDs de tópico: Biofísica 1 a 9, Bioquímica 11 a 19.
const SUBJECTS = {
  biofisica: {
    name: 'Biofísica',
    heroTitle: 'Prática Interativa de Biofísica Médica',
    examTitle: 'Biofísica Médica',
    searchSuggestions: ['atrito', 'momento', 'alavanca', 'centro de gravidade', 'inércia', 'binário'],
    searchTip: 'atrito, momento, alavanca, inércia, Hooke, módulo de Young'
  },
  bioquimica: {
    name: 'Bioquímica',
    heroTitle: 'Prática Interativa de Bioquímica',
    examTitle: 'Bioquímica',
    searchSuggestions: ['célula', 'metabolismo', 'insulina', 'oligoelementos', 'isomeria', 'osmose', 'pH', 'tampão'],
    searchTip: 'insulina, oligoelemento, carbono, hidrocarboneto, isomeria, quiralidade, osmose, pH, tampão'
  }
};

function subjectOfTopic(topicId) {
  const n = Number(topicId);
  return n >= 11 && n <= 19 ? 'bioquimica' : 'biofisica';
}

// Número do tópico dentro da sua unidade curricular (11 -> 1)
function topicNumber(topicId) {
  const n = Number(topicId);
  return subjectOfTopic(n) === 'bioquimica' ? n - 10 : n;
}

// "Tópico 1"; com a unidade curricular onde as duas aparecem juntas: "Bioquímica, Tópico 1"
function topicLabel(topicId, withSubject) {
  const label = `Tópico ${topicNumber(topicId)}`;
  return withSubject ? `${SUBJECTS[subjectOfTopic(topicId)].name}, ${label}` : label;
}

let currentSubject = 'biofisica';
try {
  const savedSubject = localStorage.getItem('biofisica_subject');
  if (SUBJECTS[savedSubject]) currentSubject = savedSubject;
} catch (e) {}

function getSubject() {
  return currentSubject;
}

function setSubject(subject) {
  if (!SUBJECTS[subject]) return;
  currentSubject = subject;
  try { localStorage.setItem('biofisica_subject', subject); } catch (e) {}
}

function unlockedIdsOf(subject) {
  return UNLOCKED_TOPIC_IDS.filter(id => subjectOfTopic(id) === subject);
}

// Tópicos, IDs desbloqueados e questões da unidade curricular ativa
function subjectTopics() {
  return TOPICS_DATA.filter(t => subjectOfTopic(t.id) === currentSubject);
}

function subjectUnlockedIds() {
  return unlockedIdsOf(currentSubject);
}

function subjectQuestions() {
  return QUESTIONS_DATA.filter(q => subjectOfTopic(q.topicId) === currentSubject);
}

// Função global para carregar IDs de questões excluídas/eliminadas pelo docente
function getExcludedQuestionIds() {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem('biofisica_excluded_question_ids');
      if (saved) {
        const arr = JSON.parse(saved);
        if (Array.isArray(arr)) return new Set(arr.map(Number));
      }
    }
  } catch (e) {}
  return new Set();
}

// Questões ativas disponibilizadas aos estudantes na plataforma (excluindo as eliminadas pelo docente)
const ALL_UNLOCKED_RAW = UNLOCKED_TOPIC_IDS.flatMap(id => ALL_TOPIC_COLLECTIONS[id] || []);
const QUESTIONS_DATA = ALL_UNLOCKED_RAW.filter(q => !getExcludedQuestionIds().has(q.id));

function refreshQuestionsDataExclusions() {
  const excluded = getExcludedQuestionIds();
  QUESTIONS_DATA.length = 0;
  ALL_UNLOCKED_RAW.forEach(q => {
    if (!excluded.has(q.id)) {
      QUESTIONS_DATA.push(q);
    }
  });
}

// Sorteio equilibrado: reparte "count" perguntas em partes iguais pelos tópicos indicados
// (ex.: 20 perguntas e 4 tópicos = 5 por tópico). Se a divisão não for exata, as perguntas
// a mais vão para tópicos sorteados (no máximo +1 cada); se um tópico não tiver perguntas
// suficientes, completa-se com os restantes. Usa só perguntas não eliminadas pelo docente.
function pickBalancedQuestions(topicIds, count) {
  const shuffle = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  const excluded = getExcludedQuestionIds();
  const poolFor = (id) => UNLOCKED_TOPIC_IDS.includes(id)
    ? QUESTIONS_DATA.filter(q => q.topicId === id)
    : (ALL_TOPIC_COLLECTIONS[id] || []).filter(q => !excluded.has(q.id));

  const pools = shuffle(topicIds.map(id => shuffle([...poolFor(id)])).filter(p => p.length > 0));
  if (pools.length === 0) return [];

  const base = Math.floor(count / pools.length);
  const extra = count % pools.length;
  const picked = [];
  pools.forEach((pool, i) => picked.push(...pool.splice(0, base + (i < extra ? 1 : 0))));

  let missing = count - picked.length;
  while (missing > 0 && pools.some(p => p.length > 0)) {
    for (const pool of pools) {
      if (missing === 0) break;
      if (pool.length > 0) { picked.push(pool.shift()); missing--; }
    }
  }
  return shuffle(picked);
}

// Resumo conciso de cada tópico para revisão rápida do estudante
const TOPIC_SUMMARIES = [
  {
    topicId: 1,
    title: "Tópico 1: Força, Estado de Equilíbrio, Equilíbrio de Forças e Alavancas",
    // Conteúdo estruturado em blocos: ver STUDY_BLOCKS em js/study-content.js
    summary: ''
  },
  {
    topicId: 2,
    title: "Tópico 2: Elasticidade dos Corpos, Resistência dos Materiais e Aplicação ao Sistema Osteomedular",
    // Conteúdo estruturado em blocos: ver STUDY_BLOCKS em js/study-content.js
    summary: ''
  },
  {
    topicId: 3,
    title: "Tópico 3: Hidrodinâmica",
    // Conteúdo estruturado em blocos: ver STUDY_BLOCKS em js/study-content.js
    summary: ''
  },
  {
    topicId: 4,
    title: "Tópico 4: Hidrostática",
    summary: `
      <ul>
        <li><strong>Conceito Fundamental de Pressão:</strong> Relação entre a intensidade da força perpendicular aplicada e a área da superfície de contacto: <strong>p = F / A</strong>. Unidade no SI: N/m². Em contextos clínicos utiliza-se frequentemente o milímetro de mercúrio (1 mmHg ≈ 133,32 N/m²) ou o centímetro de água (1 cmH₂O ≈ 98,06 N/m²).</li>
        <li><strong>Lei Fundamental da Hidrostática (Pressão Hidrostática, Δp = ρ · g · h):</strong> A pressão no seio de um líquido incompressível em repouso aumenta linearmente com a profundidade: a diferença de pressão entre dois pontos separados por um desnível h é Δp = ρ · g · h, proporcional à massa volúmica do fluido (ρ), à aceleração da gravidade (g) e ao desnível (h).</li>
        <li><strong>Princípio de Pascal:</strong> O acréscimo de pressão aplicado a um ponto de um fluido incompressível em repouso transmite-se integralmente e com igual intensidade a todos os pontos do líquido e às paredes do recipiente que o contém. Fundamenta o funcionamento de sistemas hidráulicos, seringas médicas e bombas de infusão.</li>
        <li><strong>Princípio de Arquimedes (Impulsão):</strong> Qualquer corpo imerso total ou parcialmente num fluido em repouso sofre a ação de uma força vertical de baixo para cima (impulsão, I = ρ<sub>fluido</sub> · V<sub>deslocado</sub> · g) igual ao peso do volume de fluido deslocado. Aplicação em hidroterapia e reabilitação motora para diminuir a sobrecarga mecânica articular dos utentes.</li>
        <li><strong>Aplicações Clínicas aos Cuidados de Enfermagem:</strong>
          <ul>
            <li><em>Efeito da Gravidade na Pressão Venosa:</em> Em decúbito dorsal horizontal, quase não há diferenças hidrostáticas entre a cabeça e os pés: a pressão venosa periférica ronda 10 a 15 mmHg e desce até cerca de 0 a 5 mmHg na aurícula direita. Em ortostatismo (em pé), a coluna hidrostática de sangue (~1,2 m) adiciona um gradiente hidrostático (Δp = ρ·g·h) que eleva a pressão venosa nos membros inferiores para cerca de 90 mmHg, predispondo a estase venosa, edema e hipotensão ortostática na bipedestação súbita.</li>
            <li><em>Altura da Bolsa de Perfusão Intravenosa:</em> Para que uma infusão endovenosa ocorra por gravidade, a bolsa de soro deve ser suspensa a uma altura vertical (~80 a 100 cm acima do ponto de punção venosa) cuja pressão hidrostática exercida (Δp = ρ·g·h) supere a pressão intravascular da veia periférica (~10 a 15 mmHg), garantindo o fluxo anterógrado e prevenindo o refluxo de sangue na linha de infusão.</li>
            <li><em>Dinâmica de Pressão em Seringas de Menor Calibre:</em> Pela relação p = F / A, para uma mesma força manual (F) exercida pelo polegar do enfermeiro no êmbolo, quanto menor for a área transversal (A) do êmbolo, maior será a pressão gerada no líquido (a pressão é inversamente proporcional à área). Por isso, uma seringa pequena (ex.: 1 mL ou 3 mL) gera pressões bastante superiores às de uma seringa de 10 mL com a mesma força, o que obriga a cuidado redobrado na lavagem (<em>flush</em>) de acessos vasculares centrais, em que se recomendam seringas de 10 mL ou superiores, conforme o protocolo da instituição.</li>
          </ul>
        </li>
      </ul>
    `
  },
  {
    topicId: 5,
    title: "Tópico 5: Física Atómica e Nuclear",
    summary: `
      <ul>
        <li><strong>Núcleo Atómico e Forças Nucleares</strong>
          <ul>
            <li><strong>Constituição do Átomo:</strong> Núcleo com protões (Z, carga +1) e neutrões (N, neutros). Número de Massa A = Z + N. Eletrões na nuvem orbital.</li>
            <li><strong>Força Nuclear Forte:</strong> Força extremamente intensa e de curto alcance (da ordem de 10⁻¹⁵ m, cerca de 1 a 3 fm) que mantém os nucleões unidos, superando a potente repulsão eletrostática de Coulomb entre protões. É atrativa a essas distâncias (torna-se repulsiva a distâncias ainda menores) e independente da carga.</li>
            <li><strong>Defeito de Massa e Energia de Ligação (E = Δm · c²):</strong> A massa de um núcleo ligado é menor que a soma dos nucleões livres. A energia equivalente é a energia necessária para desagregar o núcleo.</li>
            <li><strong>Estabilidade Nuclear:</strong> Em átomos com Z > 20, a relação de estabilidade N/Z cresce até ~1,5 para fornecer atração nuclear forte adicional contra a repulsão elétrica dos protões.</li>
            <li><strong>Postulados de Bohr:</strong> Transições eletrónicas entre órbitas quantizadas emitem ou absorvem fotões de energia E = h · f. Saltos para camadas internas no ânodo geram Raios X Característicos.</li>
          </ul>
        </li>
        <li><strong>Isótopos, Isóbaros e Isótonos</strong>
          <ul>
            <li><strong>Famílias Nucleares:</strong>
              <ul>
                <li><em>Isótopos (mesmo Z):</em> Mesmo elemento químico, mesmo n.º de protões, massas A diferentes (ex: ¹³¹₅₃I e ¹²⁷₅₃I). Idêntico comportamento bioquímico!</li>
                <li><em>Isóbaros (mesmo A):</em> Mesma massa A, diferente número atómico Z (ex: ⁴⁰₁₉K e ⁴⁰₂₀Ca).</li>
                <li><em>Isótonos (mesmo N):</em> Mesmo número de neutrões N = A - Z (ex: ³⁰₁₄Si e ³¹₁₅P, ambos com N = 16).</li>
              </ul>
            </li>
            <li><strong>Radioisótopos Clínicos Chave:</strong>
              <ul>
                <li><strong>Iodo-131 (¹³¹I):</strong> Emissor beta e gama. Tratamento (ablação) e seguimento do carcinoma diferenciado da tiroide e tratamento do hipertiroidismo. Requer isolamento do doente e gestão estrita de urina/saliva.</li>
                <li><strong>Tecnécio-99m (⁹⁹ᵐTc):</strong> Emissor gama puro ideal (140 keV), meia-vida perfeita de 6 horas, sem partículas beta lesivas. Padrão de ouro em cintigrafias diagnósticas.</li>
                <li><strong>Flúor-18 (¹⁸F / ¹⁸F-FDG):</strong> Emissor de positrões (β⁺). A aniquilação com eletrões teciduais produz dois fotões opostos de 511 keV para tomografia PET no diagnóstico, estadiamento e avaliação da resposta ao tratamento oncológico.</li>
              </ul>
            </li>
          </ul>
        </li>
        <li><strong>Partículas α, β e Radiação γ</strong>
          <ul>
            <li><strong>Partícula Alfa (α):</strong> Núcleo de Hélio (⁴₂He²⁺, 2p + 2n). Carga +2, massa ~4 u.m.a. Altíssimo poder de ionização (alto LET), mas <em>baixíssimo poder de penetração</em> (travada por folha de papel ou epiderme). Muito perigosa se houver contaminação interna (inalação/ingestão).</li>
            <li><strong>Partícula Beta (β⁻ e β⁺):</strong> Eletrão ou positrão de alta velocidade. Carga -1 ou +1, massa muito pequena. Poder de penetração e ionização médios (travada por lâminas de alumínio ou placas de acrílico). Usada em braquiterapia e PET.</li>
            <li><strong>Radiação Gama (γ):</strong> Radiação eletromagnética pura (fotões sem massa nem carga). Emitida após desexcitação nuclear. <em>Altíssimo poder de penetração</em> (necessita de espessas blindagens de chumbo ou betão denso). Ideal para cintigrafias de diagnóstico.</li>
            <li><strong>Regra de Ouro de Proteção:</strong> Blindagem para radiação beta deve ser feita com plástico/acrílico (o chumbo com partículas beta rápidas geraria radiação de travagem - Raios X secundários indesejados).</li>
          </ul>
        </li>
        <li><strong>Raios X, Efeitos Biológicos e Radioproteção</strong>
          <ul>
            <li><strong>Natureza dos Raios X:</strong> Radiação eletromagnética ionizante com pequeno comprimento de onda e alta energia fotónica (descoberta por Röntgen em 1895). Propaga-se à velocidade da luz.</li>
            <li><strong>Atenuação e Imagem:</strong> O osso (Z alto, cálcio) absorve fotões e surge branco (radiopaco); o pulmão (baixa densidade, ar) deixa passar os fotões e surge negro (radiotransparente).</li>
            <li><strong>Lei de Bergonié-Tribondeau:</strong> Células com alta atividade mitótica, elevado potencial reprodutivo e pouco diferenciadas são as mais radiossensíveis (medula óssea, mucosas, gónadas, embrião).</li>
            <li><strong>Radioproteção em Enfermagem (Princípio ALARA):</strong>
              <ul>
                <li><em>Tempo:</em> Minimizar o tempo na área de radiação.</li>
                <li><em>Distância:</em> Maximizar o afastamento (a intensidade decai com o inverso do quadrado da distância: I ∝ 1/d²; dobrar a distância reduz a radiação para 1/4!).</li>
                <li><em>Blindagem:</em> Uso rigoroso de aventais plúmbeos, biombos e protetores de tiroide.</li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    `
  },
  {
    topicId: 11,
    title: "Tópico 1: Introdução à Bioquímica e Compostos Orgânicos",
    // Conteúdo estruturado em blocos: ver STUDY_BLOCKS em js/study-content.js
    summary: ''
  },
  {
    topicId: 12,
    title: "Tópico 2: Carbono, Interações Não Covalentes e Água",
    // Conteúdo estruturado em blocos: ver STUDY_BLOCKS em js/study-content.js
    summary: ''
  }
];
