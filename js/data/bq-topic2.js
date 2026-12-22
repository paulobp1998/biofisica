/**
 * BANCO DE QUESTÕES - BIOQUÍMICA, TÓPICO 2
 * Carbono, interações não covalentes e água: hibridação, nomenclatura IUPAC, isomeria,
 * quiralidade, propriedades da água, osmose, interações não covalentes, ácidos e bases,
 * pH, tampões e gasometria, organização dos sistemas biológicos
 * Total de Questões: 200 (IDs 12001 a 12200; topicId 12 = Bioquímica, Tópico 2)
 */

const BQ_TOPIC_2_QUESTIONS = [
  {
    "id": 12001,
    "topicId": 12,
    "question": "No metano (CH<sub>4</sub>), o carbono forma quatro ligações iguais, orientadas para os vértices de um tetraedro. Que hibridação tem este carbono?",
    "options": [
      "sp<sup>3</sup>",
      "sp<sup>2</sup>",
      "sp",
      "2s<sup>2</sup>"
    ],
    "correctIndex": 0,
    "explanation": "A orbital 2s e as três orbitais 2p combinam-se em quatro orbitais sp<sup>3</sup> equivalentes. Cada uma forma uma ligação simples com um H, em direção aos vértices de um tetraedro.",
    "distractorAnalysis": [
      "Está incorreta: o carbono sp<sup>2</sup> está ligado a três átomos e tem geometria plana, como no eteno.",
      "Está incorreta: o carbono sp está ligado a dois átomos e tem geometria linear, como no CO<sub>2</sub>.",
      "Está incorreta: esta é uma orbital do carbono isolado já preenchida, e não uma hibridação."
    ],
    "nursingApplication": "A geometria tetraédrica dos carbonos dá a cada fármaco uma forma tridimensional, da qual depende o encaixe no recetor."
  },
  {
    "id": 12002,
    "topicId": 12,
    "question": "Qual é, aproximadamente, o ângulo H–C–H na molécula de metano?",
    "options": [
      "90°",
      "120°",
      "109,5°",
      "180°"
    ],
    "correctIndex": 2,
    "explanation": "Os quatro pares de eletrões repelem-se e ficam o mais afastados possível. Em três dimensões, isso corresponde a um tetraedro, com ângulos de 109,5°.",
    "distractorAnalysis": [
      "Está incorreta: seria o ângulo se o metano fosse plano e em cruz; em três dimensões, as ligações afastam-se mais.",
      "Está incorreta: é o ângulo típico de um carbono sp<sup>2</sup>, ligado a três átomos no mesmo plano.",
      "Está incorreta: é o ângulo de um carbono sp, em que os dois átomos ligados ficam em linha reta."
    ],
    "nursingApplication": "Uma cadeia de carbonos sp<sup>3</sup> fica em ziguezague, e não em linha reta: é essa a forma das caudas dos ácidos gordos saturados nas membranas celulares."
  },
  {
    "id": 12003,
    "topicId": 12,
    "question": "No eteno (CH<sub>2</sub>=CH<sub>2</sub>), que hibridação e que geometria tem cada carbono?",
    "options": [
      "sp<sup>3</sup>, tetraédrica",
      "sp<sup>2</sup>, trigonal plana",
      "sp, linear",
      "sp<sup>2</sup>, tetraédrica"
    ],
    "correctIndex": 1,
    "explanation": "Cada carbono do eteno está ligado a três átomos: dois H e o outro C. A hibridação é sp<sup>2</sup>, com ângulos próximos de 120°, e toda a molécula é plana.",
    "distractorAnalysis": [
      "Está incorreta: exigiria quatro átomos ligados a cada carbono; aqui há apenas três (dois H e um C).",
      "Está incorreta: exigiria só dois átomos ligados a cada carbono, como no etino.",
      "Está incorreta: a hibridação está certa, mas os três átomos ligados a um carbono sp<sup>2</sup> ficam no mesmo plano."
    ],
    "nursingApplication": "O polietileno, usado em sacos e em tubos de uso clínico, fabrica-se a partir do eteno."
  },
  {
    "id": 12004,
    "topicId": 12,
    "question": "No dióxido de carbono (O=C=O), qual é a hibridação do carbono?",
    "options": [
      "sp<sup>2</sup>, porque só forma ligações duplas.",
      "sp<sup>3</sup>, porque forma quatro ligações no total.",
      "sp<sup>2</sup>, porque está ligado a dois oxigénios.",
      "sp, porque está ligado a apenas dois átomos."
    ],
    "correctIndex": 3,
    "explanation": "O carbono do CO<sub>2</sub> está ligado a dois átomos, com duas ligações duplas. A hibridação é sp e a molécula é linear (180°).",
    "distractorAnalysis": [
      "Está incorreta: o que conta é o número de átomos ligados; com duas ligações duplas, o carbono só tem dois átomos à volta.",
      "Está incorreta: quatro ligações não são quatro átomos ligados; o carbono sp<sup>3</sup> só tem ligações simples.",
      "Está incorreta: o carbono sp<sup>2</sup> está ligado a três átomos, e não a dois."
    ],
    "nursingApplication": "Por ser linear e simétrica, a molécula de CO<sub>2</sub> é apolar e atravessa facilmente as membranas nos alvéolos."
  },
  {
    "id": 12005,
    "topicId": 12,
    "question": "Qual destas moléculas tem todos os carbonos com hibridação sp<sup>3</sup>?",
    "options": [
      "CH<sub>3</sub>–CHO",
      "CH<sub>2</sub>=CH–CH<sub>3</sub>",
      "CH<sub>3</sub>–CH<sub>2</sub>–OH",
      "CH<sub>3</sub>–COOH"
    ],
    "correctIndex": 2,
    "explanation": "No etanol, os dois carbonos só formam ligações simples e cada um está ligado a quatro átomos. São ambos sp<sup>3</sup>.",
    "distractorAnalysis": [
      "Está incorreta: o carbono do –CHO tem uma ligação dupla com o oxigénio; é sp<sup>2</sup>.",
      "Está incorreta: os dois carbonos da ligação dupla são sp<sup>2</sup>; só o do CH<sub>3</sub> é sp<sup>3</sup>.",
      "Está incorreta: o carbono do carboxilo tem um C=O e está ligado a três átomos; é sp<sup>2</sup>."
    ],
    "nursingApplication": "Na oxidação do etanol no fígado, o carbono ligado ao –OH passa a etanal e depois a acetato, e muda de sp<sup>3</sup> para sp<sup>2</sup>."
  },
  {
    "id": 12006,
    "topicId": 12,
    "question": "Quantos carbonos sp<sup>3</sup> tem o but-1-eno, CH<sub>2</sub>=CH–CH<sub>2</sub>–CH<sub>3</sub>?",
    "options": [
      "Dois",
      "Um",
      "Três",
      "Quatro"
    ],
    "correctIndex": 0,
    "explanation": "Os carbonos 1 e 2 formam a ligação dupla e são sp<sup>2</sup>. Os carbonos 3 e 4 só têm ligações simples e são sp<sup>3</sup>.",
    "distractorAnalysis": [
      "Está incorreta: além do CH<sub>3</sub> terminal, também o CH<sub>2</sub> vizinho só tem ligações simples.",
      "Está incorreta: o carbono 2 participa na ligação dupla, por isso é sp<sup>2</sup>, e não sp<sup>3</sup>.",
      "Está incorreta: só seria assim no butano, que não tem ligações duplas."
    ],
    "nursingApplication": "Nos ácidos gordos insaturados acontece o mesmo: na cadeia, só os carbonos das ligações C=C são sp<sup>2</sup> (além do carbono do –COOH), e é nessas ligações que se perde a rotação."
  },
  {
    "id": 12007,
    "topicId": 12,
    "question": "No etino (HC≡CH), qual é o ângulo H–C≡C?",
    "options": [
      "120°",
      "109,5°",
      "104,5°",
      "180°"
    ],
    "correctIndex": 3,
    "explanation": "Cada carbono do etino está ligado a dois átomos (um H e um C). É sp e os quatro átomos ficam em linha reta.",
    "distractorAnalysis": [
      "Está incorreta: corresponde a carbonos com uma ligação dupla (sp<sup>2</sup>), como os do eteno.",
      "Está incorreta: corresponde a carbonos só com ligações simples (sp<sup>3</sup>), como os do etano.",
      "Está incorreta: é o ângulo da molécula de água, e não o de um carbono com ligação tripla."
    ],
    "nursingApplication": "Alguns contracetivos orais contêm etinilestradiol, um estrogénio com um grupo –C≡CH que atrasa a sua degradação no fígado."
  },
  {
    "id": 12008,
    "topicId": 12,
    "question": "Na propanona, CH<sub>3</sub>–CO–CH<sub>3</sub>, que hibridação tem cada carbono, da esquerda para a direita?",
    "options": [
      "sp<sup>3</sup>, sp, sp<sup>3</sup>",
      "sp<sup>3</sup>, sp<sup>2</sup>, sp<sup>3</sup>",
      "sp<sup>2</sup>, sp<sup>3</sup>, sp<sup>2</sup>",
      "sp<sup>3</sup>, sp<sup>3</sup>, sp<sup>3</sup>"
    ],
    "correctIndex": 1,
    "explanation": "Os dois CH<sub>3</sub> só têm ligações simples (sp<sup>3</sup>). O carbono do carbonilo está ligado a três átomos e tem uma ligação dupla (sp<sup>2</sup>).",
    "distractorAnalysis": [
      "Está incorreta: o carbono central está ligado a três átomos (dois C e um O), e não a dois.",
      "Está incorreta: está trocado: os CH<sub>3</sub> só têm ligações simples, e quem tem a dupla é o carbono central.",
      "Está incorreta: ignora a ligação dupla C=O do carbono central."
    ],
    "nursingApplication": "A propanona (acetona) é um dos corpos cetónicos e pode sentir-se no hálito de uma pessoa em cetoacidose diabética."
  },
  {
    "id": 12009,
    "topicId": 12,
    "question": "Porque é que os dois carbonos de uma ligação C=C não rodam livremente um em relação ao outro?",
    "options": [
      "A rotação quebraria uma das duas ligações entre eles.",
      "A ligação dupla é mais comprida do que a ligação simples.",
      "Os hidrogénios de cada lado repelem-se e bloqueiam-na.",
      "Os carbonos da ligação dupla têm uma carga elétrica oposta."
    ],
    "correctIndex": 0,
    "explanation": "A segunda ligação exige que as orbitais p dos dois carbonos fiquem paralelas. Rodar desfaria essa sobreposição, o que custa muita energia. Por isso, a ligação dupla é rígida.",
    "distractorAnalysis": [
      "Está incorreta: é o contrário: a ligação dupla é mais curta e mais forte do que a simples.",
      "Está incorreta: essa repulsão é pequena e também existe nas ligações simples, que rodam.",
      "Está incorreta: são átomos do mesmo elemento e não têm cargas opostas."
    ],
    "nursingApplication": "Esta rigidez mantém a dobra dos ácidos gordos cis, que ajuda a manter fluida a membrana das células."
  },
  {
    "id": 12010,
    "topicId": 12,
    "question": "O silício também forma quatro ligações. Porque é que as cadeias longas dos seres vivos são de carbono, e não de silício?",
    "options": [
      "O silício só forma ligações iónicas com outros átomos.",
      "O silício quase não existe na crosta terrestre.",
      "O carbono tem mais eletrões de valência do que o silício.",
      "A ligação C–C é bastante mais forte do que a Si–Si."
    ],
    "correctIndex": 3,
    "explanation": "A ligação C–C (cerca de 350 kJ/mol) é forte e dá cadeias longas e estáveis. A ligação Si–Si é mais fraca, e o silício tende a ligar-se ao oxigénio, formando sólidos como a areia.",
    "distractorAnalysis": [
      "Está incorreta: o silício forma ligações covalentes, como na sílica (SiO<sub>2</sub>).",
      "Está incorreta: é o segundo elemento mais abundante da crosta, a seguir ao oxigénio.",
      "Está incorreta: os dois têm quatro eletrões de valência; pertencem ao mesmo grupo da Tabela Periódica."
    ],
    "nursingApplication": "Os silicones usados em sondas e cateteres têm um esqueleto de silício e oxigénio alternados (Si–O–Si), e não cadeias de Si–Si."
  },
  {
    "id": 12011,
    "topicId": 12,
    "question": "Porque é que a ligação peptídica (–CO–NH–) é plana e rígida?",
    "options": [
      "O azoto forma uma ponte de hidrogénio com o oxigénio.",
      "A ligação C–N tem carácter parcial de ligação dupla.",
      "O carbono e o azoto têm ambos hibridação sp<sup>3</sup>.",
      "O carbono e o azoto formam entre si uma ligação tripla."
    ],
    "correctIndex": 1,
    "explanation": "Os eletrões do azoto partilham-se com o grupo C=O. A ligação C–N fica entre simples e dupla e quase não roda, o que mantém os átomos do grupo no mesmo plano.",
    "distractorAnalysis": [
      "Está incorreta: na ligação peptídica, o C e o N estão ligados de forma covalente; a rigidez não vem de pontes de hidrogénio.",
      "Está incorreta: com hibridação sp<sup>3</sup> haveria rotação e a ligação não seria plana.",
      "Está incorreta: escreve-se como ligação simples e tem apenas carácter parcial de dupla."
    ],
    "nursingApplication": "Esta rigidez limita as formas que uma proteína pode tomar; a forma correta é essencial para a função da insulina ou da hemoglobina."
  },
  {
    "id": 12012,
    "topicId": 12,
    "question": "Num incêndio em espaço fechado, uma vítima inala fumo com cianeto (C≡N<sup>−</sup>), libertado por plásticos em combustão. Qual é o principal efeito do cianeto nas células?",
    "options": [
      "Destrói a membrana dos glóbulos vermelhos.",
      "Impede a entrada do ar nos alvéolos.",
      "Bloqueia o uso do oxigénio nas mitocôndrias.",
      "Retira as moléculas de água do interior das células."
    ],
    "correctIndex": 2,
    "explanation": "O cianeto liga-se ao citocromo c oxidase, a última enzima da cadeia respiratória mitocondrial. A célula tem oxigénio, mas não consegue usá-lo para produzir ATP.",
    "distractorAnalysis": [
      "Está incorreta: o cianeto não causa hemólise; atua dentro das células, na cadeia respiratória.",
      "Está incorreta: o fumo pode irritar as vias aéreas, mas a ação tóxica do cianeto é na célula.",
      "Está incorreta: esse seria o efeito de uma solução hipertónica, por osmose."
    ],
    "nursingApplication": "Numa vítima de incêndio com alteração da consciência e lactato muito elevado, a equipa considera a intoxicação por cianeto, além da causada por monóxido de carbono."
  },
  {
    "id": 12013,
    "topicId": 12,
    "question": "A configuração eletrónica do carbono é 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>2</sup>. Quantos eletrões de valência tem este átomo?",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "correctIndex": 1,
    "explanation": "Os eletrões de valência são os da camada mais externa, a camada 2: dois em 2s e dois em 2p, ou seja, quatro. Por isso, o carbono forma quatro ligações covalentes.",
    "distractorAnalysis": [
      "Está incorreta: contam-se todos os eletrões da camada 2, e não só os da orbital 2p.",
      "Está incorreta: é o número total de eletrões; os dois da camada 1 não são de valência.",
      "Está incorreta: é o número de eletrões à volta do carbono depois de formar as quatro ligações."
    ],
    "nursingApplication": "Estas quatro ligações permitem ao carbono formar o esqueleto de quase todos os fármacos e nutrientes usados na prática clínica."
  },
  {
    "id": 12014,
    "topicId": 12,
    "question": "O benzeno (C<sub>6</sub>H<sub>6</sub>) é uma molécula plana, com ângulos de 120°. Que hibridação têm os seus carbonos?",
    "options": [
      "Todos são sp<sup>2</sup>.",
      "Três são sp<sup>2</sup> e três são sp<sup>3</sup>.",
      "Todos são sp<sup>3</sup>.",
      "Todos são sp."
    ],
    "correctIndex": 0,
    "explanation": "Cada carbono do benzeno está ligado a dois carbonos e a um hidrogénio. São três átomos: a hibridação é sp<sup>2</sup> e o anel é plano.",
    "distractorAnalysis": [
      "Está incorreta: os seis carbonos são equivalentes; nenhum tem apenas ligações simples.",
      "Está incorreta: seria o caso do ciclo-hexano, que não é plano e só tem ligações simples.",
      "Está incorreta: cada carbono está ligado a três átomos (dois C e um H), e não a dois."
    ],
    "nursingApplication": "O paracetamol e o propofol têm um anel deste tipo, plano e rígido, que contribui para a forma com que se ligam ao seu alvo."
  },
  {
    "id": 12015,
    "topicId": 12,
    "question": "Na molécula de ácido cianídrico, H–C≡N, que forma e que hibridação do carbono são de esperar?",
    "options": [
      "Angular, com carbono sp<sup>2</sup>",
      "Tetraédrica, com carbono sp<sup>3</sup>",
      "Linear, com carbono sp",
      "Linear, com carbono sp<sup>2</sup>"
    ],
    "correctIndex": 2,
    "explanation": "O carbono está ligado a dois átomos, com uma ligação simples e uma tripla. É sp e a molécula é linear.",
    "distractorAnalysis": [
      "Está incorreta: o carbono só tem dois átomos ligados (H e N); com sp<sup>2</sup> teria três.",
      "Está incorreta: exigiria quatro ligações simples a quatro átomos.",
      "Está incorreta: a forma está certa, mas um carbono sp<sup>2</sup> dá ângulos de 120°."
    ],
    "nursingApplication": "O ácido cianídrico é um gás tóxico que se pode formar na combustão de materiais com azoto, como a lã, a seda e o poliuretano."
  },
  {
    "id": 12016,
    "topicId": 12,
    "question": "Quantos átomos estão ligados a um carbono sp<sup>2</sup>, e com que ângulo aproximado entre as ligações?",
    "options": [
      "Dois átomos, a 180°",
      "Quatro átomos, a 109,5°",
      "Dois átomos, a 120°",
      "Três átomos, a 120°"
    ],
    "correctIndex": 3,
    "explanation": "Conta-se o número de átomos ligados ao carbono: quatro correspondem a sp<sup>3</sup>, três a sp<sup>2</sup> e dois a sp. Com três átomos no mesmo plano, os ângulos são de cerca de 120°.",
    "distractorAnalysis": [
      "Está incorreta: esta é a descrição de um carbono sp.",
      "Está incorreta: esta é a descrição de um carbono sp<sup>3</sup>.",
      "Está incorreta: o ângulo está certo, mas o carbono sp<sup>2</sup> está ligado a três átomos."
    ],
    "nursingApplication": "O carbono do grupo –COOH do ácido acetilsalicílico é sp<sup>2</sup> e os três átomos a que se liga ficam no mesmo plano."
  },
  {
    "id": 12017,
    "topicId": 12,
    "question": "A molécula CH<sub>3</sub>–CH(OH)–COOH tem um grupo –OH e um grupo –COOH. Qual deles dá o sufixo ao nome, e porquê?",
    "options": [
      "O –OH, porque está mais perto do centro da cadeia.",
      "O –COOH, porque tem maior prioridade.",
      "O –OH, porque os álcoois têm maior prioridade.",
      "Os dois, porque ambos contêm oxigénio."
    ],
    "correctIndex": 1,
    "explanation": "O ácido carboxílico está no topo da ordem de prioridade. Dá o sufixo «-oico», e o –OH passa a prefixo (hidroxi). O nome é ácido 2-hidroxipropanoico, conhecido como ácido láctico.",
    "distractorAnalysis": [
      "Está incorreta: a escolha do grupo principal depende da prioridade do grupo, e não da sua posição.",
      "Está incorreta: na ordem de prioridade, o álcool vem depois do ácido, do éster, da amida, do aldeído e da cetona.",
      "Está incorreta: só o grupo principal dá o sufixo; os outros passam a prefixos."
    ],
    "nursingApplication": "O lactato, a base conjugada deste ácido, mede-se no sangue para avaliar se os tecidos estão a receber oxigénio suficiente, por exemplo na sépsis."
  },
  {
    "id": 12018,
    "topicId": 12,
    "question": "Qual é o nome sistemático de CH<sub>3</sub>–CH<sub>2</sub>–CH(OH)–CH<sub>3</sub>?",
    "options": [
      "Butan-3-ol",
      "Propan-2-ol",
      "1-metilpropan-1-ol",
      "Butan-2-ol"
    ],
    "correctIndex": 3,
    "explanation": "A cadeia tem quatro carbonos (butano) e o grupo principal é o –OH. Numera-se da direita para a esquerda, para que o –OH fique com o menor número: 2.",
    "distractorAnalysis": [
      "Está incorreta: a cadeia foi numerada da esquerda; deve começar na extremidade mais próxima do –OH.",
      "Está incorreta: a cadeia tem quatro carbonos, e não três.",
      "Está incorreta: a cadeia mais longa com o –OH tem quatro carbonos; o CH<sub>3</sub> da ponta faz parte dela."
    ],
    "nursingApplication": "Trocar a posição de um –OH muda a substância. No rótulo de um desinfetante, o nome completo identifica com exatidão o álcool usado."
  },
  {
    "id": 12019,
    "topicId": 12,
    "question": "Qual é o nome de CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–COOH?",
    "options": [
      "Ácido propanoico",
      "Butan-1-ol",
      "Ácido butanoico",
      "Butanal"
    ],
    "correctIndex": 2,
    "explanation": "A cadeia tem quatro carbonos, incluindo o do –COOH, que é o carbono 1. O sufixo dos ácidos carboxílicos é «-oico».",
    "distractorAnalysis": [
      "Está incorreta: o carbono do –COOH também se conta; a cadeia tem quatro carbonos.",
      "Está incorreta: o grupo da ponta é um carboxilo (–COOH), e não um álcool (–CH<sub>2</sub>OH).",
      "Está incorreta: o butanal termina em –CHO; aqui há mais um oxigénio, no grupo –OH do carboxilo."
    ],
    "nursingApplication": "O butirato, a base conjugada deste ácido, é produzido pelas bactérias do cólon a partir da fibra e alimenta as células da mucosa intestinal."
  },
  {
    "id": 12020,
    "topicId": 12,
    "question": "A alanina, CH<sub>3</sub>–CH(NH<sub>2</sub>)–COOH, é um aminoácido. Qual é o seu nome sistemático?",
    "options": [
      "Ácido 2-aminopropanoico",
      "Ácido 3-aminopropanoico",
      "1-carboxietanamina",
      "Ácido 2-aminobutanoico"
    ],
    "correctIndex": 0,
    "explanation": "O grupo principal é o –COOH (carbono 1). A amina passa a prefixo (amino) e está no carbono 2. A cadeia tem três carbonos: ácido 2-aminopropanoico.",
    "distractorAnalysis": [
      "Está incorreta: o carbono 1 é o do –COOH; o –NH<sub>2</sub> está no carbono seguinte, o 2.",
      "Está incorreta: o –COOH tem prioridade sobre a amina e dá o sufixo do nome; não se escreve como prefixo.",
      "Está incorreta: a cadeia tem três carbonos, e não quatro."
    ],
    "nursingApplication": "A enzima alanina aminotransferase (ALT), pedida nas análises da função hepática, transfere o grupo amina deste aminoácido."
  },
  {
    "id": 12021,
    "topicId": 12,
    "question": "O composto CH<sub>3</sub>–CH<sub>2</sub>–C(CH<sub>3</sub>)<sub>2</sub>–CH<sub>2</sub>–CHCl–CH<sub>2</sub>–CH<sub>3</sub> pode ser numerado nos dois sentidos. Qual é a numeração correta dos substituintes?",
    "options": [
      "3,5,5, porque o cloro fica com o número menor.",
      "3,5,5, porque a soma dos números é maior.",
      "3,3,5, porque é menor na primeira diferença.",
      "3,3,5, porque há mais grupos metilo do que cloro."
    ],
    "correctIndex": 2,
    "explanation": "Comparam-se os dois conjuntos número a número: 3,3,5 e 3,5,5. O primeiro número é igual (3); no segundo, 3 é menor do que 5. O nome é 5-cloro-3,3-dimetil-heptano.",
    "distractorAnalysis": [
      "Está incorreta: compara-se o conjunto dos números, e não o de um só substituinte; 3,3,5 é menor do que 3,5,5.",
      "Está incorreta: não se somam os números; e, no conjunto, procura-se o menor, e não o maior.",
      "Está incorreta: os números estão certos, mas o que decide é a primeira diferença, e não a quantidade de grupos."
    ],
    "nursingApplication": "Os nomes químicos completos nas fichas de segurança seguem estas regras, para que cada nome corresponda a um único composto."
  },
  {
    "id": 12022,
    "topicId": 12,
    "question": "Um octano tem dois grupos metilo, nos carbonos 2 e 5, e um grupo etilo no carbono 5. Qual é o nome correto?",
    "options": [
      "5-etil-2,5-dimetiloctano",
      "2,5-dimetil-5-etiloctano",
      "5-etil-2-metil-5-metiloctano",
      "5-etil-2,5-metiloctano"
    ],
    "correctIndex": 0,
    "explanation": "Os substituintes escrevem-se por ordem alfabética, sem contar prefixos como di- e tri-. Compara-se «etil» com «metil»: o etil vem primeiro.",
    "distractorAnalysis": [
      "Está incorreta: a ordem é alfabética e o prefixo «di» não conta: etil (e) vem antes de metil (m).",
      "Está incorreta: grupos iguais juntam-se com o prefixo «di»: 2,5-dimetil.",
      "Está incorreta: falta o prefixo «di», que indica que há dois grupos metilo."
    ],
    "nursingApplication": "A ordem alfabética também facilita a procura de um composto em listas de substâncias e em bases de dados de medicamentos."
  },
  {
    "id": 12023,
    "topicId": 12,
    "question": "No composto CH<sub>3</sub>–CH(CH<sub>3</sub>)–CH(C<sub>6</sub>H<sub>5</sub>)–CH<sub>2</sub>–CHO, em que carbono está o grupo fenilo (–C<sub>6</sub>H<sub>5</sub>)?",
    "options": [
      "No carbono 2",
      "No carbono 3",
      "No carbono 4",
      "No carbono 5"
    ],
    "correctIndex": 1,
    "explanation": "O –CHO é o grupo principal e fica com o número 1. A contar daí: CH<sub>2</sub> é o 2, o carbono com o fenilo é o 3 e o carbono com o metilo é o 4. O nome é 3-fenil-4-metilpentanal.",
    "distractorAnalysis": [
      "Está incorreta: o carbono 2 é o CH<sub>2</sub> ao lado do –CHO; não tem substituintes.",
      "Está incorreta: o carbono 4 tem o grupo metilo; a numeração começa no –CHO.",
      "Está incorreta: o carbono 5 é o CH<sub>3</sub> da outra extremidade da cadeia."
    ],
    "nursingApplication": "Muitos fármacos têm um grupo fenilo. A sua posição na molécula influencia o modo como ela encaixa no recetor."
  },
  {
    "id": 12024,
    "topicId": 12,
    "question": "O paracetamol é HO–C<sub>6</sub>H<sub>4</sub>–NH–CO–CH<sub>3</sub>. Que grupos funcionais tem?",
    "options": [
      "Um álcool e uma amina",
      "Um fenol e uma cetona",
      "Um ácido carboxílico e uma amina",
      "Um fenol e uma amida"
    ],
    "correctIndex": 3,
    "explanation": "O –OH ligado ao anel aromático é um fenol. O conjunto –NH–CO– é uma amida, o mesmo tipo de grupo que existe na ligação peptídica.",
    "distractorAnalysis": [
      "Está incorreta: o –OH está ligado diretamente ao anel aromático (fenol), e o N está ligado a um C=O (amida).",
      "Está incorreta: na cetona, o C=O está entre dois carbonos; aqui está ligado a um N, o que forma uma amida.",
      "Está incorreta: não há nenhum grupo –COOH na molécula."
    ],
    "nursingApplication": "Em doses excessivas, parte do paracetamol é transformada no fígado num composto tóxico. Por isso, é importante confirmar a dose diária total."
  },
  {
    "id": 12025,
    "topicId": 12,
    "question": "No nome N,N-dimetiletanamina, o que indicam as letras N?",
    "options": [
      "Os dois metilos estão ligados ao carbono 1.",
      "Os dois metilos estão ligados ao azoto.",
      "A molécula tem dois átomos de azoto.",
      "A posição dos metilos não é conhecida."
    ],
    "correctIndex": 1,
    "explanation": "O N funciona como localizador, tal como um número. «N,N-dimetil» quer dizer que os dois grupos –CH<sub>3</sub> estão ligados ao azoto, e não à cadeia de carbonos.",
    "distractorAnalysis": [
      "Está incorreta: se estivessem num carbono, o nome teria números, e não a letra N.",
      "Está incorreta: há apenas um azoto; a letra repete-se porque há dois substituintes ligados a ele.",
      "Está incorreta: a posição é conhecida: a letra N indica precisamente o átomo de azoto."
    ],
    "nursingApplication": "Alguns anestésicos locais, como a lidocaína, têm um azoto com dois grupos etilo (N,N-dietil), importante para a passagem pela membrana do nervo."
  },
  {
    "id": 12026,
    "topicId": 12,
    "question": "O acetoacetato é um corpo cetónico. O ácido correspondente é CH<sub>3</sub>–CO–CH<sub>2</sub>–COOH. Qual é o seu nome?",
    "options": [
      "Ácido 2-oxobutanoico",
      "Ácido 3-hidroxibutanoico",
      "1-carboxipropan-2-ona",
      "Ácido 3-oxobutanoico"
    ],
    "correctIndex": 3,
    "explanation": "O grupo principal é o –COOH. A cetona passa a prefixo (oxo) e está no carbono 3. A cadeia tem quatro carbonos: ácido 3-oxobutanoico.",
    "distractorAnalysis": [
      "Está incorreta: o carbono 1 é o do –COOH, o 2 é o CH<sub>2</sub> e o C=O está no carbono 3.",
      "Está incorreta: o carbono 3 tem um C=O (oxo), e não um –OH (hidroxi).",
      "Está incorreta: o –COOH tem prioridade sobre a cetona e dá o sufixo do nome."
    ],
    "nursingApplication": "As tiras de urina para corpos cetónicos detetam sobretudo o acetoacetato, e não o β-hidroxibutirato."
  },
  {
    "id": 12027,
    "topicId": 12,
    "question": "O β-hidroxibutirato mede-se no sangue capilar em caso de suspeita de cetoacidose. O ácido correspondente chama-se ácido 3-hidroxibutanoico. Qual é a sua fórmula?",
    "options": [
      "CH<sub>3</sub>–CH(OH)–CH<sub>2</sub>–COOH",
      "CH<sub>3</sub>–CH<sub>2</sub>–CH(OH)–COOH",
      "CH<sub>3</sub>–CO–CH<sub>2</sub>–COOH",
      "CH<sub>3</sub>–CH(OH)–COOH"
    ],
    "correctIndex": 0,
    "explanation": "O carbono 1 é o do –COOH. O 2 é o CH<sub>2</sub> e o 3 tem o grupo –OH (hidroxi). A cadeia tem quatro carbonos (butano).",
    "distractorAnalysis": [
      "Está incorreta: aqui o –OH está no carbono 2, ao lado do –COOH: é o ácido 2-hidroxibutanoico.",
      "Está incorreta: tem um C=O no carbono 3: é o ácido 3-oxobutanoico.",
      "Está incorreta: tem só três carbonos: é o ácido 2-hidroxipropanoico (láctico)."
    ],
    "nursingApplication": "Na cetoacidose diabética, o β-hidroxibutirato é o corpo cetónico em maior quantidade; a sua descida mostra que o tratamento está a resultar."
  },
  {
    "id": 12028,
    "topicId": 12,
    "question": "Qual é a diferença entre um grupo carbonilo e um grupo carboxilo?",
    "options": [
      "O carbonilo só existe nos ácidos, e o carboxilo nas cetonas.",
      "O carboxilo tem um C=O, e o carbonilo tem um C–OH.",
      "O carboxilo junta um C=O e um –OH no mesmo carbono.",
      "O carbonilo tem dois oxigénios, e o carboxilo tem apenas um."
    ],
    "correctIndex": 2,
    "explanation": "O carbonilo é apenas C=O. O carboxilo (–COOH) é um C=O com um –OH no mesmo carbono, e esta combinação permite-lhe libertar H<sup>+</sup>.",
    "distractorAnalysis": [
      "Está incorreta: está trocado: o carbonilo está nas cetonas e nos aldeídos, e o carboxilo nos ácidos.",
      "Está incorreta: o carbonilo é o próprio C=O; C–OH, sem o C=O, é um álcool.",
      "Está incorreta: é o contrário: C=O tem um oxigénio e –COOH tem dois."
    ],
    "nursingApplication": "É o grupo carboxilo que torna ácidos compostos como o ácido acetilsalicílico, que pode irritar a mucosa do estômago."
  },
  {
    "id": 12029,
    "topicId": 12,
    "question": "Um estudante deu a CH<sub>3</sub>–CH(CH<sub>2</sub>–CH<sub>3</sub>)–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub> o nome «2-etilpentano». Qual é o nome correto?",
    "options": [
      "4-metil-hexano",
      "3-metil-hexano",
      "2-propilbutano",
      "3-etilpentano"
    ],
    "correctIndex": 1,
    "explanation": "A cadeia mais longa passa pelo grupo etilo e tem seis carbonos: é um hexano. O que sobra é um metilo, no carbono 3.",
    "distractorAnalysis": [
      "Está incorreta: numerou-se a cadeia a partir da extremidade mais afastada do metilo.",
      "Está incorreta: a cadeia escolhida continua a não ser a mais longa.",
      "Está incorreta: essa cadeia teria um etilo no carbono do meio de um pentano, o que é outro composto."
    ],
    "nursingApplication": "Contar bem os carbonos também é preciso nos lípidos: ácidos gordos de cadeia média e longa são absorvidos de formas diferentes no intestino."
  },
  {
    "id": 12030,
    "topicId": 12,
    "question": "Qual é o nome de CH<sub>2</sub>=CH–CH<sub>2</sub>–CH<sub>2</sub>–OH?",
    "options": [
      "But-1-en-4-ol",
      "But-2-en-1-ol",
      "But-3-en-1-ol",
      "Butan-1-ol"
    ],
    "correctIndex": 2,
    "explanation": "O –OH é o grupo principal e fica com o número 1. A partir daí, a ligação dupla começa no carbono 3. O nome é but-3-en-1-ol.",
    "distractorAnalysis": [
      "Está incorreta: deu o número menor à ligação dupla; o grupo principal (–OH) tem prioridade na numeração.",
      "Está incorreta: a ligação dupla está entre os carbonos 3 e 4, e não entre o 2 e o 3.",
      "Está incorreta: esqueceu a ligação dupla, que muda «an» para «en»."
    ],
    "nursingApplication": "Nos ácidos gordos, a posição das ligações duplas também se indica por números, e distingue, por exemplo, os ómega-3 dos ómega-6."
  },
  {
    "id": 12031,
    "topicId": 12,
    "question": "O nome 3-aminofenol indica que a molécula tem –OH e –NH<sub>2</sub> ligados a um anel de benzeno. Porque é que o nome termina em «fenol» e não em «amina»?",
    "options": [
      "O –OH tem maior prioridade do que o –NH<sub>2</sub>.",
      "O –NH<sub>2</sub> está mais afastado do início do anel.",
      "O –OH é mais pesado do que o grupo –NH<sub>2</sub>.",
      "O nome segue a ordem alfabética dos grupos."
    ],
    "correctIndex": 0,
    "explanation": "Na ordem de prioridade, o –OH vem antes da amina. Por isso é o grupo principal, dá o nome de base (fenol) e fica no carbono 1. O –NH<sub>2</sub> passa ao prefixo amino.",
    "distractorAnalysis": [
      "Está incorreta: num anel não há um início próprio; é o grupo principal que recebe o número 1.",
      "Está incorreta: a prioridade no nome não depende da massa do grupo.",
      "Está incorreta: a ordem alfabética só se aplica aos prefixos, e não à escolha do sufixo."
    ],
    "nursingApplication": "Os fenóis usam-se como antisséticos e conservantes; reconhecer o nome no rótulo ajuda a identificar alergias e irritações da pele."
  },
  {
    "id": 12032,
    "topicId": 12,
    "question": "Que fórmula corresponde à pentan-2-ona?",
    "options": [
      "CH<sub>3</sub>–CH<sub>2</sub>–CO–CH<sub>2</sub>–CH<sub>3</sub>",
      "CH<sub>3</sub>–CH(OH)–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub>",
      "CH<sub>3</sub>–CO–CH<sub>2</sub>–CH<sub>3</sub>",
      "CH<sub>3</sub>–CO–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub>"
    ],
    "correctIndex": 3,
    "explanation": "«Pentan» indica cinco carbonos, «ona» indica uma cetona e o 2 é a posição do C=O. A numeração começa na extremidade mais próxima do carbonilo.",
    "distractorAnalysis": [
      "Está incorreta: aqui o C=O está no carbono 3: é a pentan-3-ona.",
      "Está incorreta: tem um –OH no carbono 2: é o pentan-2-ol.",
      "Está incorreta: tem só quatro carbonos: é a butanona."
    ],
    "nursingApplication": "Mudar o C=O um carbono para o lado dá outra substância, com outras propriedades. O mesmo acontece com os fármacos."
  },
  {
    "id": 12033,
    "topicId": 12,
    "question": "Qual é o nome do éster CH<sub>3</sub>–COO–CH<sub>2</sub>–CH<sub>3</sub>?",
    "options": [
      "Etanoato de metilo",
      "Etanoato de etilo",
      "Ácido butanoico",
      "Butan-2-ona"
    ],
    "correctIndex": 1,
    "explanation": "O nome de um éster tem duas partes: a que vem do ácido (CH<sub>3</sub>–COO–, etanoato) e a que vem do álcool (–CH<sub>2</sub>–CH<sub>3</sub>, etilo).",
    "distractorAnalysis": [
      "Está incorreta: a parte ligada ao O simples tem dois carbonos (–CH<sub>2</sub>–CH<sub>3</sub>): é etilo, e não metilo.",
      "Está incorreta: o ácido butanoico tem a mesma fórmula molecular, mas o seu grupo é –COOH, com um H.",
      "Está incorreta: na cetona, o C=O está entre dois carbonos; aqui está ligado também a um oxigénio."
    ],
    "nursingApplication": "O etanoato de etilo (acetato de etilo) é um solvente comum em removedores de verniz; o verniz pode dificultar a leitura do oxímetro de pulso."
  },
  {
    "id": 12034,
    "topicId": 12,
    "question": "Porque é que no nome «propanal» não se escreve o número do carbono do grupo –CHO?",
    "options": [
      "Porque o –CHO pode estar em qualquer carbono da cadeia.",
      "Porque o carbono do –CHO não faz parte da cadeia principal.",
      "Porque os aldeídos têm menor prioridade do que os álcoois.",
      "Porque o –CHO ocupa a extremidade da cadeia, o carbono 1."
    ],
    "correctIndex": 3,
    "explanation": "O carbono do –CHO já tem uma ligação dupla ao O e uma ligação ao H; resta-lhe só uma ligação. Fica numa extremidade e recebe o número 1, que não é preciso escrever.",
    "distractorAnalysis": [
      "Está incorreta: o carbono do –CHO só tem mais uma ligação disponível; por isso só pode estar numa ponta.",
      "Está incorreta: esse carbono conta-se: o propanal tem três carbonos, incluindo o do –CHO.",
      "Está incorreta: têm maior prioridade; e a prioridade não explica a falta do número."
    ],
    "nursingApplication": "O glutaraldeído (pentanodial), usado na desinfeção de endoscópios, tem um –CHO em cada ponta e o nome também não leva números."
  },
  {
    "id": 12035,
    "topicId": 12,
    "question": "O que têm em comum dois isómeros?",
    "options": [
      "Os mesmos grupos funcionais",
      "O mesmo ponto de ebulição",
      "A mesma fórmula molecular",
      "A mesma forma no espaço"
    ],
    "correctIndex": 2,
    "explanation": "Isómeros são compostos diferentes com o mesmo número de átomos de cada elemento. Muda a ordem das ligações ou a posição dos átomos no espaço.",
    "distractorAnalysis": [
      "Está incorreta: os isómeros de função têm grupos funcionais diferentes, como um álcool e um éter.",
      "Está incorreta: em geral, os isómeros têm propriedades físicas diferentes.",
      "Está incorreta: a forma, ou a ordem das ligações, é precisamente o que muda entre isómeros."
    ],
    "nursingApplication": "A glicose e a frutose têm ambas a fórmula C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, mas o organismo absorve-as e metaboliza-as de formas diferentes."
  },
  {
    "id": 12036,
    "topicId": 12,
    "question": "O que distingue os isómeros planos (constitucionais) dos estereoisómeros?",
    "options": [
      "Nos planos, muda a ordem em que os átomos estão ligados.",
      "Nos planos, muda apenas a posição dos átomos no espaço.",
      "Nos planos, muda o número de átomos de cada elemento.",
      "Nos planos, todos os átomos estão no mesmo plano."
    ],
    "correctIndex": 0,
    "explanation": "Nos isómeros planos, os átomos estão ligados por uma ordem diferente. Nos estereoisómeros, as ligações são as mesmas e só muda a orientação no espaço.",
    "distractorAnalysis": [
      "Está incorreta: essa é a definição dos estereoisómeros.",
      "Está incorreta: se mudasse o número de átomos, a fórmula molecular seria outra e não seriam isómeros.",
      "Está incorreta: «plana» refere-se à fórmula desenhada no papel, e não à forma real da molécula."
    ],
    "nursingApplication": "Nos fármacos, os dois tipos de isómeros contam: tanto a ordem das ligações como a orientação no espaço influenciam o encaixe no recetor."
  },
  {
    "id": 12037,
    "topicId": 12,
    "question": "O but-1-eno (CH<sub>2</sub>=CH–CH<sub>2</sub>–CH<sub>3</sub>) e o but-2-eno (CH<sub>3</sub>–CH=CH–CH<sub>3</sub>) são isómeros de que tipo?",
    "options": [
      "De função",
      "De cadeia",
      "Óticos",
      "De posição"
    ],
    "correctIndex": 3,
    "explanation": "A cadeia e o grupo funcional são iguais. Só muda a posição da ligação dupla: no carbono 1 ou no carbono 2.",
    "distractorAnalysis": [
      "Está incorreta: os dois têm o mesmo grupo funcional: uma ligação dupla C=C.",
      "Está incorreta: os dois têm a mesma cadeia linear de quatro carbonos.",
      "Está incorreta: nenhum dos dois tem um carbono ligado a quatro grupos diferentes."
    ],
    "nursingApplication": "Nos ácidos gordos, a posição da ligação dupla também importa: é ela que distingue os ómega-3 dos ómega-6."
  },
  {
    "id": 12038,
    "topicId": 12,
    "question": "O butano (CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub>) e o metilpropano, (CH<sub>3</sub>)<sub>3</sub>CH, têm a fórmula C<sub>4</sub>H<sub>10</sub>. Que tipo de isomeria apresentam?",
    "options": [
      "Isomeria de posição",
      "Isomeria de função",
      "Isomeria de cadeia",
      "Isomeria conformacional"
    ],
    "correctIndex": 2,
    "explanation": "O butano tem uma cadeia linear de quatro carbonos. O metilpropano tem uma cadeia de três carbonos com uma ramificação. O que muda é o esqueleto de carbono.",
    "distractorAnalysis": [
      "Está incorreta: não há nenhum grupo funcional ou substituinte que mude de lugar na mesma cadeia; a própria cadeia é diferente.",
      "Está incorreta: os dois são alcanos e não têm outros grupos funcionais.",
      "Está incorreta: passar de um ao outro exige quebrar ligações, e não apenas rodá-las."
    ],
    "nursingApplication": "O butano e o metilpropano (isobutano) usam-se como propelentes em aerossóis e são inflamáveis: não se devem aplicar perto de uma chama."
  },
  {
    "id": 12039,
    "topicId": 12,
    "question": "O metoxipropano (CH<sub>3</sub>–O–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub>) e o etoxietano (CH<sub>3</sub>–CH<sub>2</sub>–O–CH<sub>2</sub>–CH<sub>3</sub>) são ambos éteres. Que tipo de isomeria existe entre eles?",
    "options": [
      "De função",
      "De compensação (metameria)",
      "Tautomeria",
      "Geométrica (cis–trans)"
    ],
    "correctIndex": 1,
    "explanation": "O grupo funcional é igual, mas os carbonos distribuem-se de forma diferente dos dois lados do oxigénio: 1 e 3 num caso, 2 e 2 no outro.",
    "distractorAnalysis": [
      "Está incorreta: os dois têm o mesmo grupo funcional, o éter (–O–).",
      "Está incorreta: na tautomeria, um H e uma ligação dupla mudam de lugar; aqui não há ligações duplas.",
      "Está incorreta: não há ligação dupla nem anel que impeça a rotação."
    ],
    "nursingApplication": "O etoxietano (éter dietílico) foi um dos primeiros anestésicos gerais, mas é muito inflamável e foi substituído por fármacos mais seguros."
  },
  {
    "id": 12040,
    "topicId": 12,
    "question": "O etoxietano e o butan-1-ol têm a mesma fórmula, C<sub>4</sub>H<sub>10</sub>O. Que tipo de isómeros são?",
    "options": [
      "De função, porque um é éter e o outro é álcool.",
      "De posição, porque o oxigénio muda de lugar na cadeia.",
      "De cadeia, porque o número de carbonos é diferente.",
      "De compensação, porque ambos têm o grupo éter."
    ],
    "correctIndex": 0,
    "explanation": "No etoxietano, o oxigénio está entre dois carbonos (éter). No butan-1-ol, está ligado a um carbono e a um H (álcool). Os grupos funcionais são diferentes.",
    "distractorAnalysis": [
      "Está incorreta: ao mudar de lugar, o oxigénio passa a fazer parte de outro grupo funcional; é isso que define o tipo.",
      "Está incorreta: os dois têm quatro carbonos; se o número fosse diferente, não seriam isómeros.",
      "Está incorreta: o butan-1-ol tem um grupo –OH, e não um éter."
    ],
    "nursingApplication": "O álcool forma pontes de hidrogénio entre as suas moléculas e ferve a 118 °C; o éter ferve a 35 °C e evapora-se facilmente, o que permitia inalá-lo como anestésico."
  },
  {
    "id": 12041,
    "topicId": 12,
    "question": "Na tautomeria ceto-enólica, o que muda entre as duas formas?",
    "options": [
      "A posição de um grupo metilo e a do anel",
      "O número de átomos de oxigénio da molécula",
      "Apenas a rotação à volta de uma ligação C–C",
      "A posição de um hidrogénio e da ligação dupla"
    ],
    "correctIndex": 3,
    "explanation": "Na forma ceto há um C=O. Na forma enol, um H passou para o oxigénio e a ligação dupla passou para os carbonos (C=C–OH). As duas formas estão em equilíbrio.",
    "distractorAnalysis": [
      "Está incorreta: a tautomeria não muda o esqueleto de carbono.",
      "Está incorreta: as duas formas têm a mesma fórmula molecular.",
      "Está incorreta: isso descreve a isomeria conformacional; na tautomeria quebram-se e formam-se ligações."
    ],
    "nursingApplication": "Na glicólise, o enolpiruvato passa espontaneamente a piruvato por tautomeria, o que ajuda a célula a produzir ATP."
  },
  {
    "id": 12042,
    "topicId": 12,
    "question": "A propanona está em equilíbrio com o prop-1-en-2-ol. Qual é a situação à temperatura ambiente?",
    "options": [
      "Quase todas as moléculas estão na forma enol.",
      "Quase todas as moléculas estão na forma ceto.",
      "As duas formas existem em partes iguais.",
      "As duas formas não se convertem uma na outra."
    ],
    "correctIndex": 1,
    "explanation": "Nas cetonas simples, a forma ceto é muito mais estável. Na propanona, menos de uma molécula por milhão está na forma enol.",
    "distractorAnalysis": [
      "Está incorreta: numa cetona simples, a forma ceto é muito mais estável.",
      "Está incorreta: equilíbrio não significa quantidades iguais; aqui está muito deslocado para um dos lados.",
      "Está incorreta: os tautómeros convertem-se um no outro; é isso que os caracteriza."
    ],
    "nursingApplication": "A propanona que se sente no hálito em cetoacidose está, por isso, praticamente toda na forma ceto."
  },
  {
    "id": 12043,
    "topicId": 12,
    "question": "No último passo da glicólise, o fosfoenolpiruvato cede o seu fosfato ao ADP e forma-se enolpiruvato. Porque é que esta reação liberta tanta energia?",
    "options": [
      "Porque o enolpiruvato se divide em duas moléculas.",
      "Porque o piruvato recebe o fosfato que saiu do ADP.",
      "Porque o enolpiruvato passa a piruvato, mais estável.",
      "Porque o piruvato fica na forma enol, mais estável."
    ],
    "correctIndex": 2,
    "explanation": "Sem o fosfato, a molécula já pode mudar da forma enol para a forma ceto (piruvato), muito mais estável. Esta tautomeria torna a reação favorável, e a piruvato cinase produz ATP.",
    "distractorAnalysis": [
      "Está incorreta: o enolpiruvato tem três carbonos e o piruvato também; a molécula não se divide.",
      "Está incorreta: é o contrário: o ADP recebe o fosfato e forma ATP.",
      "Está incorreta: a forma estável é a ceto, e o piruvato tem um grupo C=O."
    ],
    "nursingApplication": "Os glóbulos vermelhos não têm mitocôndrias e dependem deste ATP; o défice de piruvato cinase causa anemia hemolítica."
  },
  {
    "id": 12044,
    "topicId": 12,
    "question": "No etano (CH<sub>3</sub>–CH<sub>3</sub>), as conformações estrelada (alternada) e eclipsada obtêm-se uma da outra por:",
    "options": [
      "rotação da ligação C–C.",
      "quebra da ligação C–C.",
      "troca de um H por outro.",
      "rotação da ligação C=C."
    ],
    "correctIndex": 0,
    "explanation": "A ligação simples roda livremente. Assim, a mesma molécula passa por várias conformações, muitas vezes por segundo.",
    "distractorAnalysis": [
      "Está incorreta: as conformações convertem-se sem quebrar ligações.",
      "Está incorreta: os hidrogénios continuam ligados aos mesmos carbonos; só muda o ângulo entre eles.",
      "Está incorreta: o etano só tem ligações simples, e as duplas não rodam livremente."
    ],
    "nursingApplication": "A rotação das ligações simples dá flexibilidade a muitos fármacos, que podem ajustar a sua forma ao encaixar no recetor."
  },
  {
    "id": 12045,
    "topicId": 12,
    "question": "Porque é que a conformação estrelada (alternada) do etano é mais estável do que a eclipsada?",
    "options": [
      "Os hidrogénios de um carbono ficam alinhados com os do outro.",
      "A ligação entre os dois carbonos passa a ser uma ligação dupla.",
      "Formam-se pontes de hidrogénio entre os dois grupos metilo.",
      "Os hidrogénios de um carbono ficam mais afastados dos do outro."
    ],
    "correctIndex": 3,
    "explanation": "Na conformação estrelada, os eletrões das ligações C–H de um carbono ficam o mais longe possível dos do outro. A repulsão é menor e a energia também.",
    "distractorAnalysis": [
      "Está incorreta: esta é a conformação eclipsada, com maior repulsão.",
      "Está incorreta: a ligação C–C continua a ser simples nas duas conformações.",
      "Está incorreta: para haver ponte de hidrogénio, o H tem de estar ligado a O, N ou F; aqui está ligado a C."
    ],
    "nursingApplication": "Pela mesma razão, as caudas saturadas dos ácidos gordos ficam sobretudo estendidas, em ziguezague, e arrumam-se bem lado a lado."
  },
  {
    "id": 12046,
    "topicId": 12,
    "question": "Qual destes compostos pode existir nas formas cis e trans?",
    "options": [
      "CH<sub>3</sub>–CH=CH–CH<sub>3</sub>",
      "CH<sub>2</sub>=CH–CH<sub>2</sub>–CH<sub>3</sub>",
      "CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub>",
      "(CH<sub>3</sub>)<sub>2</sub>C=CH<sub>2</sub>"
    ],
    "correctIndex": 0,
    "explanation": "Para haver cis–trans, é preciso uma ligação que não rode e, em cada um dos seus carbonos, dois grupos diferentes. No but-2-eno, cada carbono tem um H e um CH<sub>3</sub>.",
    "distractorAnalysis": [
      "Está incorreta: o carbono 1 tem dois H iguais; trocá-los não dá outra molécula.",
      "Está incorreta: só tem ligações simples, que rodam livremente.",
      "Está incorreta: cada carbono da ligação dupla tem dois grupos iguais (dois CH<sub>3</sub> e dois H)."
    ],
    "nursingApplication": "A maioria das ligações duplas dos ácidos gordos naturais tem estas condições e está na forma cis."
  },
  {
    "id": 12047,
    "topicId": 12,
    "question": "No trans-but-2-eno, onde estão os dois grupos –CH<sub>3</sub>?",
    "options": [
      "Do mesmo lado da ligação dupla",
      "No mesmo carbono da ligação dupla",
      "Em lados opostos da ligação dupla",
      "Em posições que mudam por rotação"
    ],
    "correctIndex": 2,
    "explanation": "«Trans» significa que os grupos comparados estão em lados opostos da ligação dupla. «Cis» significa que estão do mesmo lado.",
    "distractorAnalysis": [
      "Está incorreta: essa é a forma cis.",
      "Está incorreta: nesse caso, o composto seria o metilpropeno, e não o but-2-eno.",
      "Está incorreta: a ligação dupla não roda livremente; por isso, cis e trans são compostos distintos."
    ],
    "nursingApplication": "As «gorduras trans» têm ácidos gordos com ligações duplas nesta configuração. Na União Europeia, o seu teor não aparece na tabela nutricional; procura-se «parcialmente hidrogenado» na lista de ingredientes."
  },
  {
    "id": 12048,
    "topicId": 12,
    "question": "Que efeito tem um consumo elevado de gorduras trans no colesterol do sangue?",
    "options": [
      "Diminui o LDL e aumenta o HDL.",
      "Aumenta o LDL e diminui o HDL.",
      "Aumenta o LDL e aumenta o HDL.",
      "Diminui o LDL e diminui o HDL."
    ],
    "correctIndex": 1,
    "explanation": "As gorduras trans sobem o colesterol LDL e baixam o HDL. As duas alterações aumentam o risco de doença cardiovascular.",
    "distractorAnalysis": [
      "Está incorreta: é o efeito contrário, e seria favorável ao coração.",
      "Está incorreta: as gorduras trans baixam o HDL.",
      "Está incorreta: as gorduras trans sobem o LDL."
    ],
    "nursingApplication": "No ensino alimentar, pode aconselhar-se a pessoa a evitar produtos cujo rótulo indique «óleos parcialmente hidrogenados»."
  },
  {
    "id": 12049,
    "topicId": 12,
    "question": "Porque é que um ácido gordo cis torna a membrana mais fluida do que um trans?",
    "options": [
      "A cadeia cis tem menos carbonos e pesa menos.",
      "A cadeia cis é polar e mistura-se com a água.",
      "A cadeia cis tem mais átomos de hidrogénio.",
      "A cadeia cis tem uma dobra e arruma-se pior."
    ],
    "correctIndex": 3,
    "explanation": "A ligação dupla cis dobra a cadeia, que deixa de se encostar bem às vizinhas. As interações entre caudas ficam mais fracas e a membrana mais fluida. A cadeia trans é quase reta.",
    "distractorAnalysis": [
      "Está incorreta: cis e trans são isómeros: têm os mesmos átomos e a mesma massa.",
      "Está incorreta: as duas cadeias são apolares e ficam no interior da membrana.",
      "Está incorreta: os dois isómeros têm a mesma fórmula, com igual número de hidrogénios."
    ],
    "nursingApplication": "O azeite, rico em ácido oleico (cis), é líquido à temperatura ambiente; já a manteiga, com mais gordura saturada, é sólida no frigorífico."
  },
  {
    "id": 12050,
    "topicId": 12,
    "question": "Na retina, a luz transforma o 11-cis-retinal em all-trans-retinal. Que consequência tem esta mudança?",
    "options": [
      "A molécula muda de forma e ativa a rodopsina.",
      "A molécula perde átomos e deixa de ser retinal.",
      "A molécula passa a vitamina C e nutre a retina.",
      "A molécula roda uma ligação simples e volta logo atrás."
    ],
    "correctIndex": 0,
    "explanation": "O fotão fornece energia para mudar a ligação dupla do carbono 11 de cis para trans. A molécula fica mais reta, muda a forma da rodopsina e inicia o sinal nervoso.",
    "distractorAnalysis": [
      "Está incorreta: cis e trans são isómeros: não se perde nem se ganha nenhum átomo.",
      "Está incorreta: o retinal deriva da vitamina A, e não da vitamina C.",
      "Está incorreta: a mudança dá-se numa ligação dupla, e regenerar a forma cis exige enzimas."
    ],
    "nursingApplication": "O retinal obtém-se da vitamina A; a sua carência pode começar por se manifestar com dificuldade em ver com pouca luz."
  },
  {
    "id": 12051,
    "topicId": 12,
    "question": "O ciclopropano, antigo anestésico inalado, tem três CH<sub>2</sub> num anel. Qual destes compostos é seu isómero?",
    "options": [
      "Propano",
      "Propino",
      "Propeno",
      "Eteno"
    ],
    "correctIndex": 2,
    "explanation": "O ciclopropano tem a fórmula C<sub>3</sub>H<sub>6</sub>. O propeno, CH<sub>2</sub>=CH–CH<sub>3</sub>, também tem C<sub>3</sub>H<sub>6</sub>: em vez do anel, tem uma ligação dupla.",
    "distractorAnalysis": [
      "Está incorreta: tem a fórmula C<sub>3</sub>H<sub>8</sub>, com mais dois hidrogénios.",
      "Está incorreta: tem a fórmula C<sub>3</sub>H<sub>4</sub>, com menos dois hidrogénios.",
      "Está incorreta: tem apenas dois carbonos (C<sub>2</sub>H<sub>4</sub>)."
    ],
    "nursingApplication": "O ciclopropano deixou de se usar em anestesia por formar misturas explosivas com o oxigénio; do propeno fabrica-se o polipropileno das seringas."
  },
  {
    "id": 12052,
    "topicId": 12,
    "question": "A octan-3-ona e a 4-metil-heptan-3-ona têm a fórmula C<sub>8</sub>H<sub>16</sub>O. Que tipo de isómeros são?",
    "options": [
      "De função",
      "De cadeia",
      "De posição",
      "De compensação"
    ],
    "correctIndex": 1,
    "explanation": "A primeira tem uma cadeia linear de oito carbonos. A segunda tem uma cadeia de sete, com um metilo no carbono 4. Muda o esqueleto de carbono.",
    "distractorAnalysis": [
      "Está incorreta: os dois compostos são cetonas.",
      "Está incorreta: o C=O está no carbono 3 nos dois casos; o que muda é a cadeia.",
      "Está incorreta: seria o termo se a cadeia continuasse linear e só mudasse a distribuição dos carbonos à volta do grupo; aqui surge uma ramificação."
    ],
    "nursingApplication": "Pequenas diferenças na cadeia mudam o cheiro e a volatilidade de um composto, o que ajuda a explicar a variedade de odores numa ferida infetada."
  },
  {
    "id": 12053,
    "topicId": 12,
    "question": "O ácido butanoico (C<sub>3</sub>H<sub>7</sub>–COOH) e o etanoato de etilo (CH<sub>3</sub>–COO–C<sub>2</sub>H<sub>5</sub>) têm a fórmula C<sub>4</sub>H<sub>8</sub>O<sub>2</sub>. O que são um em relação ao outro?",
    "options": [
      "Isómeros de função",
      "Isómeros de posição",
      "Estereoisómeros",
      "Tautómeros"
    ],
    "correctIndex": 0,
    "explanation": "Um é um ácido carboxílico e o outro é um éster. A fórmula molecular é a mesma, mas os grupos funcionais são diferentes.",
    "distractorAnalysis": [
      "Está incorreta: os grupos funcionais são diferentes, e não o mesmo grupo noutro lugar.",
      "Está incorreta: os átomos estão ligados por ordem diferente; nos estereoisómeros, a ordem é a mesma.",
      "Está incorreta: não passam um ao outro pela simples mudança de um H e de uma ligação dupla."
    ],
    "nursingApplication": "O ácido liberta H<sup>+</sup> em água e cheira a ranço; o éster não é ácido e tem um cheiro doce: a mesma fórmula, propriedades muito distintas."
  },
  {
    "id": 12054,
    "topicId": 12,
    "question": "Quantos álcoois diferentes, de cadeia linear ou ramificada, têm a fórmula C<sub>3</sub>H<sub>8</sub>O?",
    "options": [
      "Um",
      "Dois",
      "Três",
      "Quatro"
    ],
    "correctIndex": 1,
    "explanation": "Os dois álcoois são o propan-1-ol e o propan-2-ol. O terceiro isómero com esta fórmula, o metoxietano, é um éter, e não um álcool.",
    "distractorAnalysis": [
      "Está incorreta: o –OH pode estar no carbono da ponta ou no do meio, o que dá dois álcoois.",
      "Está incorreta: os carbonos 1 e 3 são equivalentes: o –OH em qualquer deles dá propan-1-ol. O terceiro isómero desta fórmula é um éter.",
      "Está incorreta: com três carbonos, a cadeia não se pode ramificar; só há duas posições diferentes para o –OH."
    ],
    "nursingApplication": "Os dois álcoois usam-se em soluções alcoólicas para a desinfeção das mãos."
  },
  {
    "id": 12055,
    "topicId": 12,
    "question": "Qual destas afirmações descreve os isómeros configuracionais, por oposição às conformações?",
    "options": [
      "Convertem-se um no outro por rotação de ligações simples.",
      "Têm os átomos ligados por uma ordem diferente.",
      "Só se convertem um no outro quebrando ligações.",
      "Têm fórmulas moleculares diferentes entre si."
    ],
    "correctIndex": 2,
    "explanation": "As formas cis e trans, ou os dois enantiómeros, não passam uma à outra por simples rotação. É preciso quebrar e refazer uma ligação. As conformações mudam apenas por rotação.",
    "distractorAnalysis": [
      "Está incorreta: esta é a definição de conformações.",
      "Está incorreta: esta é a definição dos isómeros planos (constitucionais).",
      "Está incorreta: nesse caso não seriam isómeros."
    ],
    "nursingApplication": "Dois isómeros configuracionais podem separar-se e vender-se como fármacos distintos, como o citalopram (mistura) e o escitalopram."
  },
  {
    "id": 12056,
    "topicId": 12,
    "question": "Um óleo vegetal líquido é parcialmente hidrogenado na indústria. O que pode acontecer às ligações duplas que restam?",
    "options": [
      "Algumas passam de trans para cis.",
      "Todas passam a ligações triplas.",
      "Todas mudam para o grupo –COOH.",
      "Algumas passam de cis para trans."
    ],
    "correctIndex": 3,
    "explanation": "O hidrogénio elimina parte das ligações duplas. As que restam podem abrir e voltar a fechar na forma trans, mais estável. A gordura fica mais sólida, mas contém ácidos gordos trans.",
    "distractorAnalysis": [
      "Está incorreta: nos óleos naturais, as ligações já são sobretudo cis; o processo forma trans, mais estáveis.",
      "Está incorreta: juntar hidrogénio reduz o número de ligações múltiplas, e não o aumenta.",
      "Está incorreta: as ligações duplas ficam na cadeia; o carboxilo não se forma neste processo."
    ],
    "nursingApplication": "Na União Europeia, a gordura trans industrial está limitada a 2 g por 100 g de gordura nos alimentos para o consumidor."
  },
  {
    "id": 12057,
    "topicId": 12,
    "question": "O que torna um carbono quiral (assimétrico)?",
    "options": [
      "Estar ligado a quatro grupos diferentes",
      "Estar ligado a quatro grupos iguais",
      "Ter uma ligação dupla e dois grupos",
      "Estar no centro exato da cadeia"
    ],
    "correctIndex": 0,
    "explanation": "Um carbono sp<sup>3</sup> com quatro grupos diferentes tem duas disposições possíveis no espaço. Uma é a imagem da outra num espelho e as duas não se sobrepõem.",
    "distractorAnalysis": [
      "Está incorreta: com grupos iguais, a molécula sobrepõe-se à sua imagem no espelho.",
      "Está incorreta: um carbono com ligação dupla é sp<sup>2</sup> e só tem três grupos ligados.",
      "Está incorreta: a posição na cadeia não conta; contam os quatro grupos ligados."
    ],
    "nursingApplication": "As enzimas e os recetores do corpo distinguem as duas formas. Por isso, a quiralidade pode mudar o efeito de um medicamento."
  },
  {
    "id": 12058,
    "topicId": 12,
    "question": "Qual destes compostos tem um carbono quiral?",
    "options": [
      "CH<sub>3</sub>–CH(OH)–CH<sub>3</sub>",
      "CH<sub>3</sub>–CO–COOH",
      "CH<sub>3</sub>–CH(OH)–COOH",
      "CH<sub>3</sub>–CH<sub>2</sub>–COOH"
    ],
    "correctIndex": 2,
    "explanation": "No ácido láctico, o carbono 2 está ligado a –H, –OH, –CH<sub>3</sub> e –COOH. São quatro grupos diferentes.",
    "distractorAnalysis": [
      "Está incorreta: o carbono do meio está ligado a dois CH<sub>3</sub> iguais.",
      "Está incorreta: o carbono do C=O é sp<sup>2</sup> e está ligado apenas a três átomos.",
      "Está incorreta: o carbono do CH<sub>2</sub> tem dois hidrogénios iguais."
    ],
    "nursingApplication": "O doseamento de lactato no sangue mede o L-lactato, a forma que as células humanas produzem."
  },
  {
    "id": 12059,
    "topicId": 12,
    "question": "O butan-2-ol é quiral, mas o propan-2-ol não. Porquê?",
    "options": [
      "No propan-2-ol, o carbono com –OH não tem hidrogénio.",
      "No propan-2-ol, o carbono com –OH tem dois –CH<sub>3</sub> iguais.",
      "No propan-2-ol, o carbono com –OH é do tipo sp<sup>2</sup>.",
      "No propan-2-ol, o número de carbonos da cadeia é ímpar."
    ],
    "correctIndex": 1,
    "explanation": "No butan-2-ol, o carbono 2 está ligado a –H, –OH, –CH<sub>3</sub> e –CH<sub>2</sub>CH<sub>3</sub>: quatro grupos diferentes. No propan-2-ol, dois dos grupos são –CH<sub>3</sub> iguais.",
    "distractorAnalysis": [
      "Está incorreta: tem um H; o que se repete é o grupo –CH<sub>3</sub>.",
      "Está incorreta: só tem ligações simples; é sp<sup>3</sup> nos dois compostos.",
      "Está incorreta: o número de carbonos não decide a quiralidade."
    ],
    "nursingApplication": "O propan-2-ol (álcool isopropílico) dos toalhetes de desinfeção é, portanto, uma só substância, sem duas formas espelhadas."
  },
  {
    "id": 12060,
    "topicId": 12,
    "question": "Qual dos aminoácidos que formam as proteínas não é quiral?",
    "options": [
      "Alanina",
      "Serina",
      "Valina",
      "Glicina"
    ],
    "correctIndex": 3,
    "explanation": "Na glicina, a cadeia lateral é um H. O carbono α fica com dois hidrogénios iguais e não é quiral.",
    "distractorAnalysis": [
      "Está incorreta: o carbono α está ligado a –H, –NH<sub>2</sub>, –COOH e –CH<sub>3</sub>: quatro grupos diferentes.",
      "Está incorreta: o carbono α está ligado a –H, –NH<sub>2</sub>, –COOH e –CH<sub>2</sub>OH: quatro grupos diferentes.",
      "Está incorreta: o carbono α tem a cadeia lateral –CH(CH<sub>3</sub>)<sub>2</sub>, diferente dos outros três grupos."
    ],
    "nursingApplication": "A glicina, pequena e flexível, é o aminoácido mais abundante do colagénio, a proteína que dá resistência à pele e às cicatrizes."
  },
  {
    "id": 12061,
    "topicId": 12,
    "question": "A glicose, na forma aberta, tem quatro carbonos quirais. Quantos estereoisómeros são possíveis, no máximo, com essa estrutura?",
    "options": [
      "8",
      "16",
      "4",
      "32"
    ],
    "correctIndex": 1,
    "explanation": "Cada carbono quiral pode ter duas configurações. Com n carbonos quirais, há até 2<sup>n</sup> estereoisómeros.",
    "solution": [
      "Dados: n = 4 carbonos quirais",
      "Fórmula: número máximo de estereoisómeros = 2<sup>n</sup>",
      "Substituição: 2<sup>4</sup> = 2 × 2 × 2 × 2",
      "Resultado: 16"
    ],
    "distractorAnalysis": [
      "Está incorreta: é o número de pares de enantiómeros, e não o total de estereoisómeros.",
      "Está incorreta: é o número de carbonos quirais; cada um tem duas configurações possíveis.",
      "Está incorreta: corresponderia a cinco carbonos quirais (2<sup>5</sup>)."
    ],
    "nursingApplication": "Dos 16 açúcares possíveis, o organismo usa sobretudo a D-glicose, a que se mede na glicemia capilar."
  },
  {
    "id": 12062,
    "topicId": 12,
    "question": "Dois enantiómeros são moléculas que:",
    "options": [
      "são imagens no espelho e se sobrepõem.",
      "diferem apenas num dos vários carbonos quirais.",
      "têm os mesmos átomos ligados por outra ordem.",
      "são imagens no espelho e não se sobrepõem."
    ],
    "correctIndex": 3,
    "explanation": "Os enantiómeros são como a mão direita e a esquerda: uma é o reflexo da outra, mas não coincidem quando se sobrepõem.",
    "distractorAnalysis": [
      "Está incorreta: se se sobrepusessem, seriam a mesma molécula.",
      "Está incorreta: nesse caso, não são imagens no espelho uma da outra; são diastereoisómeros.",
      "Está incorreta: essa é a definição de isómeros planos (constitucionais)."
    ],
    "nursingApplication": "Tal como uma luva da mão direita não serve na esquerda, um recetor pode ligar bem um enantiómero e mal o outro."
  },
  {
    "id": 12063,
    "topicId": 12,
    "question": "Num frasco sem outros compostos quirais, em que diferem dois enantiómeros?",
    "options": [
      "No ponto de fusão e no ponto de ebulição",
      "Na solubilidade em água pura",
      "No sentido em que rodam a luz polarizada",
      "Na massa de cada molécula"
    ],
    "correctIndex": 2,
    "explanation": "Em meios não quirais, os enantiómeros têm propriedades iguais. Só diferem perante algo quiral ou perante a luz polarizada, que rodam o mesmo ângulo em sentidos opostos.",
    "distractorAnalysis": [
      "Está incorreta: os dois enantiómeros puros têm os mesmos pontos de fusão e de ebulição.",
      "Está incorreta: a água não é quiral; os dois dissolvem-se de igual modo.",
      "Está incorreta: têm exatamente os mesmos átomos e, por isso, a mesma massa."
    ],
    "nursingApplication": "O corpo humano é um meio quiral: as proteínas são feitas de L-aminoácidos. Por isso, dois enantiómeros de um fármaco podem ter efeitos diferentes."
  },
  {
    "id": 12064,
    "topicId": 12,
    "question": "Porque é que uma mistura racémica não roda o plano da luz polarizada?",
    "options": [
      "As rotações dos dois enantiómeros anulam-se.",
      "Os dois enantiómeros reagem um com o outro.",
      "Nenhum dos enantiómeros é uma molécula quiral.",
      "Os dois enantiómeros rodam no mesmo sentido."
    ],
    "correctIndex": 0,
    "explanation": "Uma mistura racémica tem os dois enantiómeros em partes iguais. Um roda a luz para a direita e o outro para a esquerda, com o mesmo ângulo. O resultado é zero.",
    "distractorAnalysis": [
      "Está incorreta: continuam a existir como moléculas separadas na mistura.",
      "Está incorreta: os dois são quirais; cada um, sozinho, roda a luz.",
      "Está incorreta: rodam em sentidos opostos; no mesmo sentido, os efeitos somavam-se."
    ],
    "nursingApplication": "Muitos medicamentos são misturas racémicas. O ibuprofeno é um exemplo, embora o efeito anti-inflamatório se deva sobretudo ao enantiómero S."
  },
  {
    "id": 12065,
    "topicId": 12,
    "question": "Uma solução de um enantiómero puro roda a luz polarizada +14°. Nas mesmas condições, qual é a rotação do outro enantiómero?",
    "options": [
      "+14°",
      "0°",
      "−28°",
      "−14°"
    ],
    "correctIndex": 3,
    "explanation": "Dois enantiómeros, com a mesma concentração e nas mesmas condições, rodam a luz o mesmo ângulo em sentidos contrários.",
    "distractorAnalysis": [
      "Está incorreta: os enantiómeros rodam o mesmo ângulo, mas em sentidos opostos.",
      "Está incorreta: zero é o resultado de uma mistura em partes iguais ou de uma substância não quiral.",
      "Está incorreta: o ângulo tem o mesmo valor; não duplica."
    ],
    "nursingApplication": "Os antigos nomes da glicose (dextrose) e da frutose (levulose) vêm deste efeito: uma roda a luz para a direita, a outra para a esquerda."
  },
  {
    "id": 12066,
    "topicId": 12,
    "question": "Um estudante afirma: «A molécula é R, logo roda a luz para a direita (+).» O que está errado?",
    "options": [
      "R indica a rotação para a esquerda e S indica a rotação para a direita.",
      "R ou S indica a posição dos grupos, e não o sentido da rotação.",
      "R e S só se podem aplicar a açúcares e a aminoácidos.",
      "As moléculas R não rodam o plano da luz polarizada."
    ],
    "correctIndex": 1,
    "explanation": "R/S obtém-se por regras de prioridade aplicadas à estrutura. O sinal (+) ou (–) mede-se num polarímetro. Não há relação direta: o (R)-butan-2-ol é (–).",
    "distractorAnalysis": [
      "Está incorreta: nem R nem S indicam a rotação da luz.",
      "Está incorreta: aplicam-se a qualquer carbono quiral; D/L é que se usa sobretudo em açúcares e aminoácidos.",
      "Está incorreta: uma molécula R pura, sendo quiral, roda a luz, num sentido ou no outro."
    ],
    "nursingApplication": "No nome de um fármaco, «(S)» ou «es-» indica a estrutura do enantiómero, e não uma propriedade que se note no doente."
  },
  {
    "id": 12067,
    "topicId": 12,
    "question": "Para saber se um carbono é R ou S, orienta-se o grupo de menor prioridade para longe do observador. O carbono é R quando os outros três, por ordem decrescente de prioridade, seguem:",
    "options": [
      "o sentido dos ponteiros do relógio.",
      "o sentido contrário ao dos ponteiros do relógio.",
      "a ordem alfabética dos símbolos químicos.",
      "a direção em que a luz polarizada roda."
    ],
    "correctIndex": 0,
    "explanation": "R vem do latim «rectus» (direito) e corresponde ao sentido dos ponteiros do relógio. S vem de «sinister» (esquerdo) e corresponde ao sentido contrário.",
    "distractorAnalysis": [
      "Está incorreta: esse é o sentido da configuração S.",
      "Está incorreta: a prioridade depende do número atómico, e não do alfabeto.",
      "Está incorreta: a rotação da luz mede-se à parte e não entra nesta regra."
    ],
    "nursingApplication": "Esta regra permite escrever sem ambiguidade a estrutura de um fármaco, como o (S)-ibuprofeno."
  },
  {
    "id": 12068,
    "topicId": 12,
    "question": "Ao aplicar as regras R/S ao carbono 2 do ácido láctico, qual dos quatro grupos tem maior prioridade?",
    "options": [
      "–COOH",
      "–CH<sub>3</sub>",
      "–OH",
      "–H"
    ],
    "correctIndex": 2,
    "explanation": "Compara-se o número atómico do átomo ligado diretamente ao carbono quiral. O maior é o O do –OH. A ordem é –OH > –COOH > –CH<sub>3</sub> > –H.",
    "distractorAnalysis": [
      "Está incorreta: o átomo ligado ao carbono quiral é C (número atómico 6), menor do que o do O (8).",
      "Está incorreta: o átomo ligado é C, e os seus outros ligantes são só H; fica depois do –COOH.",
      "Está incorreta: o H tem o menor número atómico (1): é o grupo de menor prioridade."
    ],
    "nursingApplication": "O L-lactato, produzido pelo músculo em esforço intenso, corresponde à configuração S."
  },
  {
    "id": 12069,
    "topicId": 12,
    "question": "Na projeção de Fischer da glicose, o que indica a letra D?",
    "options": [
      "O –OH do carbono 5 está à direita.",
      "O –OH do carbono 1 está à direita.",
      "A molécula roda a luz para a direita.",
      "Todos os grupos –OH estão à direita."
    ],
    "correctIndex": 0,
    "explanation": "Nos açúcares, D ou L depende do carbono quiral mais afastado do –CHO. Na glicose, é o carbono 5: com o –OH à direita, o açúcar é D.",
    "distractorAnalysis": [
      "Está incorreta: o carbono 1 é o aldeído (–CHO) na forma aberta; não serve para distinguir D de L.",
      "Está incorreta: esse efeito indica-se por (+); a D-frutose, por exemplo, roda a luz para a esquerda.",
      "Está incorreta: na D-glicose, o –OH do carbono 3 está à esquerda."
    ],
    "nursingApplication": "As células humanas usam a D-glicose; a L-glicose tem sabor doce, mas quase não é aproveitada como fonte de energia."
  },
  {
    "id": 12070,
    "topicId": 12,
    "question": "Que formas predominam no corpo humano?",
    "options": [
      "D-aminoácidos e L-açúcares",
      "L-aminoácidos e L-açúcares",
      "L-aminoácidos e D-açúcares",
      "D-aminoácidos e D-açúcares"
    ],
    "correctIndex": 2,
    "explanation": "As proteínas são feitas com L-aminoácidos. Os açúcares mais importantes, como a glicose e a ribose, são da série D.",
    "distractorAnalysis": [
      "Está incorreta: está trocado: as proteínas usam a forma L e os açúcares são quase todos D.",
      "Está incorreta: os açúcares usados pelas células, como a glicose e a ribose, são D.",
      "Está incorreta: os ribossomas constroem as proteínas humanas com L-aminoácidos."
    ],
    "nursingApplication": "As soluções de nutrição parentérica fornecem estas formas: L-aminoácidos e D-glicose."
  },
  {
    "id": 12071,
    "topicId": 12,
    "question": "Que particularidade da parede das bactérias Gram-positivas explica que a vancomicina as ataque sem se ligar às proteínas humanas?",
    "options": [
      "A parede é feita de L-aminoácidos ligados a colesterol.",
      "A parede tem as mesmas proteínas da pele humana.",
      "A parede tem apenas L-glicose e nenhum aminoácido.",
      "A parede tem a sequência D-Ala–D-Ala."
    ],
    "correctIndex": 3,
    "explanation": "A vancomicina liga-se às duas D-alaninas terminais do precursor da parede e impede a sua construção. As proteínas humanas são feitas de L-aminoácidos e não têm esta sequência.",
    "distractorAnalysis": [
      "Está incorreta: a parede das bactérias é de peptidoglicano e não tem colesterol.",
      "Está incorreta: se fossem as mesmas, o antibiótico também se ligaria às nossas.",
      "Está incorreta: o peptidoglicano tem açúcares e pequenos péptidos."
    ],
    "nursingApplication": "A vancomicina intravenosa administra-se lentamente: uma perfusão rápida pode causar rubor e prurido na face, no pescoço e no tronco."
  },
  {
    "id": 12072,
    "topicId": 12,
    "question": "Porque é que, no caso da talidomida, dar só o enantiómero R não evitaria o risco para o feto?",
    "options": [
      "O enantiómero R não atravessa a placenta.",
      "No corpo, uma forma converte-se na outra.",
      "As duas formas têm massas diferentes.",
      "O enantiómero R deixa de ser quiral no sangue."
    ],
    "correctIndex": 1,
    "explanation": "Pensa-se que o efeito teratogénico se deve sobretudo à forma S. Como as duas formas se convertem uma na outra no organismo, administrar só a R não protege.",
    "distractorAnalysis": [
      "Está incorreta: se assim fosse, seria um motivo para o risco ser menor, e não igual.",
      "Está incorreta: os enantiómeros têm a mesma massa; isso não explica o risco.",
      "Está incorreta: continua a ter um carbono quiral; o que muda é a configuração."
    ],
    "nursingApplication": "A talidomida ainda se usa, por exemplo no mieloma múltiplo, com um programa rigoroso de prevenção da gravidez."
  },
  {
    "id": 12073,
    "topicId": 12,
    "question": "O escitalopram é o enantiómero S do citalopram, que é uma mistura racémica. O que significa isto?",
    "options": [
      "O citalopram contém apenas o enantiómero R.",
      "O escitalopram tem mais átomos do que o citalopram.",
      "O escitalopram é um isómero de função do citalopram.",
      "O citalopram contém os dois enantiómeros em partes iguais."
    ],
    "correctIndex": 3,
    "explanation": "Uma mistura racémica tem 50 % de cada enantiómero. O efeito antidepressivo do citalopram deve-se sobretudo à forma S, vendida isoladamente como escitalopram.",
    "distractorAnalysis": [
      "Está incorreta: uma mistura racémica tem R e S na mesma quantidade.",
      "Está incorreta: as moléculas têm a mesma fórmula; muda apenas a configuração.",
      "Está incorreta: os grupos funcionais são os mesmos; é um estereoisómero."
    ],
    "nursingApplication": "Os dois fármacos não têm as mesmas doses; trocar um pelo outro sem indicação do prescritor é um erro de medicação."
  },
  {
    "id": 12074,
    "topicId": 12,
    "question": "Na doença de Parkinson usa-se a levodopa (L-DOPA), e não a forma D. Qual é a razão bioquímica?",
    "options": [
      "A forma D é um composto com outra fórmula molecular.",
      "A forma L é a única que se dissolve na água.",
      "As proteínas do corpo reconhecem a forma L.",
      "A forma L não tem nenhum carbono quiral."
    ],
    "correctIndex": 2,
    "explanation": "O transportador que leva a levodopa para o cérebro e a enzima que a transforma em dopamina reconhecem L-aminoácidos. A forma D quase não é convertida.",
    "distractorAnalysis": [
      "Está incorreta: as formas D e L têm a mesma fórmula; são enantiómeros.",
      "Está incorreta: os enantiómeros têm a mesma solubilidade em água.",
      "Está incorreta: se não tivesse, não haveria formas L e D."
    ],
    "nursingApplication": "Uma refeição rica em proteínas pode reduzir a absorção da levodopa, porque os aminoácidos usam os mesmos transportadores."
  },
  {
    "id": 12075,
    "topicId": 12,
    "question": "O (R)-limoneno, abundante na casca da laranja, tem um cheiro cítrico, e o (S)-limoneno tem um cheiro diferente. O que mostra este exemplo?",
    "options": [
      "Os enantiómeros têm pontos de ebulição distintos.",
      "Os recetores do nariz distinguem enantiómeros.",
      "Os enantiómeros têm grupos funcionais diferentes.",
      "Os enantiómeros têm números de carbonos distintos."
    ],
    "correctIndex": 1,
    "explanation": "Os recetores olfativos são proteínas e, portanto, quirais. Cada enantiómero encaixa de forma diferente, e o cheiro percebido muda.",
    "distractorAnalysis": [
      "Está incorreta: têm o mesmo ponto de ebulição; não é isso que muda o cheiro.",
      "Está incorreta: têm os mesmos grupos, ligados pela mesma ordem.",
      "Está incorreta: têm exatamente os mesmos átomos."
    ],
    "nursingApplication": "O mesmo princípio explica porque dois enantiómeros de um medicamento podem ter efeitos diferentes nos recetores do corpo."
  },
  {
    "id": 12076,
    "topicId": 12,
    "question": "Quantos carbonos quirais tem o gliceraldeído, HOCH<sub>2</sub>–CH(OH)–CHO?",
    "options": [
      "Um",
      "Nenhum",
      "Dois",
      "Três"
    ],
    "correctIndex": 0,
    "explanation": "Só o carbono 2 tem quatro grupos diferentes. O gliceraldeído tem, por isso, dois enantiómeros: D e L.",
    "distractorAnalysis": [
      "Está incorreta: o carbono do meio está ligado a –H, –OH, –CHO e –CH<sub>2</sub>OH: quatro grupos diferentes.",
      "Está incorreta: o carbono do –CH<sub>2</sub>OH tem dois hidrogénios iguais.",
      "Está incorreta: o carbono do –CHO é sp<sup>2</sup> e o do –CH<sub>2</sub>OH tem dois H; nenhum deles é quiral."
    ],
    "nursingApplication": "O gliceraldeído-3-fosfato, que deriva deste açúcar, é um intermediário da glicólise, a via que fornece energia aos glóbulos vermelhos."
  },
  {
    "id": 12077,
    "topicId": 12,
    "question": "Um laboratório quer saber se uma amostra de um aminoácido é a forma L pura ou uma mistura racémica. Que medição permite distingui-las?",
    "options": [
      "A massa molar do composto",
      "A rotação da luz polarizada",
      "A percentagem de carbono",
      "O pH da amostra em água"
    ],
    "correctIndex": 1,
    "explanation": "A forma pura roda o plano da luz polarizada. A mistura racémica não o roda, porque os efeitos se anulam.",
    "distractorAnalysis": [
      "Está incorreta: é igual nas duas formas e na mistura.",
      "Está incorreta: os enantiómeros têm os mesmos átomos, na mesma proporção.",
      "Está incorreta: os enantiómeros têm a mesma acidez em água, que não é quiral."
    ],
    "nursingApplication": "Este controlo de qualidade é importante no fabrico de medicamentos vendidos como um único enantiómero, como o esomeprazol."
  },
  {
    "id": 12078,
    "topicId": 12,
    "question": "Um composto tem três carbonos quirais. Qual é o número máximo de estereoisómeros?",
    "options": [
      "6",
      "9",
      "3",
      "8"
    ],
    "correctIndex": 3,
    "explanation": "Cada carbono quiral pode ser R ou S. As combinações multiplicam-se: 2 × 2 × 2 = 8.",
    "solution": [
      "Dados: n = 3 carbonos quirais",
      "Fórmula: número máximo de estereoisómeros = 2<sup>n</sup>",
      "Substituição: 2<sup>3</sup> = 2 × 2 × 2",
      "Resultado: 8",
      "Conclusão: são, no máximo, quatro pares de enantiómeros."
    ],
    "distractorAnalysis": [
      "Está incorreta: resulta de multiplicar 2 × 3, em vez de calcular 2<sup>3</sup>.",
      "Está incorreta: resulta de calcular 3<sup>2</sup>, em vez de 2<sup>3</sup>.",
      "Está incorreta: é o número de carbonos quirais, e não o de combinações."
    ],
    "nursingApplication": "Produzir só um destes isómeros é difícil, o que ajuda a explicar o custo de alguns medicamentos com vários carbonos quirais."
  },
  {
    "id": 12079,
    "topicId": 12,
    "question": "Porque é que a molécula de água é angular (104,5°) e não linear?",
    "options": [
      "O oxigénio forma uma ligação dupla com cada H.",
      "Os dois hidrogénios atraem-se um ao outro.",
      "O oxigénio tem dois pares de eletrões não ligantes.",
      "O oxigénio tem hibridação do tipo sp."
    ],
    "correctIndex": 2,
    "explanation": "À volta do oxigénio há quatro pares de eletrões: dois das ligações O–H e dois não ligantes. Os pares não ligantes ocupam mais espaço e empurram as ligações, que ficam a 104,5°.",
    "distractorAnalysis": [
      "Está incorreta: as ligações O–H são simples; o hidrogénio só pode formar uma ligação.",
      "Está incorreta: os dois têm carga parcial positiva e, por isso, repelem-se.",
      "Está incorreta: com hibridação sp, a molécula seria linear."
    ],
    "nursingApplication": "É esta forma angular que torna a água polar e lhe permite dissolver sais e glicose, a base dos soros usados em clínica."
  },
  {
    "id": 12080,
    "topicId": 12,
    "question": "O CO<sub>2</sub> e a H<sub>2</sub>O têm ligações polares, mas só a água é uma molécula polar. Porquê?",
    "options": [
      "No CO<sub>2</sub>, linear, os efeitos das duas ligações anulam-se.",
      "No CO<sub>2</sub>, o carbono é mais eletronegativo do que o oxigénio.",
      "Na água, as ligações são iónicas e, no CO<sub>2</sub>, são covalentes.",
      "Na água, há três átomos e, no CO<sub>2</sub>, há apenas dois."
    ],
    "correctIndex": 0,
    "explanation": "O CO<sub>2</sub> é linear: os dois oxigénios puxam os eletrões em sentidos opostos e o efeito anula-se. A água é angular, e os efeitos somam-se: o lado do O fica δ– e o dos H fica δ+.",
    "distractorAnalysis": [
      "Está incorreta: o oxigénio é o mais eletronegativo dos dois.",
      "Está incorreta: nas duas moléculas, as ligações são covalentes.",
      "Está incorreta: as duas moléculas têm três átomos; o que muda é a forma."
    ],
    "nursingApplication": "Por ser apolar, o CO<sub>2</sub> passa facilmente do sangue para os alvéolos através das membranas celulares."
  },
  {
    "id": 12081,
    "topicId": 12,
    "question": "Com quantas moléculas vizinhas pode uma molécula de água formar pontes de hidrogénio, no máximo?",
    "options": [
      "2",
      "3",
      "4",
      "6"
    ],
    "correctIndex": 2,
    "explanation": "Cada molécula dá os seus dois hidrogénios e recebe duas pontes nos dois pares não ligantes do oxigénio: 2 + 2 = 4.",
    "distractorAnalysis": [
      "Está incorreta: contaram-se só os dois hidrogénios; o oxigénio também pode aceitar duas pontes.",
      "Está incorreta: corresponde ao número de átomos da molécula, e não ao de pontes possíveis.",
      "Está incorreta: o oxigénio só tem dois pares não ligantes e só há dois hidrogénios."
    ],
    "nursingApplication": "Esta rede de pontes explica porque a água aquece devagar, o que ajuda a manter estável a temperatura do corpo."
  },
  {
    "id": 12082,
    "topicId": 12,
    "question": "Entre que pares de grupos se pode formar uma ponte de hidrogénio?",
    "options": [
      "Um C–H e outro C–H",
      "Um C–H e um grupo –CH<sub>3</sub>",
      "Um Na<sup>+</sup> e um Cl<sup>−</sup>",
      "Um N–H e o O de um C=O"
    ],
    "correctIndex": 3,
    "explanation": "É preciso um H ligado a um átomo muito eletronegativo (O, N ou F) e outro átomo destes com um par de eletrões livre. O N–H fornece o H e o O do C=O recebe-o.",
    "distractorAnalysis": [
      "Está incorreta: o H ligado a C quase não tem carga parcial, e o carbono não tem pares não ligantes.",
      "Está incorreta: os dois grupos são apolares; entre eles só há interações de van der Waals.",
      "Está incorreta: esta é uma interação iónica entre cargas inteiras."
    ],
    "nursingApplication": "Estas pontes mantêm a forma da hemoglobina, da insulina e das outras proteínas do corpo."
  },
  {
    "id": 12083,
    "topicId": 12,
    "question": "Uma ponte de hidrogénio na água vale cerca de 20 kJ/mol, e a ligação O–H cerca de 460 kJ/mol. O que se conclui?",
    "options": [
      "Ao ferver, a água separa-se em hidrogénio e oxigénio gasosos.",
      "Ao ferver, a água separa-se em moléculas, e não em átomos.",
      "A ponte de hidrogénio é mais forte do que a ligação covalente.",
      "A ponte de hidrogénio não tem qualquer efeito na água."
    ],
    "correctIndex": 1,
    "explanation": "O calor da ebulição chega para vencer as pontes de hidrogénio entre moléculas, mas não para quebrar as ligações O–H. O vapor continua a ser H<sub>2</sub>O.",
    "distractorAnalysis": [
      "Está incorreta: isso exigiria quebrar as ligações O–H, muito mais fortes.",
      "Está incorreta: é cerca de 20 vezes mais fraca (460/20 = 23).",
      "Está incorreta: apesar de fraca, existe em grande número e explica o elevado ponto de ebulição."
    ],
    "nursingApplication": "O vapor de água de um humidificador de oxigénio é, portanto, a mesma substância que a água líquida do frasco."
  },
  {
    "id": 12084,
    "topicId": 12,
    "question": "Na dupla hélice de ADN, quantas pontes de hidrogénio unem cada par de bases?",
    "options": [
      "A=T tem duas e G≡C tem três.",
      "A=T tem três e G≡C tem duas.",
      "A=T e G≡C têm ambos duas.",
      "A=T e G≡C têm ambos três."
    ],
    "correctIndex": 0,
    "explanation": "A adenina e a timina unem-se por duas pontes de hidrogénio, e a guanina e a citosina por três. São fracas uma a uma, mas muitas em conjunto mantêm unidas as duas cadeias.",
    "distractorAnalysis": [
      "Está incorreta: está trocado: é o par G≡C que tem três.",
      "Está incorreta: o par G≡C tem mais uma ponte do que o par A=T.",
      "Está incorreta: o par A=T tem apenas duas."
    ],
    "nursingApplication": "Num teste de PCR, o calor separa as duas cadeias do ADN porque vence estas interações sem quebrar as ligações covalentes."
  },
  {
    "id": 12085,
    "topicId": 12,
    "question": "Dois fragmentos de ADN têm o mesmo tamanho. O fragmento X tem 60 % de G+C e o Y tem 40 %. Qual precisa de uma temperatura mais alta para as cadeias se separarem?",
    "options": [
      "O Y, porque tem mais pares A=T, com três pontes cada.",
      "O X, porque as suas cadeias estão unidas com mais força.",
      "O Y, porque os pares A=T são ligações covalentes.",
      "Os dois, porque a temperatura só depende do tamanho."
    ],
    "correctIndex": 1,
    "explanation": "O par G≡C tem três pontes de hidrogénio e empilha-se melhor com os pares vizinhos. Quanto mais G+C, mais calor é preciso para separar as cadeias.",
    "distractorAnalysis": [
      "Está incorreta: os pares A=T têm duas pontes, e não três.",
      "Está incorreta: as bases de um par unem-se por pontes de hidrogénio, e não por ligações covalentes.",
      "Está incorreta: o tamanho conta, mas a composição das bases também."
    ],
    "nursingApplication": "Os laboratórios têm isto em conta ao escolher as temperaturas de um teste de PCR para identificar um vírus ou uma bactéria."
  },
  {
    "id": 12086,
    "topicId": 12,
    "question": "Que pontes de hidrogénio mantêm a hélice α de uma proteína?",
    "options": [
      "Entre as cadeias laterais de dois aminoácidos ácidos vizinhos",
      "Entre o C–H de um aminoácido e o C–H de outro, na volta seguinte",
      "Entre as moléculas de água que ocupam o centro da hélice",
      "Entre o C=O de um aminoácido e o N–H de outro, quatro posições à frente"
    ],
    "correctIndex": 3,
    "explanation": "O oxigénio do C=O de cada aminoácido aceita o H do N–H que está quatro posições à frente. Estas pontes, paralelas ao eixo, estabilizam a hélice.",
    "distractorAnalysis": [
      "Está incorreta: as cadeias laterais ficam viradas para fora; a hélice mantém-se pelos grupos da cadeia principal.",
      "Está incorreta: o H ligado a carbono não forma pontes de hidrogénio deste tipo.",
      "Está incorreta: o interior da hélice está preenchido pela própria cadeia, e não por água."
    ],
    "nursingApplication": "A queratina do cabelo, das unhas e da camada externa da pele é formada sobretudo por hélices α."
  },
  {
    "id": 12087,
    "topicId": 12,
    "question": "A água (H<sub>2</sub>O) ferve a 100 °C e o sulfureto de hidrogénio (H<sub>2</sub>S) ferve a cerca de −60 °C, embora seja mais pesado. Qual é a explicação?",
    "options": [
      "A água tem ligações covalentes que se quebram ao ferver.",
      "A água tem maior massa molecular do que o H<sub>2</sub>S.",
      "A água forma pontes de hidrogénio muito mais fortes.",
      "A água é uma molécula apolar e o H<sub>2</sub>S é polar."
    ],
    "correctIndex": 2,
    "explanation": "O oxigénio é muito eletronegativo e as moléculas de água atraem-se fortemente. O enxofre é menos eletronegativo, e as atrações entre moléculas de H<sub>2</sub>S são muito mais fracas.",
    "distractorAnalysis": [
      "Está incorreta: na ebulição não se quebram ligações covalentes, apenas interações entre moléculas.",
      "Está incorreta: é o contrário: 18 na água e 34 no H<sub>2</sub>S.",
      "Está incorreta: a água é claramente polar, mais do que o H<sub>2</sub>S."
    ],
    "nursingApplication": "É por isso que a água é líquida à temperatura do corpo e pode circular no sangue e nas células."
  },
  {
    "id": 12088,
    "topicId": 12,
    "question": "A água tem um calor específico elevado. Qual é a consequência para o corpo humano?",
    "options": [
      "A temperatura corporal varia lentamente.",
      "A temperatura corporal iguala a do ambiente.",
      "O suor evapora sem absorver calor do corpo.",
      "O sangue congela a temperaturas mais altas."
    ],
    "correctIndex": 0,
    "explanation": "Calor específico elevado significa que é preciso muita energia para aquecer a água 1 °C. Como o corpo tem muita água, a sua temperatura resiste a mudanças bruscas.",
    "distractorAnalysis": [
      "Está incorreta: o elevado calor específico atrasa as mudanças de temperatura, em vez de as facilitar.",
      "Está incorreta: a evaporação absorve muito calor; e essa é outra propriedade, o calor de vaporização.",
      "Está incorreta: o ponto de congelação não depende do calor específico."
    ],
    "nursingApplication": "Uma pessoa imersa em água fria arrefece depressa, porque a água conduz o calor muito melhor do que o ar; é preciso retirá-la da água e secá-la."
  },
  {
    "id": 12089,
    "topicId": 12,
    "question": "Um utente perde 0,5 kg de água por evaporação do suor. Sabendo que cada grama retira cerca de 2,4 kJ, quanto calor saiu do corpo?",
    "options": [
      "Cerca de 1,2 kJ",
      "Cerca de 208 kJ",
      "Cerca de 1200 kJ",
      "Cerca de 120 kJ"
    ],
    "correctIndex": 2,
    "explanation": "O calor retirado é a massa evaporada multiplicada pelo calor de vaporização por grama.",
    "solution": [
      "Dados: m = 0,5 kg; calor de vaporização ≈ 2,4 kJ/g",
      "Conversão: 0,5 kg = 500 g",
      "Fórmula: calor = m × calor de vaporização",
      "Substituição: calor = 500 × 2,4",
      "Resultado: cerca de 1200 kJ"
    ],
    "distractorAnalysis": [
      "Está incorreta: multiplicou-se 0,5 por 2,4 sem converter os quilogramas em gramas.",
      "Está incorreta: dividiu-se 500 por 2,4, em vez de multiplicar.",
      "Está incorreta: converteu-se 0,5 kg em 50 g, em vez de 500 g."
    ],
    "nursingApplication": "Numa pessoa com febre que transpira muito, é preciso repor a água perdida e vigiar sinais de desidratação."
  },
  {
    "id": 12090,
    "topicId": 12,
    "question": "Porque é que o gelo flutua na água líquida?",
    "options": [
      "No gelo, as moléculas ficam mais próximas.",
      "No gelo, as moléculas perdem os hidrogénios.",
      "No gelo, deixam de existir pontes de hidrogénio.",
      "No gelo, as moléculas ficam mais afastadas."
    ],
    "correctIndex": 3,
    "explanation": "No gelo, as quatro pontes de hidrogénio de cada molécula criam uma rede aberta, com espaços vazios. A mesma massa ocupa mais volume, por isso o gelo é menos denso.",
    "distractorAnalysis": [
      "Está incorreta: se assim fosse, o gelo seria mais denso e ia ao fundo.",
      "Está incorreta: a composição não muda: o gelo continua a ser H<sub>2</sub>O.",
      "Está incorreta: é no gelo que cada molécula forma as quatro pontes, em posições fixas."
    ],
    "nursingApplication": "A água expande-se ao congelar: um frasco de soro que tenha congelado pode ter fissuras e não deve ser usado."
  },
  {
    "id": 12091,
    "topicId": 12,
    "question": "Nos alvéolos, uma camada fina de água tende a fazê-los fechar. O que faz o surfactante pulmonar?",
    "options": [
      "Diminui a tensão superficial da água.",
      "Aumenta a tensão superficial da água.",
      "Seca a camada de água dos alvéolos.",
      "Transporta o oxigénio até ao sangue."
    ],
    "correctIndex": 0,
    "explanation": "As moléculas de água à superfície atraem-se por pontes de hidrogénio e puxam o alvéolo para dentro. O surfactante, com fosfolípidos, coloca-se entre elas e enfraquece essa atração.",
    "distractorAnalysis": [
      "Está incorreta: isso tornaria mais fácil o colapso dos alvéolos.",
      "Está incorreta: a camada continua a existir; o que muda é a força entre as moléculas à superfície.",
      "Está incorreta: o oxigénio passa por difusão; no sangue, é transportado pela hemoglobina."
    ],
    "nursingApplication": "Os prematuros podem não ter surfactante suficiente e desenvolver dificuldade respiratória; o tratamento pode incluir surfactante dado pela traqueia."
  },
  {
    "id": 12092,
    "topicId": 12,
    "question": "Qual é a diferença entre água pura e a água mineral que se bebe?",
    "options": [
      "A mineral tem outra fórmula química.",
      "A mineral tem iões dissolvidos.",
      "A pura contém apenas hidrogénio.",
      "A pura contém mais sais minerais."
    ],
    "correctIndex": 1,
    "explanation": "A água natural é uma mistura: contém iões como Ca<sup>2+</sup>, Mg<sup>2+</sup>, Na<sup>+</sup> e HCO<sub>3</sub><sup>−</sup>, além de gases. A água pura é uma única substância, H<sub>2</sub>O.",
    "distractorAnalysis": [
      "Está incorreta: as moléculas de água são H<sub>2</sub>O nos dois casos.",
      "Está incorreta: a água pura é formada por moléculas de H<sub>2</sub>O.",
      "Está incorreta: a água pura não tem sais; é a mineral que os tem."
    ],
    "nursingApplication": "Em pessoas com restrição de sódio, pode ser útil verificar no rótulo o teor de sódio da água engarrafada."
  },
  {
    "id": 12093,
    "topicId": 12,
    "question": "Numa ponte de hidrogénio, em que disposição dos três átomos (O–H···O) é maior a força?",
    "options": [
      "Em ângulo de 90°",
      "Em ângulo de 104,5°",
      "Em qualquer ângulo",
      "Em linha reta"
    ],
    "correctIndex": 3,
    "explanation": "A ponte é mais forte quando o H aponta diretamente para o par de eletrões do outro átomo. Por isso se diz que é direcional.",
    "distractorAnalysis": [
      "Está incorreta: a ponte fica muito mais fraca quando o H não aponta para o outro oxigénio.",
      "Está incorreta: esse é o ângulo H–O–H dentro da molécula de água.",
      "Está incorreta: a ponte de hidrogénio é direcional: a força depende do alinhamento."
    ],
    "nursingApplication": "Esta exigência de alinhamento ajuda cada fármaco a encaixar num recetor específico e não noutros."
  },
  {
    "id": 12094,
    "topicId": 12,
    "question": "Cada ponte de hidrogénio da água líquida dura apenas alguns picossegundos (10<sup>–12</sup> s). Porque é que, mesmo assim, a água é coesa?",
    "options": [
      "As pontes que se quebram tornam-se covalentes.",
      "As moléculas de água ficam paradas no líquido.",
      "Quando uma ponte se quebra, logo se forma outra.",
      "Apenas as moléculas da superfície têm pontes."
    ],
    "correctIndex": 2,
    "explanation": "As pontes quebram-se e refazem-se sem parar. Em cada instante, há um número enorme de pontes formadas, e é o conjunto que mantém as moléculas juntas.",
    "distractorAnalysis": [
      "Está incorreta: as pontes de hidrogénio não passam a ligações covalentes.",
      "Está incorreta: no líquido, as moléculas movem-se e trocam de vizinhas constantemente.",
      "Está incorreta: as pontes formam-se em todo o volume do líquido."
    ],
    "nursingApplication": "Esta combinação de coesão e mobilidade permite ao sangue, que é sobretudo água, fluir pelos vasos sem perder a continuidade."
  },
  {
    "id": 12095,
    "topicId": 12,
    "question": "Porque é que a queimadura por vapor de água a 100 °C pode ser mais grave do que a causada pela mesma massa de água líquida a 100 °C?",
    "options": [
      "O vapor, ao tocar na pele, atinge uma temperatura superior a 100 °C.",
      "O vapor, ao condensar na pele, liberta muito calor.",
      "O vapor, ao condensar na pele, absorve calor dos tecidos.",
      "O vapor, ao tocar na pele, separa-se em hidrogénio e oxigénio."
    ],
    "correctIndex": 1,
    "explanation": "Para evaporar, a água absorve muito calor. Ao condensar, devolve-o. O vapor cede primeiro este calor e só depois arrefece como água líquida.",
    "distractorAnalysis": [
      "Está incorreta: os dois estão à mesma temperatura; a diferença está no calor libertado.",
      "Está incorreta: é a evaporação que absorve calor; a condensação liberta-o.",
      "Está incorreta: as moléculas de água não se decompõem a esta temperatura."
    ],
    "nursingApplication": "Ao abrir uma autoclave ou um recipiente com água a ferver, devem afastar-se a face e as mãos da saída do vapor."
  },
  {
    "id": 12096,
    "topicId": 12,
    "question": "O amoníaco (NH<sub>3</sub>) e a água formam pontes de hidrogénio entre si. O que tem o azoto que o permite?",
    "options": [
      "É eletronegativo e tem um par de eletrões livre.",
      "É um metal e liberta eletrões para a água.",
      "É um átomo sem nenhum eletrão de valência.",
      "É pouco eletronegativo e cede protões à água."
    ],
    "correctIndex": 0,
    "explanation": "O azoto atrai os eletrões das ligações N–H, e os H ficam com carga parcial positiva. O seu par livre pode aceitar um H da água. As duas moléculas podem dar e receber pontes.",
    "distractorAnalysis": [
      "Está incorreta: o azoto não é um metal.",
      "Está incorreta: o azoto tem cinco eletrões de valência.",
      "Está incorreta: o azoto é bastante eletronegativo e o NH<sub>3</sub>, em água, aceita H<sup>+</sup>."
    ],
    "nursingApplication": "O amoníaco é muito solúvel em água. No fígado, é transformado em ureia, menos tóxica; se o fígado falhar, acumula-se no sangue."
  },
  {
    "id": 12097,
    "topicId": 12,
    "question": "Porque é que a água sobe sozinha num tubo de vidro muito fino, como o capilar usado para recolher sangue?",
    "options": [
      "As moléculas de água são repelidas pela superfície do vidro.",
      "As moléculas de água reagem com o vidro e formam um gás.",
      "As moléculas são atraídas pelo vidro e umas pelas outras.",
      "As moléculas perdem as suas pontes de hidrogénio no tubo."
    ],
    "correctIndex": 2,
    "explanation": "A água forma pontes de hidrogénio com o vidro (adesão), o que a faz subir pelas paredes. As pontes entre moléculas de água (coesão) puxam as restantes.",
    "distractorAnalysis": [
      "Está incorreta: se fossem repelidas, o nível dentro do tubo descia.",
      "Está incorreta: não há reação química; trata-se de atração entre moléculas.",
      "Está incorreta: são estas pontes que permitem às moléculas puxar as seguintes."
    ],
    "nursingApplication": "Na glicemia capilar, a gota de sangue entra sozinha no canal da tira por este efeito: basta encostá-la."
  },
  {
    "id": 12098,
    "topicId": 12,
    "question": "Qual destas moléculas, com tamanhos parecidos, tem o ponto de ebulição mais alto?",
    "options": [
      "CH<sub>3</sub>–CH<sub>2</sub>–OH",
      "CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>3</sub>",
      "CH<sub>3</sub>–O–CH<sub>3</sub>",
      "CH<sub>3</sub>–CHO"
    ],
    "correctIndex": 0,
    "explanation": "O etanol tem um H ligado ao O e forma pontes de hidrogénio entre as suas moléculas. É preciso mais calor para as separar: ferve a 78 °C. As outras três são gases ou fervem a cerca de 20 °C.",
    "distractorAnalysis": [
      "Está incorreta: é apolar; as moléculas só se atraem por forças de London, fracas.",
      "Está incorreta: é polar, mas nenhum H está ligado ao O; não forma pontes de hidrogénio entre as suas moléculas.",
      "Está incorreta: é polar, mas os seus H estão ligados a carbono; não forma pontes de hidrogénio entre as suas moléculas."
    ],
    "nursingApplication": "O etanol é, por isso, líquido à temperatura ambiente e pode usar-se em soluções para desinfetar as mãos."
  },
  {
    "id": 12099,
    "topicId": 12,
    "question": "Quando o NaCl se dissolve em água, como se orientam as moléculas de água à volta dos iões?",
    "options": [
      "O oxigénio aponta para o Cl<sup>−</sup> e os hidrogénios para o Na<sup>+</sup>.",
      "O oxigénio aponta para o Na<sup>+</sup> e os hidrogénios para o Cl<sup>−</sup>.",
      "O oxigénio aponta para os dois iões, sem distinção.",
      "As moléculas não se orientam, porque são apolares."
    ],
    "correctIndex": 1,
    "explanation": "Cargas opostas atraem-se. O oxigénio (δ–) vira-se para o catião Na<sup>+</sup>, e os hidrogénios (δ+) para o anião Cl<sup>−</sup>. Esta camada de água chama-se camada de hidratação.",
    "distractorAnalysis": [
      "Está incorreta: está trocado: o O (δ–) seria repelido pelo Cl<sup>−</sup>, também negativo.",
      "Está incorreta: o O tem carga parcial negativa e só é atraído pelo ião positivo.",
      "Está incorreta: a água é polar, e é por isso que rodeia os iões."
    ],
    "nursingApplication": "No soro fisiológico, os iões Na<sup>+</sup> e Cl<sup>−</sup> estão separados e hidratados, prontos para se distribuírem no sangue e entre as células."
  },
  {
    "id": 12100,
    "topicId": 12,
    "question": "Qual é a diferença entre dissociação e ionização em água?",
    "options": [
      "Na dissociação, os iões formam-se; na ionização, já existiam.",
      "A dissociação ocorre nos ácidos e a ionização ocorre nos sais.",
      "A dissociação é uma mudança de cor e a ionização, de cheiro.",
      "Na dissociação, os iões já existiam; na ionização, formam-se."
    ],
    "correctIndex": 3,
    "explanation": "O NaCl é feito de iões, que a água apenas separa: dissociação. O HCl é uma molécula que reage com a água e origina H<sub>3</sub>O<sup>+</sup> e Cl<sup>−</sup>: ionização.",
    "distractorAnalysis": [
      "Está incorreta: está trocado: no NaCl sólido, os iões já existem; no HCl, só se formam na água.",
      "Está incorreta: é o contrário: os sais dissociam-se e os ácidos moleculares ionizam-se.",
      "Está incorreta: nenhum dos termos se refere à cor ou ao cheiro."
    ],
    "nursingApplication": "Os dois processos dão iões em solução: são os eletrólitos que se medem no ionograma."
  },
  {
    "id": 12101,
    "topicId": 12,
    "question": "A glicose dissolve-se bem em água, mas a solução quase não conduz corrente elétrica. Porquê?",
    "options": [
      "As moléculas não chegam a dissolver-se na água.",
      "As moléculas separam-se em átomos de carbono.",
      "As moléculas dissolvem-se inteiras, sem formar iões.",
      "As moléculas são apolares e flutuam na água."
    ],
    "correctIndex": 2,
    "explanation": "Os grupos –OH da glicose formam pontes de hidrogénio com a água. A molécula fica rodeada de água, mas não se divide em iões, que são os que transportam a corrente.",
    "distractorAnalysis": [
      "Está incorreta: dissolvem-se bem: formam pontes de hidrogénio com a água pelos seus grupos –OH.",
      "Está incorreta: as ligações covalentes da glicose não se quebram ao dissolver.",
      "Está incorreta: a glicose tem vários –OH e é polar."
    ],
    "nursingApplication": "Por isso, uma solução de glicose a 5 % não fornece eletrólitos: se for preciso sódio ou potássio, tem de ser acrescentado ou dado à parte."
  },
  {
    "id": 12102,
    "topicId": 12,
    "question": "O propofol é quase insolúvel em água. Como é possível administrá-lo na veia?",
    "options": [
      "Em gotículas de gordura dispersas em água (emulsão)",
      "Dissolvido em água destilada, sem mais componentes",
      "Em pequenos cristais sólidos, suspensos em água",
      "Convertido em gás e misturado com o oxigénio"
    ],
    "correctIndex": 0,
    "explanation": "O propofol é hidrofóbico e dissolve-se em óleo. Na emulsão, o óleo está dividido em gotículas muito pequenas, estabilizadas por fosfolípidos. Isto dá-lhe o aspeto branco e leitoso.",
    "distractorAnalysis": [
      "Está incorreta: não se dissolve em água, e a água destilada na veia causa hemólise.",
      "Está incorreta: partículas sólidas na veia podem bloquear capilares; não é assim que se apresenta.",
      "Está incorreta: os anestésicos inalados existem, mas o propofol é dado por via intravenosa."
    ],
    "nursingApplication": "Os lípidos da emulsão favorecem o crescimento de bactérias: exige-se técnica assética e respeito pelo prazo após a abertura."
  },
  {
    "id": 12103,
    "topicId": 12,
    "question": "O que é uma molécula anfipática?",
    "options": [
      "Uma molécula que pode atuar como ácido e como base",
      "Uma molécula com uma parte polar e outra apolar",
      "Uma molécula com o mesmo número de cargas + e –",
      "Uma molécula que existe em duas formas espelhadas"
    ],
    "correctIndex": 1,
    "explanation": "As moléculas anfipáticas têm uma região que se dá bem com a água (hidrofílica) e outra que a evita (hidrofóbica). Os fosfolípidos e os sabões são exemplos.",
    "distractorAnalysis": [
      "Está incorreta: essa é uma molécula anfotérica (anfiprótica), como a água.",
      "Está incorreta: isso descreve uma molécula com carga total nula, e não uma anfipática.",
      "Está incorreta: essa é a noção de enantiómeros."
    ],
    "nursingApplication": "Ao lavar as mãos, as moléculas do sabão rodeiam a gordura e a sujidade e permitem que a água as arraste."
  },
  {
    "id": 12104,
    "topicId": 12,
    "question": "Em água, os fosfolípidos formam uma bicamada. Como se dispõem as moléculas?",
    "options": [
      "Caudas viradas para a água e cabeças para o interior",
      "Cabeças e caudas misturadas, sem ordem definida",
      "Cabeças e caudas unidas por ligações covalentes",
      "Cabeças viradas para a água e caudas para o interior"
    ],
    "correctIndex": 3,
    "explanation": "As cabeças, polares, interagem com a água dos dois lados. As caudas, apolares, juntam-se no meio, longe da água. É a estrutura de base das membranas celulares.",
    "distractorAnalysis": [
      "Está incorreta: as caudas são hidrofóbicas e evitam o contacto com a água.",
      "Está incorreta: a separação entre partes polares e apolares cria uma organização bem definida.",
      "Está incorreta: as moléculas vizinhas mantêm-se juntas por interações fracas, e não covalentes."
    ],
    "nursingApplication": "Os lipossomas, pequenas esferas com esta bicamada, usam-se para transportar fármacos, como algumas formas de anfotericina B."
  },
  {
    "id": 12105,
    "topicId": 12,
    "question": "Porque é que o colesterol, apesar de ter um grupo –OH, é quase insolúvel no sangue?",
    "options": [
      "A maior parte da molécula é apolar.",
      "O grupo –OH é hidrofóbico.",
      "A molécula tem carga negativa.",
      "O sangue não contém água livre."
    ],
    "correctIndex": 0,
    "explanation": "Um só grupo –OH não compensa quatro anéis e uma cadeia de carbonos apolares. Por isso, o colesterol viaja no sangue dentro de lipoproteínas, como a LDL e a HDL.",
    "distractorAnalysis": [
      "Está incorreta: o –OH é polar e hidrofílico, mas é uma parte muito pequena da molécula.",
      "Está incorreta: o colesterol não tem carga; e uma carga tornaria a molécula mais solúvel.",
      "Está incorreta: o plasma é formado por cerca de 90 % de água."
    ],
    "nursingApplication": "O perfil lipídico pedido nas análises mede o colesterol total e o que é transportado por estas partículas."
  },
  {
    "id": 12106,
    "topicId": 12,
    "question": "Os sais biliares são anfipáticos. Que função têm na digestão das gorduras?",
    "options": [
      "Quebram as ligações éster dos triglicéridos.",
      "Transformam a gordura em glicose no intestino.",
      "Neutralizam o ácido que vem do estômago.",
      "Dividem a gordura em gotículas pequenas."
    ],
    "correctIndex": 3,
    "explanation": "A parte apolar liga-se à gordura e a parte polar fica virada para a água. A gordura fica dispersa, com maior superfície para a ação das lipases, e os produtos são transportados em micelas.",
    "distractorAnalysis": [
      "Está incorreta: quem faz a hidrólise são as lipases; os sais biliares não são enzimas.",
      "Está incorreta: os sais biliares não transformam a gordura noutro tipo de molécula.",
      "Está incorreta: essa função cabe sobretudo ao bicarbonato do pâncreas."
    ],
    "nursingApplication": "Se a bílis não chega ao intestino, as fezes ficam claras e gordurosas e pode faltar vitamina K, que é absorvida com as gorduras."
  },
  {
    "id": 12107,
    "topicId": 12,
    "question": "Numa micela de detergente em água, o que fica no centro?",
    "options": [
      "As cabeças polares e os iões",
      "As caudas apolares e a gordura",
      "As moléculas de água livres",
      "As cabeças e as caudas alternadas"
    ],
    "correctIndex": 1,
    "explanation": "As caudas apolares juntam-se no interior, longe da água, e envolvem a gordura. As cabeças polares ficam no exterior e mantêm a micela dispersa na água.",
    "distractorAnalysis": [
      "Está incorreta: as cabeças ficam à superfície, em contacto com a água.",
      "Está incorreta: o centro da micela é hidrofóbico e exclui a água.",
      "Está incorreta: as duas partes ficam separadas: cabeças fora, caudas dentro."
    ],
    "nursingApplication": "Os detergentes enzimáticos usados na lavagem de instrumentos cirúrgicos juntam este efeito ao de enzimas que degradam proteínas e gorduras."
  },
  {
    "id": 12108,
    "topicId": 12,
    "question": "O que acontece numa reação de hidrólise?",
    "options": [
      "Forma-se uma ligação e liberta-se água.",
      "A água evapora e o soluto fica seco.",
      "A água quebra uma ligação.",
      "A água apenas separa iões de um sal."
    ],
    "correctIndex": 2,
    "explanation": "Na hidrólise, uma molécula de água reage com outra molécula e quebra uma ligação covalente. O –H e o –OH da água ficam nos dois produtos.",
    "distractorAnalysis": [
      "Está incorreta: esta é a reação inversa, a condensação.",
      "Está incorreta: isso é uma mudança de estado, e não uma reação de hidrólise.",
      "Está incorreta: isso é a dissociação; na hidrólise quebra-se uma ligação covalente."
    ],
    "nursingApplication": "A digestão é uma sequência de hidrólises: o amido dá glicose e as proteínas dão aminoácidos, que o intestino absorve."
  },
  {
    "id": 12109,
    "topicId": 12,
    "question": "Dois aminoácidos unem-se por uma ligação peptídica. Que molécula pequena se liberta?",
    "options": [
      "H<sub>2</sub>O",
      "CO<sub>2</sub>",
      "NH<sub>3</sub>",
      "O<sub>2</sub>"
    ],
    "correctIndex": 0,
    "explanation": "O –COOH de um aminoácido e o –NH<sub>2</sub> do outro reagem e forma-se –CO–NH–. O –OH de um e um H do outro saem como água: é uma condensação.",
    "distractorAnalysis": [
      "Está incorreta: liberta-se quando um ácido perde o grupo carboxilo, o que não acontece aqui.",
      "Está incorreta: o grupo amina fica incorporado na ligação peptídica; não se liberta.",
      "Está incorreta: esta reação não produz oxigénio."
    ],
    "nursingApplication": "Para cicatrizar uma ferida, o corpo precisa de aminoácidos para fazer novas proteínas; daí a importância de uma ingestão proteica adequada."
  },
  {
    "id": 12110,
    "topicId": 12,
    "question": "Um péptido tem 5 aminoácidos ligados em cadeia linear. Quantas moléculas de água são precisas para o hidrolisar por completo?",
    "options": [
      "5",
      "4",
      "6",
      "10"
    ],
    "correctIndex": 1,
    "explanation": "Cada ligação peptídica precisa de uma molécula de água. Numa cadeia linear, o número de ligações é o número de aminoácidos menos um.",
    "solution": [
      "Dados: 5 aminoácidos em cadeia linear",
      "Fórmula: número de ligações = número de aminoácidos − 1",
      "Substituição: 5 − 1 = 4 ligações; 1 molécula de água por ligação",
      "Resultado: 4"
    ],
    "distractorAnalysis": [
      "Está incorreta: é o número de aminoácidos; entre 5 aminoácidos há só 4 ligações.",
      "Está incorreta: seria o número de ligações de uma cadeia com sete aminoácidos.",
      "Está incorreta: cada ligação gasta uma molécula de água, e não duas por aminoácido."
    ],
    "nursingApplication": "No estômago e no intestino, as proteases fazem estas hidrólises; algumas fórmulas entéricas já trazem as proteínas parcialmente hidrolisadas."
  },
  {
    "id": 12111,
    "topicId": 12,
    "question": "Que enzima inicia a hidrólise do amido na boca?",
    "options": [
      "Lipase",
      "Lactase",
      "Amílase",
      "Pepsina"
    ],
    "correctIndex": 2,
    "explanation": "A amílase da saliva quebra ligações do amido e forma cadeias mais curtas, como a maltose. A digestão continua no intestino com a amílase do pâncreas.",
    "distractorAnalysis": [
      "Está incorreta: as lipases hidrolisam gorduras.",
      "Está incorreta: a lactase hidrolisa a lactose, no intestino delgado.",
      "Está incorreta: a pepsina hidrolisa proteínas, no estômago."
    ],
    "nursingApplication": "Um valor de amílase ou de lipase muito elevado no sangue, com dor abdominal intensa, sugere pancreatite aguda."
  },
  {
    "id": 12112,
    "topicId": 12,
    "question": "Que produtos resultam da hidrólise da lactose?",
    "options": [
      "Glicose e frutose",
      "Duas moléculas de glicose",
      "Galactose e frutose",
      "Glicose e galactose"
    ],
    "correctIndex": 3,
    "explanation": "A lactose é um dissacárido. A lactase usa uma molécula de água para a separar em glicose e galactose, que são depois absorvidas.",
    "distractorAnalysis": [
      "Está incorreta: são os produtos da sacarose, o açúcar de mesa.",
      "Está incorreta: são os produtos da maltose.",
      "Está incorreta: a lactose não contém frutose."
    ],
    "nursingApplication": "Os leites «sem lactose» são tratados com lactase; continuam a ter glicose e galactose, o que importa na contagem de hidratos de carbono."
  },
  {
    "id": 12113,
    "topicId": 12,
    "question": "Uma pessoa com intolerância à lactose bebe leite e tem gases e diarreia. O que explica a diarreia?",
    "options": [
      "A lactose não digerida entra no sangue sem alteração.",
      "As proteínas do leite provocam uma reação alérgica.",
      "A lactose não digerida retém água no intestino.",
      "A lactose digerida em excesso acidifica o estômago."
    ],
    "correctIndex": 2,
    "explanation": "Falta lactase, e a lactose segue até ao cólon. Atrai água por osmose (diarreia), e as bactérias fermentam-na, produzindo gases.",
    "distractorAnalysis": [
      "Está incorreta: sem ser hidrolisada, a lactose quase não é absorvida; fica no intestino.",
      "Está incorreta: essa é a alergia às proteínas do leite, um problema diferente.",
      "Está incorreta: o problema é a falta de digestão, e no intestino, não no estômago."
    ],
    "nursingApplication": "Na colheita de dados, perguntar que alimentos precedem os sintomas ajuda a distinguir a intolerância à lactose de uma alergia ao leite."
  },
  {
    "id": 12114,
    "topicId": 12,
    "question": "Dois adultos têm ambos 70 kg. O adulto A tem muito mais massa gorda do que o B. Em qual é menor a percentagem de água corporal?",
    "options": [
      "No A, porque a gordura retém água nas células.",
      "No B, porque o músculo tem pouca água.",
      "É igual, porque ambos têm a mesma massa.",
      "No A, porque o tecido adiposo tem pouca água."
    ],
    "correctIndex": 3,
    "explanation": "O tecido adiposo tem muito menos água do que o músculo. Com a mesma massa total, quem tem mais gordura tem menor percentagem de água.",
    "distractorAnalysis": [
      "Está incorreta: o tecido adiposo contém pouca água; não a acumula.",
      "Está incorreta: o músculo é rico em água: cerca de três quartos da sua massa.",
      "Está incorreta: a percentagem de água depende da composição do corpo, e não só da massa."
    ],
    "nursingApplication": "As pessoas idosas também têm menos água corporal e desidratam com mais facilidade; oferecer líquidos com regularidade ajuda a preveni-lo."
  },
  {
    "id": 12115,
    "topicId": 12,
    "question": "Um adulto de 60 kg tem cerca de 60 % de água corporal. Que volume de água está dentro das células (cerca de 2/3 do total)?",
    "options": [
      "Cerca de 24 L",
      "Cerca de 36 L",
      "Cerca de 12 L",
      "Cerca de 40 L"
    ],
    "correctIndex": 0,
    "explanation": "Calcula-se primeiro a água total e depois a parte intracelular. Usa-se 1 kg de água ≈ 1 L.",
    "solution": [
      "Dados: m = 60 kg; água = 60 %; parte intracelular ≈ 2/3",
      "Fórmula: água total = m × 0,60; água intracelular = água total × 2/3",
      "Substituição: 60 × 0,60 = 36 L; 36 × 2/3 = 24 L",
      "Resultado: cerca de 24 L"
    ],
    "distractorAnalysis": [
      "Está incorreta: é a água total; falta calcular os dois terços.",
      "Está incorreta: é a água fora das células, cerca de um terço do total.",
      "Está incorreta: calculou-se dois terços da massa corporal, e não da água total."
    ],
    "nursingApplication": "Saber como a água se distribui ajuda a perceber para onde vai o soro administrado: o soro fisiológico fica quase todo fora das células."
  },
  {
    "id": 12116,
    "topicId": 12,
    "question": "Um utente com insuficiência cardíaca em tratamento com diurético pesa hoje menos 2 kg do que há dois dias. O que indica esta perda rápida de peso?",
    "options": [
      "Perdeu cerca de 2 kg de gordura.",
      "Perdeu cerca de 2 L de líquido.",
      "Perdeu cerca de 0,2 L de líquido.",
      "Perdeu cerca de 2 kg de músculo."
    ],
    "correctIndex": 1,
    "explanation": "As variações de peso em um ou dois dias devem-se sobretudo à água. Como 1 L de água tem cerca de 1 kg, 2 kg correspondem a cerca de 2 L.",
    "distractorAnalysis": [
      "Está incorreta: perder 2 kg de gordura exige um défice calórico enorme, impossível em dois dias.",
      "Está incorreta: 1 L de água tem a massa de cerca de 1 kg; 2 kg correspondem a 2 L.",
      "Está incorreta: a perda de músculo é lenta; em dois dias não chega a este valor."
    ],
    "nursingApplication": "O peso diário, à mesma hora, na mesma balança e com roupa semelhante, é uma forma simples de vigiar o balanço hídrico."
  },
  {
    "id": 12117,
    "topicId": 12,
    "question": "Na osmose, que movimento ocorre através da membrana?",
    "options": [
      "A água vai para o lado com menos soluto.",
      "O soluto vai para o lado com mais água.",
      "O soluto e a água vão em sentidos iguais.",
      "A água vai para o lado com mais soluto."
    ],
    "correctIndex": 3,
    "explanation": "A membrana deixa passar a água, mas não o soluto. A água move-se do meio mais diluído para o mais concentrado, até se atingir o equilíbrio.",
    "distractorAnalysis": [
      "Está incorreta: é o contrário: do lado com menos soluto há mais água livre, que sai para o outro lado.",
      "Está incorreta: na osmose, a membrana não deixa passar o soluto; é a água que se move.",
      "Está incorreta: o soluto que não atravessa a membrana fica do seu lado."
    ],
    "nursingApplication": "É por osmose que os rins recuperam a maior parte da água filtrada, ajustando a concentração da urina."
  },
  {
    "id": 12118,
    "topicId": 12,
    "question": "Colocam-se glóbulos vermelhos numa solução hipotónica. O que acontece?",
    "options": [
      "Entra água, incham e podem rebentar.",
      "Sai água, encolhem e ficam enrugados.",
      "Entra sal, incham e podem rebentar.",
      "Não há movimento de água e mantêm a forma."
    ],
    "correctIndex": 0,
    "explanation": "Numa solução hipotónica, há menos soluto fora do que dentro. A água entra por osmose, a célula incha e pode rebentar: é a hemólise.",
    "distractorAnalysis": [
      "Está incorreta: isto acontece numa solução hipertónica.",
      "Está incorreta: os iões quase não atravessam a membrana por si; é a água que entra.",
      "Está incorreta: há mais soluto dentro da célula do que fora, por isso a água entra."
    ],
    "nursingApplication": "É por este motivo que não se administra água destilada diretamente na veia, sem lhe juntar um soluto."
  },
  {
    "id": 12119,
    "topicId": 12,
    "question": "Porque é que os glóbulos vermelhos mantêm a forma em NaCl a 0,9 %?",
    "options": [
      "O NaCl entra livremente nas células e enche-as.",
      "A membrana dos glóbulos não deixa passar água.",
      "A concentração efetiva de soluto é igual dentro e fora.",
      "A solução tem menos soluto do que o interior da célula."
    ],
    "correctIndex": 2,
    "explanation": "O NaCl a 0,9 % é isotónico. A água entra e sai à mesma velocidade e o volume da célula não muda.",
    "distractorAnalysis": [
      "Está incorreta: a membrana não deixa entrar livremente o Na<sup>+</sup>; se entrasse, a célula inchava.",
      "Está incorreta: a água atravessa facilmente a membrana, sobretudo por aquaporinas.",
      "Está incorreta: essa seria uma solução hipotónica, e a célula inchava."
    ],
    "nursingApplication": "O soro fisiológico serve, por isso, para lavar feridas e para diluir muitos medicamentos sem lesar as células."
  },
  {
    "id": 12120,
    "topicId": 12,
    "question": "Uma solução de NaCl a 0,9 % tem 9 g de NaCl por litro. Qual é a sua osmolaridade? (M = 58,5 g/mol; cada NaCl dá 2 iões)",
    "options": [
      "Cerca de 154 mOsm/L",
      "Cerca de 308 mOsm/L",
      "Cerca de 616 mOsm/L",
      "Cerca de 527 mOsm/L"
    ],
    "correctIndex": 1,
    "explanation": "A osmolaridade conta todas as partículas dissolvidas. Cada NaCl separa-se em Na<sup>+</sup> e Cl<sup>−</sup>, ou seja, duas partículas.",
    "solution": [
      "Dados: massa = 9 g em 1 L; M = 58,5 g/mol; 2 partículas por NaCl",
      "Fórmula: concentração = massa / (M × volume); osmolaridade = concentração × 2",
      "Substituição: 9 / 58,5 = 0,154 mol/L = 154 mmol/L; 154 × 2 = 308",
      "Resultado: cerca de 308 mOsm/L"
    ],
    "distractorAnalysis": [
      "Está incorreta: é a concentração de NaCl em mmol/L; faltou multiplicar pelos dois iões.",
      "Está incorreta: multiplicou-se por quatro, em vez de por dois.",
      "Está incorreta: multiplicou-se 9 por 58,5, em vez de dividir."
    ],
    "nursingApplication": "O valor é próximo do plasma (cerca de 275 a 295 mOsm/kg), e por isso este soro é considerado isotónico."
  },
  {
    "id": 12121,
    "topicId": 12,
    "question": "A glicose a 5 % é isotónica no frasco, mas comporta-se como hipotónica no corpo. Porquê?",
    "options": [
      "A glicose separa-se em muitos iões no sangue.",
      "Os rins eliminam toda a água da solução.",
      "A glicose transforma-se em sal no plasma.",
      "As células consomem a glicose e fica só água."
    ],
    "correctIndex": 3,
    "explanation": "No início, a glicose equilibra a tonicidade. À medida que as células a captam e a usam, resta a água, que se distribui por todos os compartimentos, incluindo o interior das células.",
    "distractorAnalysis": [
      "Está incorreta: a glicose não se separa em iões; e mais partículas tornariam a solução mais concentrada.",
      "Está incorreta: se a água saísse, a solução ficaria mais concentrada, e não hipotónica.",
      "Está incorreta: a glicose é usada para obter energia ou é armazenada; não dá origem a sal."
    ],
    "nursingApplication": "Em excesso, pode baixar o sódio do sangue; é preciso vigiar a natremia, sobretudo em crianças e em pessoas idosas."
  },
  {
    "id": 12122,
    "topicId": 12,
    "question": "Um doente com hiponatremia grave e convulsões recebe NaCl a 3 %. Qual é o efeito procurado no cérebro?",
    "options": [
      "A água sai das células e o edema diminui.",
      "A água entra nas células e o edema diminui.",
      "O sódio entra nas células e retém água nelas.",
      "A água sai do plasma e o edema aumenta."
    ],
    "correctIndex": 0,
    "explanation": "O NaCl a 3 % é hipertónico: aumenta o sódio fora das células. A água sai das células do cérebro por osmose, e o inchaço diminui.",
    "distractorAnalysis": [
      "Está incorreta: se a água entrasse nas células, o edema aumentava.",
      "Está incorreta: o sódio fica quase todo fora das células; é esse o motivo do efeito.",
      "Está incorreta: o plasma fica mais concentrado e atrai água, em vez de a perder."
    ],
    "nursingApplication": "A perfusão faz-se com bomba e com controlo frequente do sódio: uma correção demasiado rápida pode causar lesões graves no cérebro."
  },
  {
    "id": 12123,
    "topicId": 12,
    "question": "Como é que o manitol reduz o edema cerebral?",
    "options": [
      "Entra nas células do cérebro e atrai água para dentro delas.",
      "Fica no sangue e atrai água do tecido.",
      "Dilui o sangue e envia água para o tecido.",
      "Impede os rins de filtrar água para a urina."
    ],
    "correctIndex": 1,
    "explanation": "O manitol passa mal do sangue para o cérebro. Aumenta a osmolaridade do plasma, e a água passa do tecido cerebral para o sangue. Depois é eliminado na urina, arrastando mais água.",
    "distractorAnalysis": [
      "Está incorreta: o manitol quase não entra nas células; se entrasse, agravava o edema.",
      "Está incorreta: o manitol aumenta a concentração de soluto no sangue; não o dilui.",
      "Está incorreta: faz o contrário: é um diurético osmótico e aumenta o volume de urina."
    ],
    "nursingApplication": "Durante o tratamento, vigia-se o débito urinário e os eletrólitos. O manitol pode cristalizar com o frio, por isso inspeciona-se o frasco e usa-se um filtro."
  },
  {
    "id": 12124,
    "topicId": 12,
    "question": "A osmolalidade do plasma pode estimar-se por 2 × [Na<sup>+</sup>] + [glicose] + [ureia], em mmol/L. Qual é o valor para Na<sup>+</sup> 140, glicose 5 e ureia 5?",
    "options": [
      "150 mOsm/kg",
      "300 mOsm/kg",
      "290 mOsm/kg",
      "280 mOsm/kg"
    ],
    "correctIndex": 2,
    "explanation": "O sódio conta a dobrar porque é acompanhado por aniões, sobretudo Cl<sup>−</sup> e HCO<sub>3</sub><sup>−</sup>. A glicose e a ureia contam uma vez.",
    "solution": [
      "Dados: Na<sup>+</sup> = 140 mmol/L; glicose = 5 mmol/L; ureia = 5 mmol/L",
      "Fórmula: osmolalidade ≈ 2 × [Na<sup>+</sup>] + [glicose] + [ureia]",
      "Substituição: 2 × 140 + 5 + 5",
      "Resultado: 290 mOsm/kg",
      "Conclusão: está dentro dos valores normais (cerca de 275 a 295)."
    ],
    "distractorAnalysis": [
      "Está incorreta: faltou multiplicar o sódio por dois.",
      "Está incorreta: multiplicaram-se todos os valores por dois, e não só o sódio.",
      "Está incorreta: calculou-se apenas 2 × 140; faltou somar a glicose e a ureia."
    ],
    "nursingApplication": "Na desidratação, este valor sobe, e a pessoa sente sede; nas pessoas idosas, a sede pode faltar."
  },
  {
    "id": 12125,
    "topicId": 12,
    "question": "Um utente com diabetes tem Na<sup>+</sup> 140 mmol/L, glicose 40 mmol/L e ureia 10 mmol/L. Qual é a osmolalidade estimada e o que acontece às células?",
    "options": [
      "330 mOsm/kg; as células ganham água.",
      "190 mOsm/kg; as células ganham água.",
      "290 mOsm/kg; as células mantêm a água.",
      "330 mOsm/kg; as células perdem água."
    ],
    "correctIndex": 3,
    "explanation": "A glicose elevada fica fora das células, porque falta insulina, e torna o plasma hipertónico. A água sai das células por osmose.",
    "solution": [
      "Dados: Na<sup>+</sup> = 140; glicose = 40; ureia = 10 (mmol/L)",
      "Fórmula: osmolalidade ≈ 2 × [Na<sup>+</sup>] + [glicose] + [ureia]",
      "Substituição: 2 × 140 + 40 + 10",
      "Resultado: 330 mOsm/kg",
      "Conclusão: acima do normal (275 a 295); as células perdem água."
    ],
    "distractorAnalysis": [
      "Está incorreta: o valor está certo, mas o plasma mais concentrado retira água às células.",
      "Está incorreta: faltou multiplicar o sódio por dois; o valor real está acima do normal.",
      "Está incorreta: faltou somar a glicose (2 × 140 + 10 = 290); o valor parece normal, mas está errado."
    ],
    "nursingApplication": "A hiperglicemia grave provoca muita sede, urina abundante e, se não for tratada, alteração do estado de consciência."
  },
  {
    "id": 12126,
    "topicId": 12,
    "question": "Que consequências pode ter a administração de água destilada diretamente na veia?",
    "options": [
      "Encolhimento dos glóbulos e entrada de potássio",
      "Coagulação do sangue e descida do potássio",
      "Hemólise e saída de potássio das células",
      "Nenhuma, porque a água é o principal componente do plasma"
    ],
    "correctIndex": 2,
    "explanation": "A água destilada não tem solutos. A água entra nos glóbulos vermelhos, que rebentam. Libertam hemoglobina, que pode lesar os rins, e potássio, que pode alterar o ritmo do coração.",
    "distractorAnalysis": [
      "Está incorreta: encolher é próprio de um meio hipertónico; a água destilada é hipotónica.",
      "Está incorreta: o problema é a rutura dos glóbulos, que liberta potássio e o faz subir.",
      "Está incorreta: o plasma tem solutos que equilibram as células; a água destilada não tem."
    ],
    "nursingApplication": "A água para preparações injetáveis serve para dissolver ou diluir medicamentos, e não para perfusão isolada; o rótulo deve ser confirmado."
  },
  {
    "id": 12127,
    "topicId": 12,
    "question": "Como se distribui, aproximadamente, a água do corpo de um adulto?",
    "options": [
      "2/3 dentro das células e 1/3 fora",
      "1/3 dentro das células e 2/3 fora",
      "1/2 dentro das células e 1/2 fora",
      "3/4 no plasma e 1/4 nas células"
    ],
    "correctIndex": 0,
    "explanation": "Cerca de dois terços da água estão no interior das células. O terço restante está fora, sobretudo entre as células (líquido intersticial) e no plasma.",
    "distractorAnalysis": [
      "Está incorreta: está trocado: a maior parte da água está dentro das células.",
      "Está incorreta: a divisão não é em partes iguais.",
      "Está incorreta: o plasma é uma parte pequena: cerca de um quarto da água que está fora das células."
    ],
    "nursingApplication": "Na desidratação, a perda começa em geral por fora das células e nota-se na tensão arterial, no pulso e nas mucosas secas."
  },
  {
    "id": 12128,
    "topicId": 12,
    "question": "Um adulto tem 14 L de líquido fora das células. Se cerca de 1/4 for plasma, qual é o volume de plasma?",
    "options": [
      "Cerca de 10,5 L",
      "Cerca de 3,5 L",
      "Cerca de 4,7 L",
      "Cerca de 7,0 L"
    ],
    "correctIndex": 1,
    "explanation": "O líquido extracelular divide-se em líquido intersticial (cerca de 3/4) e plasma (cerca de 1/4).",
    "solution": [
      "Dados: líquido extracelular = 14 L; parte do plasma ≈ 1/4",
      "Fórmula: plasma = líquido extracelular × 1/4",
      "Substituição: 14 / 4",
      "Resultado: cerca de 3,5 L"
    ],
    "distractorAnalysis": [
      "Está incorreta: é o líquido intersticial, cerca de três quartos.",
      "Está incorreta: dividiu-se por três, em vez de por quatro.",
      "Está incorreta: dividiu-se por dois, em vez de por quatro."
    ],
    "nursingApplication": "O soro fisiológico administrado distribui-se nesta proporção: ao fim de algum tempo, só cerca de um quarto continua nos vasos."
  },
  {
    "id": 12129,
    "topicId": 12,
    "question": "Porque é que um recém-nascido desidrata mais facilmente do que um adulto?",
    "options": [
      "Tem menor percentagem de água e perde-a mais devagar.",
      "Tem mais gordura e, por isso, mais água nas células.",
      "Tem rins que concentram a urina melhor do que os do adulto.",
      "Tem maior percentagem de água e perde-a mais depressa."
    ],
    "correctIndex": 3,
    "explanation": "O recém-nascido tem cerca de 75 % de água. Perde muita pela pele, que é grande em relação ao peso, e os seus rins ainda poupam pouca água.",
    "distractorAnalysis": [
      "Está incorreta: é o contrário: cerca de 75 % do seu corpo é água.",
      "Está incorreta: o tecido adiposo tem pouca água; não é essa a explicação.",
      "Está incorreta: os rins do recém-nascido ainda são imaturos e concentram pior a urina."
    ],
    "nursingApplication": "Fraldas pouco molhadas, fontanela deprimida e choro sem lágrimas são sinais de alerta de desidratação num bebé."
  },
  {
    "id": 12130,
    "topicId": 12,
    "question": "O que é um edema?",
    "options": [
      "Excesso de líquido entre as células",
      "Excesso de gordura entre as células",
      "Falta de líquido entre as células",
      "Excesso de sangue dentro das veias"
    ],
    "correctIndex": 0,
    "explanation": "O edema aparece quando sai mais líquido dos capilares do que aquele que regressa ao sangue ou é drenado pela linfa. O tecido fica inchado. No cérebro, também se chama edema ao inchaço das próprias células.",
    "distractorAnalysis": [
      "Está incorreta: a gordura acumula-se dentro dos adipócitos e não se chama edema.",
      "Está incorreta: a falta de líquido corresponde a desidratação.",
      "Está incorreta: o edema está no tecido, fora dos vasos."
    ],
    "nursingApplication": "Avalia-se pressionando a pele com o dedo durante alguns segundos: se ficar uma depressão, o edema tem «sinal de Godet» positivo."
  },
  {
    "id": 12131,
    "topicId": 12,
    "question": "Uma pessoa com o fígado doente produz pouca albumina. Porque é que pode ter edemas?",
    "options": [
      "O plasma atrai mais água dos tecidos.",
      "A albumina acumula-se dentro das células.",
      "O plasma atrai menos água dos tecidos.",
      "A água do plasma passa para os ossos."
    ],
    "correctIndex": 2,
    "explanation": "A albumina quase não sai dos capilares e retém água no sangue (pressão oncótica). Com pouca albumina, passa mais água para o espaço entre as células.",
    "distractorAnalysis": [
      "Está incorreta: isso reduziria o edema; é o que acontece quando há mais albumina.",
      "Está incorreta: o fígado produz menos albumina; ela não se acumula nas células.",
      "Está incorreta: a água passa para o espaço entre as células, e não para os ossos."
    ],
    "nursingApplication": "Nestes doentes, registar o peso diário e o perímetro abdominal ajuda a detetar a acumulação de líquido (ascite)."
  },
  {
    "id": 12132,
    "topicId": 12,
    "question": "A solução de reidratação oral tem glicose e sais em proporções definidas. O que acontece se for preparada com pouca água?",
    "options": [
      "Fica hipotónica e pode provocar hemólise.",
      "Fica hipertónica e pode agravar a diarreia.",
      "Fica isotónica e hidrata mais depressa.",
      "Fica sem glicose, que não se dissolve."
    ],
    "correctIndex": 1,
    "explanation": "Com pouca água, a solução fica demasiado concentrada. A água passa do sangue para o intestino por osmose, o que piora a diarreia e a desidratação.",
    "distractorAnalysis": [
      "Está incorreta: com menos água, a solução fica mais concentrada, e não mais diluída.",
      "Está incorreta: com menos água do que o indicado, a solução deixa de ter a concentração certa.",
      "Está incorreta: a glicose é muito solúvel e continua presente na solução."
    ],
    "nursingApplication": "Ao ensinar os pais, deve insistir-se no volume exato de água por saqueta e em não juntar açúcar nem sal."
  },
  {
    "id": 12133,
    "topicId": 12,
    "question": "Duas soluções têm 300 mOsm/L: uma de NaCl e outra de ureia. A ureia atravessa a membrana e o NaCl não. O que acontece aos glóbulos vermelhos em cada uma?",
    "options": [
      "Rebentam no NaCl e mantêm-se na ureia.",
      "Mantêm-se nas duas, por terem igual osmolaridade.",
      "Encolhem nas duas, por terem igual osmolaridade.",
      "Mantêm-se no NaCl e rebentam na ureia."
    ],
    "correctIndex": 3,
    "explanation": "O efeito sobre a célula (tonicidade) depende só dos solutos que não atravessam a membrana. A ureia entra, a água segue-a e a célula incha até rebentar.",
    "distractorAnalysis": [
      "Está incorreta: está trocado: o NaCl fica fora e equilibra; a ureia entra e leva água consigo.",
      "Está incorreta: conta apenas o soluto que não atravessa a membrana; a ureia atravessa-a.",
      "Está incorreta: nenhuma das soluções retira água à célula de forma duradoura."
    ],
    "nursingApplication": "É o que se passa com a glicose a 5 %: a osmolaridade no frasco não basta para prever o efeito no doente."
  },
  {
    "id": 12134,
    "topicId": 12,
    "question": "Um corredor bebe vários litros de água, sem sais, durante uma prova longa e fica confuso, com dores de cabeça. Qual é a explicação mais provável?",
    "options": [
      "O sódio do sangue subiu e o cérebro encolheu.",
      "O sódio entrou nas células e o cérebro inchou.",
      "O sódio do sangue baixou e o cérebro inchou.",
      "O sódio do sangue manteve-se e faltou água."
    ],
    "correctIndex": 2,
    "explanation": "O excesso de água dilui o sódio do plasma, que fica hipotónico. A água entra nas células, incluindo as do cérebro, que incham dentro do crânio.",
    "distractorAnalysis": [
      "Está incorreta: beber muita água dilui o sódio, em vez de o concentrar.",
      "Está incorreta: é a água que entra nas células; o sódio fica quase todo fora.",
      "Está incorreta: a pessoa bebeu água em excesso; os sintomas indicam sódio baixo."
    ],
    "nursingApplication": "Perante confusão após esforço prolongado, convém perguntar o que a pessoa bebeu: dar mais água pode agravar uma hiponatremia."
  },
  {
    "id": 12135,
    "topicId": 12,
    "question": "Qual destas interações une dois grupos com cargas opostas, como –COO<sup>−</sup> e –NH<sub>3</sub><sup>+</sup>?",
    "options": [
      "Interação hidrofóbica",
      "Interação iónica",
      "Ligação covalente",
      "Força de London"
    ],
    "correctIndex": 1,
    "explanation": "Cargas de sinal contrário atraem-se. Nas proteínas, esta atração liga, por exemplo, o aspartato (–) à lisina (+).",
    "distractorAnalysis": [
      "Está incorreta: ocorre entre partes apolares, que não têm carga.",
      "Está incorreta: exige a partilha de eletrões entre dois átomos, e não apenas atração entre cargas.",
      "Está incorreta: resulta de cargas passageiras e existe em todas as moléculas; aqui há cargas permanentes."
    ],
    "nursingApplication": "A heparina, com muitas cargas negativas, é neutralizada pela protamina, com muitas cargas positivas, através deste tipo de interação."
  },
  {
    "id": 12136,
    "topicId": 12,
    "question": "Porque é que as ligações iónicas são mais fracas em água do que num cristal seco?",
    "options": [
      "A água rodeia os iões e diminui a sua atração.",
      "A água transforma os iões em átomos neutros.",
      "A água cria ligações covalentes entre os iões.",
      "A água é apolar e afasta todas as cargas."
    ],
    "correctIndex": 0,
    "explanation": "As moléculas de água orientam-se à volta de cada ião e enfraquecem a atração entre as cargas opostas. Por isso, muitos sais dissolvem-se na água.",
    "distractorAnalysis": [
      "Está incorreta: os iões mantêm a carga em solução; apenas ficam hidratados.",
      "Está incorreta: os iões ficam rodeados de água e não se ligam por covalência.",
      "Está incorreta: a água é polar, e é por isso que consegue rodear os iões."
    ],
    "nursingApplication": "No interior de uma proteína, com pouca água, uma interação iónica pode ser mais forte e ajudar a fixar um fármaco no recetor."
  },
  {
    "id": 12137,
    "topicId": 12,
    "question": "As interações hidrofóbicas aproximam as partes apolares em água. Qual é a sua principal causa?",
    "options": [
      "As partes apolares têm cargas opostas que se atraem.",
      "As partes apolares formam pontes de hidrogénio entre si.",
      "As moléculas de água libertadas ficam mais desordenadas.",
      "As moléculas de água formam ligações covalentes com elas."
    ],
    "correctIndex": 2,
    "explanation": "À volta de uma parte apolar, a água fica mais ordenada. Quando as partes apolares se juntam, parte dessa água é libertada e a desordem (entropia) aumenta, o que é favorável.",
    "distractorAnalysis": [
      "Está incorreta: as partes apolares não têm cargas.",
      "Está incorreta: falta-lhes H ligado a O, N ou F.",
      "Está incorreta: a água não reage com as partes apolares nestas condições."
    ],
    "nursingApplication": "É este efeito que mantém as membranas celulares fechadas, mesmo sem ligações covalentes entre os fosfolípidos."
  },
  {
    "id": 12138,
    "topicId": 12,
    "question": "Entre dois átomos de hélio, sem carga nem polaridade, há ainda uma atração muito fraca. De que tipo é?",
    "options": [
      "Pontes de hidrogénio",
      "Forças de London",
      "Forças dipolo–dipolo",
      "Interações iónicas"
    ],
    "correctIndex": 1,
    "explanation": "Os eletrões movem-se e, por instantes, ficam mais de um lado do átomo. Forma-se uma polaridade passageira, que provoca outra no átomo vizinho: é a força de London.",
    "distractorAnalysis": [
      "Está incorreta: o hélio não tem hidrogénio ligado a O, N ou F.",
      "Está incorreta: exigem moléculas com polaridade permanente, o que não acontece no hélio.",
      "Está incorreta: exigem cargas inteiras, e o hélio é neutro."
    ],
    "nursingApplication": "Estas forças, somadas ao longo das cadeias de carbono, explicam porque a vaselina é semissólida e protege a pele da perda de água."
  },
  {
    "id": 12139,
    "topicId": 12,
    "question": "Uma interação de van der Waals é muito fraca. Como pode contribuir para fixar bem um fármaco ao seu recetor?",
    "options": [
      "Cada uma transforma-se numa ligação covalente.",
      "Cada uma atua a grande distância do recetor.",
      "Uma só destas interações chega para o fixar.",
      "Muitas destas interações somam-se ao mesmo tempo."
    ],
    "correctIndex": 3,
    "explanation": "Quando a forma do fármaco encaixa bem no recetor, há muitos átomos em contacto. A soma de muitas interações fracas dá uma ligação estável, mas reversível.",
    "distractorAnalysis": [
      "Está incorreta: a ligação dos fármacos aos recetores é, na maioria dos casos, reversível, sem ligações covalentes.",
      "Está incorreta: só são importantes quando os átomos estão muito próximos.",
      "Está incorreta: uma só, com cerca de 1 kJ/mol, é facilmente desfeita pelo calor do corpo."
    ],
    "nursingApplication": "Por ser reversível, o efeito de muitos fármacos termina à medida que a sua concentração no sangue diminui."
  },
  {
    "id": 12140,
    "topicId": 12,
    "question": "Qual é a ordem correta, da interação mais fraca para a mais forte?",
    "options": [
      "Van der Waals, ponte de hidrogénio, ligação covalente",
      "Ponte de hidrogénio, van der Waals, ligação covalente",
      "Ligação covalente, ponte de hidrogénio, van der Waals",
      "Van der Waals, ligação covalente, ponte de hidrogénio"
    ],
    "correctIndex": 0,
    "explanation": "Valores aproximados: van der Waals 0,4–4 kJ/mol; ponte de hidrogénio 10–30 kJ/mol; ligação covalente C–C cerca de 350 kJ/mol.",
    "distractorAnalysis": [
      "Está incorreta: a ponte de hidrogénio (≈10–30 kJ/mol) é mais forte do que cada interação de van der Waals (≈0,4–4 kJ/mol).",
      "Está incorreta: esta é a ordem da mais forte para a mais fraca.",
      "Está incorreta: a ligação covalente (≈350 kJ/mol) é muito mais forte do que a ponte de hidrogénio."
    ],
    "nursingApplication": "A febre alta pode perturbar as interações fracas de algumas proteínas, mas não quebra as ligações covalentes da sua cadeia."
  },
  {
    "id": 12141,
    "topicId": 12,
    "question": "O calor da autoclave desnatura as proteínas dos microrganismos. O que acontece às proteínas na desnaturação?",
    "options": [
      "Perdem os aminoácidos, mas a forma mantém-se.",
      "Separam-se em aminoácidos livres, por hidrólise.",
      "Passam a ter ligações mais fortes e ficam ativas.",
      "Perdem a forma, mas a cadeia de aminoácidos mantém-se."
    ],
    "correctIndex": 3,
    "explanation": "O calor vence as interações fracas que dão forma à proteína: pontes de hidrogénio e interações iónicas e hidrofóbicas. As ligações peptídicas, covalentes, resistem.",
    "distractorAnalysis": [
      "Está incorreta: o que se perde primeiro é a forma; a sequência de aminoácidos fica.",
      "Está incorreta: isso é a hidrólise das ligações peptídicas, e não a desnaturação.",
      "Está incorreta: sem a forma correta, a proteína perde a função."
    ],
    "nursingApplication": "O calor húmido desnatura as proteínas a temperaturas mais baixas do que o calor seco; por isso, a autoclave usa vapor, por exemplo a 134 °C."
  },
  {
    "id": 12142,
    "topicId": 12,
    "question": "Uma grande descida do pH pode desnaturar uma proteína. Qual é a razão?",
    "options": [
      "Quebram-se todas as ligações peptídicas.",
      "Aumenta o número de aminoácidos.",
      "Alteram-se as cargas das cadeias laterais.",
      "Transformam-se L-aminoácidos em D-aminoácidos."
    ],
    "correctIndex": 2,
    "explanation": "Com mais H<sup>+</sup>, os grupos –COO<sup>−</sup> passam a –COOH e perdem a carga. As interações iónicas que mantinham a forma desaparecem, e a proteína desdobra-se.",
    "distractorAnalysis": [
      "Está incorreta: a mudança de pH, só por si, altera a forma; a hidrólise da cadeia é muito mais lenta.",
      "Está incorreta: o pH não acrescenta aminoácidos à cadeia.",
      "Está incorreta: o pH do estômago não inverte a configuração dos aminoácidos."
    ],
    "nursingApplication": "O ácido do estômago desnatura as proteínas dos alimentos, o que facilita a ação da pepsina."
  },
  {
    "id": 12143,
    "topicId": 12,
    "question": "Porque é que a manteiga (rica em gordura saturada) é sólida e o azeite (rico em gordura insaturada cis) é líquido à temperatura ambiente?",
    "options": [
      "As cadeias retas têm mais pontes de hidrogénio.",
      "As cadeias retas encostam-se melhor umas às outras.",
      "As cadeias dobradas têm mais ligações iónicas.",
      "As cadeias dobradas encaixam melhor umas nas outras."
    ],
    "correctIndex": 1,
    "explanation": "As cadeias saturadas são direitas e ficam muito próximas, com muitas interações de van der Waals. A ligação dupla cis cria uma dobra que as afasta, e a gordura funde a temperatura mais baixa.",
    "distractorAnalysis": [
      "Está incorreta: as cadeias de carbono não formam pontes de hidrogénio entre si.",
      "Está incorreta: as cadeias de carbono não têm carga.",
      "Está incorreta: a dobra afasta as cadeias e enfraquece as interações entre elas."
    ],
    "nursingApplication": "A Direção-Geral da Saúde recomenda dar preferência ao azeite, que ajuda a reduzir a ingestão de gordura saturada."
  },
  {
    "id": 12144,
    "topicId": 12,
    "question": "Um anticorpo liga-se ao seu antigénio por muitas interações fracas. Que vantagem tem serem fracas?",
    "options": [
      "A ligação é específica e reversível.",
      "A ligação é permanente e irreversível.",
      "A ligação ocorre com qualquer molécula.",
      "A ligação dispensa que as formas encaixem."
    ],
    "correctIndex": 0,
    "explanation": "As duas superfícies têm de encaixar para haver muitas interações ao mesmo tempo. Isso torna a ligação específica. Como cada interação é fraca, a ligação pode desfazer-se.",
    "distractorAnalysis": [
      "Está incorreta: uma ligação permanente seria própria de ligações covalentes.",
      "Está incorreta: para somar muitas interações, as formas têm de encaixar; por isso, a ligação é específica.",
      "Está incorreta: as interações fracas só atuam a curta distância, o que exige encaixe."
    ],
    "nursingApplication": "Os testes rápidos de antigénio, como os da COVID-19, baseiam-se neste reconhecimento entre anticorpo e antigénio."
  },
  {
    "id": 12145,
    "topicId": 12,
    "question": "Que tipo de interação predomina entre as caudas dos fosfolípidos, no interior da membrana?",
    "options": [
      "Iónica e pontes de hidrogénio",
      "Hidrofóbica e de van der Waals",
      "Covalente, entre caudas vizinhas",
      "Pontes de hidrogénio com a água"
    ],
    "correctIndex": 1,
    "explanation": "As caudas são cadeias de carbono apolares. Juntam-se para evitar a água (efeito hidrofóbico) e atraem-se por forças de van der Waals.",
    "distractorAnalysis": [
      "Está incorreta: as caudas não têm carga nem hidrogénio ligado a O ou N.",
      "Está incorreta: as moléculas da membrana não estão unidas por ligações covalentes, por isso movem-se.",
      "Está incorreta: o interior da membrana exclui quase toda a água."
    ],
    "nursingApplication": "O álcool a 70 % desorganiza estas interações nas membranas de muitas bactérias e, com a desnaturação das proteínas, destrói-as."
  },
  {
    "id": 12146,
    "topicId": 12,
    "question": "Na anemia falciforme, um glutamato (com carga –) da hemoglobina é substituído por uma valina (apolar). Que efeito tem esta troca?",
    "options": [
      "Cria uma zona hidrofóbica que junta moléculas de hemoglobina.",
      "Cria uma ligação covalente que parte moléculas de hemoglobina.",
      "Cria uma carga positiva que afasta moléculas de hemoglobina.",
      "Cria uma ponte de hidrogénio que dissolve a hemoglobina."
    ],
    "correctIndex": 0,
    "explanation": "A valina apolar encaixa numa zona hidrofóbica da molécula vizinha, quando a hemoglobina perde o oxigénio. Formam-se fibras longas, que deformam os glóbulos vermelhos.",
    "distractorAnalysis": [
      "Está incorreta: a valina não forma ligações covalentes com outras moléculas, nem as quebra.",
      "Está incorreta: a valina não tem carga na sua cadeia lateral.",
      "Está incorreta: a cadeia lateral da valina é apolar e torna a hemoglobina menos solúvel."
    ],
    "nursingApplication": "A desidratação, o frio e a falta de oxigénio podem desencadear crises dolorosas; a hidratação faz parte dos cuidados."
  },
  {
    "id": 12147,
    "topicId": 12,
    "question": "Quantas vezes, aproximadamente, uma ligação C–C (350 kJ/mol) é mais forte do que uma ponte de hidrogénio de 20 kJ/mol?",
    "options": [
      "330 vezes",
      "7000 vezes",
      "17,5 vezes",
      "1,75 vezes"
    ],
    "correctIndex": 2,
    "explanation": "Para saber quantas vezes um valor é maior do que outro, divide-se o maior pelo menor.",
    "solution": [
      "Dados: ligação C–C = 350 kJ/mol; ponte de hidrogénio = 20 kJ/mol",
      "Fórmula: razão = energia da ligação C–C / energia da ponte de hidrogénio",
      "Substituição: 350 / 20",
      "Resultado: 17,5 vezes"
    ],
    "distractorAnalysis": [
      "Está incorreta: subtraíram-se os valores, em vez de os dividir.",
      "Está incorreta: multiplicaram-se os valores, em vez de os dividir.",
      "Está incorreta: há um erro de vírgula: 350 / 20 = 17,5."
    ],
    "nursingApplication": "Esta diferença explica porque a temperatura de uma febre afeta a forma de algumas proteínas, mas não parte as suas cadeias."
  },
  {
    "id": 12148,
    "topicId": 12,
    "question": "Que interação ocorre entre o C=O de uma cetona e o C=O de outra, sem hidrogénio ligado a O ou N?",
    "options": [
      "Ponte de hidrogénio",
      "Iónica",
      "Covalente",
      "Dipolo–dipolo"
    ],
    "correctIndex": 3,
    "explanation": "O C=O é polar: o O fica δ– e o C fica δ+. A parte negativa de uma molécula atrai a parte positiva da outra. É uma das interações de van der Waals.",
    "distractorAnalysis": [
      "Está incorreta: falta um H ligado a O, N ou F.",
      "Está incorreta: as cargas do C=O são parciais, e não inteiras.",
      "Está incorreta: as duas moléculas não partilham eletrões."
    ],
    "nursingApplication": "Como estas atrações são mais fracas do que as pontes de hidrogénio, a acetona evapora depressa e deve ser usada longe de chamas."
  },
  {
    "id": 12149,
    "topicId": 12,
    "question": "A albumina transporta no sangue fármacos pouco solúveis, como a varfarina. Que propriedade da albumina o permite?",
    "options": [
      "Tem bolsas hidrofóbicas onde o fármaco encaixa.",
      "Tem ligações covalentes com cada fármaco.",
      "Tem uma bicamada de fosfolípidos à sua volta.",
      "Tem apenas grupos polares em toda a molécula."
    ],
    "correctIndex": 0,
    "explanation": "A superfície da albumina é polar e mantém-na dissolvida. No interior tem bolsas apolares, onde as moléculas pouco solúveis se ligam por interações fracas.",
    "distractorAnalysis": [
      "Está incorreta: a ligação é reversível: o fármaco solta-se à medida que a parte livre é usada.",
      "Está incorreta: a albumina é uma proteína, e não uma partícula com membrana.",
      "Está incorreta: se só tivesse grupos polares, não fixava bem moléculas apolares."
    ],
    "nursingApplication": "Só a parte livre do fármaco tem efeito. Com a albumina baixa, a mesma dose pode ter um efeito mais forte, o que exige mais vigilância."
  },
  {
    "id": 12150,
    "topicId": 12,
    "question": "Um estudante diz: «As interações fracas não são importantes para a vida.» Que exemplo o contradiz melhor?",
    "options": [
      "A ligação C–C mantém-se estável a 37 °C no corpo.",
      "As duas cadeias do ADN separam-se para serem copiadas.",
      "A glicose tem seis átomos de carbono ligados em cadeia.",
      "O sal de cozinha seco é um sólido duro e quebradiço."
    ],
    "correctIndex": 1,
    "explanation": "As cadeias do ADN estão unidas por interações fracas. São estáveis em conjunto, mas podem abrir-se sem destruir a molécula, o que permite copiar a informação genética.",
    "distractorAnalysis": [
      "Está incorreta: este exemplo mostra a força de uma ligação covalente.",
      "Está incorreta: os carbonos da glicose estão unidos por ligações covalentes.",
      "Está incorreta: num cristal seco, as ligações iónicas são fortes; não é um exemplo de interação fraca nas células."
    ],
    "nursingApplication": "Alguns antivirais, como o aciclovir, atuam nesta fase: impedem o vírus do herpes de copiar o seu ADN."
  },
  {
    "id": 12151,
    "topicId": 12,
    "question": "Segundo Brønsted–Lowry, o que é um ácido?",
    "options": [
      "Uma espécie que aceita H<sup>+</sup>",
      "Uma espécie que cede OH<sup>−</sup>",
      "Uma espécie que aceita OH<sup>−</sup>",
      "Uma espécie que cede H<sup>+</sup>"
    ],
    "correctIndex": 3,
    "explanation": "Um ácido cede um protão (H<sup>+</sup>) e uma base recebe-o. As duas coisas acontecem ao mesmo tempo: não há cedência sem haver quem receba.",
    "distractorAnalysis": [
      "Está incorreta: essa é a definição de base.",
      "Está incorreta: nesta teoria, ácidos e bases definem-se pela troca de H<sup>+</sup>, e não de OH<sup>−</sup>.",
      "Está incorreta: a definição não se baseia no OH<sup>−</sup>, mas na cedência de H<sup>+</sup>."
    ],
    "nursingApplication": "O ácido láctico produzido em falta de oxigénio cede H<sup>+</sup> ao sangue, e o bicarbonato recebe grande parte deles."
  },
  {
    "id": 12152,
    "topicId": 12,
    "question": "Na reação NH<sub>3</sub> + H<sub>2</sub>O ⇌ NH<sub>4</sub><sup>+</sup> + OH<sup>−</sup>, qual é o papel da água?",
    "options": [
      "Base, porque cede H<sup>+</sup>",
      "Base, porque aceita H<sup>+</sup>",
      "Ácido, porque cede H<sup>+</sup>",
      "Nenhum, porque é o solvente"
    ],
    "correctIndex": 2,
    "explanation": "A água cede um H<sup>+</sup> ao amoníaco e transforma-se em OH<sup>−</sup>. Com o HCl, faz o contrário: recebe H<sup>+</sup> e forma H<sub>3</sub>O<sup>+</sup>. Por isso se diz que é anfotérica.",
    "distractorAnalysis": [
      "Está incorreta: quem cede H<sup>+</sup> é o ácido; a base recebe-o.",
      "Está incorreta: nesta reação, quem recebe o H<sup>+</sup> é o NH<sub>3</sub>; a água fica OH<sup>−</sup>.",
      "Está incorreta: a água participa na reação: perde um H<sup>+</sup> e dá OH<sup>−</sup>."
    ],
    "nursingApplication": "O amoníaco é irritante por ser básico; não se deve misturar com lixívia, porque se libertam gases tóxicos."
  },
  {
    "id": 12153,
    "topicId": 12,
    "question": "Qual é a base conjugada do ácido carbónico (H<sub>2</sub>CO<sub>3</sub>)?",
    "options": [
      "CO<sub>3</sub><sup>2–</sup>",
      "HCO<sub>3</sub><sup>−</sup>",
      "H<sub>3</sub>CO<sub>3</sub><sup>+</sup>",
      "CO<sub>2</sub>"
    ],
    "correctIndex": 1,
    "explanation": "Um ácido e a sua base conjugada diferem num só H<sup>+</sup>. O H<sub>2</sub>CO<sub>3</sub> perde um H<sup>+</sup> e dá o ião bicarbonato, HCO<sub>3</sub><sup>−</sup>.",
    "distractorAnalysis": [
      "Está incorreta: seria preciso perder dois H<sup>+</sup>; a base conjugada tem apenas um H<sup>+</sup> a menos.",
      "Está incorreta: resulta de ganhar um H<sup>+</sup>, e não de o perder.",
      "Está incorreta: forma-se quando o H<sub>2</sub>CO<sub>3</sub> perde uma molécula de água, e não um H<sup>+</sup>."
    ],
    "nursingApplication": "Este par ácido–base é o principal sistema tampão do sangue, e o HCO<sub>3</sub><sup>−</sup> é um dos valores da gasometria."
  },
  {
    "id": 12154,
    "topicId": 12,
    "question": "Qual destes pares é um par ácido–base conjugado?",
    "options": [
      "H<sub>3</sub>PO<sub>4</sub> / PO<sub>4</sub><sup>3–</sup>",
      "HCl / NaOH",
      "H<sub>3</sub>O<sup>+</sup> / OH<sup>−</sup>",
      "H<sub>2</sub>PO<sub>4</sub><sup>−</sup> / HPO<sub>4</sub><sup>2–</sup>"
    ],
    "correctIndex": 3,
    "explanation": "Num par conjugado, as duas espécies diferem num H<sup>+</sup>. O H<sub>2</sub>PO<sub>4</sub><sup>−</sup> cede um H<sup>+</sup> e dá HPO<sub>4</sub><sup>2–</sup>.",
    "distractorAnalysis": [
      "Está incorreta: estas espécies diferem em três H<sup>+</sup>, e não em um.",
      "Está incorreta: são um ácido e uma base sem relação entre si.",
      "Está incorreta: diferem em dois H<sup>+</sup>; entre eles está a H<sub>2</sub>O."
    ],
    "nursingApplication": "Este par atua dentro das células e na urina, onde ajuda os rins a eliminar ácido."
  },
  {
    "id": 12155,
    "topicId": 12,
    "question": "Qual é a diferença entre um ácido forte e um ácido fraco?",
    "options": [
      "O forte está concentrado; o fraco está diluído.",
      "O forte tem muitos hidrogénios; o fraco, só um.",
      "O forte ioniza-se quase por completo; o fraco, só em parte.",
      "O forte aceita H<sup>+</sup>; o fraco cede H<sup>+</sup>."
    ],
    "correctIndex": 2,
    "explanation": "A força mede a parte das moléculas que cede H<sup>+</sup> em água. O HCl ioniza-se quase todo. No ácido acético, só uma pequena parte das moléculas o faz.",
    "distractorAnalysis": [
      "Está incorreta: a força não depende da concentração: o HCl pode estar muito diluído e continua a ser forte.",
      "Está incorreta: o HCl tem um só H e é forte; o ácido cítrico tem três H ácidos e é fraco.",
      "Está incorreta: os dois cedem H<sup>+</sup>; aceitar H<sup>+</sup> é próprio das bases."
    ],
    "nursingApplication": "O ácido clorídrico do estômago é forte; se subir ao esófago, sem a mesma proteção de muco, provoca azia e lesões."
  },
  {
    "id": 12156,
    "topicId": 12,
    "question": "O ácido A tem pKa = 3 e o ácido B tem pKa = 5. O que se conclui?",
    "options": [
      "O A é 100 vezes mais forte do que o B.",
      "O B é 100 vezes mais forte do que o A.",
      "O A é 2 vezes mais forte do que o B.",
      "O B é 2 vezes mais forte do que o A."
    ],
    "correctIndex": 0,
    "explanation": "pKa = −log K<sub>a</sub>. Cada unidade de pKa corresponde a uma diferença de 10 vezes em K<sub>a</sub>. Duas unidades correspondem a 100 vezes.",
    "distractorAnalysis": [
      "Está incorreta: quanto maior o pKa, mais fraco é o ácido.",
      "Está incorreta: a escala é logarítmica: 2 unidades correspondem a 10<sup>2</sup>.",
      "Está incorreta: o ácido mais forte é o de menor pKa, e a diferença é de 100 vezes."
    ],
    "nursingApplication": "O pKa ajuda a prever onde um fármaco é absorvido: a parte sem carga atravessa melhor as membranas."
  },
  {
    "id": 12157,
    "topicId": 12,
    "question": "Qual é o pH de uma solução com [H<sub>3</sub>O<sup>+</sup>] = 10<sup>–3</sup> mol/dm<sup>3</sup>?",
    "options": [
      "−3",
      "11",
      "3",
      "0,001"
    ],
    "correctIndex": 2,
    "explanation": "O pH é o simétrico do logaritmo da concentração de H<sub>3</sub>O<sup>+</sup>.",
    "solution": [
      "Dados: [H<sub>3</sub>O<sup>+</sup>] = 10<sup>–3</sup> mol/dm<sup>3</sup>",
      "Fórmula: pH = −log[H<sub>3</sub>O<sup>+</sup>]",
      "Substituição: pH = −log(10<sup>–3</sup>) = −(−3)",
      "Resultado: 3"
    ],
    "distractorAnalysis": [
      "Está incorreta: faltou o sinal negativo da fórmula: pH = −log[H<sub>3</sub>O<sup>+</sup>].",
      "Está incorreta: é o pOH desta solução a 25 °C.",
      "Está incorreta: é a concentração escrita em decimal, e não o pH."
    ],
    "nursingApplication": "Valores próximos deste encontram-se no suco gástrico; medir o pH do aspirado ajuda a confirmar a posição de uma sonda nasogástrica."
  },
  {
    "id": 12158,
    "topicId": 12,
    "question": "Quantas vezes é maior a concentração de H<sub>3</sub>O<sup>+</sup> numa solução de pH 2 do que numa de pH 4?",
    "options": [
      "2 vezes",
      "100 vezes",
      "20 vezes",
      "1000 vezes"
    ],
    "correctIndex": 1,
    "explanation": "Cada unidade de pH corresponde a uma variação de 10 vezes na concentração de H<sub>3</sub>O<sup>+</sup>.",
    "solution": [
      "Dados: pH = 2 e pH = 4",
      "Fórmula: [H<sub>3</sub>O<sup>+</sup>] = 10<sup>–pH</sup>",
      "Substituição: 10<sup>–2</sup> / 10<sup>–4</sup> = 10<sup>2</sup>",
      "Resultado: 100 vezes"
    ],
    "distractorAnalysis": [
      "Está incorreta: subtraíram-se os valores de pH, sem ter em conta que a escala é logarítmica.",
      "Está incorreta: multiplicou-se a diferença por 10; o correto é elevar 10 à diferença.",
      "Está incorreta: corresponderia a uma diferença de 3 unidades de pH."
    ],
    "nursingApplication": "Uma pequena mudança no pH do sangue corresponde, por isso, a uma mudança grande na quantidade de H<sup>+</sup>."
  },
  {
    "id": 12159,
    "topicId": 12,
    "question": "O pH do sangue de um doente desce de 7,4 para 7,1. O que acontece à concentração de H<sup>+</sup>?",
    "options": [
      "Diminui para cerca de metade.",
      "Aumenta cerca de 0,3 vezes.",
      "Aumenta cerca de 30 vezes.",
      "Aumenta para cerca do dobro."
    ],
    "correctIndex": 3,
    "explanation": "A escala é logarítmica: uma descida de 0,3 unidades quase duplica a concentração de H<sup>+</sup>.",
    "solution": [
      "Dados: pH inicial = 7,4; pH final = 7,1",
      "Fórmula: razão = 10<sup>(pH inicial − pH final)</sup>",
      "Substituição: 10<sup>(7,4 − 7,1)</sup> = 10<sup>0,3</sup>",
      "Resultado: cerca de 2, ou seja, aumenta para cerca do dobro"
    ],
    "distractorAnalysis": [
      "Está incorreta: quando o pH desce, a concentração de H<sup>+</sup> aumenta.",
      "Está incorreta: 0,3 é a diferença de pH; em concentração, corresponde a 10<sup>0,3</sup> ≈ 2.",
      "Está incorreta: para aumentar 30 vezes, o pH teria de descer cerca de 1,5 unidades."
    ],
    "nursingApplication": "Um pH de 7,1 no sangue indica acidose grave: exige comunicação imediata ao médico e monitorização cardíaca."
  },
  {
    "id": 12160,
    "topicId": 12,
    "question": "Qual é o pH de uma solução de NaOH 10<sup>–2</sup> mol/dm<sup>3</sup>, a 25 °C?",
    "options": [
      "12",
      "2",
      "−2",
      "16"
    ],
    "correctIndex": 0,
    "explanation": "O NaOH é uma base forte: a concentração de OH<sup>−</sup> é igual à de NaOH. Calcula-se o pOH e depois o pH.",
    "solution": [
      "Dados: [OH<sup>−</sup>] = 10<sup>–2</sup> mol/dm<sup>3</sup>; T = 25 °C",
      "Fórmula: pOH = −log[OH<sup>−</sup>]; pH = 14 − pOH",
      "Substituição: pOH = 2; pH = 14 − 2",
      "Resultado: 12"
    ],
    "distractorAnalysis": [
      "Está incorreta: é o pOH; falta calcular 14 − 2.",
      "Está incorreta: é o expoente da concentração, e não o pH.",
      "Está incorreta: somou-se 2 a 14, em vez de subtrair."
    ],
    "nursingApplication": "Os produtos muito básicos, como os desentupidores, causam queimaduras profundas: a pele deve ser lavada de imediato com muita água."
  },
  {
    "id": 12161,
    "topicId": 12,
    "question": "No sangue, com pH 7,4, a concentração de H<sup>+</sup> é cerca de 40 nmol/L. A que valor corresponde em mol/L?",
    "options": [
      "4 × 10<sup>–9</sup>",
      "4 × 10<sup>–8</sup>",
      "4 × 10<sup>–5</sup>",
      "7,4 × 10<sup>–9</sup>"
    ],
    "correctIndex": 1,
    "explanation": "O prefixo nano significa 10<sup>–9</sup>. A concentração de H<sup>+</sup> no sangue é muito pequena: cerca de 3,5 milhões de vezes menor do que a de Na<sup>+</sup> (140 mmol/L).",
    "solution": [
      "Dados: [H<sup>+</sup>] = 40 nmol/L",
      "Conversão: 1 nmol = 10<sup>–9</sup> mol",
      "Substituição: 40 × 10<sup>–9</sup> mol/L",
      "Resultado: 4 × 10<sup>–8</sup> mol/L"
    ],
    "distractorAnalysis": [
      "Está incorreta: 40 nmol são 40 × 10<sup>–9</sup> mol, ou seja, 4 × 10<sup>–8</sup> mol.",
      "Está incorreta: trocou-se nano (10<sup>–9</sup>) por micro (10<sup>–6</sup>).",
      "Está incorreta: usou-se o valor do pH como se fosse uma concentração."
    ],
    "nursingApplication": "Apesar de ser tão pequena, variações desta concentração alteram as enzimas, o coração e o sistema nervoso."
  },
  {
    "id": 12162,
    "topicId": 12,
    "question": "A 37 °C, a água pura tem pH de cerca de 6,8. Está ácida?",
    "options": [
      "Não, porque o pH da água é 7 a qualquer temperatura.",
      "Sim, porque qualquer pH abaixo de 7 é ácido.",
      "Não, porque [H<sub>3</sub>O<sup>+</sup>] continua igual a [OH<sup>−</sup>].",
      "Sim, porque [H<sub>3</sub>O<sup>+</sup>] passa a ser maior do que [OH<sup>−</sup>]."
    ],
    "correctIndex": 2,
    "explanation": "Com o calor, ionizam-se mais moléculas de água e K<sub>w</sub> aumenta. As concentrações de H<sub>3</sub>O<sup>+</sup> e de OH<sup>−</sup> sobem, mas continuam iguais. A água continua neutra.",
    "distractorAnalysis": [
      "Está incorreta: o valor 7 só é válido a 25 °C; o pH da água pura varia com a temperatura.",
      "Está incorreta: esta regra só é válida a 25 °C; a 37 °C, o valor neutro é cerca de 6,8.",
      "Está incorreta: cada molécula ionizada dá origem a um de cada; as duas concentrações sobem por igual."
    ],
    "nursingApplication": "No corpo, a 37 °C, o sangue com pH 7,4 é ligeiramente básico: está acima do valor neutro de 6,8."
  },
  {
    "id": 12163,
    "topicId": 12,
    "question": "A 25 °C, o que indica K<sub>w</sub> = 1,0 × 10<sup>–14</sup>?",
    "options": [
      "O produto de [H<sub>3</sub>O<sup>+</sup>] por [OH<sup>−</sup>] na água",
      "A soma de [H<sub>3</sub>O<sup>+</sup>] com [OH<sup>−</sup>] na água",
      "A concentração de H<sub>3</sub>O<sup>+</sup> na água pura",
      "A quantidade de sais dissolvidos na água"
    ],
    "correctIndex": 0,
    "explanation": "A água ioniza-se muito pouco. A 25 °C, [H<sub>3</sub>O<sup>+</sup>] × [OH<sup>−</sup>] = 1,0 × 10<sup>–14</sup>. Quando uma concentração sobe, a outra desce.",
    "distractorAnalysis": [
      "Está incorreta: K<sub>w</sub> é um produto; a soma, em água pura, é 2 × 10<sup>–7</sup>.",
      "Está incorreta: essa concentração é 1,0 × 10<sup>–7</sup> mol/dm<sup>3</sup>.",
      "Está incorreta: K<sub>w</sub> refere-se à ionização da própria água, e não a sais."
    ],
    "nursingApplication": "Por isso, ao aumentar o H<sup>+</sup> no sangue (acidose), a concentração de OH<sup>−</sup> diminui."
  },
  {
    "id": 12164,
    "topicId": 12,
    "question": "A 25 °C, uma solução tem [OH<sup>−</sup>] = 10<sup>–5</sup> mol/dm<sup>3</sup>. Qual é a concentração de H<sub>3</sub>O<sup>+</sup>?",
    "options": [
      "10<sup>–5</sup> mol/dm<sup>3</sup>",
      "10<sup>–19</sup> mol/dm<sup>3</sup>",
      "10<sup>9</sup> mol/dm<sup>3</sup>",
      "10<sup>–9</sup> mol/dm<sup>3</sup>"
    ],
    "correctIndex": 3,
    "explanation": "Usa-se o produto iónico da água para passar de uma concentração à outra.",
    "solution": [
      "Dados: [OH<sup>−</sup>] = 10<sup>–5</sup> mol/dm<sup>3</sup>; K<sub>w</sub> = 10<sup>–14</sup>",
      "Fórmula: [H<sub>3</sub>O<sup>+</sup>] = K<sub>w</sub> / [OH<sup>−</sup>]",
      "Substituição: 10<sup>–14</sup> / 10<sup>–5</sup> = 10<sup>(–14 + 5)</sup>",
      "Resultado: 10<sup>–9</sup> mol/dm<sup>3</sup>",
      "Conclusão: o pH é 9; a solução é básica."
    ],
    "distractorAnalysis": [
      "Está incorreta: as duas concentrações só são iguais numa solução neutra (10<sup>–7</sup>).",
      "Está incorreta: somaram-se os expoentes, em vez de dividir K<sub>w</sub> por [OH<sup>−</sup>].",
      "Está incorreta: há troca de sinal no expoente; uma concentração destas não existe."
    ],
    "nursingApplication": "Os sabões tradicionais têm pH próximo deste valor e podem irritar a pele frágil; nesses casos preferem-se produtos de pH ajustado."
  },
  {
    "id": 12165,
    "topicId": 12,
    "question": "Qual destes líquidos do corpo tem o pH mais baixo?",
    "options": [
      "Suco gástrico",
      "Sangue arterial",
      "Suco pancreático",
      "Urina"
    ],
    "correctIndex": 0,
    "explanation": "O estômago em jejum tem pH entre 1,5 e 3,5, por causa do HCl. É esta acidez que ativa a pepsina e destrói muitos microrganismos.",
    "distractorAnalysis": [
      "Está incorreta: o pH é de 7,35 a 7,45, ligeiramente básico.",
      "Está incorreta: é rico em bicarbonato e tem pH próximo de 8.",
      "Está incorreta: o pH varia entre 4,5 e 8, acima do pH do estômago em jejum."
    ],
    "nursingApplication": "Os vómitos repetidos fazem perder este ácido e podem provocar alcalose, além de desidratação."
  },
  {
    "id": 12166,
    "topicId": 12,
    "question": "O omeprazol reduz a produção de ácido no estômago. O que acontece ao pH gástrico?",
    "options": [
      "Desce, porque há menos H<sup>+</sup>.",
      "Sobe, porque há mais H<sup>+</sup>.",
      "Sobe, porque há menos H<sup>+</sup>.",
      "Mantém-se, porque o pH é fixo."
    ],
    "correctIndex": 2,
    "explanation": "O omeprazol inibe a bomba de protões das células do estômago. Com menos H<sup>+</sup>, o pH sobe.",
    "distractorAnalysis": [
      "Está incorreta: menos H<sup>+</sup> corresponde a pH mais alto.",
      "Está incorreta: o fármaco inibe a bomba que liberta H<sup>+</sup> para o estômago; por isso há menos.",
      "Está incorreta: o pH do estômago varia com as refeições e com os fármacos."
    ],
    "nursingApplication": "Ao verificar o pH do aspirado de uma sonda nasogástrica, deve ter-se em conta que este fármaco pode dar valores mais altos."
  },
  {
    "id": 12167,
    "topicId": 12,
    "question": "A pele saudável tem pH de cerca de 5 a 5,5. Que vantagem tem esta acidez?",
    "options": [
      "Facilita o crescimento de todas as bactérias.",
      "Neutraliza os ácidos que existem no sangue.",
      "Dissolve a camada de gordura que cobre a pele.",
      "Dificulta o crescimento de muitas bactérias."
    ],
    "correctIndex": 3,
    "explanation": "O «manto ácido» da pele dificulta a multiplicação de vários microrganismos e ajuda as enzimas que mantêm a barreira da pele.",
    "distractorAnalysis": [
      "Está incorreta: muitas bactérias que causam doença crescem melhor com pH próximo do neutro.",
      "Está incorreta: o pH do sangue é regulado pelos tampões, pelos pulmões e pelos rins.",
      "Está incorreta: a acidez ajuda a manter a barreira da pele, em vez de a dissolver."
    ],
    "nursingApplication": "Na pele em contacto com urina e fezes, o pH sobe e a barreira enfraquece; limpar depressa com um produto de pH próximo do da pele ajuda a protegê-la."
  },
  {
    "id": 12168,
    "topicId": 12,
    "question": "Duas soluções têm a mesma concentração: 0,1 mol/dm<sup>3</sup> de HCl e 0,1 mol/dm<sup>3</sup> de ácido acético. Qual tem o pH mais baixo?",
    "options": [
      "A de ácido acético, que se ioniza mais",
      "A de HCl, que se ioniza quase toda",
      "A de ácido acético, que tem mais átomos de H",
      "Têm o mesmo pH, por terem igual concentração"
    ],
    "correctIndex": 1,
    "explanation": "O HCl liberta quase todos os seus H<sup>+</sup>: pH = 1. O ácido acético liberta poucos: o pH é cerca de 2,9.",
    "distractorAnalysis": [
      "Está incorreta: o ácido acético é fraco: só cerca de 1 % das moléculas se ioniza.",
      "Está incorreta: só o H do grupo –COOH é cedido; o número total de H não decide o pH.",
      "Está incorreta: o pH depende da quantidade de H<sub>3</sub>O<sup>+</sup> que cada ácido liberta."
    ],
    "nursingApplication": "O vinagre pode ser usado na comida, mas o ácido clorídrico concentrado causa queimaduras graves."
  },
  {
    "id": 12169,
    "topicId": 12,
    "question": "O que acontece quando o ácido clorídrico (HCl) entra em contacto com a água?",
    "options": [
      "Formam-se H<sub>2</sub> e Cl<sub>2</sub>.",
      "Formam-se OH<sup>−</sup> e Cl<sup>−</sup>.",
      "Formam-se NaCl e H<sub>2</sub>O.",
      "Formam-se H<sub>3</sub>O<sup>+</sup> e Cl<sup>−</sup>."
    ],
    "correctIndex": 3,
    "explanation": "O HCl cede o seu H<sup>+</sup> a uma molécula de água, que passa a H<sub>3</sub>O<sup>+</sup>. O Cl<sup>−</sup> fica em solução.",
    "distractorAnalysis": [
      "Está incorreta: são gases que se obteriam por eletrólise, e não por contacto com a água.",
      "Está incorreta: o ácido cede H<sup>+</sup> à água; não forma OH<sup>−</sup>.",
      "Está incorreta: para formar NaCl, seria preciso juntar NaOH."
    ],
    "nursingApplication": "As células do estômago libertam H<sup>+</sup> e Cl<sup>−</sup> em separado, e é no interior do estômago que se forma o ácido."
  },
  {
    "id": 12170,
    "topicId": 12,
    "question": "Um doente tem pH do sangue de 7,0. Quantas vezes é maior a sua concentração de H<sup>+</sup>, em comparação com pH 7,4? (10<sup>0,4</sup> ≈ 2,5)",
    "options": [
      "0,4 vezes",
      "2,5 vezes",
      "4 vezes",
      "25 vezes"
    ],
    "correctIndex": 1,
    "explanation": "A concentração de H<sup>+</sup> calcula-se por 10<sup>–pH</sup>. A razão entre as duas é 10 elevado à diferença de pH.",
    "solution": [
      "Dados: pH do doente = 7,0; pH de referência = 7,4",
      "Fórmula: razão = 10<sup>(pH de referência − pH do doente)</sup>",
      "Substituição: 10<sup>(7,4 − 7,0)</sup> = 10<sup>0,4</sup>",
      "Resultado: cerca de 2,5 vezes"
    ],
    "distractorAnalysis": [
      "Está incorreta: é o inverso de 2,5: compararam-se os valores pela ordem contrária.",
      "Está incorreta: multiplicou-se a diferença de pH por 10, em vez de calcular 10<sup>0,4</sup>.",
      "Está incorreta: há um erro de vírgula: 10<sup>0,4</sup> ≈ 2,5."
    ],
    "nursingApplication": "Uma diferença que parece pequena no visor do analisador de gases pode ser, afinal, uma emergência."
  },
  {
    "id": 12171,
    "topicId": 12,
    "question": "A 25 °C, uma solução tem pH = 9. Qual é o seu pOH?",
    "options": [
      "9",
      "23",
      "5",
      "−9"
    ],
    "correctIndex": 2,
    "explanation": "A 25 °C, pH + pOH = 14.",
    "solution": [
      "Dados: pH = 9; T = 25 °C",
      "Fórmula: pOH = 14 − pH",
      "Substituição: pOH = 14 − 9",
      "Resultado: 5",
      "Conclusão: como o pH é maior do que 7, a solução é básica."
    ],
    "distractorAnalysis": [
      "Está incorreta: o pH e o pOH só são iguais numa solução neutra (7 e 7).",
      "Está incorreta: somou-se 14 ao pH, em vez de subtrair o pH de 14.",
      "Está incorreta: o pOH não é o simétrico do pH; os dois somam 14 a 25 °C."
    ],
    "nursingApplication": "Conhecer o pH de um produto de limpeza ajuda a escolher a proteção adequada, como luvas e óculos."
  },
  {
    "id": 12172,
    "topicId": 12,
    "question": "Uma pessoa entorna um produto muito ácido na mão. Porque não se deve tentar neutralizá-lo com uma base forte?",
    "options": [
      "A reação liberta calor e a base também queima.",
      "A reação absorve calor e a pele congela.",
      "A reação aumenta a força do ácido na pele.",
      "A reação não ocorre fora de um laboratório."
    ],
    "correctIndex": 0,
    "explanation": "Um ácido e uma base fortes reagem e libertam muito calor, o que agrava a queimadura. Se houver base a mais, também ela lesa a pele.",
    "distractorAnalysis": [
      "Está incorreta: a neutralização liberta calor, não o absorve.",
      "Está incorreta: a base consome o H<sup>+</sup>; o perigo está no calor e na própria base.",
      "Está incorreta: a neutralização ocorre em qualquer lugar onde os dois se encontrem."
    ],
    "nursingApplication": "O primeiro cuidado na maioria das queimaduras químicas é retirar a roupa contaminada e lavar com água corrente abundante, durante bastante tempo."
  },
  {
    "id": 12173,
    "topicId": 12,
    "question": "De que é formado um sistema tampão?",
    "options": [
      "De um ácido forte e de uma base forte",
      "De um ácido forte e da sua base conjugada",
      "De dois ácidos fracos sem base conjugada",
      "De um ácido fraco e da sua base conjugada"
    ],
    "correctIndex": 3,
    "explanation": "O ácido fraco cede H<sup>+</sup> quando se junta uma base. A base conjugada capta H<sup>+</sup> quando se junta um ácido. Assim, o pH varia pouco.",
    "distractorAnalysis": [
      "Está incorreta: os dois reagem e neutralizam-se; não resistem a novas variações de pH.",
      "Está incorreta: a base conjugada de um ácido forte quase não capta H<sup>+</sup>.",
      "Está incorreta: falta uma espécie que capte o H<sup>+</sup> que se junta."
    ],
    "nursingApplication": "O sangue tem vários tampões, que evitam mudanças bruscas de pH quando os músculos produzem ácido láctico."
  },
  {
    "id": 12174,
    "topicId": 12,
    "question": "Junta-se um pouco de ácido ao sangue. Que espécie do tampão bicarbonato capta o H<sup>+</sup>?",
    "options": [
      "H<sub>2</sub>CO<sub>3</sub>",
      "CO<sub>2</sub>",
      "HCO<sub>3</sub><sup>−</sup>",
      "Na<sup>+</sup>"
    ],
    "correctIndex": 2,
    "explanation": "O HCO<sub>3</sub><sup>−</sup> capta o H<sup>+</sup> e forma H<sub>2</sub>CO<sub>3</sub>, que se transforma em CO<sub>2</sub> e H<sub>2</sub>O. O CO<sub>2</sub> sai pelos pulmões.",
    "distractorAnalysis": [
      "Está incorreta: é o ácido do par: cede H<sup>+</sup>, não o capta.",
      "Está incorreta: não capta H<sup>+</sup>; forma-se quando o H<sub>2</sub>CO<sub>3</sub> se decompõe.",
      "Está incorreta: é um ião sem capacidade de captar H<sup>+</sup>."
    ],
    "nursingApplication": "Numa acidose metabólica, o bicarbonato da gasometria está baixo porque foi usado para captar ácido ou se perdeu."
  },
  {
    "id": 12175,
    "topicId": 12,
    "question": "Em que condições um tampão funciona melhor?",
    "options": [
      "Quando o pH está muito acima do seu pKa",
      "Quando o pH está próximo do seu pKa",
      "Quando o pH está muito abaixo do seu pKa",
      "Quando o tampão está muito diluído"
    ],
    "correctIndex": 1,
    "explanation": "Perto do pKa, há quantidades parecidas do ácido e da base conjugada. O tampão consegue responder nos dois sentidos.",
    "distractorAnalysis": [
      "Está incorreta: quase só existe a forma básica, e falta ácido para ceder H<sup>+</sup>.",
      "Está incorreta: quase só existe a forma ácida, e falta base para captar H<sup>+</sup>.",
      "Está incorreta: quanto menor a concentração, menos H<sup>+</sup> consegue captar ou ceder."
    ],
    "nursingApplication": "O tampão fosfato (pKa ≈ 6,8) é, por isso, eficaz dentro das células e na urina."
  },
  {
    "id": 12176,
    "topicId": 12,
    "question": "O tampão bicarbonato tem pKa de cerca de 6,1, longe de 7,4. Porque é, mesmo assim, tão importante no sangue?",
    "options": [
      "Os pulmões e os rins ajustam os seus componentes.",
      "O seu pKa passa a 7,4 quando entra no sangue.",
      "O bicarbonato é um ácido forte e abundante.",
      "As proteínas do sangue não têm efeito tampão."
    ],
    "correctIndex": 0,
    "explanation": "Os pulmões eliminam CO<sub>2</sub> e os rins regulam o HCO<sub>3</sub><sup>−</sup>. Como os dois componentes são renovados e o bicarbonato é abundante, o sistema é muito eficaz.",
    "distractorAnalysis": [
      "Está incorreta: o pKa mantém-se em cerca de 6,1 no plasma.",
      "Está incorreta: o HCO<sub>3</sub><sup>−</sup> atua como base no sangue; não é um ácido forte.",
      "Está incorreta: têm: a hemoglobina, por exemplo, é um tampão importante."
    ],
    "nursingApplication": "É por isto que a gasometria mede a PaCO<sub>2</sub> e o HCO<sub>3</sub><sup>−</sup>: um reflete o trabalho dos pulmões e o outro o dos rins."
  },
  {
    "id": 12177,
    "topicId": 12,
    "question": "No sangue normal, qual é a proporção aproximada entre HCO<sub>3</sub><sup>−</sup> e ácido carbónico (com o CO<sub>2</sub> dissolvido)?",
    "options": [
      "1 para 1",
      "1 para 20",
      "20 para 1",
      "2 para 1"
    ],
    "correctIndex": 2,
    "explanation": "Com HCO<sub>3</sub><sup>−</sup> de 24 mmol/L e CO<sub>2</sub> dissolvido de 1,2 mmol/L, a razão é 20. É esta razão que fixa o pH em cerca de 7,4.",
    "solution": [
      "Dados: [HCO<sub>3</sub><sup>−</sup>] = 24 mmol/L; [CO<sub>2</sub> dissolvido] = 1,2 mmol/L",
      "Fórmula: razão = [HCO<sub>3</sub><sup>−</sup>] / [CO<sub>2</sub>]",
      "Substituição: 24 / 1,2",
      "Resultado: 20 para 1"
    ],
    "distractorAnalysis": [
      "Está incorreta: só acontece quando o pH é igual ao pKa (6,1), um valor incompatível com a vida.",
      "Está incorreta: está trocado: há muito mais bicarbonato do que ácido.",
      "Está incorreta: com esta proporção, o pH seria de cerca de 6,4."
    ],
    "nursingApplication": "Se os dois valores mudarem na mesma proporção, o pH fica quase normal: é o que o corpo procura ao compensar."
  },
  {
    "id": 12178,
    "topicId": 12,
    "question": "Que função tem a anidrase carbónica dos glóbulos vermelhos?",
    "options": [
      "Transporta o oxigénio até aos tecidos.",
      "Quebra o bicarbonato em carbono e oxigénio.",
      "Impede a saída de CO<sub>2</sub> pelos pulmões.",
      "Acelera a reação entre CO<sub>2</sub> e água."
    ],
    "correctIndex": 3,
    "explanation": "A enzima acelera muito a reação CO<sub>2</sub> + H<sub>2</sub>O ⇌ H<sub>2</sub>CO<sub>3</sub>, nos dois sentidos. O H<sub>2</sub>CO<sub>3</sub> dá depois HCO<sub>3</sub><sup>−</sup> e H<sup>+</sup>.",
    "distractorAnalysis": [
      "Está incorreta: essa função é da hemoglobina.",
      "Está incorreta: a enzima não separa os átomos; interliga CO<sub>2</sub>, água e HCO<sub>3</sub><sup>−</sup>.",
      "Está incorreta: pelo contrário, nos pulmões ajuda a formar CO<sub>2</sub>, que é expirado."
    ],
    "nursingApplication": "A acetazolamida, usada no glaucoma e no mal de altitude, inibe esta enzima e faz aumentar a perda de bicarbonato na urina."
  },
  {
    "id": 12179,
    "topicId": 12,
    "question": "Quando o sangue fica ácido, como respondem os pulmões e os rins?",
    "options": [
      "Os pulmões em dias, os rins em poucos minutos",
      "Os pulmões em minutos, os rins em horas a dias",
      "Os pulmões e os rins respondem em segundos",
      "Os pulmões e os rins respondem em semanas"
    ],
    "correctIndex": 1,
    "explanation": "Os tampões atuam logo. A respiração muda em minutos e elimina mais CO<sub>2</sub>. Os rins eliminam H<sup>+</sup> e formam HCO<sub>3</sub><sup>−</sup>, o que leva horas a dias.",
    "distractorAnalysis": [
      "Está incorreta: está trocado: mudar a respiração é rápido; ajustar o bicarbonato é lento.",
      "Está incorreta: em segundos atuam apenas os tampões do sangue.",
      "Está incorreta: se demorassem tanto, a pessoa não sobrevivia a uma acidose aguda."
    ],
    "nursingApplication": "Um aumento da frequência respiratória pode ser o primeiro sinal visível de uma acidose metabólica."
  },
  {
    "id": 12180,
    "topicId": 12,
    "question": "Na gasometria arterial, qual é o intervalo normal do pH?",
    "options": [
      "7,35 a 7,45",
      "7,00 a 7,35",
      "6,80 a 7,80",
      "7,45 a 7,60"
    ],
    "correctIndex": 0,
    "explanation": "O pH do sangue arterial é ligeiramente básico e muito bem regulado. Abaixo de 7,35 há acidemia; acima de 7,45, alcalemia.",
    "distractorAnalysis": [
      "Está incorreta: estes valores correspondem a acidose.",
      "Está incorreta: são os limites aproximados compatíveis com a vida, e não os normais.",
      "Está incorreta: acima de 7,45 há alcalose."
    ],
    "nursingApplication": "Para um resultado fiável, retiram-se as bolhas de ar da seringa e envia-se logo a amostra ao laboratório."
  },
  {
    "id": 12181,
    "topicId": 12,
    "question": "Um doente tem pH 7,28, PaCO<sub>2</sub> 60 mmHg e HCO<sub>3</sub><sup>−</sup> 26 mmol/L. Qual é a alteração?",
    "options": [
      "Acidose metabólica",
      "Alcalose respiratória",
      "Alcalose metabólica",
      "Acidose respiratória"
    ],
    "correctIndex": 3,
    "explanation": "O pH está baixo: acidose. A PaCO<sub>2</sub> está alta (normal: 35 a 45 mmHg) e explica a descida. O HCO<sub>3</sub><sup>−</sup> está normal (22 a 26), por isso os rins ainda não compensaram.",
    "distractorAnalysis": [
      "Está incorreta: numa acidose metabólica, o HCO<sub>3</sub><sup>−</sup> estaria baixo; aqui está normal.",
      "Está incorreta: o pH está baixo, o que indica acidose.",
      "Está incorreta: o pH está baixo e o HCO<sub>3</sub><sup>−</sup> está normal."
    ],
    "nursingApplication": "É o que pode acontecer com uma sobredosagem de opioides: a respiração fica lenta e superficial e o CO<sub>2</sub> acumula-se."
  },
  {
    "id": 12182,
    "topicId": 12,
    "question": "Um doente tem pH 7,25, PaCO<sub>2</sub> 28 mmHg e HCO<sub>3</sub><sup>−</sup> 12 mmol/L. Qual é a interpretação correta?",
    "options": [
      "Acidose respiratória com compensação metabólica",
      "Alcalose respiratória com compensação metabólica",
      "Acidose metabólica com compensação respiratória",
      "Alcalose metabólica com compensação respiratória"
    ],
    "correctIndex": 2,
    "explanation": "O pH e o HCO<sub>3</sub><sup>−</sup> estão baixos: acidose metabólica. A PaCO<sub>2</sub> está baixa porque o doente respira mais para eliminar CO<sub>2</sub>.",
    "distractorAnalysis": [
      "Está incorreta: se a causa fosse respiratória, a PaCO<sub>2</sub> estaria alta.",
      "Está incorreta: a PaCO<sub>2</sub> está baixa, mas o pH indica acidose.",
      "Está incorreta: o pH e o HCO<sub>3</sub><sup>−</sup> estão baixos; na alcalose metabólica estariam altos."
    ],
    "nursingApplication": "É o padrão típico da cetoacidose diabética: importa avaliar a glicemia, os corpos cetónicos e o tipo de respiração."
  },
  {
    "id": 12183,
    "topicId": 12,
    "question": "Um doente ansioso tem pH 7,50, PaCO<sub>2</sub> 28 mmHg e HCO<sub>3</sub><sup>−</sup> 22 mmol/L. Qual é a alteração?",
    "options": [
      "Alcalose respiratória",
      "Alcalose metabólica",
      "Acidose respiratória",
      "Acidose metabólica"
    ],
    "correctIndex": 0,
    "explanation": "O pH está alto: alcalose. A PaCO<sub>2</sub> baixa explica a subida: o doente respira demasiado e elimina CO<sub>2</sub> a mais.",
    "distractorAnalysis": [
      "Está incorreta: na alcalose metabólica, o HCO<sub>3</sub><sup>−</sup> estaria alto; aqui não está.",
      "Está incorreta: o pH está alto e a PaCO<sub>2</sub> está baixa: é o contrário.",
      "Está incorreta: o pH está alto, o que exclui a acidose como alteração principal."
    ],
    "nursingApplication": "Pode haver formigueiro nas mãos e à volta da boca. Deve ajudar-se a pessoa a respirar mais devagar, depois de excluir causas graves, como a embolia pulmonar."
  },
  {
    "id": 12184,
    "topicId": 12,
    "question": "Na respiração de Kussmaul, profunda e rápida, da cetoacidose diabética, o que está o corpo a tentar fazer?",
    "options": [
      "Eliminar CO<sub>2</sub> para descer o pH",
      "Eliminar CO<sub>2</sub> para subir o pH",
      "Reter CO<sub>2</sub> para subir o pH",
      "Captar O<sub>2</sub> para produzir glicose"
    ],
    "correctIndex": 1,
    "explanation": "Os corpos cetónicos libertam H<sup>+</sup>, e o bicarbonato capta-o. Ao respirar mais, o doente elimina CO<sub>2</sub> e reduz a acidez.",
    "distractorAnalysis": [
      "Está incorreta: eliminar CO<sub>2</sub> retira ácido do sangue e faz subir o pH.",
      "Está incorreta: reter CO<sub>2</sub> aumentaria a acidez do sangue.",
      "Está incorreta: o problema é o excesso de ácidos cetónicos, e não a falta de oxigénio."
    ],
    "nursingApplication": "Esta respiração, com hálito a fruta e glicemia elevada, exige avaliação médica urgente."
  },
  {
    "id": 12185,
    "topicId": 12,
    "question": "Vómitos intensos e prolongados provocam, em geral, que alteração?",
    "options": [
      "Acidose metabólica",
      "Alcalose respiratória",
      "Alcalose metabólica",
      "Acidose respiratória"
    ],
    "correctIndex": 2,
    "explanation": "Com os vómitos, perde-se HCl do estômago. Fica menos H<sup>+</sup> e mais HCO<sub>3</sub><sup>−</sup> no sangue, e o pH sobe.",
    "distractorAnalysis": [
      "Está incorreta: é a alteração típica da diarreia, em que se perde bicarbonato.",
      "Está incorreta: esta resulta de respirar em excesso, e não de perder ácido gástrico.",
      "Está incorreta: esta resulta de respirar pouco e reter CO<sub>2</sub>."
    ],
    "nursingApplication": "Perde-se também potássio, sobretudo pela urina; por isso se vigiam os eletrólitos e o ritmo cardíaco."
  },
  {
    "id": 12186,
    "topicId": 12,
    "question": "Porque pode uma diarreia intensa causar acidose metabólica?",
    "options": [
      "Perde-se ácido gástrico nas fezes.",
      "Perde-se bicarbonato nas fezes.",
      "Retém-se CO<sub>2</sub> nos pulmões.",
      "Produz-se bicarbonato no cólon."
    ],
    "correctIndex": 1,
    "explanation": "Os líquidos do intestino, incluindo o suco pancreático, são ricos em HCO<sub>3</sub><sup>−</sup>. Na diarreia, perdem-se antes de serem reabsorvidos, e o sangue fica mais ácido.",
    "distractorAnalysis": [
      "Está incorreta: a perda de ácido gástrico ocorre nos vómitos e provoca alcalose.",
      "Está incorreta: reter CO<sub>2</sub> causa acidose respiratória.",
      "Está incorreta: se houvesse mais bicarbonato no sangue, o pH subiria."
    ],
    "nursingApplication": "Num bebé com diarreia, a respiração rápida pode ser sinal de acidose, e não de um problema nos pulmões."
  },
  {
    "id": 12187,
    "topicId": 12,
    "question": "Um doente com DPOC tem, há anos, a PaCO<sub>2</sub> elevada e o pH quase normal. O que explica o pH?",
    "options": [
      "Os rins aumentaram o bicarbonato no sangue.",
      "Os rins diminuíram o bicarbonato no sangue.",
      "Os pulmões eliminaram todo o CO<sub>2</sub> em excesso.",
      "O CO<sub>2</sub> deixou de formar ácido no sangue."
    ],
    "correctIndex": 0,
    "explanation": "O CO<sub>2</sub> retido acidifica o sangue. Em dias, os rins eliminam mais H<sup>+</sup> e formam mais HCO<sub>3</sub><sup>−</sup>. A razão entre o HCO<sub>3</sub><sup>−</sup> e o CO<sub>2</sub> dissolvido aproxima-se do normal, e o pH também.",
    "distractorAnalysis": [
      "Está incorreta: menos bicarbonato faria descer ainda mais o pH.",
      "Está incorreta: a PaCO<sub>2</sub> continua elevada; os pulmões não o conseguem fazer.",
      "Está incorreta: o CO<sub>2</sub> continua a formar H<sub>2</sub>CO<sub>3</sub>; o que mudou foi a quantidade de base."
    ],
    "nursingApplication": "Nestes doentes, o oxigénio é dado de forma controlada, em geral com um alvo de saturação de 88 a 92 %."
  },
  {
    "id": 12188,
    "topicId": 12,
    "question": "Nas alterações respiratórias do equilíbrio ácido–base, como variam o pH e a PaCO<sub>2</sub>?",
    "options": [
      "No mesmo sentido",
      "Só varia a PaCO<sub>2</sub>",
      "Só varia o pH",
      "Em sentidos opostos"
    ],
    "correctIndex": 3,
    "explanation": "O CO<sub>2</sub> forma ácido. Se a PaCO<sub>2</sub> sobe, o pH desce (acidose respiratória). Se a PaCO<sub>2</sub> desce, o pH sobe (alcalose respiratória).",
    "distractorAnalysis": [
      "Está incorreta: é o que acontece nas alterações metabólicas, entre o pH e o HCO<sub>3</sub><sup>−</sup>.",
      "Está incorreta: se não houver compensação total, o pH também muda.",
      "Está incorreta: a alteração respiratória define-se pela mudança da PaCO<sub>2</sub>."
    ],
    "nursingApplication": "Esta regra simples ajuda a ler uma gasometria: olha-se primeiro para o pH, depois para a PaCO<sub>2</sub> e, por fim, para o HCO<sub>3</sub><sup>−</sup>."
  },
  {
    "id": 12189,
    "topicId": 12,
    "question": "Como é que a hemoglobina ajuda a manter o pH do sangue?",
    "options": [
      "Capta H<sup>+</sup> em alguns dos seus aminoácidos.",
      "Liberta OH<sup>−</sup> quando transporta oxigénio.",
      "Transforma o CO<sub>2</sub> em oxigénio nos tecidos.",
      "Elimina H<sup>+</sup> diretamente pelos pulmões."
    ],
    "correctIndex": 0,
    "explanation": "A hemoglobina tem muitas histidinas, com cadeias laterais que captam ou cedem H<sup>+</sup> perto do pH 7. Sem oxigénio, capta H<sup>+</sup> com mais facilidade.",
    "distractorAnalysis": [
      "Está incorreta: a hemoglobina não liberta OH<sup>−</sup>; o efeito tampão resulta de captar e ceder H<sup>+</sup>.",
      "Está incorreta: nenhuma proteína do sangue faz essa transformação.",
      "Está incorreta: os pulmões eliminam CO<sub>2</sub>; os iões H<sup>+</sup> não passam para o ar."
    ],
    "nursingApplication": "Numa anemia grave, o sangue transporta menos oxigénio e perde também parte desta capacidade tampão."
  },
  {
    "id": 12190,
    "topicId": 12,
    "question": "Um doente em choque produz muito ácido láctico. Se não for tratado, que sequência é a mais provável?",
    "options": [
      "O HCO<sub>3</sub><sup>−</sup> sobe, o pH sobe e a respiração abranda.",
      "O HCO<sub>3</sub><sup>−</sup> desce, o pH sobe e a respiração abranda.",
      "O HCO<sub>3</sub><sup>−</sup> desce, o pH desce e a respiração acelera.",
      "O HCO<sub>3</sub><sup>−</sup> sobe, o pH desce e a respiração acelera."
    ],
    "correctIndex": 2,
    "explanation": "O ácido láctico cede H<sup>+</sup>, captado pelo HCO<sub>3</sub><sup>−</sup>. O bicarbonato e o pH descem. A respiração acelera para eliminar CO<sub>2</sub>.",
    "distractorAnalysis": [
      "Está incorreta: esta sequência é própria de uma alcalose metabólica.",
      "Está incorreta: com menos bicarbonato, o pH desce, e a respiração acelera para compensar.",
      "Está incorreta: o bicarbonato é gasto a captar H<sup>+</sup>; por isso desce."
    ],
    "nursingApplication": "O lactato no sangue mede-se várias vezes: se desce, é em geral um sinal de boa resposta ao tratamento."
  },
  {
    "id": 12191,
    "topicId": 12,
    "question": "Qual é a ordem correta dos níveis de organização, do mais simples para o mais complexo?",
    "options": [
      "Macromoléculas, monómeros, organelos, complexos, célula",
      "Monómeros, complexos, macromoléculas, organelos, célula",
      "Célula, organelos, complexos, macromoléculas, monómeros",
      "Monómeros, macromoléculas, complexos, organelos, célula"
    ],
    "correctIndex": 3,
    "explanation": "Moléculas pequenas unem-se em macromoléculas. Estas juntam-se em complexos, como as membranas e os ribossomas, que fazem parte dos organelos e da célula.",
    "distractorAnalysis": [
      "Está incorreta: os monómeros são as peças das macromoléculas, por isso vêm antes.",
      "Está incorreta: os complexos formam-se com macromoléculas já prontas.",
      "Está incorreta: esta é a ordem do mais complexo para o mais simples."
    ],
    "nursingApplication": "Uma alteração num só aminoácido, como na anemia falciforme, pode afetar todos os níveis, até ao doente."
  },
  {
    "id": 12192,
    "topicId": 12,
    "question": "Qual destas estruturas é um complexo de ARN e proteínas, sem membrana?",
    "options": [
      "Mitocôndria",
      "Ribossoma",
      "Lisossoma",
      "Núcleo"
    ],
    "correctIndex": 1,
    "explanation": "O ribossoma junta ARN ribossómico e proteínas. É onde se fabricam as proteínas da célula.",
    "distractorAnalysis": [
      "Está incorreta: é um organelo com duas membranas.",
      "Está incorreta: é um organelo rodeado por uma membrana, com enzimas digestivas.",
      "Está incorreta: é um organelo com um invólucro de duas membranas."
    ],
    "nursingApplication": "Alguns antibióticos, como a azitromicina e a gentamicina, atuam nos ribossomas das bactérias, que são diferentes dos nossos."
  },
  {
    "id": 12193,
    "topicId": 12,
    "question": "Que ligações mantêm unidos os monómeros de uma proteína e que interações mantêm unidas as várias moléculas de um complexo?",
    "options": [
      "Covalentes nos monómeros e fracas no complexo",
      "Fracas nos monómeros e covalentes no complexo",
      "Covalentes nos dois casos",
      "Fracas nos dois casos"
    ],
    "correctIndex": 0,
    "explanation": "Os aminoácidos ligam-se por ligações peptídicas, covalentes e fortes. Os complexos formam-se por muitas interações fracas, que permitem montar e desmontar as estruturas.",
    "distractorAnalysis": [
      "Está incorreta: está trocado: a cadeia de aminoácidos é covalente.",
      "Está incorreta: os complexos, como as membranas, mantêm-se sobretudo por interações não covalentes.",
      "Está incorreta: se a cadeia fosse mantida por interações fracas, desfazia-se facilmente com o calor."
    ],
    "nursingApplication": "Os detergentes destroem as membranas de muitas bactérias e dos vírus com invólucro, porque perturbam as interações fracas, sem precisarem de quebrar ligações covalentes."
  },
  {
    "id": 12194,
    "topicId": 12,
    "question": "Qual destas macromoléculas guarda a informação genética?",
    "options": [
      "Glicogénio",
      "Colagénio",
      "Celulose",
      "ADN"
    ],
    "correctIndex": 3,
    "explanation": "A ordem das bases do ADN contém as instruções para fabricar as proteínas. Os ácidos nucleicos são as macromoléculas que guardam a informação genética.",
    "distractorAnalysis": [
      "Está incorreta: guarda energia sob a forma de glicose, e não informação.",
      "Está incorreta: é uma proteína de suporte dos tecidos.",
      "Está incorreta: é um polímero de glicose que dá suporte às plantas."
    ],
    "nursingApplication": "Os testes genéticos leem esta sequência a partir de uma amostra de sangue ou de saliva, o que exige identificação correta e consentimento informado."
  },
  {
    "id": 12195,
    "topicId": 12,
    "question": "Porque é que os lípidos não são considerados polímeros?",
    "options": [
      "Não têm átomos de carbono na sua estrutura.",
      "Não têm ligações covalentes na sua estrutura.",
      "Não são cadeias de monómeros repetidos.",
      "Não existem nas células dos seres humanos."
    ],
    "correctIndex": 2,
    "explanation": "Um triglicérido tem glicerol e três ácidos gordos, mas não forma uma cadeia que se possa alongar com novas unidades. As proteínas, os polissacáridos e os ácidos nucleicos são polímeros.",
    "distractorAnalysis": [
      "Está incorreta: os lípidos são ricos em carbono e hidrogénio.",
      "Está incorreta: os seus átomos estão unidos por ligações covalentes.",
      "Está incorreta: existem em todas as células, por exemplo nas membranas."
    ],
    "nursingApplication": "Os lípidos continuam a ser essenciais: reserva de energia, membranas, hormonas e absorção de vitaminas lipossolúveis."
  },
  {
    "id": 12196,
    "topicId": 12,
    "question": "Além do núcleo, que organelo das células humanas tem ADN próprio?",
    "options": [
      "O ribossoma",
      "A mitocôndria",
      "O complexo de Golgi",
      "O lisossoma"
    ],
    "correctIndex": 1,
    "explanation": "A mitocôndria tem uma pequena molécula de ADN circular, herdada em regra da mãe. Nas plantas, os cloroplastos também têm ADN próprio.",
    "distractorAnalysis": [
      "Está incorreta: tem ARN e proteínas, mas não tem ADN.",
      "Está incorreta: modifica e distribui proteínas; não tem ADN.",
      "Está incorreta: digere materiais da célula; não tem ADN."
    ],
    "nursingApplication": "As doenças mitocondriais afetam sobretudo os órgãos que gastam mais energia, como o cérebro, o coração e os músculos."
  },
  {
    "id": 12197,
    "topicId": 12,
    "question": "O piruvato (CH<sub>3</sub>–CO–COO<sup>−</sup>) transforma-se em lactato (CH<sub>3</sub>–CH(OH)–COO<sup>−</sup>). Que grupo funcional muda?",
    "options": [
      "O álcool passa a cetona.",
      "O carboxilato passa a aldeído.",
      "A cetona passa a álcool.",
      "O metilo passa a carboxilo."
    ],
    "correctIndex": 2,
    "explanation": "O C=O do meio (cetona) recebe hidrogénio e passa a –CH(OH)–, um álcool. É uma redução, que aumenta quando falta oxigénio. Nos glóbulos vermelhos, que não têm mitocôndrias, ocorre mesmo com oxigénio.",
    "distractorAnalysis": [
      "Está incorreta: esta é a reação inversa, de lactato para piruvato.",
      "Está incorreta: o grupo –COO<sup>−</sup> é igual nas duas moléculas.",
      "Está incorreta: o grupo –CH<sub>3</sub> não se altera nesta reação."
    ],
    "nursingApplication": "O lactato elevado no sangue pode indicar que os tecidos não recebem oxigénio suficiente, como no choque."
  },
  {
    "id": 12198,
    "topicId": 12,
    "question": "Em jejum, que macromolécula do fígado ajuda a manter a glicemia durante as primeiras 12 a 24 horas?",
    "options": [
      "Amido",
      "ADN",
      "Celulose",
      "Glicogénio"
    ],
    "correctIndex": 3,
    "explanation": "O glicogénio é um polímero de glicose. O fígado degrada-o e liberta glicose para o sangue. À medida que esta reserva diminui, o fígado fabrica cada vez mais glicose a partir de outras moléculas.",
    "distractorAnalysis": [
      "Está incorreta: é a reserva de glicose das plantas; no corpo humano, é apenas digerido.",
      "Está incorreta: guarda informação genética e não serve de reserva de energia.",
      "Está incorreta: os seres humanos não têm enzimas para a digerir."
    ],
    "nursingApplication": "O glucagon usado na hipoglicemia grave liberta esta reserva; se o glicogénio estiver esgotado, o efeito é menor."
  },
  {
    "id": 12199,
    "topicId": 12,
    "question": "Qual é o monómero das proteínas?",
    "options": [
      "Aminoácido",
      "Nucleótido",
      "Glicose",
      "Ácido gordo"
    ],
    "correctIndex": 0,
    "explanation": "As proteínas são cadeias de aminoácidos unidos por ligações peptídicas. São 20 os aminoácidos mais comuns, e a sua ordem determina a forma e a função da proteína.",
    "distractorAnalysis": [
      "Está incorreta: é o monómero dos ácidos nucleicos.",
      "Está incorreta: é o monómero do glicogénio e do amido.",
      "Está incorreta: faz parte de muitos lípidos, que não são polímeros."
    ],
    "nursingApplication": "Uma pessoa com uma úlcera por pressão precisa de mais proteínas para cicatrizar; a avaliação nutricional faz parte do plano de cuidados."
  },
  {
    "id": 12200,
    "topicId": 12,
    "question": "Uma proteína tem 100 aminoácidos numa só cadeia. Quantas moléculas de água se libertaram ao formá-la?",
    "options": [
      "100",
      "99",
      "101",
      "200"
    ],
    "correctIndex": 1,
    "explanation": "Cada ligação peptídica liberta uma molécula de água. Uma cadeia linear com 100 aminoácidos tem 99 ligações.",
    "solution": [
      "Dados: 100 aminoácidos numa cadeia linear",
      "Fórmula: moléculas de água = número de aminoácidos − 1",
      "Substituição: 100 − 1",
      "Resultado: 99"
    ],
    "distractorAnalysis": [
      "Está incorreta: é o número de aminoácidos; o número de ligações é menor numa unidade.",
      "Está incorreta: somou-se 1, em vez de subtrair.",
      "Está incorreta: cada ligação liberta uma molécula de água, e não duas por aminoácido."
    ],
    "nursingApplication": "A digestão faz o caminho inverso: gasta a mesma quantidade de água para separar os aminoácidos."
  }
];
