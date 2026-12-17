/**
 * BANCO DE QUESTÕES - BIOQUÍMICA, TÓPICO 1
 * Introdução à Bioquímica e compostos orgânicos: célula procariótica e eucariótica,
 * metabolismo, insulina e ligações clínicas, bioelementos, carbono, hidrocarbonetos,
 * compostos aromáticos e grupos funcionais nas biomoléculas
 * Total de Questões: 200 (IDs 11001 a 11200; topicId 11 = Bioquímica, Tópico 1)
 */

const BQ_TOPIC_1_QUESTIONS = [
  {
    "id": 11001,
    "topicId": 11,
    "question": "Porque se diz que a célula é a unidade básica da vida?",
    "options": [
      "É a menor estrutura capaz de realizar as funções da vida.",
      "É a menor partícula que entra na constituição da matéria.",
      "É a estrutura que forma os tecidos apenas nos animais.",
      "É a molécula que guarda a informação genética dos seres."
    ],
    "correctIndex": 0,
    "explanation": "Todos os seres vivos são formados por uma ou mais células. Os átomos e as moléculas que as constituem não têm, isolados, as propriedades da vida: estas só surgem ao nível da célula.",
    "distractorAnalysis": [
      "Está incorreta: essa descrição aproxima-se do átomo; um átomo isolado não se alimenta, não se divide nem responde a estímulos.",
      "Está incorreta: todos os seres vivos são formados por células, incluindo plantas, fungos e bactérias, e muitos têm uma só célula.",
      "Está incorreta: essa molécula é o ADN, que se encontra dentro da célula, mas não é, por si só, um ser vivo."
    ],
    "nursingApplication": "Uma lesão por pressão começa com a morte de células da pele e dos tecidos profundos privados de oxigénio, antes de a ferida ser visível."
  },
  {
    "id": 11002,
    "topicId": 11,
    "question": "Ao microscópio observa-se uma célula sem núcleo, com o ADN livre no citoplasma e sem mitocôndrias. A que organismo pode pertencer?",
    "options": [
      "A um fungo, porque é uma célula eucariótica simples.",
      "A uma planta, porque lhe faltam os organelos animais.",
      "A um ser humano, porque é uma célula muito pequena.",
      "A uma bactéria, porque é uma célula procariótica."
    ],
    "correctIndex": 3,
    "explanation": "ADN livre no citoplasma, sem membrana nuclear, e ausência de organelos membranares são as características das células procarióticas, de que as bactérias são o exemplo.",
    "distractorAnalysis": [
      "Está incorreta: os fungos são eucariontes: têm núcleo com membrana e organelos membranares, como as mitocôndrias.",
      "Está incorreta: as células vegetais são eucarióticas, com núcleo e organelos membranares, incluindo mitocôndrias.",
      "Está incorreta: as células humanas são eucarióticas; o tamanho não explica a ausência simultânea de núcleo organizado e ADN livre no citoplasma."
    ],
    "nursingApplication": "Numa urocultura, o laboratório procura bactérias, células procarióticas que podem causar infeção urinária."
  },
  {
    "id": 11003,
    "topicId": 11,
    "question": "Que forma tem, em geral, o ADN das células procarióticas?",
    "options": [
      "Linear, com duas extremidades livres.",
      "Circular, sem extremidades livres.",
      "Circular, envolvido por uma membrana.",
      "Linear, dividido por vários núcleos."
    ],
    "correctIndex": 1,
    "explanation": "Nas células procarióticas o ADN é geralmente uma molécula circular, livre no citoplasma. Nas eucarióticas, o ADN do núcleo é linear e está rodeado pela membrana nuclear.",
    "distractorAnalysis": [
      "Está incorreta: o ADN linear é característico do núcleo das células eucarióticas.",
      "Está incorreta: a forma está certa, mas nos procariontes o ADN está livre no citoplasma, sem membrana nuclear.",
      "Está incorreta: os procariontes não têm núcleo, e o seu ADN é geralmente circular."
    ],
    "nursingApplication": "Os testes de biologia molecular que identificam bactérias numa amostra do utente detetam sequências do ADN bacteriano."
  },
  {
    "id": 11004,
    "topicId": 11,
    "question": "Que característica permite distinguir uma célula eucariótica de uma procariótica?",
    "options": [
      "A presença de ADN no seu interior.",
      "A capacidade de realizar reações químicas.",
      "A presença de organelos membranares.",
      "A presença de citoplasma na célula."
    ],
    "correctIndex": 2,
    "explanation": "As células eucarióticas têm compartimentos delimitados por membranas, como o núcleo e as mitocôndrias. As procarióticas não têm organelos membranares.",
    "distractorAnalysis": [
      "Está incorreta: os dois tipos de célula têm ADN; o que muda é a sua localização e a sua forma.",
      "Está incorreta: todas as células vivas realizam reações químicas, incluindo as bactérias.",
      "Está incorreta: ambas têm citoplasma; nos procariontes é aí que se encontra o ADN."
    ],
    "nursingApplication": "Os eritrócitos maduros são uma exceção curiosa: são células humanas que perderam o núcleo e as mitocôndrias para transportar mais hemoglobina."
  },
  {
    "id": 11005,
    "topicId": 11,
    "question": "Qual das opções apresenta as dimensões típicas das células procarióticas e das eucarióticas, por esta ordem?",
    "options": [
      "Cerca de 10–100 µm e cerca de 1–10 µm.",
      "Cerca de 1–10 nm e cerca de 10–100 nm.",
      "Cerca de 1–10 mm e cerca de 10–100 mm.",
      "Cerca de 1–10 µm e cerca de 10–100 µm."
    ],
    "correctIndex": 3,
    "explanation": "As células procarióticas medem tipicamente 1 a 10 µm e as eucarióticas 10 a 100 µm, isto é, são cerca de dez vezes maiores em comprimento. Há exceções, como as bactérias mais pequenas, com 0,2 a 0,3 µm.",
    "distractorAnalysis": [
      "Está incorreta: a ordem está trocada: as células eucarióticas são, em regra, as maiores.",
      "Está incorreta: os valores estão na escala das moléculas e dos vírus; as células medem-se em micrómetros.",
      "Está incorreta: células de milímetros a centímetros seriam visíveis a olho nu, o que não acontece na maioria dos casos."
    ],
    "nursingApplication": "Como a maioria das células não se vê a olho nu, o exame do sedimento urinário, com leucócitos e bactérias, faz-se ao microscópio."
  },
  {
    "id": 11006,
    "topicId": 11,
    "question": "Uma célula observada numa amostra mede 50 µm, tem núcleo com membrana e mitocôndrias. Como deve ser classificada?",
    "options": [
      "Procariótica, porque tem menos de 100 µm.",
      "Procariótica, porque tem mitocôndrias próprias.",
      "Eucariótica, pela estrutura e pela dimensão.",
      "Eucariótica, porque o ADN está no citoplasma."
    ],
    "correctIndex": 2,
    "explanation": "Núcleo com membrana e mitocôndrias são próprios das células eucarióticas, e 50 µm está dentro do intervalo habitual (cerca de 10 a 100 µm).",
    "distractorAnalysis": [
      "Está incorreta: a dimensão típica dos procariontes é de 1 a 10 µm e, além disso, estes não têm núcleo nem mitocôndrias.",
      "Está incorreta: as mitocôndrias são organelos membranares, ausentes nos procariontes.",
      "Está incorreta: a classificação está certa, mas a razão não: nos eucariontes o ADN principal está dentro do núcleo."
    ],
    "nursingApplication": "Numa citologia do colo do útero observam-se células humanas, e as alterações do tamanho e da forma do núcleo são um dos sinais pesquisados."
  },
  {
    "id": 11007,
    "topicId": 11,
    "question": "A cândida é um fungo que pode causar infeção da mucosa oral. Que tipo de célula tem este microrganismo?",
    "options": [
      "Eucariótica, com núcleo e organelos membranares.",
      "Procariótica, como todos os outros microrganismos.",
      "Procariótica, com ADN circular no citoplasma.",
      "Eucariótica, mas sem qualquer organelo membranar."
    ],
    "correctIndex": 0,
    "explanation": "Ser microscópico não significa ser procarionte. Os fungos, tal como as plantas e os animais, têm células eucarióticas; as bactérias são procariontes.",
    "distractorAnalysis": [
      "Está incorreta: nem todos os microrganismos são procariontes: as bactérias são, mas os fungos são eucariontes.",
      "Está incorreta: essa descrição corresponde a uma bactéria, não a um fungo.",
      "Está incorreta: os eucariontes caracterizam-se precisamente por terem organelos membranares, como as mitocôndrias."
    ],
    "nursingApplication": "A candidíase oral trata-se com antifúngicos, e não com antibacterianos, porque o agente é um fungo e não uma bactéria."
  },
  {
    "id": 11008,
    "topicId": 11,
    "question": "As menores células conhecidas são bactérias com cerca de 0,2 µm. Sabendo que 1 µm = 1000 nm, qual é esta dimensão em nanómetros?",
    "options": [
      "20 nm",
      "200 nm",
      "2000 nm",
      "0,0002 nm"
    ],
    "correctIndex": 1,
    "explanation": "O nanómetro é mil vezes menor do que o micrómetro. Por isso, para converter µm em nm multiplica-se por 1000: 0,2 × 1000 = 200 nm.",
    "solution": [
      "Dados: dimensão = 0,2 µm; 1 µm = 1000 nm",
      "Fórmula: dimensão em nm = dimensão em µm × 1000",
      "Substituição: 0,2 × 1000",
      "Resultado: 200 nm"
    ],
    "distractorAnalysis": [
      "Está incorreta: resulta de multiplicar por 100 em vez de 1000; 20 nm é menor do que qualquer célula.",
      "Está incorreta: resulta de multiplicar por 10 000; 2000 nm correspondem a 2 µm, o tamanho de uma bactéria comum.",
      "Está incorreta: resulta de dividir por 1000 em vez de multiplicar; ao passar para uma unidade menor, o número tem de aumentar."
    ],
    "nursingApplication": "Alguns filtros usados em terapêutica intravenosa têm poros de 0,2 µm, dimensão escolhida para reter bactérias."
  },
  {
    "id": 11009,
    "topicId": 11,
    "question": "Uma bactéria tem 2 µm de comprimento e uma célula humana tem 20 µm de diâmetro. Quantas destas bactérias, em fila, igualam o diâmetro da célula?",
    "options": [
      "40 bactérias",
      "18 bactérias",
      "100 bactérias",
      "10 bactérias"
    ],
    "correctIndex": 3,
    "explanation": "Para saber quantas vezes um comprimento cabe noutro, divide-se o maior pelo menor: 20 ÷ 2 = 10. Ilustra a diferença habitual de cerca de dez vezes entre procariontes e eucariontes.",
    "solution": [
      "Dados: bactéria = 2 µm; célula = 20 µm",
      "Fórmula: n = diâmetro da célula ÷ comprimento da bactéria",
      "Substituição: n = 20 ÷ 2",
      "Resultado: 10 bactérias"
    ],
    "distractorAnalysis": [
      "Está incorreta: resulta de multiplicar 20 por 2, quando se pretende saber quantas vezes 2 cabe em 20.",
      "Está incorreta: resulta de subtrair 2 a 20; uma diferença não indica quantas vezes um comprimento cabe no outro.",
      "Está incorreta: resulta de considerar 0,2 µm para o comprimento da bactéria, em vez de 2 µm."
    ],
    "nursingApplication": "Um neutrófilo consegue englobar e destruir várias bactérias porque estas são muito menores do que ele."
  },
  {
    "id": 11010,
    "topicId": 11,
    "question": "Qual das sequências está ordenada do nível mais simples para o mais complexo de organização?",
    "options": [
      "Átomo, molécula, célula, tecido, organismo.",
      "Molécula, átomo, célula, tecido, organismo.",
      "Átomo, célula, molécula, tecido, organismo.",
      "Átomo, molécula, tecido, célula, organismo."
    ],
    "correctIndex": 0,
    "explanation": "Os átomos ligam-se e formam moléculas; as moléculas organizam-se em células; as células semelhantes formam tecidos, estes formam órgãos e o conjunto constitui o organismo.",
    "distractorAnalysis": [
      "Está incorreta: as moléculas são formadas por átomos, por isso o átomo vem primeiro.",
      "Está incorreta: as células são formadas por moléculas, por isso a molécula vem antes da célula.",
      "Está incorreta: os tecidos são conjuntos de células, por isso a célula vem antes do tecido."
    ],
    "nursingApplication": "Na insuficiência cardíaca, a falha de um órgão reflete-se no organismo inteiro, por exemplo com cansaço e edemas."
  },
  {
    "id": 11011,
    "topicId": 11,
    "question": "O que têm em comum as células procarióticas e as eucarióticas?",
    "options": [
      "Ambas têm núcleo rodeado por membrana.",
      "Ambas têm mitocôndrias no citoplasma.",
      "Ambas têm ADN como material genético.",
      "Ambas têm, em geral, ADN circular livre."
    ],
    "correctIndex": 2,
    "explanation": "Os dois tipos de célula guardam a informação genética em ADN. A diferença está na organização: livre e geralmente circular nos procariontes, linear e dentro do núcleo nos eucariontes.",
    "distractorAnalysis": [
      "Está incorreta: só as células eucarióticas têm núcleo com membrana nuclear.",
      "Está incorreta: as mitocôndrias são organelos membranares, ausentes nos procariontes.",
      "Está incorreta: é uma característica dos procariontes; nos eucariontes o ADN do núcleo é linear."
    ],
    "nursingApplication": "Como bactérias e utente têm ADN diferente, um teste molecular consegue detetar o ADN de uma bactéria numa amostra humana."
  },
  {
    "id": 11012,
    "topicId": 11,
    "question": "Sobre as bactérias, qual das afirmações é FALSA?",
    "options": [
      "Têm uma estrutura interna mais simples.",
      "São células eucarióticas com núcleo definido.",
      "Têm o material genético no citoplasma.",
      "Não têm organelos rodeados por membrana."
    ],
    "correctIndex": 1,
    "explanation": "As bactérias são procariontes: não têm núcleo definido nem organelos membranares, e o seu ADN, geralmente circular, está no citoplasma.",
    "distractorAnalysis": [
      "Está incorreta: a afirmação é verdadeira: sem organelos membranares, a estrutura da bactéria é mais simples do que a de um eucarionte.",
      "Está incorreta: a afirmação é verdadeira: sem membrana nuclear, o ADN da bactéria está livre no citoplasma.",
      "Está incorreta: a afirmação é verdadeira: a ausência de organelos membranares é característica dos procariontes."
    ],
    "nursingApplication": "Conhecer o tipo de microrganismo ajuda a compreender porque se colhe a amostra para cultura antes de iniciar o antibiótico prescrito, sempre que possível."
  },
  {
    "id": 11013,
    "topicId": 11,
    "question": "Onde se encontra a maior parte do ADN de uma célula hepática humana?",
    "options": [
      "No citoplasma, livre e sem membrana.",
      "No núcleo, rodeado por uma membrana.",
      "Na membrana celular, junto aos recetores.",
      "No sangue que circula entre as células."
    ],
    "correctIndex": 1,
    "explanation": "A célula hepática é eucariótica: o seu ADN está no núcleo, delimitado pela membrana nuclear. Existe apenas uma pequena quantidade de ADN nas mitocôndrias.",
    "distractorAnalysis": [
      "Está incorreta: essa é a localização do ADN nas células procarióticas, como as bactérias.",
      "Está incorreta: a membrana contém lípidos e proteínas, como os recetores, e não guarda o material genético.",
      "Está incorreta: o ADN está dentro das células; o sangue transporta nutrientes, gases e células."
    ],
    "nursingApplication": "O cariótipo estuda os cromossomas do núcleo das células e, no adulto, costuma fazer-se a partir de uma amostra de sangue."
  },
  {
    "id": 11014,
    "topicId": 11,
    "question": "Um fármaco atua sobre as mitocôndrias. Em qual destas células NÃO pode ter esse efeito direto?",
    "options": [
      "Numa célula do músculo.",
      "Numa célula de um fungo.",
      "Numa bactéria do intestino.",
      "Numa célula de uma planta."
    ],
    "correctIndex": 2,
    "explanation": "As mitocôndrias são organelos membranares, existentes nas células eucarióticas. A bactéria é procariótica e não tem mitocôndrias.",
    "distractorAnalysis": [
      "Está incorreta: a célula muscular é eucariótica e tem muitas mitocôndrias, pois gasta muita energia.",
      "Está incorreta: os fungos são eucariontes e têm mitocôndrias.",
      "Está incorreta: as células vegetais são eucarióticas e também têm mitocôndrias."
    ],
    "nursingApplication": "Alguns fármacos têm efeitos adversos por lesarem as mitocôndrias das células humanas, o que justifica vigiar sintomas como a fraqueza muscular."
  },
  {
    "id": 11015,
    "topicId": 11,
    "question": "Muitos antibióticos atacam as bactérias com pouco dano para o utente. Que facto ajuda a explicar esta seletividade?",
    "options": [
      "As células bacterianas e as humanas têm estruturas diferentes.",
      "As células bacterianas são maiores e mais fáceis de atingir.",
      "As células humanas não têm material genético para atacar.",
      "As células bacterianas têm mais organelos membranares."
    ],
    "correctIndex": 0,
    "explanation": "As bactérias são procariontes e as células humanas são eucariontes. Um antibiótico que atue numa estrutura própria das bactérias, como a parede bacteriana, poupa em grande parte as células do utente.",
    "distractorAnalysis": [
      "Está incorreta: é o contrário: as bactérias medem cerca de 1 a 10 µm e são, em regra, menores do que as células humanas.",
      "Está incorreta: as células humanas têm ADN, no núcleo; a diferença está na organização da célula.",
      "Está incorreta: as bactérias são procariontes e não têm organelos membranares."
    ],
    "nursingApplication": "A seletividade não é total nem elimina os efeitos adversos: antes de administrar um antibiótico, confirmam-se as alergias do utente."
  },
  {
    "id": 11016,
    "topicId": 11,
    "question": "Qual das associações entre característica e tipo de célula está correta?",
    "options": [
      "Organelos membranares: célula procariótica.",
      "ADN livre no citoplasma: célula eucariótica.",
      "Estrutura interna complexa: célula procariótica.",
      "ADN linear no núcleo: célula eucariótica."
    ],
    "correctIndex": 3,
    "explanation": "Eucariontes: ADN linear, dentro do núcleo, organelos membranares e estrutura complexa. Procariontes: ADN geralmente circular, livre no citoplasma, sem organelos membranares e estrutura simples.",
    "distractorAnalysis": [
      "Está incorreta: os organelos membranares estão ausentes nos procariontes e presentes nos eucariontes.",
      "Está incorreta: nos eucariontes o ADN principal está no núcleo; livre no citoplasma é próprio dos procariontes.",
      "Está incorreta: os procariontes têm estrutura simples; a complexidade é dos eucariontes, com vários compartimentos."
    ],
    "nursingApplication": "Na técnica assética, o alvo inclui bactérias e fungos, microrganismos com tipos de célula muito diferentes."
  },
  {
    "id": 11017,
    "topicId": 11,
    "question": "Qual dos grupos é formado apenas por organismos com células eucarióticas?",
    "options": [
      "Seres humanos, plantas e bactérias.",
      "Fungos, bactérias e plantas.",
      "Bactérias, fungos e seres humanos.",
      "Seres humanos, plantas e fungos."
    ],
    "correctIndex": 3,
    "explanation": "Animais, plantas e fungos são formados por células eucarióticas. As bactérias são o exemplo de organismos procariontes.",
    "distractorAnalysis": [
      "Está incorreta: as bactérias são procariontes, por isso o grupo não é só de eucariontes.",
      "Está incorreta: os fungos e as plantas são eucariontes, mas as bactérias são procariontes.",
      "Está incorreta: o grupo inclui as bactérias, que não têm núcleo nem organelos membranares."
    ],
    "nursingApplication": "Os fungos têm células mais parecidas com as humanas do que as bactérias, razão pela qual alguns antifúngicos têm mais efeitos tóxicos para o utente."
  },
  {
    "id": 11018,
    "topicId": 11,
    "question": "Um colega afirma: «Se as bactérias não têm núcleo, então não têm ADN.» Como se corrige esta afirmação?",
    "options": [
      "Têm ADN, mas está dentro das mitocôndrias.",
      "Têm ADN, mas está livre no citoplasma.",
      "Não têm ADN e usam o ADN das células humanas.",
      "Têm núcleo, mas é pequeno e difícil de ver."
    ],
    "correctIndex": 1,
    "explanation": "A falta de núcleo significa apenas que não há membrana a delimitar o ADN. O material genético existe, é geralmente circular e encontra-se no citoplasma.",
    "distractorAnalysis": [
      "Está incorreta: as bactérias não têm mitocôndrias, que são organelos membranares.",
      "Está incorreta: as bactérias têm o seu próprio ADN e dividem-se de forma autónoma.",
      "Está incorreta: as bactérias não têm núcleo, qualquer que seja a ampliação usada."
    ],
    "nursingApplication": "As bactérias podem transmitir entre si genes de resistência aos antibióticos, um dos motivos para cumprir rigorosamente a higiene das mãos."
  },
  {
    "id": 11019,
    "topicId": 11,
    "question": "Qual é o objeto de estudo da bioquímica?",
    "options": [
      "As reações químicas que ocorrem nos seres vivos.",
      "As forças e os movimentos do corpo humano.",
      "A forma e a localização dos órgãos do corpo.",
      "As reações químicas da matéria sem vida."
    ],
    "correctIndex": 0,
    "explanation": "A bioquímica estuda as moléculas dos seres vivos e as reações químicas em que participam, como a degradação da glicose para obter energia.",
    "distractorAnalysis": [
      "Está incorreta: esse é o objeto da biomecânica, uma área da física aplicada ao corpo.",
      "Está incorreta: a forma e a localização dos órgãos são estudadas pela anatomia.",
      "Está incorreta: as reações da matéria não viva pertencem a outras áreas da química; a bioquímica centra-se nos organismos vivos."
    ],
    "nursingApplication": "Os valores das análises ao sangue, como a glicose ou a creatinina, refletem reações químicas que ocorrem no organismo do utente."
  },
  {
    "id": 11020,
    "topicId": 11,
    "question": "Qual destas perguntas é, sobretudo, uma questão de bioquímica?",
    "options": [
      "Que pressão exerce o sangue na parede da artéria?",
      "Em que região do abdómen se localiza o fígado?",
      "Como obtém a célula energia a partir da glicose?",
      "Que momento de força exerce o bíceps no cotovelo?"
    ],
    "correctIndex": 2,
    "explanation": "A transformação da glicose em energia utilizável é um conjunto de reações químicas que ocorre nas células, ou seja, o objeto da bioquímica.",
    "distractorAnalysis": [
      "Está incorreta: a pressão de um fluido sobre uma parede é um tema de física (hidrostática e hidrodinâmica).",
      "Está incorreta: a localização dos órgãos é um tema de anatomia.",
      "Está incorreta: os momentos de força são um tema de biomecânica."
    ],
    "nursingApplication": "Num utente em jejum prolongado, a célula passa a usar mais gorduras como fonte de energia, o que se reflete nas análises."
  },
  {
    "id": 11021,
    "topicId": 11,
    "question": "O que caracteriza o catabolismo?",
    "options": [
      "Sintetizar moléculas, com gasto de energia.",
      "Degradar moléculas para obter energia.",
      "Transportar moléculas de um órgão para outro.",
      "Armazenar moléculas sem as transformar."
    ],
    "correctIndex": 1,
    "explanation": "No catabolismo as substâncias, como as que provêm dos alimentos, são degradadas em moléculas mais simples e liberta-se energia que a célula aproveita, por exemplo sob a forma de ATP.",
    "distractorAnalysis": [
      "Está incorreta: a síntese de moléculas corresponde ao anabolismo.",
      "Está incorreta: o transporte pelo sangue não é, em si, uma via de degradação de moléculas.",
      "Está incorreta: o catabolismo implica transformação química: moléculas maiores dão origem a outras mais simples."
    ],
    "nursingApplication": "Num utente com sépsis o catabolismo aumenta, e a perda de massa muscular pode ser rápida se o aporte nutricional for insuficiente."
  },
  {
    "id": 11022,
    "topicId": 11,
    "question": "A célula junta aminoácidos para fabricar uma proteína de que necessita. Que tipo de processo é este?",
    "options": [
      "Anabolismo, porque há síntese de uma molécula maior.",
      "Catabolismo, porque há uso de moléculas dos alimentos.",
      "Catabolismo, porque a célula precisa de energia.",
      "Anabolismo, porque há degradação dos aminoácidos."
    ],
    "correctIndex": 0,
    "explanation": "O anabolismo é a biossíntese dos compostos de que a célula necessita. Formar uma proteína a partir de aminoácidos é um exemplo típico.",
    "distractorAnalysis": [
      "Está incorreta: a origem dos aminoácidos não define o processo; o que conta é que se constrói, e não se degrada, uma molécula.",
      "Está incorreta: no catabolismo a energia é obtida pela degradação; aqui constrói-se uma molécula, o que gasta energia.",
      "Está incorreta: é de facto anabolismo, mas os aminoácidos são unidos, não degradados."
    ],
    "nursingApplication": "Na cicatrização de uma ferida há síntese de proteínas como o colagénio, pelo que um aporte proteico adequado favorece o processo."
  },
  {
    "id": 11023,
    "topicId": 11,
    "question": "Durante o exercício, as células musculares degradam glicose e produzem ATP. Como se classifica esta transformação?",
    "options": [
      "É anabolismo: forma-se ATP, que é uma molécula nova.",
      "É anabolismo: o músculo aumenta de massa no exercício.",
      "Não é metabolismo: é apenas um processo mecânico.",
      "É catabolismo: degrada-se uma molécula e obtém-se energia."
    ],
    "correctIndex": 3,
    "explanation": "Degradar a glicose para obter energia, captada sob a forma de ATP, é catabolismo. Essa energia é depois usada, entre outras funções, na contração muscular.",
    "distractorAnalysis": [
      "Está incorreta: embora se forme ATP, a via no seu conjunto degrada a glicose para libertar energia, o que é catabolismo.",
      "Está incorreta: o aumento da massa muscular envolve síntese de proteínas, um processo diferente da degradação da glicose.",
      "Está incorreta: a contração é mecânica, mas a obtenção de energia a partir da glicose é uma sequência de reações químicas."
    ],
    "nursingApplication": "Num utente com diabetes tratado com insulina, o exercício aumenta o consumo de glicose e pode causar hipoglicemia, pelo que se vigia a glicemia."
  },
  {
    "id": 11024,
    "topicId": 11,
    "question": "Após uma cirurgia, o organismo produz novas proteínas para reparar os tecidos. Que processo predomina nessa reparação?",
    "options": [
      "Catabolismo, com degradação de compostos.",
      "Bioenergética, com fluxo de energia.",
      "Anabolismo, com síntese de compostos.",
      "Catabolismo, com síntese de compostos."
    ],
    "correctIndex": 2,
    "explanation": "Reparar um tecido exige fabricar moléculas novas, como o colagénio: é anabolismo. A energia necessária vem do catabolismo dos nutrientes.",
    "distractorAnalysis": [
      "Está incorreta: degradar moléculas liberta energia, mas reparar um tecido exige construir moléculas novas.",
      "Está incorreta: a bioenergética é um ramo da bioquímica que estuda a energia, não um processo de reparação dos tecidos.",
      "Está incorreta: a descrição está trocada: a síntese de compostos é anabolismo."
    ],
    "nursingApplication": "Na avaliação de um utente com ferida cirúrgica, um mau estado nutricional alerta para o risco de cicatrização mais lenta."
  },
  {
    "id": 11025,
    "topicId": 11,
    "question": "Como se relacionam, do ponto de vista energético, o catabolismo e o anabolismo?",
    "options": [
      "O anabolismo fornece energia que o catabolismo utiliza.",
      "Os dois libertam energia, que se perde como calor.",
      "O catabolismo fornece energia que o anabolismo utiliza.",
      "Os dois consomem energia que vem diretamente do oxigénio."
    ],
    "correctIndex": 2,
    "explanation": "O catabolismo degrada moléculas e liberta energia, em parte captada como ATP. O anabolismo usa essa energia para sintetizar os compostos de que a célula precisa.",
    "distractorAnalysis": [
      "Está incorreta: a relação está invertida: a síntese de moléculas gasta energia e a degradação liberta-a.",
      "Está incorreta: só a degradação liberta energia, e parte dela é aproveitada sob a forma de ATP.",
      "Está incorreta: o catabolismo liberta energia a partir dos nutrientes; o oxigénio participa em muitas vias, mas não é ele o combustível."
    ],
    "nursingApplication": "Se o utente ingere menos energia do que gasta, o organismo degrada as suas reservas, o que se nota na perda de peso."
  },
  {
    "id": 11026,
    "topicId": 11,
    "question": "Qual das associações está correta?",
    "options": [
      "Anabolismo: formação de glicogénio a partir de glicose.",
      "Catabolismo: formação de proteínas a partir de aminoácidos.",
      "Anabolismo: degradação do glicogénio em glicose.",
      "Catabolismo: formação de triglicéridos para reserva."
    ],
    "correctIndex": 0,
    "explanation": "Unir muitas moléculas de glicose para formar glicogénio é uma síntese, logo anabolismo. Degradar glicogénio, proteínas ou triglicéridos é catabolismo.",
    "distractorAnalysis": [
      "Está incorreta: juntar aminoácidos para formar proteínas é síntese, ou seja, anabolismo.",
      "Está incorreta: quebrar uma molécula grande em unidades menores é catabolismo.",
      "Está incorreta: formar triglicéridos é construir uma molécula maior a partir de menores, ou seja, anabolismo."
    ],
    "nursingApplication": "Após uma refeição, parte da glicose é guardada no fígado e no músculo como glicogénio, o que ajuda a evitar que a glicemia suba demasiado."
  },
  {
    "id": 11027,
    "topicId": 11,
    "question": "Um investigador determina a forma tridimensional de uma proteína. Em que ramo da bioquímica se enquadra este estudo?",
    "options": [
      "Bioquímica funcional",
      "Bioenergética",
      "Anabolismo",
      "Bioquímica estrutural"
    ],
    "correctIndex": 3,
    "explanation": "A bioquímica estrutural estuda a estrutura química e a forma tridimensional das biomoléculas. A forma é importante porque condiciona a função.",
    "distractorAnalysis": [
      "Está incorreta: a bioquímica funcional estuda o papel das biomoléculas na célula, e não a sua forma em si.",
      "Está incorreta: a bioenergética estuda o fluxo de energia nas células vivas.",
      "Está incorreta: o anabolismo é um conjunto de reações de síntese, não um ramo da bioquímica."
    ],
    "nursingApplication": "Um frasco de insulina congelado não deve ser usado, porque a proteína pode perder a forma e, com ela, a atividade."
  },
  {
    "id": 11028,
    "topicId": 11,
    "question": "O que estuda a bioquímica funcional?",
    "options": [
      "A forma tridimensional que as biomoléculas adotam.",
      "O papel que as biomoléculas desempenham na célula.",
      "O fluxo de energia que ocorre nas células vivas.",
      "O funcionamento mecânico das articulações do corpo."
    ],
    "correctIndex": 1,
    "explanation": "A bioquímica funcional procura saber o que fazem as biomoléculas: por exemplo, que a hemoglobina transporta oxigénio ou que a insulina regula a glicemia.",
    "distractorAnalysis": [
      "Está incorreta: o estudo da forma tridimensional pertence à bioquímica estrutural.",
      "Está incorreta: o estudo do fluxo de energia pertence à bioenergética.",
      "Está incorreta: a mecânica das articulações pertence à biomecânica, não à bioquímica."
    ],
    "nursingApplication": "Saber a função da hemoglobina ajuda a compreender porque um utente com anemia se cansa com pequenos esforços."
  },
  {
    "id": 11029,
    "topicId": 11,
    "question": "Uma equipa mede quanta energia a célula obtém da glicose e como a utiliza. A que ramo da bioquímica pertence este trabalho?",
    "options": [
      "Bioquímica estrutural",
      "Bioquímica funcional",
      "Biossíntese",
      "Bioenergética"
    ],
    "correctIndex": 3,
    "explanation": "A bioenergética estuda o fluxo de energia nas células vivas: de onde vem, como é captada (por exemplo, em ATP) e em que é gasta.",
    "distractorAnalysis": [
      "Está incorreta: a bioquímica estrutural trata da estrutura química e da forma das biomoléculas, não das trocas de energia.",
      "Está incorreta: a bioquímica funcional trata do papel das biomoléculas na célula; o fluxo de energia é o objeto específico de outro ramo.",
      "Está incorreta: a biossíntese é um tipo de processo (anabolismo), não um ramo da bioquímica."
    ],
    "nursingApplication": "No cálculo das necessidades energéticas de um utente com nutrição entérica estima-se a energia que o seu organismo gasta."
  },
  {
    "id": 11030,
    "topicId": 11,
    "question": "Sobre a hemoglobina, qual das perguntas pertence à bioquímica funcional?",
    "options": [
      "Quantas cadeias de aminoácidos tem a hemoglobina?",
      "Como transporta a hemoglobina o oxigénio no sangue?",
      "Que forma tridimensional tem a hemoglobina?",
      "Quanta energia gasta a célula a sintetizá-la?"
    ],
    "correctIndex": 1,
    "explanation": "A mesma molécula pode ser estudada sob três perspetivas: estrutural (como é), funcional (o que faz) e bioenergética (que energia envolve). Transportar oxigénio é a função da hemoglobina.",
    "distractorAnalysis": [
      "Está incorreta: o número e a organização das cadeias são aspetos da estrutura, estudados pela bioquímica estrutural.",
      "Está incorreta: a forma tridimensional é o objeto da bioquímica estrutural.",
      "Está incorreta: o gasto de energia é um tema da bioenergética."
    ],
    "nursingApplication": "A oximetria de pulso estima a percentagem de hemoglobina que transporta oxigénio no sangue arterial."
  },
  {
    "id": 11031,
    "topicId": 11,
    "question": "Qual das opções associa corretamente cada ramo da bioquímica ao seu objeto?",
    "options": [
      "Bioenergética: fluxo de energia nas células.",
      "Bioquímica estrutural: função das biomoléculas.",
      "Bioquímica funcional: forma das biomoléculas.",
      "Bioenergética: estrutura química das moléculas."
    ],
    "correctIndex": 0,
    "explanation": "Estrutural: estrutura e forma das biomoléculas. Funcional: papel das biomoléculas na célula. Bioenergética: fluxo de energia nas células vivas.",
    "distractorAnalysis": [
      "Está incorreta: a função é estudada pela bioquímica funcional; a estrutural trata da estrutura e da forma.",
      "Está incorreta: a forma tridimensional é estudada pela bioquímica estrutural.",
      "Está incorreta: a estrutura química pertence à bioquímica estrutural; a bioenergética trata da energia."
    ],
    "nursingApplication": "A febre aumenta o gasto energético do organismo, um aspeto da bioenergética com reflexo nas necessidades de líquidos e energia do utente."
  },
  {
    "id": 11032,
    "topicId": 11,
    "question": "Onde ocorre a maior parte das reações químicas do metabolismo?",
    "options": [
      "No lúmen do tubo digestivo.",
      "No plasma, fora das células.",
      "Dentro das células do organismo.",
      "Apenas no fígado e nos rins."
    ],
    "correctIndex": 2,
    "explanation": "O metabolismo, conjunto do catabolismo e do anabolismo, decorre nas células, que recebem os nutrientes pelo sangue e aí os transformam.",
    "distractorAnalysis": [
      "Está incorreta: no tubo digestivo ocorre a digestão dos alimentos, mas as vias do metabolismo decorrem nas células.",
      "Está incorreta: o plasma transporta nutrientes e produtos, mas a maioria das vias metabólicas ocorre dentro das células.",
      "Está incorreta: o fígado tem grande atividade metabólica, mas todas as células vivas realizam reações metabólicas."
    ],
    "nursingApplication": "Quando a perfusão de um tecido diminui, as células recebem menos oxigénio e nutrientes e o seu metabolismo altera-se, o que pode fazer subir o lactato."
  },
  {
    "id": 11033,
    "topicId": 11,
    "question": "Um utente em jejum prolongado perde gordura e músculo. Que processo explica, em primeiro lugar, esta perda?",
    "options": [
      "O anabolismo das reservas, para poupar energia.",
      "O anabolismo da glicose, por falta de alimento.",
      "A paragem de todas as reações químicas das células.",
      "O catabolismo das reservas, para obter energia."
    ],
    "correctIndex": 3,
    "explanation": "Sem aporte de alimentos, a célula obtém energia degradando as suas próprias reservas, primeiro o glicogénio e depois, sobretudo, gorduras e também proteínas: é catabolismo.",
    "distractorAnalysis": [
      "Está incorreta: o anabolismo constrói moléculas e gasta energia; não explica a redução das reservas.",
      "Está incorreta: a falta de alimento leva a degradar reservas e não a aumentar, no conjunto, a síntese de compostos.",
      "Está incorreta: as reações não param; se parassem, a célula morreria."
    ],
    "nursingApplication": "Pesar regularmente um utente com baixa ingestão alimentar ajuda a detetar cedo a perda de reservas."
  },
  {
    "id": 11034,
    "topicId": 11,
    "question": "Como se chama o conjunto de reações em que a célula produz os compostos de que necessita?",
    "options": [
      "Catabolismo",
      "Anabolismo",
      "Bioenergética",
      "Digestão"
    ],
    "correctIndex": 1,
    "explanation": "Anabolismo é sinónimo de biossíntese: a partir de moléculas simples, e com gasto de energia, a célula produz proteínas, lípidos, glicogénio e outros compostos.",
    "distractorAnalysis": [
      "Está incorreta: o catabolismo é o conjunto das reações de degradação, que fornecem energia.",
      "Está incorreta: a bioenergética é o ramo que estuda o fluxo de energia, não um conjunto de reações de síntese.",
      "Está incorreta: a digestão degrada os alimentos em moléculas absorvíveis; não produz os compostos da célula."
    ],
    "nursingApplication": "Na criança em crescimento o anabolismo predomina, o que torna importante registar o peso e a estatura nas consultas de vigilância."
  },
  {
    "id": 11035,
    "topicId": 11,
    "question": "Qual é o principal efeito da insulina sobre a glicemia?",
    "options": [
      "Baixa a glicemia, porque elimina a glicose diretamente pela urina.",
      "Aumenta a glicemia, porque retira a glicose do interior das células.",
      "Baixa a glicemia, porque facilita a entrada de glicose nas células.",
      "Aumenta a glicemia, porque transforma a glicose em energia no sangue."
    ],
    "correctIndex": 2,
    "explanation": "A insulina liga-se aos recetores das células, sobretudo do músculo e do tecido adiposo, e leva à entrada de glicose. Com menos glicose no sangue, a glicemia baixa.",
    "distractorAnalysis": [
      "Está incorreta: a insulina não atua eliminando glicose na urina; a glicose surge na urina quando a glicemia está muito alta.",
      "Está incorreta: a insulina faz o contrário: promove a entrada de glicose nas células e baixa a glicemia.",
      "Está incorreta: a glicose é usada dentro das células, e não no sangue, e a insulina baixa a glicemia."
    ],
    "nursingApplication": "Antes de administrar insulina rápida avalia-se a glicemia capilar, porque o fármaco pode provocar hipoglicemia."
  },
  {
    "id": 11036,
    "topicId": 11,
    "question": "Do ponto de vista químico, a insulina é:",
    "options": [
      "uma proteína, formada por aminoácidos.",
      "um lípido, formado por ácidos gordos.",
      "um glícido, formado por várias glicoses.",
      "um mineral, formado por iões de zinco."
    ],
    "correctIndex": 0,
    "explanation": "A insulina humana é uma pequena proteína com 51 aminoácidos, organizados em duas cadeias ligadas entre si.",
    "distractorAnalysis": [
      "Está incorreta: os ácidos gordos fazem parte dos lípidos; a insulina é formada por aminoácidos, em duas cadeias.",
      "Está incorreta: a insulina regula a glicose, mas não é formada por ela.",
      "Está incorreta: o zinco pode acompanhar a insulina nalgumas formulações, mas a hormona é uma molécula orgânica de aminoácidos."
    ],
    "nursingApplication": "Como é uma proteína, a insulina seria digerida se fosse tomada por via oral, por isso é administrada por via subcutânea ou intravenosa."
  },
  {
    "id": 11037,
    "topicId": 11,
    "question": "A insulina humana tem 51 aminoácidos em duas cadeias. Se a cadeia A tem 21, quantos tem a cadeia B?",
    "options": [
      "51 aminoácidos",
      "72 aminoácidos",
      "25 aminoácidos",
      "30 aminoácidos"
    ],
    "correctIndex": 3,
    "explanation": "O total é a soma das duas cadeias. Subtraindo ao total os aminoácidos da cadeia A obtém-se a cadeia B: 51 − 21 = 30.",
    "solution": [
      "Dados: total = 51 aminoácidos; cadeia A = 21 aminoácidos",
      "Fórmula: cadeia B = total − cadeia A",
      "Substituição: 51 − 21",
      "Resultado: 30 aminoácidos"
    ],
    "distractorAnalysis": [
      "Está incorreta: 51 é o total das duas cadeias, e não o número da cadeia B.",
      "Está incorreta: resulta de somar 51 e 21 em vez de subtrair.",
      "Está incorreta: resulta de dividir o total em duas partes quase iguais, mas as cadeias têm tamanhos diferentes."
    ],
    "nursingApplication": "Os análogos da insulina, de ação rápida ou prolongada, obtêm-se alterando ligeiramente a molécula, por exemplo trocando aminoácidos, o que muda a velocidade de absorção."
  },
  {
    "id": 11038,
    "topicId": 11,
    "question": "O que acontece logo depois de a insulina se ligar ao seu recetor na membrana da célula muscular?",
    "options": [
      "Gera-se um sinal que leva transportadores de glicose à membrana.",
      "A insulina entra na célula e transforma-se em glicose.",
      "O recetor solta-se da membrana e transporta a glicose no sangue.",
      "A membrana abre-se e deixa sair a glicose para o sangue."
    ],
    "correctIndex": 0,
    "explanation": "A ligação ao recetor desencadeia um sinal dentro da célula. Esse sinal leva vesículas com transportadores GLUT4 a fundirem-se com a membrana, e a glicose passa a entrar.",
    "distractorAnalysis": [
      "Está incorreta: a insulina é uma proteína que transmite um sinal; não se converte em glicose.",
      "Está incorreta: o recetor fica na membrana e transmite o sinal; a glicose circula dissolvida no plasma.",
      "Está incorreta: o efeito é a entrada de glicose na célula, e não a saída."
    ],
    "nursingApplication": "Na resistência à insulina, frequente na diabetes tipo 2, a hormona está presente mas o sinal dentro da célula é fraco."
  },
  {
    "id": 11039,
    "topicId": 11,
    "question": "Qual é a função do transportador GLUT4 na célula muscular?",
    "options": [
      "Produzir insulina quando a glicemia sobe.",
      "Degradar a glicose para formar ATP.",
      "Permitir a entrada de glicose na célula.",
      "Ligar a insulina à superfície da célula."
    ],
    "correctIndex": 2,
    "explanation": "O GLUT4 é uma proteína transportadora. Com o sinal da insulina passa das vesículas internas para a membrana e permite a entrada de glicose na célula.",
    "distractorAnalysis": [
      "Está incorreta: a insulina é produzida pelo pâncreas, não pelo transportador.",
      "Está incorreta: o GLUT4 apenas transporta a glicose através da membrana; a degradação ocorre depois, dentro da célula.",
      "Está incorreta: essa é a função do recetor da insulina, uma proteína diferente."
    ],
    "nursingApplication": "O exercício também aumenta a quantidade de GLUT4 na membrana do músculo, uma das razões para o recomendar a utentes com diabetes tipo 2."
  },
  {
    "id": 11040,
    "topicId": 11,
    "question": "Qual é a sequência correta da ação da insulina na célula?",
    "options": [
      "Entrada de glicose, sinal, ligação ao recetor, GLUT4 na membrana.",
      "Ligação ao recetor, sinal, GLUT4 na membrana, entrada de glicose.",
      "GLUT4 na membrana, ligação ao recetor, entrada de glicose, sinal.",
      "Sinal, GLUT4 na membrana, entrada de glicose, ligação ao recetor."
    ],
    "correctIndex": 1,
    "explanation": "A insulina liga-se ao recetor; gera-se um sinal na célula; as vesículas com GLUT4 fundem-se com a membrana; a glicose entra e é usada para obter energia ou armazenada.",
    "distractorAnalysis": [
      "Está incorreta: a entrada de glicose é o resultado final e depende da ligação prévia da insulina ao recetor.",
      "Está incorreta: é o sinal, gerado após a ligação ao recetor, que leva o GLUT4 à membrana.",
      "Está incorreta: sem a ligação ao recetor não há sinal, por isso esta etapa é a primeira."
    ],
    "nursingApplication": "Como há várias etapas até à descida da glicemia, o efeito da insulina subcutânea não é imediato, e reavalia-se a glicemia no tempo prescrito."
  },
  {
    "id": 11041,
    "topicId": 11,
    "question": "Depois de entrar na célula muscular, que destinos pode ter a glicose?",
    "options": [
      "Produzir ATP ou ser guardada como hemoglobina.",
      "Produzir ATP ou ser guardada como glicogénio.",
      "Formar insulina ou ser guardada como glicogénio.",
      "Formar oxigénio ou ser eliminada pela membrana."
    ],
    "correctIndex": 1,
    "explanation": "A glicose pode ser degradada para produzir ATP (catabolismo) ou unida a outras para formar glicogénio, uma forma de reserva (anabolismo).",
    "distractorAnalysis": [
      "Está incorreta: a hemoglobina é uma proteína dos eritrócitos; a reserva de glicose é o glicogénio.",
      "Está incorreta: a insulina é uma proteína feita a partir de aminoácidos no pâncreas, não a partir da glicose no músculo.",
      "Está incorreta: a degradação da glicose consome oxigénio e não o produz."
    ],
    "nursingApplication": "Antes de um exercício prolongado, um utente com diabetes pode precisar de ajustar a alimentação, porque o músculo vai gastar glicose e glicogénio."
  },
  {
    "id": 11042,
    "topicId": 11,
    "question": "Um utente não produz insulina. Porque fica a sua glicemia elevada?",
    "options": [
      "As células recebem glicose a mais e devolvem-na ao sangue.",
      "O sangue transforma as proteínas do plasma em glicose.",
      "Entra menos glicose nas células e ela acumula-se no sangue.",
      "Os recetores da insulina passam a produzir glicose."
    ],
    "correctIndex": 2,
    "explanation": "Sem insulina há poucos transportadores GLUT4 na membrana das células musculares e adiposas. A glicose entra menos, permanece no sangue e surge hiperglicemia. Além disso, o fígado liberta mais glicose para o sangue.",
    "distractorAnalysis": [
      "Está incorreta: sem insulina, entra menos glicose nas células do músculo e do tecido adiposo, e não mais.",
      "Está incorreta: esta transformação não ocorre no sangue; a glicose acumula-se porque entra menos nas células.",
      "Está incorreta: os recetores apenas recebem a hormona e transmitem um sinal; não produzem glicose."
    ],
    "nursingApplication": "Sede intensa, urina em grande quantidade e perda de peso podem ser os primeiros sinais de diabetes tipo 1 numa criança."
  },
  {
    "id": 11043,
    "topicId": 11,
    "question": "Um utente produz insulina, mas não o suficiente para compensar a má resposta das suas células à hormona. Que consequência é de esperar?",
    "options": [
      "Hipoglicemia, porque a insulina fica toda no sangue.",
      "Glicemia normal, porque basta existir insulina no sangue.",
      "Hipoglicemia, porque os recetores captam a glicose.",
      "Hiperglicemia, apesar de haver insulina no sangue."
    ],
    "correctIndex": 3,
    "explanation": "A descida da glicemia depende da hormona e da resposta da célula. Se os recetores ou o sinal não funcionam bem, a glicose entra menos e a glicemia sobe: é a resistência à insulina.",
    "distractorAnalysis": [
      "Está incorreta: a insulina só baixa a glicemia se as células responderem ao sinal; como respondem mal, a glicemia sobe.",
      "Está incorreta: não basta existir hormona: a célula tem de responder para que a glicose entre.",
      "Está incorreta: os recetores ligam insulina, não glicose, e a resposta fraca leva a uma glicemia mais alta."
    ],
    "nursingApplication": "Em utentes com diabetes tipo 2, a perda de peso e a atividade física melhoram a resposta das células à insulina."
  },
  {
    "id": 11044,
    "topicId": 11,
    "question": "Na ausência de insulina, entra alguma glicose nas células do organismo?",
    "options": [
      "Sim, algumas células captam glicose sem depender dela.",
      "Não, todas as células precisam dela para captar glicose.",
      "Não, porque a glicose só circula ligada à insulina.",
      "Sim, e por isso a sua falta não altera a glicemia."
    ],
    "correctIndex": 0,
    "explanation": "A insulina aumenta muito a entrada de glicose no músculo e no tecido adiposo, mas outras células captam-na por transportadores que não dependem da hormona.",
    "distractorAnalysis": [
      "Está incorreta: há células, como os neurónios e os eritrócitos, que captam glicose sem depender da insulina.",
      "Está incorreta: a glicose circula dissolvida no plasma, não ligada à insulina.",
      "Está incorreta: a primeira parte está certa, mas a falta de insulina causa hiperglicemia, porque o músculo e o tecido adiposo captam menos glicose."
    ],
    "nursingApplication": "O cérebro depende muito da glicose do sangue, por isso a hipoglicemia manifesta-se com confusão, irritabilidade ou perda de consciência."
  },
  {
    "id": 11045,
    "topicId": 11,
    "question": "Que análise rápida, feita junto do utente, permite vigiar a diabetes no dia a dia?",
    "options": [
      "O cariótipo",
      "O hemograma",
      "O colesterol LDL",
      "A glicemia capilar"
    ],
    "correctIndex": 3,
    "explanation": "Na diabetes vigia-se a glicose no sangue. Com uma gota de sangue capilar obtém-se o valor em segundos, o que permite ajustar os cuidados.",
    "distractorAnalysis": [
      "Está incorreta: o cariótipo estuda os cromossomas e serve, por exemplo, para confirmar a trissomia 21.",
      "Está incorreta: o hemograma avalia as células do sangue e a hemoglobina, útil na anemia.",
      "Está incorreta: o colesterol LDL relaciona-se com o risco de aterosclerose e não mede a glicose."
    ],
    "nursingApplication": "Lavar e secar as mãos do utente antes da punção evita que restos de açúcar na pele falseiem o resultado."
  },
  {
    "id": 11046,
    "topicId": 11,
    "question": "Que relação existe entre o colesterol LDL e a aterosclerose?",
    "options": [
      "O LDL elevado favorece a formação de placas nas artérias.",
      "O LDL elevado dissolve as placas já formadas nas artérias.",
      "O LDL baixo favorece a acumulação de placas nas artérias.",
      "O LDL só altera as veias, sem efeito nas artérias."
    ],
    "correctIndex": 0,
    "explanation": "As partículas LDL transportam colesterol no sangue. Em excesso, acumulam-se na parede das artérias e contribuem para as placas de ateroma, que estreitam o vaso.",
    "distractorAnalysis": [
      "Está incorreta: o LDL elevado contribui para as placas; não as dissolve.",
      "Está incorreta: é o LDL elevado que aumenta o risco, e um dos objetivos do tratamento é baixá-lo.",
      "Está incorreta: a aterosclerose é uma doença das artérias, e o LDL participa no seu desenvolvimento."
    ],
    "nursingApplication": "No ensino para a prevenção cardiovascular, aborda-se a alimentação, o exercício, a cessação tabágica e a adesão à terapêutica prescrita."
  },
  {
    "id": 11047,
    "topicId": 11,
    "question": "Um utente refere fadiga e apresenta palidez. Que alteração no hemograma é compatível com anemia?",
    "options": [
      "Hemoglobina aumentada",
      "Hemoglobina diminuída",
      "Glicemia aumentada",
      "LDL diminuído"
    ],
    "correctIndex": 1,
    "explanation": "Na anemia há menos hemoglobina, logo menos capacidade de transportar oxigénio. Daí a fadiga; a palidez deve-se à menor cor dada pela hemoglobina à pele e às mucosas.",
    "distractorAnalysis": [
      "Está incorreta: na anemia a hemoglobina está abaixo do valor de referência, e não acima.",
      "Está incorreta: a glicemia não faz parte do hemograma e relaciona-se com a diabetes.",
      "Está incorreta: o LDL não faz parte do hemograma e relaciona-se com o risco cardiovascular."
    ],
    "nursingApplication": "Para apreciar a palidez em utentes com pele escura, observam-se a conjuntiva e a mucosa oral."
  },
  {
    "id": 11048,
    "topicId": 11,
    "question": "Porque provoca a anemia cansaço com pequenos esforços?",
    "options": [
      "Entra demasiada glicose nas células do músculo.",
      "Há demasiado oxigénio ligado à hemoglobina.",
      "Chega menos oxigénio às células para obter energia.",
      "Os eritrócitos gastam a energia dos músculos."
    ],
    "correctIndex": 2,
    "explanation": "A hemoglobina transporta oxigénio. Se diminui, os tecidos recebem menos oxigénio, e as células obtêm menos energia dos nutrientes, sobretudo durante o esforço.",
    "distractorAnalysis": [
      "Está incorreta: a anemia afeta o transporte de oxigénio, e não a entrada de glicose nas células.",
      "Está incorreta: na anemia há menos hemoglobina e, por isso, menos oxigénio transportado.",
      "Está incorreta: os eritrócitos transportam oxigénio; não retiram energia aos músculos."
    ],
    "nursingApplication": "Num utente com anemia, planear períodos de repouso entre os cuidados ajuda a reduzir a fadiga."
  },
  {
    "id": 11049,
    "topicId": 11,
    "question": "Qual é a causa da anemia falciforme, ao nível molecular?",
    "options": [
      "A falta de ferro para formar a hemoglobina.",
      "A presença de um cromossoma a mais.",
      "A ausência total de hemoglobina no sangue.",
      "A troca de um aminoácido na hemoglobina."
    ],
    "correctIndex": 3,
    "explanation": "Basta trocar um aminoácido para mudar a forma e o comportamento da hemoglobina (HbS). Os eritrócitos podem então adquirir a forma de foice.",
    "distractorAnalysis": [
      "Está incorreta: a falta de ferro causa anemia ferropénica; na falciforme, a hemoglobina tem uma sequência alterada.",
      "Está incorreta: um cromossoma 21 a mais causa a trissomia 21, e não a anemia falciforme.",
      "Está incorreta: existe hemoglobina, mas numa forma alterada, a hemoglobina S."
    ],
    "nursingApplication": "É uma doença hereditária, pelo que a consulta de aconselhamento genético pode ser proposta às famílias afetadas."
  },
  {
    "id": 11050,
    "topicId": 11,
    "question": "Na anemia falciforme, como se explicam as crises de dor?",
    "options": [
      "Os eritrócitos em foice transportam glicose a mais.",
      "Os eritrócitos em foice obstruem pequenos vasos.",
      "Os eritrócitos em foice dilatam as artérias.",
      "Os eritrócitos em foice produzem placas de LDL."
    ],
    "correctIndex": 1,
    "explanation": "Os eritrócitos em foice são rígidos e podem bloquear vasos pequenos. O tecido recebe menos oxigénio, e surge dor, por vezes intensa.",
    "distractorAnalysis": [
      "Está incorreta: a alteração está na hemoglobina e na forma da célula, e não no transporte de glicose.",
      "Está incorreta: as células deformadas bloqueiam os vasos mais pequenos, o que reduz o fluxo de sangue.",
      "Está incorreta: as placas com colesterol pertencem à aterosclerose, um processo diferente."
    ],
    "nursingApplication": "Na crise dolorosa, a avaliação frequente da dor e a administração atempada da analgesia prescrita são prioridades."
  },
  {
    "id": 11051,
    "topicId": 11,
    "question": "A anemia falciforme mostra que a troca de um único aminoácido pode causar doença. Que ideia da bioquímica ilustra este facto?",
    "options": [
      "A função de uma molécula não depende da sua forma.",
      "A estrutura das proteínas não varia entre pessoas.",
      "A estrutura de uma molécula condiciona a sua função.",
      "A função das proteínas depende só da sua quantidade."
    ],
    "correctIndex": 2,
    "explanation": "A sequência de aminoácidos determina a forma da proteína, e a forma condiciona a função. Uma pequena alteração na hemoglobina deforma o eritrócito e prejudica a circulação.",
    "distractorAnalysis": [
      "Está incorreta: é o contrário: alterar a estrutura da hemoglobina altera o seu comportamento e o do eritrócito.",
      "Está incorreta: a doença mostra precisamente que há variações, algumas com consequências graves.",
      "Está incorreta: na anemia falciforme o problema principal é a qualidade da hemoglobina, alterada num aminoácido."
    ],
    "nursingApplication": "Na drepanocitose, a hidratação adequada é um dos cuidados importantes, porque a desidratação favorece a deformação dos eritrócitos."
  },
  {
    "id": 11052,
    "topicId": 11,
    "question": "Que exame confirma a trissomia 21?",
    "options": [
      "O cariótipo, que estuda os cromossomas.",
      "O hemograma, que estuda as células do sangue.",
      "A glicemia, que mede a glicose do sangue.",
      "O perfil lipídico, que mede o colesterol."
    ],
    "correctIndex": 0,
    "explanation": "Na trissomia 21 há três cromossomas 21 em vez de dois. O cariótipo mostra o conjunto dos cromossomas e permite confirmar o diagnóstico.",
    "distractorAnalysis": [
      "Está incorreta: o hemograma conta e caracteriza as células do sangue, mas não mostra o número de cromossomas.",
      "Está incorreta: a glicemia avalia o metabolismo da glicose, sem relação com o número de cromossomas.",
      "Está incorreta: o perfil lipídico avalia o risco cardiovascular e não deteta alterações dos cromossomas."
    ],
    "nursingApplication": "Durante a espera pelo resultado do cariótipo, o enfermeiro pode apoiar os pais e esclarecer dúvidas com linguagem simples."
  },
  {
    "id": 11053,
    "topicId": 11,
    "question": "Qual das associações entre doença e alteração está correta?",
    "options": [
      "Trissomia 21: um cromossoma a mais.",
      "Diabetes: um cromossoma a menos.",
      "Aterosclerose: hemoglobina alterada.",
      "Anemia falciforme: colesterol LDL alto."
    ],
    "correctIndex": 0,
    "explanation": "Diabetes: insulina e glicose. Aterosclerose: LDL. Anemia falciforme: hemoglobina S. Trissomia 21: um cromossoma 21 a mais.",
    "distractorAnalysis": [
      "Está incorreta: a diabetes resulta da falta de insulina ou de uma resposta deficiente a ela, e não da perda de um cromossoma.",
      "Está incorreta: a hemoglobina alterada relaciona-se com a anemia falciforme; na aterosclerose destaca-se o LDL.",
      "Está incorreta: a anemia falciforme deve-se à troca de um aminoácido na hemoglobina."
    ],
    "nursingApplication": "Conhecer a alteração de base de cada doença ajuda a perceber a razão das análises pedidas a cada utente."
  },
  {
    "id": 11054,
    "topicId": 11,
    "question": "Um utente com diabetes tem hálito com cheiro a acetona. O que pode indicar este sinal?",
    "options": [
      "Excesso de insulina, sugestivo de hipoglicemia.",
      "Excesso de colesterol, sugestivo de aterosclerose.",
      "Excesso de hemoglobina, sugestivo de boa oxigenação.",
      "Excesso de corpos cetónicos, sugestivo de cetoacidose."
    ],
    "correctIndex": 3,
    "explanation": "Sem insulina suficiente, o fígado produz corpos cetónicos a partir das gorduras. Um deles é a acetona, volátil, que se elimina em parte pelos pulmões.",
    "distractorAnalysis": [
      "Está incorreta: a cetoacidose surge por falta de insulina; a hipoglicemia não causa hálito a acetona.",
      "Está incorreta: o colesterol alto não altera o cheiro do hálito.",
      "Está incorreta: a hemoglobina não é volátil nem provoca cheiro a acetona."
    ],
    "nursingApplication": "Perante este hálito, associado a náuseas, vómitos ou respiração rápida e profunda, avalia-se a glicemia e a cetonemia e avisa-se o médico."
  },
  {
    "id": 11055,
    "topicId": 11,
    "question": "Porque ajuda o conhecimento dos grupos funcionais a compreender os medicamentos?",
    "options": [
      "Indicam apenas a cor e o sabor de cada comprimido.",
      "Existem só nos medicamentos de origem natural.",
      "Influenciam a ação, a solubilidade e os efeitos adversos.",
      "Mostram que todos os fármacos atuam do mesmo modo."
    ],
    "correctIndex": 2,
    "explanation": "A maioria dos fármacos são compostos orgânicos. Os grupos funcionais influenciam a ligação ao alvo, a solubilidade em água ou em gordura e parte dos efeitos adversos.",
    "distractorAnalysis": [
      "Está incorreta: a cor e o sabor dependem muito dos excipientes; os grupos funcionais determinam o comportamento químico.",
      "Está incorreta: os fármacos orgânicos obtidos em laboratório também têm grupos funcionais.",
      "Está incorreta: grupos diferentes dão propriedades diferentes, e por isso os fármacos atuam de modos distintos."
    ],
    "nursingApplication": "A solubilidade de um fármaco ajuda a explicar por que razão alguns só podem ser administrados por certas vias ou com certos diluentes."
  },
  {
    "id": 11056,
    "topicId": 11,
    "question": "Uma célula muscular tem o recetor da insulina normal, mas as vesículas com GLUT4 não chegam à membrana. Qual é o efeito?",
    "options": [
      "Entra mais glicose, porque o recetor passa a transportá-la.",
      "Entra menos glicose, mesmo com insulina ligada ao recetor.",
      "Não há alteração, porque a insulina já está no recetor.",
      "A insulina deixa de se ligar, porque depende do GLUT4."
    ],
    "correctIndex": 1,
    "explanation": "A resposta à insulina tem várias etapas. Se a última, a colocação do GLUT4 na membrana, falhar, a glicose entra menos e a glicemia tende a subir.",
    "distractorAnalysis": [
      "Está incorreta: o recetor liga a insulina e transmite o sinal; quem transporta a glicose é o GLUT4.",
      "Está incorreta: a ligação ao recetor é apenas o início; sem GLUT4 na membrana a glicose entra em menor quantidade.",
      "Está incorreta: a ligação da insulina ao recetor ocorre antes da chegada do GLUT4 à membrana e não depende dela."
    ],
    "nursingApplication": "Isto ajuda a explicar ao utente com diabetes tipo 2 porque pode ter valores altos de glicemia apesar de produzir insulina."
  },
  {
    "id": 11057,
    "topicId": 11,
    "question": "Quais são os seis bioelementos primários?",
    "options": [
      "C, H, O, Na, K e Cl",
      "Na, K, Ca, Cl, Mg e S",
      "C, H, O, N, P e S",
      "Fe, I, Zn, Cu, F e C"
    ],
    "correctIndex": 2,
    "explanation": "Carbono, hidrogénio, oxigénio, azoto, fósforo e enxofre representam mais de 95 % da massa dos seres vivos e formam o esqueleto das biomoléculas.",
    "distractorAnalysis": [
      "Está incorreta: o carbono, o hidrogénio e o oxigénio são primários, mas o sódio, o potássio e o cloro são secundários.",
      "Está incorreta: com exceção do enxofre, são bioelementos secundários.",
      "Está incorreta: com exceção do carbono, são oligoelementos, presentes em quantidades muito pequenas."
    ],
    "nursingApplication": "As fórmulas de nutrição parentérica fornecem estes elementos sob a forma de glicose, aminoácidos e lípidos."
  },
  {
    "id": 11058,
    "topicId": 11,
    "question": "Com que critério se distinguem os bioelementos primários, secundários e oligoelementos?",
    "options": [
      "Pela quantidade em que existem no organismo.",
      "Pela importância que têm para a vida.",
      "Pelo estado físico em que se encontram.",
      "Pela origem animal ou vegetal dos alimentos."
    ],
    "correctIndex": 0,
    "explanation": "Primários: mais de 95 %. Secundários: cerca de 0,1 a 4 %. Oligoelementos: menos de 0,1 %. A quantidade não mede a importância.",
    "distractorAnalysis": [
      "Está incorreta: os oligoelementos existem em quantidades mínimas e são também indispensáveis.",
      "Está incorreta: a classificação não depende de serem sólidos, líquidos ou gasosos.",
      "Está incorreta: o mesmo elemento pode vir de alimentos de origem animal ou vegetal."
    ],
    "nursingApplication": "Um défice de iodo, elemento que existe em quantidades mínimas, pode alterar a função da tiroide."
  },
  {
    "id": 11059,
    "topicId": 11,
    "question": "O ferro existe no organismo em quantidade inferior a 0,1 %. O que se conclui?",
    "options": [
      "É um oligoelemento, por isso é dispensável.",
      "É um oligoelemento, mas é indispensável.",
      "É um bioelemento primário da hemoglobina.",
      "É um bioelemento secundário, como o cálcio."
    ],
    "correctIndex": 1,
    "explanation": "Elementos com menos de 0,1 % são oligoelementos. O ferro é um deles, e é indispensável para o transporte de oxigénio pela hemoglobina.",
    "distractorAnalysis": [
      "Está incorreta: a quantidade pequena não significa pouca importância: sem ferro não se forma hemoglobina funcional.",
      "Está incorreta: fazer parte da hemoglobina não o torna primário; a classificação depende da quantidade.",
      "Está incorreta: os secundários representam cerca de 0,1 a 4 %; o ferro está abaixo desse intervalo."
    ],
    "nursingApplication": "Nos suplementos orais de ferro, ensina-se o utente que as fezes podem ficar escuras sem que isso signifique hemorragia."
  },
  {
    "id": 11060,
    "topicId": 11,
    "question": "Qual dos grupos inclui apenas bioelementos secundários?",
    "options": [
      "Sódio, ferro e zinco",
      "Carbono, potássio e cálcio",
      "Iodo, cobre e flúor",
      "Sódio, potássio e cálcio"
    ],
    "correctIndex": 3,
    "explanation": "Os bioelementos secundários são o sódio, o potássio, o cálcio, o cloro e o magnésio, com cerca de 0,1 a 4 %.",
    "distractorAnalysis": [
      "Está incorreta: o sódio é secundário, mas o ferro e o zinco são oligoelementos.",
      "Está incorreta: o potássio e o cálcio são secundários, mas o carbono é primário.",
      "Está incorreta: são três oligoelementos, presentes em menos de 0,1 %."
    ],
    "nursingApplication": "O ionograma, pedido com frequência em utentes com vómitos ou diarreia, mede iões como o sódio, o potássio e o cloro."
  },
  {
    "id": 11061,
    "topicId": 11,
    "question": "Em que molécula, que fornece energia às reações da célula, existe fósforo?",
    "options": [
      "Glicose",
      "Oxigénio",
      "Metano",
      "ATP"
    ],
    "correctIndex": 3,
    "explanation": "O ATP (adenosina trifosfato) tem três grupos fosfato, com fósforo, e fornece energia à célula. O fósforo também faz parte do ADN.",
    "distractorAnalysis": [
      "Está incorreta: a glicose (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>) tem apenas carbono, hidrogénio e oxigénio.",
      "Está incorreta: o oxigénio molecular (O<sub>2</sub>) é formado só por átomos de oxigénio.",
      "Está incorreta: o metano (CH<sub>4</sub>) tem apenas carbono e hidrogénio, e não é uma fonte de energia da célula humana."
    ],
    "nursingApplication": "Na síndrome de realimentação, o fosfato no sangue pode descer muito, por isso vigia-se quando se retoma a nutrição de utentes desnutridos."
  },
  {
    "id": 11062,
    "topicId": 11,
    "question": "O fósforo entra na constituição de que par de moléculas?",
    "options": [
      "Glicose e ATP",
      "ADN e metano",
      "ADN e ATP",
      "Glicose e metano"
    ],
    "correctIndex": 2,
    "explanation": "O ADN tem grupos fosfato na sua estrutura e o ATP tem três. Por isso o fósforo é um bioelemento primário, necessário à informação genética e à energia.",
    "distractorAnalysis": [
      "Está incorreta: o ATP tem fósforo, mas a glicose só tem C, H e O.",
      "Está incorreta: o ADN tem fósforo, mas o metano só tem C e H.",
      "Está incorreta: nenhuma das duas moléculas tem fósforo."
    ],
    "nursingApplication": "Em utentes com doença renal crónica o fósforo acumula-se no sangue, razão pela qual a dieta pode limitar alimentos ricos neste elemento."
  },
  {
    "id": 11063,
    "topicId": 11,
    "question": "Que elementos, sob a forma de iões, são essenciais à transmissão do impulso nervoso?",
    "options": [
      "Sódio e potássio",
      "Ferro e iodo",
      "Carbono e enxofre",
      "Cobre e flúor"
    ],
    "correctIndex": 0,
    "explanation": "O impulso nervoso depende da passagem de iões sódio e potássio através da membrana do neurónio. São bioelementos secundários.",
    "distractorAnalysis": [
      "Está incorreta: o ferro participa na hemoglobina e o iodo nas hormonas da tiroide.",
      "Está incorreta: são bioelementos primários, presentes na estrutura das biomoléculas e não como iões do impulso nervoso.",
      "Está incorreta: são oligoelementos com outras funções, como a participação em enzimas ou a proteção do esmalte dos dentes."
    ],
    "nursingApplication": "Valores de potássio muito altos ou muito baixos podem causar arritmias, pelo que se vigia o ionograma e o traçado cardíaco."
  },
  {
    "id": 11064,
    "topicId": 11,
    "question": "Que bioelemento secundário é fundamental para a contração muscular e para a rigidez do osso?",
    "options": [
      "Iodo",
      "Cálcio",
      "Cloro",
      "Ferro"
    ],
    "correctIndex": 1,
    "explanation": "O cálcio dá rigidez ao osso, onde se encontra a maior parte do cálcio do corpo, e participa na contração muscular.",
    "distractorAnalysis": [
      "Está incorreta: o iodo é um oligoelemento que faz parte das hormonas da tiroide.",
      "Está incorreta: o cloro é secundário, mas não é o elemento associado à rigidez do osso.",
      "Está incorreta: o ferro é um oligoelemento ligado ao transporte de oxigénio pela hemoglobina."
    ],
    "nursingApplication": "Cãibras e formigueiro à volta da boca, após uma cirurgia à tiroide, podem indicar cálcio baixo e devem ser comunicados."
  },
  {
    "id": 11065,
    "topicId": 11,
    "question": "Que oligoelemento faz parte das hormonas da tiroide?",
    "options": [
      "Iodo",
      "Zinco",
      "Ferro",
      "Flúor"
    ],
    "correctIndex": 0,
    "explanation": "A tiroide usa o iodo para fabricar as suas hormonas. Sem iodo suficiente, a produção diminui e a glândula pode aumentar de volume (bócio).",
    "distractorAnalysis": [
      "Está incorreta: o zinco participa na atividade de muitas enzimas, mas não faz parte das hormonas da tiroide.",
      "Está incorreta: o ferro faz parte da hemoglobina.",
      "Está incorreta: o flúor relaciona-se com a resistência do esmalte dos dentes."
    ],
    "nursingApplication": "O sal iodado é uma das formas de garantir o aporte de iodo, importante em especial na gravidez."
  },
  {
    "id": 11066,
    "topicId": 11,
    "question": "Em que molécula é essencial o ferro para o transporte de oxigénio?",
    "options": [
      "Insulina",
      "Hemoglobina",
      "Colesterol",
      "Glicogénio"
    ],
    "correctIndex": 1,
    "explanation": "O oxigénio liga-se ao ferro da hemoglobina, nos eritrócitos. Com falta de ferro produz-se menos hemoglobina, o que pode causar anemia.",
    "distractorAnalysis": [
      "Está incorreta: a insulina regula a glicemia e não transporta oxigénio.",
      "Está incorreta: o colesterol é um lípido das membranas, precursor de hormonas, sem ferro.",
      "Está incorreta: o glicogénio é uma reserva de glicose, sem ferro."
    ],
    "nursingApplication": "A vitamina C favorece a absorção do ferro dos vegetais, por isso pode sugerir-se fruta cítrica na mesma refeição."
  },
  {
    "id": 11067,
    "topicId": 11,
    "question": "Que papel desempenha o zinco em muitas reações do organismo?",
    "options": [
      "Forma o esqueleto das biomoléculas.",
      "Transporta oxigénio nos eritrócitos.",
      "Participa na atividade de enzimas.",
      "Fornece energia direta à célula."
    ],
    "correctIndex": 2,
    "explanation": "O zinco é um oligoelemento necessário à atividade de muitas enzimas, incluindo algumas ligadas à divisão celular e à reparação dos tecidos.",
    "distractorAnalysis": [
      "Está incorreta: o esqueleto das biomoléculas é formado sobretudo por carbono e outros bioelementos primários.",
      "Está incorreta: o transporte de oxigénio depende do ferro da hemoglobina.",
      "Está incorreta: a energia vem da degradação dos nutrientes e é captada em ATP, não do zinco."
    ],
    "nursingApplication": "Num utente com ferida que não cicatriza, a avaliação nutricional pode incluir a pesquisa de défice de zinco."
  },
  {
    "id": 11068,
    "topicId": 11,
    "question": "O cálcio representa cerca de 1,5 % da massa corporal. Em que grupo de bioelementos se inclui?",
    "options": [
      "Primários, por ter mais de 1 %.",
      "Oligoelementos, por ter menos de 4 %.",
      "Primários, por ser um elemento essencial.",
      "Secundários, por estar entre 0,1 e 4 %."
    ],
    "correctIndex": 3,
    "explanation": "Os bioelementos secundários existem em cerca de 0,1 a 4 %. O cálcio, com cerca de 1,5 %, é um deles.",
    "distractorAnalysis": [
      "Está incorreta: os primários são apenas C, H, O, N, P e S, que no conjunto ultrapassam 95 %; o cálcio não é um deles.",
      "Está incorreta: os oligoelementos representam menos de 0,1 %, valor muito inferior a 1,5 %.",
      "Está incorreta: todos os bioelementos são essenciais; o que os separa é a quantidade."
    ],
    "nursingApplication": "O cálcio, com valores desta ordem, está quase todo nos ossos, e o seu aporte é tema frequente no ensino sobre a osteoporose."
  },
  {
    "id": 11069,
    "topicId": 11,
    "question": "Uma pessoa tem 70 kg. Se os bioelementos primários forem 95 % da massa, quantos quilogramas correspondem aos restantes elementos?",
    "options": [
      "3,5 kg",
      "66,5 kg",
      "35 kg",
      "0,35 kg"
    ],
    "correctIndex": 0,
    "explanation": "Se os primários são 95 %, sobram 5 % para os restantes. Calcula-se 5 % de 70 kg: 70 × 0,05 = 3,5 kg.",
    "solution": [
      "Dados: massa = 70 kg; primários = 95 %",
      "Fórmula: massa dos restantes = massa total × (100 % − 95 %)",
      "Substituição: 70 × 0,05",
      "Resultado: 3,5 kg"
    ],
    "distractorAnalysis": [
      "Está incorreta: é a massa dos próprios bioelementos primários (70 × 0,95), e não a dos restantes.",
      "Está incorreta: resulta de usar 50 % em vez de 5 %.",
      "Está incorreta: resulta de usar 0,5 % em vez de 5 %, um erro na posição da vírgula."
    ],
    "nursingApplication": "O mesmo cálculo com percentagens é usado para estimar a perda de peso de um utente em relação ao peso habitual."
  },
  {
    "id": 11070,
    "topicId": 11,
    "question": "Qual das associações entre elemento e função está correta?",
    "options": [
      "Iodo: transporte de oxigénio no sangue.",
      "Zinco: participação na atividade de enzimas.",
      "Sódio: formação das hormonas da tiroide.",
      "Ferro: transmissão do impulso nervoso."
    ],
    "correctIndex": 1,
    "explanation": "Cada elemento tem funções próprias: zinco em enzimas, iodo nas hormonas da tiroide, sódio e potássio no impulso nervoso, ferro na hemoglobina.",
    "distractorAnalysis": [
      "Está incorreta: o transporte de oxigénio depende do ferro; o iodo faz parte das hormonas da tiroide.",
      "Está incorreta: as hormonas da tiroide têm iodo; o sódio participa no impulso nervoso.",
      "Está incorreta: o impulso nervoso depende sobretudo do sódio e do potássio; o ferro integra a hemoglobina."
    ],
    "nursingApplication": "O défice de zinco pode atrasar a cicatrização, um aspeto a considerar na avaliação nutricional."
  },
  {
    "id": 11071,
    "topicId": 11,
    "question": "Porque se diz que os bioelementos primários formam o esqueleto das biomoléculas?",
    "options": [
      "Dão rigidez aos ossos, que sustentam o corpo e protegem os órgãos.",
      "São os únicos elementos que o organismo obtém pelos alimentos.",
      "Existem apenas nos seres vivos e não na matéria sem vida.",
      "Entram na estrutura de glícidos, lípidos, proteínas e ácidos nucleicos."
    ],
    "correctIndex": 3,
    "explanation": "Glícidos, lípidos, proteínas e ácidos nucleicos são formados essencialmente por C, H, O, N, P e S, em proporções diferentes.",
    "distractorAnalysis": [
      "Está incorreta: a palavra «esqueleto» refere-se à estrutura das moléculas, e não aos ossos.",
      "Está incorreta: os secundários e os oligoelementos também vêm dos alimentos.",
      "Está incorreta: carbono, oxigénio e outros também existem na matéria não viva, como no ar e nas rochas."
    ],
    "nursingApplication": "As proteínas têm azoto, e por isso a ureia, que o elimina pela urina, aumenta no sangue quando o rim funciona mal."
  },
  {
    "id": 11072,
    "topicId": 11,
    "question": "O ionograma mede iões no sangue. Que elementos avalia?",
    "options": [
      "Carbono, azoto e enxofre",
      "Ferro, cobre e zinco",
      "Sódio, potássio e cloro",
      "Carbono, hidrogénio e oxigénio"
    ],
    "correctIndex": 2,
    "explanation": "Sódio, potássio e cloro são bioelementos secundários que circulam sob a forma de iões. O ionograma mede a sua concentração.",
    "distractorAnalysis": [
      "Está incorreta: são bioelementos primários, que formam as biomoléculas.",
      "Está incorreta: são oligoelementos, que não fazem parte do ionograma.",
      "Está incorreta: são bioelementos primários, que formam as biomoléculas."
    ],
    "nursingApplication": "Em idosos com diarreia, vigiar sinais de desidratação e confusão é essencial, porque as alterações do sódio podem afetar o estado de consciência."
  },
  {
    "id": 11073,
    "topicId": 11,
    "question": "Que afirmação sobre os oligoelementos é correta?",
    "options": [
      "A sua falta é compensada pelo carbono.",
      "O seu excesso não causa problemas.",
      "São mais abundantes do que o cálcio.",
      "A sua falta pode causar doença."
    ],
    "correctIndex": 3,
    "explanation": "São necessários em quantidades muito pequenas, mas indispensáveis. A falta de ferro pode causar anemia, e a de iodo, alterações da tiroide.",
    "distractorAnalysis": [
      "Está incorreta: cada oligoelemento tem funções específicas; o carbono não substitui, por exemplo, o ferro ou o iodo.",
      "Está incorreta: em excesso também podem ser tóxicos, como acontece com o ferro ou o cobre.",
      "Está incorreta: representam menos de 0,1 %, enquanto o cálcio é um bioelemento secundário, mais abundante."
    ],
    "nursingApplication": "Os suplementos de ferro guardam-se fora do alcance das crianças, porque a ingestão acidental pode causar intoxicação grave."
  },
  {
    "id": 11074,
    "topicId": 11,
    "question": "Qual das sequências vai do grupo mais abundante para o menos abundante no organismo?",
    "options": [
      "Primários, secundários, oligoelementos",
      "Secundários, primários, oligoelementos",
      "Primários, oligoelementos, secundários",
      "Oligoelementos, secundários, primários"
    ],
    "correctIndex": 0,
    "explanation": "Primários: mais de 95 %. Secundários: 0,1 a 4 %. Oligoelementos: menos de 0,1 %.",
    "distractorAnalysis": [
      "Está incorreta: os primários, com mais de 95 %, são muito mais abundantes do que os secundários.",
      "Está incorreta: os oligoelementos, com menos de 0,1 %, são menos abundantes do que os secundários.",
      "Está incorreta: esta é a ordem inversa, do menos para o mais abundante."
    ],
    "nursingApplication": "Numa alimentação variada obtêm-se os três grupos; os suplementos justificam-se quando há défice ou maior necessidade."
  },
  {
    "id": 11075,
    "topicId": 11,
    "question": "Qual dos elementos da hemoglobina é um oligoelemento?",
    "options": [
      "Carbono",
      "Ferro",
      "Azoto",
      "Oxigénio"
    ],
    "correctIndex": 1,
    "explanation": "A hemoglobina é uma proteína com C, H, O, N e S, todos primários, e ferro, um oligoelemento ao qual se liga o oxigénio.",
    "distractorAnalysis": [
      "Está incorreta: o carbono faz parte da hemoglobina, mas é um bioelemento primário.",
      "Está incorreta: o azoto existe nos aminoácidos da hemoglobina e é primário.",
      "Está incorreta: o oxigénio faz parte da estrutura e é transportado pela hemoglobina, mas é um bioelemento primário."
    ],
    "nursingApplication": "Na mulher em idade fértil com menstruações abundantes, a perda de ferro pode levar à anemia ferropénica."
  },
  {
    "id": 11076,
    "topicId": 11,
    "question": "Qual dos grupos inclui apenas oligoelementos?",
    "options": [
      "Ferro, cálcio e cobre",
      "Zinco, sódio e iodo",
      "Ferro, zinco e cobre",
      "Cobre, azoto e flúor"
    ],
    "correctIndex": 2,
    "explanation": "Os oligoelementos representam menos de 0,1 % da massa corporal. Incluem o ferro, o iodo, o zinco, o cobre e o flúor.",
    "distractorAnalysis": [
      "Está incorreta: o ferro e o cobre são oligoelementos, mas o cálcio é um bioelemento secundário.",
      "Está incorreta: o zinco e o iodo são oligoelementos, mas o sódio é um bioelemento secundário.",
      "Está incorreta: o cobre e o flúor são oligoelementos, mas o azoto é um bioelemento primário."
    ],
    "nursingApplication": "Na nutrição parentérica prolongada acrescentam-se oligoelementos, porque o utente não os recebe pela alimentação."
  },
  {
    "id": 11077,
    "topicId": 11,
    "question": "Quantas ligações covalentes forma, habitualmente, um átomo de carbono?",
    "options": [
      "Quatro",
      "Duas",
      "Três",
      "Seis"
    ],
    "correctIndex": 0,
    "explanation": "O carbono tem quatro eletrões de valência e partilha-os com outros átomos, formando quatro ligações covalentes. Uma ligação dupla conta como duas.",
    "distractorAnalysis": [
      "Está incorreta: duas é o número habitual de ligações do oxigénio.",
      "Está incorreta: três é o número habitual de ligações do azoto.",
      "Está incorreta: seis é o número total de eletrões do carbono, dos quais só quatro são de valência."
    ],
    "nursingApplication": "A variedade de moléculas que esta capacidade permite explica que a maioria dos fármacos administrados aos utentes seja formada por compostos de carbono."
  },
  {
    "id": 11078,
    "topicId": 11,
    "question": "Porque forma o carbono quatro ligações covalentes?",
    "options": [
      "Tem quatro protões no núcleo para partilhar.",
      "Perde quatro eletrões e transforma-se em ião.",
      "Tem quatro eletrões de valência para partilhar.",
      "Tem quatro camadas de eletrões à volta do núcleo."
    ],
    "correctIndex": 2,
    "explanation": "Na ligação covalente os átomos partilham eletrões. Com quatro eletrões de valência, o carbono completa a última camada ao formar quatro ligações, como no metano (CH<sub>4</sub>).",
    "distractorAnalysis": [
      "Está incorreta: o carbono tem seis protões, que não participam nas ligações químicas.",
      "Está incorreta: nos compostos orgânicos o carbono partilha eletrões, e não os perde.",
      "Está incorreta: o carbono tem duas camadas; o que importa são os quatro eletrões da camada mais externa."
    ],
    "nursingApplication": "As ligações covalentes são estáveis, mas o calor, a luz e a humidade podem quebrá-las: por isso se respeitam as condições de conservação e o prazo de validade dos fármacos."
  },
  {
    "id": 11079,
    "topicId": 11,
    "question": "Na molécula de metano (CH<sub>4</sub>), a quantos átomos de hidrogénio está ligado o carbono?",
    "options": [
      "A dois, por ligações duplas.",
      "A quatro, por ligações simples.",
      "A um, por uma ligação quádrupla.",
      "A quatro, por ligações iónicas."
    ],
    "correctIndex": 1,
    "explanation": "No metano o carbono partilha um eletrão com cada um dos quatro hidrogénios: são quatro ligações covalentes simples.",
    "distractorAnalysis": [
      "Está incorreta: o hidrogénio forma uma só ligação, por isso não pode ter ligações duplas.",
      "Está incorreta: o hidrogénio só forma uma ligação, e a fórmula indica quatro átomos de hidrogénio.",
      "Está incorreta: o número está certo, mas as ligações são covalentes, com partilha de eletrões."
    ],
    "nursingApplication": "O metano é um dos gases que se podem formar no intestino, por ação de microrganismos sobre restos de alimentos."
  },
  {
    "id": 11080,
    "topicId": 11,
    "question": "Que característica do carbono permite formar moléculas tão variadas?",
    "options": [
      "Liga-se apenas a átomos de hidrogénio e oxigénio.",
      "Forma apenas cadeias lineares, sem ramificações.",
      "Muda o número de ligações de molécula para molécula.",
      "Liga-se a outros carbonos, em cadeias e em anéis."
    ],
    "correctIndex": 3,
    "explanation": "O carbono liga-se a si próprio e a outros elementos, formando cadeias lineares, ramificadas e anéis, com ligações simples, duplas ou triplas.",
    "distractorAnalysis": [
      "Está incorreta: também se liga a outros carbonos, ao azoto, ao enxofre, aos halogéneos e a outros elementos.",
      "Está incorreta: as cadeias de carbono também podem ser ramificadas ou fechadas em anel.",
      "Está incorreta: o carbono mantém, em regra, quatro ligações nos compostos orgânicos."
    ],
    "nursingApplication": "Pequenas diferenças na cadeia ou nos grupos de um fármaco podem mudar a dose e a duração do efeito, por isso não se trocam fármacos parecidos."
  },
  {
    "id": 11081,
    "topicId": 11,
    "question": "Qual dos elementos seguintes é um halogéneo que se pode ligar ao carbono?",
    "options": [
      "Sódio",
      "Cálcio",
      "Azoto",
      "Cloro"
    ],
    "correctIndex": 3,
    "explanation": "Os halogéneos mais comuns nos compostos orgânicos são o flúor, o cloro, o bromo e o iodo. Podem ocupar o lugar de um hidrogénio na cadeia.",
    "distractorAnalysis": [
      "Está incorreta: o sódio é um metal alcalino.",
      "Está incorreta: o cálcio é um metal alcalinoterroso.",
      "Está incorreta: o azoto liga-se ao carbono, por exemplo nas aminas, mas não é um halogéneo."
    ],
    "nursingApplication": "Muitos anestésicos inalatórios, como o sevoflurano, têm átomos de flúor na molécula."
  },
  {
    "id": 11082,
    "topicId": 11,
    "question": "Como se define um composto orgânico?",
    "options": [
      "Tem um esqueleto de carbono ligado a outros elementos.",
      "É produzido apenas por seres vivos, e não em laboratório.",
      "É qualquer composto com carbono na sua composição.",
      "Tem obrigatoriamente oxigénio na sua composição."
    ],
    "correctIndex": 0,
    "explanation": "Um composto orgânico tem um esqueleto de átomos de carbono ligados sobretudo a H, O, N, S, P ou halogéneos. Nem todos os compostos com carbono são orgânicos.",
    "distractorAnalysis": [
      "Está incorreta: muitos compostos orgânicos, como a maioria dos fármacos, são obtidos em laboratório.",
      "Está incorreta: há exceções: o CO<sub>2</sub>, os carbonatos e os cianetos têm carbono e são inorgânicos.",
      "Está incorreta: há compostos orgânicos sem oxigénio, como o metano (CH<sub>4</sub>)."
    ],
    "nursingApplication": "O paracetamol é um composto orgânico produzido em laboratório, o que não altera a sua natureza química."
  },
  {
    "id": 11083,
    "topicId": 11,
    "question": "Qual destes compostos tem carbono, mas é considerado inorgânico?",
    "options": [
      "CH<sub>4</sub>",
      "CO<sub>2</sub>",
      "C<sub>2</sub>H<sub>6</sub>",
      "CH<sub>3</sub>–OH"
    ],
    "correctIndex": 1,
    "explanation": "O dióxido de carbono, os carbonatos e os cianetos têm carbono, mas são classificados como inorgânicos.",
    "distractorAnalysis": [
      "Está incorreta: o metano é o hidrocarboneto mais simples, portanto orgânico.",
      "Está incorreta: o etano é um alcano, composto orgânico.",
      "Está incorreta: o metanol é um álcool, composto orgânico."
    ],
    "nursingApplication": "O CO<sub>2</sub> é produzido pelas células e eliminado na respiração; a hipoventilação fá-lo acumular no sangue e acidifica-o."
  },
  {
    "id": 11084,
    "topicId": 11,
    "question": "Um colega afirma que «orgânico» quer dizer «natural». Qual dos exemplos mostra que está enganado?",
    "options": [
      "A glicose é orgânica e existe nos frutos e no sangue.",
      "O carbonato de cálcio existe nas rochas e é inorgânico.",
      "O paracetamol é orgânico e é produzido em laboratório.",
      "O colesterol é orgânico e é produzido pelo fígado."
    ],
    "correctIndex": 2,
    "explanation": "Em química, «orgânico» refere-se ao esqueleto de carbono e não à origem. Muitos compostos orgânicos são sintetizados em laboratório.",
    "distractorAnalysis": [
      "Está incorreta: o exemplo é verdadeiro, mas é de um composto que existe na natureza, por isso não contraria o colega.",
      "Está incorreta: o exemplo mostra que nem tudo o que é natural é orgânico, mas não mostra um orgânico artificial.",
      "Está incorreta: o exemplo é verdadeiro, mas trata-se de um composto natural, que não contraria a afirmação."
    ],
    "nursingApplication": "Quando um utente diz que um produto é «natural e por isso seguro», convém explicar que a origem não garante a segurança nem a ausência de interações."
  },
  {
    "id": 11085,
    "topicId": 11,
    "question": "Qual dos elementos está presente em todos os compostos orgânicos?",
    "options": [
      "Carbono",
      "Oxigénio",
      "Azoto",
      "Fósforo"
    ],
    "correctIndex": 0,
    "explanation": "O carbono forma o esqueleto de todos os compostos orgânicos. Oxigénio, azoto, enxofre, fósforo e halogéneos podem ou não existir.",
    "distractorAnalysis": [
      "Está incorreta: o metano e os outros hidrocarbonetos são orgânicos e não têm oxigénio.",
      "Está incorreta: a glicose e o etanol são orgânicos e não têm azoto.",
      "Está incorreta: a maioria dos compostos orgânicos, como os hidrocarbonetos, não tem fósforo."
    ],
    "nursingApplication": "Os glícidos, os lípidos e as proteínas da alimentação do utente são todos compostos orgânicos, com carbono na sua estrutura."
  },
  {
    "id": 11086,
    "topicId": 11,
    "question": "O butano pode ser escrito como CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub>. Como se designa esta representação?",
    "options": [
      "Fórmula molecular",
      "Fórmula condensada",
      "Fórmula de esqueleto",
      "Fórmula iónica"
    ],
    "correctIndex": 1,
    "explanation": "A fórmula condensada mostra os grupos de átomos pela ordem em que se ligam. A molecular (C<sub>4</sub>H<sub>10</sub>) dá apenas a contagem dos átomos.",
    "distractorAnalysis": [
      "Está incorreta: a fórmula molecular indica apenas o número de átomos: C<sub>4</sub>H<sub>10</sub>.",
      "Está incorreta: na fórmula de esqueleto os carbonos não se escrevem: são os vértices e as extremidades das linhas.",
      "Está incorreta: o butano não é formado por iões; os átomos estão ligados por ligações covalentes."
    ],
    "nursingApplication": "Na ficha técnica de um fármaco pode aparecer a fórmula molecular, que identifica a composição, mas não mostra a forma da molécula."
  },
  {
    "id": 11087,
    "topicId": 11,
    "question": "Numa fórmula de esqueleto, o que representam os vértices e as extremidades das linhas?",
    "options": [
      "Átomos de hidrogénio",
      "Átomos de oxigénio",
      "Ligações duplas",
      "Átomos de carbono"
    ],
    "correctIndex": 3,
    "explanation": "Cada vértice e cada extremidade é um carbono. Os hidrogénios subentendem-se, em número suficiente para completar as quatro ligações do carbono.",
    "distractorAnalysis": [
      "Está incorreta: os hidrogénios ligados ao carbono ficam implícitos, sem serem desenhados.",
      "Está incorreta: o oxigénio, tal como outros elementos, é escrito com o seu símbolo.",
      "Está incorreta: a ligação dupla é desenhada com duas linhas paralelas, e não com um vértice."
    ],
    "nursingApplication": "É desta forma que as estruturas dos medicamentos surgem com frequência nos livros de farmacologia."
  },
  {
    "id": 11088,
    "topicId": 11,
    "question": "Uma fórmula de esqueleto é uma linha em ziguezague, com duas extremidades e dois vértices, só com ligações simples. Que composto representa?",
    "options": [
      "Propano, com três carbonos.",
      "Etano, com dois carbonos.",
      "Butano, com quatro carbonos.",
      "Buteno, com quatro carbonos."
    ],
    "correctIndex": 2,
    "explanation": "Contam-se as extremidades (2) e os vértices (2): quatro carbonos. Só com ligações simples, é o butano (C<sub>4</sub>H<sub>10</sub>).",
    "distractorAnalysis": [
      "Está incorreta: duas extremidades e dois vértices somam quatro carbonos, e não três.",
      "Está incorreta: só se contaram as extremidades ou só os vértices; é preciso somar ambos.",
      "Está incorreta: o número de carbonos está certo, mas o buteno tem uma ligação dupla, que não existe aqui."
    ],
    "nursingApplication": "Nas fórmulas dos ácidos gordos, longos ziguezagues representam a cadeia de carbonos que os torna pouco solúveis em água."
  },
  {
    "id": 11089,
    "topicId": 11,
    "question": "Que informação dá a fórmula molecular C<sub>4</sub>H<sub>10</sub>?",
    "options": [
      "O número de átomos de cada elemento na molécula.",
      "A ordem pela qual os átomos se ligam entre si.",
      "A forma da molécula no espaço.",
      "A massa, em gramas, de cada elemento."
    ],
    "correctIndex": 0,
    "explanation": "C<sub>4</sub>H<sub>10</sub> indica quatro carbonos e dez hidrogénios. Não distingue uma cadeia linear de uma ramificada com os mesmos átomos.",
    "distractorAnalysis": [
      "Está incorreta: essa informação é dada pela fórmula condensada ou pela estrutural.",
      "Está incorreta: a fórmula molecular não mostra a disposição dos átomos no espaço.",
      "Está incorreta: os índices indicam o número de átomos, e não gramas."
    ],
    "nursingApplication": "Dois fármacos podem ter a mesma fórmula molecular e efeitos diferentes, porque os átomos estão ligados de outro modo."
  },
  {
    "id": 11090,
    "topicId": 11,
    "question": "Quantos átomos de hidrogénio há, no total, em CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>3</sub>?",
    "options": [
      "3",
      "5",
      "10",
      "8"
    ],
    "correctIndex": 3,
    "explanation": "Somam-se os hidrogénios de cada grupo: 3 + 2 + 3 = 8. A fórmula molecular do propano é C<sub>3</sub>H<sub>8</sub>.",
    "solution": [
      "Dados: grupos CH<sub>3</sub>, CH<sub>2</sub> e CH<sub>3</sub>",
      "Fórmula: total de H = soma dos H de cada grupo",
      "Substituição: 3 + 2 + 3",
      "Resultado: 8"
    ],
    "distractorAnalysis": [
      "Está incorreta: é o número de carbonos, e não de hidrogénios.",
      "Está incorreta: falta contar os hidrogénios de um dos grupos CH<sub>3</sub>.",
      "Está incorreta: corresponde ao butano, que tem mais um grupo CH<sub>2</sub>."
    ],
    "nursingApplication": "Os inaladores pressurizados e as botijas de gás têm substâncias sob pressão, pelo que devem ser mantidos longe de fontes de calor."
  },
  {
    "id": 11091,
    "topicId": 11,
    "question": "No ciclo-hexano, cada carbono está ligado a outros dois, sem extremidades livres. Como se classifica esta cadeia?",
    "options": [
      "Cadeia aberta, ou linear",
      "Cadeia ramificada e aberta",
      "Cadeia fechada, ou cíclica",
      "Cadeia insaturada e aberta"
    ],
    "correctIndex": 2,
    "explanation": "Quando os carbonos formam um anel, a cadeia é fechada ou cíclica, como nos cicloalcanos e nos compostos aromáticos.",
    "distractorAnalysis": [
      "Está incorreta: na cadeia aberta os carbonos das extremidades não estão ligados entre si.",
      "Está incorreta: uma ramificação é um ramo lateral, e não o fecho da cadeia num anel.",
      "Está incorreta: insaturada quer dizer com ligações duplas ou triplas entre carbonos, e não em anel."
    ],
    "nursingApplication": "Muitos fármacos têm anéis na sua estrutura, e o mesmo acontece com as hormonas esteroides."
  },
  {
    "id": 11092,
    "topicId": 11,
    "question": "O que distingue uma cadeia saturada de uma insaturada?",
    "options": [
      "A saturada tem mais carbonos do que a insaturada.",
      "A saturada só tem ligações simples entre carbonos.",
      "A saturada está em anel e a insaturada é aberta.",
      "A saturada tem oxigénio e a insaturada não tem."
    ],
    "correctIndex": 1,
    "explanation": "Saturada: só ligações simples entre carbonos. Insaturada: pelo menos uma ligação dupla ou tripla entre carbonos.",
    "distractorAnalysis": [
      "Está incorreta: a saturação não depende do número de carbonos, mas do tipo de ligação entre eles.",
      "Está incorreta: há cadeias abertas e fechadas, saturadas ou insaturadas.",
      "Está incorreta: a presença de oxigénio não define a saturação da cadeia."
    ],
    "nursingApplication": "No ensino alimentar, privilegiar o azeite, rico em gordura insaturada, em vez da manteiga, rica em saturada, ajuda a reduzir o risco cardiovascular."
  },
  {
    "id": 11093,
    "topicId": 11,
    "question": "Qual destes compostos tem uma cadeia insaturada?",
    "options": [
      "CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>3</sub>",
      "CH<sub>3</sub>–CH<sub>3</sub>",
      "CH<sub>3</sub>–CH(CH<sub>3</sub>)–CH<sub>3</sub>",
      "CH<sub>2</sub>=CH–CH<sub>3</sub>"
    ],
    "correctIndex": 3,
    "explanation": "O sinal = indica uma ligação dupla entre dois carbonos, o que torna a cadeia insaturada. O composto é o propeno.",
    "distractorAnalysis": [
      "Está incorreta: só tem ligações simples, por isso é saturado (propano).",
      "Está incorreta: a única ligação entre carbonos é simples: é o etano, saturado.",
      "Está incorreta: a cadeia é ramificada, mas só tem ligações simples, por isso é saturada."
    ],
    "nursingApplication": "Os rótulos alimentares separam a gordura saturada da restante, o que permite orientar escolhas em utentes com colesterol elevado."
  },
  {
    "id": 11094,
    "topicId": 11,
    "question": "Os compostos orgânicos podem classificar-se com base em que dois critérios?",
    "options": [
      "Na massa da molécula e no estado físico.",
      "No tipo de cadeia de carbonos e na função química.",
      "Na origem animal ou vegetal e no tipo de alimento.",
      "No número de átomos e na solubilidade em água."
    ],
    "correctIndex": 1,
    "explanation": "Quanto à cadeia, distinguem-se abertas ou fechadas e saturadas ou insaturadas. Quanto à função, distinguem-se álcoois, aldeídos, cetonas, ácidos e outras famílias.",
    "distractorAnalysis": [
      "Está incorreta: são propriedades físicas, que não definem a família do composto.",
      "Está incorreta: a origem não define a classe de um composto orgânico.",
      "Está incorreta: a solubilidade é consequência da estrutura, e não o critério de classificação."
    ],
    "nursingApplication": "Conhecer a família química de um fármaco ajuda a reconhecer alergias cruzadas, como entre penicilinas."
  },
  {
    "id": 11095,
    "topicId": 11,
    "question": "Que elementos, além do carbono, são mais comuns nos compostos orgânicos?",
    "options": [
      "Hidrogénio, oxigénio e azoto",
      "Sódio, potássio e magnésio",
      "Ferro, cobre e zinco",
      "Hélio, néon e árgon"
    ],
    "correctIndex": 0,
    "explanation": "O carbono liga-se com frequência a H, O e N, e também a S, P e halogéneos. O hidrogénio é o mais frequente.",
    "distractorAnalysis": [
      "Está incorreta: estes elementos surgem no organismo sobretudo como iões, e não no esqueleto de compostos orgânicos.",
      "Está incorreta: são oligoelementos que atuam, por exemplo, junto de proteínas, e não os mais comuns.",
      "Está incorreta: são gases nobres, que quase não formam compostos."
    ],
    "nursingApplication": "Os medicamentos à base de ferro são uma exceção entre os fármacos, pois o seu princípio ativo inclui um metal."
  },
  {
    "id": 11096,
    "topicId": 11,
    "question": "Porque se diz que a vida se baseia no carbono?",
    "options": [
      "É o elemento mais abundante na água do corpo.",
      "É o elemento que transporta o oxigénio no sangue.",
      "É o esqueleto das principais biomoléculas.",
      "É o único elemento presente no ADN e nas proteínas."
    ],
    "correctIndex": 2,
    "explanation": "Glícidos, lípidos, proteínas e ácidos nucleicos têm um esqueleto de carbono ao qual se ligam outros elementos.",
    "distractorAnalysis": [
      "Está incorreta: a água (H<sub>2</sub>O) não tem carbono.",
      "Está incorreta: o oxigénio liga-se ao ferro da hemoglobina.",
      "Está incorreta: o ADN e as proteínas têm também H, O, N e, conforme o caso, P ou S."
    ],
    "nursingApplication": "O CO<sub>2</sub> expirado por um utente vem, em grande parte, do carbono dos glícidos e lípidos que as células degradaram."
  },
  {
    "id": 11097,
    "topicId": 11,
    "question": "Num composto orgânico, um carbono tem uma ligação dupla e duas ligações simples. Está de acordo com o número habitual de ligações do carbono?",
    "options": [
      "Não, porque tem três ligações e deveria ter quatro.",
      "Não, porque o carbono não pode ter ligações duplas.",
      "Sim, porque a dupla conta como duas, num total de quatro.",
      "Sim, porque o carbono pode ter qualquer número de ligações."
    ],
    "correctIndex": 2,
    "explanation": "Ligação dupla (2) + simples (1) + simples (1) = 4. É o que se observa nos carbonos da ligação dupla do eteno (CH<sub>2</sub>=CH<sub>2</sub>).",
    "distractorAnalysis": [
      "Está incorreta: a ligação dupla conta como duas, por isso o total é quatro.",
      "Está incorreta: o carbono forma ligações simples, duplas e triplas.",
      "Está incorreta: o carbono forma habitualmente quatro ligações nos compostos orgânicos."
    ],
    "nursingApplication": "As gorduras insaturadas, com ligações duplas, oxidam com mais facilidade, o que explica o ranço dos óleos mal conservados."
  },
  {
    "id": 11098,
    "topicId": 11,
    "question": "Qual é a fórmula molecular do composto CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub>?",
    "options": [
      "C<sub>5</sub>H<sub>10</sub>",
      "C<sub>5</sub>H<sub>12</sub>",
      "C<sub>4</sub>H<sub>10</sub>",
      "C<sub>6</sub>H<sub>14</sub>"
    ],
    "correctIndex": 1,
    "explanation": "Contam-se cinco carbonos e doze hidrogénios (3 + 2 + 2 + 2 + 3). É o pentano.",
    "solution": [
      "Dados: dois grupos CH<sub>3</sub> e três grupos CH<sub>2</sub>",
      "Fórmula: somar os átomos de C e de H dos grupos",
      "Substituição: C = 2 + 3; H = 2 × 3 + 3 × 2",
      "Resultado: C<sub>5</sub>H<sub>12</sub>"
    ],
    "distractorAnalysis": [
      "Está incorreta: faltam dois hidrogénios: 3 + 2 + 2 + 2 + 3 = 12.",
      "Está incorreta: corresponde ao butano, com menos um grupo CH<sub>2</sub>.",
      "Está incorreta: corresponde ao hexano, com mais um grupo CH<sub>2</sub>."
    ],
    "nursingApplication": "Contar átomos é a base do cálculo da massa molar, usada pelos farmacêuticos para preparar soluções com a concentração prescrita."
  },
  {
    "id": 11099,
    "topicId": 11,
    "question": "Que elementos formam os hidrocarbonetos?",
    "options": [
      "Apenas carbono e hidrogénio",
      "Carbono, hidrogénio e oxigénio",
      "Carbono e água",
      "Apenas hidrogénio e oxigénio"
    ],
    "correctIndex": 0,
    "explanation": "Como o nome indica, têm apenas hidrogénio e carbono. Exemplos: metano, eteno, etino e benzeno.",
    "distractorAnalysis": [
      "Está incorreta: com oxigénio surgem outras famílias, como os álcoois e as cetonas.",
      "Está incorreta: a palavra lembra «hidratos de carbono», mas os hidrocarbonetos não têm oxigénio.",
      "Está incorreta: sem carbono não há composto orgânico; H e O formam, por exemplo, a água."
    ],
    "nursingApplication": "A vaselina, usada para proteger a pele, é uma mistura de hidrocarbonetos, por isso repele a água."
  },
  {
    "id": 11100,
    "topicId": 11,
    "question": "Porque são os hidrocarbonetos insolúveis em água?",
    "options": [
      "São polares e a água é apolar.",
      "São iónicos e a água é polar.",
      "São mais pesados do que a água.",
      "São apolares e a água é polar."
    ],
    "correctIndex": 3,
    "explanation": "Substâncias polares misturam-se bem com polares, e apolares com apolares. Os hidrocarbonetos não estabelecem boas interações com a água.",
    "distractorAnalysis": [
      "Está incorreta: está invertido: a água é polar e os hidrocarbonetos são apolares.",
      "Está incorreta: os hidrocarbonetos têm ligações covalentes e não são formados por iões.",
      "Está incorreta: a solubilidade depende da polaridade; aliás, muitos hidrocarbonetos flutuam na água."
    ],
    "nursingApplication": "A vaselina não sai bem só com água, pelo que é preciso sabão para a remover da pele."
  },
  {
    "id": 11101,
    "topicId": 11,
    "question": "A que família pertence um composto de cadeia aberta só com ligações simples entre carbonos e fórmula geral C<sub>n</sub>H<sub>2n+2</sub>?",
    "options": [
      "Alcenos",
      "Alcinos",
      "Aromáticos",
      "Alcanos"
    ],
    "correctIndex": 3,
    "explanation": "Os alcanos são hidrocarbonetos saturados. Por exemplo, com n = 3: C<sub>3</sub>H<sub>8</sub>, o propano.",
    "distractorAnalysis": [
      "Está incorreta: os alcenos com uma ligação dupla têm a fórmula geral C<sub>n</sub>H<sub>2n</sub>.",
      "Está incorreta: os alcinos com uma ligação tripla têm a fórmula geral C<sub>n</sub>H<sub>2n−2</sub>.",
      "Está incorreta: os aromáticos têm um anel com eletrões deslocalizados, como o benzeno (C<sub>6</sub>H<sub>6</sub>)."
    ],
    "nursingApplication": "A parafina líquida, uma mistura de alcanos, foi usada como laxante lubrificante, por não ser absorvida de forma significativa."
  },
  {
    "id": 11102,
    "topicId": 11,
    "question": "Quantos átomos de hidrogénio tem um alcano de cadeia aberta com seis carbonos?",
    "options": [
      "12",
      "10",
      "14",
      "8"
    ],
    "correctIndex": 2,
    "explanation": "Nos alcanos de cadeia aberta a fórmula geral é C<sub>n</sub>H<sub>2n+2</sub>. Com n = 6, há 14 hidrogénios: C<sub>6</sub>H<sub>14</sub>, o hexano.",
    "solution": [
      "Dados: alcano, n = 6",
      "Fórmula: número de H = 2n + 2",
      "Substituição: 2 × 6 + 2",
      "Resultado: 14"
    ],
    "distractorAnalysis": [
      "Está incorreta: corresponde à fórmula dos alcenos (2n), e não à dos alcanos (2n + 2).",
      "Está incorreta: corresponde à fórmula dos alcinos (2n − 2).",
      "Está incorreta: resulta de somar 6 + 2, sem multiplicar o número de carbonos por 2."
    ],
    "nursingApplication": "Alguns solventes orgânicos, como o hexano, são tóxicos por inalação prolongada, razão para ventilar bem os locais onde se usam."
  },
  {
    "id": 11103,
    "topicId": 11,
    "question": "Um hidrocarboneto de cadeia aberta tem a fórmula C<sub>5</sub>H<sub>10</sub>. A que família pode pertencer?",
    "options": [
      "Alcanos, porque segue C<sub>n</sub>H<sub>2n+2</sub>.",
      "Alcenos, porque segue C<sub>n</sub>H<sub>2n</sub>.",
      "Alcinos, porque segue C<sub>n</sub>H<sub>2n−2</sub>.",
      "Aromáticos, porque tem um anel de benzeno."
    ],
    "correctIndex": 1,
    "explanation": "Com cinco carbonos, 10 hidrogénios correspondem a 2n, a fórmula dos alcenos com uma ligação dupla: pode ser, por exemplo, um penteno.",
    "solution": [
      "Dados: n = 5; hidrogénios = 10",
      "Fórmula: alcenos = C<sub>n</sub>H<sub>2n</sub>",
      "Substituição: 2 × 5 = 10",
      "Resultado: alcenos"
    ],
    "distractorAnalysis": [
      "Está incorreta: com n = 5 um alcano teria 12 hidrogénios, e não 10.",
      "Está incorreta: com n = 5 um alcino teria 8 hidrogénios, e não 10.",
      "Está incorreta: o benzeno tem 6 carbonos, e o enunciado refere uma cadeia aberta."
    ],
    "nursingApplication": "As ligações duplas tornam as moléculas mais reativas, e por isso alguns fármacos devem ser protegidos da luz e do ar."
  },
  {
    "id": 11104,
    "topicId": 11,
    "question": "Que tipo de ligação caracteriza os alcinos?",
    "options": [
      "Uma ligação tripla entre carbonos.",
      "Uma ligação dupla entre carbonos.",
      "Apenas ligações simples entre carbonos.",
      "Uma ligação dupla entre carbono e oxigénio."
    ],
    "correctIndex": 0,
    "explanation": "Os alcinos têm pelo menos uma ligação tripla entre dois carbonos. O mais simples é o etino (C<sub>2</sub>H<sub>2</sub>), conhecido como acetileno.",
    "distractorAnalysis": [
      "Está incorreta: a ligação dupla entre carbonos é característica dos alcenos.",
      "Está incorreta: só com ligações simples o composto é um alcano.",
      "Está incorreta: é o grupo carbonilo (C=O), dos aldeídos e cetonas, e não dos hidrocarbonetos."
    ],
    "nursingApplication": "O etinilestradiol, estrogénio de muitas pílulas contracetivas, tem no nome e na estrutura um grupo com ligação tripla."
  },
  {
    "id": 11105,
    "topicId": 11,
    "question": "Qual das terminações corresponde à família indicada?",
    "options": [
      "-ano: hidrocarboneto com ligação tripla.",
      "-ino: hidrocarboneto com ligações simples.",
      "-eno: hidrocarboneto com ligações simples.",
      "-eno: hidrocarboneto com ligação dupla."
    ],
    "correctIndex": 3,
    "explanation": "-ano: ligações simples (alcanos). -eno: ligação dupla (alcenos). -ino: ligação tripla (alcinos).",
    "distractorAnalysis": [
      "Está incorreta: a terminação -ano indica só ligações simples; a ligação tripla indica-se com -ino.",
      "Está incorreta: a terminação -ino indica uma ligação tripla.",
      "Está incorreta: a terminação -eno indica uma ligação dupla; as simples indicam-se com -ano."
    ],
    "nursingApplication": "Reconhecer estas terminações ajuda a ler nomes de materiais clínicos, como o polipropileno das seringas, formado a partir do propeno."
  },
  {
    "id": 11106,
    "topicId": 11,
    "question": "Qual é o nome do alcano linear com três carbonos?",
    "options": [
      "Metano",
      "Etano",
      "Propano",
      "Butano"
    ],
    "correctIndex": 2,
    "explanation": "Met- 1, et- 2, prop- 3, but- 4, pent- 5, hex- 6, hept- 7, oct- 8, non- 9, dec- 10. Com terminação -ano: propano.",
    "distractorAnalysis": [
      "Está incorreta: o prefixo met- indica um carbono.",
      "Está incorreta: o prefixo et- indica dois carbonos.",
      "Está incorreta: o prefixo but- indica quatro carbonos."
    ],
    "nursingApplication": "O mesmo prefixo aparece no propofol, um anestésico cujo nome lembra os grupos de três carbonos da molécula."
  },
  {
    "id": 11107,
    "topicId": 11,
    "question": "Quantos carbonos tem a cadeia principal do octano?",
    "options": [
      "Seis",
      "Oito",
      "Sete",
      "Dez"
    ],
    "correctIndex": 1,
    "explanation": "O prefixo oct- indica oito carbonos e a terminação -ano indica só ligações simples: C<sub>8</sub>H<sub>18</sub>.",
    "distractorAnalysis": [
      "Está incorreta: seis carbonos correspondem ao prefixo hex- (hexano).",
      "Está incorreta: sete carbonos correspondem ao prefixo hept- (heptano).",
      "Está incorreta: dez carbonos correspondem ao prefixo dec- (decano)."
    ],
    "nursingApplication": "O octano é um componente da gasolina; na ingestão acidental de combustíveis não se provoca o vómito, pelo risco de aspiração para o pulmão."
  },
  {
    "id": 11108,
    "topicId": 11,
    "question": "Numerando a cadeia a partir da extremidade mais próxima da ligação dupla, qual é o nome do composto CH<sub>3</sub>–CH=CH–CH<sub>2</sub>–CH<sub>3</sub>?",
    "options": [
      "Pent-2-eno",
      "Pent-3-eno",
      "Pent-2-ino",
      "But-2-eno"
    ],
    "correctIndex": 0,
    "explanation": "São cinco carbonos (pent-) e uma ligação dupla (-eno) que começa no carbono 2, contando da extremidade mais próxima.",
    "distractorAnalysis": [
      "Está incorreta: a cadeia numera-se a partir da extremidade mais próxima da dupla, que assim começa no carbono 2.",
      "Está incorreta: a terminação -ino é para ligações triplas, e aqui há uma dupla (=).",
      "Está incorreta: a cadeia tem cinco carbonos, e o prefixo but- indica quatro."
    ],
    "nursingApplication": "A posição das ligações duplas também dá nome aos ácidos gordos, como o ómega-3, presente no peixe gordo."
  },
  {
    "id": 11109,
    "topicId": 11,
    "question": "Numerando a cadeia a partir da extremidade mais próxima da ligação tripla, qual é o nome do composto CH<sub>3</sub>–C≡C–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub>?",
    "options": [
      "Hex-2-ino",
      "Hex-4-ino",
      "Hex-2-eno",
      "Pent-2-ino"
    ],
    "correctIndex": 0,
    "explanation": "São seis carbonos (hex-) e uma ligação tripla (-ino) entre os carbonos 2 e 3, contando da extremidade mais próxima.",
    "distractorAnalysis": [
      "Está incorreta: a numeração começa na extremidade mais próxima da ligação tripla, que fica no carbono 2.",
      "Está incorreta: a terminação -eno indica uma ligação dupla, e o sinal ≡ representa uma tripla.",
      "Está incorreta: a cadeia tem seis carbonos, e o prefixo pent- indica cinco."
    ],
    "nursingApplication": "Saber ler um nome químico passo a passo ajuda a distinguir substâncias com nomes parecidos e a evitar trocas."
  },
  {
    "id": 11110,
    "topicId": 11,
    "question": "Escolhendo a cadeia mais longa e numerando-a a partir da extremidade mais próxima do ramo metilo (–CH<sub>3</sub>), qual é o nome do composto CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH(CH<sub>3</sub>)–CH<sub>3</sub>?",
    "options": [
      "4-metilpentano",
      "Hexano",
      "2-metilpentano",
      "2-metilbutano"
    ],
    "correctIndex": 2,
    "explanation": "A cadeia mais longa tem cinco carbonos (pentano) e um ramo metilo (CH<sub>3</sub>) no carbono 2, contado da extremidade mais próxima.",
    "distractorAnalysis": [
      "Está incorreta: a numeração faz-se a partir da extremidade mais próxima do ramo, que fica no carbono 2.",
      "Está incorreta: o composto tem seis carbonos, mas não estão todos na mesma cadeia linear: há um ramo.",
      "Está incorreta: a cadeia mais longa tem cinco carbonos, e não quatro."
    ],
    "nursingApplication": "O grupo metilo aparece no nome de muitos fármacos, como a metilprednisolona, um corticoide."
  },
  {
    "id": 11111,
    "topicId": 11,
    "question": "Qual destes compostos é um alcano com cadeia ramificada?",
    "options": [
      "CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub>",
      "CH<sub>3</sub>–CH(CH<sub>3</sub>)–CH<sub>3</sub>",
      "CH<sub>2</sub>=CH–CH<sub>3</sub>",
      "CH<sub>3</sub>–C≡CH"
    ],
    "correctIndex": 1,
    "explanation": "O grupo entre parênteses (CH<sub>3</sub>) é um ramo ligado ao carbono central. Só há ligações simples: é o metilpropano, um alcano ramificado.",
    "distractorAnalysis": [
      "Está incorreta: a cadeia é linear: é o butano, com os mesmos átomos, mas sem ramificação.",
      "Está incorreta: tem uma ligação dupla, logo é um alceno (propeno).",
      "Está incorreta: tem uma ligação tripla, logo é um alcino (propino)."
    ],
    "nursingApplication": "O glicogénio também é uma molécula muito ramificada, o que permite libertar glicose com rapidez quando o utente está em jejum."
  },
  {
    "id": 11112,
    "topicId": 11,
    "question": "O eteno é o alceno mais simples. Qual é a sua fórmula?",
    "options": [
      "CH<sub>3</sub>–CH<sub>3</sub>",
      "HC≡CH",
      "CH<sub>2</sub>=CH–CH<sub>3</sub>",
      "CH<sub>2</sub>=CH<sub>2</sub>"
    ],
    "correctIndex": 3,
    "explanation": "O eteno tem dois carbonos unidos por uma ligação dupla e quatro hidrogénios: C<sub>2</sub>H<sub>4</sub>.",
    "distractorAnalysis": [
      "Está incorreta: só tem ligações simples: é o etano.",
      "Está incorreta: tem uma ligação tripla: é o etino.",
      "Está incorreta: tem três carbonos: é o propeno."
    ],
    "nursingApplication": "Do eteno obtém-se o polietileno, plástico usado em muitos materiais de uso único."
  },
  {
    "id": 11113,
    "topicId": 11,
    "question": "Qual é a fórmula molecular do etino?",
    "options": [
      "C<sub>2</sub>H<sub>4</sub>",
      "C<sub>2</sub>H<sub>2</sub>",
      "C<sub>2</sub>H<sub>6</sub>",
      "CH<sub>4</sub>"
    ],
    "correctIndex": 1,
    "explanation": "Para um alcino, C<sub>n</sub>H<sub>2n−2</sub>. Com n = 2: 2 × 2 − 2 = 2 hidrogénios. A fórmula condensada é HC≡CH.",
    "solution": [
      "Dados: alcino, n = 2",
      "Fórmula: número de H = 2n − 2",
      "Substituição: 2 × 2 − 2 = 2",
      "Resultado: C<sub>2</sub>H<sub>2</sub>"
    ],
    "distractorAnalysis": [
      "Está incorreta: corresponde ao eteno, com ligação dupla.",
      "Está incorreta: corresponde ao etano, só com ligações simples.",
      "Está incorreta: corresponde ao metano, com um só carbono."
    ],
    "nursingApplication": "O etino, ou acetileno, é um gás inflamável usado em soldadura, causa possível de queimaduras em acidentes de trabalho."
  },
  {
    "id": 11114,
    "topicId": 11,
    "question": "Que característica têm os cicloalcanos, como o ciclo-hexano?",
    "options": [
      "São insaturados e têm cadeia aberta.",
      "São aromáticos e têm eletrões deslocalizados.",
      "São saturados e têm cadeia fechada.",
      "São alcinos e têm uma ligação tripla no anel."
    ],
    "correctIndex": 2,
    "explanation": "Nos cicloalcanos os carbonos formam um anel com ligações simples: são cíclicos e saturados. O ciclo-hexano tem seis carbonos.",
    "distractorAnalysis": [
      "Está incorreta: os cicloalcanos têm a cadeia em anel e só ligações simples entre carbonos.",
      "Está incorreta: os eletrões deslocalizados são próprios dos aromáticos, como o benzeno.",
      "Está incorreta: nos cicloalcanos as ligações entre carbonos são simples."
    ],
    "nursingApplication": "Ter um anel não basta para um composto ser aromático, distinção útil ao ler a estrutura de um fármaco."
  },
  {
    "id": 11115,
    "topicId": 11,
    "question": "Comparando etano, eteno e etino, qual é a diferença principal?",
    "options": [
      "O número de carbonos de cada molécula.",
      "A presença de oxigénio em cada molécula.",
      "A solubilidade elevada em água de cada um.",
      "O tipo de ligação entre os dois carbonos."
    ],
    "correctIndex": 3,
    "explanation": "Etano: ligação simples (C<sub>2</sub>H<sub>6</sub>). Eteno: dupla (C<sub>2</sub>H<sub>4</sub>). Etino: tripla (C<sub>2</sub>H<sub>2</sub>). Quanto mais ligações entre carbonos, menos hidrogénios.",
    "distractorAnalysis": [
      "Está incorreta: os três têm dois carbonos, como indica o prefixo et-.",
      "Está incorreta: são hidrocarbonetos, só com carbono e hidrogénio.",
      "Está incorreta: são todos apolares e pouco solúveis em água."
    ],
    "nursingApplication": "Na indústria alimentar, transformar ligações duplas em simples por adição de hidrogénio torna os óleos mais sólidos, o que pode gerar gorduras trans."
  },
  {
    "id": 11116,
    "topicId": 11,
    "question": "Porque se usa a vaselina para proteger a pele íntegra da humidade?",
    "options": [
      "É apolar e repele a água, formando uma barreira.",
      "É polar e atrai a água, hidratando por absorção.",
      "É apolar e dissolve a água, retirando-a da pele.",
      "É polar e reage com a água, formando um sabão."
    ],
    "correctIndex": 0,
    "explanation": "Os hidrocarbonetos da vaselina não se misturam com a água. Sobre a pele criam uma película que limita o contacto com a humidade.",
    "distractorAnalysis": [
      "Está incorreta: a vaselina é uma mistura de hidrocarbonetos, logo apolar; não atrai a água.",
      "Está incorreta: sendo apolar, não dissolve a água.",
      "Está incorreta: a vaselina é apolar e pouco reativa; não forma sabão com a água."
    ],
    "nursingApplication": "Nos utentes com incontinência, os produtos barreira ajudam a proteger a pele, associados à higiene e à mudança atempada da fralda."
  },
  {
    "id": 11117,
    "topicId": 11,
    "question": "Duas substâncias são o hexano (C<sub>6</sub>H<sub>14</sub>) e a água. Agitadas num frasco e deixadas em repouso, o que se observa?",
    "options": [
      "Formam uma solução única e estável.",
      "Reagem e formam um álcool.",
      "Separam-se em duas camadas.",
      "O hexano dissolve-se totalmente na água."
    ],
    "correctIndex": 2,
    "explanation": "O hexano é um hidrocarboneto apolar e a água é polar. Não se misturam e separam-se, com o hexano por cima, por ser menos denso.",
    "distractorAnalysis": [
      "Está incorreta: para isso, as duas substâncias teriam de ter polaridade semelhante.",
      "Está incorreta: a água e um alcano não reagem apenas por agitação.",
      "Está incorreta: o hexano é apolar e praticamente insolúvel em água."
    ],
    "nursingApplication": "O mesmo acontece entre gordura e água, razão pela qual as emulsões lipídicas intravenosas têm um emulsionante; se as fases se separarem, não se administram."
  },
  {
    "id": 11118,
    "topicId": 11,
    "question": "Um estudante diz que o composto CH<sub>3</sub>–CH<sub>2</sub>–OH é um hidrocarboneto. Porque está errado?",
    "options": [
      "Porque o composto só tem ligações simples.",
      "Porque o composto tem poucos carbonos.",
      "Porque o composto não tem carbono.",
      "Porque o composto tem oxigénio."
    ],
    "correctIndex": 3,
    "explanation": "Um hidrocarboneto só tem C e H. O etanol tem um grupo –OH, com oxigénio: é um álcool.",
    "distractorAnalysis": [
      "Está incorreta: os alcanos são hidrocarbonetos e só têm ligações simples.",
      "Está incorreta: o metano tem um só carbono e é um hidrocarboneto.",
      "Está incorreta: o composto tem dois carbonos; o que impede a classificação é o oxigénio."
    ],
    "nursingApplication": "É o grupo –OH que torna o etanol miscível com a água, o que permite preparar o álcool a 70 %."
  },
  {
    "id": 11119,
    "topicId": 11,
    "question": "Qual dos hidrocarbonetos tem mais átomos de hidrogénio?",
    "options": [
      "Propeno",
      "Propano",
      "Propino",
      "Eteno"
    ],
    "correctIndex": 1,
    "explanation": "Com três carbonos: propano C<sub>3</sub>H<sub>8</sub>, propeno C<sub>3</sub>H<sub>6</sub>, propino C<sub>3</sub>H<sub>4</sub>. Cada ligação extra entre carbonos implica menos dois hidrogénios.",
    "distractorAnalysis": [
      "Está incorreta: o propeno é C<sub>3</sub>H<sub>6</sub>, com menos dois hidrogénios do que o propano.",
      "Está incorreta: o propino é C<sub>3</sub>H<sub>4</sub>, com menos quatro hidrogénios do que o propano.",
      "Está incorreta: o eteno é C<sub>2</sub>H<sub>4</sub>, com menos carbonos e menos hidrogénios."
    ],
    "nursingApplication": "Um ácido gordo saturado tem, pela mesma razão, mais hidrogénios do que um insaturado com o mesmo número de carbonos."
  },
  {
    "id": 11120,
    "topicId": 11,
    "question": "Nas biomoléculas, onde se encontram longas cadeias semelhantes às dos hidrocarbonetos?",
    "options": [
      "Nos ácidos gordos dos lípidos",
      "Nos aminoácidos das proteínas",
      "Nas glicoses do glicogénio",
      "Nos iões do plasma sanguíneo"
    ],
    "correctIndex": 0,
    "explanation": "Os ácidos gordos têm uma longa cadeia de C e H, apolar, o que explica porque são os lípidos pouco solúveis em água.",
    "distractorAnalysis": [
      "Está incorreta: os aminoácidos têm cadeias curtas e os grupos –NH<sub>2</sub> e –COOH; não têm longas cadeias de hidrocarboneto.",
      "Está incorreta: a glicose tem vários grupos –OH, que a tornam polar.",
      "Está incorreta: iões como o sódio e o potássio não têm cadeias de carbono."
    ],
    "nursingApplication": "Como não se dissolvem no plasma, os lípidos circulam associados a proteínas, nas lipoproteínas como a LDL."
  },
  {
    "id": 11121,
    "topicId": 11,
    "question": "Qual dos grupos inclui apenas hidrocarbonetos?",
    "options": [
      "Metano, etanol e benzeno",
      "Metano, propeno e benzeno",
      "Etino, butano e glicerol",
      "Propano, metilamina e eteno"
    ],
    "correctIndex": 1,
    "explanation": "Os hidrocarbonetos têm apenas carbono e hidrogénio. Podem ser de cadeia aberta, como o metano e o propeno, ou fechada, como o benzeno.",
    "distractorAnalysis": [
      "Está incorreta: o etanol tem um grupo –OH, com oxigénio, e por isso é um álcool.",
      "Está incorreta: o glicerol tem três grupos –OH, e por isso é um álcool.",
      "Está incorreta: a metilamina tem azoto, e por isso é uma amina."
    ],
    "nursingApplication": "Os hidrocarbonetos voláteis dos combustíveis irritam as vias aéreas, pelo que a vítima de inalação deve ser retirada para um local arejado."
  },
  {
    "id": 11122,
    "topicId": 11,
    "question": "Porque se chama «saturado» a um alcano?",
    "options": [
      "Os seus carbonos têm o mínimo de hidrogénios possível.",
      "A sua molécula está dissolvida em água até ao limite.",
      "A sua molécula tem várias ligações triplas na cadeia.",
      "Os seus carbonos têm o máximo de hidrogénios possível."
    ],
    "correctIndex": 3,
    "explanation": "Nos alcanos só há ligações simples entre carbonos, e as restantes ligações de cada carbono são ocupadas por hidrogénio. Não cabe mais nenhum.",
    "distractorAnalysis": [
      "Está incorreta: é o inverso: com menos hidrogénios há ligações duplas ou triplas, e a cadeia é insaturada.",
      "Está incorreta: esse é o sentido de «solução saturada», que nada tem a ver com a cadeia de carbonos.",
      "Está incorreta: as ligações triplas existem nos alcinos, que são insaturados."
    ],
    "nursingApplication": "O termo é o mesmo que surge em «gordura saturada» nos rótulos, o que ajuda a explicá-lo durante o ensino alimentar."
  },
  {
    "id": 11123,
    "topicId": 11,
    "question": "Qual é a fórmula molecular do benzeno?",
    "options": [
      "C<sub>6</sub>H<sub>6</sub>",
      "C<sub>6</sub>H<sub>12</sub>",
      "C<sub>6</sub>H<sub>14</sub>",
      "C<sub>6</sub>H<sub>5</sub>"
    ],
    "correctIndex": 0,
    "explanation": "O benzeno tem um anel de seis carbonos, cada um ligado a um hidrogénio: C<sub>6</sub>H<sub>6</sub>. É o composto aromático mais simples.",
    "distractorAnalysis": [
      "Está incorreta: corresponde ao ciclo-hexano, que tem o anel saturado.",
      "Está incorreta: corresponde ao hexano, um alcano de cadeia aberta.",
      "Está incorreta: corresponde ao grupo fenilo, que tem menos um hidrogénio e está ligado a outra estrutura."
    ],
    "nursingApplication": "O benzeno é cancerígeno, e o fumo do tabaco contém-no, um dado útil no ensino para a cessação tabágica."
  },
  {
    "id": 11124,
    "topicId": 11,
    "question": "O que têm de especial as ligações entre carbonos do anel de benzeno?",
    "options": [
      "São alternadamente curtas e longas.",
      "São todas triplas e muito curtas.",
      "São todas iguais, com eletrões deslocalizados.",
      "São todas simples, como no ciclo-hexano."
    ],
    "correctIndex": 2,
    "explanation": "Os eletrões das ligações duplas não ficam fixos entre dois carbonos: estão repartidos por todo o anel. Por isso as seis ligações são iguais e o anel é estável.",
    "distractorAnalysis": [
      "Está incorreta: o desenho mostra simples e duplas alternadas, mas na realidade as seis ligações têm o mesmo comprimento.",
      "Está incorreta: o benzeno não tem ligações triplas; as suas ligações são intermédias entre simples e duplas.",
      "Está incorreta: no ciclo-hexano os carbonos estão ligados por ligações simples; no benzeno há eletrões partilhados por todo o anel."
    ],
    "nursingApplication": "A estabilidade do anel ajuda a explicar porque muitos fármacos e biomoléculas conservam os seus anéis aromáticos."
  },
  {
    "id": 11125,
    "topicId": 11,
    "question": "O que significa dizer que os eletrões do benzeno estão deslocalizados?",
    "options": [
      "Saíram da molécula, que ficou com carga positiva.",
      "Pertencem apenas a um dos carbonos do anel.",
      "Passaram dos carbonos para os hidrogénios.",
      "Estão partilhados por todos os carbonos do anel."
    ],
    "correctIndex": 3,
    "explanation": "Nos compostos aromáticos, parte dos eletrões de ligação circula por todo o anel. Esta partilha torna as ligações iguais e a molécula mais estável.",
    "distractorAnalysis": [
      "Está incorreta: a molécula de benzeno é neutra; os eletrões continuam nela.",
      "Está incorreta: é o contrário: não ficam presos a um carbono nem a uma só ligação.",
      "Está incorreta: os eletrões deslocalizados distribuem-se pelo anel de carbonos, e não pelos hidrogénios."
    ],
    "nursingApplication": "Muitos fármacos têm anéis aromáticos, que contribuem para o encaixe da molécula no seu recetor."
  },
  {
    "id": 11126,
    "topicId": 11,
    "question": "Qual é a forma da molécula de benzeno?",
    "options": [
      "Um anel plano de seis carbonos.",
      "Uma cadeia aberta de seis carbonos.",
      "Um anel dobrado de seis carbonos.",
      "Um anel plano de cinco carbonos."
    ],
    "correctIndex": 0,
    "explanation": "Os seis carbonos e os seis hidrogénios do benzeno estão no mesmo plano, com a forma de um hexágono regular.",
    "distractorAnalysis": [
      "Está incorreta: os carbonos do benzeno fecham-se num anel; em cadeia aberta teríamos, por exemplo, o hexano.",
      "Está incorreta: o anel dobrado é próprio do ciclo-hexano; o benzeno é plano.",
      "Está incorreta: a forma é plana, mas o benzeno tem seis carbonos."
    ],
    "nursingApplication": "Num esquema de um fármaco, o hexágono com um círculo ou com três ligações duplas representa este anel."
  },
  {
    "id": 11127,
    "topicId": 11,
    "question": "Que diferença existe entre o ciclo-hexano e o benzeno?",
    "options": [
      "O ciclo-hexano tem cinco carbonos e o benzeno tem seis.",
      "O ciclo-hexano é saturado e o benzeno é aromático.",
      "O ciclo-hexano é de cadeia aberta e o benzeno é fechado.",
      "O ciclo-hexano tem oxigénio e o benzeno não tem."
    ],
    "correctIndex": 1,
    "explanation": "Ambos têm um anel de seis carbonos. O ciclo-hexano (C<sub>6</sub>H<sub>12</sub>) só tem ligações simples; o benzeno (C<sub>6</sub>H<sub>6</sub>) tem eletrões deslocalizados.",
    "distractorAnalysis": [
      "Está incorreta: ambos têm seis carbonos no anel.",
      "Está incorreta: ambos têm cadeia fechada, em anel.",
      "Está incorreta: ambos são hidrocarbonetos, só com carbono e hidrogénio."
    ],
    "nursingApplication": "Nas hormonas esteroides há anéis saturados e, nos estrogénios, também um anel aromático."
  },
  {
    "id": 11128,
    "topicId": 11,
    "question": "O que é o grupo fenilo?",
    "options": [
      "O anel de benzeno com um grupo hidroxilo no lugar de um hidrogénio.",
      "O anel de benzeno com mais um hidrogénio, sem ligação a outro átomo.",
      "O anel de benzeno com menos um hidrogénio, ligado a outra estrutura.",
      "Um anel saturado de seis carbonos, ligado a outra estrutura."
    ],
    "correctIndex": 2,
    "explanation": "Retirando um hidrogénio ao benzeno fica o grupo C<sub>6</sub>H<sub>5</sub>–, que se liga a outra parte da molécula. É o caso do aminoácido fenilalanina.",
    "distractorAnalysis": [
      "Está incorreta: essa é a descrição do fenol (C<sub>6</sub>H<sub>5</sub>OH), que é um composto completo.",
      "Está incorreta: o grupo fenilo tem cinco hidrogénios, e não sete, e está ligado a outra estrutura.",
      "Está incorreta: o fenilo é aromático; um anel saturado resulta do ciclo-hexano."
    ],
    "nursingApplication": "O nome «fenilalanina» surge nos rótulos de alguns adoçantes, um aviso importante para pessoas com fenilcetonúria."
  },
  {
    "id": 11129,
    "topicId": 11,
    "question": "Qual dos grupos inclui apenas aminoácidos aromáticos?",
    "options": [
      "Fenilalanina, tirosina e triptofano",
      "Fenilalanina, glicina e alanina",
      "Tirosina, glicerol e triptofano",
      "Triptofano, benzeno e tirosina"
    ],
    "correctIndex": 0,
    "explanation": "Estes três aminoácidos têm um anel aromático na cadeia lateral. Fazem parte das proteínas e são precursores de várias moléculas do organismo.",
    "distractorAnalysis": [
      "Está incorreta: a fenilalanina é aromática, mas a glicina e a alanina não têm anel.",
      "Está incorreta: a tirosina e o triptofano são aromáticos, mas o glicerol é um álcool e não um aminoácido.",
      "Está incorreta: o benzeno é aromático, mas é um hidrocarboneto e não um aminoácido."
    ],
    "nursingApplication": "O triptofano é usado para formar serotonina, molécula ligada ao humor e ao sono."
  },
  {
    "id": 11130,
    "topicId": 11,
    "question": "O benzeno e o fenol são aromáticos. O que os distingue?",
    "options": [
      "O fenol tem um anel com menos um carbono.",
      "O benzeno tem um grupo –COOH no anel.",
      "O benzeno tem um anel sem eletrões deslocalizados.",
      "O fenol tem um grupo –OH ligado ao anel."
    ],
    "correctIndex": 3,
    "explanation": "No fenol, um hidrogénio do anel do benzeno foi substituído por um grupo hidroxilo: C<sub>6</sub>H<sub>5</sub>–OH.",
    "distractorAnalysis": [
      "Está incorreta: ambos têm seis carbonos no anel.",
      "Está incorreta: o benzeno só tem C e H; com –COOH ligado ao anel, seria o ácido benzoico.",
      "Está incorreta: o benzeno é o exemplo típico de um anel com eletrões deslocalizados."
    ],
    "nursingApplication": "O fenol concentrado provoca queimaduras na pele, e por isso manuseia-se com proteção adequada."
  },
  {
    "id": 11131,
    "topicId": 11,
    "question": "Um ácido gordo tem uma cadeia de carbonos e um grupo carboxilo. Que parte da molécula interage melhor com a água?",
    "options": [
      "A cadeia de carbonos, porque é apolar.",
      "O grupo carboxilo, porque é polar.",
      "A cadeia de carbonos, porque é polar.",
      "As duas partes de igual modo."
    ],
    "correctIndex": 1,
    "explanation": "O grupo –COOH é polar e interage com a água. A cadeia longa de C e H é apolar e evita-a. Na molécula inteira domina a cadeia, e o ácido gordo dissolve-se mal em água.",
    "distractorAnalysis": [
      "Está incorreta: por ser apolar, a cadeia repele a água.",
      "Está incorreta: a cadeia tem apenas C e H, logo é apolar.",
      "Está incorreta: as duas extremidades têm polaridades diferentes e comportam-se de forma diferente na água."
    ],
    "nursingApplication": "É esta dupla natureza que permite ao sabão remover a gordura da pele durante a higiene do utente."
  },
  {
    "id": 11132,
    "topicId": 11,
    "question": "O que acontece à fluidez de uma gordura quando aumenta o número de ácidos gordos insaturados?",
    "options": [
      "Diminui, porque as cadeias ficam mais direitas.",
      "Diminui, porque há mais hidrogénios por cadeia.",
      "Aumenta, porque as cadeias se empacotam pior.",
      "Não se altera, porque só depende do glicerol."
    ],
    "correctIndex": 2,
    "explanation": "As ligações duplas criam dobras, as cadeias ficam mais afastadas e a gordura é mais fluida. Por isso os óleos ricos em insaturados são líquidos à temperatura ambiente.",
    "distractorAnalysis": [
      "Está incorreta: as ligações duplas habituais (cis) criam dobras na cadeia, e não a tornam mais direita.",
      "Está incorreta: os insaturados têm menos hidrogénios, e a fluidez aumenta.",
      "Está incorreta: o glicerol é igual nos triglicéridos; a diferença está nas cadeias."
    ],
    "nursingApplication": "As membranas das células também dependem da fluidez dada pelos ácidos gordos insaturados, que a alimentação fornece."
  },
  {
    "id": 11133,
    "topicId": 11,
    "question": "À temperatura ambiente, o azeite é líquido e a manteiga é sólida. Que diferença química explica este facto?",
    "options": [
      "O azeite tem mais ácidos gordos insaturados.",
      "O azeite tem mais água, que o torna líquido.",
      "A manteiga tem mais ligações duplas.",
      "A manteiga não tem carbono na sua estrutura."
    ],
    "correctIndex": 0,
    "explanation": "O azeite é rico em ácido oleico, com uma ligação dupla que dobra a cadeia. As cadeias saturadas da manteiga são direitas, juntam-se melhor e formam um sólido.",
    "distractorAnalysis": [
      "Está incorreta: o azeite quase não tem água; a manteiga é que contém alguma.",
      "Está incorreta: a manteiga é mais rica em ácidos gordos saturados, sem ligações duplas.",
      "Está incorreta: ambos são formados por lípidos, com muitos átomos de carbono."
    ],
    "nursingApplication": "Ao explicar a diferença entre gorduras, o exemplo do azeite e da manteiga é fácil de compreender pelo utente."
  },
  {
    "id": 11134,
    "topicId": 11,
    "question": "Como se classifica o ácido oleico, que tem 18 carbonos e uma ligação dupla entre carbonos?",
    "options": [
      "Saturado, por ter muitos carbonos.",
      "Aromático, por ter uma ligação dupla.",
      "Insaturado, por ter uma ligação dupla.",
      "Saturado, por ter um grupo –COOH."
    ],
    "correctIndex": 2,
    "explanation": "Basta uma ligação dupla entre carbonos da cadeia para o ácido gordo ser insaturado. O ácido oleico é o principal do azeite.",
    "distractorAnalysis": [
      "Está incorreta: a saturação depende do tipo de ligação e não do tamanho da cadeia.",
      "Está incorreta: para ser aromático teria de ter um anel com eletrões deslocalizados.",
      "Está incorreta: a ligação dupla do grupo carboxilo é entre C e O; a classificação faz-se pelas ligações entre carbonos."
    ],
    "nursingApplication": "Na dieta mediterrânica, recomendada na prevenção cardiovascular, o azeite é a principal gordura usada para cozinhar e temperar."
  },
  {
    "id": 11135,
    "topicId": 11,
    "question": "Em que moléculas do organismo se encontram vários anéis de carbono fundidos, isto é, unidos por lados comuns?",
    "options": [
      "Na glicose e no glicogénio",
      "No colesterol e nas hormonas esteroides",
      "Nos ácidos gordos e nos triglicéridos",
      "Na ureia e no ácido láctico"
    ],
    "correctIndex": 1,
    "explanation": "O colesterol tem quatro anéis fundidos. As hormonas esteroides, como o cortisol, os estrogénios e a testosterona, formam-se a partir dele e conservam esta estrutura.",
    "distractorAnalysis": [
      "Está incorreta: na glicose há um só anel, que contém oxigénio; no glicogénio os anéis ligam-se entre si, mas não estão fundidos.",
      "Está incorreta: os ácidos gordos têm cadeias abertas, e não anéis.",
      "Está incorreta: são moléculas pequenas, sem anéis."
    ],
    "nursingApplication": "Os corticoides administrados em várias doenças inflamatórias são esteroides, com uma estrutura semelhante à do cortisol."
  },
  {
    "id": 11136,
    "topicId": 11,
    "question": "As hormonas esteroides, como o cortisol, têm anéis fundidos. Com que molécula partilham esta estrutura?",
    "options": [
      "Com a glicose",
      "Com a insulina",
      "Com o benzeno",
      "Com o colesterol"
    ],
    "correctIndex": 3,
    "explanation": "O organismo usa o colesterol para produzir hormonas esteroides, que conservam os anéis fundidos. O colesterol não é, portanto, só um fator de risco.",
    "distractorAnalysis": [
      "Está incorreta: a glicose é um glícido e não tem os anéis fundidos dos esteroides.",
      "Está incorreta: a insulina é uma proteína, formada por aminoácidos, sem os anéis fundidos dos esteroides.",
      "Está incorreta: o benzeno tem um só anel, e não vários anéis fundidos."
    ],
    "nursingApplication": "Explicar ao utente que o colesterol também é necessário ajuda a compreender que o objetivo é controlar o seu valor, e não eliminá-lo."
  },
  {
    "id": 11137,
    "topicId": 11,
    "question": "O tolueno é um benzeno com um grupo –CH<sub>3</sub> no lugar de um hidrogénio. Qual é a sua fórmula molecular?",
    "options": [
      "C<sub>7</sub>H<sub>9</sub>",
      "C<sub>6</sub>H<sub>8</sub>",
      "C<sub>7</sub>H<sub>6</sub>",
      "C<sub>7</sub>H<sub>8</sub>"
    ],
    "correctIndex": 3,
    "explanation": "O anel fica com C<sub>6</sub>H<sub>5</sub> e junta-se CH<sub>3</sub>: 6 + 1 = 7 carbonos e 5 + 3 = 8 hidrogénios.",
    "solution": [
      "Dados: grupo fenilo C<sub>6</sub>H<sub>5</sub>; grupo metilo CH<sub>3</sub>",
      "Fórmula: somar os átomos dos dois grupos",
      "Substituição: C = 6 + 1; H = 5 + 3",
      "Resultado: C<sub>7</sub>H<sub>8</sub>"
    ],
    "distractorAnalysis": [
      "Está incorreta: não se descontou o hidrogénio do anel substituído pelo grupo –CH<sub>3</sub>.",
      "Está incorreta: não se contou o carbono do grupo –CH<sub>3</sub>.",
      "Está incorreta: somou-se ao benzeno o carbono do grupo –CH<sub>3</sub>, mas não se acertaram os hidrogénios (menos 1 do anel, mais 3 do grupo)."
    ],
    "nursingApplication": "O tolueno existe em colas e diluentes, e a sua inalação pode causar tonturas e alterações do estado de consciência."
  },
  {
    "id": 11138,
    "topicId": 11,
    "question": "Como se classifica o benzeno dentro dos compostos orgânicos?",
    "options": [
      "Hidrocarboneto de cadeia aberta",
      "Hidrocarboneto aromático",
      "Álcool aromático",
      "Hidrocarboneto saturado"
    ],
    "correctIndex": 1,
    "explanation": "Só tem carbono e hidrogénio, por isso é um hidrocarboneto. Tem um anel com eletrões deslocalizados, por isso é aromático.",
    "distractorAnalysis": [
      "Está incorreta: os carbonos do benzeno formam um anel fechado.",
      "Está incorreta: o benzeno não tem grupo –OH.",
      "Está incorreta: o anel tem eletrões deslocalizados e menos hidrogénios do que um composto saturado."
    ],
    "nursingApplication": "O benzeno existe na gasolina e no fumo do tabaco, e a exposição prolongada pode lesar a medula óssea."
  },
  {
    "id": 11139,
    "topicId": 11,
    "question": "Dois ácidos gordos têm 18 carbonos. Um não tem ligações duplas e o outro tem uma. Qual tem mais átomos de hidrogénio?",
    "options": [
      "O que tem uma ligação dupla.",
      "Têm ambos o mesmo número.",
      "O que não tem ligações duplas.",
      "Nenhum deles tem hidrogénio."
    ],
    "correctIndex": 2,
    "explanation": "O ácido gordo saturado tem o máximo de hidrogénios possível. Com uma ligação dupla entre carbonos, há menos dois hidrogénios.",
    "distractorAnalysis": [
      "Está incorreta: cada ligação dupla entre carbonos implica menos dois hidrogénios na cadeia.",
      "Está incorreta: o número de carbonos é igual, mas a ligação dupla reduz o número de hidrogénios.",
      "Está incorreta: as cadeias dos ácidos gordos têm muitos átomos de hidrogénio."
    ],
    "nursingApplication": "Os óleos que a indústria hidrogena parcialmente podem ter gorduras trans, que aumentam o colesterol LDL e devem ser evitadas."
  },
  {
    "id": 11140,
    "topicId": 11,
    "question": "O hexano (C<sub>6</sub>H<sub>14</sub>) e o benzeno (C<sub>6</sub>H<sub>6</sub>) têm seis carbonos. Porque tem o benzeno menos hidrogénios?",
    "options": [
      "Tem um anel e é insaturado.",
      "Tem carbonos com três ligações.",
      "Tem oxigénio em vez de hidrogénio.",
      "Tem uma cadeia aberta e saturada."
    ],
    "correctIndex": 0,
    "explanation": "Fechar a cadeia em anel e formar ligações duplas ocupa ligações dos carbonos que, no hexano, estão feitas com hidrogénios. Por isso o benzeno tem 6 hidrogénios e o hexano 14.",
    "distractorAnalysis": [
      "Está incorreta: no benzeno cada carbono faz quatro ligações, como em todos os compostos orgânicos.",
      "Está incorreta: a fórmula C<sub>6</sub>H<sub>6</sub> mostra que só tem carbono e hidrogénio.",
      "Está incorreta: essa é a estrutura do hexano, que por isso tem mais hidrogénios."
    ],
    "nursingApplication": "O benzeno existe no fumo do tabaco e é cancerígeno, um argumento a usar no ensino para a cessação tabágica."
  },
  {
    "id": 11141,
    "topicId": 11,
    "question": "O que é um grupo funcional?",
    "options": [
      "Um conjunto de moléculas iguais que se encontram na mesma célula.",
      "Um átomo ou conjunto de átomos que determina as propriedades químicas.",
      "A parte da cadeia de carbonos que não participa nas reações químicas.",
      "Um conjunto de órgãos que realizam a mesma função no organismo."
    ],
    "correctIndex": 1,
    "explanation": "O grupo funcional, como –OH ou –COOH, dá à molécula um comportamento químico característico. Compostos com o mesmo grupo reagem de forma semelhante.",
    "distractorAnalysis": [
      "Está incorreta: um grupo funcional faz parte de uma molécula; não é um conjunto de moléculas.",
      "Está incorreta: é o contrário: o grupo funcional é a parte mais reativa da molécula.",
      "Está incorreta: isso descreve um sistema de órgãos, e não uma estrutura química."
    ],
    "nursingApplication": "Um fármaco com um grupo ácido, como a aspirina, pode irritar a mucosa do estômago."
  },
  {
    "id": 11142,
    "topicId": 11,
    "question": "Nas fórmulas dos grupos funcionais, como R–OH, o que representa a letra R?",
    "options": [
      "Um átomo de rádio ou de rubídio.",
      "O número de ligações do oxigénio.",
      "Um átomo de oxigénio adicional.",
      "O resto da cadeia de carbonos."
    ],
    "correctIndex": 3,
    "explanation": "R representa um radical, por exemplo um grupo alquilo como –CH<sub>3</sub> ou –CH<sub>2</sub>–CH<sub>3</sub>. Assim, a fórmula R–OH serve para todos os álcoois.",
    "distractorAnalysis": [
      "Está incorreta: o rádio escreve-se Ra e o rubídio Rb; aqui R não é um elemento.",
      "Está incorreta: o R não indica um número; representa uma parte da molécula.",
      "Está incorreta: o oxigénio escreve-se O; R representa um radical de carbono e hidrogénio."
    ],
    "nursingApplication": "Esta notação ajuda a ver o que há de comum entre fármacos da mesma família, que diferem apenas no R."
  },
  {
    "id": 11143,
    "topicId": 11,
    "question": "Que grupo funcional caracteriza os álcoois?",
    "options": [
      "Hidroxilo (–OH) ligado a um anel aromático.",
      "Carbonilo (C=O) no fim da cadeia.",
      "Hidroxilo (–OH) ligado a um carbono saturado.",
      "Amina (–NH<sub>2</sub>) ligada a um carbono."
    ],
    "correctIndex": 2,
    "explanation": "Nos álcoois, o grupo –OH está ligado a um carbono com ligações simples. O nome termina em -ol, como em etanol.",
    "distractorAnalysis": [
      "Está incorreta: nesse caso o composto é um fenol.",
      "Está incorreta: o carbonilo terminal, com um hidrogénio, caracteriza os aldeídos.",
      "Está incorreta: o grupo –NH<sub>2</sub> caracteriza as aminas."
    ],
    "nursingApplication": "O etanol das soluções antisséticas é um álcool; a solução a 70 % é muito usada na desinfeção da pele íntegra."
  },
  {
    "id": 11144,
    "topicId": 11,
    "question": "Qual dos compostos é um álcool?",
    "options": [
      "CH<sub>3</sub>–CH<sub>2</sub>–OH",
      "CH<sub>3</sub>–O–CH<sub>3</sub>",
      "CH<sub>3</sub>–CHO",
      "CH<sub>3</sub>–COOH"
    ],
    "correctIndex": 0,
    "explanation": "O composto CH<sub>3</sub>–CH<sub>2</sub>–OH tem um grupo –OH ligado a um carbono saturado: é o etanol.",
    "distractorAnalysis": [
      "Está incorreta: o oxigénio está entre dois carbonos: é um éter.",
      "Está incorreta: o grupo –CHO caracteriza os aldeídos: é o etanal.",
      "Está incorreta: o grupo –COOH caracteriza os ácidos carboxílicos: é o ácido acético."
    ],
    "nursingApplication": "O consumo de etanol potencia o efeito sedativo de fármacos como as benzodiazepinas, o que deve ser explicado ao utente."
  },
  {
    "id": 11145,
    "topicId": 11,
    "question": "Qual é a terminação do nome dos álcoois?",
    "options": [
      "-al",
      "-ona",
      "-ano",
      "-ol"
    ],
    "correctIndex": 3,
    "explanation": "Os álcoois têm nomes terminados em -ol: metanol, etanol, propanol.",
    "distractorAnalysis": [
      "Está incorreta: a terminação -al é a dos aldeídos, como o etanal.",
      "Está incorreta: a terminação -ona é a das cetonas, como a propanona.",
      "Está incorreta: a terminação -ano é a dos alcanos, como o etano."
    ],
    "nursingApplication": "Distinguir etanol de metanol é vital: têm nomes parecidos, mas o metanol é muito tóxico, mesmo em pequena quantidade."
  },
  {
    "id": 11146,
    "topicId": 11,
    "question": "Porque é o etanol miscível com a água, ao contrário do etano?",
    "options": [
      "O etanol tem mais carbonos, o que favorece a mistura.",
      "O etanol tem um grupo –OH, que interage com a água.",
      "O etanol não tem carbono, o que favorece a mistura.",
      "O etanol tem uma ligação dupla, que atrai a água."
    ],
    "correctIndex": 1,
    "explanation": "O grupo –OH é polar e forma ligações de hidrogénio com a água. O etano só tem C e H, é apolar e não se dissolve bem.",
    "distractorAnalysis": [
      "Está incorreta: ambos têm dois carbonos; e mais carbonos tornariam a molécula menos solúvel.",
      "Está incorreta: o etanol tem dois carbonos; é o grupo –OH que faz a diferença.",
      "Está incorreta: o etanol só tem ligações simples."
    ],
    "nursingApplication": "Por se misturar com a água, o etanol ingerido distribui-se rapidamente pelos líquidos do corpo."
  },
  {
    "id": 11147,
    "topicId": 11,
    "question": "Porque é a glicose muito solúvel em água?",
    "options": [
      "Tem vários grupos –OH.",
      "Tem uma longa cadeia apolar.",
      "Tem um anel de benzeno.",
      "Tem apenas carbono e hidrogénio."
    ],
    "correctIndex": 0,
    "explanation": "Os grupos –OH formam ligações de hidrogénio com a água. Com vários, a glicose dissolve-se facilmente e circula no plasma.",
    "distractorAnalysis": [
      "Está incorreta: uma longa cadeia apolar tornaria a molécula pouco solúvel, como nos ácidos gordos.",
      "Está incorreta: a glicose não tem anel aromático.",
      "Está incorreta: a glicose também tem oxigénio, nos grupos –OH e C=O."
    ],
    "nursingApplication": "Esta solubilidade permite preparar soros glicosados a 5 % ou a 10 % para administração intravenosa."
  },
  {
    "id": 11148,
    "topicId": 11,
    "question": "O glicerol tem três carbonos e três grupos –OH. Que propriedade se espera desta molécula?",
    "options": [
      "Dissolve-se mal em água.",
      "Comporta-se como um hidrocarboneto.",
      "Dissolve-se bem em água.",
      "Comporta-se como um ácido forte."
    ],
    "correctIndex": 2,
    "explanation": "Os grupos –OH são polares e interagem com a água. O glicerol é também a base da estrutura dos triglicéridos.",
    "distractorAnalysis": [
      "Está incorreta: com três grupos polares –OH numa cadeia curta, a solubilidade é elevada.",
      "Está incorreta: o glicerol tem oxigénio e é polar, ao contrário dos hidrocarbonetos.",
      "Está incorreta: o grupo –OH dos álcoois não torna a molécula um ácido forte; o –COOH é que é ácido."
    ],
    "nursingApplication": "O glicerol, ou glicerina, atrai água e é usado em cremes hidratantes e em supositórios para a obstipação."
  },
  {
    "id": 11149,
    "topicId": 11,
    "question": "Em que órgão é metabolizada a maior parte do etanol ingerido?",
    "options": [
      "No pâncreas",
      "No fígado",
      "Nos pulmões",
      "Na pele"
    ],
    "correctIndex": 1,
    "explanation": "O fígado transforma o etanol em acetaldeído e depois em acetato. Por isso é um dos órgãos mais lesados pelo consumo excessivo.",
    "distractorAnalysis": [
      "Está incorreta: o pâncreas produz insulina e enzimas digestivas; pode ser lesado pelo álcool, mas não é o principal local do seu metabolismo.",
      "Está incorreta: uma pequena parte do etanol sai no ar expirado, mas sem ser metabolizada.",
      "Está incorreta: uma fração mínima sai pelo suor; a transformação ocorre sobretudo no fígado."
    ],
    "nursingApplication": "O metabolismo do álcool ocorre a um ritmo quase constante, e nem o café nem o duche frio o aceleram."
  },
  {
    "id": 11150,
    "topicId": 11,
    "question": "Qual destes álcoois é muito tóxico, mesmo em pequena quantidade, e não deve ser ingerido?",
    "options": [
      "Glicerol",
      "Etanol",
      "Colesterol",
      "Metanol"
    ],
    "correctIndex": 3,
    "explanation": "No organismo, o metanol é transformado em formaldeído e em ácido fórmico, que lesam o nervo ótico e podem ser mortais.",
    "distractorAnalysis": [
      "Está incorreta: o glicerol é usado em cosméticos e medicamentos e faz parte dos triglicéridos.",
      "Está incorreta: o etanol existe nas bebidas alcoólicas; é tóxico em excesso, mas muito menos do que o metanol.",
      "Está incorreta: o colesterol tem um grupo –OH, mas é produzido pelo organismo e necessário às células."
    ],
    "nursingApplication": "Visão turva num utente que bebeu álcool de origem desconhecida é um sinal de alarme e deve ser comunicado de imediato."
  },
  {
    "id": 11151,
    "topicId": 11,
    "question": "Que concentração de etanol é habitual nas soluções usadas para desinfetar a pele íntegra?",
    "options": [
      "5 %",
      "0,9 %",
      "70 %",
      "10 %"
    ],
    "correctIndex": 2,
    "explanation": "O etanol a 70 % desnatura as proteínas dos microrganismos. A água presente na solução favorece esta ação e atrasa a evaporação.",
    "distractorAnalysis": [
      "Está incorreta: é uma concentração demasiado baixa para desinfetar; 5 % é comum, por exemplo, nos soros glicosados.",
      "Está incorreta: é a concentração do soro fisiológico, que contém cloreto de sódio e não etanol.",
      "Está incorreta: nesta concentração o etanol tem pouca ação sobre os microrganismos."
    ],
    "nursingApplication": "Deixar secar a pele depois do antissético, sem soprar, garante o tempo de ação e evita ardor na punção."
  },
  {
    "id": 11152,
    "topicId": 11,
    "question": "O que distingue um fenol de um álcool?",
    "options": [
      "No fenol, o –OH está ligado a um anel aromático.",
      "No fenol, o –OH está ligado a um átomo de azoto.",
      "No fenol, o –OH é substituído por um grupo –NH<sub>2</sub>.",
      "No fenol, o –OH está ligado a um carbono saturado."
    ],
    "correctIndex": 0,
    "explanation": "Ambos têm –OH. Nos álcoois está ligado a um carbono saturado; nos fenóis, diretamente a um carbono do anel aromático.",
    "distractorAnalysis": [
      "Está incorreta: no fenol o –OH liga-se a um carbono do anel aromático.",
      "Está incorreta: o grupo –NH<sub>2</sub> é das aminas; o fenol conserva o –OH.",
      "Está incorreta: essa é a característica dos álcoois."
    ],
    "nursingApplication": "O paracetamol tem um grupo fenol, que faz parte da estrutura que o organismo transforma no fígado."
  },
  {
    "id": 11153,
    "topicId": 11,
    "question": "Qual é o nome do composto CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–OH?",
    "options": [
      "Propan-2-ol",
      "Propanal",
      "Etanol",
      "Propan-1-ol"
    ],
    "correctIndex": 3,
    "explanation": "A cadeia tem três carbonos (propan-) e um –OH (terminação -ol). O –OH está ligado ao carbono da ponta, que recebe o número 1.",
    "distractorAnalysis": [
      "Está incorreta: no propan-2-ol o –OH está no carbono do meio, e não na ponta da cadeia.",
      "Está incorreta: a terminação -al é dos aldeídos, que têm o grupo –CHO.",
      "Está incorreta: o etanol tem dois carbonos, e este composto tem três."
    ],
    "nursingApplication": "Saber ler a terminação -ol ajuda a reconhecer álcoois na lista de ingredientes de soluções desinfetantes."
  },
  {
    "id": 11154,
    "topicId": 11,
    "question": "Que aminoácido tem um grupo fenol na cadeia lateral?",
    "options": [
      "Fenilalanina",
      "Tirosina",
      "Glicina",
      "Alanina"
    ],
    "correctIndex": 1,
    "explanation": "A tirosina é semelhante à fenilalanina, com um –OH ligado ao anel aromático. É precursora da adrenalina e das hormonas da tiroide.",
    "distractorAnalysis": [
      "Está incorreta: a fenilalanina tem um anel aromático, mas sem o grupo –OH.",
      "Está incorreta: a glicina é o aminoácido mais simples, sem anel.",
      "Está incorreta: a alanina tem apenas um grupo –CH<sub>3</sub> na cadeia lateral."
    ],
    "nursingApplication": "Na fenilcetonúria, o organismo quase não converte fenilalanina em tirosina, e a dieta tem de ser adaptada logo após o diagnóstico, nas primeiras semanas de vida."
  },
  {
    "id": 11155,
    "topicId": 11,
    "question": "Qual é a estrutura característica dos éteres?",
    "options": [
      "R–OH",
      "R–CO–R'",
      "R–O–R'",
      "R–COO–R'"
    ],
    "correctIndex": 2,
    "explanation": "Nos éteres há um oxigénio ligado a dois radicais de carbono por ligações simples. Exemplo: CH<sub>3</sub>–CH<sub>2</sub>–O–CH<sub>2</sub>–CH<sub>3</sub>, o éter dietílico.",
    "distractorAnalysis": [
      "Está incorreta: o grupo hidroxilo ligado a um carbono saturado é o dos álcoois.",
      "Está incorreta: o grupo C=O entre dois carbonos é o das cetonas.",
      "Está incorreta: esta estrutura é a dos ésteres, que têm também um C=O."
    ],
    "nursingApplication": "Os nomes «éter» e «éster» são parecidos, e convém lê-los com atenção em rótulos e fichas técnicas."
  },
  {
    "id": 11156,
    "topicId": 11,
    "question": "O éter dietílico foi um dos primeiros anestésicos. Que anestésico atual também é um éter?",
    "options": [
      "Sevoflurano",
      "Etanol",
      "Formaldeído",
      "Paracetamol"
    ],
    "correctIndex": 0,
    "explanation": "O sevoflurano é um éter com átomos de flúor. É um anestésico inalatório atual, com cheiro suave.",
    "distractorAnalysis": [
      "Está incorreta: o etanol é um álcool, sem uso como anestésico geral.",
      "Está incorreta: o formaldeído é um aldeído usado para conservar tecidos.",
      "Está incorreta: o paracetamol é um analgésico com um grupo fenol."
    ],
    "nursingApplication": "Por não ser irritante para as vias aéreas, o sevoflurano é usado na indução por máscara em crianças."
  },
  {
    "id": 11157,
    "topicId": 11,
    "question": "Qual é a família do composto CH<sub>3</sub>–O–CH<sub>2</sub>–CH<sub>3</sub>?",
    "options": [
      "Álcool",
      "Éster",
      "Éter",
      "Aldeído"
    ],
    "correctIndex": 2,
    "explanation": "O oxigénio está entre dois radicais de carbono, com ligações simples: R–O–R', um éter.",
    "distractorAnalysis": [
      "Está incorreta: num álcool o oxigénio está num grupo –OH, e aqui liga dois carbonos.",
      "Está incorreta: num éster haveria também um grupo C=O junto do oxigénio.",
      "Está incorreta: num aldeído há um grupo –CHO no fim da cadeia."
    ],
    "nursingApplication": "Reconhecer o grupo funcional na fórmula é o primeiro passo para prever o comportamento de uma substância."
  },
  {
    "id": 11158,
    "topicId": 11,
    "question": "O etanol e o éter dimetílico (CH<sub>3</sub>–O–CH<sub>3</sub>) têm a mesma fórmula molecular, C<sub>2</sub>H<sub>6</sub>O. Porque têm propriedades diferentes?",
    "options": [
      "Têm grupos funcionais diferentes.",
      "Têm um número diferente de carbonos.",
      "Têm elementos químicos diferentes.",
      "Têm um número diferente de oxigénios."
    ],
    "correctIndex": 0,
    "explanation": "No etanol o oxigénio está num grupo –OH; no éter está entre dois carbonos. A forma como os átomos se ligam muda o grupo funcional e as propriedades.",
    "distractorAnalysis": [
      "Está incorreta: ambos têm dois carbonos, como indica a fórmula.",
      "Está incorreta: ambos têm carbono, hidrogénio e oxigénio.",
      "Está incorreta: ambos têm um só oxigénio."
    ],
    "nursingApplication": "Este exemplo mostra porque uma fórmula molecular, por si só, não chega para identificar um fármaco."
  },
  {
    "id": 11159,
    "topicId": 11,
    "question": "O que distingue o propan-1-ol do propan-2-ol?",
    "options": [
      "O número de carbonos da cadeia.",
      "A posição do grupo –OH na cadeia.",
      "O número de grupos –OH na molécula.",
      "A família a que cada um pertence."
    ],
    "correctIndex": 1,
    "explanation": "O número antes de «-ol» indica o carbono a que o –OH está ligado: na ponta da cadeia no propan-1-ol e no carbono do meio no propan-2-ol.",
    "distractorAnalysis": [
      "Está incorreta: o prefixo «propan-» indica três carbonos nos dois casos.",
      "Está incorreta: ambos têm um só –OH; os números 1 e 2 indicam a sua posição.",
      "Está incorreta: ambos terminam em -ol, logo são álcoois."
    ],
    "nursingApplication": "O propan-2-ol, também chamado álcool isopropílico, é usado em toalhetes e soluções antisséticas para a pele."
  },
  {
    "id": 11160,
    "topicId": 11,
    "question": "O glicerol tem três grupos –OH e cada ácido gordo liga-se a um deles. Se só se ligarem dois ácidos gordos, quantos –OH ficam livres?",
    "options": [
      "Dois",
      "Três",
      "Nenhum",
      "Um"
    ],
    "correctIndex": 3,
    "explanation": "Cada ácido gordo ocupa um –OH do glicerol. Com dois ácidos gordos ligados, sobra um –OH; com três, forma-se um triglicérido.",
    "solution": [
      "Dados: grupos –OH = 3; ácidos gordos ligados = 2",
      "Fórmula: –OH livres = total − ocupados",
      "Substituição: 3 − 2",
      "Resultado: um –OH livre"
    ],
    "distractorAnalysis": [
      "Está incorreta: dois é o número de –OH ocupados, e não o dos que ficam livres.",
      "Está incorreta: só ficariam três livres se nenhum ácido gordo se ligasse.",
      "Está incorreta: só não restaria nenhum com três ácidos gordos, como num triglicérido."
    ],
    "nursingApplication": "Fezes volumosas e gordurosas podem indicar que a gordura dos alimentos não está a ser bem digerida e devem ser registadas."
  },
  {
    "id": 11161,
    "topicId": 11,
    "question": "Onde se encontra o grupo carbonilo (C=O) num aldeído?",
    "options": [
      "Na extremidade da cadeia.",
      "Entre dois carbonos da cadeia.",
      "Entre dois oxigénios.",
      "Ligado a um átomo de azoto."
    ],
    "correctIndex": 0,
    "explanation": "Nos aldeídos, o carbono do C=O está na ponta da cadeia e tem um hidrogénio ligado: R–CHO.",
    "distractorAnalysis": [
      "Está incorreta: quando o C=O está entre dois carbonos, o composto é uma cetona.",
      "Está incorreta: o carbono do carbonilo de um aldeído liga-se a um hidrogénio, e não a outro oxigénio.",
      "Está incorreta: o C=O ligado a azoto caracteriza outra família, a das amidas."
    ],
    "nursingApplication": "O glutaraldeído, um aldeído, é usado em alguns serviços na desinfeção de equipamento, com proteção e ventilação adequadas."
  },
  {
    "id": 11162,
    "topicId": 11,
    "question": "Onde se encontra o grupo carbonilo (C=O) numa cetona?",
    "options": [
      "Na extremidade da cadeia.",
      "Ligado a um grupo –OH.",
      "Ligado a um grupo –NH<sub>2</sub>.",
      "Entre dois átomos de carbono."
    ],
    "correctIndex": 3,
    "explanation": "Nas cetonas, o carbono do C=O está ligado a outros dois carbonos: R–CO–R'. Por isso uma cetona tem pelo menos três carbonos.",
    "distractorAnalysis": [
      "Está incorreta: com o C=O na extremidade e um hidrogénio ligado, o composto é um aldeído.",
      "Está incorreta: o C=O com –OH no mesmo carbono forma o grupo carboxilo.",
      "Está incorreta: nas cetonas o carbono do C=O liga-se a dois carbonos, e não a azoto."
    ],
    "nursingApplication": "A acetona, a cetona mais simples, dissolve verniz das unhas, que deve ser retirado quando dificulta a leitura do oxímetro."
  },
  {
    "id": 11163,
    "topicId": 11,
    "question": "O que têm em comum os aldeídos e as cetonas?",
    "options": [
      "O grupo hidroxilo (–OH).",
      "O grupo carboxilo (–COOH).",
      "O grupo carbonilo (C=O).",
      "O grupo amina (–NH<sub>2</sub>)."
    ],
    "correctIndex": 2,
    "explanation": "As duas famílias têm C=O. O que muda é a posição: na ponta da cadeia nos aldeídos, entre dois carbonos nas cetonas.",
    "distractorAnalysis": [
      "Está incorreta: o hidroxilo caracteriza os álcoois e os fenóis.",
      "Está incorreta: o carboxilo caracteriza os ácidos carboxílicos.",
      "Está incorreta: o grupo –NH<sub>2</sub> caracteriza as aminas."
    ],
    "nursingApplication": "Tanto a glicose como os corpos cetónicos avaliados nos utentes com diabetes envolvem compostos com grupo carbonilo."
  },
  {
    "id": 11164,
    "topicId": 11,
    "question": "Qual é a terminação do nome dos aldeídos?",
    "options": [
      "-ol",
      "-al",
      "-ona",
      "-oico"
    ],
    "correctIndex": 1,
    "explanation": "Os aldeídos têm nomes terminados em -al: metanal, etanal, propanal.",
    "distractorAnalysis": [
      "Está incorreta: a terminação -ol é a dos álcoois, como o etanol.",
      "Está incorreta: a terminação -ona é a das cetonas, como a propanona.",
      "Está incorreta: a terminação -oico é a dos ácidos carboxílicos, como o ácido propanoico."
    ],
    "nursingApplication": "Etanol e etanal diferem numa só letra, mas são substâncias distintas: ler o nome completo do rótulo evita erros."
  },
  {
    "id": 11165,
    "topicId": 11,
    "question": "Qual é a terminação do nome das cetonas?",
    "options": [
      "-al",
      "-eno",
      "-ato",
      "-ona"
    ],
    "correctIndex": 3,
    "explanation": "As cetonas têm nomes terminados em -ona: propanona, pentan-2-ona.",
    "distractorAnalysis": [
      "Está incorreta: a terminação -al é a dos aldeídos, como o metanal.",
      "Está incorreta: a terminação -eno indica uma ligação dupla entre carbonos, nos alcenos.",
      "Está incorreta: a terminação -ato aparece nos ésteres, como o etanoato de metilo."
    ],
    "nursingApplication": "Vários corticoides e hormonas, como a progesterona, têm nomes em -ona e grupos C=O na sua estrutura."
  },
  {
    "id": 11166,
    "topicId": 11,
    "question": "Qual é o nome corrente do metanal (HCHO)?",
    "options": [
      "Formaldeído",
      "Acetaldeído",
      "Acetona",
      "Ácido acético"
    ],
    "correctIndex": 0,
    "explanation": "O metanal é o aldeído mais simples, com um só carbono. Dissolvido em água, forma o formol.",
    "distractorAnalysis": [
      "Está incorreta: acetaldeído é o nome corrente do etanal.",
      "Está incorreta: acetona é o nome corrente da propanona.",
      "Está incorreta: o ácido acético é um ácido carboxílico, com dois carbonos."
    ],
    "nursingApplication": "O formaldeído é irritante e cancerígeno, pelo que os frascos com formol se manuseiam fechados, com luvas e boa ventilação."
  },
  {
    "id": 11167,
    "topicId": 11,
    "question": "Para que é usado o formol nos serviços de saúde?",
    "options": [
      "Para desinfetar a pele antes de uma injeção.",
      "Para limpar feridas abertas com pus.",
      "Para conservar peças de tecido para análise.",
      "Para diluir medicamentos injetáveis."
    ],
    "correctIndex": 2,
    "explanation": "O formol é uma solução de formaldeído em água. Fixa as proteínas dos tecidos e impede a sua decomposição, o que permite observá-los ao microscópio.",
    "distractorAnalysis": [
      "Está incorreta: o formol é irritante e tóxico; na pele usam-se antisséticos próprios, como o etanol a 70 %.",
      "Está incorreta: o formol lesa os tecidos vivos e não se aplica em feridas.",
      "Está incorreta: o formol é tóxico; para diluir usam-se, por exemplo, soro fisiológico ou água para injetáveis."
    ],
    "nursingApplication": "O frasco com a biópsia deve seguir identificado e com a peça coberta pela solução fixadora."
  },
  {
    "id": 11168,
    "topicId": 11,
    "question": "Que substância tóxica se forma quando o fígado metaboliza o etanol?",
    "options": [
      "Formaldeído",
      "Acetaldeído",
      "Acetona",
      "Ácido láctico"
    ],
    "correctIndex": 1,
    "explanation": "O etanol é transformado em acetaldeído (etanal), um aldeído tóxico, e depois em acetato.",
    "distractorAnalysis": [
      "Está incorreta: o formaldeído forma-se a partir do metanol, e não do etanol.",
      "Está incorreta: a acetona é um corpo cetónico, formado a partir dos ácidos gordos.",
      "Está incorreta: o ácido láctico forma-se a partir da glicose, quando falta oxigénio."
    ],
    "nursingApplication": "O acetaldeído contribui para o rubor, as náuseas e a dor de cabeça que algumas pessoas sentem depois de beber."
  },
  {
    "id": 11169,
    "topicId": 11,
    "question": "Qual dos compostos é um aldeído?",
    "options": [
      "CH<sub>3</sub>–CO–CH<sub>3</sub>",
      "CH<sub>3</sub>–CH<sub>2</sub>–COOH",
      "CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–OH",
      "CH<sub>3</sub>–CH<sub>2</sub>–CHO"
    ],
    "correctIndex": 3,
    "explanation": "O grupo –CHO, na ponta da cadeia, identifica um aldeído. O composto é o propanal.",
    "distractorAnalysis": [
      "Está incorreta: o C=O está entre dois carbonos: é uma cetona.",
      "Está incorreta: o grupo –COOH é o dos ácidos carboxílicos.",
      "Está incorreta: o grupo –OH em carbono saturado é o dos álcoois."
    ],
    "nursingApplication": "Reconhecer o grupo –CHO ajuda a perceber porque o glutaraldeído e o formaldeído têm riscos semelhantes para quem os manuseia."
  },
  {
    "id": 11170,
    "topicId": 11,
    "question": "Qual é o nome do composto CH<sub>3</sub>–CO–CH<sub>3</sub>?",
    "options": [
      "Propanal",
      "Propanol",
      "Propanona",
      "Ácido propanoico"
    ],
    "correctIndex": 2,
    "explanation": "São três carbonos (propan-) com um C=O no carbono do meio (-ona). O nome corrente é acetona.",
    "distractorAnalysis": [
      "Está incorreta: no propanal o C=O está na extremidade da cadeia.",
      "Está incorreta: no propanol há um grupo –OH, e não um C=O.",
      "Está incorreta: o ácido propanoico tem um grupo –COOH na extremidade."
    ],
    "nursingApplication": "O hálito com cheiro a fruta, por eliminação de acetona, pode surgir na cetoacidose diabética."
  },
  {
    "id": 11171,
    "topicId": 11,
    "question": "O que indica o número 2 no nome pentan-2-ona?",
    "options": [
      "O número de grupos C=O na molécula.",
      "A posição do grupo C=O na cadeia.",
      "O número de carbonos da cadeia.",
      "O número de ligações de cada carbono."
    ],
    "correctIndex": 1,
    "explanation": "Pent- indica cinco carbonos, -ona indica uma cetona e o 2 indica que o C=O está no segundo carbono.",
    "distractorAnalysis": [
      "Está incorreta: dois grupos C=O indicam-se com «diona».",
      "Está incorreta: o número de carbonos é dado pelo prefixo pent-, que significa cinco.",
      "Está incorreta: o carbono mantém quatro ligações, e isso não se indica no nome."
    ],
    "nursingApplication": "Nos fármacos, números e letras no nome indicam posições precisas na molécula, e por isso não devem ser omitidos."
  },
  {
    "id": 11172,
    "topicId": 11,
    "question": "O propanal e a propanona têm três carbonos e um grupo C=O. O que os distingue?",
    "options": [
      "A posição do grupo C=O na cadeia.",
      "O número de átomos de oxigénio.",
      "A presença de um grupo –OH.",
      "O tipo de elementos que os formam."
    ],
    "correctIndex": 0,
    "explanation": "No propanal o C=O está na extremidade (aldeído). Na propanona está no carbono do meio (cetona). Têm a mesma fórmula molecular, C<sub>3</sub>H<sub>6</sub>O.",
    "distractorAnalysis": [
      "Está incorreta: ambos têm um só átomo de oxigénio.",
      "Está incorreta: nenhum dos dois tem grupo –OH.",
      "Está incorreta: ambos são formados por C, H e O."
    ],
    "nursingApplication": "Pequenas mudanças na posição de um grupo alteram o efeito de uma molécula, um princípio importante na ação dos fármacos."
  },
  {
    "id": 11173,
    "topicId": 11,
    "question": "Em que situação aumenta a produção de corpos cetónicos pelo fígado?",
    "options": [
      "Quando há excesso de insulina no sangue.",
      "Quando há falta de insulina.",
      "Logo após uma refeição rica em açúcar.",
      "Quando há excesso de água no organismo."
    ],
    "correctIndex": 1,
    "explanation": "No jejum prolongado ou na falta de insulina, o organismo usa mais ácidos gordos. O fígado transforma parte deles em corpos cetónicos, que servem de energia.",
    "distractorAnalysis": [
      "Está incorreta: a insulina trava a produção de corpos cetónicos.",
      "Está incorreta: nessa altura há glicose e insulina, e a produção de corpos cetónicos é baixa.",
      "Está incorreta: a quantidade de água não é o estímulo para a sua produção."
    ],
    "nursingApplication": "Num utente com diabetes tipo 1, hiperglicemia, náuseas e dor abdominal, deve avaliar-se a presença de corpos cetónicos."
  },
  {
    "id": 11174,
    "topicId": 11,
    "question": "Qual dos grupos inclui apenas corpos cetónicos?",
    "options": [
      "Acetona, glicose e glicerol",
      "Acetoacetato, lactato e colesterol",
      "β-hidroxibutirato, ureia e insulina",
      "Acetoacetato, β-hidroxibutirato e acetona"
    ],
    "correctIndex": 3,
    "explanation": "O fígado produz os três corpos cetónicos a partir de ácidos gordos quando falta insulina ou glicose disponível.",
    "distractorAnalysis": [
      "Está incorreta: a glicose é um glícido e o glicerol é um álcool; só a acetona é um corpo cetónico.",
      "Está incorreta: o lactato vem da glicose e o colesterol é um lípido; só o acetoacetato é um corpo cetónico.",
      "Está incorreta: a ureia resulta da degradação das proteínas e a insulina é uma hormona proteica."
    ],
    "nursingApplication": "Um jejum prolongado também pode fazer aparecer corpos cetónicos na urina, mesmo sem diabetes."
  },
  {
    "id": 11175,
    "topicId": 11,
    "question": "Que grupo funcional dá o nome aos corpos cetónicos?",
    "options": [
      "O grupo C=O entre dois carbonos.",
      "O grupo –NH<sub>2</sub>.",
      "O grupo –OH ligado a um anel aromático.",
      "O grupo C=O na ponta da cadeia."
    ],
    "correctIndex": 0,
    "explanation": "O nome vem da acetona e do acetoacetato, que têm um C=O de cetona. O β-hidroxibutirato faz parte do grupo, embora em rigor não seja uma cetona.",
    "distractorAnalysis": [
      "Está incorreta: os corpos cetónicos não são aminas.",
      "Está incorreta: os corpos cetónicos não têm anel aromático.",
      "Está incorreta: com o C=O na ponta seriam aldeídos; o nome vem das cetonas."
    ],
    "nursingApplication": "As tiras de urina detetam sobretudo o acetoacetato; a medição no sangue deteta o β-hidroxibutirato."
  },
  {
    "id": 11176,
    "topicId": 11,
    "question": "Um composto tem a fórmula CH<sub>3</sub>–CH<sub>2</sub>–CO–CH<sub>2</sub>–CH<sub>3</sub>. A que família pertence?",
    "options": [
      "Aldeídos",
      "Éteres",
      "Cetonas",
      "Ésteres"
    ],
    "correctIndex": 2,
    "explanation": "O C=O está no carbono 3, entre dois carbonos: é uma cetona, a pentan-3-ona.",
    "distractorAnalysis": [
      "Está incorreta: num aldeído o C=O estaria na extremidade, com um hidrogénio ligado.",
      "Está incorreta: num éter haveria um oxigénio entre dois carbonos, sem ligação dupla.",
      "Está incorreta: num éster haveria um segundo oxigénio ligado ao carbono do C=O."
    ],
    "nursingApplication": "A mesma leitura de fórmulas permite reconhecer grupos C=O na estrutura da cortisona."
  },
  {
    "id": 11177,
    "topicId": 11,
    "question": "Quantos carbonos tem, no mínimo, uma cetona?",
    "options": [
      "Um",
      "Três",
      "Dois",
      "Quatro"
    ],
    "correctIndex": 1,
    "explanation": "O C=O das cetonas tem de estar entre dois carbonos. A cadeia mais curta possível é CH<sub>3</sub>–CO–CH<sub>3</sub>, a propanona.",
    "distractorAnalysis": [
      "Está incorreta: com um só carbono, o C=O liga-se a hidrogénios: é o metanal, um aldeído.",
      "Está incorreta: com dois carbonos, o C=O fica na extremidade: é o etanal, um aldeído.",
      "Está incorreta: a propanona, com três carbonos, já é uma cetona."
    ],
    "nursingApplication": "Sendo pequena e volátil, a acetona passa para o ar expirado e pode notar-se no hálito do utente em cetoacidose."
  },
  {
    "id": 11178,
    "topicId": 11,
    "question": "Qual é a correspondência correta entre nome e fórmula?",
    "options": [
      "Etanal: CH<sub>3</sub>–CHO",
      "Metanal: CH<sub>3</sub>–OH",
      "Propanona: CH<sub>3</sub>–CH<sub>2</sub>–CHO",
      "Etanal: CH<sub>3</sub>–CH<sub>2</sub>–OH"
    ],
    "correctIndex": 0,
    "explanation": "O etanal (acetaldeído) tem dois carbonos e o grupo –CHO na ponta: CH<sub>3</sub>–CHO.",
    "distractorAnalysis": [
      "Está incorreta: esta fórmula é a do metanol, um álcool.",
      "Está incorreta: esta fórmula é a do propanal, um aldeído.",
      "Está incorreta: esta fórmula é a do etanol, um álcool."
    ],
    "nursingApplication": "O etanal formado a partir do álcool é depois transformado em acetato, e quem tem essa enzima pouco ativa tolera pior as bebidas alcoólicas."
  },
  {
    "id": 11179,
    "topicId": 11,
    "question": "De que é formado o grupo carboxilo (–COOH)?",
    "options": [
      "De um C=O e um –OH em carbonos diferentes.",
      "De um C=O e um –NH<sub>2</sub> no mesmo carbono.",
      "De um C=O e um –OH no mesmo carbono.",
      "De dois grupos –OH no mesmo carbono."
    ],
    "correctIndex": 2,
    "explanation": "O carbono do carboxilo tem uma ligação dupla a um oxigénio (carbonilo) e uma simples a um –OH (hidroxilo).",
    "distractorAnalysis": [
      "Está incorreta: se estiverem em carbonos separados, há dois grupos distintos: carbonilo e hidroxilo.",
      "Está incorreta: essa combinação existe nas amidas, e não nos ácidos carboxílicos.",
      "Está incorreta: falta a ligação dupla C=O, que faz parte do carboxilo."
    ],
    "nursingApplication": "Muitos anti-inflamatórios, como o ibuprofeno, têm um grupo carboxilo na molécula."
  },
  {
    "id": 11180,
    "topicId": 11,
    "question": "Porque se comportam os ácidos carboxílicos como ácidos?",
    "options": [
      "O grupo –COOH pode captar H<sup>+</sup>.",
      "A cadeia de carbonos liberta oxigénio.",
      "A cadeia de carbonos liberta OH<sup>−</sup>.",
      "O grupo –COOH pode libertar H<sup>+</sup>."
    ],
    "correctIndex": 3,
    "explanation": "Em água, –COOH pode perder um H<sup>+</sup> e transformar-se em –COO<sup>−</sup>. Quanto mais H<sup>+</sup> livre, menor o pH.",
    "distractorAnalysis": [
      "Está incorreta: captar H<sup>+</sup> é próprio das bases, como as aminas.",
      "Está incorreta: a acidez não resulta da libertação de oxigénio.",
      "Está incorreta: libertar OH<sup>−</sup> tornaria a solução básica, e não ácida."
    ],
    "nursingApplication": "A acumulação de ácidos, como o ácido láctico, faz descer o pH do sangue, avaliado na gasometria arterial."
  },
  {
    "id": 11181,
    "topicId": 11,
    "question": "Qual é o nome do composto CH<sub>3</sub>–CH<sub>2</sub>–COOH?",
    "options": [
      "Ácido etanoico",
      "Propanal",
      "Ácido propanoico",
      "Propan-1-ol"
    ],
    "correctIndex": 2,
    "explanation": "São três carbonos, contando o do grupo –COOH (propan-), com a terminação -oico dos ácidos carboxílicos.",
    "distractorAnalysis": [
      "Está incorreta: o ácido etanoico tem dois carbonos; aqui há três, contando o do –COOH.",
      "Está incorreta: o propanal tem um grupo –CHO, e não –COOH.",
      "Está incorreta: o propan-1-ol tem um grupo –OH, sem C=O."
    ],
    "nursingApplication": "O intestino contém ácidos deste tipo, de cadeia curta, produzidos pelas bactérias a partir das fibras da alimentação."
  },
  {
    "id": 11182,
    "topicId": 11,
    "question": "Quantos carbonos tem o ácido butanoico?",
    "options": [
      "Quatro, incluindo o do grupo –COOH.",
      "Cinco, sem contar o do grupo –COOH.",
      "Três, incluindo o do grupo –COOH.",
      "Dois, sem contar o do grupo –COOH."
    ],
    "correctIndex": 0,
    "explanation": "But- indica quatro carbonos, e o do grupo –COOH é o carbono 1: CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–COOH.",
    "distractorAnalysis": [
      "Está incorreta: o prefixo but- já inclui o carbono do carboxilo, num total de quatro.",
      "Está incorreta: três carbonos correspondem ao ácido propanoico.",
      "Está incorreta: o prefixo but- indica quatro carbonos, e o do carboxilo também conta."
    ],
    "nursingApplication": "O butirato, formado pelas bactérias intestinais a partir da fibra, é uma fonte de energia para as células do cólon."
  },
  {
    "id": 11183,
    "topicId": 11,
    "question": "Que ácido carboxílico existe no vinagre?",
    "options": [
      "Ácido láctico",
      "Ácido acético",
      "Ácido butanoico",
      "Ácido clorídrico"
    ],
    "correctIndex": 1,
    "explanation": "O vinagre é uma solução diluída de ácido acético (ácido etanoico), CH<sub>3</sub>–COOH.",
    "distractorAnalysis": [
      "Está incorreta: o ácido láctico existe no iogurte e forma-se nos músculos.",
      "Está incorreta: o ácido butanoico está associado ao cheiro da manteiga rançosa.",
      "Está incorreta: o ácido clorídrico é inorgânico e existe no suco gástrico."
    ],
    "nursingApplication": "Comprimidos de aspirina com cheiro a vinagre degradaram-se, com libertação de ácido acético, e devem ser rejeitados."
  },
  {
    "id": 11184,
    "topicId": 11,
    "question": "O ácido láctico tem a fórmula CH<sub>3</sub>–CH(OH)–COOH. Que grupos funcionais possui?",
    "options": [
      "Hidroxilo e amina",
      "Amina e carboxilo",
      "Dois grupos carboxilo",
      "Hidroxilo e carboxilo"
    ],
    "correctIndex": 3,
    "explanation": "O –OH do carbono central é um hidroxilo e o –COOH é um carboxilo.",
    "distractorAnalysis": [
      "Está incorreta: não há azoto na fórmula; o segundo grupo é o –COOH.",
      "Está incorreta: essa é a combinação dos aminoácidos, e aqui não há azoto.",
      "Está incorreta: há um só –COOH; o outro grupo é um –OH."
    ],
    "nursingApplication": "O Lactato de Ringer contém lactato, a forma que o ácido láctico assume ao perder um H<sup>+</sup>."
  },
  {
    "id": 11185,
    "topicId": 11,
    "question": "Com pouco oxigénio, as células degradam a glicose até ácido láctico. Em que situação se espera que ele se acumule?",
    "options": [
      "Quando há excesso de oxigénio nos tecidos.",
      "No choque, em que chega pouco sangue aos tecidos.",
      "Quando se bebe leite em excesso.",
      "Quando a glicemia desce muito."
    ],
    "correctIndex": 1,
    "explanation": "Com pouco oxigénio, as células obtêm energia da glicose formando ácido láctico. Em grande quantidade, acidifica o sangue: acidose láctica.",
    "distractorAnalysis": [
      "Está incorreta: com oxigénio suficiente, as células degradam a glicose por completo e formam menos ácido láctico.",
      "Está incorreta: o leite contém lactose, um açúcar, que não causa acidose láctica.",
      "Está incorreta: a hipoglicemia reduz a glicose disponível, que é a origem do ácido láctico."
    ],
    "nursingApplication": "No choque, o lactato do sangue elevado é um sinal de que os tecidos não recebem oxigénio suficiente."
  },
  {
    "id": 11186,
    "topicId": 11,
    "question": "Um éster forma-se pela reação entre que duas substâncias?",
    "options": [
      "Um aldeído e uma cetona.",
      "Dois hidrocarbonetos.",
      "Uma amina e água.",
      "Um ácido carboxílico e um álcool."
    ],
    "correctIndex": 3,
    "explanation": "Ácido carboxílico + álcool ⇌ éster + água. A reação é reversível: com água, o éster pode voltar a originar o ácido e o álcool.",
    "distractorAnalysis": [
      "Está incorreta: faltam o grupo –COOH do ácido e o –OH do álcool, que reagem para formar o éster.",
      "Está incorreta: os hidrocarbonetos não têm oxigénio, necessário ao grupo éster.",
      "Está incorreta: a amina tem azoto, e o éster não contém esse elemento no seu grupo."
    ],
    "nursingApplication": "Guardar a aspirina em local seco evita que a humidade quebre o seu grupo éster e degrade o comprimido."
  },
  {
    "id": 11187,
    "topicId": 11,
    "question": "Na formação de um éster, que molécula pequena se liberta?",
    "options": [
      "Água",
      "Oxigénio",
      "Dióxido de carbono",
      "Amoníaco"
    ],
    "correctIndex": 0,
    "explanation": "Um grupo –OH do ácido e um H do álcool unem-se e formam H<sub>2</sub>O. O que resta das duas moléculas fica ligado por um grupo éster.",
    "distractorAnalysis": [
      "Está incorreta: não se liberta O<sub>2</sub>; os átomos do grupo –OH de um e do H do outro formam água.",
      "Está incorreta: o carbono do carboxilo fica no éster, e não se liberta CO<sub>2</sub>.",
      "Está incorreta: não há azoto nos reagentes, um ácido e um álcool."
    ],
    "nursingApplication": "Durante a digestão ocorre o inverso: as lipases usam água para quebrar os ésteres das gorduras."
  },
  {
    "id": 11188,
    "topicId": 11,
    "question": "O composto CH<sub>3</sub>–COO–CH<sub>3</sub> pertence a que família?",
    "options": [
      "Éteres",
      "Cetonas",
      "Ésteres",
      "Ácidos carboxílicos"
    ],
    "correctIndex": 2,
    "explanation": "O grupo –COO– entre dois radicais de carbono identifica um éster. O composto é o etanoato de metilo.",
    "distractorAnalysis": [
      "Está incorreta: num éter não existe o grupo C=O junto do oxigénio.",
      "Está incorreta: numa cetona o C=O está ligado a dois carbonos; aqui está ligado a um carbono e a um oxigénio.",
      "Está incorreta: num ácido há um –OH no grupo; aqui o oxigénio está ligado a um –CH<sub>3</sub>."
    ],
    "nursingApplication": "Vários fármacos são ésteres, e o organismo pode quebrá-los com a ajuda de enzimas do sangue e do fígado."
  },
  {
    "id": 11189,
    "topicId": 11,
    "question": "O que é um triglicérido?",
    "options": [
      "Três moléculas de glicerol ligadas a um ácido gordo.",
      "Glicose ligada a três ácidos gordos.",
      "Três aminoácidos ligados entre si.",
      "Glicerol ligado a três ácidos gordos."
    ],
    "correctIndex": 3,
    "explanation": "Cada –OH do glicerol une-se ao –COOH de um ácido gordo. Formam-se três ligações éster.",
    "distractorAnalysis": [
      "Está incorreta: as quantidades estão trocadas: há um glicerol e três ácidos gordos.",
      "Está incorreta: a molécula central é o glicerol, e não a glicose.",
      "Está incorreta: três aminoácidos ligados formam um tripéptido."
    ],
    "nursingApplication": "Os triglicéridos do sangue medem-se no perfil lipídico, e valores muito altos aumentam o risco de pancreatite."
  },
  {
    "id": 11190,
    "topicId": 11,
    "question": "Quantas moléculas de água se libertam ao formar um triglicérido a partir de glicerol e ácidos gordos?",
    "options": [
      "Três",
      "Uma",
      "Duas",
      "Nenhuma"
    ],
    "correctIndex": 0,
    "explanation": "Cada ligação éster formada liberta uma molécula de água. Três ácidos gordos dão três ésteres e três moléculas de água.",
    "solution": [
      "Dados: 1 glicerol e 3 ácidos gordos",
      "Fórmula: n.º de H<sub>2</sub>O = n.º de ligações éster formadas",
      "Substituição: 3 × 1",
      "Resultado: três"
    ],
    "distractorAnalysis": [
      "Está incorreta: liberta-se uma por cada ligação éster, e formam-se três.",
      "Está incorreta: seria o resultado de ligar apenas dois ácidos gordos ao glicerol.",
      "Está incorreta: a formação de cada éster liberta uma molécula de água."
    ],
    "nursingApplication": "Na digestão, as lipases fazem o processo inverso, e a sua falta, como na pancreatite crónica, provoca fezes com gordura."
  },
  {
    "id": 11191,
    "topicId": 11,
    "question": "A aspirina (ácido acetilsalicílico) tem que dois grupos funcionais ligados ao anel aromático?",
    "options": [
      "Éter e amina",
      "Aldeído e cetona",
      "Éster e ácido carboxílico",
      "Álcool e amina"
    ],
    "correctIndex": 2,
    "explanation": "O nome dá a pista: «ácido» corresponde ao –COOH e «acetil» à parte ligada por um grupo éster.",
    "distractorAnalysis": [
      "Está incorreta: a aspirina não tem azoto, e o seu oxigénio junto ao C=O forma um éster, e não um éter.",
      "Está incorreta: os grupos C=O da aspirina pertencem a um éster e a um –COOH.",
      "Está incorreta: a aspirina não tem –OH de álcool nem –NH<sub>2</sub>."
    ],
    "nursingApplication": "Por irritar o estômago e reduzir a ação das plaquetas, a aspirina obriga a vigiar sinais de hemorragia."
  },
  {
    "id": 11192,
    "topicId": 11,
    "question": "De que molécula derivam as aminas?",
    "options": [
      "Da água (H<sub>2</sub>O)",
      "Do amoníaco (NH<sub>3</sub>)",
      "Do metano (CH<sub>4</sub>)",
      "Do dióxido de carbono (CO<sub>2</sub>)"
    ],
    "correctIndex": 1,
    "explanation": "As aminas resultam de trocar um ou mais hidrogénios do NH<sub>3</sub> por radicais de carbono. Por exemplo, CH<sub>3</sub>–NH<sub>2</sub>, a metilamina.",
    "distractorAnalysis": [
      "Está incorreta: a água não tem azoto, elemento essencial das aminas.",
      "Está incorreta: o metano é a base dos alcanos e não tem azoto.",
      "Está incorreta: o CO<sub>2</sub> é inorgânico e não tem azoto."
    ],
    "nursingApplication": "Dopamina, adrenalina e histamina são aminas com funções importantes no organismo."
  },
  {
    "id": 11193,
    "topicId": 11,
    "question": "Porque se comportam as aminas como bases?",
    "options": [
      "O azoto pode libertar um H<sup>+</sup>.",
      "O azoto pode captar um OH<sup>−</sup>.",
      "O azoto pode libertar oxigénio.",
      "O azoto pode captar um H<sup>+</sup>."
    ],
    "correctIndex": 3,
    "explanation": "O grupo –NH<sub>2</sub> capta um H<sup>+</sup> e passa a –NH<sub>3</sub><sup>+</sup>. É o comportamento de uma base.",
    "distractorAnalysis": [
      "Está incorreta: libertar H<sup>+</sup> é próprio dos ácidos, como os carboxílicos.",
      "Está incorreta: a amina capta H<sup>+</sup>, e não OH<sup>−</sup>.",
      "Está incorreta: o grupo amina não tem oxigénio."
    ],
    "nursingApplication": "Muitos fármacos com grupo amina são apresentados como cloridratos, forma mais solúvel em água."
  },
  {
    "id": 11194,
    "topicId": 11,
    "question": "Que grupos funcionais são comuns aos aminoácidos?",
    "options": [
      "Amina e éster",
      "Amina e carboxilo",
      "Hidroxilo e aldeído",
      "Hidroxilo e éter"
    ],
    "correctIndex": 1,
    "explanation": "Os aminoácidos têm um grupo –NH<sub>2</sub> e um grupo –COOH; nos que formam as proteínas, os dois estão ligados ao mesmo carbono. Unem-se entre si para formar proteínas.",
    "distractorAnalysis": [
      "Está incorreta: o grupo éster é típico dos triglicéridos; nos aminoácidos há um –COOH.",
      "Está incorreta: esta combinação é a da glicose na forma aberta.",
      "Está incorreta: não são os grupos comuns a todos os aminoácidos."
    ],
    "nursingApplication": "Um utente com lesões por pressão precisa de ingerir proteínas suficientes, fonte de aminoácidos para a reparação dos tecidos."
  },
  {
    "id": 11195,
    "topicId": 11,
    "question": "Qual dos grupos reúne apenas aminas com função biológica?",
    "options": [
      "Dopamina, adrenalina e histamina",
      "Dopamina, glicerol e histamina",
      "Adrenalina, colesterol e dopamina",
      "Histamina, adrenalina e ácido oleico"
    ],
    "correctIndex": 0,
    "explanation": "As três moléculas têm um grupo amina e atuam como mensageiros químicos no organismo.",
    "distractorAnalysis": [
      "Está incorreta: o glicerol é um álcool, sem azoto.",
      "Está incorreta: o colesterol é um lípido com um grupo –OH, sem azoto.",
      "Está incorreta: o ácido oleico é um ácido gordo, sem azoto."
    ],
    "nursingApplication": "Na reação alérgica grave, a histamina libertada contribui para a vasodilatação, e a adrenalina é o tratamento de primeira linha."
  },
  {
    "id": 11196,
    "topicId": 11,
    "question": "A molécula de glicose, na forma de cadeia aberta, tem que grupos funcionais?",
    "options": [
      "Vários hidroxilos e uma amina",
      "Um carboxilo e uma amina",
      "Vários hidroxilos e um aldeído",
      "Três ésteres e um aldeído"
    ],
    "correctIndex": 2,
    "explanation": "A glicose tem vários –OH e, na forma aberta, um C=O de aldeído. No organismo está quase toda em forma de anel.",
    "distractorAnalysis": [
      "Está incorreta: a glicose não tem azoto.",
      "Está incorreta: são os grupos dos aminoácidos.",
      "Está incorreta: os três ésteres são característicos dos triglicéridos."
    ],
    "nursingApplication": "É a glicose do sangue que se mede na glicemia capilar, essencial na vigilância da diabetes."
  },
  {
    "id": 11197,
    "topicId": 11,
    "question": "Classifique, por ordem, os compostos CH<sub>3</sub>–CH<sub>2</sub>–OH, CH<sub>3</sub>–CHO e CH<sub>3</sub>–CH<sub>2</sub>–NH<sub>2</sub>.",
    "options": [
      "Álcool, cetona e amina",
      "Álcool, aldeído e amina",
      "Éter, aldeído e amina",
      "Álcool, aldeído e éster"
    ],
    "correctIndex": 1,
    "explanation": "–OH num carbono saturado: álcool. –CHO na extremidade: aldeído. –NH<sub>2</sub>: amina.",
    "distractorAnalysis": [
      "Está incorreta: o segundo composto tem o C=O na extremidade (–CHO), por isso é um aldeído.",
      "Está incorreta: o primeiro composto tem –OH, por isso é um álcool.",
      "Está incorreta: o terceiro composto tem –NH<sub>2</sub>, por isso é uma amina."
    ],
    "nursingApplication": "A mesma análise, grupo a grupo, permite interpretar a estrutura da adrenalina, que tem –OH e um grupo amina."
  },
  {
    "id": 11198,
    "topicId": 11,
    "question": "Que biomolécula está bem associada aos seus grupos funcionais e ao seu papel?",
    "options": [
      "Triglicéridos: três ésteres, reserva de energia.",
      "Aminoácidos: três ésteres, reserva de energia.",
      "Ácidos gordos: –NH<sub>2</sub> e –COOH, formam proteínas.",
      "Glicose: –NH<sub>2</sub> e –COOH, forma proteínas."
    ],
    "correctIndex": 0,
    "explanation": "Os triglicéridos formam-se a partir do glicerol e de três ácidos gordos, unidos por ésteres. São guardados no tecido adiposo.",
    "distractorAnalysis": [
      "Está incorreta: os aminoácidos têm –NH<sub>2</sub> e –COOH e formam proteínas.",
      "Está incorreta: os ácidos gordos têm uma cadeia longa e um –COOH, sem –NH<sub>2</sub>.",
      "Está incorreta: a glicose tem vários –OH e um C=O, e é fonte de energia."
    ],
    "nursingApplication": "Na hipertrigliceridemia recomenda-se reduzir álcool, açúcares e gorduras, e aumentar a atividade física."
  },
  {
    "id": 11199,
    "topicId": 11,
    "question": "A fórmula CH<sub>3</sub>–(CH<sub>2</sub>)14–COOH representa um ácido gordo com 16 carbonos. Como se classifica?",
    "options": [
      "Insaturado, porque o grupo –COOH tem uma ligação dupla.",
      "Insaturado, porque a cadeia tem mais de dez carbonos.",
      "Saturado, porque a cadeia só tem ligações simples.",
      "Saturado, porque o composto não tem átomos de oxigénio."
    ],
    "correctIndex": 2,
    "explanation": "Um CH<sub>3</sub>, catorze CH<sub>2</sub> e um COOH: todos os carbonos da cadeia estão unidos por ligações simples. É o ácido palmítico, um ácido gordo saturado.",
    "distractorAnalysis": [
      "Está incorreta: essa ligação dupla é entre carbono e oxigénio; a classificação faz-se pelas ligações entre carbonos.",
      "Está incorreta: o comprimento da cadeia não define a saturação.",
      "Está incorreta: é saturado, mas tem dois oxigénios no grupo –COOH, e não é essa a razão."
    ],
    "nursingApplication": "O ácido palmítico abunda no óleo de palma e nas gorduras animais, cujo consumo se deve moderar nos utentes com LDL elevado."
  },
  {
    "id": 11200,
    "topicId": 11,
    "question": "O ácido acético (CH<sub>3</sub>–COOH) reage com o etanol (CH<sub>3</sub>–CH<sub>2</sub>–OH). Além de água, que composto se forma?",
    "options": [
      "CH<sub>3</sub>–CO–CH<sub>2</sub>–CH<sub>3</sub>",
      "CH<sub>3</sub>–CH<sub>2</sub>–O–CH<sub>2</sub>–CH<sub>3</sub>",
      "CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–COOH",
      "CH<sub>3</sub>–COO–CH<sub>2</sub>–CH<sub>3</sub>"
    ],
    "correctIndex": 3,
    "explanation": "O –COOH do ácido reage com o –OH do álcool. Liberta-se água e forma-se a ligação éster (–COO–), que une as duas cadeias.",
    "distractorAnalysis": [
      "Está incorreta: é uma cetona; falta o oxigénio que, no éster, liga o C=O ao resto da cadeia.",
      "Está incorreta: é um éter; não tem o C=O que vem do ácido.",
      "Está incorreta: é um ácido; na reação, o –COOH liga-se ao álcool e deixa de estar livre."
    ],
    "nursingApplication": "A aspirina também é um éster: guardar os comprimidos ao abrigo da humidade evita que esta ligação se quebre."
  }
];
