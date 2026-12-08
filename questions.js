/*
 * The paper. Replace this file to change the mock; nothing else needs to change.
 *
 * Glasgow Neuro Year 1 mock: 50 questions in shuffled order.
 * The comment above each question says which section of the committee's
 * document it came from and its number in that section.
 * The options inside most questions were reordered so that the correct
 * answers are spread evenly over A to E, so the letters differ from the
 * committee's document.
 *
 * Each question:
 *   stem     the question text. Leave a blank line between paragraphs.
 *            Lines written as  Label | value | range  become a small table,
 *            and a line ending in ":" just above them becomes its heading.
 *   options  two to five options, lettered A to E, shown in this order.
 *   answer   the letter of the correct option.
 *   rationale_correct / rationale_distractors / summary   the explanation
 *            shown in the review after submitting. In rationale_correct a
 *            blank line starts a new paragraph and lines starting with "- "
 *            become a bullet list.
 *   group    optional. Questions sharing a group are scored together in the
 *            "By topic" bars of the review. Never shown during the exam.
 *   topic    optional. A short label shown in the review only.
 *   image / image_caption   optional. A file in the images folder.
 *
 * Change `id` whenever the questions change, so nobody resumes an old attempt.
 */
window.MOCK_PAPER = {
  id: "gn-mock-y1-2026-12-v1",
  title: "Glasgow Neuro Year 1 Mock",
  durationMinutes: 60,

  // Collecting results. resultsUrl is the Google Sheet web app address that
  // receives each finished attempt. While it is empty nothing is sent and
  // everything stays on the student's device.
  collectEmail: true,
  resultsUrl:
    "https://script.google.com/macros/s/AKfycbwtR_Wblhrr3qu_54O0Ap62s9TZ8fozqvDZAgu4Q9tXlk4xhB5xFAKJ7vi8EWctSXzP/exec",

  // Asked under the email box on the start screen. The student must choose
  // Yes or No to start. The answer goes to the results sheet in a column
  // named "Feedback: " followed by sheetLabel.
  consent: {
    question:
      "Do you consent to the use of your answers for research or service evaluation purposes? (All your results will be anonymised.)",
    sheetLabel: "Consent for research or service evaluation",
  },

  // Asked after submitting and before the score is shown.
  //   type "rating": a scale from min to max.   type "text": a comment box.
  //   Ratings must be answered to see the score. Text boxes are optional
  //   unless they say required: true; a required box tells the student to
  //   type N/A if they have nothing to say.
  //   heading: optional, shown above the question to start a new section.
  //   Each label becomes a column in the results sheet, so keep them different.
  feedback: [
    {
      id: "conf_before_skin",
      type: "rating",
      heading:
        "Rate your confidence in each topic BEFORE sitting this mock, from 1 (very poor) to 5 (very high)",
      label: "Skin, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_msk",
      type: "rating",
      label: "Musculoskeletal, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_bleeding",
      type: "rating",
      label: "Bleeding and coagulation, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_immunity",
      type: "rating",
      label: "Infection and immunity, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_neoplasia",
      type: "rating",
      label: "Cell cycle and neoplasia, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_neuro",
      type: "rating",
      label: "Neurology, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_cardioresp",
      type: "rating",
      label: "Cardiovascular and respiratory, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_gi",
      type: "rating",
      label: "Gastrointestinal, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_gu",
      type: "rating",
      label: "Genitourinary, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_senses",
      type: "rating",
      label: "Special senses, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_vs",
      type: "rating",
      label: "Vocational studies, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_sim",
      type: "rating",
      label: "Science in medicine, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_bls",
      type: "rating",
      label: "Basic life support, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_pharm",
      type: "rating",
      label: "Pharmacology, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_embryo",
      type: "rating",
      label: "Embryology, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_skin",
      type: "rating",
      heading:
        "Rate your confidence in each topic AFTER sitting this mock, from 1 (very poor) to 5 (very high)",
      label: "Skin, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_msk",
      type: "rating",
      label: "Musculoskeletal, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_bleeding",
      type: "rating",
      label: "Bleeding and coagulation, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_immunity",
      type: "rating",
      label: "Infection and immunity, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_neoplasia",
      type: "rating",
      label: "Cell cycle and neoplasia, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_neuro",
      type: "rating",
      label: "Neurology, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_cardioresp",
      type: "rating",
      label: "Cardiovascular and respiratory, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_gi",
      type: "rating",
      label: "Gastrointestinal, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_gu",
      type: "rating",
      label: "Genitourinary, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_senses",
      type: "rating",
      label: "Special senses, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_vs",
      type: "rating",
      label: "Vocational studies, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_sim",
      type: "rating",
      label: "Science in medicine, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_bls",
      type: "rating",
      label: "Basic life support, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_pharm",
      type: "rating",
      label: "Pharmacology, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_embryo",
      type: "rating",
      label: "Embryology, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "useful",
      type: "rating",
      heading:
        "About the mock",
      label: "How useful was this mock for your Year 1 exam preparation?",
      lowLabel: "Not useful",
      highLabel: "Very useful",
    },
    {
      id: "difficulty",
      type: "rating",
      label: "How did you find the overall difficulty?",
      lowLabel: "Very easy",
      highLabel: "Very hard",
    },
    {
      id: "time_allowed",
      type: "rating",
      label: "How did you find the time allowed (60 minutes for 50 questions)?",
      lowLabel: "Very low",
      highLabel: "Very comfortable",
    },
    {
      id: "reflects_teaching",
      type: "rating",
      label: "How well did the questions reflect what you've been taught in Year 1?",
      lowLabel: "Not at all",
      highLabel: "Very closely",
    },
    {
      id: "unclear_questions",
      type: "text",
      heading: "Anything to tell us?",
      label:
        "Were any questions unclear, or do you think an answer is wrong? Please give the question number.",
    },
    {
      id: "topics_next",
      type: "text",
      label:
        "Any topics you'd like Glasgow Neuro to cover next?",
    },
    {
      id: "other_comments",
      type: "text",
      label:
        "Any other comments?",
    },
  ],

  questions: [
    // 1. Immunity Q4 (options reordered)
    {
      type: "sba",
      group: "Infection and immunity",
      topic: "Bruton's agammaglobulinaemia",
      stem: "A patient with Bruton's agammaglobulinaemia has absent mature B cells.\n\nWhich infection would this patient have particular difficulty defending against?",
      options: {
        A: "Intracellular viral infections only",
        B: "Mycobacterial infections only",
        C: "Helminths only",
        D: "Extracellular encapsulated bacteria",
        E: "Fungal infections only",
      },
      answer: "D",
      rationale_correct:
        "Antibodies are particularly important for opsonisation and clearance of encapsulated organisms such as Streptococcus pneumoniae and Haemophilus influenzae.",
      rationale_distractors: {
        A: "Intracellular viruses are dealt with mainly by cytotoxic T cells and natural killer cells, which are intact in this condition.",
        B: "Mycobacteria live inside macrophages and are controlled by T cells, which are intact in this condition.",
        C: "Worm infection is not the typical problem. Patients without antibodies present with recurrent infections by encapsulated bacteria.",
        E: "Fungal infections are controlled mainly by T cells and phagocytes, which are intact in this condition.",
      },
    },

    // 2. GI Q1 (options reordered)
    {
      type: "sba",
      group: "Gastrointestinal",
      topic: "Hypokalaemia in bulimia nervosa",
      stem: "A young woman with bulimia nervosa presents with muscle weakness and palpitations. Blood tests reveal significant hypokalaemia.\n\nWhich potentially life-threatening complication is she most at risk of developing?",
      options: {
        A: "Iron deficiency anaemia",
        B: "Acute pancreatitis",
        C: "Hepatic encephalopathy",
        D: "Hyperglycaemia",
        E: "Ventricular arrhythmia",
      },
      answer: "E",
      rationale_correct:
        "Repeated vomiting causes loss of hydrogen and potassium ions, leading to metabolic alkalosis and hypokalaemia. Severe hypokalaemia can precipitate dangerous cardiac arrhythmias and sudden cardiac death.",
      rationale_distractors: {
        A: "Iron deficiency anaemia is not caused by a low potassium and develops slowly. It is not the immediate threat to her life.",
        B: "Acute pancreatitis is usually caused by gallstones or alcohol. It is not a consequence of a low potassium.",
        C: "Hepatic encephalopathy happens in liver failure, when toxins such as ammonia build up. Nothing here points to liver disease.",
        D: "Hyperglycaemia is not the dangerous consequence of a low potassium and would not explain her palpitations.",
      },
    },

    // 3. SiM Q1 (options reordered)
    {
      type: "sba",
      group: "Science in medicine",
      topic: "Cycle of Enquiry: Apply",
      stem: "An illustration of the steps of the Cycle of Enquiry is shown below.\n\nWhich of the following explanations best fits the step pointed at by the asterisk?",
      image: "images/p20-x49.jpg",
      image_caption: "The Cycle of Enquiry",
      options: {
        A: "Incorporating evidence into decisions",
        B: "Searching the evidence",
        C: "Evaluating the process through an audit",
        D: "Formulating the clinical question",
        E: "Criticising the evidence",
      },
      answer: "A",
      rationale_correct:
        "The cycle follows the 5 A's: Ask (formulating the clinical question), Acquire (searching the evidence), Appraise (appraising the evidence), Apply (incorporating evidence into decisions) and Assess (evaluating the process through an audit). The asterisk sits after Appraise and before Assess, so it marks Apply.",
      rationale_distractors: {
        B: "Searching the evidence is Acquire, the step between Ask and Appraise.",
        C: "Evaluating the process through an audit is Assess, which is already labelled in the diagram and comes after the asterisk.",
        D: "Formulating the clinical question is Ask, the first step, which is already labelled in the diagram.",
        E: "Criticising the evidence is Appraise, which is already labelled in the diagram and comes just before the asterisk.",
      },
    },

    // 4. MSK Q4 (options reordered)
    {
      type: "sba",
      group: "Musculoskeletal",
      topic: "ATP in the cross-bridge cycle",
      stem: "During skeletal muscle contraction, ATP stores become depleted.\n\nWhich event in the cross-bridge cycle would be affected first?",
      options: {
        A: "Release of calcium from the sarcoplasmic reticulum",
        B: "Detachment of myosin heads from actin",
        C: "Propagation of the action potential along the T-tubules",
        D: "Binding of calcium to troponin",
        E: "Exposure of myosin-binding sites on actin",
      },
      answer: "B",
      rationale_correct:
        "ATP binding to myosin is required for cross-bridge detachment. In the absence of ATP, myosin remains attached to actin, producing a state similar to rigor mortis.",
      rationale_distractors: {
        A: "Calcium leaves the sarcoplasmic reticulum through channels that open when the T-tubule is depolarised, which does not use ATP directly. It is pumping calcium back in that needs ATP.",
        C: "The action potential travelling along the T-tubules is part of excitation, before the cross-bridge cycle begins, and relies on ion gradients that are already in place.",
        D: "Calcium binds to troponin without needing ATP, so this step still happens.",
        E: "The myosin-binding sites are uncovered when calcium binds troponin and tropomyosin moves aside. This step does not use ATP.",
      },
    },

    // 5. CardioResp Q2 (options reordered)
    {
      type: "sba",
      group: "Cardiovascular and respiratory",
      topic: "Hypertrophic cardiomyopathy",
      stem: "A 19-year-old male footballer collapses during a match and is resuscitated. He had previously noticed palpitations and breathlessness on exertion. His father died suddenly aged 41. Examination reveals an ejection systolic murmur that gets louder when he performs the Valsalva manoeuvre. Echocardiography shows asymmetric thickening of the interventricular septum.\n\nWhich of the following best describes the inheritance pattern and genetic basis of his most likely diagnosis?",
      options: {
        A: "Mitochondrial inheritance, caused by mutations in mitochondrial DNA, with transmission from affected mothers only",
        B: "Autosomal recessive, caused by mutations in genes encoding sarcomeric proteins, with a 25% chance of an affected child if both parents are carriers",
        C: "Autosomal dominant, caused by mutations in the fibrillin-1 gene, with a 50% chance of transmission to each child",
        D: "X-linked recessive, caused by mutations in the dystrophin gene, with transmission from mothers to sons only",
        E: "Autosomal dominant, caused by mutations in genes encoding sarcomeric proteins, with a 50% chance of transmission to each child",
      },
      answer: "E",
      rationale_correct:
        "This is familial hypertrophic cardiomyopathy (HCM). It is inherited in an autosomal dominant pattern, so one mutated copy of the gene is enough to cause disease, and each child of an affected parent has a 50% chance of inheriting it. The mutations are usually in genes encoding sarcomeric proteins, most commonly β-myosin heavy chain (MYH7) and myosin-binding protein C (MYBPC3). Penetrance and severity are variable, so some carriers have few or no symptoms.\n\nTypical clinical features include exertional breathlessness, chest pain, palpitations, syncope and sudden cardiac death in young people, often during exercise. Asymmetric septal hypertrophy can obstruct the left ventricular outflow tract, causing an ejection systolic murmur that gets louder with the Valsalva manoeuvre because ventricular filling falls.",
      rationale_distractors: {
        A: "Mitochondrial DNA is inherited only from the mother, so it would not explain a condition that appears to have come from his father.",
        B: "The sarcomeric protein genes are right, but the inheritance is autosomal dominant, not recessive. A father who died suddenly at 41 fits a condition passed down from an affected parent.",
        C: "Fibrillin-1 mutations cause Marfan syndrome, which is autosomal dominant but affects the aortic root and heart valves rather than causing asymmetric thickening of the septum.",
        D: "Dystrophin mutations cause Duchenne and Becker muscular dystrophy. An X-linked condition cannot pass from a father to his son.",
      },
    },

    // 6. Immunity Q2 (options reordered)
    {
      type: "sba",
      group: "Infection and immunity",
      topic: "Secondary immune response",
      stem: "A patient receives a booster vaccination 10 years after their primary immunisation.\n\nCompared with the primary response, the secondary response is characterised by which of the following?",
      options: {
        A: "A lower peak antibody concentration",
        B: "Faster antibody production due to memory lymphocytes",
        C: "Predominantly IgM production and a long lag period",
        D: "Absence of clonal expansion",
        E: "Reduced antibody affinity",
      },
      answer: "B",
      rationale_correct:
        "Memory lymphocytes made during the primary response survive for years. When the antigen is met again they are activated quickly, so antibody appears after a shorter lag, reaches a higher peak, is mainly IgG and binds the antigen more tightly.",
      rationale_distractors: {
        A: "The peak antibody concentration is higher in the secondary response, not lower, and it lasts longer.",
        C: "Mainly IgM after a long lag period describes the primary response. The secondary response is quicker and is mostly IgG.",
        D: "Clonal expansion still happens. Memory cells multiply rapidly when they meet the antigen again, which is why the response is so strong.",
        E: "Antibody affinity is higher in the secondary response, not lower, because memory B cells have already been through affinity maturation.",
      },
    },

    // 7. GU Q3 (options reordered)
    {
      type: "sba",
      group: "Genitourinary",
      topic: "Proximal tubule damage",
      stem: "A renal biopsy demonstrates extensive destruction of proximal convoluted tubules while the glomeruli remain structurally normal.\n\nWhich abnormality would be expected first?",
      options: {
        A: "Increased renin secretion",
        B: "Failure of bladder emptying",
        C: "Reduced glucose filtration",
        D: "Glycosuria despite normal blood glucose levels",
        E: "Haematuria with red cell casts",
      },
      answer: "D",
      rationale_correct:
        "Glucose is freely filtered at the glomerulus but normally reabsorbed in the proximal convoluted tubule. Damage to this segment results in urinary glucose loss even when plasma glucose concentrations are normal.",
      rationale_distractors: {
        A: "Renin is released by the juxtaglomerular cells, which lie beside the glomerulus, in response to a fall in blood pressure or in sodium delivery. It is not the first or most direct result of proximal tubule damage.",
        B: "Bladder emptying depends on the detrusor muscle and its nerve supply, not on the kidney tubules.",
        C: "Glucose is filtered at the glomerulus, and the glomeruli are normal here, so filtration is unchanged. It is reabsorption that fails.",
        E: "Haematuria with red cell casts points to disease of the glomeruli, which are structurally normal here.",
      },
    },

    // 8. MSK Q3 (options reordered)
    {
      type: "sba",
      group: "Musculoskeletal",
      topic: "Osteoarthritis",
      stem: "A 68-year-old woman presents with chronic hip pain and stiffness that worsens with activity. Imaging reveals narrowing of the joint space and osteophyte formation.\n\nWhich pathological change was most likely the initiating event in her disease?",
      options: {
        A: "Infection of the synovial fluid",
        B: "Haemorrhage into the joint cavity",
        C: "Loss and degeneration of articular hyaline cartilage",
        D: "Autoimmune destruction of the synovial membrane",
        E: "Crystal deposition within the joint cavity",
      },
      answer: "C",
      rationale_correct:
        "Osteoarthritis is primarily caused by progressive degeneration of the articular cartilage, leading to altered joint mechanics, osteophyte formation, and subchondral bone changes.",
      rationale_distractors: {
        A: "Infected synovial fluid is septic arthritis, an acute illness with a hot, swollen joint and fever, not a slow history of pain on activity.",
        B: "Bleeding into a joint (haemarthrosis) follows injury or a bleeding disorder such as haemophilia and causes sudden swelling.",
        D: "Autoimmune attack on the synovium is the mechanism of rheumatoid arthritis, which typically causes symmetrical swelling of the small joints, prolonged morning stiffness and erosions rather than osteophytes.",
        E: "Crystals in the joint cause gout or pseudogout, which present as sudden attacks of a hot, swollen, very painful joint.",
      },
    },

    // 9. Immunity Q1 (options reordered)
    {
      type: "sba",
      group: "Infection and immunity",
      topic: "CD4 helper T cells in HIV",
      stem: "A patient with HIV develops a progressive reduction in CD4⁺ T-cell numbers.\n\nWhich immune process is most likely to become impaired first?",
      options: {
        A: "Histamine release from mast cells",
        B: "Barrier function of the skin and mucous membranes",
        C: "Activation of B cells by helper T cells",
        D: "Production of complement proteins by the liver",
        E: "Neutrophil migration into tissues",
      },
      answer: "C",
      rationale_correct:
        "CD4⁺ helper T cells are central coordinators of adaptive immunity. Their loss impairs both antibody-mediated immunity (via B-cell activation) and cell-mediated immunity, contributing to susceptibility to opportunistic infections.",
      rationale_distractors: {
        A: "Mast cells are not CD4 T cells, and they go on releasing histamine as CD4 numbers fall.",
        B: "The skin and mucous membranes are physical barriers of the innate immune system and do not depend on T cells.",
        D: "Complement proteins are made by the liver without help from T cells, so their production does not fall with the CD4 count.",
        E: "Neutrophils are part of the innate immune system. They reach tissues by following chemical signals from the site of infection and do not need helper T cells to do so.",
      },
    },

    // 10. Bleeding Q2 (options reordered)
    {
      type: "sba",
      group: "Bleeding and coagulation",
      topic: "Poikilocytosis on a blood film",
      stem: "A blood film takes significant expertise to interpret, but it gives much more diagnostic information than a full blood count alone, particularly for haematological conditions, and it is essential in the diagnosis of malaria.\n\nIn which of the following is poikilocytosis seen on a blood film?",
      options: {
        A: "Bacterial infection with a raised neutrophil count",
        B: "Viral infection with a raised lymphocyte count",
        C: "Worm infection with a raised eosinophil count",
        D: "Sickle cell anaemia",
        E: "Haemophilia A",
      },
      answer: "D",
      rationale_correct:
        "Poikilocytosis means the red blood cells vary in shape. In sickle cell anaemia some red cells become sickle-shaped, so the shapes on the film are variable. Do not confuse it with anisocytosis, which is variation in red cell size. The other options change the white cell count or clotting, not the shape of the red cells.",
      rationale_distractors: {
        A: "A bacterial infection with a raised neutrophil count changes the white cell count, not the shape of the red cells.",
        B: "A viral infection with a raised lymphocyte count changes the white cell count, not the shape of the red cells.",
        C: "A worm infection with a raised eosinophil count changes the white cell count, not the shape of the red cells.",
        E: "Haemophilia A is a lack of clotting factor VIII. It affects clotting, not the shape of the red cells.",
      },
    },

    // 11. Skin Q1 (options reordered)
    {
      type: "sba",
      group: "Skin",
      topic: "Tight junctions",
      stem: "In an intestinal epithelial cell, disruption of the most apically located cell junction would primarily result in which consequence?",
      options: {
        A: "Uncontrolled movement of solutes through the paracellular pathway",
        B: "Loss of the actin filament belt linking adjacent cells",
        C: "Loss of mechanical attachment to the basement membrane",
        D: "Reduced communication through gap junction channels",
        E: "Impaired anchorage of intermediate filaments between cells",
      },
      answer: "A",
      rationale_correct:
        "Tight junctions (zonula occludens) are the most apical junctions in epithelia and form a barrier regulating paracellular transport of ions and small molecules.",
      rationale_distractors: {
        B: "The actin belt belongs to the adherens junction (zonula adherens), which sits just below the tight junction rather than at the very top.",
        C: "Attachment to the basement membrane is the job of hemidesmosomes, which sit on the basal surface of the cell, not at its apex.",
        D: "Gap junctions form channels for communication between neighbouring cells, but they lie lower down the lateral membrane and are not the most apical junction.",
        E: "Intermediate filaments are anchored between cells by desmosomes, which lie below the tight junction and the adherens junction.",
      },
    },

    // 12. GU Q1 (options reordered)
    {
      type: "sba",
      group: "Genitourinary",
      topic: "Cervical intraepithelial neoplasia grading",
      stem: "A 32-year-old woman undergoes routine cervical screening. Cytological examination demonstrates cells with enlarged hyperchromatic nuclei, irregular nuclear contours, and an increased nuclear-to-cytoplasmic ratio. The abnormal cells occupy approximately the lower two-thirds of the epithelial thickness.\n\nWhich diagnosis is most consistent with these findings?",
      options: {
        A: "Squamous metaplasia with no dyskaryosis",
        B: "Invasive squamous cell carcinoma",
        C: "Severe dyskaryosis (CIN 3)",
        D: "Moderate dyskaryosis (CIN 2)",
        E: "Low-grade squamous intraepithelial lesion (CIN 1)",
      },
      answer: "D",
      rationale_correct:
        "CIN 2 involves dysplastic changes extending into the lower two-thirds of the epithelium. CIN 1 affects the lower third, while CIN 3 involves more than two-thirds or full-thickness epithelial abnormality.",
      rationale_distractors: {
        A: "Squamous metaplasia is a normal change at the cervix and the cells look normal. Enlarged, dark, irregular nuclei are dyskaryosis.",
        B: "Invasive carcinoma means the abnormal cells have broken through the basement membrane. Here they are still confined to the epithelium.",
        C: "CIN 3 involves more than two-thirds of the epithelium, or its full thickness.",
        E: "CIN 1 affects only the lower third of the epithelium, and here the abnormal cells reach about two-thirds of the way up.",
      },
    },

    // 13. Neoplasia Q2 (options reordered)
    {
      type: "sba",
      group: "Cell cycle and neoplasia",
      topic: "Loss of p53 and Rb",
      stem: "A cell sustains significant DNA damage during G1. However, both p53 and Rb are non-functional.\n\nWhich outcome is most likely?",
      options: {
        A: "Immediate activation of apoptosis in all cells",
        B: "Exit from the cell cycle into G0 until the damage is repaired",
        C: "Permanent cell cycle arrest before DNA replication",
        D: "DNA repair followed by normal progression through mitosis",
        E: "Entry into S phase despite DNA damage, increasing mutation accumulation",
      },
      answer: "E",
      rationale_correct:
        "p53 normally induces cell cycle arrest and DNA repair, while Rb restrains G1-to-S progression. Loss of both checkpoints allows replication of damaged DNA, a key step in tumourigenesis.",
      rationale_distractors: {
        A: "Apoptosis after severe DNA damage is triggered through p53, so without working p53 it is much less likely.",
        B: "Leaving the cycle to wait in G0 needs working checkpoint control. Without Rb and p53 the cell keeps cycling.",
        C: "Arrest before DNA replication is what p53 and Rb normally bring about. With both non-functional, nothing holds the cell at the G1 checkpoint.",
        D: "Pausing to repair the DNA before carrying on depends on p53. Without it the cell does not stop to repair the damage.",
      },
    },

    // 14. Neuro Q1 (options reordered)
    {
      type: "sba",
      group: "Neurology",
      topic: "Meninges and lumbar puncture",
      stem: "A 19-year-old presents with fever, severe headache and neck stiffness. A lumbar puncture is performed at the L3/L4 level, and a needle is advanced until CSF is obtained.\n\nWhich of the following correctly describes the layer of meninges that forms the outer boundary of the space from which the CSF is sampled, and a key feature of that layer?",
      options: {
        A: "Pia mater; a vascular layer that follows the sulci and is separated from the dura by the subdural space",
        B: "Dura mater; a thick, fibrous layer that is richly innervated and forms the dural venous sinuses",
        C: "Arachnoid mater; an avascular layer that is closely applied to the inner surface of the dura and projects arachnoid granulations into the venous sinuses",
        D: "Pia mater; a delicate, vascular layer that adheres to the surface of the brain and spinal cord and continues below the cord as the filum terminale",
        E: "Arachnoid mater; a vascular layer that adheres to the surface of the spinal cord and gives rise to the denticulate ligaments",
      },
      answer: "C",
      rationale_correct:
        "CSF circulates in the subarachnoid space, which lies between the arachnoid mater (outer layer) and the pia mater (inner layer). The arachnoid is a delicate, avascular layer held against the inner surface of the dura by CSF pressure, with only a potential subdural space between them. Its arachnoid granulations project into the dural venous sinuses and reabsorb CSF into venous blood.",
      rationale_distractors: {
        A: "The pia mater forms the inner boundary of the subarachnoid space, not the outer one. It is separated from the arachnoid by the subarachnoid space, not from the dura by the subdural space.",
        B: "The description of the dura mater is correct, but the dura does not border the subarachnoid space. The arachnoid lies between the dura and the CSF.",
        D: "This describes the pia mater correctly, but the pia forms the inner boundary of the subarachnoid space, not the outer one.",
        E: "The arachnoid mater is the right layer, but this description belongs to the pia mater. The arachnoid is avascular and does not adhere to the cord, and the denticulate ligaments arise from the pia.",
      },
    },

    // 15. Senses Q3 (options reordered)
    {
      type: "sba",
      group: "Special senses",
      topic: "Stria vascularis and endolymph",
      stem: "Hair cells in the cochlea can only depolarise because the endolymph around them is rich in potassium.\n\nWhich structure in the cochlea produces endolymph?",
      options: {
        A: "Organ of Corti",
        B: "Vestibular membrane",
        C: "Basilar membrane",
        D: "Tectorial membrane",
        E: "Stria vascularis",
      },
      answer: "E",
      rationale_correct:
        "The stria vascularis, on the outer wall of the cochlear duct, produces endolymph and keeps its potassium concentration high.",
      rationale_distractors: {
        A: "The organ of Corti contains the hair cells. It detects sound and does not produce endolymph.",
        B: "The vestibular membrane separates the cochlear duct from the scala vestibuli. It does not produce endolymph.",
        C: "The basilar membrane is what the organ of Corti sits on. It does not produce endolymph.",
        D: "The tectorial membrane lies over the hair cells. It does not produce endolymph.",
      },
    },

    // 16. BLS Q1
    {
      type: "sba",
      group: "Basic life support",
      topic: "Chest compression rate",
      stem: "A 58-year-old man collapses in a supermarket. He is unresponsive and not breathing normally, and a bystander starts CPR.\n\nAt what rate should chest compressions be delivered?",
      options: {
        A: "60-80 per minute",
        B: "80-100 per minute",
        C: "100-120 per minute",
        D: "120-140 per minute",
        E: "140-160 per minute",
      },
      answer: "C",
      rationale_correct:
        "Chest compressions should be delivered at a rate of 100-120 per minute. The ranges on either side, 80-100 and 120-140, are the common wrong answers: the first is too slow and the second is too fast.",
      rationale_distractors: {
        A: "A rate of 60-80 per minute is far too slow to keep enough blood flowing to the brain and heart.",
        B: "A rate of 80-100 per minute is a common wrong answer. It is too slow.",
        D: "A rate of 120-140 per minute is a common wrong answer. It is too fast.",
        E: "A rate of 140-160 per minute is far too fast. The compressions become too shallow and the heart has no time to refill between them.",
      },
    },

    // 17. Embryo Q2 (options reordered)
    {
      type: "sba",
      group: "Embryology",
      topic: "Chorionic cavity and trophoblast",
      stem: "In early pregnancy, a cavity lined by one of the extra-embryonic membranes is seen. It later disappears as the amniotic cavity expands.\n\nWhich blastocyst structure forms the membrane that lines this cavity?",
      options: {
        A: "Yolk sac",
        B: "Trophoblast",
        C: "Hypoblast",
        D: "Inner cell mass",
        E: "Epiblast",
      },
      answer: "B",
      rationale_correct:
        "This is the chorionic cavity, which is lined by the chorion and disappears as the amniotic cavity expands. The chorion is a double-layered membrane formed by the trophoblast, and it goes on to form the fetal component of the placenta.",
      rationale_distractors: {
        A: "The yolk sac is a separate cavity whose lining is continuous with the hypoblast. It does not form the chorion.",
        C: "The hypoblast is continuous with the yolk sac, not with the chorion.",
        D: "The inner cell mass forms the embryo itself, by way of the epiblast and hypoblast. The chorion comes from the outer cell layer, the trophoblast.",
        E: "The epiblast is continuous with the amnion. The amnion lines the amniotic cavity, which is the cavity that expands, not the one that disappears.",
      },
    },

    // 18. GI Q4 (options reordered)
    {
      type: "sba",
      group: "Gastrointestinal",
      topic: "Small intestine histology",
      stem: "A histology slide shows a simple columnar epithelium with numerous goblet cells and finger-like projections extending into the lumen. The apical surface of the epithelial cells contains microvilli that form a brush border.\n\nWhich organ is most likely represented by this tissue sample?",
      options: {
        A: "Trachea",
        B: "Oesophagus",
        C: "Urinary bladder",
        D: "Small intestine",
        E: "Stomach",
      },
      answer: "D",
      rationale_correct:
        "The small intestine is lined by simple columnar epithelium with microvilli (brush border) to increase absorptive surface area and goblet cells that secrete mucus. Finger-like villi are a characteristic histological feature of the small intestine.",
      rationale_distractors: {
        A: "The trachea has pseudostratified ciliated columnar epithelium. It has goblet cells, but cilia rather than a brush border, and no villi.",
        B: "The oesophagus has stratified squamous epithelium, with no villi or brush border.",
        C: "The urinary bladder has transitional epithelium, with no goblet cells or villi.",
        E: "The stomach has simple columnar epithelium, but it dips down into gastric pits and glands instead of forming villi, and it has no goblet cells or brush border.",
      },
    },

    // 19. CardioResp Q3 (options reordered)
    {
      type: "sba",
      group: "Cardiovascular and respiratory",
      topic: "Respiratory tract epithelium",
      stem: "Which of the following correctly describes how the epithelium changes from the trachea to the alveoli?",
      options: {
        A: "Pseudostratified ciliated columnar epithelium with goblet cells throughout the whole tract, including the alveoli",
        B: "Simple squamous epithelium in the trachea, becoming pseudostratified columnar epithelium in the bronchioles, and stratified squamous epithelium in the alveoli",
        C: "Stratified squamous epithelium in the trachea, becoming simple columnar epithelium in the bronchi, and simple cuboidal epithelium in the alveoli",
        D: "Simple cuboidal epithelium in the trachea, becoming simple columnar epithelium in the terminal bronchioles, and pseudostratified ciliated columnar epithelium in the alveoli",
        E: "Pseudostratified ciliated columnar epithelium with goblet cells in the trachea, becoming simple cuboidal epithelium in the terminal bronchioles, and simple squamous epithelium in the alveoli",
      },
      answer: "E",
      rationale_correct:
        "The trachea and large airways are lined by pseudostratified ciliated columnar epithelium with goblet cells. The cilia move mucus upwards and the goblet cells produce the mucus that traps particles and pathogens. Moving down the tract, the epithelium becomes shorter and goblet cells and cilia gradually disappear, so the terminal bronchioles are lined by simple cuboidal epithelium. In the alveoli, the epithelium is mostly type I pneumocytes, which are simple squamous cells that form a very thin barrier for gas exchange. Type II pneumocytes (cuboidal) produce surfactant.",
      rationale_distractors: {
        A: "Goblet cells are lost in the bronchioles and cilia by the end of the respiratory bronchioles, so neither is present in the alveoli. A tall, mucus-covered epithelium in the alveoli would block gas exchange.",
        B: "This runs the wrong way. The epithelium gets thinner, not thicker, down the tract, and stratified squamous epithelium in the alveoli would be far too thick for gas exchange.",
        C: "Stratified squamous epithelium lines surfaces exposed to friction, such as the oropharynx and oesophagus, not the trachea. The alveoli are lined mostly by simple squamous cells, not cuboidal ones.",
        D: "This is the reverse of the real sequence. The trachea has the tallest epithelium and the alveoli the thinnest.",
      },
    },

    // 20. GI Q2 (options reordered)
    {
      type: "sba",
      group: "Gastrointestinal",
      topic: "Chronic pancreatitis",
      stem: "A patient has chronic pancreatitis resulting in destruction of both exocrine and endocrine pancreatic tissue.\n\nWhich combination of findings would be most likely?",
      options: {
        A: "Hyperglycaemia and steatorrhoea",
        B: "Hypoglycaemia and increased fat absorption",
        C: "Hyperglycaemia and increased fat absorption",
        D: "Normal glucose levels and steatorrhoea only",
        E: "Hypoglycaemia and constipation",
      },
      answer: "A",
      rationale_correct:
        "Loss of endocrine function reduces insulin production, causing hyperglycaemia, while loss of exocrine function reduces digestive enzyme secretion, causing fat malabsorption and steatorrhoea.",
      rationale_distractors: {
        B: "Both halves are the wrong way round. Loss of insulin raises blood glucose, and loss of digestive enzymes reduces fat absorption.",
        C: "Hyperglycaemia is right, but fat absorption falls, not rises, because the digestive enzymes are lost.",
        D: "Steatorrhoea is expected, but glucose would not stay normal once the endocrine tissue that makes insulin is destroyed.",
        E: "Losing insulin raises blood glucose rather than lowering it, and fat malabsorption causes loose, fatty stools rather than constipation.",
      },
    },

    // 21. Neuro Q3 (options reordered)
    {
      type: "sba",
      group: "Neurology",
      topic: "Cerebellar stroke",
      stem: "A 55-year-old man has a stroke affecting the region of the brain responsible for coordinating voluntary movement, balance and posture, without causing weakness or sensory loss. He develops an unsteady, wide-based gait, intention tremor and poor coordination of his limbs.\n\nWhich structure is most likely to be affected?",
      options: {
        A: "Thalamus",
        B: "Basal ganglia",
        C: "Primary motor cortex of the frontal lobe",
        D: "Cerebellum",
        E: "Medulla oblongata",
      },
      answer: "D",
      rationale_correct:
        "The cerebellum coordinates voluntary movement, balance and posture. It compares intended movement with actual movement and fine-tunes it. Damage typically causes ipsilateral signs: a wide-based ataxic gait, intention tremor, poor limb coordination (dysmetria), and slurred speech. Crucially, it does not cause weakness or sensory loss, because the cerebellum modulates movement rather than initiating it or carrying sensory information.",
      rationale_distractors: {
        A: "The thalamus is the main relay station for sensation, so a stroke there typically causes sensory loss on the opposite side of the body.",
        B: "Basal ganglia disorders cause a resting tremor, rigidity and slow movement, or unwanted involuntary movements, rather than an intention tremor and a wide-based gait.",
        C: "A stroke in the primary motor cortex causes weakness on the opposite side of the body, which he does not have.",
        E: "The medulla contains the centres that control breathing and the circulation, and the motor and sensory tracts pass through it. A stroke there would be expected to cause weakness or sensory loss.",
      },
    },

    // 22. Immunity Q3 (options reordered)
    {
      type: "sba",
      group: "Infection and immunity",
      topic: "Opsonisation by C3b",
      stem: "A bacterium becomes coated in C3b shortly after entering the bloodstream.\n\nWhat advantage does this provide to phagocytes?",
      options: {
        A: "Enhanced recognition and uptake of the bacterium",
        B: "Increased antibody secretion",
        C: "Activation of reverse transcriptase",
        D: "Increased antigen presentation",
        E: "Increased histamine release",
      },
      answer: "A",
      rationale_correct:
        "C3b is an opsonin. Phagocytes such as neutrophils and macrophages carry complement receptors that bind C3b, so a coated bacterium is recognised and engulfed much more easily. This is called opsonisation.",
      rationale_distractors: {
        B: "Antibodies are secreted by plasma cells, not by phagocytes, so this is not an advantage that C3b gives to phagocytes.",
        C: "Reverse transcriptase is an enzyme of retroviruses such as HIV that copies RNA into DNA. It has nothing to do with complement.",
        D: "Antigen presentation happens after a phagocyte has taken up and broken down the bacterium, using MHC molecules. The direct effect of C3b is on the uptake itself.",
        E: "Histamine release is triggered by the small complement fragments C3a and C5a acting on mast cells, not by C3b on the bacterial surface.",
      },
    },

    // 23. VS Q1 (options reordered)
    {
      type: "sba",
      group: "Vocational studies",
      topic: "Professional values: altruism",
      stem: "One of the values doctors commit to in their day-to-day practice is about wanting to give to other people and enrich their lives in some way, without expecting anything back.\n\nWhich term best describes this value?",
      options: {
        A: "Continuous improvement",
        B: "Integrity",
        C: "Altruism",
        D: "Compassion",
        E: "Excellence",
      },
      answer: "C",
      rationale_correct:
        "Altruism means giving to others and enriching their lives with no expectation of reward. The key phrase here is expecting nothing in return.",
      rationale_distractors: {
        A: "Continuous improvement means always looking for ways to do things better. It is not about giving to others.",
        B: "Integrity means being honest and doing the right thing. It is not about giving to others.",
        D: "Compassion is the closest alternative, but it is about caring for people who are suffering.",
        E: "Excellence means aiming for the highest standard in your work. It is not about giving to others.",
      },
    },

    // 24. Bleeding Q4 (options reordered)
    {
      type: "sba",
      group: "Bleeding and coagulation",
      topic: "Stem cell potency",
      stem: "A stem cell can give rise to any cell type of the adult body, but it cannot give rise to the embryonic membranes.\n\nWhich cell has this level of potency?",
      options: {
        A: "Mesenchymal stem cell",
        B: "Haematopoietic stem cell",
        C: "Zygote",
        D: "Cell of the morula",
        E: "Cell of the inner cell mass",
      },
      answer: "E",
      rationale_correct:
        "This describes a pluripotent cell, and the cells of the inner cell mass of the blastocyst are pluripotent. The zygote and the cells of the morula are the trap: they are totipotent, so they can also give rise to the embryonic membranes. Haematopoietic and mesenchymal stem cells are adult stem cells that give rise only to tissue-specific cell types (multipotent).",
      rationale_distractors: {
        A: "A mesenchymal stem cell is an adult stem cell that is multipotent. It gives rise only to connective tissue cell types such as bone, cartilage and fat.",
        B: "A haematopoietic stem cell is an adult stem cell that is multipotent. It gives rise only to blood cells.",
        C: "The zygote is totipotent, so it gives rise to the embryonic membranes as well as every cell of the body.",
        D: "Cells of the morula are totipotent, so they can also give rise to the embryonic membranes.",
      },
    },

    // 25. Senses Q1 (options reordered)
    {
      type: "sba",
      group: "Special senses",
      topic: "Papillae of the tongue",
      stem: "Taste buds on the tongue detect substances dissolved in saliva.\n\nWhich structures, scattered over the front two thirds of the tongue, carry taste buds?",
      options: {
        A: "Foramen caecum",
        B: "Fungiform papillae",
        C: "Filiform papillae",
        D: "Circumvallate papillae",
        E: "Lingual tonsil",
      },
      answer: "B",
      rationale_correct:
        "The fungiform papillae are scattered over the front two thirds of the tongue and carry taste buds.",
      rationale_distractors: {
        A: "The foramen caecum is a landmark at the back of the tongue, not a papilla.",
        C: "The filiform papillae cover the front two thirds of the tongue but do not carry taste buds. They give the tongue a rough surface for the manipulation of food.",
        D: "The circumvallate papillae carry taste buds too, a few hundred each, but there are only about a dozen of them and they lie in a single V-shaped row at the back of the tongue, not over the front two thirds.",
        E: "The lingual tonsil is lymphoid tissue at the back of the tongue, not a papilla.",
      },
    },

    // 26. Neoplasia Q1 (options reordered)
    {
      type: "sba",
      group: "Cell cycle and neoplasia",
      topic: "What a kinase does",
      stem: "A mutation causes constitutive activation of a protein kinase involved in the MAPK signalling pathway. As a result, downstream target proteins remain continuously activated.\n\nWhat reaction is normally catalysed by this kinase?",
      options: {
        A: "Hydrolysis of ATP into AMP and pyrophosphate",
        B: "Addition of phosphate groups to specific amino acid residues using ATP",
        C: "Cleavage of peptide bonds within signalling proteins",
        D: "Removal of phosphate groups from serine residues",
        E: "Transfer of ubiquitin onto target proteins for degradation",
      },
      answer: "B",
      rationale_correct:
        "Kinases transfer phosphate groups from ATP onto target proteins, commonly on serine, threonine, or tyrosine residues, altering protein activity and cellular signalling.",
      rationale_distractors: {
        A: "A kinase does not simply break ATP down. It moves the end phosphate of ATP onto a protein, which leaves ADP rather than AMP and pyrophosphate.",
        C: "Cutting peptide bonds is done by proteases, not kinases.",
        D: "Removing phosphate groups is the job of a phosphatase, the opposite of a kinase.",
        E: "Attaching ubiquitin to proteins to mark them for breakdown is done by ubiquitin ligases, not kinases.",
      },
    },

    // 27. Immunity Q7 (options reordered)
    {
      type: "sba",
      group: "Infection and immunity",
      topic: "Placental transfer of IgG",
      stem: "A pregnant woman is vaccinated against influenza during her third trimester. Her newborn has detectable anti-influenza antibodies at birth.\n\nWhich characteristic of the antibody class involved allows this transfer?",
      options: {
        A: "It is bound to the surface of mast cells.",
        B: "It is secreted across mucosal surfaces.",
        C: "It is produced only during secondary immune responses.",
        D: "It exists primarily as a pentamer.",
        E: "It binds the neonatal Fc receptor (FcRn) on the placenta.",
      },
      answer: "E",
      rationale_correct:
        "The antibody is IgG, the only class that crosses the placenta. It is carried across by the neonatal Fc receptor (FcRn), which gives the baby passive immunity for the first months of life.",
      rationale_distractors: {
        A: "The antibody bound to the surface of mast cells is IgE, which is involved in allergy and does not cross the placenta.",
        B: "Secretion across mucosal surfaces is a feature of IgA, which reaches the baby in breast milk rather than across the placenta.",
        C: "IgG dominates secondary responses, but it is also made later in a primary response, and the timing of its production is not what lets it cross the placenta.",
        D: "The antibody that exists mainly as a pentamer is IgM. It does not bind FcRn, so it is not carried across the placenta.",
      },
    },

    // 28. MSK Q2 (options reordered)
    {
      type: "sba",
      group: "Musculoskeletal",
      topic: "Parathyroid hormone and RANKL",
      stem: "A patient with primary hyperparathyroidism develops osteopenia due to excessive bone resorption. Parathyroid hormone does not directly stimulate the bone-resorbing cells but acts through osteoblasts to increase expression of which signalling molecule?",
      options: {
        A: "Osteocalcin",
        B: "Calcitonin",
        C: "RANKL",
        D: "Alkaline phosphatase",
        E: "Osteoprotegerin",
      },
      answer: "C",
      rationale_correct:
        "PTH stimulates osteoblasts to express RANKL, which promotes differentiation and activation of osteoclasts, increasing bone resorption.",
      rationale_distractors: {
        A: "Osteocalcin is a protein made by osteoblasts that is laid down in bone matrix and used as a marker of bone formation. It does not activate osteoclasts.",
        B: "Calcitonin is a hormone from the C cells of the thyroid that inhibits osteoclasts. It is not made by osteoblasts, and it lowers bone resorption.",
        D: "Alkaline phosphatase is an enzyme made by osteoblasts that helps mineralise bone. It is a marker of osteoblast activity, not a signal to osteoclasts.",
        E: "Osteoprotegerin does the opposite: it is a decoy receptor that binds RANKL and so reduces osteoclast formation.",
      },
    },

    // 29. SiM Q2 (options reordered)
    {
      type: "sba",
      group: "Science in medicine",
      topic: "Gibbs' reflective cycle: Analysis",
      stem: "Gibbs' reflective cycle is a useful tool to explore experience, facilitate learning, and build action plans. The image below demonstrates its steps.\n\nWhich of the following statements represents the step pointed at by the arrow?",
      image: "images/gibbs-cycle.svg",
      image_caption: "Gibbs' reflective cycle",
      options: {
        A: "My lack of experience with anxious patients meant I was unable to adapt my approach in the moment.",
        B: "I felt overwhelmed and doubted my clinical competence when the patient became distressed.",
        C: "While I communicated with the patient throughout, I did not adequately assess her anxiety prior to beginning.",
        D: "I should have conducted a more thorough pre-procedure assessment to identify the patient's anxiety earlier.",
        E: "During the procedure, the patient became visibly distressed and I asked my mentor to take over.",
      },
      answer: "A",
      rationale_correct:
        "The arrow points at Analysis, the step that follows Evaluation and asks what else you can make of the situation. This statement makes sense of why events unfolded as they did.",
      rationale_distractors: {
        B: "Saying how you felt when the patient became distressed is the Feelings step.",
        C: "Weighing up what you did well and what you did not do is Evaluation (what was good and bad).",
        D: "Saying what you should have done differently is Conclusion (what else could have been done).",
        E: "An account of what happened during the procedure is the Description step.",
      },
    },

    // 30. CardioResp Q1 (options reordered)
    {
      type: "sba",
      group: "Cardiovascular and respiratory",
      topic: "Patent foramen ovale",
      stem: "A newborn is found to have a murmur and mild cyanosis. Echocardiography shows blood flowing from the right atrium to the left atrium through an opening in the interatrial septum.\n\nWhich of the following best explains the origin of this defect and why blood flows in this direction in the foetus but not normally after birth?",
      options: {
        A: "A patent foramen ovale, which is open in the foetus to shunt blood from left to right atrium, and normally closes at birth when right atrial pressure rises above left atrial pressure",
        B: "A patent ductus venosus, which connects the umbilical vein to the inferior vena cava and closes at birth when umbilical blood flow stops",
        C: "A patent foramen ovale, which is open in the foetus to shunt blood from right to left atrium, and normally closes at birth when left atrial pressure rises above right atrial pressure",
        D: "A ventricular septal defect in the membranous part of the interventricular septum, which is normally closed by the fifth week of gestation",
        E: "A patent ductus arteriosus, which connects the pulmonary trunk to the aorta and closes at birth when pulmonary vascular resistance rises",
      },
      answer: "C",
      rationale_correct:
        "In the foetus the lungs are not used for gas exchange, so pulmonary vascular resistance is high and right atrial pressure exceeds left. Oxygenated blood from the placenta passes through the foramen ovale from the right atrium to the left atrium, bypassing the lungs. At birth, the first breaths lower pulmonary resistance and increase pulmonary blood flow, so more blood returns to the left atrium and left atrial pressure rises above right. This pushes the septum primum against the septum secundum and functionally closes the foramen ovale, which later fuses to form the fossa ovalis.",
      rationale_distractors: {
        A: "This has the direction and the pressures the wrong way round. In the foetus the foramen ovale carries blood from the right atrium to the left, and it closes when left atrial pressure rises above right.",
        B: "The ductus venosus carries blood from the umbilical vein past the liver to the inferior vena cava. It is not an opening in the interatrial septum.",
        D: "A ventricular septal defect is an opening between the ventricles, not between the atria.",
        E: "The ductus arteriosus joins the pulmonary trunk to the aorta, so it is not an opening in the interatrial septum. Pulmonary vascular resistance also falls at birth rather than rises.",
      },
    },

    // 31. Neoplasia Q4 (options reordered)
    {
      type: "sba",
      group: "Cell cycle and neoplasia",
      topic: "Telomere shortening",
      stem: "A cancer cell acquires a mutation that completely abolishes telomerase activity. After many rounds of division, chromosomal instability develops.\n\nWhat is the most likely direct cause of this instability?",
      options: {
        A: "Excessive chromosome condensation during G2 phase",
        B: "Loss of centromere function during mitosis",
        C: "Progressive telomere shortening leading to chromosome end recognition as DNA breaks",
        D: "Failure of sister chromatid separation during anaphase",
        E: "Increased DNA repair efficiency",
      },
      answer: "C",
      rationale_correct:
        "Telomeres protect chromosome ends from being mistaken for DNA damage. Critically short telomeres promote end-to-end chromosome fusion and genomic instability.",
      rationale_distractors: {
        A: "Chromosome condensation is a normal part of preparing for mitosis and is not controlled by telomerase.",
        B: "Telomerase acts at the ends of chromosomes. The centromere is a separate region and does not depend on telomerase to work.",
        D: "Sister chromatids separate when the spindle pulls them apart after the proteins holding them together are cut. This does not depend on telomerase.",
        E: "More efficient DNA repair would make the genome more stable, not less.",
      },
    },

    // 32. Immunity Q8 (options reordered)
    {
      type: "sba",
      group: "Infection and immunity",
      topic: "IgE and anaphylaxis",
      stem: "A patient develops anaphylaxis shortly after receiving penicillin. The symptoms are initiated by mast cell degranulation following allergen exposure.\n\nWhich receptor-bound molecule must first be cross-linked to trigger degranulation?",
      options: {
        A: "IgE",
        B: "IgM",
        C: "IgG",
        D: "IgD",
        E: "IgA",
      },
      answer: "A",
      rationale_correct:
        "Anaphylaxis is a type I hypersensitivity reaction. IgE made at an earlier exposure is already bound to receptors on mast cells. When the allergen returns it cross-links neighbouring IgE molecules, which triggers degranulation and the release of histamine.",
      rationale_distractors: {
        B: "IgM is the first antibody made in a primary response and stays mainly in the blood. It does not bind to mast cells.",
        C: "IgG is the main antibody in the blood and is involved in type II and type III hypersensitivity. It is not the antibody that sits on mast cells in an immediate allergic reaction.",
        D: "IgD is found mainly on the surface of naive B cells, where it acts as an antigen receptor. It does not trigger mast cell degranulation.",
        E: "IgA protects mucosal surfaces and is found in secretions such as saliva and breast milk. It does not trigger mast cell degranulation.",
      },
    },

    // 33. Neoplasia Q3 (options reordered)
    {
      type: "sba",
      group: "Cell cycle and neoplasia",
      topic: "Rb phosphorylation and E2F",
      stem: "A tumour suppressor pathway is disrupted by persistent phosphorylation of the Rb protein.\n\nWhat is the most immediate consequence for cell cycle progression?",
      options: {
        A: "Degradation of cyclin B, promoting exit from mitosis",
        B: "Activation of telomerase expression",
        C: "Inhibition of cyclin D synthesis",
        D: "Release of E2F transcription factors, promoting entry into S phase",
        E: "Activation of the spindle checkpoint",
      },
      answer: "D",
      rationale_correct:
        "Hypophosphorylated Rb binds and inhibits E2F transcription factors. Phosphorylation of Rb releases E2F, allowing transcription of genes required for DNA replication and progression into S phase.",
      rationale_distractors: {
        A: "Cyclin B is broken down at the end of mitosis. Rb controls entry into S phase, not exit from mitosis.",
        B: "Telomerase is not what Rb holds in check. Telomerase affects how many times a cell can divide, not the move from G1 into S phase.",
        C: "Cyclin D, working with its kinases, is what phosphorylates Rb, so it acts before this step. Persistent Rb phosphorylation does not switch off cyclin D synthesis.",
        E: "The spindle checkpoint acts in mitosis and checks that the chromosomes are attached to the spindle. Rb acts earlier, at the move from G1 into S phase.",
      },
    },

    // 34. Pharm Q1
    {
      type: "sba",
      group: "Pharmacology",
      topic: "Competitive antagonism",
      stem: "The graph below shows dose-response curves for an agonist given alone, and for the same agonist given with two different antagonists.\n\nWhich curve shows the agonist in the presence of a competitive antagonist?",
      image: "images/p23-x58.jpg",
      image_caption: "Dose-response curves",
      options: {
        A: "Curve A",
        B: "Curve B",
        C: "Curve C",
        D: "Both curve A and curve B",
        E: "Both curve B and curve C",
      },
      answer: "B",
      rationale_correct:
        "A competitive antagonist shifts the curve to the right without lowering the maximum: a higher dose of agonist is needed, but the full response can still be reached. That is curve B.",
      rationale_distractors: {
        A: "Curve A is the agonist alone. It reaches the full response at the lowest doses.",
        C: "Curve C has a reduced maximum response, which is the pattern of a non-competitive antagonist.",
        D: "Curve B fits, but curve A is the agonist alone, so only one of the two shows a competitive antagonist.",
        E: "Curve B fits, but curve C has a reduced maximum response, which is the pattern of a non-competitive antagonist.",
      },
    },

    // 35. Bleeding Q1
    {
      type: "sba",
      group: "Bleeding and coagulation",
      topic: "Manchester Triage System",
      stem: "A 72-year-old man attends the emergency department with a high fever and a blood pressure of 87/57.\n\nAccording to the Manchester Triage System, when should this man be seen?",
      options: {
        A: "Immediately",
        B: "Within 10-15 minutes of arrival",
        C: "Within 30 minutes of arrival",
        D: "Within 60 minutes of arrival",
        E: "Not in immediate danger",
      },
      answer: "A",
      rationale_correct:
        "A high fever with a blood pressure of 87/57 points to shock. Shock is an immediate threat to life, so this man falls into the most urgent triage category and should be seen immediately.",
      rationale_distractors: {
        B: "Being seen within 10-15 minutes is the next category down, for patients who are very unwell but whose life is not under immediate threat. Shock puts him above that.",
        C: "Thirty minutes is too long for a patient in shock. Shock is an immediate threat to life, so he belongs in the most urgent category.",
        D: "A wait of up to 60 minutes is far too long for a patient in shock, who needs to be seen straight away.",
        E: "He is in immediate danger. Low blood pressure with a high fever points to shock, which threatens life.",
      },
    },

    // 36. GU Q2 (options reordered)
    {
      type: "sba",
      group: "Genitourinary",
      topic: "Pudendal nerve and the external sphincter",
      stem: "A patient sustains a lesion affecting the pudendal nerve distal to the sacral spinal cord.\n\nWhich structure would most directly lose voluntary control?",
      options: {
        A: "Ureter",
        B: "External urethral sphincter",
        C: "Internal urethral sphincter",
        D: "Detrusor muscle",
        E: "Trigone of the bladder",
      },
      answer: "B",
      rationale_correct:
        "The external urethral sphincter is composed of skeletal muscle and receives somatic innervation via the pudendal nerve, allowing conscious control of micturition.",
      rationale_distractors: {
        A: "The ureter is smooth muscle that moves urine by peristalsis. It is not under voluntary control.",
        C: "The internal urethral sphincter is smooth muscle under sympathetic control. It is not under voluntary control.",
        D: "The detrusor is smooth muscle under autonomic control. Parasympathetic fibres in the pelvic splanchnic nerves make it contract, and it is not supplied by the pudendal nerve.",
        E: "The trigone is the smooth triangular area at the base of the bladder between the two ureteric openings and the urethra. It is smooth muscle and is not under voluntary control.",
      },
    },

    // 37. CardioResp Q4 (options reordered)
    {
      type: "sba",
      group: "Cardiovascular and respiratory",
      topic: "Cough reflex",
      stem: "Which of the following correctly describes the cough reflex?",
      options: {
        A: "Irritant receptors in the airway send afferent signals via the vagus nerve to the cough centre in the medulla, followed by deep inspiration, glottic closure, forced expiration against a closed glottis, and sudden glottic opening",
        B: "Chemoreceptors in the carotid body send afferent signals via the vagus nerve to the hypothalamus, followed by glottic closure and passive expiration",
        C: "Stretch receptors in the alveoli send afferent signals via the phrenic nerve to the cerebral cortex, followed by shallow inspiration, glottic opening, and passive expiration",
        D: "Irritant receptors in the airway send afferent signals via the glossopharyngeal nerve to the pons, followed by forced inspiration, glottic opening, and forced expiration",
        E: "Stretch receptors in the bronchi send afferent signals via the hypoglossal nerve to the cerebellum, followed by deep inspiration and forced expiration through an open glottis",
      },
      answer: "A",
      rationale_correct:
        "The cough reflex is a protective reflex that clears irritants and secretions from the airways. Irritant and stretch receptors in the larynx, trachea and bronchi detect mechanical or chemical stimuli. Afferent signals travel in the vagus nerve (the superior laryngeal nerve for the larynx) to the cough centre in the medulla.\n\nThe reflex then has three phases:\n- Inspiratory phase: a deep breath in.\n- Compressive phase: the glottis closes and the expiratory muscles contract, building up high intrathoracic pressure.\n- Expiratory phase: the glottis suddenly opens, producing a rapid, forceful expulsion of air that carries the irritant out.",
      rationale_distractors: {
        B: "Carotid body chemoreceptors sense oxygen, carbon dioxide and pH in the blood and help control breathing. They do not trigger a cough, and the hypothalamus is not the cough centre.",
        C: "The phrenic nerve is the motor nerve to the diaphragm, not the afferent limb of the reflex, and the cough centre is in the medulla rather than the cerebral cortex. A cough is a forced expiration after a deep breath, not a passive one after a shallow breath.",
        D: "The afferent nerve is the vagus, not the glossopharyngeal, and the cough centre is in the medulla, not the pons. The glottis must close first so that pressure can build up.",
        E: "The hypoglossal nerve is the motor nerve to the tongue, and the cerebellum does not run the reflex. If the glottis stayed open, no pressure would build up behind it.",
      },
    },

    // 38. Skin Q4 (options reordered)
    {
      type: "sba",
      group: "Skin",
      topic: "Golgi apparatus and glycosylation",
      stem: "A genetic mutation prevents the addition of complex carbohydrate groups to a membrane protein after translation.\n\nWhich organelle is most directly affected by this defect?",
      options: {
        A: "Nucleus",
        B: "Lysosome",
        C: "Rough endoplasmic reticulum",
        D: "Golgi apparatus",
        E: "Smooth endoplasmic reticulum",
      },
      answer: "D",
      rationale_correct:
        "The Golgi apparatus is the main site for post-translational modification, sorting, and processing of proteins, including the glycosylation of many membrane and secreted proteins.",
      rationale_distractors: {
        A: "The nucleus holds the DNA and is where it is transcribed into RNA. Membrane proteins are not glycosylated there.",
        B: "Lysosomes break down material with digestive enzymes. They do not modify newly made proteins.",
        C: "The rough endoplasmic reticulum makes the protein and attaches the first core sugar chain as the protein is being made, but that chain is trimmed and built up into complex carbohydrate groups afterwards in the Golgi apparatus.",
        E: "The smooth endoplasmic reticulum makes lipids and steroids, detoxifies drugs and stores calcium. It is not where proteins are glycosylated.",
      },
    },

    // 39. Bleeding Q3 (options reordered)
    {
      type: "sba",
      group: "Bleeding and coagulation",
      topic: "Sodium citrate as an anticoagulant",
      stem: "Blood donated for transfusion must not clot while it is being stored, so sodium citrate is added to it.\n\nHow does sodium citrate prevent the blood from clotting?",
      options: {
        A: "It removes fibrinogen",
        B: "It chelates calcium ions",
        C: "It inhibits thrombin",
        D: "It removes platelets",
        E: "It activates plasmin",
      },
      answer: "B",
      rationale_correct:
        "Sodium citrate is a chelating agent: it binds calcium ions, which are required to activate many of the clotting factors, so no clot forms. It is used for stored blood because citrate is rapidly metabolised in the body once the blood is transfused. Plasmin breaks down clots that have already formed, and fibrinogen is what is missing from serum.",
      rationale_distractors: {
        A: "Citrate leaves fibrinogen in the blood. Fibrinogen is what is missing from serum, because it is used up when blood is allowed to clot.",
        C: "Citrate does not act on thrombin. It takes away the calcium that several steps of the clotting cascade need, including the step that produces thrombin.",
        D: "Citrate does not remove platelets. They stay in the blood, but without free calcium the clotting factors cannot be activated.",
        E: "Plasmin breaks down clots that have already formed. Citrate does not activate it, and it works by stopping a clot from forming in the first place.",
      },
    },

    // 40. Neuro Q4 (options reordered)
    {
      type: "sba",
      group: "Neurology",
      topic: "Blood-brain barrier",
      stem: "Which of the following best describes the structure of the blood-brain barrier and its functional importance?",
      options: {
        A: "A layer of oligodendrocytes surrounding the capillaries, which produces CSF",
        B: "Fenestrated capillary endothelium with large gaps between cells, allowing free passage of proteins into the brain",
        C: "Capillary endothelial cells joined by tight junctions, supported by astrocyte end-feet, protecting the brain from toxins and maintaining a stable environment for neurones",
        D: "The arachnoid mater, which prevents blood from entering the subarachnoid space",
        E: "A layer of microglia surrounding the capillaries, which phagocytoses any substance leaving the blood",
      },
      answer: "C",
      rationale_correct:
        "The blood-brain barrier is formed mainly by capillary endothelial cells in the brain that are joined by tight junctions, which stop most substances passing between cells. It is supported by a basement membrane, pericytes and the end-feet of astrocytes, which help induce and maintain the barrier. Small lipid-soluble molecules (e.g. oxygen, carbon dioxide, alcohol) can cross freely, while others such as glucose need specific transporters. This protects neurones from toxins and pathogens and keeps the chemical environment stable, which is important for reliable signalling.",
      rationale_distractors: {
        A: "Oligodendrocytes make myelin in the central nervous system. They do not surround capillaries, and CSF is produced by the choroid plexus.",
        B: "Fenestrated capillaries with large gaps are the opposite of the blood-brain barrier. Brain capillaries are continuous and sealed by tight junctions, so proteins cannot pass freely.",
        D: "The arachnoid mater is one of the meninges. The blood-brain barrier lies at the wall of the brain's capillaries, not in the meninges.",
        E: "Microglia are the immune cells of the brain and are scattered through the tissue. They do not form a layer around the capillaries.",
      },
    },

    // 41. GI Q3 (options reordered)
    {
      type: "sba",
      group: "Gastrointestinal",
      topic: "Steatorrhoea from pancreatic duct obstruction",
      stem: "A patient presents with floating, foul-smelling stools and weight loss. Imaging demonstrates obstruction of the pancreatic duct by a tumour in the head of the pancreas.\n\nWhich mechanism most directly explains the patient's steatorrhoea?",
      options: {
        A: "Excess secretion of insulin",
        B: "Impaired pancreatic lipase delivery to the duodenum",
        C: "Increased intestinal lactase activity",
        D: "Reduced secretion of intrinsic factor",
        E: "Reduced gastric acid secretion",
      },
      answer: "B",
      rationale_correct:
        "Fat digestion depends heavily on pancreatic lipase. Obstruction of the pancreatic duct prevents digestive enzymes from reaching the small intestine, resulting in fat malabsorption.",
      rationale_distractors: {
        A: "Insulin controls blood glucose and plays no part in digesting fat in the gut.",
        C: "Lactase breaks down lactose, a sugar. Its activity has no effect on the digestion of fat.",
        D: "Intrinsic factor is made by the stomach and is needed to absorb vitamin B12, not fat.",
        E: "Gastric acid comes from the stomach and is not affected by a blocked pancreatic duct. A lack of acid does not cause fatty stools.",
      },
    },

    // 42. Skin Q3 (options reordered)
    {
      type: "sba",
      group: "Skin",
      topic: "Hemidesmosomes and integrins",
      stem: "During the early stages of wound healing, migrating keratinocytes must detach from the basement membrane before moving across the wound surface.\n\nWhich adhesion molecule is most closely associated with the junction being disrupted?",
      options: {
        A: "Cadherin",
        B: "Connexin",
        C: "Selectin",
        D: "Integrin",
        E: "Claudin",
      },
      answer: "D",
      rationale_correct:
        "Hemidesmosomes anchor epithelial cells to the basement membrane via integrins that connect the intracellular cytoskeleton to extracellular matrix proteins such as laminin.",
      rationale_distractors: {
        A: "Cadherins join one cell to another in adherens junctions and desmosomes, not a cell to the basement membrane.",
        B: "Connexins form gap junctions, the channels that let neighbouring cells exchange ions and small molecules.",
        C: "Selectins make white blood cells slow down and roll along the vessel wall in inflammation, before integrins hold them firmly in place. They are not part of the junction between an epithelial cell and its basement membrane.",
        E: "Claudins are proteins of tight junctions, which seal the gap between neighbouring cells near the apical surface. They do not attach the cell to the basement membrane.",
      },
    },

    // 43. Neuro Q2 (options reordered)
    {
      type: "sba",
      group: "Neurology",
      topic: "Nicotinic acetylcholine receptor",
      stem: "Which of the following best describes the nicotinic acetylcholine receptor at the neuromuscular junction?",
      options: {
        A: "An intracellular receptor that alters gene transcription when ACh binds",
        B: "A ligand-gated ion channel that opens when ACh binds, allowing cation entry (mainly Na⁺) and depolarisation",
        C: "A voltage-gated Na⁺ channel that opens when ACh binds",
        D: "A G-protein-coupled receptor that activates a second messenger cascade",
        E: "A receptor tyrosine kinase that phosphorylates intracellular proteins",
      },
      answer: "B",
      rationale_correct:
        "The nicotinic ACh receptor is an ionotropic receptor, meaning the receptor and ion channel are one protein. When ACh binds, the channel opens and Na⁺ enters, depolarising the motor end plate (the end-plate potential). Because the ligand binds directly to the channel, the response is very fast (milliseconds). This speed is what lets muscle contraction closely follow nerve firing.",
      rationale_distractors: {
        A: "Intracellular receptors that change gene transcription are used by steroid and thyroid hormones. ACh cannot cross the cell membrane and acts at the cell surface.",
        C: "A voltage-gated channel opens in response to a change in membrane potential, not to a ligand binding. The voltage-gated Na⁺ channels in the muscle membrane open after the end-plate potential, not when ACh binds.",
        D: "A G-protein-coupled receptor describes the muscarinic acetylcholine receptor, which works more slowly through second messengers.",
        E: "Receptor tyrosine kinases are used by insulin and growth factors, not by acetylcholine.",
      },
    },

    // 44. Immunity Q5 (options reordered)
    {
      type: "sba",
      group: "Infection and immunity",
      topic: "MHC Class II antigen presentation",
      stem: "A macrophage phagocytoses a bacterium and presents bacterial peptides to a helper T cell.\n\nWhich molecule on the macrophage surface is responsible for presenting the peptide?",
      options: {
        A: "Toll-like receptor",
        B: "MHC Class I",
        C: "CD8",
        D: "MHC Class II",
        E: "Fc receptor",
      },
      answer: "D",
      rationale_correct:
        "Macrophages are professional antigen-presenting cells. Peptides from material they have engulfed are loaded onto MHC Class II molecules and shown to CD4 helper T cells.",
      rationale_distractors: {
        A: "Toll-like receptors recognise general patterns found on microbes and switch on the innate response. They do not present peptides to T cells.",
        B: "MHC Class I is found on all nucleated cells and presents peptides made inside the cell, such as viral proteins, to CD8 cytotoxic T cells.",
        C: "CD8 is a co-receptor on cytotoxic T cells that binds MHC Class I. It sits on the T cell, not the macrophage, and does not present peptide.",
        E: "Fc receptors bind the tail of antibodies so that the macrophage can engulf antibody-coated organisms. They do not present peptides.",
      },
    },

    // 45. Embryo Q1 (options reordered)
    {
      type: "sba",
      group: "Embryology",
      topic: "Germ layer derivatives",
      stem: "The adrenal gland has a cortex and a medulla, which develop from different germ layers.\n\nWhich structure shares its germ layer of origin with the adrenal medulla?",
      options: {
        A: "Tooth enamel",
        B: "Notochord",
        C: "Thymus",
        D: "Adrenal cortex",
        E: "Dermis of skin",
      },
      answer: "A",
      rationale_correct:
        "The adrenal medulla is an ectoderm derivative, like tooth enamel, the nervous system and the epidermis of the skin.",
      rationale_distractors: {
        B: "The notochord comes from mesoderm, not ectoderm.",
        C: "The thymus is an endoderm derivative, not an ectoderm one.",
        D: "The adrenal cortex is the trap: it comes from mesoderm, even though it is part of the same gland.",
        E: "The dermis of the skin comes from mesoderm. It is the epidermis that comes from ectoderm.",
      },
    },

    // 46. Senses Q2 (options reordered)
    {
      type: "sba",
      group: "Special senses",
      topic: "Superior oblique and the trochlear nerve",
      stem: "One of the muscles that move the eye turns the eyeball downwards and outwards.\n\nWhich nerve innervates this muscle?",
      options: {
        A: "Trigeminal nerve",
        B: "Facial nerve",
        C: "Abducens nerve",
        D: "Oculomotor nerve",
        E: "Trochlear nerve",
      },
      answer: "E",
      rationale_correct:
        "The muscle that turns the eye downwards and outwards is the superior oblique, which is supplied by the trochlear nerve (CN IV). A simple way to remember the eye muscles is LR6 SO4: lateral rectus is supplied by CN VI, superior oblique by CN IV, and all the other eye muscles by CN III.",
      rationale_distractors: {
        A: "The trigeminal nerve (CN V) carries sensation from the face and the surface of the eye and supplies the muscles of mastication. It does not move the eyeball.",
        B: "The facial nerve (CN VII) supplies the muscles of facial expression, including the muscle that closes the eyelids. It does not move the eyeball.",
        C: "The abducens nerve (CN VI) supplies the lateral rectus, which turns the eye outwards only.",
        D: "The oculomotor nerve (CN III) supplies all the other eye muscles: the superior, inferior and medial rectus and the inferior oblique.",
      },
    },

    // 47. Immunity Q6 (options reordered)
    {
      type: "sba",
      group: "Infection and immunity",
      topic: "DiGeorge syndrome",
      stem: "A child with DiGeorge syndrome is born without a functional thymus.\n\nWhich population of cells would be most severely reduced?",
      options: {
        A: "Macrophages",
        B: "Natural killer cells",
        C: "Plasma cells",
        D: "Neutrophils",
        E: "Mature T lymphocytes",
      },
      answer: "E",
      rationale_correct:
        "T-cell precursors from the bone marrow mature in the thymus. Without a functional thymus, very few mature T lymphocytes are produced.",
      rationale_distractors: {
        A: "Macrophages come from monocytes made in the bone marrow and do not need the thymus.",
        B: "Natural killer cells are lymphocytes of the innate immune system that do not need the thymus to mature.",
        C: "Plasma cells develop from B cells, which mature in the bone marrow, so they are still made. Their antibody responses may be weaker without T-cell help, but they are not the population most severely reduced.",
        D: "Neutrophils are made in the bone marrow and do not need the thymus.",
      },
    },

    // 48. GU Q4 (options reordered)
    {
      type: "sba",
      group: "Genitourinary",
      topic: "Benign prostatic hyperplasia",
      stem: "A 75-year-old man complains of a weak urinary stream, hesitancy, nocturia, and dribbling after urination.\n\nEnlargement of which anatomical structure is most likely responsible for his symptoms?",
      options: {
        A: "Peripheral zone of the prostate",
        B: "Bulbourethral gland",
        C: "Transitional zone of the prostate",
        D: "External urethral sphincter",
        E: "Seminal vesicle",
      },
      answer: "C",
      rationale_correct:
        "Benign prostatic hyperplasia (BPH) most commonly arises in the transitional zone of the prostate, which surrounds the prostatic urethra. Enlargement of this region compresses the urethra and causes obstructive urinary symptoms such as hesitancy, weak stream, nocturia, and terminal dribbling.",
      rationale_distractors: {
        A: "The peripheral zone is the most common site of prostate cancer but is less likely to cause urinary obstruction early in the disease.",
        B: "The bulbourethral glands are small, pea-sized glands below the prostate that secrete lubricating fluid. They do not enlarge to obstruct the urethra.",
        D: "The external urethral sphincter is a ring of skeletal muscle that gives voluntary control of urination. It does not enlarge with age to block the urethra.",
        E: "The seminal vesicles lie behind the bladder and add fluid to semen. They do not surround the urethra, so they do not obstruct the flow of urine.",
      },
    },

    // 49. MSK Q1 (options reordered)
    {
      type: "sba",
      group: "Musculoskeletal",
      topic: "Type I muscle fibres",
      stem: "Endurance-trained athletes typically have a high proportion of Type I muscle fibres.\n\nWhich characteristic would most strongly support sustained aerobic activity in these fibres?",
      options: {
        A: "Increased glycogen stores with few blood vessels",
        B: "Large fibre diameter and high myosin ATPase activity",
        C: "High glycogen content and absence of oxidative enzymes",
        D: "Reduced myoglobin concentration and fewer mitochondria",
        E: "Numerous mitochondria and abundant capillary supply",
      },
      answer: "E",
      rationale_correct:
        "Type I (slow-twitch) fibres rely on aerobic metabolism, requiring large numbers of mitochondria, high myoglobin content, and a rich capillary network to sustain prolonged activity.",
      rationale_distractors: {
        A: "Large glycogen stores with few blood vessels suit short bursts of anaerobic work, as in fast glycolytic fibres. Aerobic work needs a rich blood supply to deliver oxygen.",
        B: "A large diameter and high myosin ATPase activity give fast, powerful contractions that tire quickly, which describes Type II fibres. Type I fibres are thinner, with slower myosin ATPase.",
        C: "Aerobic metabolism depends on oxidative enzymes, so a fibre without them could not sustain endurance activity. High glycogen with little oxidative capacity describes fast glycolytic fibres.",
        D: "Type I fibres are the opposite of this: they are rich in myoglobin and mitochondria, which is why they look red. Low myoglobin and few mitochondria describe fast glycolytic fibres.",
      },
    },

    // 50. Skin Q2 (options reordered)
    {
      type: "sba",
      group: "Skin",
      topic: "Tanning and melanin transfer",
      stem: "A 24-year-old woman goes on a holiday and spends some time in the sun. At the time her skin had turned a bit red, but after returning home, she noticed her skin became slightly darker with a tan.\n\nWhich mechanism most directly accounts for this delayed darkening of the skin?",
      options: {
        A: "Increased transfer of melanin-containing melanosomes to keratinocytes",
        B: "Differentiation of fibroblasts into melanocytes",
        C: "Increased haemoglobin concentration in dermal capillaries",
        D: "Increased deposition of carotene in the stratum corneum",
        E: "Proliferation of keratinocytes producing melanin",
      },
      answer: "A",
      rationale_correct:
        "Melanocytes synthesise melanin and package it into melanosomes, which are transferred to surrounding keratinocytes, producing the visible tanning response.",
      rationale_distractors: {
        B: "Fibroblasts are connective tissue cells of the dermis and do not turn into melanocytes. Melanocytes come from the neural crest.",
        C: "More blood in the dermal capillaries makes skin look red, which explains the early redness after sun exposure and not the later tan.",
        D: "Carotene gives the skin a yellow-orange tint and comes from the diet, not from sun exposure.",
        E: "Keratinocytes do not make melanin. They receive it ready-made in melanosomes from melanocytes.",
      },
    },
  ],
};
