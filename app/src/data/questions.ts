export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  category?: string;
}

export const questions: Question[] = [
  {
    id: 1,
    question: "A 40-year-old man reports that while listening to music, he sees coloured shapes and lights synchronised with the notes. There is no substance use. This phenomenon, where stimulation in one sense automatically evokes an experience in another, is called:",
    options: ["A. Functional hallucination", "B. Synaesthesia", "C. Reflex hallucination", "D. Extracampine hallucination"],
    correctAnswer: "B",
    explanation: "Synaesthesia: automatic cross-modal sensory experience (e.g., sound → colour). Not a hallucination. Reflex = different modality triggered by external stimulus. Synaesthesia is neurological, often idiopathic.",
    category: "Psychopathology Perception"
  },
  {
    id: 2,
    question: "A patient describes seeing his own face superimposed on strangers in the street. This delusional misidentification syndrome — the belief that a persecutor changes appearance to take on multiple identities — is called:",
    options: ["A. Capgras syndrome", "B. Intermetamorphosis", "C. Fregoli syndrome", "D. Subjective doubles syndrome"],
    correctAnswer: "C",
    explanation: "Fregoli syndrome: delusional belief that different people are actually the same persecutor in disguise. Capgras = familiar person replaced by imposter. Intermetamorphosis = people swap identities with each other.",
    category: "Psychopathology Delusions"
  },
  {
    id: 3,
    question: "In psychopathology, the phenomenon of Gedankenlautwerden refers to:",
    options: ["A. Audible thoughts — hearing one's own thoughts spoken aloud (thought echo)", "B. Thought insertion from an external agency", "C. Thought broadcasting to other people (perseveration)", "D. Repetition of thoughts that cannot be stopped"],
    correctAnswer: "A",
    explanation: "Gedankenlautwerden (thought echo/audible thoughts): a Schneiderian first-rank symptom where the patient hears their own thoughts spoken aloud, either simultaneously or just after thinking them.",
    category: "Psychopathology Hallucinations"
  },
  {
    id: 4,
    question: "[Assertion–Reason] Assertion (A): In schizophrenia, formal thought disorder is considered a disorder of the form of thinking rather than its content. Reason (R): Loosening of associations, tangentiality, and word salad all reflect a breakdown in the logical connections between ideas, not in the belief content itself.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both A and R are true, R correctly explains A. Formal thought disorder is about how thinking is structured (connections between ideas), not the content of beliefs. Loosening of associations, tangentiality, and word salad all reflect disrupted logical connections.",
    category: "Psychopathology Thought Disorder"
  },
  {
    id: 5,
    question: "A patient consistently interprets neutral events as personally directed towards him (e.g., a stranger coughing = a sign meant for him) but does NOT yet form a firm delusional belief. This prodromal phenomenon is best described as:",
    options: ["A. Delusional perception", "B. Apophany (delusional mood with self-reference)", "C. Ideas of reference not yet crystallised into delusion", "D. Overvalued idea"],
    correctAnswer: "C",
    explanation: "Ideas of reference not yet crystallised into full delusion. In Conrad's terms, this is the apophany phase. The key distinction: the patient has not yet formed a fixed false belief — there is still partial doubt.",
    category: "Psychopathology Delusions — Early Features"
  },
  {
    id: 6,
    question: "[Match the Following] Match each motor phenomenon (Column I) with its correct description (Column II):\nCOLUMN I: 1. Waxy flexibility, 2. Mitgehen, 3. Echopraxia, 4. Negativism (active)\nCOLUMN II: P. Automatic imitation of examiner's movements, Q. Limb maintains position like wax, R. Extreme form of Mitmachen — moves with lightest touch, S. Patient does opposite of what is asked",
    options: ["A. 1-Q, 2-R, 3-P, 4-S", "B. 1-P, 2-R, 3-Q, 4-S", "C. 1-Q, 2-P, 3-R, 4-S", "D. 1-R, 2-Q, 3-P, 4-S"],
    correctAnswer: "A",
    explanation: "1-Q (waxy flexibility = limb stays), 2-R (Mitgehen = extreme Mitmachen, moves with fingertip), 3-P (Echopraxia = imitation of examiner's movements), 4-S (Active negativism = opposite of request).",
    category: "Psychopathology Catatonia"
  },
  {
    id: 7,
    question: "Micropsia, macropsia, and dysmorphopsia are all examples of which category of perceptual disturbance?",
    options: ["A. Hallucinations", "B. Illusions", "C. Distortions of perception (qualitative/quantitative changes in existing percepts)", "D. Pseudohallucinations"],
    correctAnswer: "C",
    explanation: "Distortions: changes in size (micro/macropsia) or shape (dysmorphopsia) of real perceived objects. These are quantitative/qualitative changes in existing percepts — not false perceptions or hallucinations.",
    category: "Psychopathology Perception"
  },
  {
    id: 8,
    question: "[Assertion–Reason] Assertion (A): Obsessions are classified as a disorder of the content of thought. Reason (R): Obsessions are unwanted, intrusive thoughts with specific, often distressing content (e.g., contamination, harm), and they are ego-dystonic and recognised by the patient as their own.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both A and R are true, R correctly explains A. Obsessions are classified under disorders of thought content because they concern specific, unwanted thought themes. The ego-dystonic nature and insight are characteristic features.",
    category: "Psychopathology OCD"
  },
  {
    id: 9,
    question: "A patient with severe depression says, 'I feel as if I'm watching myself from outside, like I'm not real.' Another patient says, 'The world around me looks unreal, as if I'm behind glass.' Which terms BEST describe these experiences, respectively?",
    options: ["A. Depersonalisation; Derealisation", "B. Derealisation; Depersonalisation", "C. Dissociation; Conversion", "D. Nihilistic delusion; Depersonalisation"],
    correctAnswer: "A",
    explanation: "Depersonalisation = self feels unreal/detached (watching oneself). Derealisation = external world feels unreal. Both can co-occur and are classified under DSM-5 Depersonalisation/Derealisation Disorder.",
    category: "Psychopathology Dissociation"
  },
  {
    id: 10,
    question: "According to Karl Jaspers, which of the following is NOT a defining criterion of a true delusion?",
    options: ["A. Held with absolute conviction", "B. Not amenable to logical argument or counter-evidence", "C. Always arising from a mood state (mood-congruent)", "D. Impossible in content or out of keeping with sociocultural background"],
    correctAnswer: "C",
    explanation: "Jaspers' three criteria for delusion: (1) absolute conviction, (2) incorrigibility, (3) impossible or unlikely content. Mood-congruence is NOT a defining criterion. Delusions can be mood-incongruent (as in schizophrenia).",
    category: "Psychopathology Delusions — Theory"
  },
  {
    id: 11,
    question: "DSM-5 requires at least how many of five criterion A symptoms for a diagnosis of Major Depressive Episode, and which of the following symptoms MUST be among them?",
    options: ["A. 4 symptoms; at least one must be insomnia or hypersomnia", "B. 5 symptoms; at least one must be depressed mood or loss of interest/pleasure", "C. 5 symptoms; at least one must be psychomotor retardation or agitation", "D. 3 symptoms; all five core symptoms are equally weighted"],
    correctAnswer: "B",
    explanation: "DSM-5 MDE requires ≥5 of 9 symptoms over ≥2 weeks, with at least one being depressed mood OR loss of interest/pleasure (anhedonia). These are the gateway symptoms — without them, criteria are not met.",
    category: "DSM-5 Mood Disorders"
  },
  {
    id: 12,
    question: "[Match the Following] Match the DSM-5 specifier (Column I) with the disorder it applies to (Column II):\nCOLUMN I: 1. 'With peripartum onset', 2. 'With catatonia', 3. 'With anxious distress', 4. 'With mixed features'\nCOLUMN II: P. Schizophrenia spectrum disorder, Q. Major depressive disorder / Bipolar, R. MDD, Bipolar I, Bipolar II, or Schizophrenia, S. MDD or Bipolar I/II",
    options: ["A. 1-Q, 2-R, 3-S, 4-S", "B. 1-Q, 2-P, 3-R, 4-S", "C. 1-P, 2-Q, 3-R, 4-S", "D. 1-Q, 2-R, 3-R, 4-Q"],
    correctAnswer: "D",
    explanation: "'With peripartum onset' = MDD/Bipolar. 'With catatonia' = can be added to MDD, Bipolar I/II, schizophrenia. 'With anxious distress' = cross-cutting for MDD, Bipolar, Schizophrenia. 'With mixed features' = MDD or Bipolar I/II.",
    category: "DSM-5 Specifiers"
  },
  {
    id: 13,
    question: "According to ICD-11, which category replaces the ICD-10 concept of Somatoform Disorders?",
    options: ["A. Somatic Symptom and Related Disorders (same as DSM-5)", "B. Bodily Distress Disorder (BDD) replacing all previous somatoform subtypes under one umbrella", "C. Hypochondriacal Disorder retained as a standalone", "D. Conversion disorder retained under Neurological Symptom Disorder separately"],
    correctAnswer: "B",
    explanation: "ICD-11 introduced Bodily Distress Disorder (BDD) as a single category replacing most ICD-10 somatoform subtypes. It focuses on bodily symptoms accompanied by distress and excessive health-focused attention rather than on medically unexplained symptoms.",
    category: "ICD-11 Classification"
  },
  {
    id: 14,
    question: "[Assertion–Reason] Assertion (A): DSM-5 removed the bereavement exclusion for diagnosing Major Depressive Disorder. Reason (R): Clinically significant depressive episodes may arise in the context of loss and are not biologically distinct from other MDE; denying diagnosis delays treatment.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both A and R true. DSM-5 removed the bereavement exclusion because grief-related MDE is clinically and biologically similar to other MDE; artificial exclusion denied patients treatment. The rationale in R correctly explains this decision.",
    category: "DSM-5 MDD"
  },
  {
    id: 15,
    question: "In ICD-11, Prolonged Grief Disorder is a new addition. Which of the following statements about its diagnostic criteria is CORRECT?",
    options: ["A. Symptoms must be present for at least 1 month after bereavement", "B. Symptoms must persist for more than 6 months after the death, causing significant impairment", "C. Diagnosis requires co-occurring major depressive disorder", "D. It is classified under Anxiety and Fear-Related Disorders in ICD-11"],
    correctAnswer: "B",
    explanation: "ICD-11 Prolonged Grief Disorder: bereavement + persistent yearning/longing + at least 2 associated symptoms (e.g., bitterness, difficulty accepting death) for >6 months causing significant impairment. It is under 'Disorders Specifically Associated with Stress.'",
    category: "ICD-11 New Disorders"
  },
  {
    id: 16,
    question: "Which of the following DSM-5 changes CORRECTLY distinguishes Schizophrenia from its DSM-IV criteria?",
    options: ["A. Subtypes (paranoid, catatonic, disorganised, undifferentiated, residual) were retained", "B. Only one Criterion A symptom is now sufficient if it is a Schneiderian first-rank symptom", "C. Subtypes were eliminated; catatonia is now a specifier; bizarre delusion no longer counts as single symptom", "D. Duration criterion was changed from 6 months to 3 months"],
    correctAnswer: "C",
    explanation: "Key DSM-5 schizophrenia changes: subtypes abolished, catatonia added as specifier, bizarre delusion/prominent Schneiderian FRS no longer counts as single symptom (≥2 Criterion A always needed). Duration remained 6 months.",
    category: "DSM-5 Schizophrenia Spectrum"
  },
  {
    id: 17,
    question: "According to DSM-5, which of the following is a criterion for Persistent Depressive Disorder (Dysthymia) that distinguishes it from MDD?",
    options: ["A. Presence of at least 5 neurovegetative symptoms", "B. Depressed mood for at least 2 years (1 year in children/adolescents), present most of the day, more days than not", "C. Absence of all neurovegetative symptoms", "D. Requires at least one hospitalisation for mood symptoms"],
    correctAnswer: "B",
    explanation: "PDD (Dysthymia): depressed mood most of the day, more days than not, for ≥2 years (1 year children/adolescents), with ≥2 associated symptoms. Distinguished from MDD by lower severity but greater chronicity.",
    category: "DSM-5 Mood Disorders"
  },
  {
    id: 18,
    question: "[Match the Following] Match the DSM-5 disorder (Column I) with its minimum duration criterion (Column II):\nCOLUMN I: 1. Brief Psychotic Disorder, 2. Schizophreniform Disorder, 3. Schizophrenia, 4. Delusional Disorder\nCOLUMN II: P. ≥6 months (including prodrome/residual), Q. 1 day to <1 month, R. 1 month to <6 months, S. ≥1 month of delusions",
    options: ["A. 1-Q, 2-R, 3-P, 4-S", "B. 1-R, 2-Q, 3-P, 4-S", "C. 1-Q, 2-P, 3-R, 4-S", "D. 1-S, 2-R, 3-P, 4-Q"],
    correctAnswer: "A",
    explanation: "Brief Psychotic Disorder (1 day–<1 month = Q), Schizophreniform (1–6 months = R), Schizophrenia (≥6 months = P), Delusional Disorder (≥1 month delusions = S).",
    category: "DSM-5 Psychosis Spectrum"
  },
  {
    id: 19,
    question: "In DSM-5, Hoarding Disorder is classified under which chapter?",
    options: ["A. Anxiety Disorders", "B. Obsessive-Compulsive and Related Disorders", "C. Somatic Symptom and Related Disorders", "D. Personality Disorders"],
    correctAnswer: "B",
    explanation: "DSM-5 placed Hoarding Disorder under Obsessive-Compulsive and Related Disorders alongside OCD, BDD, Trichotillomania, and Excoriation Disorder — reflecting shared phenomenology and treatment responsiveness to SSRIs/ERP.",
    category: "DSM-5 OC-Related"
  },
  {
    id: 20,
    question: "[Assertion–Reason] Assertion (A): DSM-5 replaced the DSM-IV multiaxial system with a single-axis non-multiaxial approach for clinical diagnosis. Reason (R): The multiaxial system was replaced because it artificially separated mental and medical disorders, and the dimensional approach better captures comorbidity and functional severity.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both true; R correctly explains A. DSM-5 replaced the 5-axis multiaxial system with a non-multiaxial approach where mental disorders, medical conditions, and psychosocial/contextual factors are all listed together with ICD codes.",
    category: "DSM-5 Classification System"
  },
  {
    id: 21,
    question: "Lesion of the right parietal lobe in a right-handed individual is MOST likely to produce which of the following?",
    options: ["A. Broca's aphasia", "B. Hemispatial neglect of the left side", "C. Gerstmann syndrome", "D. Wernicke's aphasia"],
    correctAnswer: "B",
    explanation: "Right parietal lesion → left hemispatial neglect (contralateral). Gerstmann = left parietal. Broca's/Wernicke's aphasia = left hemisphere. Right parietal specialises in spatial attention and visuospatial processing.",
    category: "Neuropsychology Localisation"
  },
  {
    id: 22,
    question: "Gerstmann syndrome — seen with dominant (left) parietal lesion — consists of all of the following EXCEPT:",
    options: ["A. Finger agnosia", "B. Acalculia", "C. Right-left disorientation", "D. Prosopagnosia"],
    correctAnswer: "D",
    explanation: "Gerstmann syndrome (left angular gyrus): finger agnosia, acalculia, agraphia, right-left disorientation. Prosopagnosia (face recognition failure) is a right occipito-temporal/fusiform lesion — NOT part of Gerstmann.",
    category: "Neuropsychology Parietal Lobe"
  },
  {
    id: 23,
    question: "[Match the Following] Match the frontal lobe syndrome (Column I) with its key clinical feature (Column II):\nCOLUMN I: 1. Orbitofrontal syndrome, 2. Dorsolateral prefrontal syndrome, 3. Medial frontal (anterior cingulate) syndrome, 4. Pseudodepression\nCOLUMN II: P. Apathy, psychomotor slowing, abulia, Q. Disinhibition, impulsivity, tactless social behaviour, R. Deficits in working memory, planning, cognitive flexibility, S. Akinetic mutism in extreme form",
    options: ["A. 1-Q, 2-R, 3-S, 4-P", "B. 1-R, 2-Q, 3-P, 4-S", "C. 1-Q, 2-P, 3-R, 4-S", "D. 1-P, 2-R, 3-Q, 4-S"],
    correctAnswer: "A",
    explanation: "1-Q (orbitofrontal = disinhibition/impulsivity), 2-R (dorsolateral = executive/working memory), 3-S (medial/cingulate = akinetic mutism extreme form), 4-P (pseudodepression = apathy/abulia from medial frontal, also described as 'pseudodepression' by Blumer & Benson).",
    category: "Neuropsychology Frontal Lobe"
  },
  {
    id: 24,
    question: "The Wisconsin Card Sorting Test (WCST) is specifically sensitive to dysfunction of which brain region?",
    options: ["A. Hippocampus", "B. Dorsolateral prefrontal cortex", "C. Left temporal lobe", "D. Right parietal lobe"],
    correctAnswer: "B",
    explanation: "WCST measures cognitive flexibility and set-shifting, specifically sensitive to dorsolateral prefrontal cortex dysfunction. Perseveration errors (inability to shift set) are the hallmark finding in frontal lobe damage.",
    category: "Neuropsychology Assessment"
  },
  {
    id: 25,
    question: "[Assertion–Reason] Assertion (A): The dopamine hypothesis of schizophrenia posits that positive symptoms are associated with hyperactivity of dopamine in the mesolimbic pathway. Reason (R): All effective antipsychotics block D2 receptors, and their therapeutic potency correlates with their D2 receptor affinity.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "B",
    explanation: "Both true but R is an independent finding that does not specifically explain A. The dopamine hypothesis specifically names the mesolimbic pathway for positive symptoms. R (D2 potency correlation) is a separate supporting finding — both are true but the causal claim in R is a parallel, not an explanation of A.",
    category: "Neuropsychology Neurotransmitters"
  },
  {
    id: 26,
    question: "Klüver-Bucy syndrome results from bilateral lesion of which structure and is characterised by which cluster?",
    options: ["A. Hippocampus — anterograde amnesia, confabulation, temporal disorientation", "B. Amygdala — hypersexuality, hyperphagia, visual agnosia (psychic blindness), placidity", "C. Thalamus — amnesia, apathy, and sensory relay dysfunction", "D. Cingulate gyrus — akinetic mutism, emotional blunting"],
    correctAnswer: "B",
    explanation: "Klüver-Bucy syndrome (bilateral amygdalectomy): hypersexuality, hyperphagia, psychic blindness (visual agnosia), hyperorality, placidity (loss of fear/aggression). Classically described after bilateral temporal lobectomy in monkeys.",
    category: "Neuropsychology Limbic System"
  },
  {
    id: 27,
    question: "Which neurotransmitter system is MOST implicated in the pathophysiology of panic disorder, with projections from the locus coeruleus forming a key substrate?",
    options: ["A. Serotonin (dorsal raphe)", "B. Noradrenaline (locus coeruleus)", "C. Dopamine (ventral tegmental area)", "D. GABA-A (basolateral amygdala)"],
    correctAnswer: "B",
    explanation: "Noradrenaline via locus coeruleus is most implicated in panic disorder. LC stimulation produces panic-like symptoms; clonidine (alpha-2 agonist, reduces LC firing) has antipanic properties. GABA/serotonin are also involved but NA is primary for acute panic.",
    category: "Neuropsychology Anxiety"
  },
  {
    id: 28,
    question: "The Rey Auditory Verbal Learning Test (RAVLT) is primarily used to assess which cognitive domain?",
    options: ["A. Executive function and set-shifting", "B. Verbal learning, memory encoding, and delayed recall", "C. Visuospatial construction and perception", "D. Processing speed and psychomotor function"],
    correctAnswer: "B",
    explanation: "RAVLT: 15-word list presented 5 times, assessing verbal learning curve, encoding, delayed recall, and recognition. Sensitive to hippocampal dysfunction. Used in dementia differential, TBI, and epilepsy assessment.",
    category: "Neuropsychology Memory Assessment"
  },
  {
    id: 29,
    question: "[Match the Following] Match the neurological disorder (Column I) with its PRIMARY neuropathological feature (Column II):\nCOLUMN I: 1. Alzheimer's disease, 2. Parkinson's disease, 3. Frontotemporal dementia (TDP-43 type), 4. Dementia with Lewy bodies\nCOLUMN II: P. Lewy bodies in substantia nigra, Q. TDP-43 inclusions in frontal/temporal cortex, R. Amyloid plaques and neurofibrillary tangles (tau), S. Cortical and subcortical Lewy bodies",
    options: ["A. 1-R, 2-P, 3-Q, 4-S", "B. 1-Q, 2-P, 3-R, 4-S", "C. 1-R, 2-S, 3-Q, 4-P", "D. 1-P, 2-R, 3-Q, 4-S"],
    correctAnswer: "A",
    explanation: "1-R (Alzheimer = amyloid plaques + NFT/tau), 2-P (Parkinson = Lewy bodies in substantia nigra), 3-Q (FTD-TDP type = TDP-43 inclusions), 4-S (DLB = cortical + subcortical Lewy bodies).",
    category: "Neuropsychology Dementia"
  },
  {
    id: 30,
    question: "A patient with carbon monoxide poisoning develops inability to recognise familiar faces but can match them correctly on a non-identity task. There is no visual acuity problem. This specific deficit is called:",
    options: ["A. Simultanagnosia", "B. Aperceptive prosopagnosia", "C. Associative prosopagnosia", "D. Anosognosia"],
    correctAnswer: "C",
    explanation: "Associative prosopagnosia: the percept is formed (faces are matched correctly) but cannot be linked to stored identity information. Contrasts with aperceptive prosopagnosia (failure to form percept). Right occipitotemporal/fusiform face area lesion.",
    category: "Neuropsychology Agnosia"
  },
  {
    id: 31,
    question: "In DBT (Dialectical Behaviour Therapy) for Borderline Personality Disorder, the core dialectic that gives the therapy its name refers to the balance between:",
    options: ["A. Cognitive restructuring and behavioural activation", "B. Radical acceptance and change (validation vs. behavioural change strategies)", "C. Exposure and response prevention", "D. Mindfulness and relaxation training"],
    correctAnswer: "B",
    explanation: "DBT's core dialectic: acceptance (validation, radical acceptance) vs. change (behavioural skills, cognitive restructuring). Linehan built this to address the tension between accepting patients as they are while pushing for change — the central dialectical tension in BPD treatment.",
    category: "Therapies DBT"
  },
  {
    id: 32,
    question: "[Assertion–Reason] Assertion (A): Eye Movement Desensitisation and Reprocessing (EMDR) is a first-line, evidence-based treatment for PTSD recommended by NICE and WHO. Reason (R): EMDR is hypothesised to work through bilateral stimulation that facilitates adaptive processing of traumatic memories in the Adaptive Information Processing (AIP) model.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both A and R true; R correctly explains A. EMDR is NICE/WHO first-line for PTSD alongside trauma-focused CBT. The AIP model proposes bilateral stimulation facilitates processing of traumatically 'frozen' memories. R is the accepted theoretical mechanism.",
    category: "Therapies Trauma"
  },
  {
    id: 33,
    question: "[Match the Following] Match the psychological therapy (Column I) with its developer (Column II):\nCOLUMN I: 1. Acceptance and Commitment Therapy (ACT), 2. Dialectical Behaviour Therapy (DBT), 3. Rational Emotive Behaviour Therapy (REBT), 4. Mindfulness-Based Cognitive Therapy (MBCT)\nCOLUMN II: P. Marsha Linehan, Q. Albert Ellis, R. Steven Hayes, S. Zindel Segal, Mark Williams, John Teasdale",
    options: ["A. 1-R, 2-P, 3-Q, 4-S", "B. 1-P, 2-Q, 3-R, 4-S", "C. 1-R, 2-Q, 3-P, 4-S", "D. 1-Q, 2-P, 3-R, 4-S"],
    correctAnswer: "A",
    explanation: "1-R (ACT = Steven Hayes, 1980s–90s), 2-P (DBT = Marsha Linehan, 1991), 3-Q (REBT = Albert Ellis, 1955), 4-S (MBCT = Segal, Williams, Teasdale, 2002).",
    category: "Therapies History"
  },
  {
    id: 34,
    question: "In CBT for panic disorder, the primary cognitive target is:",
    options: ["A. Core schema of unworthiness", "B. Catastrophic misinterpretation of benign bodily sensations", "C. Behavioural avoidance of social situations", "D. Thought suppression of intrusive images"],
    correctAnswer: "B",
    explanation: "Clark's cognitive model of panic (1986): the primary cognitive target is catastrophic misinterpretation of benign bodily sensations (e.g., heartbeat → heart attack). CBT uses interoceptive exposure + cognitive restructuring to correct this.",
    category: "Therapies CBT"
  },
  {
    id: 35,
    question: "Mentalisation-Based Treatment (MBT) was developed specifically for which personality disorder, and by whom?",
    options: ["A. Narcissistic PD — Otto Kernberg", "B. Borderline PD — Peter Fonagy and Anthony Bateman", "C. Antisocial PD — Marsha Linehan", "D. Schizotypal PD — Aaron Beck"],
    correctAnswer: "B",
    explanation: "MBT for Borderline PD by Peter Fonagy and Anthony Bateman (1999). Based on attachment theory and the concept that BPD involves impaired mentalisation — the capacity to understand mental states in self and others.",
    category: "Therapies Personality Disorders"
  },
  {
    id: 36,
    question: "Motivational Interviewing (MI) is guided by the OARS principle. What does OARS stand for?",
    options: ["A. Open questions, Affirmations, Reflections, Summarising", "B. Observation, Assessment, Reflection, Support", "C. Outcome goals, Advice, Restructuring, Support", "D. Open questions, Ambivalence, Resistance, Summarising"],
    correctAnswer: "A",
    explanation: "OARS = Open questions, Affirmations, Reflective listening, Summarising. These are the core micro-skills of MI (Miller & Rollnick). They build rapport, elicit change talk, and resolve ambivalence.",
    category: "Therapies MI"
  },
  {
    id: 37,
    question: "[Assertion–Reason] Assertion (A): Exposure with Response Prevention (ERP) is the first-line psychological treatment for OCD. Reason (R): ERP works by habituation and violation of threat expectancy — repeated exposure without rituals teaches the brain that feared consequences do not occur and anxiety reduces naturally.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both true; R correctly explains A. ERP (Foa & Kozak) is first-line for OCD. Modern models emphasise inhibitory learning and violation of threat expectancy rather than pure habituation, but the core mechanism in R captures the evidence-based rationale.",
    category: "Therapies OCD"
  },
  {
    id: 38,
    question: "Transcranial Magnetic Stimulation (TMS) for treatment-resistant depression is FDA-approved. Repetitive TMS (rTMS) at HIGH frequency (≥10 Hz) applied to which brain area is the standard protocol?",
    options: ["A. Right dorsolateral prefrontal cortex (inhibitory)", "B. Left dorsolateral prefrontal cortex (excitatory/activating)", "C. Bilateral occipital cortex", "D. Right parietal cortex"],
    correctAnswer: "B",
    explanation: "Standard rTMS protocol: high-frequency (10 Hz) stimulation of the LEFT DLPFC (excitatory/activating depressed region). Low-frequency (1 Hz) rTMS of the right DLPFC (inhibitory) is an alternative protocol.",
    category: "Therapies Neuromodulation"
  },
  {
    id: 39,
    question: "Schema Therapy, developed by Jeffrey Young, specifically targets which population that standard CBT had limited success with?",
    options: ["A. Patients with acute psychosis", "B. Patients with chronic, characterological, and personality disorder presentations where early maladaptive schemas originate in childhood", "C. Patients with treatment-resistant depression not linked to early adversity", "D. Patients with first-episode schizophrenia"],
    correctAnswer: "B",
    explanation: "Schema Therapy (Young, 1990s) was designed for patients with chronic, characterological difficulties and personality disorders where early maladaptive schemas (EMSs) formed in childhood drive persistent dysfunction — populations where standard CBT had limited long-term benefit.",
    category: "Therapies Schema Therapy"
  },
  {
    id: 40,
    question: "In Carl Rogers' Person-Centred Therapy, the THREE core conditions necessary and sufficient for therapeutic change are:",
    options: ["A. Rapport, empathy, and positive reinforcement", "B. Congruence (genuineness), unconditional positive regard, and empathic understanding", "C. Insight, transference, and free association", "D. Behavioural activation, cognitive restructuring, and relaxation"],
    correctAnswer: "B",
    explanation: "Rogers' core conditions: Congruence (therapist genuineness), Unconditional Positive Regard (non-judgemental acceptance), and Empathic Understanding. These are 'necessary and sufficient' conditions (Rogers, 1957).",
    category: "Therapies Humanistic"
  },
  {
    id: 41,
    question: "Which property of a psychological test refers to the degree to which it measures what it claims to measure, and which of the following is an example of criterion validity?",
    options: ["A. Face validity — the test looks like it measures what it should", "B. Criterion validity — a depression scale score correlates with psychiatrist-rated diagnosis (concurrent) or predicts relapse (predictive)", "C. Construct validity — scale items cover all aspects of the theoretical construct", "D. Content validity — the test correlates with another established scale measuring the same construct"],
    correctAnswer: "B",
    explanation: "Criterion validity: the scale score correlates with an external criterion (concurrent = current gold standard; predictive = future outcome). Content validity = items cover the construct domain. Construct validity = convergent and discriminant validity.",
    category: "Assessment Psychometrics"
  },
  {
    id: 42,
    question: "[Match the Following] Match the psychological test (Column I) with what it primarily measures (Column II):\nCOLUMN I: 1. Trail Making Test (Part B), 2. Digit Span Backward, 3. Rey–Osterrieth Complex Figure, 4. Stroop Color-Word Test\nCOLUMN II: P. Frontal executive function — set-shifting and cognitive flexibility, Q. Visuospatial memory and constructional ability, R. Working memory (manipulation of information), S. Response inhibition and selective attention",
    options: ["A. 1-P, 2-R, 3-Q, 4-S", "B. 1-S, 2-P, 3-Q, 4-R", "C. 1-P, 2-Q, 3-R, 4-S", "D. 1-R, 2-P, 3-S, 4-Q"],
    correctAnswer: "A",
    explanation: "1-P (TMT-B = set-shifting/executive), 2-R (Digit Span Backward = working memory/manipulation), 3-Q (Rey-Osterrieth = visuospatial memory and construction), 4-S (Stroop = response inhibition and selective attention).",
    category: "Assessment Neuropsychological Tests"
  },
  {
    id: 43,
    question: "[Assertion–Reason] Assertion (A): The Minnesota Multiphasic Personality Inventory (MMPI-2) is considered an objective personality test. Reason (R): Objective tests use structured, standardised items with predetermined scoring keys, limiting examiner subjectivity in interpretation.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both true; R correctly explains A. MMPI-2 is objective (structured items, empirically derived scoring keys, standardised). R precisely defines why MMPI-2 is classified as objective — no subjective interpretation of ambiguous stimuli.",
    category: "Assessment Personality Tests"
  },
  {
    id: 44,
    question: "The Thematic Apperception Test (TAT) was developed by Murray and Morgan. The theoretical construct it aims to assess — that individuals project their own needs, conflicts, and emotional themes onto ambiguous stimuli — is based on which principle?",
    options: ["A. The reflection principle", "B. The projective hypothesis", "C. The primary process hypothesis", "D. The apperception principle"],
    correctAnswer: "B",
    explanation: "The projective hypothesis (Frank, 1939): when presented with ambiguous stimuli, individuals project their unconscious needs, conflicts, wishes, and emotional themes. This underlies all projective tests including TAT, Rorschach, and SCT.",
    category: "Assessment Projective Tests"
  },
  {
    id: 45,
    question: "On the WAIS-IV, a patient scores 2 SD below the mean on Processing Speed Index (PSI) but within normal range on Verbal Comprehension Index (VCI). This pattern is MOST consistent with:",
    options: ["A. Moderate intellectual disability", "B. Global cognitive decline consistent with early dementia", "C. A specific processing speed deficit (seen in TBI, ADHD, depression, or white matter disease) without global impairment", "D. Malingering or poor effort"],
    correctAnswer: "C",
    explanation: "Specific processing speed deficit with intact verbal comprehension. This dissociation pattern is classic in ADHD, mild TBI, depression, and white matter disease — not global dementia or ID, which would show broad impairment.",
    category: "Assessment Intelligence"
  },
  {
    id: 46,
    question: "The Luria-Nebraska Neuropsychological Battery (LNNB) assesses all of the following domains EXCEPT:",
    options: ["A. Motor functions and rhythm", "B. Verbal and spatial skills", "C. Reading, writing, and arithmetic", "D. Personality structure and defence mechanisms"],
    correctAnswer: "D",
    explanation: "LNNB assesses motor, rhythm, tactile, visual, receptive/expressive language, reading, writing, arithmetic, memory, and intellectual processes. Personality structure and defence mechanisms are assessed by projective/objective personality tests, not the LNNB.",
    category: "Assessment Neuropsychological Battery"
  },
  {
    id: 47,
    question: "The Sentence Completion Test (SCT) is classified as a projective technique. Which of the following BEST describes its theoretical basis?",
    options: ["A. Patients complete structured forced-choice statements revealing personality traits objectively", "B. Patients complete open-ended sentence stems, projecting their attitudes, wishes, fears, and conflicts through their responses", "C. Patients draw incomplete figures to reveal spatial ability", "D. Patients sort cards by abstract categories to assess executive function"],
    correctAnswer: "B",
    explanation: "SCT (projective): incomplete sentence stems (e.g., 'My mother…') are completed by the patient. Based on the projective hypothesis — responses reveal unconscious attitudes, wishes, fears, and interpersonal schemas in a semi-structured format.",
    category: "Assessment Projective Tests"
  },
  {
    id: 48,
    question: "[Match the Following] Match the assessment tool (Column I) with its primary clinical use (Column II):\nCOLUMN I: 1. Columbia Suicide Severity Rating Scale (C-SSRS), 2. EDE-Q, 3. PCL-5, 4. SCID-5\nCOLUMN II: P. Severity of eating disorder psychopathology, Q. Suicidal ideation and behaviour classification, R. PTSD symptom severity (DSM-5 aligned), S. Gold-standard diagnostic interview for DSM-5 disorders",
    options: ["A. 1-Q, 2-P, 3-R, 4-S", "B. 1-P, 2-Q, 3-R, 4-S", "C. 1-Q, 2-R, 3-P, 4-S", "D. 1-S, 2-P, 3-Q, 4-R"],
    correctAnswer: "A",
    explanation: "1-Q (C-SSRS = suicidal ideation/behaviour classification), 2-P (EDE-Q = eating disorder psychopathology severity), 3-R (PCL-5 = PTSD symptoms, DSM-5 aligned, 20 items), 4-S (SCID-5 = gold-standard DSM-5 diagnostic interview).",
    category: "Assessment Clinical Tools"
  },
  {
    id: 49,
    question: "Inter-rater reliability in psychological assessment refers to:",
    options: ["A. Consistency of scores when the same rater re-administers the test after a time interval", "B. Degree of agreement between two or more independent raters scoring the same subject", "C. Internal consistency of items within a scale (measured by Cronbach's alpha)", "D. Correlation between two parallel forms of the same test"],
    correctAnswer: "B",
    explanation: "Inter-rater reliability: degree of agreement between two or more independent raters. Test-retest = same rater over time. Internal consistency = Cronbach's alpha. Parallel-forms = two equivalent test versions.",
    category: "Assessment Reliability"
  },
  {
    id: 50,
    question: "[Assertion–Reason] Assertion (A): The Montreal Cognitive Assessment (MoCA) is more sensitive than the MMSE for detecting mild cognitive impairment (MCI). Reason (R): MoCA includes items assessing executive function, visuospatial abilities, and delayed recall with category cue, which are affected early in MCI but not tested by the MMSE.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both true; R correctly explains A. MoCA (Nasreddine, 2005) is more sensitive for MCI because it adds Trail Making, clock drawing, phonemic fluency, and cued recall — domains impaired early in MCI but not tested by MMSE.",
    category: "Assessment Cognitive Screening"
  },
  {
    id: 51,
    question: "A patient on long-term clozapine develops drooling of saliva (sialorrhoea). This side effect is paradoxically caused by which mechanism, given that clozapine has anticholinergic properties?",
    options: ["A. Clozapine's M1 muscarinic antagonism is stronger than its M4 effect", "B. Clozapine is actually a partial agonist at M4 receptors, stimulating salivary secretion", "C. Clozapine is an antagonist at M1 and M2 but an agonist or partial agonist at M4, promoting rather than inhibiting salivary secretion", "D. Sialorrhoea occurs via alpha-2 adrenoceptor agonism reducing swallowing"],
    correctAnswer: "C",
    explanation: "Clozapine's paradoxical sialorrhoea: clozapine is primarily M1/M2 antagonist (→ anticholinergic) but acts as a partial agonist/agonist at M4 muscarinic receptors in salivary glands, stimulating saliva production. This explains sialorrhoea despite overall anticholinergic profile.",
    category: "Pharmacology Clozapine"
  },
  {
    id: 52,
    question: "Which of the following antidepressants has the LONGEST half-life (and active metabolite), making it most suitable when missed doses or abrupt discontinuation are concerns?",
    options: ["A. Paroxetine", "B. Sertraline", "C. Fluoxetine (active metabolite norfluoxetine t½ ~1–2 weeks)", "D. Citalopram"],
    correctAnswer: "C",
    explanation: "Fluoxetine has the longest half-life (~1–6 days) with active metabolite norfluoxetine (t½ ~4–16 days). This creates a self-tapering effect, making it safest when adherence is poor and reducing discontinuation syndrome risk.",
    category: "Pharmacology Antidepressants"
  },
  {
    id: 53,
    question: "[Match the Following] Match the drug (Column I) with its mechanism of action (Column II):\nCOLUMN I: 1. Aripiprazole, 2. Atomoxetine, 3. Buspirone, 4. Pregabalin\nCOLUMN II: P. Selective NRI (noradrenaline reuptake inhibitor), Q. Partial D2/D3 agonist + partial 5-HT1A agonist + 5-HT2A antagonist, R. Partial 5-HT1A agonist (anxiolytic without GABA effect), S. Voltage-gated calcium channel α2δ subunit ligand",
    options: ["A. 1-Q, 2-P, 3-R, 4-S", "B. 1-P, 2-Q, 3-S, 4-R", "C. 1-R, 2-P, 3-Q, 4-S", "D. 1-Q, 2-R, 3-P, 4-S"],
    correctAnswer: "A",
    explanation: "1-Q (Aripiprazole = partial D2/D3 + partial 5-HT1A agonist + 5-HT2A antagonist), 2-P (Atomoxetine = selective NRI for ADHD), 3-R (Buspirone = partial 5-HT1A agonist), 4-S (Pregabalin = Ca²⁺ channel α2δ ligand).",
    category: "Pharmacology Mechanisms"
  },
  {
    id: 54,
    question: "A patient on lithium develops coarse tremor, nausea, diarrhoea, ataxia, and confusion. His serum lithium level is 2.3 mEq/L. The MOST appropriate immediate management is:",
    options: ["A. Reduce lithium dose by 50% and repeat level in 24 hours", "B. Stop lithium, ensure adequate hydration, and consider haemodialysis for severe toxicity", "C. Add sodium bicarbonate to alkalinise urine and increase excretion", "D. Prescribe activated charcoal within 2 hours of last dose"],
    correctAnswer: "B",
    explanation: "Lithium toxicity (level 2.3 mEq/L = severe): Stop lithium immediately, IV fluids (sodium loading promotes Li excretion), and haemodialysis if level >2.5 mEq/L or severe neurological features. Activated charcoal does NOT effectively adsorb lithium.",
    category: "Pharmacology Lithium Toxicity"
  },
  {
    id: 55,
    question: "[Assertion–Reason] Assertion (A): Valproate is contraindicated in women of childbearing age due to teratogenic risk, and prescribers in the UK must comply with the Pregnancy Prevention Programme (PPP). Reason (R): Valproate is associated with neural tube defects (spina bifida), facial dysmorphism, and cognitive impairment in the offspring.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both A and R true; R correctly explains A. Valproate carries the highest teratogenic risk of mood stabilisers: 1–2% spina bifida + 10-fold cognitive developmental risk (fetal valproate syndrome). MHRA/EMA mandates PPP compliance in Europe.",
    category: "Pharmacology Teratogenicity"
  },
  {
    id: 56,
    question: "The mechanism by which acamprosate reduces craving in alcohol dependence is:",
    options: ["A. Inhibition of aldehyde dehydrogenase causing acetaldehyde accumulation", "B. Mu-opioid receptor blockade reducing reward from alcohol", "C. Modulation of GABA-A and NMDA glutamate receptors, reducing post-withdrawal glutamate hyperactivity", "D. Serotonin reuptake inhibition reducing impulsive alcohol consumption"],
    correctAnswer: "C",
    explanation: "Acamprosate: modulates GABA-A (enhancing) and NMDA glutamate (antagonising) receptors, correcting the glutamate hyperactivity and GABA hypoactivity that persists post-alcohol withdrawal — the neuroadaptation substrate of protracted abstinence craving.",
    category: "Pharmacology Alcohol Dependence"
  },
  {
    id: 57,
    question: "Which of the following antipsychotics is a selective D2/D3 antagonist with NO significant affinity for muscarinic, histaminic, or alpha-adrenergic receptors, resulting in the LOWEST risk of sedation, weight gain, and anticholinergic side effects?",
    options: ["A. Olanzapine", "B. Quetiapine", "C. Amisulpride", "D. Clozapine"],
    correctAnswer: "C",
    explanation: "Amisulpride: highly selective D2/D3 antagonist (especially in limbic areas) with negligible affinity for histamine, muscarinic, or alpha-adrenergic receptors — hence minimal sedation, weight gain, or anticholinergic effects.",
    category: "Pharmacology Antipsychotics"
  },
  {
    id: 58,
    question: "A patient develops sudden high fever (39.5°C), diaphoresis, tremor, myoclonus, hyperreflexia, and agitation 2 days after sertraline was added to her existing linezolid therapy. The MOST likely diagnosis and immediate treatment is:",
    options: ["A. NMS — stop antipsychotic, give dantrolene and bromocriptine", "B. Serotonin syndrome — stop all serotonergic drugs, supportive care, consider cyproheptadine", "C. Anticholinergic toxidrome — physostigmine reversal", "D. Thyroid storm — beta-blockers and antithyroid medication"],
    correctAnswer: "B",
    explanation: "Serotonin syndrome (Hunter criteria): SSRI + linezolid (a weak MAOI antibiotic) → excess 5-HT. Features: autonomic instability, neuromuscular abnormalities (clonus, hyperreflexia, tremor), altered consciousness. Management: stop all serotonergic agents, supportive care, cyproheptadine (5-HT2A antagonist).",
    category: "Pharmacology Drug Interactions"
  },
  {
    id: 59,
    question: "According to Niraj Ahuja, what is the MOST reliable biochemical predictor of suicidal behaviour, and which neurotransmitter system does it reflect?",
    options: ["A. Low CSF HVA (homovanillic acid) — dopamine system", "B. Low CSF 5-HIAA (5-hydroxyindoleacetic acid) — serotonin system", "C. Elevated plasma cortisol — HPA axis dysregulation", "D. High plasma MHPG (3-methoxy-4-hydroxyphenylglycol) — noradrenaline system"],
    correctAnswer: "B",
    explanation: "Low CSF 5-HIAA (serotonin metabolite): the best-studied biological marker associated with impulsive, violent suicidal behaviour. Linked to serotonin system hypofunction in the prefrontal-limbic circuits regulating impulse control (Asberg et al., 1976).",
    category: "Clinical Psychiatry Suicide"
  },
  {
    id: 60,
    question: "Which of the following is the MOST appropriate medication for prophylaxis of cluster headache (relevant to differential diagnosis from other headache types seen in liaison psychiatry)?",
    options: ["A. Amitriptyline", "B. Verapamil", "C. Propranolol", "D. Topiramate"],
    correctAnswer: "B",
    explanation: "Verapamil (calcium channel blocker) is the gold-standard prophylaxis for cluster headache. Propranolol = migraine prophylaxis. Amitriptyline = tension-type headache/migraine. Topiramate = migraine/epilepsy. Cluster headache (autonomic features + orbital pain) is the 'suicide headache.'",
    category: "Clinical Psychiatry Liaison"
  },
  {
    id: 61,
    question: "Fragile X syndrome is the MOST common inherited cause of intellectual disability. Its genetic mechanism is:",
    options: ["A. Trisomy of chromosome 21", "B. Trinucleotide (CGG) repeat expansion in the FMR1 gene on the X chromosome", "C. Deletion of chromosome 15q11-q13 (paternal origin)", "D. MECP2 mutation on the X chromosome"],
    correctAnswer: "B",
    explanation: "Fragile X (most common inherited ID): trinucleotide CGG repeat expansion (>200) in FMR1 gene on X chromosome → methylation → gene silencing → no FMRP protein. Features: macro-orchidism, prominent ears, hyperactivity, social anxiety. Trisomy 21 = Down; MECP2 = Rett.",
    category: "Child Psychiatry Genetics"
  },
  {
    id: 62,
    question: "[Assertion–Reason] Assertion (A): DSM-5 merged Asperger's Disorder and Pervasive Developmental Disorder-NOS into Autism Spectrum Disorder (ASD). Reason (R): Research showed these conditions could not be reliably distinguished from each other and shared the same genetic, neurobiological, and symptom profile; severity is now captured by specifiers and levels (1, 2, 3).",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both true; R correctly explains A. DSM-5 collapsed PDD, Asperger's, and PDD-NOS into ASD because research failed to validate distinct boundaries. Severity now captured by Levels 1–3 specifying support needs in social communication and restricted/repetitive behaviours.",
    category: "Child Psychiatry ASD"
  },
  {
    id: 63,
    question: "Prader-Willi syndrome and Angelman syndrome both involve chromosome 15q11-q13, but differ based on the parent of origin. Which pairing is CORRECT?",
    options: ["A. Prader-Willi = maternal deletion; Angelman = paternal deletion", "B. Prader-Willi = paternal deletion (or maternal UPD); Angelman = maternal deletion (or paternal UPD)", "C. Both are caused by paternal deletion only", "D. Prader-Willi = X-linked recessive; Angelman = autosomal dominant"],
    correctAnswer: "B",
    explanation: "Prader-Willi = paternal chromosome 15 deletion (or maternal uniparental disomy). Angelman = maternal deletion (or paternal UPD). Classic example of genomic imprinting — same locus, different phenotype depending on parent of origin.",
    category: "Child Psychiatry Genetics"
  },
  {
    id: 64,
    question: "In the assessment of a child with suspected ADHD, the Conners' Rating Scales are commonly used. They assess symptom severity as reported by:",
    options: ["A. The child only, through self-report forms", "B. Parents and teachers (multi-informant), with separate validated norms", "C. The clinician only, through structured observation", "D. The school psychologist using standardised achievement tests"],
    correctAnswer: "B",
    explanation: "Conners' Rating Scales are multi-informant tools with separate versions for parents (CPRS), teachers (CTRS), and self-report (adolescents). They provide standardised T-scores and norms, and assess ADHD core symptoms across settings — fulfilling DSM-5's requirement for cross-setting impairment.",
    category: "Child Psychiatry Assessment"
  },
  {
    id: 65,
    question: "A 14-year-old presents with hair-pulling resulting in noticeable hair loss. She describes increasing tension before pulling and relief afterwards, and it is not triggered by grooming. The MOST likely DSM-5 diagnosis is:",
    options: ["A. Stereotypic movement disorder", "B. OCD with hair-focused rituals", "C. Trichotillomania (Hair-Pulling Disorder)", "D. Excoriation (Skin-Picking) Disorder"],
    correctAnswer: "C",
    explanation: "Trichotillomania (DSM-5 OC-Related): recurrent hair pulling → noticeable hair loss + tension before + relief/pleasure after, not triggered by grooming/styling. Classified under OC-Related Disorders. Treatment: habit reversal training (HRT) + N-acetylcysteine.",
    category: "Child Psychiatry OC-Related"
  },
  {
    id: 66,
    question: "[Match the Following] Match the childhood disorder (Column I) with its defining feature (Column II):\nCOLUMN I: 1. Selective Mutism, 2. Tourette's Disorder, 3. Reactive Attachment Disorder, 4. Disinhibited Social Engagement Disorder\nCOLUMN II: P. Involuntary, repetitive vocalisation and movement tics for >1 year, Q. Consistent failure to speak in specific social situations despite speaking elsewhere, R. Lack of selective attachment to caregivers due to early deprivation, S. Indiscriminate sociability with unfamiliar adults after early neglect",
    options: ["A. 1-Q, 2-P, 3-R, 4-S", "B. 1-P, 2-Q, 3-S, 4-R", "C. 1-Q, 2-P, 3-S, 4-R", "D. 1-R, 2-P, 3-Q, 4-S"],
    correctAnswer: "A",
    explanation: "1-Q (Selective Mutism = failure to speak in specific situations), 2-P (Tourette's = multiple motor + ≥1 vocal tics >1 year), 3-R (RAD = inhibited attachment, withdrawn from caregivers after early deprivation), 4-S (DSED = indiscriminate sociability with strangers).",
    category: "Child Psychiatry DSM-5 Disorders"
  },
  {
    id: 67,
    question: "The Denver Developmental Screening Test II (DDST-II) screens for developmental delays in children up to:",
    options: ["A. 6 months", "B. 2 years", "C. 6 years", "D. 12 years"],
    correctAnswer: "C",
    explanation: "DDST-II screens for developmental delays from birth to 6 years across four domains: personal-social, fine motor-adaptive, language, and gross motor. It is a screening (not diagnostic) tool with pass/fail/caution items plotted against age norms.",
    category: "Child Psychiatry Developmental Screening"
  },
  {
    id: 68,
    question: "[Assertion–Reason] Assertion (A): Intellectual Disability (ID) cannot be diagnosed by IQ score alone in DSM-5. Reason (R): DSM-5 requires deficits in both intellectual functioning AND adaptive behaviour (conceptual, social, practical domains), with onset during the developmental period.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both true; R correctly explains A. DSM-5 shifted ID diagnosis away from IQ-only to require deficits in BOTH intellectual functioning AND adaptive behaviour (practical, social, conceptual domains) with onset in the developmental period — aligning with AAIDD guidelines.",
    category: "Child Psychiatry ID"
  },
  {
    id: 69,
    question: "The MOST evidence-based psychological intervention for children with ASD targeting core social communication deficits is:",
    options: ["A. Social Skills Training alone", "B. Applied Behaviour Analysis (ABA) / Early Intensive Behavioural Intervention (EIBI)", "C. Play therapy", "D. Cognitive Behavioural Therapy (CBT)"],
    correctAnswer: "B",
    explanation: "ABA/EIBI (Lovaas, 1987): intensive, structured behavioural intervention (25–40 hrs/week) showing the strongest evidence for improving social communication, language, and adaptive behaviour in ASD. Recommended by NICE (2013) and endorsed in Indian context.",
    category: "Child Psychiatry ASD Interventions"
  },
  {
    id: 70,
    question: "Encopresis (functional defecation disorder) in DSM-5 requires the child to be at least how old, and what is the minimum frequency criterion?",
    options: ["A. 3 years; once per month for at least 3 months", "B. 4 years; at least once per month for 3 months", "C. 5 years; twice per week for 3 months", "D. 6 years; once per week for 6 months"],
    correctAnswer: "B",
    explanation: "DSM-5 Encopresis: inappropriate passage of faeces in children ≥4 years, at least once/month for ≥3 months. Age 4 is when expected bowel control is developmentally appropriate. Distinguish from enuresis (≥5 years, ≥2×/week for ≥3 months).",
    category: "Child Psychiatry DSM-5"
  },
  {
    id: 71,
    question: "In a study comparing CBT vs. medication for depression, the researchers found a statistically significant result (p = 0.03). A colleague claims the treatment effect is clinically meaningful. Which additional statistic BEST addresses clinical meaningfulness beyond p-value?",
    options: ["A. Standard deviation of the outcome measure", "B. Effect size (Cohen's d) and 95% confidence interval", "C. P-value threshold set at 0.01 instead of 0.05", "D. Number of participants in each group"],
    correctAnswer: "B",
    explanation: "Effect size (Cohen's d) and 95% CI: p-value only tells you whether an effect exists (rejecting null hypothesis), not how large or clinically meaningful it is. Cohen's d = 0.2 small, 0.5 medium, 0.8 large. CI indicates precision of the estimate.",
    category: "Research Methods Statistics"
  },
  {
    id: 72,
    question: "[Assertion–Reason] Assertion (A): A randomised controlled trial (RCT) is considered the gold standard for establishing causation in treatment efficacy research. Reason (R): Random allocation controls for known and unknown confounders, making the treatment groups comparable at baseline.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both true; R correctly explains A. Randomisation controls confounders — the mechanism by which RCT earns gold-standard status. Without randomisation, systematic differences between groups (selection bias) prevent causal inference.",
    category: "Research Methods Study Design"
  },
  {
    id: 73,
    question: "A 2×2 contingency table analysis reveals: Disease+/Exposed+ = 40, Disease+/Exposed– = 10, Disease–/Exposed+ = 60, Disease–/Exposed– = 90. The Odds Ratio (OR) is:",
    options: ["A. OR = 2.0", "B. OR = 3.0", "C. OR = 6.0", "D. OR = 4.5"],
    correctAnswer: "C",
    explanation: "OR = (a×d)/(b×c) = (40×90)/(10×60) = 3600/600 = 6.0. Exposed individuals are 6 times more likely to have the disease than unexposed individuals.",
    category: "Statistics Epidemiology"
  },
  {
    id: 74,
    question: "[Match the Following] Match the statistical test (Column I) with its appropriate use (Column II):\nCOLUMN I: 1. Kruskal-Wallis test, 2. Spearman's rho, 3. Repeated-measures ANOVA, 4. Fisher's exact test\nCOLUMN II: P. Correlation between two ordinal variables, Q. Comparing means of 3+ independent groups, non-normally distributed data, R. Comparing same subjects across 3+ time points (normally distributed), S. Chi-square alternative for small expected cell frequencies (<5)",
    options: ["A. 1-Q, 2-P, 3-R, 4-S", "B. 1-P, 2-Q, 3-S, 4-R", "C. 1-R, 2-P, 3-Q, 4-S", "D. 1-Q, 2-R, 3-P, 4-S"],
    correctAnswer: "A",
    explanation: "1-Q (Kruskal-Wallis = non-parametric ANOVA for 3+ groups), 2-P (Spearman = ordinal correlation), 3-R (Repeated measures ANOVA = same subjects, 3+ time points, normally distributed), 4-S (Fisher's exact = small cell frequencies <5).",
    category: "Statistics Test Selection"
  },
  {
    id: 75,
    question: "The District Mental Health Programme (DMHP) in India was initiated as part of the National Mental Health Programme in which year, and what was its primary aim?",
    options: ["A. 1975 — to establish large psychiatric hospitals in all districts", "B. 1996 — to decentralise mental health services to the district level, integrating with primary healthcare", "C. 2003 — to provide free antipsychotic medication at district hospitals", "D. 2010 — to implement telepsychiatry services across rural India"],
    correctAnswer: "B",
    explanation: "DMHP was initiated in 1996 as a component of NMHP (launched 1982), piloted in 4 districts. Aim: decentralise mental health to district hospitals, integrate with primary healthcare, train primary care physicians, and reduce psychiatric beds in centralised hospitals.",
    category: "Community Psychiatry Indian Mental Health Policy"
  },
  {
    id: 76,
    question: "[Assertion–Reason] Assertion (A): A sensitivity of 90% for a diagnostic test means 90% of people with the disease will test positive. Reason (R): Sensitivity = TP / (TP + FN), representing the test's ability to correctly identify true positives.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both true; R correctly explains A. Sensitivity = TP/(TP+FN). A high-sensitivity test catches most true positives — good for ruling OUT disease (SnNout: Sensitive test, Negative result = rules out). R is the exact formula definition.",
    category: "Research Methods Test Properties"
  },
  {
    id: 77,
    question: "In the context of an intent-to-treat (ITT) analysis in an RCT, dropouts are:",
    options: ["A. Excluded from analysis to ensure only compliant participants are assessed", "B. Analysed in the group to which they were randomised, regardless of whether they completed treatment", "C. Replaced by new participants to maintain statistical power", "D. Counted in a separate 'dropout arm' for sensitivity analysis only"],
    correctAnswer: "B",
    explanation: "ITT analysis: all randomised participants analysed in their original allocation group regardless of compliance or dropout. This preserves the benefits of randomisation and avoids optimistic bias from analysing only completers (per-protocol analysis).",
    category: "Research Methods RCT Design"
  },
  {
    id: 78,
    question: "The Belmont Report (1979) established the foundational ethical principles for research involving human subjects. The THREE principles it articulated are:",
    options: ["A. Confidentiality, autonomy, and justice", "B. Respect for persons, beneficence, and justice", "C. Non-maleficence, beneficence, and fidelity", "D. Autonomy, fidelity, and veracity"],
    correctAnswer: "B",
    explanation: "Belmont Report (1979): Respect for persons (autonomy, informed consent), Beneficence (maximise benefits, minimise harms), and Justice (fair distribution of burdens and benefits). Foundation of US bioethics and IRB regulations.",
    category: "Research Methods Ethics"
  },
  {
    id: 79,
    question: "A new depression screening test is applied to a population where the prevalence of depression is 10%. The test has sensitivity 80% and specificity 90%. What is the POSITIVE PREDICTIVE VALUE (PPV)?",
    options: ["A. ~47%", "B. ~80%", "C. ~90%", "D. ~70%"],
    correctAnswer: "A",
    explanation: "PPV = TP/(TP+FP). In 1000 people: 100 diseased. TP = 80, FN = 20. 900 healthy: FP = 90, TN = 810. PPV = 80/(80+90) = 80/170 ≈ 47%. Low prevalence drastically reduces PPV even with high sensitivity/specificity.",
    category: "Statistics PPV/NPV"
  },
  {
    id: 80,
    question: "The World Health Organization (WHO) definition of health, as adopted in 1948, is BEST described as:",
    options: ["A. Absence of disease or infirmity", "B. A state of complete physical, mental, and social well-being, and not merely the absence of disease or infirmity", "C. The ability to perform daily activities without limitation", "D. Optimal functioning across biological, psychological, and social dimensions"],
    correctAnswer: "B",
    explanation: "WHO (1948) definition: 'A state of complete physical, mental, and social well-being, and not merely the absence of disease or infirmity.' This positive, holistic definition has been criticised as aspirational but remains the founding definition in global health policy.",
    category: "Community Psychiatry Public Health"
  },
  {
    id: 81,
    question: "In DSM-5, all personality disorders share which common general diagnostic criterion?",
    options: ["A. Symptoms must begin after the age of 18 years", "B. An enduring pattern of inner experience and behaviour deviating from cultural expectations, pervasive and inflexible, stable over time, and causing distress or functional impairment", "C. Symptoms must be present in at least two different interpersonal relationships", "D. The pattern must be attributable to the direct effects of a substance or medical condition"],
    correctAnswer: "B",
    explanation: "DSM-5 general PD criteria: enduring, inflexible pattern deviating from cultural expectations → pervasive across contexts → stable over time → distress or functional impairment → not due to substance/medical condition. PD can be diagnosed in adolescents (with caution) — not restricted to 18+.",
    category: "Personality Disorders DSM-5"
  },
  {
    id: 82,
    question: "[Match the Following] Match the DSM-5 personality disorder cluster (Column I) with its constituent disorders (Column II):\nCOLUMN I: 1. Cluster A ('Odd/Eccentric'), 2. Cluster B ('Dramatic/Emotional'), 3. Cluster C ('Anxious/Fearful')\nCOLUMN II: P. Borderline, Histrionic, Narcissistic, Antisocial, Q. Paranoid, Schizoid, Schizotypal, R. Avoidant, Dependent, Obsessive-Compulsive",
    options: ["A. 1-Q, 2-P, 3-R", "B. 1-P, 2-Q, 3-R", "C. 1-R, 2-P, 3-Q", "D. 1-Q, 2-R, 3-P"],
    correctAnswer: "A",
    explanation: "Cluster A (Odd): Paranoid, Schizoid, Schizotypal. Cluster B (Dramatic): Borderline, Histrionic, Narcissistic, Antisocial. Cluster C (Anxious): Avoidant, Dependent, OCPD. Mnemonic: A=Weird, B=Wild, C=Worried.",
    category: "Personality Disorders Classification"
  },
  {
    id: 83,
    question: "[Assertion–Reason] Assertion (A): Section 309 of the Indian Penal Code (IPC), which criminalised attempted suicide, was effectively decriminalised by the Mental Healthcare Act 2017. Reason (R): Section 115 of the MHCA 2017 presumes a person who attempts suicide to be under severe stress and removes criminal liability, mandating care and rehabilitation instead.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both true; R correctly explains A. Section 115 of MHCA 2017 explicitly presumes the person to be under severe stress and removes criminal liability under IPC 309, mandating care instead of prosecution. This is a landmark human rights reform.",
    category: "Forensic Psychiatry Indian Law"
  },
  {
    id: 84,
    question: "The Psychopathy Checklist-Revised (PCL-R), developed by Robert Hare, assesses psychopathy using how many items, and what is the cut-off score for a research diagnosis of psychopathy?",
    options: ["A. 20 items; cut-off score ≥25 (North America) / ≥30 globally", "B. 20 items; cut-off score ≥30 (North America) / ≥25 (Europe/UK)", "C. 12 items; cut-off ≥20", "D. 30 items; cut-off ≥25"],
    correctAnswer: "B",
    explanation: "PCL-R: 20 items rated 0–2 (max 40). Research cut-off: ≥30 in North America, ≥25 in Europe/UK. Two factors: Factor 1 (interpersonal/affective), Factor 2 (lifestyle/antisocial). Most sensitive structured risk assessment for psychopathy.",
    category: "Forensic Psychiatry Assessment"
  },
  {
    id: 85,
    question: "Which of the following offences shows the STRONGEST association with schizophrenia spectrum disorders as compared to the general population?",
    options: ["A. Property offences (theft, burglary)", "B. White-collar crimes (fraud, embezzlement)", "C. Arson (fire-setting) and, to a lesser extent, homicide — especially command hallucinations and persecutory delusions", "D. Sexual offences against strangers"],
    correctAnswer: "C",
    explanation: "Schizophrenia shows the strongest association with arson (fire-setting) and, to a lesser extent, homicide — particularly when driven by command hallucinations ('voice told me to') or persecutory delusions. The absolute risk remains low. Violence risk is highest when comorbid with substance use.",
    category: "Forensic Psychiatry Violence Risk"
  },
  {
    id: 86,
    question: "The Mental Healthcare Act 2017 (India) specifies that an Advance Directive (Ullas Patra) made by a person with mental illness:",
    options: ["A. Has no legal force and serves only as a clinical guide", "B. Must be in writing, signed by the person, witnessed, and registered with a notary; it specifies treatment preferences and can be overridden only by a Mental Health Review Board", "C. Can only be made by a court-appointed guardian", "D. Applies only to decisions about physical health, not mental health treatment"],
    correctAnswer: "B",
    explanation: "MHCA 2017, Section 5–13: Advance Directive (Ullas Patra) must be in writing, witnessed by ≥2 persons, countersigned by a medical practitioner, and registered. Can be revoked. Only Mental Health Review Board can override it if contrary to person's best interest.",
    category: "Forensic Psychiatry MHCA 2017"
  },
  {
    id: 87,
    question: "[Assertion–Reason] Assertion (A): Antisocial Personality Disorder (ASPD) and psychopathy are synonymous terms used interchangeably in DSM-5. Reason (R): DSM-5 ASPD emphasises behavioural conduct criteria (criminal behaviour, deceit, impulsivity), whereas psychopathy additionally captures affective/interpersonal traits (shallow affect, callousness, grandiosity) measured by the PCL-R.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is false; R is true and explains why ASPD and psychopathy are NOT synonymous", "D. Both A and R are false"],
    correctAnswer: "C",
    explanation: "A is false: ASPD and psychopathy are NOT synonymous. R is true and explains the distinction. DSM-5 ASPD = behavioural conduct criteria. Psychopathy (PCL-R) additionally requires affective/interpersonal features. Most psychopaths meet ASPD, but most ASPD patients are not psychopaths.",
    category: "Personality Disorders Forensic"
  },
  {
    id: 88,
    question: "A patient is brought to a psychiatrist with a history of repeated fire-setting. He describes a tension before setting fires and relief/pleasure afterwards, with no financial motive, no psychosis, and no antisocial personality disorder. The MOST likely diagnosis is:",
    options: ["A. Antisocial personality disorder", "B. Conduct disorder", "C. Pyromania", "D. Intermittent Explosive Disorder"],
    correctAnswer: "C",
    explanation: "Pyromania (DSM-5): recurrent deliberate fire-setting + tension/arousal before + fascination with fire + relief/pleasure during/after + no financial motive, no psychosis, no ASPD/conduct disorder. Rare; classified under Disruptive, Impulse-Control, and Conduct Disorders.",
    category: "Forensic Psychiatry Impulse Control"
  },
  {
    id: 89,
    question: "The concept of diminished responsibility (Section 2 of the UK Homicide Act 1957) differs from the M'Naghten insanity defence in that:",
    options: ["A. It provides a complete acquittal, not merely a reduced charge", "B. It requires only abnormality of mental functioning substantially impairing responsibility, not a complete absence of knowledge of wrongfulness; it reduces murder to manslaughter", "C. It applies only to property crimes, not violent offences", "D. It has been repealed in Indian law but retained in UK law"],
    correctAnswer: "B",
    explanation: "Diminished responsibility (UK Homicide Act 1957, amended 2009): abnormality of mental functioning from recognised medical condition → substantially impaired ability to understand nature/form rational judgement/exercise self-control → reduces murder to manslaughter. Does NOT require total absence of knowledge of wrongfulness.",
    category: "Forensic Psychiatry Legal"
  },
  {
    id: 90,
    question: "A 38-year-old woman presents with persistent low mood for 18 months following the death of her mother. She endorses yearning, bitterness, difficulty accepting the death, avoidance of reminders, and inability to engage in life. She does NOT meet full criteria for MDD. The MOST appropriate diagnosis in ICD-11 is:",
    options: ["A. Adjustment Disorder", "B. Prolonged Grief Disorder (ICD-11 code 6B42)", "C. Persistent Depressive Disorder", "D. Uncomplicated bereavement — no diagnosis warranted"],
    correctAnswer: "B",
    explanation: "Prolonged Grief Disorder (ICD-11 6B42): >6 months post-bereavement + persistent yearning + ≥2 associated symptoms + significant functional impairment. Not meeting full MDD criteria distinguishes it from MDD. A new diagnosis in ICD-11, recommended for clinicians in India.",
    category: "ICD-11 Grief"
  },
  {
    id: 91,
    question: "A 22-year-old presents with 8 months of auditory hallucinations, disorganised speech, and flat affect. He also has 4 weeks of prominent low mood, hopelessness, and sleep disturbance that occurred simultaneously with psychotic symptoms. Which diagnosis BEST fits DSM-5?",
    options: ["A. Schizophrenia with secondary depression", "B. Schizoaffective disorder, depressive type", "C. Major depressive disorder with psychotic features", "D. Bipolar I disorder with psychotic features"],
    correctAnswer: "B",
    explanation: "Schizoaffective disorder, depressive type: psychotic symptoms present for ≥2 weeks WITHOUT mood episode; AND mood symptoms present for the MAJORITY of the total illness. Key: psychosis (8 months) + concurrent depression (4 weeks = substantial portion). MDD with psychosis = mood episode contains ALL psychotic symptoms.",
    category: "Clinical Vignette Differential Diagnosis"
  },
  {
    id: 92,
    question: "A 55-year-old retired teacher presents with 2 years of progressive word-finding difficulties, social inappropriateness, loss of empathy, and disinhibited behaviour. His memory for daily events is relatively preserved. MRI shows frontal and anterior temporal atrophy. The MOST likely diagnosis is:",
    options: ["A. Alzheimer's disease", "B. Vascular dementia", "C. Frontotemporal Dementia (behavioural variant, bvFTD)", "D. Dementia with Lewy bodies"],
    correctAnswer: "C",
    explanation: "Behavioural variant FTD (bvFTD): disinhibition, loss of empathy/sympathy, compulsive/rigid behaviours, hyperorality, with relatively preserved memory early on. Frontal + anterior temporal atrophy. TDP-43 most common underlying pathology. Distinguished from AD by early personality/behaviour change vs. memory-first.",
    category: "Clinical Vignette Neuropsychology"
  },
  {
    id: 93,
    question: "A 28-year-old woman with a history of childhood sexual abuse presents with recurring amnesia for personal events, two distinct identity states with different names and personalities, and no substance use or seizure disorder. The MOST likely DSM-5 diagnosis is:",
    options: ["A. Dissociative Amnesia", "B. Depersonalisation/Derealisation Disorder", "C. Dissociative Identity Disorder (DID)", "D. Borderline Personality Disorder with dissociative episodes"],
    correctAnswer: "C",
    explanation: "Dissociative Identity Disorder (DSM-5): ≥2 distinct personality states/identities + recurrent amnesia for personal information + distress/impairment + not attributable to substance or medical condition. Strongest association with severe childhood trauma. Controversy exists about cultural and iatrogenic factors.",
    category: "Clinical Vignette Dissociation"
  },
  {
    id: 94,
    question: "[Assertion–Reason] Assertion (A): The dexamethasone suppression test (DST) is useful as a diagnostic test for melancholic depression in clinical practice. Reason (R): Non-suppression of cortisol after 1 mg dexamethasone is seen in melancholic depression, but the test lacks sufficient specificity for routine clinical use due to false positives in many medical conditions.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. A is false; R is true and explains why DST is NOT routinely used diagnostically", "C. Both A and R are false", "D. A is true; R is false"],
    correctAnswer: "B",
    explanation: "A is false: DST is NOT recommended for routine clinical diagnosis. R is true and explains why. Non-suppression is seen in ~50% of melancholic depression but also in other medical conditions (Cushing's, obesity, diabetes), giving poor specificity. It has research utility only.",
    category: "Clinical Vignette Biological Markers"
  },
  {
    id: 95,
    question: "A 45-year-old man presents with weight loss, insomnia, lack of pleasure, and a persistent elevated mood 2 days after stopping heroin use. He denies depression prior to use. This presentation is MOST consistent with:",
    options: ["A. Hypomanic episode", "B. Opioid withdrawal syndrome", "C. Stimulant-induced mood disorder", "D. Bipolar I disorder — new manic episode"],
    correctAnswer: "B",
    explanation: "Opioid withdrawal syndrome: weight loss, insomnia, dysphoria, anxiety, autonomic features (sweating, mydriasis, piloerection) within 24–72 hours of last use. The 'elevated mood' likely reflects dysphoric restlessness/agitation not true euphoria. No prior mood disorder history makes bipolar unlikely.",
    category: "Clinical Vignette Substance Use"
  },
  {
    id: 96,
    question: "A clinical psychologist working with a patient discloses in supervision that the patient has revealed a concrete plan to harm a named third party. Which principle, established by the Tarasoff v. Regents of the University of California (1976) case, is MOST relevant?",
    options: ["A. Duty to maintain confidentiality above all else", "B. Duty to warn/protect — the therapist has a legal and ethical obligation to warn the identified potential victim", "C. Duty to hospitalise — the only correct response is immediate involuntary admission", "D. Duty of non-abandonment — the therapist must continue therapy to manage the risk internally"],
    correctAnswer: "B",
    explanation: "Tarasoff duty to warn/protect (1976): when a therapist determines a patient poses serious threat to an identifiable third party, they have a legal/ethical duty to take reasonable steps to protect that person — including warning the victim, notifying police, or hospitalising the patient.",
    category: "Ethics Duty to Protect"
  },
  {
    id: 97,
    question: "[Match the Following] Match the concept (Column I) with its originator/source (Column II):\nCOLUMN I: 1. Cognitive triad of depression, 2. Personal construct theory, 3. ABC model of emotional disturbance, 4. Self-actualisation and unconditional positive regard\nCOLUMN II: P. George Kelly, Q. Aaron Beck, R. Carl Rogers, S. Albert Ellis",
    options: ["A. 1-Q, 2-P, 3-S, 4-R", "B. 1-P, 2-Q, 3-S, 4-R", "C. 1-Q, 2-S, 3-P, 4-R", "D. 1-S, 2-P, 3-Q, 4-R"],
    correctAnswer: "A",
    explanation: "1-Q (Beck's cognitive triad: negative view of self, world, future), 2-P (George Kelly: Personal Construct Theory — people as scientists), 3-S (Ellis: ABC model — Activating event, Beliefs, Consequences), 4-R (Rogers: self-actualisation, UPR, congruence).",
    category: "Therapies Theoretical Concepts"
  },
  {
    id: 98,
    question: "A 50-year-old man presents with nocturnal episodes of awakening with terror, autonomic arousal, and screaming. He has no memory of dream content in the morning and is difficult to console during episodes. He is NOT fully awake during them. The MOST likely diagnosis is:",
    options: ["A. Nightmare Disorder (occurs during REM sleep with dream recall)", "B. Sleep Terrors (Non-REM arousal disorder — Stage 3 slow-wave sleep, no recall)", "C. REM Sleep Behaviour Disorder (acting out dreams during REM)", "D. Sleep-related panic attacks"],
    correctAnswer: "B",
    explanation: "Sleep Terrors (Non-REM arousal disorder, Stage 3 SWS): abrupt arousal with screaming/terror + autonomic arousal + difficult to console + NO dream recall in morning + incomplete wakefulness. Distinguished from Nightmare Disorder (REM, vivid dream recall, easily consoled).",
    category: "Clinical Vignette Sleep Disorders"
  },
  {
    id: 99,
    question: "A clinical psychologist plans to use a single-case experimental design (SCED) to evaluate an intervention for a client with OCD. Which design BEST allows causal inference in a single-subject study?",
    options: ["A. AB design (baseline then intervention)", "B. ABAB (reversal/withdrawal) design", "C. Case study design", "D. Multiple baseline design across settings only"],
    correctAnswer: "B",
    explanation: "ABAB reversal/withdrawal design: strongest causal inference in SCED. Repeated introduction and withdrawal of intervention demonstrates functional relationship. AB (simple) = limited causality. Multiple baseline = causal evidence without withdrawal — best when reversal is unethical (e.g., suicidal behaviour).",
    category: "Research Methods SCED"
  },
  {
    id: 100,
    question: "[Assertion–Reason] Assertion (A): Negative symptoms of schizophrenia respond poorly to typical (first-generation) antipsychotics but show modest improvement with atypical (second-generation) antipsychotics. Reason (R): Negative symptoms are hypothesised to arise from hypoactivity in the mesocortical dopamine pathway, which is not addressed by D2 blockade; atypicals' 5-HT2A antagonism disinhibits dopamine release in this pathway, offering partial benefit.",
    options: ["A. Both A and R are true, and R is the correct explanation of A", "B. Both A and R are true, but R is NOT the correct explanation of A", "C. A is true but R is false", "D. A is false but R is true"],
    correctAnswer: "A",
    explanation: "Both true; R correctly explains A. Negative symptoms (flat affect, alogia, avolition) → mesocortical DA hypoactivity. Typicals block all DA pathways → worsen negative symptoms. Atypicals' 5-HT2A antagonism → disinhibits DA in DLPFC → modest improvement in negative symptoms. Well-supported mechanism (Davis, 1991; Meltzer, 1999).",
    category: "Clinical Vignette Schizophrenia"
  }
];
