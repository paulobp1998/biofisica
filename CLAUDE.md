# Biofísica e Bioquímica — question bank rules

Static quiz site for 1st-year Nursing students (Licenciatura em Enfermagem, Portugal).
Question banks live in `js/data/topicN.js` (topics 1–5: 1 Força/Equilíbrio/Alavancas, 2 Elasticidade/Osteomedular, 3 Hidrodinâmica, 4 Hidrostática, 5 Física atómica e nuclear), each a `const TOPIC_N_QUESTIONS = [ ... ];` array.

## Working efficiently

- Do NOT read a whole `topicN.js` file (the full ones are ~3,800 lines). To learn the format, read only the first ~40 lines of `js/data/topic1.js`. To find the next free ID, read only the last ~30 lines (`tail -n 30`).
- Write new questions straight into the file (append before the closing `];`). Do not print them in chat; reply with a short summary (IDs added, subtopics covered).
- Work in batches of 10–20 questions.
- Run the validation script below after each batch.

## Bioquímica section

- Second subject on the same site, kept apart by the home-page switch (`SUBJECTS`, `getSubject()`, `subjectOfTopic()`, `subjectQuestions()` in `js/questions-data.js`; choice saved in `biofisica_subject`). Any new view that lists questions, topics or stats must use the subject helpers, so the two subjects never mix.
- Topic IDs 11–19 = Bioquímica topics 1–9. Always display with `topicLabel()` ("Tópico 1" / "Bioquímica, Tópico 1"), never "Tópico 11".
- Topic 1 (Introdução à Bioquímica e compostos orgânicos): `js/data/bq-topic1.js` (`BQ_TOPIC_1_QUESTIONS`), 200 questions, IDs 11001–11200. Topic 2 (Carbono, interações não covalentes e água): `js/data/bq-topic2.js` (`BQ_TOPIC_2_QUESTIONS`), 200 questions, IDs 12001–12200. Next topics: `bq-topicN.js`, IDs (10+N)001 onwards.
- Theory blocks and the question ranges of each concept are in `js/study-content.js` (`bq1-*`, `bq2-*`). Questions are ordered by concept, so a replacement question must stay within the same concept range.
- Same object format, language and distractor rules as below. Questions come from the lecture content, but never mention slides, pages, figures or "a aula".
- **Slide body only:** every Bioquímica question, theory block and glossary entry must be answerable from the slide body alone (text and figures). Facts, names or numbers found only in the PowerPoint speaker notes, or nowhere in the deck, must not be needed. New clinical scenarios are fine if the answer can be reasoned out from the slide body.
- Formulas with `<sub>`/`<sup>` (CH<sub>3</sub>, H<sup>+</sup>); bonds with an en dash (CH<sub>3</sub>–CH<sub>2</sub>–OH, –COOH).
- Accuracy: β-hidroxibutirato counts as a "corpo cetónico" but is not chemically a ketone; CO<sub>2</sub>, carbonates and cyanides are inorganic although they contain carbon; "apolar" applies to hydrocarbons, not to all organic compounds; a fenol has the –OH directly on the aromatic ring, so it is not an álcool; bacteria have DNA but no nucleus or mitochondria.

## Class quizzes (Arena)

`js/data/class-quizzes.js` (`CLASS_QUIZ_QUESTIONS`) holds 5 fixed quizzes (A–E) × 20 conceptual, no-calculation questions (45 s each), 5 per topic 1–4. IDs 9001–9100; the extra `"quiz"` field groups them. They are separate from the student bank and appear in the Arena as read-only built-in quizzes (never stored or synced). Same object rules as below.

## Question object

```js
{
  "id": 1201,
  "topicId": 1,
  "question": "…",
  "options": ["…", "…", "…", "…"],
  "correctIndex": 2,
  "explanation": "…",
  "distractorAnalysis": [
    "Está incorreta: …",
    "Está incorreta: …",
    "Está incorreta: …"
  ],
  "nursingApplication": "…"
}
```

- IDs: topic N uses the range N001–N999, consecutive, never reused. Topic 1 has 200 questions (1001–1200); topic 2 has 200 (2201–2404; 2234, 2235, 2273 and 2298 were removed because they relied on k = E·A/L₀, and their IDs stay unused). Topic 3 has 200 (3001–3208; 3096, 3097, 3098, 3100, 3110, 3144, 3145 and 3147 were removed because the lecture slides do not cover them, and their IDs stay unused). Topic 4 has 200 (4001–4200) and topic 5 has 200 (5001–5200). Students see only topics listed in `UNLOCKED_TOPIC_IDS` in `js/questions-data.js` (currently 1–5, 11 and 12). Always confirm the last ID with `tail` before adding.
- Exactly 4 options. Exactly 3 entries in `distractorAnalysis`, one per WRONG option, **in the same order as the wrong options appear** (skip the correct index).
- Each distractor entry starts with "Está incorreta:" and says *why* that option is wrong. It must not just restate the option.
- `correctIndex` must be balanced across a batch (roughly equal counts of 0, 1, 2, 3).
- Valid JSON-style syntax: double quotes, no trailing commas, no unescaped quotes inside strings.
- Calculation questions also get `"solution"` (after `explanation`): 3–6 steps, each starting with `Dados:`, `Conversão:` (optional), `Fórmula:`, `Substituição:`, `Resultado:` (must match the correct option), `Conclusão:` (optional).
- Optional `"figure"` (after `question`; types in `js/question-figures.js`): only where the drawing helps to solve the item. It shows only stem data (unknown as `?`) and must never give the answer away (e.g. no figure when the question asks for the lever class).

## Language (European Portuguese)

- PT-PT, post-1990 spelling (Acordo Ortográfico): "ação", "direção", "deem", "facto", "utente", "equipa", "ecrã".
- Decimal comma: 9,8 m/s², 0,15 m, 82,75 N. Never 9.8.
- Physics symbols keep their case: m, g, F, P, N, b, M, p. Never capitalise the first letter of a formula ("G = 9,8" is wrong: G is the universal gravitational constant).
- Subscripts: write `F<sub>E</sub>`, `P<sub>t</sub>`, `P<sub>n</sub>` (HTML `<sub>`), never `F_E` or `P_t`. Superscripts use `<sup>`. Multi-letter subscripts too (`M<sub>total</sub>`). Resultant force/moment: `F<sub>R</sub>`, `M<sub>R</sub>`. In lever questions: potent force `F<sub>Potente</sub>`, resistive force `F<sub>Resis.</sub>`, resistive moment/arm `M<sub>Resis.</sub>`, `b<sub>Resis.</sub>`, `d<sub>Resis.</sub>` potent-side arm/moment `b<sub>Potente</sub>`, `M<sub>Potente</sub>`; effort side `F<sub>E</sub>`, `d<sub>E</sub>`.
- Units: N, kg, m, s, N·m. In topics 1–3, stress, pressure and Young's modulus are always in N/m² (course convention): never write Pa, kPa, MPa, GPa or "pascal"; write powers of ten instead (e.g. 3,0 × 10⁶ N/m²). Do not use k = E·A/L₀ (not in the course). Forces always in N, never "quilos" or "kg". Say "carga de 15 kg", not "peso de 15 kg".
- Use g = 9,8 m/s² (course convention).
- Topic 3 (Hidrodinâmica) follows the lecture exercises' units: Reynolds uses v in cm/s, ρ in g/cm³, d in cm, η in poise; Poiseuille and R<sub>h</sub> use ΔP in N/m², η in poiseuille (1 poiseuille = 10 poise), R and L in cm, D in cm³/s or mL/h, R<sub>h</sub> in poiseuille/cm³. Never use dyn or dyn/cm². π ≈ 3,14. Caudal is D (never Q). Reynolds uses the diameter d; Poiseuille uses the radius R. Thresholds: Re < 2000 laminar, 2000–4000 transição, > 4000 turbulento.
- Topic 4 (Hidrostática) follows the lecture's pressure units: Pa, kPa, atm and mmHg (1 mmHg ≈ 133,3 Pa; 1 atm = 760 mmHg ≈ 101 325 Pa). Area is S (P = F/S); ρ is "massa volúmica" in kg/m³ (mercúrio 13 600, água/soro 1000, sangue 1060); lei fundamental ΔP = ρ·g·h; ≈ 0,78 mmHg por cm de desnível no sangue.
- Topic 5 (Física atómica e nuclear): "eletrão", "protão", "neutrão", "TAC"; N = A − Z; 1 Gy = 100 rad; dose ranges and effects exactly as in the lecture slides.
- Round results consistently (e.g. 20/1,2 = 16,7, not 16,6).

## Scientific rules (errors already found in this bank; do not repeat them)

- Inclined plane: P_n and P_t are the weight components **perpendicular** and **parallel to the plane**, not "vertical/horizontal". N = P·cos θ, P_t = P·sin θ. A body only slides if P_t exceeds maximum static friction.
- Friction: it is the **maximum** static friction (μe) that is greater than kinetic friction. Static friction adjusts to the applied force and can be smaller than kinetic friction. Wheeled stretchers/wheelchairs mostly involve rolling resistance and inertia, so for static vs kinetic friction use sliding examples (patient on a sheet, a box).
- Fr = 0 does not rule out rotation (a couple/binário has Fr = 0 and M ≠ 0). Full equilibrium needs Fr = 0 **and** Mr = 0.
- Newton's 1st law: "a menos que atue uma força resultante não nula"; a moving body keeps **MRU**.
- Weight acts on the body and is exerted by the Earth. The force on the mattress is the patient's contact force (the reaction to N). N and P are not an action–reaction pair.
- Third law equalises **forces**, not pressures (contact areas differ).
- A load held away from the trunk creates a **flexor** moment on the lumbar spine; the extensor muscles balance it.
- Impact force depends on the **body's** deceleration during impact (very short), not on the vehicle's braking deceleration.
- Interface pressure (skin–mattress) ≠ capillary blood pressure. Say "pressão de interface sobre o sacro".
- Standing posture is stabilised by muscles (inverted pendulum); avoid calling it "equilíbrio estável" in the strict sense. Prefer "maior margem de estabilidade".
- Point of application belongs to forces (bound vectors), not to every vector. Call them "elementos", not "componentes".
- Keep notation consistent within a question (b_E or d_E, not both; F_R, not F_r).
- Tiptoe (heel raise) is a contested lever example: Achilles tension is ~2–2,5 × body weight (single leg). Never claim it needs "little effort".

## Distractor quality

- Distractors must be **plausible misconceptions** students actually have (wrong formula inversion, mass vs weight, force vs pressure, wrong lever class, sign errors), not absurdities ("telepatia", "levitação", "plasticina", "olhos vendados").
- The correct option must NOT systematically be the longest one. Keep the 4 options similar in length and structure. (In topic1 the correct answer was the longest 72 % of the time; avoid this.)
- Avoid "sempre", "nunca", "exclusivamente" unless physically exact.
- For numeric items, each distractor should come from a specific, named calculation error (e.g. "dividir em vez de multiplicar", "esquecer g", "cm em vez de m").
- One unambiguous correct answer. The stem must contain every value an option relies on.

## Question content

- Test understanding and application of physics, not memorisation of slide wording ("destacada com ponto de exclamação", "rotulados na imagem").
- Prefer short clinical scenarios with numbers that a 1st-year student can solve by hand.

## nursingApplication

- One sentence, concrete and realistic: a specific clinical situation, device or procedure.
- No exaggerations or invented norms ("protocolo internacional obrigatório", "previne hérnias discais", "drasticamente").
- Follow current guidance. Example: repositioning frequency is individualised (EPUAP/NPIAP 2019), not a fixed "2 em 2 horas".
- Do not write generic filler ("Consolida a tabela…", "Resolução rigorosa do exercício…").

## Validation (run after each batch)

```bash
python3 -I - js/data/topic1.js <<'EOF'
import json, re, sys
s = open(sys.argv[1], encoding="utf8").read()
Q = json.loads(s[s.index("["):s.rindex("]")+1])
ids = [q["id"] for q in Q]
assert len(ids) == len(set(ids)), "duplicate ids"
dist = [0]*4; longest = 0
for q in Q:
    assert len(q["options"]) == 4 and len(q["distractorAnalysis"]) == 3, q["id"]
    assert all(d.startswith("Está incorreta:") for d in q["distractorAnalysis"]), q["id"]
    dist[q["correctIndex"]] += 1
    L = [len(o) for o in q["options"]]
    longest += L[q["correctIndex"]] == max(L)
    if re.search(r"\d\.\d", json.dumps(q, ensure_ascii=False)): print("decimal point:", q["id"])
    if re.search(r"(?<![A-Za-z0-9_])[A-Za-zα-ω]_[A-Za-z0-9]", json.dumps(q, ensure_ascii=False)): print("underscore subscript:", q["id"])
print(f"{len(Q)} questions, correctIndex {dist}, correct=longest {longest/max(len(Q),1):.0%}")
EOF
```

Change the path for other topics. If the file does not parse as JSON (e.g. trailing commas), fix the syntax first.

## Review before finishing

For every new question, check: (1) the marked answer is correct; (2) no other option is also correct; (3) formulas, units, numbers and signs in the explanation and distractor analysis are right; (4) the nursing application is plausible.

## Owner rules (for cloud sessions; locally the owner's global CLAUDE.md also applies)

- Claude Pro only: `haiku`, `sonnet`, `opus`, set explicitly on every subagent (`reviewer` fact-checks new questions). If anything mentions usage credits, extra usage or overage, stop and say so. Everything stays 100% free.
- Follow the `token-efficient` skill; ask its lineup question only when the first task is non-trivial. Talk to the owner in English.
- Git (standing authorization): after changing this repo, run the validation above, commit (never secrets or .env), push, and if on a branch, open a PR and merge it into `main`. Stop and report on failing checks, conflicts or a rejected push. Never force-push.
