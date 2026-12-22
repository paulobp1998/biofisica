/**
 * Conteúdo de estudo estruturado (Biofísica, Tópicos 1 a 3; Bioquímica, Tópico 1) e glossário de termos.
 *
 * - STUDY_BLOCKS: resumo teórico dividido em conceitos. Cada conceito tem fórmulas,
 *   corpo, erro comum e aplicação em enfermagem. Os conceitos são ligados às perguntas
 *   através de CONCEPT_RANGES (intervalos de IDs), sem alterar os ficheiros do banco.
 * - GLOSSARY: definições curtas pesquisáveis (Ctrl+K).
 */

const STUDY_BLOCKS = [
  // ---------------------------------------------------------------- Tópico 1
  {
    id: 't1-forca',
    topicId: 1,
    icon: '🧭',
    title: 'Força, massa e peso',
    formulas: [
      { expr: '1 N = 1 kg · m/s²', note: 'unidade SI de força' },
      { expr: 'P = m · g', note: 'peso (N) = massa (kg) × 9,8 m/s²' }
    ],
    example: 'Uma carga de 15 kg tem peso P = 15 × 9,8 = 147 N.',
    body: `
      <ul>
        <li><strong>Mecânica:</strong> estuda as relações entre os movimentos dos corpos e as forças a eles associadas.</li>
        <li><strong>Força:</strong> grandeza vetorial caracterizada por quatro elementos: módulo (intensidade), direção, sentido e ponto de aplicação. Unidade SI: newton (N).</li>
        <li><strong>Efeitos de uma força:</strong> uma força pode deformar um corpo; se a resultante não for nula, altera também o seu estado de movimento.</li>
        <li><strong>Forças colineares:</strong> com o mesmo sentido somam-se; com sentidos opostos subtraem-se.</li>
        <li><strong>Massa</strong> (kg, escalar) mede a inércia de um corpo (a sua resistência à variação do movimento) e não depende do local. O <strong>peso</strong> (N, vetor) é a força com que a Terra atrai o corpo e varia com g (na Lua é cerca de 1/6 do peso na Terra).</li>
        <li><strong>Pressão</strong> é uma grandeza escalar: p = F / A, em N/m². Em p = F / A, F é a componente da força perpendicular à superfície; a pressão não tem direção própria.</li>
      </ul>`,
    pitfall: 'Massa e peso não são a mesma grandeza: a massa mede-se em kg e o peso em N. Diz-se «carga de 15 kg», nunca «peso de 15 kg».',
    nursing: 'O dinamómetro manual mede a força de preensão do utente: o valor lido é uma força (em N; alguns aparelhos apresentam-na em kgf), com direção e sentido.'
  },
  {
    id: 't1-newton',
    topicId: 1,
    icon: '🍎',
    title: 'Leis de Newton',
    formulas: [
      { expr: '∑F = 0  ⇒  repouso ou MRU', note: '1.ª lei (inércia)' },
      { expr: 'F<sub>R</sub> = m · a', note: '2.ª lei; a = F<sub>R</sub> / m' },
      { expr: 'F<sub>AB</sub> = −F<sub>BA</sub>', note: '3.ª lei: ação e reação, em corpos diferentes' }
    ],
    example: 'Uma força resultante de 100 N sobre um carrinho de 20 kg dá a = 100 / 20 = 5 m/s².',
    body: `
      <ul>
        <li><strong>1.ª Lei (Inércia):</strong> a menos que atue uma força resultante não nula, um corpo em repouso permanece em repouso e um corpo em movimento mantém o <strong>MRU</strong> (Movimento Retilíneo e Uniforme: velocidade vetorial constante, aceleração nula). A inércia é a resistência a mudar de velocidade e a sua medida é a massa.</li>
        <li><strong>2.ª Lei (F = m · a):</strong> a aceleração é diretamente proporcional à força resultante e inversamente proporcional à massa. Com a mesma força, o corpo de maior massa acelera menos.</li>
        <li><strong>3.ª Lei (Ação-Reação):</strong> quando um corpo exerce uma força sobre outro, este exerce sobre o primeiro uma força de igual intensidade, mesma direção e sentido oposto. As duas forças atuam em corpos diferentes e, por isso, não se anulam.</li>
        <li><strong>Forças fundamentais:</strong> gravítica, eletromagnética, nuclear forte e nuclear fraca. Atrito e força normal são manifestações macroscópicas da interação eletromagnética entre as superfícies.</li>
      </ul>`,
    pitfall: 'Um corpo em MRU não precisa de força resultante para se manter em movimento. A normal N e o peso P atuam no mesmo corpo e não formam um par ação-reação.',
    nursing: 'Mobilizar um utente bariátrico exige forças maiores para vencer a inércia (m maior). Num travão brusco da ambulância, um ocupante sem cinto continua em movimento por inércia até ser parado pelo obstáculo; o cinto aplica a força de travagem sobre zonas resistentes do corpo (bacia e tórax), numa área maior e durante mais tempo do que o impacto contra o obstáculo.'
  },
  {
    id: 't1-atrito',
    topicId: 1,
    icon: '🛏️',
    title: 'Força normal, atrito e plano inclinado',
    formulas: [
      { expr: 'N = P', note: 'em plano horizontal, sem outras forças verticais' },
      { expr: 'F<sub>a</sub> ≤ μ<sub>e</sub> · N', note: 'atrito estático (máximo: μ<sub>e</sub> · N)' },
      { expr: 'F<sub>a</sub> = μ<sub>c</sub> · N', note: 'atrito cinético (em deslizamento)' },
      { expr: 'P<sub>n</sub> = P · cos θ  e  P<sub>t</sub> = P · sen θ', note: 'componentes do peso perpendicular e paralela ao plano' }
    ],
    example: 'Utente de 70 kg em plano horizontal: N = P = 70 × 9,8 = 686 N. Com μ<sub>e</sub> = 0,3, o atrito estático máximo é 0,3 × 686 ≈ 206 N.',
    body: `
      <ul>
        <li><strong>Força normal (N):</strong> força de contacto exercida pela superfície, perpendicular a ela. É a reação do apoio à ação do corpo sobre a superfície, e não a reação ao peso (esse par seria a atração do corpo sobre a Terra).</li>
        <li><strong>Atrito estático:</strong> opõe-se ao início do deslizamento e <em>adapta-se</em> à força aplicada, até ao valor máximo μ<sub>e</sub> · N. Se não houver tendência para deslizar, vale zero.</li>
        <li><strong>Atrito cinético:</strong> atua durante o deslizamento, com sentido oposto ao do movimento relativo, e vale μ<sub>c</sub> · N.</li>
        <li><strong>Plano inclinado:</strong> o peso decompõe-se numa componente perpendicular ao plano (P<sub>n</sub>, equilibrada por N) e numa componente paralela ao plano (P<sub>t</sub>). O corpo só desliza se P<sub>t</sub> exceder o atrito estático máximo.</li>
        <li><strong>Reduzir o atrito:</strong> lençóis de transferência ou folhas deslizantes diminuem o esforço ao deslocar um utente acamado.</li>
      </ul>`,
    pitfall: 'O que é maior do que o atrito cinético é o atrito estático máximo (μ<sub>e</sub> · N), e não o atrito estático em qualquer situação. P<sub>n</sub> e P<sub>t</sub> são perpendicular e paralela ao plano, não «vertical» e «horizontal».',
    nursing: 'Ao elevar a cabeceira da cama, P<sub>t</sub> tende a fazer o utente deslizar para os pés da cama, com atrito e cisalhamento na pele. O calçado antiderrapante aumenta o coeficiente de atrito estático com o piso e reduz o risco de escorregar.'
  },
  {
    id: 't1-equilibrio',
    topicId: 1,
    icon: '⚖️',
    title: 'Equilíbrio, centro de gravidade e estabilidade',
    formulas: [
      { expr: '∑F = 0  e  ∑M = 0', note: 'equilíbrio completo de um corpo extenso' },
      { expr: 'linha de gravidade dentro da base de sustentação', note: 'condição de estabilidade' }
    ],
    body: `
      <ul>
        <li><strong>Equilíbrio mecânico:</strong> um corpo extenso só está em equilíbrio quando a resultante das forças <em>e</em> a soma dos momentos são nulas.</li>
        <li><strong>Equilíbrio estável:</strong> ao ser afastado, o corpo regressa à posição inicial (esfera no fundo de uma taça). <strong>Instável:</strong> afasta-se ainda mais (caneta apoiada na ponta). <strong>Indiferente:</strong> mantém a nova posição (bola num piso plano).</li>
        <li><strong>Centro de gravidade (CG):</strong> ponto de aplicação do peso do corpo. Num adulto em pé situa-se anterior à 2.ª vértebra sagrada (S2), e nas crianças pequenas situa-se proporcionalmente mais alto (em relação à estatura), porque a cabeça é proporcionalmente maior.</li>
        <li><strong>Base de sustentação (BS):</strong> região delimitada pelos pontos de apoio no solo, incluindo o espaço entre eles.</li>
        <li><strong>Maior margem de estabilidade:</strong>
          <ul>
            <li>CG o mais baixo possível (flexão controlada dos joelhos);</li>
            <li>base de sustentação ampla (pés afastados 30 a 40 cm, à largura dos ombros);</li>
            <li>linha de gravidade (vertical que passa no CG) bem centrada dentro da base de sustentação.</li>
          </ul>
        </li>
        <li><strong>Dispositivos de apoio</strong> (andarilhos, canadianas) ampliam a base de sustentação.</li>
      </ul>`,
    pitfall: 'F<sub>R</sub> = 0 não garante equilíbrio: um binário de forças tem F<sub>R</sub> = 0 mas M<sub>R</sub> ≠ 0, e faz o corpo rodar. É preciso F<sub>R</sub> = 0 e M<sub>R</sub> = 0.',
    nursing: 'Ao mobilizar utentes, o enfermeiro afasta os pés e flete os joelhos para baixar o CG e alargar a base de sustentação, e mantém a carga junto ao corpo para que a linha de gravidade do conjunto enfermeiro + carga fique dentro da base de sustentação.'
  },
  {
    id: 't1-alavancas',
    topicId: 1,
    icon: '🦾',
    title: 'Momento de uma força e alavancas',
    formulas: [
      { expr: 'M = F · b', note: 'momento (N·m); b = braço da força' },
      { expr: 'F<sub>Potente</sub> · b<sub>Potente</sub> = F<sub>Resis.</sub> · b<sub>Resis.</sub>', note: 'equilíbrio de rotação (∑M = 0)' },
      { expr: 'VM = b<sub>Potente</sub> / b<sub>Resis.</sub>', note: 'vantagem mecânica' }
    ],
    example: 'Carga F<sub>Resis.</sub> = 10 N a b<sub>Resis.</sub> = 0,4 m do fulcro, equilibrada a b<sub>Potente</sub> = 0,1 m: F<sub>Potente</sub> = (10 × 0,4) / 0,1 = 40 N.',
    body: `
      <ul>
        <li><strong>Momento de uma força (torque):</strong> mede a capacidade de uma força provocar rotação em torno de um eixo. O <strong>braço</strong> (b) é a distância perpendicular da linha de ação da força ao eixo. Se a linha de ação passar pelo eixo, M = 0.</li>
        <li><strong>Alavanca:</strong> barra rígida que roda em torno de um <strong>fulcro</strong> (ponto de apoio), sob a ação de uma <strong>força potente</strong> F<sub>Potente</sub> (no corpo, a força muscular) e de uma <strong>força resistente</strong> F<sub>Resis.</sub> (peso do segmento ou da carga).</li>
        <li><strong>1.ª classe, interfixa</strong> (F<sub>Potente</sub> – apoio – F<sub>Resis.</sub>): o apoio fica no meio. Ex.: articulação atlanto-occipital, onde os músculos extensores da nuca equilibram a tendência de queda da cabeça para a frente.</li>
        <li><strong>2.ª classe, inter-resistente</strong> (apoio – F<sub>Resis.</sub> – F<sub>Potente</sub>): a resistência fica no meio e b<sub>Potente</sub> &gt; b<sub>Resis.</sub> (VM &gt; 1). Ex.: elevação na ponta dos pés (apoio nas cabeças dos metatarsos). É um exemplo discutível: neste modelo a resistência é a força da tíbia sobre o tálus, que é maior do que o peso, e a tensão no tendão de Aquiles ronda 2 a 2,5 vezes o peso corporal (com uma perna). Apesar de VM &gt; 1, não exige «pouco esforço».</li>
        <li><strong>3.ª classe, interpotente</strong> (apoio – F<sub>Potente</sub> – F<sub>Resis.</sub>): a potência fica no meio e b<sub>Potente</sub> &lt; b<sub>Resis.</sub> (VM &lt; 1). É a mais comum no corpo humano (bíceps a fletir o antebraço, com o cotovelo como fulcro): sacrifica força a favor da velocidade e da amplitude de movimento.</li>
      </ul>`,
    pitfall: 'O braço é a distância perpendicular da linha de ação ao fulcro, e não o comprimento do osso. Truque para as classes: a que fica «no meio» dá o nome (1.ª apoio, 2.ª resistência, 3.ª potência).',
    nursing: 'Uma carga mantida afastada do tronco aumenta o braço da resistência e cria um momento flexor sobre a coluna lombar, que os músculos extensores têm de equilibrar. Segurar o utente ou o material junto ao corpo reduz essa sobrecarga.'
  },

  // ---------------------------------------------------------------- Tópico 2
  {
    id: 't2-reologia',
    topicId: 2,
    icon: '🧪',
    title: 'Reologia: como os materiais respondem à força',
    formulas: [
      { expr: 'τ = η · γ̇', note: 'corpo viscoso: τ = tensão de corte (N/m²); η = viscosidade (N·s/m²); γ̇ = velocidade de deformação de corte (s⁻¹)' }
    ],
    body: `
      <ul>
        <li><strong>Reologia:</strong> estuda a reação dos corpos às forças deformadoras aplicadas.</li>
        <li><strong>Sólido de Euclides:</strong> modelo teórico indeformável (a distância entre partículas nunca varia).</li>
        <li><strong>Sólido de Hooke:</strong> perfeitamente elástico; a deformação é proporcional à tensão e é totalmente recuperada quando a força cessa (ex.: mola). <strong>Elasticidade</strong> é a propriedade de recuperar a forma original.</li>
        <li><strong>Corpo plástico:</strong> acima de um limiar de escoamento deforma-se de modo permanente (ex.: plasticina, argila).</li>
        <li><strong>Corpo viscoso:</strong> a velocidade de deformação é proporcional à tensão; a deformação acumula-se e não é recuperada (ex.: água, mel, plasma).</li>
        <li><strong>Corpo viscoelástico:</strong> resposta elástica e viscosa em simultâneo, dependente do tempo; dissipa energia sob a forma de calor num ciclo de carga e descarga (histerese). Ex.: cartilagem, osso, discos intervertebrais, tendões e músculos.</li>
        <li><strong>Fluência e relaxação:</strong> num corpo viscoelástico, sob carga constante a deformação aumenta com o tempo (fluência); sob deformação constante, a tensão diminui com o tempo (relaxação de tensões).</li>
        <li><strong>Corpo plastoviscoelástico:</strong> combina comportamento elástico, viscoso e plástico: recupera de deformações pequenas e breves, mas acima de um limiar crítico de tensão deforma-se de modo permanente e dependente do tempo (ex.: massa de pão).</li>
      </ul>`,
    pitfall: 'Elástico não significa «difícil de deformar»: elasticidade é recuperar a forma; a rigidez mede-se pelo módulo de Young. Um corpo plástico não recupera a forma; um viscoelástico recupera-a de forma dependente do tempo.',
    nursing: 'Os tecidos biológicos são viscoelásticos: tendões e cartilagem respondem de modo diferente a cargas rápidas e a cargas prolongadas, e por isso a mobilização e o alongamento devem ser graduais.'
  },
  {
    id: 't2-deformacoes',
    topicId: 2,
    icon: '🔩',
    title: 'As cinco deformações mecânicas',
    formulas: [],
    body: `
      <ul>
        <li><strong>1. Compressão:</strong> forças convergentes ao longo do eixo; o comprimento diminui e a secção aumenta. Ex.: fémur e corpos vertebrais a suportar o peso do corpo.</li>
        <li><strong>2. Tração:</strong> forças divergentes ao longo do eixo; o comprimento aumenta e a secção diminui. Ex.: tendão durante a contração muscular.</li>
        <li><strong>3. Flexão:</strong> forças transversais curvam a barra; o lado côncavo fica comprimido e o convexo traciona-se. No <strong>plano neutro</strong> (que passa pelo centroide da secção; a meio da espessura numa secção simétrica), a tensão normal é nula.</li>
        <li><strong>4. Cisalhamento (corte):</strong> deformação angular entre camadas paralelas por forças tangenciais de sentidos opostos.</li>
        <li><strong>5. Torção:</strong> deformação rotacional em torno do eixo longitudinal por um momento torsor; a tensão de corte é nula no eixo e máxima na periferia.</li>
      </ul>`,
    pitfall: 'Tração e compressão são ao longo do eixo; cisalhamento é paralelo às camadas. Forças divergentes = tração, forças convergentes = compressão.',
    nursing: 'Quando o utente desliza na cama com a cabeceira elevada, o atrito e o cisalhamento na interface pele-lençol deformam os tecidos e comprometem a microcirculação da pele, sendo um fator de risco para lesões por pressão.'
  },
  {
    id: 't2-hooke',
    topicId: 2,
    icon: '📏',
    title: 'Lei de Hooke e módulo de Young',
    formulas: [
      { expr: 'F = k · ΔL', note: 'lei de Hooke para uma mola (k em N/m)' },
      { expr: 'σ = F / A', note: 'tensão mecânica (N/m²)' },
      { expr: 'ε = ΔL / L₀', note: 'deformação relativa (sem unidades)' },
      { expr: 'σ = E · ε', note: 'lei de Hooke generalizada (E em N/m²)' }
    ],
    example: 'Mola com k = 200 N/m e F = 10 N: ΔL = 10 / 200 = 0,05 m (5 cm). Força de 600 N sobre 2,0 × 10⁻⁴ m²: σ = 600 / 2,0×10⁻⁴ = 3,0 × 10⁶ N/m².',
    body: `
      <ul>
        <li><strong>Lei de Hooke (1678), «Ut tensio, sic vis»:</strong> o alongamento (ΔL) é proporcional à força aplicada, até ao limite de proporcionalidade (zona linear do regime elástico).</li>
        <li><strong>k</strong> (constante elástica, em N/m) mede a rigidez de um <em>corpo</em> concreto, como uma mola: quanto maior k, menor o alongamento para a mesma força.</li>
        <li><strong>E (módulo de Young)</strong> mede a rigidez do <em>material</em>, independentemente da forma. Ordem crescente: borracha &lt; osso &lt; vidro &lt; aço.</li>
        <li><strong>Valores de referência:</strong> aço 20 × 10¹⁰ N/m²; vidro 7 × 10¹⁰ N/m²; prata 7,5 × 10¹⁰ N/m²; osso cortical (longitudinal) cerca de 2 × 10¹⁰ N/m² (cerca de dez vezes menor que o aço); borracha 0,1 a 10 × 10⁷ N/m².</li>
        <li><strong>Gráfico σ–ε:</strong> na zona linear, o declive é E. Ultrapassado o limite de proporcionalidade, a relação deixa de ser linear, mas o corpo pode ainda recuperar a forma até ao limite elástico. Acima deste fica com deformação permanente e, por fim, rompe.</li>
        <li><strong>Comparação:</strong> com a mesma tensão, o material de menor E deforma mais. Com a mesma força, uma secção menor dá tensão maior.</li>
      </ul>`,
    pitfall: 'k caracteriza um corpo concreto (em N/m) e E é uma propriedade do material (em N/m²). Ao converter: 1 cm² = 10⁻⁴ m² e 1 mm² = 10⁻⁶ m². Não esquecer de passar cm para m.',
    nursing: 'Nas próteses e fixações procura-se, quando possível, uma rigidez mais próxima da do osso, para reduzir a blindagem de tensões (as ligas de titânio, com E de cerca de 1,1 × 10¹¹ N/m², são várias vezes mais rígidas do que o osso cortical). As meias de compressão e as ligaduras elásticas funcionam no regime elástico: se forem esticadas em excesso, deixam de recuperar a forma.'
  },
  {
    id: 't2-osso',
    topicId: 2,
    icon: '🦴',
    title: 'Osso e tecidos: aplicação ao sistema osteomedular',
    formulas: [],
    body: `
      <ul>
        <li><strong>Osso, material compósito:</strong> a fase mineral (hidroxiapatite, cerca de 65% da massa seca) dá dureza e resistência à <strong>compressão</strong>; a matriz orgânica (sobretudo colagénio tipo I, cerca de 35%) dá elasticidade, tenacidade e resistência à <strong>tração</strong>.</li>
        <li><strong>Anisotropia:</strong> as propriedades do osso dependem da direção da carga: o osso cortical é mais rígido e resistente segundo o eixo longitudinal do que na direção transversal.</li>
        <li><strong>Resistência consoante o tipo de carga:</strong> o osso cortical resiste melhor à compressão longitudinal (1,3 a 2,0 × 10⁸ N/m²), menos à tração axial (0,8 a 1,35 × 10⁸ N/m²) e menos ao cisalhamento e à torção (rotura a 0,5 a 0,7 × 10⁸ N/m²). Daí as fraturas espiroidais da tíbia em torções com o pé bloqueado, cuja linha helicoidal, a cerca de 45° do eixo, é perpendicular à direção da tração máxima (a rotura inicia-se por tração).</li>
        <li><strong>Ossos longos tubulares:</strong> o osso concentra-se na periferia, onde as tensões de flexão e torção são máximas, e falta junto ao eixo central (cavidade medular), por onde passa o plano neutro e onde estas tensões são mínimas ou nulas. Obtém-se grande resistência com pouca massa.</li>
        <li><strong>Cortical vs. trabecular:</strong> o osso cortical é compacto e rígido (E cerca de 1,4 a 2,0 × 10¹⁰ N/m²); o trabecular é poroso (E aparente cerca de 1 × 10⁸ a 4 × 10⁹ N/m²) e amortece os impactos nas epífises.</li>
        <li><strong>Lei de Wolff:</strong> o osso remodela-se em resposta às solicitações mecânicas. Sem carga (ex.: acamamento prolongado) perde massa; as trabéculas orientam-se segundo as linhas de força.</li>
        <li><strong>Osteoporose e prótese de anca:</strong> a perda trabecular fragiliza o colo do fémur. Uma haste metálica muito rígida pode absorver a carga que caberia ao osso (<em>blindagem de tensões</em>), com reabsorção óssea à volta da prótese.</li>
      </ul>`,
    pitfall: 'Mineral = compressão e dureza; colagénio = tração e tenacidade. Um osso sem colagénio fica rígido mas frágil, e um osso com pouco mineral fica flexível.',
    nursing: 'No utente acamado há perda de massa óssea por ausência de carga: o levante precoce e o apoio gradual, conforme indicação clínica, estimulam o osso. Em idosos com osteoporose, uma queda da própria altura pode fraturar o colo do fémur.'
  },
  // ---------------------------------------------------------------- Tópico 3
  {
    id: 't3-viscosidade',
    topicId: 3,
    icon: '🍯',
    title: 'Líquidos, viscosidade e viscosidade do sangue',
    formulas: [
      { expr: '1 poiseuille = 10 poise', note: 'unidades de viscosidade (η)' }
    ],
    body: `
      <ul>
        <li><strong>Líquidos:</strong> não têm forma própria (tomam a forma do recipiente) e têm volume constante.</li>
        <li><strong>Hidrodinâmica</strong> (do grego <em>hydor</em>, água): estuda os líquidos em movimento; aqui, dentro de condutores cilíndricos, para a aplicar ao sistema circulatório.</li>
        <li><strong>Viscosidade (η):</strong> resistência que um fluido oferece ao seu escoamento. Resulta das forças intermoleculares entre moléculas vizinhas e varia com a temperatura e com a composição.</li>
        <li><strong>Sangue:</strong> viscosidade cerca de 3 a 4 vezes a da água. Plasma ≈ 55% e elementos figurados ≈ 45% do volume; os glóbulos vermelhos são os que mais contribuem para a viscosidade (a camada leucoplaquetária é cerca de 1%).</li>
        <li><strong>Hematócrito:</strong> percentagem do volume de sangue ocupada pelos glóbulos vermelhos. Hematócrito elevado (ou muitas plaquetas) aumenta a viscosidade; com fluxo muito lento, os glóbulos vermelhos agregam-se em «pilhas» e a viscosidade também aumenta.</li>
      </ul>`,
    pitfall: 'Viscosidade não é densidade: a viscosidade mede a resistência ao escoamento, a densidade (ρ) mede a massa por unidade de volume. Na anemia há menos glóbulos vermelhos, por isso a viscosidade diminui (não aumenta).',
    nursing: 'Na desidratação o hematócrito sobe e o sangue fica mais viscoso, o que aumenta o esforço do coração; na anemia o hematócrito desce e a viscosidade diminui.'
  },
  {
    id: 't3-regimes',
    topicId: 3,
    icon: '🌊',
    title: 'Regime laminar e regime turbulento',
    formulas: [],
    body: `
      <ul>
        <li><strong>Regime laminar:</strong> o fluido desloca-se em camadas concêntricas, sem mistura entre elas; as linhas de corrente são paralelas e não se cruzam. A camada aderente à parede tem velocidade nula e a velocidade é máxima no eixo do tubo (perfil parabólico). Gasta menos energia e é silencioso.</li>
        <li><strong>Regime turbulento:</strong> movimento desorganizado, com turbilhões que misturam as camadas; as linhas de corrente cruzam-se e as partículas passam de uma linha para outra. A velocidade é semelhante em quase toda a secção (perfil quase plano). Gasta mais energia e produz ruído.</li>
        <li><strong>Experiência de Reynolds (1883):</strong> num tubo de vidro com água, injeta-se um fio fino de corante no centro do fluxo. Com caudal baixo, o fio mantém-se contínuo (laminar); com caudal elevado, o corante dispersa-se (turbulento).</li>
        <li><strong>Favorecem a turbulência:</strong> maior velocidade, maior diâmetro, maior densidade, menor viscosidade; curvaturas, ângulos e bifurcações; parede interna áspera ou variações de calibre.</li>
      </ul>`,
    pitfall: 'No regime laminar a velocidade não é igual em toda a secção: é nula junto à parede e máxima no eixo. O perfil quase plano é característico do regime turbulento.',
    nursing: 'Como o regime turbulento gasta mais energia, o organismo repõe o regime laminar sempre que possível; uma variação de calibre, como uma placa de ateroma, favorece a turbulência local.'
  },
  {
    id: 't3-reynolds',
    topicId: 3,
    icon: '🔢',
    title: 'Número de Reynolds e caudal crítico',
    formulas: [
      { expr: 'Re = v · ρ · d / η', note: 'adimensional; v em cm/s, ρ em g/cm³, d (diâmetro) em cm, η em poise' }
    ],
    example: 'Artéria com d = 0,4 cm, ρ = 1,06 g/cm³, η = 0,04 poise e v = 20 cm/s: Re = 20 × 1,06 × 0,4 / 0,04 = 212 (laminar). Para Re = 2000: v = 2000 × 0,04 / (1,06 × 0,4) ≈ 189 cm/s.',
    body: `
      <ul>
        <li><strong>Re &lt; 2000:</strong> regime laminar. <strong>2000 &lt; Re &lt; 4000:</strong> zona de transição. <strong>Re &gt; 4000:</strong> regime turbulento.</li>
        <li>Re aumenta com a velocidade, a densidade e o diâmetro, e diminui com a viscosidade. Como é diretamente proporcional a v, ρ e d e inversamente proporcional a η, duplicar v duplica Re; reduzir η para metade também duplica Re.</li>
        <li><strong>Caudal crítico:</strong> caudal a partir do qual Re atinge o valor crítico e o regime passa de laminar a turbulento. Para o mesmo fluido, varia diretamente com o raio: quanto menor o vaso, menor o caudal crítico.</li>
      </ul>`,
    pitfall: 'Em Re entra o diâmetro (d), não o raio. Se só for dado o raio, d = 2 · R. As unidades têm de ser coerentes (c.g.s.): passar mm para cm antes de calcular.',
    nursing: 'Na anemia a viscosidade do sangue diminui, o que, para a mesma velocidade e o mesmo vaso, aumenta Re e a tendência para a turbulência.'
  },
  {
    id: 't3-circulacao',
    topicId: 3,
    icon: '🫀',
    title: 'Sistema circulatório e medição da pressão arterial',
    formulas: [],
    body: `
      <ul>
        <li><strong>Regime laminar (a regra):</strong> arteríolas, vénulas e capilares, com baixa velocidade e baixo calibre. Nos capilares, o escoamento laminar e lento favorece as trocas entre o sangue e os tecidos.</li>
        <li><strong>Turbulência mais provável:</strong> aorta, artéria pulmonar e seios de Valsalva, sobretudo durante as sístoles (alta velocidade e grande calibre).</li>
        <li><strong>Exceções:</strong> nas veias cavas (grande calibre, velocidade baixa) pode haver regime laminar; na aorta abdominal, em zonas de velocidade baixa, também. No exercício físico pode surgir turbulência transitória.</li>
        <li><strong>Controlo do caudal:</strong> sobretudo por vasoconstrição e vasodilatação (músculo liso, por ação nervosa e hormonal), sem praticamente gerar turbulência.</li>
        <li><strong>Pressão e resistência:</strong> a pressão é máxima nas artérias e diminui até às veias (onde pode ser negativa); a resistência é máxima nas arteríolas.</li>
        <li><strong>Sons de Korotkoff:</strong> com a braçadeira insuflada a artéria fica comprimida e não há fluxo; ao desinsuflar, o sangue passa na artéria parcialmente comprimida, a maior velocidade, em regime turbulento, e ouvem-se sons no estetoscópio; com a artéria livre, o fluxo volta a laminar e os sons desaparecem.</li>
      </ul>`,
    pitfall: 'Os sons de Korotkoff não surgem com a artéria totalmente ocluída (não há fluxo) nem com a artéria livre (regime laminar, silencioso): surgem quando a artéria está parcialmente comprimida.',
    nursing: 'Na medição auscultatória da pressão arterial, a desinsuflação lenta da braçadeira permite identificar o aparecimento e o desaparecimento dos sons de Korotkoff.'
  },
  {
    id: 't3-poiseuille',
    topicId: 3,
    icon: '💉',
    title: 'Caudal, lei de Poiseuille e resistência hidráulica',
    formulas: [
      { expr: 'D = V / t', note: 'caudal (débito); 1 cm³ = 1 mL' },
      { expr: 'D = π · ΔP · R⁴ / (8 · η · L)', note: 'lei de Poiseuille (regime laminar; R = raio)' },
      { expr: 'ΔP = R<sub>h</sub> · D', note: 'diferença de pressão e caudal' },
      { expr: 'R<sub>h</sub> = 8 · η · L / (π · R⁴)', note: 'resistência hidráulica (poiseuille/cm³)' }
    ],
    example: '750 mL em 5 h: D = 750 / 5 = 150 mL/h = 2,5 mL/min. Dois cateteres iguais exceto no raio (0,5 mm e 0,25 mm): o de raio duplo tem caudal 2⁴ = 16 vezes maior.',
    body: `
      <ul>
        <li><strong>Caudal (D):</strong> volume de líquido que passa numa secção do condutor por unidade de tempo.</li>
        <li><strong>Lei de Poiseuille:</strong> descreve o escoamento laminar de um fluido viscoso num tubo cilíndrico, horizontal, reto e rígido. O caudal aumenta quando a diferença de pressão aumenta, quando a viscosidade ou o comprimento diminuem e, sobretudo, quando o raio aumenta (4.ª potência).</li>
        <li><strong>Efeito do raio:</strong> raio a dobrar → caudal 16 vezes maior; raio a metade → caudal 16 vezes menor. Uma pequena constrição provoca uma grande alteração do caudal.</li>
        <li><strong>Cateteres:</strong> em gauge (G), quanto menor o número, maior o diâmetro (14G tem maior diâmetro do que 22G). Um cateter de maior raio e mais curto permite um caudal muito superior; um líquido mais viscoso (ex.: sangue) reduz o caudal.</li>
        <li><strong>Resistência hidráulica:</strong> ΔP = R<sub>h</sub> · D, com R<sub>h</sub> = 8 · η · L / (π · R⁴). Aumenta com η e L e diminui fortemente com o raio. Só é válida em regime laminar.</li>
      </ul>`,
    pitfall: 'Na lei de Poiseuille entra o raio à 4.ª potência, não o diâmetro nem R². Para comparar dois tubos, basta a razão dos raios elevada à 4.ª potência.',
    nursing: 'Para perfundir rapidamente, um cateter de maior calibre (menor número G) e mais curto permite maior caudal; a escolha segue sempre a prescrição e o protocolo da instituição.'
  },
  // ------------------------------------------------- Bioquímica, Tópico 1
  {
    id: 'bq1-celula',
    topicId: 11,
    icon: '🦠',
    title: 'A célula: procariontes e eucariontes',
    formulas: [
      { expr: '1 mm = 1000 µm', note: 'conversão usada nas dimensões celulares' },
      { expr: '≈ 1–10 µm', note: 'célula procariótica' },
      { expr: '≈ 10–100 µm', note: 'célula eucariótica' }
    ],
    body: `
      <ul>
        <li><strong>Célula:</strong> unidade básica da vida. As menores células são bactérias, com cerca de 0,2–0,3 µm.</li>
        <li><strong>Procariontes</strong> (bactérias): estrutura simples, sem núcleo e sem organelos membranares. O ADN é geralmente circular e está livre no citoplasma.</li>
        <li><strong>Eucariontes</strong> (células humanas, fungos, plantas): estrutura complexa, com ADN linear dentro do núcleo, delimitado pela membrana nuclear, e com organelos membranares, como as mitocôndrias.</li>
        <li><strong>O que têm em comum:</strong> membrana celular, citoplasma, ADN e ribossomas.</li>
        <li><strong>Níveis de organização:</strong> átomo → molécula → célula → tecido → órgão → sistema → organismo.</li>
      </ul>`,
    pitfall: 'Os procariontes têm material genético. O que lhes falta é o núcleo que o separa do citoplasma.',
    nursing: 'Muitos antibióticos atuam em estruturas próprias das bactérias, o que permite atingi-las com menor dano para as células do utente.'
  },
  {
    id: 'bq1-metabolismo',
    topicId: 11,
    icon: '🔥',
    title: 'Bioquímica e metabolismo',
    formulas: [
      { expr: 'Catabolismo', note: 'moléculas complexas → simples; liberta energia' },
      { expr: 'Anabolismo', note: 'moléculas simples → complexas; consome energia' }
    ],
    example: 'Degradar glicogénio em glicose é catabolismo; unir aminoácidos para formar uma proteína é anabolismo.',
    body: `
      <ul>
        <li><strong>Bioquímica:</strong> estudo das reações químicas que ocorrem nos organismos vivos.</li>
        <li><strong>Catabolismo:</strong> degradação de substâncias, como as dos alimentos, para obter energia.</li>
        <li><strong>Anabolismo:</strong> biossíntese dos compostos de que a célula necessita.</li>
        <li><strong>Metabolismo:</strong> conjunto das duas vias. Parte da energia do catabolismo, guardada no ATP, é usada no anabolismo.</li>
        <li><strong>Três ramos:</strong> a bioquímica <em>estrutural</em> estuda a estrutura química e a forma tridimensional das biomoléculas; a <em>funcional</em>, a sua função na célula; a <em>bioenergética</em>, o fluxo de energia nas células vivas.</li>
      </ul>`,
    pitfall: 'Anabolismo e catabolismo ocorrem ao mesmo tempo na célula. O que varia é qual dos dois predomina.',
    nursing: 'Num utente com uma queimadura extensa ou uma infeção grave predomina o catabolismo, pelo que se vigiam o peso e a ingestão alimentar.'
  },
  {
    id: 'bq1-insulina',
    topicId: 11,
    icon: '🩸',
    title: 'Insulina e ligações clínicas',
    formulas: [
      { expr: '21 + 30 = 51', note: 'aminoácidos da cadeia A + cadeia B da insulina' },
      { expr: 'Recetor → sinal → GLUT4 → glicose entra', note: 'sequência da ação da insulina' }
    ],
    body: `
      <ul>
        <li><strong>Insulina:</strong> hormona formada por 51 aminoácidos em duas cadeias. Baixa a glicemia.</li>
        <li><strong>Mecanismo de ação:</strong> 1) a insulina liga-se ao recetor na superfície da célula; 2) o recetor envia um sinal para o interior e as vesículas com GLUT4 deslocam-se para a membrana; 3) a glicose entra pelos transportadores GLUT4.</li>
        <li><strong>Destino da glicose:</strong> produção de energia (ATP) ou reserva sob a forma de glicogénio.</li>
        <li><strong>Sem insulina ou com resistência à insulina:</strong> entra menos glicose nas células que dependem dela e a glicemia sobe (hiperglicemia). Algumas células captam glicose sem insulina.</li>
        <li><strong>Outras ligações clínicas:</strong> aterosclerose (excesso de colesterol LDL); anemia (hemoglobina diminuída, com fadiga e palidez); anemia falciforme (hemoglobina S, com um aminoácido trocado, eritrócitos em foice e crises dolorosas); trissomia 21 (um cromossoma 21 a mais, visível no cariótipo).</li>
      </ul>`,
    pitfall: 'A insulina não entra na célula com a glicose nem a transporta. Liga-se ao recetor, na superfície, e é o GLUT4 que deixa passar a glicose.',
    nursing: 'Antes de administrar insulina rápida confirmam-se a glicemia capilar e a refeição, para prevenir a hipoglicemia.'
  },
  {
    id: 'bq1-bioelementos',
    topicId: 11,
    icon: '🧂',
    title: 'Bioelementos',
    formulas: [
      { expr: 'Primários: C, H, O, N, P, S', note: 'no conjunto, mais de 95 % da massa' },
      { expr: 'Secundários: Na, K, Ca, Cl, Mg', note: '0,1 a 4 %' },
      { expr: 'Oligoelementos: Fe, I, Zn, Cu, F', note: 'menos de 0,1 %' }
    ],
    body: `
      <ul>
        <li><strong>Bioelementos:</strong> elementos químicos que constituem os seres vivos, agrupados pela proporção em que existem.</li>
        <li><strong>Primários:</strong> carbono, hidrogénio, oxigénio, azoto, fósforo e enxofre. Formam as biomoléculas.</li>
        <li><strong>Secundários:</strong> sódio, potássio, cálcio, cloro e magnésio. Surgem muitas vezes como iões, com funções no equilíbrio de líquidos, na condução nervosa, na contração muscular e na constituição do osso (cálcio).</li>
        <li><strong>Oligoelementos:</strong> ferro, iodo, zinco, cobre e flúor. O ferro faz parte da hemoglobina e o iodo das hormonas da tiroide.</li>
      </ul>`,
    pitfall: 'Pouca quantidade não significa pouca importância: a falta de ferro causa anemia e a falta de iodo altera a função da tiroide. O símbolo do azoto é N e o do sódio é Na.',
    nursing: 'O ionograma mede iões como o sódio e o potássio no sangue; um valor alterado de potássio pode provocar arritmias.'
  },
  {
    id: 'bq1-carbono',
    topicId: 11,
    icon: '⚫',
    title: 'O carbono e os compostos orgânicos',
    formulas: [
      { expr: 'C: 4 eletrões de valência → 4 ligações covalentes', note: 'ex.: metano, CH<sub>4</sub>' },
      { expr: 'C<sub>4</sub>H<sub>10</sub>', note: 'fórmula molecular do butano' },
      { expr: 'CH<sub>3</sub>–CH<sub>2</sub>–CH<sub>2</sub>–CH<sub>3</sub>', note: 'fórmula condensada do butano' }
    ],
    example: 'No butano, cada CH<sub>3</sub> faz 3 ligações a H e 1 a C; cada CH<sub>2</sub> faz 2 a H e 2 a C. Em ambos, o carbono soma 4 ligações.',
    body: `
      <ul>
        <li><strong>Carbono:</strong> com 4 eletrões de valência, forma 4 ligações covalentes. Liga-se a outros carbonos em cadeias lineares, ramificadas ou em anel, e a H, O, N, S, P e halogéneos (F, Cl, Br, I).</li>
        <li><strong>Compostos orgânicos:</strong> têm um esqueleto de carbono. É o caso dos glícidos, lípidos, proteínas e ácidos nucleicos. Podem também ser sintetizados em laboratório.</li>
        <li><strong>Exceções:</strong> o CO<sub>2</sub>, os carbonatos e os cianetos contêm carbono, mas são considerados inorgânicos.</li>
        <li><strong>Classificação pela cadeia:</strong> aberta ou fechada; saturada (só ligações simples entre carbonos) ou insaturada (com ligações duplas ou triplas entre carbonos). <strong>Classificação pela função:</strong> segundo o grupo funcional.</li>
        <li><strong>Representações:</strong> a fórmula molecular indica o número de átomos; a condensada mostra os grupos e a sua ordem; na de esqueleto, cada vértice e cada extremidade é um carbono e os H ligados a C não se desenham.</li>
      </ul>`,
    pitfall: 'Ter carbono não basta para ser orgânico (o CO<sub>2</sub> é inorgânico), e «orgânico» em química não quer dizer «natural».',
    nursing: 'Quase todos os fármacos são compostos orgânicos, e a sua estrutura influencia a solubilidade, a ação e os efeitos adversos.'
  },
  {
    id: 'bq1-hidrocarbonetos',
    topicId: 11,
    icon: '⛽',
    title: 'Hidrocarbonetos: alcanos, alcenos e alcinos',
    formulas: [
      { expr: 'C<sub>n</sub>H<sub>2n+2</sub>', note: 'alcanos de cadeia aberta, sufixo -ano' },
      { expr: 'C<sub>n</sub>H<sub>2n</sub>', note: 'alcenos com uma ligação dupla, sufixo -eno' },
      { expr: 'C<sub>n</sub>H<sub>2n−2</sub>', note: 'alcinos com uma ligação tripla, sufixo -ino' }
    ],
    example: 'Com 3 carbonos: propano C<sub>3</sub>H<sub>8</sub>, propeno C<sub>3</sub>H<sub>6</sub> e propino C<sub>3</sub>H<sub>4</sub>.',
    body: `
      <ul>
        <li><strong>Hidrocarbonetos:</strong> só têm carbono e hidrogénio. São apolares e, por isso, insolúveis em água.</li>
        <li><strong>Alcanos:</strong> só ligações simples (saturados). <strong>Alcenos:</strong> pelo menos uma ligação dupla C=C. <strong>Alcinos:</strong> pelo menos uma ligação tripla C≡C. Alcenos e alcinos são insaturados.</li>
        <li><strong>Cicloalcanos:</strong> cadeia fechada em anel, apenas com ligações simples.</li>
        <li><strong>Prefixos (n.º de carbonos):</strong> met (1), et (2), prop (3), but (4), pent (5), hex (6), hept (7), oct (8), non (9), dec (10).</li>
        <li><strong>Posição da ligação múltipla:</strong> indica-se com o número mais baixo possível. No pent-2-eno, a dupla começa no carbono 2.</li>
        <li><strong>Ramificações:</strong> escolhe-se a cadeia mais longa e numera-se a partir da extremidade mais próxima do radical (ex.: 2-metilpentano).</li>
      </ul>`,
    pitfall: 'Um cicloalcano com um anel tem a fórmula C<sub>n</sub>H<sub>2n</sub>, igual à de um alceno, mas é saturado: perde 2 H por fechar o anel, e não por ter uma ligação dupla.',
    nursing: 'A vaselina é uma mistura de hidrocarbonetos: por ser apolar, forma uma película que reduz a perda de água da pele.'
  },
  {
    id: 'bq1-aromaticos',
    topicId: 11,
    icon: '⬡',
    title: 'Aromáticos e hidrocarbonetos nos seres vivos',
    formulas: [
      { expr: 'C<sub>6</sub>H<sub>6</sub>', note: 'benzeno' },
      { expr: 'C<sub>6</sub>H<sub>5</sub>–', note: 'grupo fenilo (benzeno com menos um H)' }
    ],
    body: `
      <ul>
        <li><strong>Benzeno:</strong> anel plano de 6 carbonos, com eletrões deslocalizados por todo o anel. As seis ligações C–C são iguais, o que torna o anel muito estável.</li>
        <li><strong>Aminoácidos aromáticos:</strong> fenilalanina, tirosina e triptofano.</li>
        <li><strong>Ácidos gordos:</strong> têm uma longa cadeia hidrocarbonada, apolar, e um grupo –COOH, polar.</li>
        <li><strong>Saturação:</strong> os ácidos gordos saturados só têm ligações simples C–C. Os insaturados, como o ácido oleico, têm ligações duplas C=C, que nos naturais dobram em geral a cadeia e dificultam o empacotamento. As membranas e as gorduras ficam mais fluidas.</li>
        <li><strong>Anéis fundidos:</strong> o colesterol e as hormonas esteroides têm quatro anéis fundidos.</li>
      </ul>`,
    pitfall: 'Os quatro anéis do colesterol não são quatro anéis de benzeno: ter anéis não torna um composto aromático.',
    nursing: 'O azeite, rico em ácido oleico, é líquido à temperatura ambiente; a manteiga, rica em ácidos gordos saturados, é sólida. O exemplo ajuda no ensino alimentar.'
  },
  {
    id: 'bq1-alcoois',
    topicId: 11,
    icon: '🍶',
    title: 'Grupos funcionais com oxigénio: álcoois, fenóis e éteres',
    formulas: [
      { expr: 'R–OH', note: 'álcool, sufixo -ol' },
      { expr: 'C<sub>6</sub>H<sub>5</sub>–OH', note: 'fenol' },
      { expr: 'R–O–R\'', note: 'éter' }
    ],
    example: 'CH<sub>3</sub>–CH<sub>2</sub>–OH tem 2 carbonos e um –OH: é o etanol.',
    body: `
      <ul>
        <li><strong>Grupo funcional:</strong> átomo ou conjunto de átomos que determina as propriedades químicas de um composto. <strong>R</strong> representa o resto da cadeia carbonada.</li>
        <li><strong>Álcoois:</strong> –OH ligado a um carbono saturado. O etanol é usado como antissético a 70 % e é metabolizado sobretudo no fígado; o metanol é tóxico; o glicerol tem três –OH.</li>
        <li><strong>Solubilidade:</strong> o –OH é polar. Os compostos pequenos com vários –OH, como o glicerol e a glicose, são muito solúveis em água.</li>
        <li><strong>Fenóis:</strong> –OH ligado diretamente a um anel aromático. Existe na tirosina e no paracetamol.</li>
        <li><strong>Éteres:</strong> um oxigénio entre dois grupos de carbono. São exemplos o éter dietílico, antigo anestésico, e o sevoflurano, anestésico inalatório atual.</li>
      </ul>`,
    pitfall: 'Ter um anel e um –OH não chega para ser fenol: o –OH tem de estar ligado ao próprio anel aromático. Se houver um carbono saturado pelo meio, é um álcool.',
    nursing: 'A solução antissética de etanol deve secar na pele antes da punção, para ter tempo de atuar e evitar ardor.'
  },
  {
    id: 'bq1-carbonilo',
    topicId: 11,
    icon: '🧪',
    title: 'Grupo carbonilo: aldeídos e cetonas',
    formulas: [
      { expr: 'R–CHO', note: 'aldeído, sufixo -al' },
      { expr: 'R–CO–R\'', note: 'cetona, sufixo -ona' }
    ],
    example: 'CH<sub>3</sub>–CH<sub>2</sub>–CHO é o propanal (aldeído); CH<sub>3</sub>–CO–CH<sub>3</sub> é a propanona, ou acetona (cetona).',
    body: `
      <ul>
        <li><strong>Carbonilo:</strong> carbono ligado ao oxigénio por uma ligação dupla (C=O). É o grupo característico dos aldeídos e das cetonas; também faz parte do carboxilo e dos ésteres.</li>
        <li><strong>Aldeídos:</strong> o carbonilo está na extremidade da cadeia, ligado a pelo menos um H. Exemplos: metanal (formaldeído) e etanal (acetaldeído).</li>
        <li><strong>Cetonas:</strong> o carbonilo está entre dois carbonos. Exemplos: propanona (acetona) e pentan-2-ona.</li>
        <li><strong>Formol:</strong> solução aquosa de formaldeído, usada para conservar tecidos.</li>
        <li><strong>Acetaldeído:</strong> produto tóxico do metabolismo do etanol no fígado.</li>
        <li><strong>Corpos cetónicos:</strong> produzidos no fígado a partir de ácidos gordos quando falta insulina ou glicose disponível. Em excesso causam cetoacidose, e a acetona pode sentir-se no hálito.</li>
      </ul>`,
    pitfall: 'Na fórmula condensada, –CHO é um aldeído e não um álcool: o oxigénio está ligado ao carbono por uma ligação dupla, e não a um H.',
    nursing: 'Num utente com diabetes, hálito a acetona, náuseas e respiração rápida e profunda são sinais de alerta para cetoacidose.'
  },
  {
    id: 'bq1-acidos',
    topicId: 11,
    icon: '🧬',
    title: 'Ácidos carboxílicos, ésteres, aminas e biomoléculas',
    formulas: [
      { expr: 'R–COOH ⇌ R–COO<sup>−</sup> + H<sup>+</sup>', note: 'ácido carboxílico' },
      { expr: 'R–COOH + R\'–OH ⇌ R–COO–R\' + H<sub>2</sub>O', note: 'esterificação' },
      { expr: 'R–NH<sub>2</sub> + H<sup>+</sup> ⇌ R–NH<sub>3</sub><sup>+</sup>', note: 'amina (básica)' }
    ],
    example: 'CH<sub>3</sub>–COO–CH<sub>3</sub>: a parte do C=O tem 2 carbonos (etanoato) e o radical do O tem 1 (metilo): etanoato de metilo.',
    body: `
      <ul>
        <li><strong>Ácidos carboxílicos</strong> (–COOH, sufixo -oico): o grupo carboxilo junta um carbonilo e um hidroxilo no mesmo carbono e pode libertar H<sup>+</sup>. Exemplos: ácido acético, ácido láctico e ácidos gordos.</li>
        <li><strong>Ésteres</strong> (–COO–): formam-se a partir de um ácido carboxílico e de um álcool, com libertação de água. Um triglicérido é glicerol ligado a 3 ácidos gordos por 3 ligações éster. A aspirina tem um éster e um ácido carboxílico.</li>
        <li><strong>Aminas</strong> (–NH<sub>2</sub>): derivam do amoníaco (NH<sub>3</sub>) e têm carácter básico. Há aminas na dopamina, na adrenalina e na histamina.</li>
      </ul>
      <p><strong>Grupos funcionais nas biomoléculas</strong></p>
      <ul>
        <li><strong>Glicose:</strong> vários –OH e um aldeído (na forma aberta).</li>
        <li><strong>Aminoácidos:</strong> uma amina e um carboxilo. São as unidades das proteínas.</li>
        <li><strong>Ácidos gordos:</strong> um carboxilo e uma cadeia hidrocarbonada.</li>
        <li><strong>Ácido láctico:</strong> um –OH e um carboxilo.</li>
      </ul>`,
    pitfall: 'Um éster (–COO–) tem um C=O junto ao oxigénio; um éter (–O–) não tem. Os nomes são parecidos, os grupos são diferentes.',
    nursing: 'Um lactato elevado pode indicar que os tecidos estão a receber pouco oxigénio, como no choque; se o ácido láctico se acumular, o pH do sangue desce.'
  },

  // --- Bioquímica, Tópico 2: carbono, interações não covalentes, água e pH
  {
    id: 'bq2-carbono',
    topicId: 12,
    icon: '💎',
    title: 'Carbono: hibridação e geometria',
    formulas: [
      { expr: 'sp<sup>3</sup> → ≈ 109,5°', note: '4 ligações simples, tetraédrico (metano)' },
      { expr: 'sp<sup>2</sup> → ≈ 120°', note: '1 ligação dupla, trigonal plano (eteno, C=O)' },
      { expr: 'sp → 180°', note: '1 tripla ou 2 duplas, linear (etino, CO<sub>2</sub>)' }
    ],
    example: 'No propeno, CH<sub>3</sub>–CH=CH<sub>2</sub>, o carbono do CH<sub>3</sub> é sp<sup>3</sup> (só ligações simples) e os dois carbonos da ligação dupla são sp<sup>2</sup>.',
    body: `
      <ul>
        <li><strong>Quatro ligações:</strong> o carbono tem 4 eletrões de valência (1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>2</sup>) e forma 4 ligações covalentes, com C, H, O, N, S ou P.</li>
        <li><strong>Hibridação:</strong> mistura de orbitais do mesmo átomo que explica a geometria. Conta-se quantos átomos estão ligados ao carbono: quatro → sp<sup>3</sup>, três → sp<sup>2</sup>, dois → sp.</li>
        <li><strong>Forma das moléculas:</strong> o metano é tetraédrico, o eteno é plano e o CO<sub>2</sub> é linear.</li>
        <li><strong>Rotação:</strong> em torno de uma ligação simples há rotação; a ligação dupla é rígida. Esta rigidez permite a isomeria cis–trans.</li>
        <li><strong>Ligação peptídica:</strong> é plana e rígida, porque os eletrões estão deslocalizados entre o C=O e o N. Limita as formas que uma proteína pode tomar.</li>
        <li><strong>Estabilidade:</strong> a ligação C–C é forte (cerca de 350 kJ/mol), o que permite cadeias longas e estáveis.</li>
      </ul>`,
    pitfall: 'O CO<sub>2</sub> tem só ligações duplas, mas o carbono é sp e não sp<sup>2</sup>: está ligado a apenas dois átomos, por isso a molécula é linear.',
    nursing: 'O cianeto (C≡N<sup>−</sup>), libertado na combustão de alguns plásticos, bloqueia a respiração celular. Suspeita-se dele em vítimas de incêndio em espaços fechados.'
  },
  {
    id: 'bq2-nomenclatura',
    topicId: 12,
    icon: '🏷️',
    title: 'Grupos funcionais e nomenclatura IUPAC',
    formulas: [
      { expr: 'ácido > éster > amida > aldeído > cetona > álcool > amina', note: 'prioridade do grupo principal' },
      { expr: 'localizadores + substituintes + cadeia + insaturação + sufixo', note: 'estrutura do nome' }
    ],
    example: 'CH<sub>3</sub>–CH<sub>2</sub>–CH(OH)–COOH: o –COOH é o grupo principal e é o carbono 1; o –OH passa a prefixo (hidroxi) no carbono 2. Nome: ácido 2-hidroxibutanoico.',
    body: `
      <ul>
        <li><strong>1. Grupo principal:</strong> é o de maior prioridade e dá o sufixo do nome. Os outros grupos passam a prefixos: hidroxi (–OH), oxo (C=O), amino (–NH<sub>2</sub>).</li>
        <li><strong>2. Cadeia principal:</strong> a mais longa que contém o grupo principal.</li>
        <li><strong>3. Numeração:</strong> o número mais baixo vai primeiro para o grupo principal, depois para as ligações duplas e triplas e, por fim, para os substituintes. Compara-se até à primeira diferença: 3,3,5 vence 3,5,5.</li>
        <li><strong>4. Substituintes:</strong> por ordem alfabética. Os prefixos di- e tri- não contam: etil vem antes de dimetil.</li>
        <li><strong>Aldeídos e ácidos:</strong> o carbono do –CHO ou do –COOH é o carbono 1 e, por isso, não se escreve o número.</li>
        <li><strong>N:</strong> indica que o substituinte está ligado ao azoto, e não ao carbono. Ex.: N,N-dimetil.</li>
        <li><strong>Amida (–CO–NH–):</strong> é o grupo da ligação peptídica e existe também no paracetamol.</li>
      </ul>`,
    pitfall: 'Carbonilo (C=O) e carboxilo (–COOH) não são o mesmo: o carboxilo junta um C=O e um –OH no mesmo carbono e comporta-se como ácido.',
    nursing: 'Os toalhetes de álcool a 70 % contêm muitas vezes propan-2-ol, também chamado álcool isopropílico. O nome sistemático ajuda a reconhecê-lo no rótulo.'
  },
  {
    id: 'bq2-isomeria',
    topicId: 12,
    icon: '🔀',
    title: 'Isomeria plana, conformações e cis–trans',
    formulas: [
      { expr: 'mesma fórmula molecular, estrutura diferente', note: 'isómeros' },
      { expr: 'plana: função, posição, cadeia, compensação, tautomeria', note: 'muda a ordem das ligações' },
      { expr: 'estereoisomeria: conformacional, cis–trans, ótica', note: 'muda só o arranjo no espaço' }
    ],
    example: 'C<sub>2</sub>H<sub>6</sub>O pode ser etanol (CH<sub>3</sub>–CH<sub>2</sub>–OH, álcool) ou metoximetano (CH<sub>3</sub>–O–CH<sub>3</sub>, éter): isómeros de função.',
    body: `
      <ul>
        <li><strong>Função:</strong> grupos funcionais diferentes (propanal e propanona, C<sub>3</sub>H<sub>6</sub>O).</li>
        <li><strong>Posição:</strong> o mesmo grupo ou ligação dupla noutro carbono (propan-1-ol e propan-2-ol; but-1-eno e but-2-eno).</li>
        <li><strong>Cadeia:</strong> esqueleto diferente (butano e metilpropano; propeno e ciclopropano).</li>
        <li><strong>Compensação (metameria):</strong> o heteroátomo divide a cadeia de modo diferente (metoxipropano e etoxietano, C<sub>4</sub>H<sub>10</sub>O).</li>
        <li><strong>Tautomeria:</strong> equilíbrio entre duas formas que diferem na posição de um H e da ligação dupla. A forma ceto predomina sobre a enol. Na glicólise, o enolpiruvato passa a piruvato.</li>
        <li><strong>Conformações:</strong> resultam da rotação em torno de ligações simples, sem quebrar ligações. No etano, a conformação alternada é mais estável do que a eclipsada.</li>
        <li><strong>cis–trans:</strong> existe quando a rotação está impedida (C=C ou anel) e cada carbono da dupla tem dois grupos diferentes. Cis: grupos iguais do mesmo lado; trans: em lados opostos.</li>
      </ul>`,
    pitfall: 'O but-1-eno não tem isómeros cis–trans: um dos carbonos da ligação dupla tem dois H iguais.',
    nursing: 'As gorduras trans aumentam o colesterol LDL e diminuem o HDL. Ler «parcialmente hidrogenado» num rótulo ajuda a identificá-las na educação para a saúde.'
  },
  {
    id: 'bq2-quiralidade',
    topicId: 12,
    icon: '🖐️',
    title: 'Quiralidade e enantiómeros',
    formulas: [
      { expr: 'C* = carbono sp<sup>3</sup> com 4 grupos diferentes', note: 'carbono quiral (assimétrico)' },
      { expr: 'até 2<sup>n</sup> estereoisómeros', note: 'n = número de carbonos quirais' },
      { expr: '(+) / (−) · D / L · R / S', note: 'três classificações independentes' }
    ],
    example: 'A glicose em cadeia aberta tem 4 carbonos quirais: 2<sup>4</sup> = 16 estereoisómeros (8 pares de enantiómeros). A D-glicose é um deles.',
    body: `
      <ul>
        <li><strong>Enantiómeros:</strong> imagens no espelho que não se sobrepõem, como as duas mãos. Têm as mesmas propriedades físicas em meio não quiral, mas rodam a luz polarizada em sentidos opostos, com o mesmo ângulo.</li>
        <li><strong>Mistura racémica:</strong> partes iguais dos dois enantiómeros. Não roda a luz polarizada.</li>
        <li><strong>(+) e (−):</strong> resultado experimental: (+) dextrogiro, (−) levogiro.</li>
        <li><strong>D e L:</strong> na projeção de Fischer, com o carbono mais oxidado em cima. Nos açúcares, vê-se o –OH do carbono quiral mais afastado do C=O; nos aminoácidos, o –NH<sub>2</sub> do carbono α. À direita é D, à esquerda é L.</li>
        <li><strong>R e S:</strong> ordenam-se os 4 grupos por prioridade (número atómico). Com o de menor prioridade para trás, a sequência no sentido dos ponteiros do relógio é R; no contrário é S.</li>
        <li><strong>Na célula:</strong> as proteínas são feitas de L-aminoácidos e predominam os D-açúcares. A glicina é o único aminoácido das proteínas sem carbono quiral.</li>
        <li><strong>Recetores e enzimas são quirais:</strong> por isso, dois enantiómeros de um fármaco podem ter efeitos diferentes. Exemplos de enantiómeros puros: levodopa, escitalopram e esomeprazol.</li>
      </ul>`,
    pitfall: 'D não quer dizer dextrogiro, e R não quer dizer (+). O (R)-butan-2-ol, por exemplo, é levogiro (−).',
    nursing: 'A talidomida causou malformações graves em mais de 10 000 crianças. Hoje usa-se, por exemplo, no mieloma múltiplo, com um programa rigoroso de prevenção da gravidez. Os dois enantiómeros convertem-se um no outro no organismo, por isso dar só um deles não evitaria o risco.'
  },
  {
    id: 'bq2-agua',
    topicId: 12,
    icon: '💧',
    title: 'Água: estrutura, pontes de hidrogénio e propriedades',
    formulas: [
      { expr: 'H–O–H ≈ 104,5°', note: 'molécula angular e polar' },
      { expr: 'O–H ··· O', note: 'ponte de hidrogénio, ≈ 20 kJ/mol na água (a ligação O–H tem ≈ 460 kJ/mol)' },
      { expr: 'evaporar 1 g de suor ≈ 2,4 kJ', note: 'calor retirado à pele' }
    ],
    example: 'Evaporar 100 g de suor retira cerca de 100 × 2,4 = 240 kJ de calor ao corpo.',
    body: `
      <ul>
        <li><strong>Polaridade:</strong> o oxigénio é mais eletronegativo e tem 2 pares de eletrões não partilhados. Fica com carga parcial negativa e os hidrogénios com carga parcial positiva. Como a molécula é angular, é polar.</li>
        <li><strong>Ponte de hidrogénio:</strong> atração entre um H ligado a O, N ou F e um par de eletrões não partilhado de outro átomo eletronegativo. Cada molécula de água pode formar até 4.</li>
        <li><strong>Ponto de ebulição alto:</strong> 100 °C. O H<sub>2</sub>S, que forma pontes de hidrogénio muito fracas, é um gás à temperatura ambiente.</li>
        <li><strong>Calor específico alto:</strong> a água absorve muito calor com pouca variação de temperatura. Estabiliza a temperatura do corpo.</li>
        <li><strong>Calor de vaporização alto:</strong> a evaporação do suor arrefece a pele.</li>
        <li><strong>Coesão e tensão superficial:</strong> as moléculas da superfície atraem-se. Nos alvéolos, o surfactante diminui a tensão superficial e evita o colapso.</li>
        <li><strong>Gelo menos denso:</strong> cada molécula fica presa por 4 pontes de hidrogénio, numa rede aberta. Por isso o gelo flutua.</li>
        <li><strong>Nas biomoléculas:</strong> A=T com 2 pontes de hidrogénio e G≡C com 3; na hélice α, o C=O liga-se ao N–H quatro resíduos à frente.</li>
      </ul>`,
    pitfall: 'A ponte de hidrogénio não é a ligação O–H dentro da molécula: é uma atração, muito mais fraca, entre moléculas ou entre partes de uma molécula grande. Quando a água ferve, as moléculas separam-se umas das outras, mas as ligações O–H não se quebram.',
    nursing: 'No bebé prematuro falta surfactante e os alvéolos tendem a colapsar em cada expiração (síndrome de dificuldade respiratória). O tratamento pode incluir surfactante administrado por via traqueal.'
  },
  {
    id: 'bq2-solvente',
    topicId: 12,
    icon: '🧼',
    title: 'Água como solvente e reagente',
    formulas: [
      { expr: 'NaCl → Na<sup>+</sup> + Cl<sup>−</sup>', note: 'dissociação: os iões já existiam no cristal' },
      { expr: 'HCl + H<sub>2</sub>O → H<sub>3</sub>O<sup>+</sup> + Cl<sup>−</sup>', note: 'ionização: os iões formam-se na reação' },
      { expr: 'A–B + H<sub>2</sub>O → A–H + B–OH', note: 'hidrólise (o inverso é a condensação)' }
    ],
    example: 'Lactose + H<sub>2</sub>O → galactose + glicose, com a enzima lactase.',
    body: `
      <ul>
        <li><strong>Hidratação dos iões:</strong> o oxigénio da água (δ−) rodeia os catiões, como Na<sup>+</sup>; os hidrogénios (δ+) rodeiam os aniões, como Cl<sup>−</sup>.</li>
        <li><strong>Hidrofílico:</strong> polar ou com carga; dissolve-se na água. <strong>Hidrofóbico:</strong> apolar; não se dissolve.</li>
        <li><strong>Anfipático:</strong> tem uma parte polar e outra apolar. É o caso dos fosfolípidos, dos sais biliares e dos detergentes.</li>
        <li><strong>Fosfolípidos:</strong> formam bicamadas, com as cabeças polares viradas para a água e as caudas para dentro.</li>
        <li><strong>Micelas:</strong> os sais biliares rodeiam as gorduras e emulsionam-nas, o que facilita a ação das lipases.</li>
        <li><strong>Colesterol:</strong> a única parte polar é um grupo –OH. Quase insolúvel em água, circula no sangue em lipoproteínas (LDL, HDL).</li>
        <li><strong>Hidrólise:</strong> a água quebra uma ligação, como na digestão (amílase, proteases, lipases). <strong>Condensação:</strong> une duas moléculas e liberta água, como na ligação peptídica.</li>
      </ul>`,
    pitfall: 'Dissolver não é reagir: quando a glicose ou o NaCl se dissolvem em água, nenhuma ligação covalente se quebra. Na hidrólise, sim.',
    nursing: 'O propofol é pouco solúvel em água e administra-se em emulsão lipídica, que tem aspeto leitoso e favorece o crescimento de microrganismos. Exige técnica asséptica rigorosa e respeito pelo prazo após a abertura.'
  },
  {
    id: 'bq2-osmose',
    topicId: 12,
    icon: '🩸',
    title: 'Água no organismo, osmose e soros',
    formulas: [
      { expr: 'água corporal ≈ 60 % do peso', note: 'adulto (recém-nascido ≈ 75 %)' },
      { expr: '≈ 2/3 intracelular · ≈ 1/3 extracelular', note: 'do extracelular, ≈ 1/4 é plasma e ≈ 3/4 é intersticial' },
      { expr: 'osmolalidade ≈ 2 × [Na<sup>+</sup>] + [glicose] + [ureia]', note: 'plasma, tudo em mmol/L' }
    ],
    example: 'Num adulto de 70 kg: água total ≈ 0,60 × 70 = 42 L; intracelular ≈ 28 L; extracelular ≈ 14 L.',
    body: `
      <ul>
        <li><strong>Osmose:</strong> passagem de água através de uma membrana semipermeável, para o lado com maior concentração de solutos.</li>
        <li><strong>Solução isotónica:</strong> a célula mantém o volume. Ex.: NaCl 0,9 %.</li>
        <li><strong>Solução hipotónica:</strong> entra água na célula, que incha. Os eritrócitos podem rebentar (hemólise).</li>
        <li><strong>Solução hipertónica:</strong> sai água da célula, que encolhe. Ex.: NaCl 3 %, usado em situações vigiadas, como a hiponatremia grave com sintomas.</li>
        <li><strong>Glicose 5 %:</strong> no saco tem osmolaridade próxima da do plasma. No organismo, a glicose entra nas células e é metabolizada: fica a água, e o efeito final é hipotónico.</li>
        <li><strong>Quem tem mais água:</strong> o recém-nascido tem mais do que o adulto; os idosos e as pessoas com mais gordura corporal têm menos.</li>
        <li><strong>Desequilíbrios:</strong> o edema é excesso de líquido no espaço intersticial. Uma perda rápida de 1 kg de peso corresponde a cerca de 1 L de água.</li>
      </ul>`,
    pitfall: 'A água vai para o lado com mais soluto, e não para o lado com mais água. «Hipotónica» descreve a solução: na solução hipotónica, a célula incha.',
    nursing: 'Nunca se administra água destilada por via intravenosa: os eritrócitos rebentam, libertam potássio e hemoglobina e podem causar lesão renal.'
  },
  {
    id: 'bq2-interacoes',
    topicId: 12,
    icon: '🧲',
    title: 'Interações não covalentes',
    formulas: [
      { expr: 'covalente C–C ≈ 350 kJ/mol', note: 'mantém a sequência das macromoléculas' },
      { expr: 'ponte de hidrogénio ≈ 10–30 kJ/mol', note: 'direcional' },
      { expr: 'van der Waals ≈ 0,4–4 kJ/mol por contacto', note: 'muito fraca, mas em grande número' }
    ],
    example: 'O ADN tem os nucleótidos de cada cadeia unidos por ligações covalentes; as duas cadeias unem-se por pontes de hidrogénio e pelo empilhamento das bases. Por isso separam-se com calor sem que a sequência se perca.',
    body: `
      <ul>
        <li><strong>Pontes de hidrogénio:</strong> entre um H ligado a O, N ou F e um par de eletrões não partilhado.</li>
        <li><strong>Interações iónicas (pontes salinas):</strong> entre cargas opostas, como Asp ou Glu (−) e Lis ou Arg (+). A água enfraquece-as e dependem do pH.</li>
        <li><strong>Van der Waals:</strong> atrações de curto alcance entre dipolos permanentes, induzidos ou instantâneos (forças de London). Existem em todas as moléculas e crescem com o tamanho.</li>
        <li><strong>Interações hidrofóbicas:</strong> as partes apolares juntam-se na água, o que liberta moléculas de água que estavam ordenadas à sua volta. Formam o interior das proteínas e das membranas.</li>
        <li><strong>Fracas, reversíveis e numerosas:</strong> cada uma é fraca, mas muitas em conjunto dão estabilidade e permitem ligar e desligar, como entre uma enzima e o substrato.</li>
        <li><strong>Desnaturação:</strong> o calor ou o pH extremo quebram estas interações. A proteína perde a forma e a função, mas mantém a sequência de aminoácidos.</li>
      </ul>`,
    pitfall: 'O efeito hidrofóbico não resulta de uma atração especial entre gorduras. O principal motor é a água, que fica menos ordenada quando as partes apolares se juntam.',
    nursing: 'O calor húmido da autoclave desnatura de forma irreversível as proteínas dos microrganismos. É a base da esterilização do material que o suporta.'
  },
  {
    id: 'bq2-ph',
    topicId: 12,
    icon: '🧪',
    title: 'Ácidos, bases e pH',
    formulas: [
      { expr: 'pH = −log [H<sub>3</sub>O<sup>+</sup>]', note: 'concentração em mol/dm<sup>3</sup>' },
      { expr: 'K<sub>w</sub> = [H<sub>3</sub>O<sup>+</sup>] × [OH<sup>−</sup>] = 1,0 × 10<sup>−14</sup>', note: 'a 25 °C' },
      { expr: 'pH + pOH = 14', note: 'só a 25 °C' },
      { expr: 'K<sub>a</sub> maior → pK<sub>a</sub> menor → ácido mais forte', note: 'força de um ácido' }
    ],
    example: '[H<sub>3</sub>O<sup>+</sup>] = 10<sup>−3</sup> mol/dm<sup>3</sup> → pH = 3; pOH = 14 − 3 = 11; [OH<sup>−</sup>] = 10<sup>−11</sup> mol/dm<sup>3</sup>. A solução é ácida.',
    body: `
      <ul>
        <li><strong>Brønsted–Lowry:</strong> o ácido cede H<sup>+</sup> e a base recebe H<sup>+</sup>. Um par que difere em um H<sup>+</sup> é um par conjugado: H<sub>2</sub>CO<sub>3</sub>/HCO<sub>3</sub><sup>−</sup>, NH<sub>4</sub><sup>+</sup>/NH<sub>3</sub>.</li>
        <li><strong>Água anfotérica:</strong> pode ceder ou receber H<sup>+</sup>, conforme a substância com que reage.</li>
        <li><strong>Fortes:</strong> ionizam-se ou dissociam-se quase totalmente (HCl, NaOH, KOH). <strong>Fracos:</strong> só em parte (ácido láctico, acético e carbónico; NH<sub>3</sub>).</li>
        <li><strong>Escala logarítmica:</strong> cada unidade de pH corresponde a um fator de 10. pH 2 é 100 vezes mais ácido do que pH 4.</li>
        <li><strong>Neutro</strong> quer dizer [H<sub>3</sub>O<sup>+</sup>] = [OH<sup>−</sup>]: pH 7 a 25 °C e cerca de 6,8 a 37 °C.</li>
        <li><strong>Valores de referência:</strong> suco gástrico 1,5–3,5; pele cerca de 5; urina 4,5–8; sangue arterial 7,35–7,45; suco pancreático cerca de 8.</li>
      </ul>`,
    pitfall: 'O pH desce quando a acidez sobe. E «forte» não é o mesmo que «concentrado»: a força mede quanto o ácido se ioniza, não a quantidade dissolvida.',
    nursing: 'O pH do sangue passar de 7,4 para 7,1 parece pouco, mas a concentração de H<sub>3</sub>O<sup>+</sup> duplica. É um sinal de gravidade numa gasometria.'
  },
  {
    id: 'bq2-tampoes',
    topicId: 12,
    icon: '⚖️',
    title: 'Tampões, sangue e gasometria',
    formulas: [
      { expr: 'CO<sub>2</sub> + H<sub>2</sub>O ⇌ H<sub>2</sub>CO<sub>3</sub> ⇌ H<sup>+</sup> + HCO<sub>3</sub><sup>−</sup>', note: 'tampão bicarbonato (anidrase carbónica)' },
      { expr: 'HCO<sub>3</sub><sup>−</sup> : CO<sub>2</sub> dissolvido ≈ 20 : 1', note: 'a pH 7,4' },
      { expr: 'pH 7,35–7,45 · PaCO<sub>2</sub> 35–45 mmHg · HCO<sub>3</sub><sup>−</sup> 22–26 mmol/L', note: 'valores normais no sangue arterial' }
    ],
    example: 'pH 7,25, PaCO<sub>2</sub> 28 e HCO<sub>3</sub><sup>−</sup> 12. O pH está baixo: acidemia. O HCO<sub>3</sub><sup>−</sup> baixo explica-o: acidose metabólica. A PaCO<sub>2</sub> baixa é a compensação respiratória.',
    body: `
      <ul>
        <li><strong>Tampão:</strong> ácido fraco e a sua base conjugada. A base consome o H<sup>+</sup> adicionado e o ácido neutraliza o OH<sup>−</sup>. Atenua a variação de pH, mas não a impede.</li>
        <li><strong>Tampões do organismo:</strong> bicarbonato (o principal no plasma), proteínas, como a hemoglobina, e fosfato (nas células e na urina).</li>
        <li><strong>Pulmões:</strong> regulam o CO<sub>2</sub> em minutos. <strong>Rins:</strong> regulam o HCO<sub>3</sub><sup>−</sup> e o H<sup>+</sup> em horas a dias.</li>
        <li><strong>Acidose respiratória:</strong> hipoventilação, ↑ PaCO<sub>2</sub> (DPOC, opioides). <strong>Alcalose respiratória:</strong> hiperventilação, ↓ PaCO<sub>2</sub> (ansiedade, dor, altitude).</li>
        <li><strong>Acidose metabólica:</strong> ↓ HCO<sub>3</sub><sup>−</sup> (cetoacidose, diarreia). <strong>Alcalose metabólica:</strong> ↑ HCO<sub>3</sub><sup>−</sup> (vómitos).</li>
        <li><strong>Ler a gasometria:</strong> 1.º o pH; 2.º qual dos dois, PaCO<sub>2</sub> ou HCO<sub>3</sub><sup>−</sup>, explica esse pH; 3.º se o outro está a compensar.</li>
        <li><strong>Regra prática:</strong> na alteração respiratória, o pH e a PaCO<sub>2</sub> variam em sentidos opostos; na metabólica, o pH e o HCO<sub>3</sub><sup>−</sup> variam no mesmo sentido.</li>
      </ul>`,
    pitfall: 'PaCO<sub>2</sub> baixa não quer dizer sempre alcalose respiratória: se o pH está baixo, a hiperventilação é a resposta a uma acidose metabólica.',
    nursing: 'A respiração rápida e profunda (Kussmaul) na cetoacidose diabética elimina CO<sub>2</sub> e ajuda a subir o pH. Não deve ser confundida com ansiedade.'
  },
  {
    id: 'bq2-organizacao',
    topicId: 12,
    icon: '🏗️',
    title: 'Organização dos sistemas biológicos',
    formulas: [
      { expr: 'precursores → monómeros → macromoléculas → supramoléculas → organelos → célula', note: 'do mais simples ao mais complexo' },
      { expr: 'monómero + monómero → polímero + H<sub>2</sub>O', note: 'condensação' }
    ],
    example: 'Aminoácidos → proteínas (+ ARN) → ribossoma → célula.',
    body: `
      <ul>
        <li><strong>Precursores inorgânicos:</strong> H<sub>2</sub>O, CO<sub>2</sub> e NH<sub>3</sub>.</li>
        <li><strong>Metabolitos e monómeros:</strong> piruvato, lactato, aminoácidos, nucleótidos e monossacarídeos. O ATP é um nucleótido com função energética.</li>
        <li><strong>Macromoléculas:</strong> proteínas (aminoácidos), polissacarídeos (monossacarídeos) e ácidos nucleicos (nucleótidos). Só os ácidos nucleicos armazenam a informação genética.</li>
        <li><strong>Lípidos:</strong> podem formar grandes estruturas, mas não são polímeros, porque não resultam da repetição de um monómero.</li>
        <li><strong>Complexos supramoleculares:</strong> membranas, cromossomas e ribossomas (ARN e proteínas). Unem-se sobretudo por interações não covalentes.</li>
        <li><strong>Organelos:</strong> estruturas com funções definidas, como o núcleo e a mitocôndria. Além do núcleo, nas células animais só as mitocôndrias têm ADN próprio.</li>
      </ul>`,
    pitfall: 'O ribossoma não tem membrana: é um complexo de ARN e proteínas, e existe também nas bactérias.',
    nursing: 'O glicogénio do fígado mantém a glicemia durante cerca de 12 a 24 horas de jejum. O tempo de jejum antes de exames ou cirurgias deve ser o recomendado, sem o prolongar.'
  }
];

// Intervalos de IDs das perguntas associados a cada conceito.
// Tópico 1: IDs 1001 a 1200 (posição = id - 1000). Tópico 2: IDs 2201 a 2400 (posição = id - 2200).
const CONCEPT_RANGES = {
  't1-forca': [[1, 20], [61, 70], [91, 100]],
  't1-newton': [[21, 60], [101, 110]],
  't1-atrito': [[71, 90], [121, 130]],
  't1-equilibrio': [[111, 120], [181, 200]],
  't1-alavancas': [[131, 180]]
};

// Tópico 2: listas explícitas; as restantes perguntas pertencem a «Lei de Hooke e módulo de Young».
const T2_CONCEPT_ALLOCATION = (() => {
  const expand = list => list.flatMap(x => Array.isArray(x) ? Array.from({ length: x[1] - x[0] + 1 }, (_, i) => x[0] + i) : [x]);
  return {
    't2-reologia': expand([[1, 11], [16, 19], 59, 60, 70, 74, 79, 83, 86, 96, 151, [162, 168], 184, [192, 195], 204]),
    't2-deformacoes': expand([15, 27, [41, 55], 57, 68, 69, 82, 126, [136, 144], 198, 203]),
    't2-osso': expand([14, [101, 121], 135, 145, [147, 150], [152, 161], [178, 183], 196, 197, 201])
  };
})();

// Tópico 3: IDs 3001 a 3200 (posição = id - 3000).
const T3_CONCEPT_RANGES = {
  't3-viscosidade': [[1, 12], [101, 120]],
  't3-regimes': [[13, 50]],
  't3-reynolds': [[51, 88], [143, 150]],
  't3-circulacao': [[89, 100], [121, 142]],
  't3-poiseuille': [[151, 200]]
};

// Bioquímica, Tópico 1 (topicId 11): IDs 11001 a 11200 (posição = id - 11000).
const BQ1_CONCEPT_RANGES = {
  'bq1-celula': [[1, 18]],
  'bq1-metabolismo': [[19, 34]],
  'bq1-insulina': [[35, 56]],
  'bq1-bioelementos': [[57, 76]],
  'bq1-carbono': [[77, 98]],
  'bq1-hidrocarbonetos': [[99, 122]],
  'bq1-aromaticos': [[123, 140]],
  'bq1-alcoois': [[141, 160]],
  'bq1-carbonilo': [[161, 178]],
  'bq1-acidos': [[179, 200]]
};

// Bioquímica, Tópico 2 (topicId 12): IDs 12001 a 12200 (posição = id - 12000).
const BQ2_CONCEPT_RANGES = {
  'bq2-carbono': [[1, 16]],
  'bq2-nomenclatura': [[17, 34]],
  'bq2-isomeria': [[35, 56]],
  'bq2-quiralidade': [[57, 78]],
  'bq2-agua': [[79, 98]],
  'bq2-solvente': [[99, 113]],
  'bq2-osmose': [[114, 134]],
  'bq2-interacoes': [[135, 150]],
  'bq2-ph': [[151, 172]],
  'bq2-tampoes': [[173, 190]],
  'bq2-organizacao': [[191, 200]]
};

function getConceptId(questionId) {
  const topic = Math.floor(questionId / 1000);
  if (topic === 1) {
    const pos = questionId - 1000;
    for (const [cid, ranges] of Object.entries(CONCEPT_RANGES)) {
      if (ranges.some(([a, b]) => pos >= a && pos <= b)) return cid;
    }
    return null;
  }
  if (topic === 2) {
    const pos = questionId - 2200;
    for (const [cid, list] of Object.entries(T2_CONCEPT_ALLOCATION)) {
      if (list.includes(pos)) return cid;
    }
    return 't2-hooke';
  }
  if (topic === 3) {
    const pos = questionId - 3000;
    for (const [cid, ranges] of Object.entries(T3_CONCEPT_RANGES)) {
      if (ranges.some(([a, b]) => pos >= a && pos <= b)) return cid;
    }
    return null;
  }
  if (topic === 11) {
    const pos = questionId - 11000;
    for (const [cid, ranges] of Object.entries(BQ1_CONCEPT_RANGES)) {
      if (ranges.some(([a, b]) => pos >= a && pos <= b)) return cid;
    }
    return null;
  }
  if (topic === 12) {
    const pos = questionId - 12000;
    for (const [cid, ranges] of Object.entries(BQ2_CONCEPT_RANGES)) {
      if (ranges.some(([a, b]) => pos >= a && pos <= b)) return cid;
    }
    return null;
  }
  return null;
}

function getStudyBlock(conceptId) {
  return STUDY_BLOCKS.find(b => b.id === conceptId) || null;
}

// ------------------------------------------------------------------ Glossário
const GLOSSARY = [
  { t: 'Mecânica', d: 'Ramo da física que estuda as relações entre os movimentos dos corpos e as forças a eles associadas.', c: 't1-forca' },
  { t: 'Força', a: ['vetor', 'grandeza vetorial'], d: 'Grandeza vetorial, caracterizada por módulo, direção, sentido e ponto de aplicação. Unidade SI: newton (N).', c: 't1-forca' },
  { t: 'Newton (N)', a: ['unidade de força'], d: '1 N = 1 kg · m/s²: a força que comunica a um corpo de 1 kg a aceleração de 1 m/s².', c: 't1-forca' },
  { t: 'Massa', d: 'Medida da inércia de um corpo (a sua resistência à variação do movimento). Grandeza escalar, em kg, que não depende do local.', c: 't1-forca' },
  { t: 'Peso', a: ['P = m·g', 'gravidade'], d: 'Força com que a Terra atrai um corpo: P = m · g, em N (com g = 9,8 m/s²). Varia com o local, ao contrário da massa.', c: 't1-forca' },
  { t: 'Pressão', a: ['pascal'], d: 'p = F / A, em N/m². É uma grandeza escalar.', c: 't1-forca' },
  { t: 'Dinamómetro', d: 'Instrumento que mede forças. Os de mola baseiam-se na lei de Hooke (alongamento proporcional da mola); os de preensão podem ser hidráulicos ou eletrónicos.', c: 't1-forca' },
  { t: 'Inércia', a: ['1.ª lei de Newton'], d: 'Tendência de um corpo a manter o repouso ou o MRU, sem força resultante. A massa mede-a.', c: 't1-newton' },
  { t: 'MRU', a: ['movimento retilíneo e uniforme'], d: 'Movimento retilíneo e uniforme: velocidade vetorial constante, aceleração nula e força resultante nula.', c: 't1-newton' },
  { t: 'Força resultante', a: ['F<sub>R</sub>', 'resultante'], d: 'Soma vetorial de todas as forças que atuam sobre um corpo. Determina a aceleração (F<sub>R</sub> = m · a).', c: 't1-newton' },
  { t: '2.ª lei de Newton', a: ['F = m·a', 'aceleração'], d: 'A aceleração é proporcional à força resultante e inversamente proporcional à massa: a = F<sub>R</sub> / m.', c: 't1-newton' },
  { t: 'Ação-reação', a: ['3.ª lei de Newton'], d: 'Forças de igual intensidade e sentidos opostos, aplicadas em corpos diferentes. Por isso não se anulam.', c: 't1-newton' },
  { t: 'Força normal', a: ['N', 'reação do apoio'], d: 'Força de contacto exercida por uma superfície, perpendicular a ela.', c: 't1-atrito' },
  { t: 'Atrito estático', d: 'Opõe-se ao início do deslizamento e adapta-se à força aplicada até ao máximo μ<sub>e</sub> · N.', c: 't1-atrito' },
  { t: 'Atrito cinético', a: ['atrito dinâmico'], d: 'Atua durante o deslizamento: F<sub>a</sub> = μ<sub>c</sub> · N. É em geral inferior ao atrito estático máximo.', c: 't1-atrito' },
  { t: 'Coeficiente de atrito', a: ['μ', 'mu'], d: 'Número sem unidades que depende das superfícies em contacto (μ<sub>e</sub> para estático, μ<sub>c</sub> para cinético).', c: 't1-atrito' },
  { t: 'Plano inclinado', a: ['rampa', 'P<sub>n</sub>', 'P<sub>t</sub>', 'componentes do peso'], d: 'O peso decompõe-se em P<sub>n</sub> = P · cos θ (perpendicular ao plano) e P<sub>t</sub> = P · sen θ (paralela ao plano).', c: 't1-atrito' },
  { t: 'Equilíbrio mecânico', a: ['equilíbrio', 'estática'], d: 'Condição de ∑F = 0 e ∑M = 0. O repouso é um caso particular.', c: 't1-equilibrio' },
  { t: 'Equilíbrio estável, instável e indiferente', a: ['estável', 'instável', 'indiferente'], d: 'Estável: regressa à posição inicial. Instável: afasta-se mais. Indiferente: mantém a nova posição.', c: 't1-equilibrio' },
  { t: 'Binário de forças', a: ['binário', 'par de forças'], d: 'Duas forças paralelas, iguais e de sentidos opostos, com linhas de ação distintas: F<sub>R</sub> = 0, mas M<sub>R</sub> ≠ 0, e produz rotação.', c: 't1-equilibrio' },
  { t: 'Centro de gravidade (CG)', a: ['centro de massa'], d: 'Ponto de aplicação do peso de um corpo. No adulto em pé fica anterior a S2.', c: 't1-equilibrio' },
  { t: 'Base de sustentação', a: ['BS', 'polígono de apoio'], d: 'Região delimitada pelos pontos de apoio no solo, incluindo o espaço entre eles.', c: 't1-equilibrio' },
  { t: 'Linha de gravidade', d: 'Vertical que passa pelo CG. Para haver estabilidade tem de cair dentro da base de sustentação.', c: 't1-equilibrio' },
  { t: 'Momento de uma força', a: ['torque', 'M = F·b', 'M<sub>Resis.</sub>', 'M<sub>Potente</sub>'], d: 'M = F · b, em N·m: capacidade de uma força para provocar rotação em torno de um eixo.', c: 't1-alavancas' },
  { t: 'Braço da força', a: ['braço de alavanca', 'b', 'b<sub>Resis.</sub>', 'b<sub>Potente</sub>'], d: 'Distância perpendicular da linha de ação da força ao eixo de rotação.', c: 't1-alavancas' },
  { t: 'Alavanca', a: ['fulcro', 'ponto de apoio'], d: 'Barra rígida que roda em torno de um fulcro sob ação de uma força potente e de uma força resistente.', c: 't1-alavancas' },
  { t: 'Força potente e força resistente', a: ['F<sub>Potente</sub>', 'F<sub>Resis.</sub>', 'potência', 'resistência'], d: 'F<sub>Potente</sub> é a força que move a alavanca (no corpo, a muscular); F<sub>Resis.</sub> é a que se opõe (peso do segmento ou da carga).', c: 't1-alavancas' },
  { t: 'Vantagem mecânica', a: ['VM'], d: 'VM = b<sub>Potente</sub> / b<sub>Resis.</sub>. Maior que 1 favorece a força; menor que 1 favorece a velocidade e a amplitude.', c: 't1-alavancas' },
  { t: 'Alavanca interfixa (1.ª classe)', a: ['1.ª classe', 'interfixa'], d: 'O apoio fica entre a potência e a resistência. Ex.: articulação atlanto-occipital.', c: 't1-alavancas' },
  { t: 'Alavanca inter-resistente (2.ª classe)', a: ['2.ª classe', 'inter-resistente'], d: 'A resistência fica entre o apoio e a potência (b<sub>Potente</sub> &gt; b<sub>Resis.</sub>). Ex.: carrinho de mão; a elevação na ponta dos pés é um exemplo discutível (a tensão no tendão de Aquiles ronda 2 a 2,5 vezes o peso corporal).', c: 't1-alavancas' },
  { t: 'Alavanca interpotente (3.ª classe)', a: ['3.ª classe', 'interpotente'], d: 'A potência fica entre o apoio e a resistência (b<sub>Potente</sub> &lt; b<sub>Resis.</sub>). Ex.: bíceps no cotovelo. É a mais comum no corpo.', c: 't1-alavancas' },
  { t: 'Reologia', d: 'Estudo das reações dos corpos às forças deformadoras (deformação e escoamento).', c: 't2-reologia' },
  { t: 'Elasticidade', a: ['elástico'], d: 'Propriedade de um corpo recuperar a forma original quando a força deformadora cessa.', c: 't2-reologia' },
  { t: 'Sólido de Euclides', a: ['indeformável'], d: 'Modelo teórico de sólido indeformável.', c: 't2-reologia' },
  { t: 'Sólido de Hooke', d: 'Corpo perfeitamente elástico: deformação proporcional à tensão e totalmente recuperável.', c: 't2-reologia' },
  { t: 'Corpo plástico', a: ['plasticidade', 'limiar de escoamento'], d: 'Acima de um limiar de escoamento, sofre deformação permanente.', c: 't2-reologia' },
  { t: 'Corpo viscoso', a: ['viscosidade'], d: 'A velocidade de deformação é proporcional à tensão e a deformação não é recuperada.', c: 't2-reologia' },
  { t: 'Corpo viscoelástico', a: ['viscoelasticidade', 'histerese'], d: 'Responde de forma elástica e viscosa em simultâneo, dependente do tempo, e dissipa energia em calor (histerese).', c: 't2-reologia' },
  { t: 'Tensão mecânica', a: ['σ', 'stress'], d: 'σ = F / A, em N/m²: força por unidade de área da secção.', c: 't2-hooke' },
  { t: 'Deformação relativa', a: ['ε', 'deformação específica'], d: 'ε = ΔL / L₀: grandeza sem unidades.', c: 't2-hooke' },
  { t: 'Lei de Hooke', a: ['Ut tensio, sic vis', 'F = k·ΔL'], d: 'Até ao limite de proporcionalidade, a deformação é proporcional à força: F = k · ΔL, ou σ = E · ε.', c: 't2-hooke' },
  { t: 'Constante elástica (k)', a: ['k', 'rigidez da mola'], d: 'Rigidez de um corpo concreto (por exemplo, uma mola), em N/m: quanto maior k, menor o alongamento para a mesma força.', c: 't2-hooke' },
  { t: 'Módulo de Young (E)', a: ['E', 'módulo de elasticidade'], d: 'Rigidez do material, em N/m²: σ = E · ε. Borracha &lt; osso &lt; vidro &lt; aço.', c: 't2-hooke' },
  { t: 'Compressão', d: 'Forças convergentes ao longo do eixo: o comprimento diminui e a secção aumenta.', c: 't2-deformacoes' },
  { t: 'Tração', a: ['esforço de tração'], d: 'Forças divergentes ao longo do eixo: o comprimento aumenta e a secção diminui.', c: 't2-deformacoes' },
  { t: 'Flexão', d: 'Forças transversais curvam a barra: comprime um lado e traciona o outro.', c: 't2-deformacoes' },
  { t: 'Plano neutro', d: 'Na flexão, camada onde a tensão normal é nula.', c: 't2-deformacoes' },
  { t: 'Cisalhamento', a: ['corte', 'forças tangenciais'], d: 'Deformação angular entre camadas paralelas, por forças tangenciais de sentidos opostos.', c: 't2-deformacoes' },
  { t: 'Torção', a: ['momento torsor'], d: 'Deformação rotacional em torno do eixo longitudinal; a tensão de corte é máxima na periferia.', c: 't2-deformacoes' },
  { t: 'Anisotropia', d: 'Propriedades que dependem da direção da carga. O osso cortical é mais rígido e resistente segundo o eixo longitudinal do que na direção transversal.', c: 't2-osso' },
  { t: 'Hidroxiapatite', a: ['fase mineral'], d: 'Mineral do osso (fosfato de cálcio) que dá dureza e resistência à compressão.', c: 't2-osso' },
  { t: 'Colagénio tipo I', a: ['colagénio', 'matriz orgânica'], d: 'Proteína da matriz óssea que dá elasticidade, tenacidade e resistência à tração.', c: 't2-osso' },
  { t: 'Osso cortical e trabecular', a: ['compacto', 'esponjoso', 'cortical', 'trabecular'], d: 'O cortical é compacto e rígido; o trabecular é poroso e amortece impactos.', c: 't2-osso' },
  { t: 'Lei de Wolff', a: ['remodelação óssea'], d: 'O osso remodela-se em resposta às solicitações mecânicas a que está sujeito.', c: 't2-osso' },
  { t: 'Hidrodinâmica', d: 'Estudo dos líquidos em movimento; aqui, dentro de condutores cilíndricos, com aplicação ao sistema circulatório.', c: 't3-viscosidade' },
  { t: 'Viscosidade (η)', a: ['η', 'poise', 'poiseuille'], d: 'Resistência que um fluido oferece ao seu escoamento, devida às forças intermoleculares. Varia com a temperatura e a composição. 1 poiseuille = 10 poise.', c: 't3-viscosidade' },
  { t: 'Hematócrito', d: 'Percentagem do volume de sangue ocupada pelos glóbulos vermelhos. Hematócrito alto aumenta a viscosidade do sangue; baixo (anemia) diminui-a.', c: 't3-viscosidade' },
  { t: 'Regime laminar', a: ['laminar', 'perfil parabólico'], d: 'Escoamento em camadas paralelas, sem mistura; velocidade nula na parede e máxima no eixo do tubo.', c: 't3-regimes' },
  { t: 'Regime turbulento', a: ['turbulento', 'turbilhões'], d: 'Escoamento desorganizado, com turbilhões e mistura entre camadas; perfil de velocidades quase plano e maior gasto de energia.', c: 't3-regimes' },
  { t: 'Linhas de corrente', d: 'Trajetórias das partículas do fluido: paralelas no regime laminar, cruzam-se no regime turbulento.', c: 't3-regimes' },
  { t: 'Número de Reynolds (Re)', a: ['Re', 'Reynolds'], d: 'Re = v · ρ · d / η, sem unidades. Re < 2000: laminar; 2000 a 4000: transição; Re > 4000: turbulento.', c: 't3-reynolds' },
  { t: 'Caudal crítico', d: 'Caudal a partir do qual Re atinge o valor crítico e o regime passa de laminar a turbulento. Para o mesmo fluido, varia diretamente com o raio do vaso.', c: 't3-reynolds' },
  { t: 'Vasoconstrição e vasodilatação', a: ['vasoconstrição', 'vasodilatação', 'músculo liso'], d: 'Diminuição e aumento do calibre dos vasos pelo músculo liso. São o principal meio de controlo do caudal.', c: 't3-circulacao' },
  { t: 'Sons de Korotkoff', a: ['Korotkoff', 'pressão arterial'], d: 'Sons ouvidos na medição da pressão arterial, produzidos pelo fluxo turbulento na artéria parcialmente comprimida pela braçadeira.', c: 't3-circulacao' },
  { t: 'Caudal (D)', a: ['débito', 'D = V/t'], d: 'Volume de líquido que passa numa secção do condutor por unidade de tempo: D = V / t (1 cm³ = 1 mL).', c: 't3-poiseuille' },
  { t: 'Lei de Poiseuille', a: ['Poiseuille', 'R⁴'], d: 'D = π · ΔP · R⁴ / (8 · η · L), em regime laminar: o caudal é proporcional à 4.ª potência do raio.', c: 't3-poiseuille' },
  { t: 'Resistência hidráulica (R<sub>h</sub>)', a: ['resistência hidráulica', 'R<sub>h</sub>', 'Rh'], d: 'R<sub>h</sub> = 8 · η · L / (π · R⁴), com ΔP = R<sub>h</sub> · D. Em poiseuille/cm³ (ΔP em N/m², D em cm³/s).', c: 't3-poiseuille' },
  { t: 'Gauge (G)', a: ['cateter', 'calibre do cateter'], d: 'Escala do calibre dos cateteres: quanto menor o número, maior o diâmetro (14G tem maior raio do que 22G).', c: 't3-poiseuille' },
  // Bioquímica
  { t: 'Célula', d: 'Unidade básica da vida.', c: 'bq1-celula' },
  { t: 'Procarionte', a: ['célula procariótica', 'bactéria'], d: 'Célula sem núcleo nem organelos membranares; o ADN, geralmente circular, está livre no citoplasma. Ex.: bactérias.', c: 'bq1-celula' },
  { t: 'Eucarionte', a: ['célula eucariótica'], d: 'Célula com ADN linear dentro de um núcleo e com organelos membranares. Ex.: células humanas, fungos e plantas.', c: 'bq1-celula' },
  { t: 'Organelo membranar', a: ['mitocôndria', 'organelo'], d: 'Compartimento da célula eucariótica delimitado por membrana, como a mitocôndria.', c: 'bq1-celula' },
  { t: 'Bioquímica', d: 'Estudo das reações químicas que ocorrem nos organismos vivos.', c: 'bq1-metabolismo' },
  { t: 'Metabolismo', d: 'Conjunto das reações químicas de degradação (catabolismo) e de síntese (anabolismo) da célula.', c: 'bq1-metabolismo' },
  { t: 'Catabolismo', a: ['degradação'], d: 'Degradação de moléculas para obter energia.', c: 'bq1-metabolismo' },
  { t: 'Anabolismo', a: ['biossíntese'], d: 'Síntese dos compostos de que a célula necessita, com consumo de energia.', c: 'bq1-metabolismo' },
  { t: 'Bioenergética', d: 'Ramo da bioquímica que estuda o fluxo de energia nas células vivas.', c: 'bq1-metabolismo' },
  { t: 'ATP', a: ['energia celular'], d: 'Molécula que a célula usa como fonte imediata de energia.', c: 'bq1-metabolismo' },
  { t: 'Insulina', d: 'Hormona de 51 aminoácidos (cadeia A com 21 e cadeia B com 30) que baixa a glicemia.', c: 'bq1-insulina' },
  { t: 'GLUT4', a: ['transportador de glicose'], d: 'Transportador que, por ação da insulina, passa das vesículas para a membrana e deixa entrar a glicose na célula.', c: 'bq1-insulina' },
  { t: 'Glicemia', a: ['hiperglicemia', 'hipoglicemia'], d: 'Concentração de glicose no sangue. Hiperglicemia: valor alto; hipoglicemia: valor baixo.', c: 'bq1-insulina' },
  { t: 'Glicogénio', d: 'Forma de reserva da glicose nas células animais, sobretudo no fígado e no músculo.', c: 'bq1-insulina' },
  { t: 'Hemoglobina S', a: ['anemia falciforme', 'HbS'], d: 'Hemoglobina com um aminoácido trocado, que deforma os eritrócitos em foice (anemia falciforme).', c: 'bq1-insulina' },
  { t: 'Aterosclerose', a: ['LDL', 'colesterol LDL'], d: 'Doença das artérias associada ao excesso de colesterol LDL.', c: 'bq1-insulina' },
  { t: 'Cariótipo', a: ['trissomia 21'], d: 'Conjunto dos cromossomas de uma célula. Na trissomia 21 mostra um cromossoma 21 a mais.', c: 'bq1-insulina' },
  { t: 'Bioelementos primários', a: ['bioelementos', 'CHONPS'], d: 'C, H, O, N, P e S: no conjunto, mais de 95 % da massa dos seres vivos.', c: 'bq1-bioelementos' },
  { t: 'Bioelementos secundários', a: ['eletrólitos'], d: 'Na, K, Ca, Cl e Mg: entre 0,1 e 4 % da massa.', c: 'bq1-bioelementos' },
  { t: 'Oligoelementos', a: ['elementos vestigiais', 'ferro', 'iodo'], d: 'Fe, I, Zn, Cu e F: menos de 0,1 % da massa, mas essenciais.', c: 'bq1-bioelementos' },
  { t: 'Composto orgânico', a: ['química orgânica'], d: 'Composto com esqueleto de carbono. O CO<sub>2</sub>, os carbonatos e os cianetos são exceções inorgânicas.', c: 'bq1-carbono' },
  { t: 'Ligação covalente', a: ['eletrões de valência'], d: 'Ligação por partilha de eletrões entre átomos. O carbono forma quatro.', c: 'bq1-carbono' },
  { t: 'Halogéneos', a: ['flúor', 'cloro', 'bromo', 'iodo'], d: 'Flúor, cloro, bromo e iodo: elementos que podem ligar-se ao carbono.', c: 'bq1-carbono' },
  { t: 'Fórmula molecular', a: ['fórmula condensada', 'fórmula de esqueleto'], d: 'Indica o número de átomos de cada elemento. A condensada mostra os grupos pela ordem; a de esqueleto mostra só as ligações entre carbonos.', c: 'bq1-carbono' },
  { t: 'Hidrocarboneto', d: 'Composto só com carbono e hidrogénio; apolar e insolúvel em água.', c: 'bq1-hidrocarbonetos' },
  { t: 'Alcano', a: ['C<sub>n</sub>H<sub>2n+2</sub>', 'saturado'], d: 'Hidrocarboneto só com ligações simples (saturado). Sufixo -ano.', c: 'bq1-hidrocarbonetos' },
  { t: 'Alceno', a: ['ligação dupla', 'insaturado'], d: 'Hidrocarboneto com ligação dupla C=C (insaturado). Sufixo -eno.', c: 'bq1-hidrocarbonetos' },
  { t: 'Alcino', a: ['ligação tripla'], d: 'Hidrocarboneto com ligação tripla C≡C (insaturado). Sufixo -ino.', c: 'bq1-hidrocarbonetos' },
  { t: 'Cicloalcano', d: 'Hidrocarboneto em anel, só com ligações simples.', c: 'bq1-hidrocarbonetos' },
  { t: 'Benzeno', a: ['aromático', 'anel aromático'], d: 'Anel plano C<sub>6</sub>H<sub>6</sub> com eletrões deslocalizados e seis ligações C–C iguais.', c: 'bq1-aromaticos' },
  { t: 'Fenilo', d: 'Grupo C<sub>6</sub>H<sub>5</sub>–: benzeno com menos um hidrogénio. Não confundir com fenol.', c: 'bq1-aromaticos' },
  { t: 'Aminoácidos aromáticos', a: ['fenilalanina', 'tirosina', 'triptofano'], d: 'Fenilalanina, tirosina e triptofano.', c: 'bq1-aromaticos' },
  { t: 'Ácido gordo', a: ['ácido oleico', 'ácido gordo insaturado'], d: 'Cadeia hidrocarbonada com um grupo –COOH. É saturado se só tiver ligações simples C–C e insaturado se tiver ligações duplas C=C.', c: 'bq1-aromaticos' },
  { t: 'Grupo funcional', a: ['R'], d: 'Átomo ou conjunto de átomos que determina as propriedades químicas de um composto.', c: 'bq1-alcoois' },
  { t: 'Álcool', a: ['hidroxilo', 'etanol', 'metanol', 'glicerol'], d: 'Composto com –OH ligado a um carbono saturado. Sufixo -ol.', c: 'bq1-alcoois' },
  { t: 'Fenol', a: ['paracetamol'], d: 'Composto com –OH ligado diretamente a um anel aromático.', c: 'bq1-alcoois' },
  { t: 'Éter', a: ['sevoflurano', 'éter dietílico'], d: 'Composto com um oxigénio entre dois grupos de carbono (R–O–R\').', c: 'bq1-alcoois' },
  { t: 'Carbonilo', a: ['C=O'], d: 'Grupo C=O, presente nos aldeídos e nas cetonas.', c: 'bq1-carbonilo' },
  { t: 'Aldeído', a: ['formaldeído', 'acetaldeído', 'formol'], d: 'Composto com carbonilo na extremidade da cadeia (–CHO). Sufixo -al.', c: 'bq1-carbonilo' },
  { t: 'Cetona', a: ['acetona', 'propanona'], d: 'Composto com carbonilo entre dois carbonos. Sufixo -ona.', c: 'bq1-carbonilo' },
  { t: 'Corpos cetónicos', a: ['cetoacidose'], d: 'Compostos produzidos no fígado a partir de ácidos gordos. Em excesso causam cetoacidose.', c: 'bq1-carbonilo' },
  { t: 'Ácido carboxílico', a: ['carboxilo', 'COOH', 'ácido láctico', 'ácido acético'], d: 'Composto com o grupo –COOH, que pode libertar H<sup>+</sup>. Sufixo -oico.', c: 'bq1-acidos' },
  { t: 'Éster', a: ['esterificação', 'aspirina'], d: 'Composto R–COO–R\', formado a partir de um ácido carboxílico e de um álcool, com libertação de água.', c: 'bq1-acidos' },
  { t: 'Triglicérido', a: ['triglicéridos', 'gordura'], d: 'Glicerol ligado a três ácidos gordos por ligações éster.', c: 'bq1-acidos' },
  { t: 'Amina', a: ['NH<sub>2</sub>', 'dopamina', 'adrenalina', 'histamina'], d: 'Composto derivado do amoníaco, de carácter básico (R–NH<sub>2</sub>).', c: 'bq1-acidos' },
  { t: 'Aminoácido', a: ['proteína'], d: 'Unidade das proteínas, com um grupo amina e um grupo carboxilo.', c: 'bq1-acidos' },
  { t: 'Hibridação', a: ['sp^3', 'sp^2', 'sp', 'orbitais híbridas'], d: 'Combinação de orbitais atómicas do carbono que determina a geometria: sp<sup>3</sup> tetraédrica (109,5°), sp<sup>2</sup> trigonal plana (120°) e sp linear (180°).', c: 'bq2-carbono' },
  { t: 'Ligação peptídica', a: ['péptido'], d: 'Ligação amida (–CO–NH–) entre dois aminoácidos. É plana e rígida, porque a ligação C–N tem carácter parcial de dupla.', c: 'bq2-carbono' },
  { t: 'Grupo principal', a: ['nomenclatura', 'IUPAC', 'sufixo'], d: 'Grupo funcional de maior prioridade na molécula; dá o sufixo ao nome e recebe o menor número possível.', c: 'bq2-nomenclatura' },
  { t: 'Amida', a: ['CONH', 'paracetamol'], d: 'Composto com o grupo –CO–N. Existe nas proteínas (ligação peptídica) e no paracetamol.', c: 'bq2-nomenclatura' },
  { t: 'Isómeros', a: ['isomeria'], d: 'Compostos diferentes com a mesma fórmula molecular.', c: 'bq2-isomeria' },
  { t: 'Isomeria plana', a: ['isomeria estrutural', 'isomeria constitucional', 'isomeria de função', 'isomeria de posição', 'isomeria de cadeia', 'isomeria de compensação', 'metameria'], d: 'Isomeria em que os átomos estão ligados por ordem diferente: de função, de posição, de cadeia, de compensação ou tautomeria.', c: 'bq2-isomeria' },
  { t: 'Tautomeria', a: ['tautómeros', 'ceto-enólica', 'enol'], d: 'Isomeria em que duas formas (por exemplo, ceto e enol) coexistem em equilíbrio, com mudança de posição de um H e da ligação dupla.', c: 'bq2-isomeria' },
  { t: 'Conformação', a: ['isomeria conformacional', 'eclipsada', 'alternada', 'Newman'], d: 'Disposição espacial que resulta da rotação em torno de ligações simples, sem quebrar ligações.', c: 'bq2-isomeria' },
  { t: 'Isomeria cis–trans', a: ['isomeria geométrica', 'gordura trans', 'retinal'], d: 'Estereoisomeria devida à falta de rotação da ligação dupla (ou de um anel): grupos do mesmo lado (cis) ou de lados opostos (trans).', c: 'bq2-isomeria' },
  { t: 'Carbono quiral', a: ['quiralidade', 'carbono assimétrico', 'C*'], d: 'Carbono sp<sup>3</sup> ligado a quatro grupos diferentes.', c: 'bq2-quiralidade' },
  { t: 'Enantiómeros', a: ['isomeria ótica', 'talidomida', 'levodopa'], d: 'Estereoisómeros que são imagens no espelho não sobreponíveis. Desviam a luz polarizada com o mesmo ângulo, em sentidos opostos.', c: 'bq2-quiralidade' },
  { t: 'Mistura racémica', a: ['racemato'], d: 'Mistura com quantidades iguais dos dois enantiómeros; não desvia o plano da luz polarizada.', c: 'bq2-quiralidade' },
  { t: 'Projeção de Fischer', a: ['D e L', 'D-glicose', 'L-aminoácidos'], d: 'Representação plana de um carbono quiral: linhas horizontais para a frente, verticais para trás. Usa-se para atribuir D e L.', c: 'bq2-quiralidade' },
  { t: 'Configuração R/S', a: ['R e S', 'Cahn-Ingold-Prelog'], d: 'Descrição do arranjo de cada carbono quiral por prioridades: R no sentido dos ponteiros do relógio e S no sentido contrário, com o grupo menos prioritário afastado do observador.', c: 'bq2-quiralidade' },
  { t: 'Ponte de hidrogénio', a: ['ligação de hidrogénio', 'pontes de hidrogénio'], d: 'Interação não covalente entre um H ligado a O, N ou F e um par de eletrões não partilhado de outro átomo eletronegativo.', c: 'bq2-agua' },
  { t: 'Calor específico', a: ['capacidade térmica'], d: 'Energia necessária para aumentar em 1 °C a temperatura de 1 g de uma substância. É elevado na água.', c: 'bq2-agua' },
  { t: 'Tensão superficial', a: ['coesão', 'surfactante'], d: 'Resistência da superfície de um líquido a ser estendida, devida à coesão entre as moléculas. Nos alvéolos, é reduzida pelo surfactante.', c: 'bq2-agua' },
  { t: 'Dissociação', a: ['hidratação', 'camada de solvatação'], d: 'Separação dos iões de um composto iónico, como o NaCl, quando se dissolve em água.', c: 'bq2-solvente' },
  { t: 'Ionização', a: ['ionizar'], d: 'Formação de iões a partir de moléculas neutras, como quando o HCl ou o ácido acético reagem com a água.', c: 'bq2-solvente' },
  { t: 'Anfipático', a: ['anfipática', 'fosfolípido', 'detergente'], d: 'Que tem uma parte hidrofílica e outra hidrofóbica, como os fosfolípidos e os sais biliares.', c: 'bq2-solvente' },
  { t: 'Micela', a: ['micelas', 'sais biliares'], d: 'Agregado esférico de moléculas anfipáticas, com as partes hidrofóbicas no interior e as hidrofílicas viradas para a água.', c: 'bq2-solvente' },
  { t: 'Hidrólise', a: ['lactase', 'lactose'], d: 'Quebra de uma ligação com consumo de uma molécula de água. É a reação da digestão.', c: 'bq2-solvente' },
  { t: 'Condensação', a: ['desidratação'], d: 'União de duas moléculas com libertação de uma molécula de água, como na formação de péptidos.', c: 'bq2-solvente' },
  { t: 'Osmose', a: ['pressão osmótica'], d: 'Passagem de água, através de uma membrana semipermeável, para o lado com maior concentração de solutos que não a atravessam.', c: 'bq2-osmose' },
  { t: 'Solução isotónica', a: ['tonicidade', 'hipotónica', 'hipertónica', 'soro fisiológico', 'NaCl 0,9 %'], d: 'Solução que não altera o volume das células. Na hipotónica, a célula incha; na hipertónica, perde água e encolhe.', c: 'bq2-osmose' },
  { t: 'Osmolalidade', a: ['mOsm', 'osmolaridade'], d: 'Quantidade de partículas de soluto por quilograma de água. No plasma, é cerca de 275 a 295 mOsm/kg.', c: 'bq2-osmose' },
  { t: 'Edema', a: ['líquido intersticial'], d: 'Acumulação excessiva de líquido no espaço intersticial.', c: 'bq2-osmose' },
  { t: 'Interação iónica', a: ['ponte salina'], d: 'Atração entre grupos com cargas opostas, como –COO<sup>−</sup> e –NH<sub>3</sub><sup>+</sup> em cadeias laterais de proteínas.', c: 'bq2-interacoes' },
  { t: 'Forças de van der Waals', a: ['dipolo', 'dispersão de London'], d: 'Interações fracas e de curto alcance entre dipolos permanentes, induzidos ou instantâneos.', c: 'bq2-interacoes' },
  { t: 'Interações hidrofóbicas', a: ['efeito hidrofóbico'], d: 'Agregação de grupos apolares em água, favorecida sobretudo pelo aumento de entropia da água libertada.', c: 'bq2-interacoes' },
  { t: 'Desnaturação', a: ['desnaturar'], d: 'Perda da forma tridimensional de uma proteína, com perda de função, sem quebra das ligações peptídicas.', c: 'bq2-interacoes' },
  { t: 'Ácido e base (Brønsted–Lowry)', a: ['Brønsted', 'base conjugada', 'ácido conjugado'], d: 'Um ácido cede H<sup>+</sup>; uma base aceita H<sup>+</sup>. Um par conjugado difere apenas num H<sup>+</sup>.', c: 'bq2-ph' },
  { t: 'pH', a: ['acidez', 'escala de pH'], d: 'Medida da concentração de H<sub>3</sub>O<sup>+</sup>: pH = −log [H<sub>3</sub>O<sup>+</sup>]. Uma unidade corresponde a um fator de 10.', c: 'bq2-ph' },
  { t: 'Ka e pKa', a: ['constante de acidez', 'ácido forte', 'ácido fraco'], d: 'Medidas da força de um ácido. Quanto maior o K<sub>a</sub> e menor o pK<sub>a</sub>, mais forte é o ácido.', c: 'bq2-ph' },
  { t: 'Produto iónico da água', a: ['Kw', 'pOH'], d: 'K<sub>w</sub> = [H<sub>3</sub>O<sup>+</sup>] × [OH<sup>−</sup>] = 1,0 × 10<sup>−14</sup> a 25 °C.', c: 'bq2-ph' },
  { t: 'Tampão', a: ['bicarbonato', 'HCO3'], d: 'Mistura de um ácido fraco e da sua base conjugada, que atenua as variações de pH.', c: 'bq2-tampoes' },
  { t: 'Acidose e alcalose', a: ['acidemia', 'alcalemia', 'Kussmaul'], d: 'Processos que tendem a baixar (acidose) ou a subir (alcalose) o pH do sangue. Podem ser de origem respiratória ou metabólica.', c: 'bq2-tampoes' },
  { t: 'Gasometria arterial', a: ['PaCO2', 'gasimetria'], d: 'Análise do sangue arterial que mede o pH, a PaCO<sub>2</sub> e a PaO<sub>2</sub> e indica o HCO<sub>3</sub><sup>−</sup>.', c: 'bq2-tampoes' },
  { t: 'Monómero e polímero', a: ['macromolécula', 'polissacarídeo', 'ácido nucleico'], d: 'O monómero é a unidade que se repete; o polímero é a cadeia formada por muitos monómeros.', c: 'bq2-organizacao' },
  { t: 'Complexo supramolecular', a: ['ribossoma', 'membrana', 'cromossoma'], d: 'Conjunto organizado de macromoléculas (e lípidos), unido sobretudo por interações não covalentes.', c: 'bq2-organizacao' }
];
