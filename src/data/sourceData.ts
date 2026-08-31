/**
 * English for IT — Master Source Data (Cleaned & Filtered)
 * Author / Compiler: Fathy Said
 * 
 * Cleaned: 100% free of [span_X] artifacts
 * Glossary: Strictly 39 approved terms
 * Teaching System: Simple explanations (ببساطة), Quick takeaways (الزتونة), Watch outs (خد بالك), Clue guides (تعرفها إزاي)
 */

export interface TenseRuleComponent {
  subject: string;
  auxiliary?: string;
  verb: string;
  complement: string;
}

export interface TenseSubjectSplit {
  singular: { subject: string; helper?: string; verbRule: string; example: string };
  plural: { subject: string; helper?: string; verbRule: string; example: string };
}

export interface TenseSpellingRule {
  title: string;
  rule: string;
  examples: string;
}

export interface TenseInfo {
  id: string;
  nameEn: string;
  nameAr: string;
  shortDesc: string;
  quickIdea: string;
  usage: string[];
  usageSimple: string;
  timeline: {
    period: 'past' | 'present' | 'future' | 'continuous' | 'past_continuous';
    pointLabel: string;
    description: string;
  };
  rule: {
    affirmative: string;
    negative: string;
    questionYesNo: string;
    questionWh: string;
    details?: string[];
    components: TenseRuleComponent;
    subjectSplit: TenseSubjectSplit;
    spellingRules?: TenseSpellingRule[];
  };
  ruleSimple: string;
  keywords: string[];
  keywordsGuide: string;
  examples: {
    affirmative: string;
    negative: string;
    question: string;
    translationAr: string;
  }[];
  watchOut: string;
  takeaway: string[];
  appliedExercises: {
    id: number;
    prompt: string;
    answer: string;
    explanation: string;
  }[];
}

export interface GlossaryTerm {
  id: string;
  termEn: string;
  termAr: string;
  definitionEn: string;
  arabicExplanation: string;
  category: 'Networking & Web' | 'Cybersecurity' | 'Software Engineering' | 'Data & Analytics' | 'Hardware & Memory' | 'Cloud & AI';
  simpleExplanation: string;
  takeaway: string;
  recognitionTip: string;
}

export interface MissingTerm {
  id: string;
  termEn: string;
  category: string;
  status: 'definition_needed';
  note: string;
}

export interface PrefixRootSuffix {
  id: string;
  item: string;
  type: 'Prefix' | 'Root' | 'Suffix';
  exampleWord: string;
  meaningEn: string;
  meaningAr: string;
  simpleExplanation: string;
  takeaway: string;
  watchOut?: string;
}

export interface WordFamilyTransformation {
  id: number;
  baseWord: string;
  basePos: string;
  targetWord: string;
  targetPos: string;
  sentence: string;
  blankSentence: string;
  whyExplanation: string;
  takeaway: string;
}

export interface GrammarQuestion {
  id: number;
  question: string;
  options: { label: string; text: string }[];
  correctAnswer: string; // 'a' | 'b' | 'c' | 'd'
  category: string;
  whyExplanation: string;
  watchOut?: string;
  takeaway: string;
}

export interface ReadingQuestion {
  id: number;
  question: string;
  options?: { label: string; text: string }[];
  correctAnswer: string;
  type: 'mcq' | 'true_false';
  whyExplanation: string;
}

export interface ReadingPassage {
  id: string;
  title: string;
  titleAr: string;
  passageText: string;
  sections: {
    sectionId: string;
    sectionTitle: string;
    questions: ReadingQuestion[];
  }[];
}

export interface EspPartOfSpeech {
  id: number;
  word: string;
  partOfSpeech: string[]; // e.g. ["Adjective", "Verb"]
  exampleSentence?: string;
  notes?: string;
}

// ----------------------------------------------------
// 1. TENSES DATA (5 Tenses with Full 8-Part Structure)
// ----------------------------------------------------
export const tensesData: TenseInfo[] = [
  {
    id: 'present-simple',
    nameEn: 'Present Simple Tense',
    nameAr: 'المضارع البسيط',
    shortDesc: 'يعبر عن الحقائق العلمية الثابتة والعادات والروتين اليومي والجداول الزمنية.',
    quickIdea: 'الزمن الأساسي للحقائق والعادات والروتين اللي بيتكرر بانتظام أو ثابت في الطبيعة والتقنية.',
    usage: [
      'Repeated actions, habits, and daily routines (الأفعال المتكررة، العادات، والروتين اليومي)',
      'Permanent facts and general truths (الحقائق الدائمة والعامة والعلمية)',
      'Schedules and timetables (المواعيد والجداول الزمنية الثابتة)'
    ],
    usageSimple: 'ببساطة: الزمن ده بنستخدمه لما نتكلم عن حاجة بنعملها كعادة أو روتين منتظم، أو حقيقة علمية وتقنية مش بتتغير (زي شروق الشمس أو طريقة عمل المعالج). مش معناه إن الفعل بيحصل حالا في اللحظة دي!',
    timeline: {
      period: 'present',
      pointLabel: 'دورة متكررة دائمة (Periodic & Habitual)',
      description: 'يمتد عبر الماضي والحاضر والمستقبل كحقيقة أو روتين دائم لا يرتبط بلحظة واحدة.'
    },
    rule: {
      affirmative: '[I / You / We / They] + V1 (Base)  |  [He / She / It] + V1 + (s / es / ies)',
      negative: '[I / You / We / They] + do NOT (don\'t) + V1  |  [He / She / It] + does NOT (doesn\'t) + V1',
      questionYesNo: 'Do / Does + [Subject] + [V1 (Base Form)] ... ?',
      questionWh: '[Wh-word] + do / does + [Subject] + [V1] ... ?',
      details: [
        'مع الفاعل الجمع (We, You, They) والضمير I: نضع الفعل في المصدر المجرد بدون أي إضافات (V1).',
        'مع الفاعل المفرد الغائب (He, She, It أو أي اسم مفرد): نضيف للفعل (s أو es أو ies).',
        'عند النفي أو السؤال: نستخدم Do / Does ونعيد الفعل الرئيسي للمصدر المجرد (Base Form) فوراً.'
      ],
      components: {
        subject: 'I, We, You, They / He, She, It',
        auxiliary: 'Do / Does (في النفي والسؤال فقط)',
        verb: 'V1 (المصدر) مع الجمع / V1 + s مع المفرد',
        complement: 'every day / in the east / hard'
      },
      subjectSplit: {
        singular: {
          subject: 'He / She / It / الاسم المفرد',
          helper: 'does / doesn\'t',
          verbRule: 'Verb + (s / es / ies)',
          example: 'He works with Python.'
        },
        plural: {
          subject: 'I / We / You / They / الاسم الجمع',
          helper: 'do / don\'t',
          verbRule: 'Verb in Base Form (V1)',
          example: 'They build modern web apps.'
        }
      },
      spellingRules: [
        {
          title: 'إضافة (es)',
          rule: 'إذا انتهى الفعل بـ (ss, sh, ch, x, o, z) نضيف (es).',
          examples: 'watch -> watches, pass -> passes, fix -> fixes, go -> goes'
        },
        {
          title: 'إضافة (ies)',
          rule: 'إذا انتهى الفعل بحرف (y) قبله حرف ساكن، تحذف الـ y ونضيف (ies).',
          examples: 'study -> studies, carry -> carries (لكن play -> plays لأن قبلها متحرك)'
        }
      ]
    },
    ruleSimple: 'ببساطة: لو الفاعل مفرد (هو/هي/الكمبيوتر) حط للفعل s. لو الفاعل جمع أو I، سيب الفعل زي ما هو في المصدر. وعند النفي حط doesn\'t للمفرد و don\'t للجمع ورجّع الفعل لأصله!',
    keywords: ['Always', 'Usually', 'Often', 'Sometimes', 'Never', 'Every day', 'Every week / Every year', 'On Mondays', 'Rarely', 'Generally'],
    keywordsGuide: '🎯 تعرفه من السؤال إزاي؟ دور على ظروف التكرار (always, usually, often, never) أو كلمة (every...). لو لقيت الجملة بتعبر عن حقيقة عامة علمية (The sun, Water, CPU) حتى بدون كلمة دالة، فكر فوراً في Present Simple.',
    examples: [
      {
        affirmative: 'He develops software using Python every day.',
        negative: 'He does not (doesn\'t) develop mobile apps.',
        question: 'Does he develop software using Python?',
        translationAr: 'هو يطور برمجيات باستخدام بايثون كل يوم.'
      },
      {
        affirmative: 'The CPU processes millions of instructions per second.',
        negative: 'The CPU does not overheat under normal workload.',
        question: 'Does the CPU process instructions fast?',
        translationAr: 'المعالج يعالج ملايين التعليمات في الثانية (حقيقة علمية).'
      },
      {
        affirmative: 'They study computer science at the university.',
        negative: 'They do not study on weekends.',
        question: 'Do they study computer science?',
        translationAr: 'هم يدرسون علوم الحاسب في الجامعة.'
      }
    ],
    watchOut: '⚠️ خد بالك: متنساش الـ (s) مع المفرد! وعند استخدام doesn\'t أو does في السؤال لازم تشيل الـ s وترجع الفعل للمصدر المجرد (He doesn\'t play مش doesn\'t plays).',
    takeaway: [
      'عادة أو روتين أو حقيقة علمية -> Present Simple.',
      'He / She / It / المفرد -> الفعل + s/es.',
      'I / We / You / They / الجمع -> الفعل في المصدر (V1).',
      'النفي: don\'t / doesn\'t + المصدر المجرد.'
    ],
    appliedExercises: [
      { id: 1, prompt: 'She (play) tennis every day.', answer: 'plays', explanation: 'الفاعل مفرد (She) مع وجود ظرف تكرار (every day) -> بنضيف s للفعل: plays.' },
      { id: 2, prompt: 'We (go) to college by bus.', answer: 'go', explanation: 'الفاعل جمع (We) -> الفعل يفضل في المصدر: go.' },
      { id: 3, prompt: 'He (watch) TV at night.', answer: 'watches', explanation: 'الفاعل مفرد (He) ونهاية الفعل ch -> بنضيف es: watches.' },
      { id: 4, prompt: 'They (study) AI engineering.', answer: 'study', explanation: 'الفاعل جمع (They) -> الفعل في المصدر: study.' },
      { id: 5, prompt: 'The sun (rise) in the east.', answer: 'rises', explanation: 'حقيقة علمية عامة مع فاعل مفرد (The sun) -> بنضيف s: rises.' }
    ]
  },
  {
    id: 'present-continuous',
    nameEn: 'Present Continuous Tense',
    nameAr: 'المضارع المستمر',
    shortDesc: 'يعبر عن الأحداث التي تحدث الآن في لحظة الكلام أو المواقف المؤقتة والترتيبات المستقبلية.',
    quickIdea: 'حدث شغال ومستمر دلوقتي في نفس اللحظة أو وضع مؤقت بنعيشه حالياً.',
    usage: [
      'Actions happening right now at the moment of speaking (أحداث تقع الآن في لحظة التحدث)',
      'Temporary situations and projects (مواقف وحالات ومشاريع مؤقتة)',
      'Near future arrangements and plans (ترتيبات وخطط مؤكدة للمستقبل القريب)'
    ],
    usageSimple: 'ببساطة: الزمن ده بنستخدمه لما تكون الحاجة شغالة دلوقتي حالا قدام عينك، أو شغال عليها في الفترة المؤقتة دي (زي مشروع شغال فيه الشهر ده). لازم تفتكر إنه مكون من جزأين: v.to be + ing.',
    timeline: {
      period: 'continuous',
      pointLabel: 'الآن في لحظة الكلام (Right Now)',
      description: 'الحدث يقع في اللحظة الحالية ومستمر لفترة زمنية محددة أو مؤقتة.'
    },
    rule: {
      affirmative: '[Subject] + [ am / is / are ] + [ Verb + ing ]',
      negative: '[Subject] + [ am / is / are ] + NOT + [ Verb + ing ]',
      questionYesNo: 'Am / Is / Are + [Subject] + [ Verb + ing ] ... ?',
      questionWh: '[Wh-word] + am / is / are + [Subject] + [ Verb + ing ] ... ?',
      details: [
        'I تأخذ am + (V-ing).',
        'المفرد (He / She / It / الاسم المفرد) يأخذ is + (V-ing).',
        'الجمع (We / You / They / الاسم الجمع) يأخذ are + (V-ing).',
        'عند النفي نضيف not بعد فعل be مباشرة (is not -> isn\'t, are not -> aren\'t) مع بقاء الـ ing.'
      ],
      components: {
        subject: 'I / He, She, It / We, You, They',
        auxiliary: 'am / is / are (فعل مساعد إجباري)',
        verb: 'Base Verb + ing (الفعل مضافاً له ing)',
        complement: 'right now / at the moment / this week'
      },
      subjectSplit: {
        singular: {
          subject: 'I (am) | He / She / It (is)',
          helper: 'am / is (isn\'t)',
          verbRule: 'Verb + ing',
          example: 'She is writing unit tests right now.'
        },
        plural: {
          subject: 'We / You / They / الجمع',
          helper: 'are (aren\'t)',
          verbRule: 'Verb + ing',
          example: 'They are debugging the server code.'
        }
      },
      spellingRules: [
        {
          title: 'حذف حرف (e) الصامت',
          rule: 'إذا انتهى الفعل بحرف (e) غير منطوق، يحذف عند إضافة (ing).',
          examples: 'write -> writing, code -> coding, make -> making'
        },
        {
          title: 'مضاعفة الحرف الساكن الأخير',
          rule: 'إذا كان الفعل من مقطع واحد وينتهي بساكن قبله متحرك واحد، نضاعف الساكن.',
          examples: 'run -> running, stop -> stopping, program -> programming'
        }
      ]
    },
    ruleSimple: 'ببساطة: مينفعش تحط ing لوحدها من غير (am/is/are)! المعادلة دايماً: الفاعل + (am/is/are) + الفعل بأخره ing.',
    keywords: ['Now', 'At the moment', 'Right now', 'Look!', 'Listen!', 'Currently', 'Still', 'At present', 'These days', 'Tonight'],
    keywordsGuide: '🎯 تعرفه من السؤال إزاي؟ أول ما تشوف علامة تعجب زي Look! أو Listen! أو كلمة now / at the moment / currently، عينك تروح مباشرة على (am / is / are + verb-ing).',
    examples: [
      {
        affirmative: 'I am studying artificial intelligence now.',
        negative: 'I am not playing games at the moment.',
        question: 'Are you studying artificial intelligence now?',
        translationAr: 'أنا أدرس الذكاء الاصطناعي الآن.'
      },
      {
        affirmative: 'The engineers are deploying the new update right now.',
        negative: 'They are not modifying the database currently.',
        question: 'Are they deploying the new update?',
        translationAr: 'المهندسون ينشرون التحديث الجديد الآن.'
      }
    ],
    watchOut: '⚠️ خد بالك: متخترش الاختيار اللي فيه verb-ing لوحده بدون am/is/are؛ لازم الاتنين مع بعض علشان يتكون زمن المضارع المستمر صح.',
    takeaway: [
      'حاجة بتحصل دلوقتي أو موقف مؤقت -> Present Continuous.',
      'التكوين: am / is / are + Verb-ing.',
      'الكلمات الدالة: now, at the moment, look!, listen!, currently.'
    ],
    appliedExercises: [
      { id: 1, prompt: 'She (study) now.', answer: 'is studying', explanation: 'الفاعل مفرد (She) مع وجود كلمة now -> is studying.' },
      { id: 2, prompt: 'They (watch) TV at the moment.', answer: 'are watching', explanation: 'الفاعل جمع (They) مع at the moment -> are watching.' },
      { id: 3, prompt: 'We (play) football right now.', answer: 'are playing', explanation: 'الفاعل جمع (We) مع right now -> are playing.' },
      { id: 4, prompt: 'He (work) on an AI project.', answer: 'is working', explanation: 'الفاعل مفرد (He) -> is working.' },
      { id: 5, prompt: 'She (write) code at present.', answer: 'is writing', explanation: 'الفاعل مفرد (She) مع at present -> is writing.' }
    ]
  },
  {
    id: 'past-simple',
    nameEn: 'Past Simple Tense',
    nameAr: 'الماضي البسيط',
    shortDesc: 'يعبر عن حدث بدأ وانتهى تماماً في وقت محدد في الماضي.',
    quickIdea: 'حدث تم وخلص في الماضي وقفلنا صفحته في وقت معلوم.',
    usage: [
      'Completed actions at a specific time in the past (أفعال تمت وانتهت في وقت محدد بالماضي)',
      'Sequence of past events (سلسلة من الأحداث المتتابعة في الماضي)',
      'Past habits no longer true (عادات وتصرفات كانت تحدث في الماضي وتوقفت)'
    ],
    usageSimple: 'ببساطة: ده زمن الأحداث اللي خلصت وانتهت خالص في الماضي. سواء كان فعل منتظم بنحطله ed (زي played) أو فعل غير منتظم بنحفظ شكله في التصريف التاني (زي go -> went, write -> wrote).',
    timeline: {
      period: 'past',
      pointLabel: 'نقطة منتهية في الماضي (Completed Point)',
      description: 'الحدث بدأ وانتهى واكتمل بالكامل في الماضي في نقطة زمنية محددة.'
    },
    rule: {
      affirmative: '[Subject] + [Verb + ed] (Regular)  OR  [V2] (Irregular)',
      negative: '[Subject] + did NOT (didn\'t) + [V1 (Base Form)]',
      questionYesNo: 'Did + [Subject] + [V1 (Base Form)] ... ?',
      questionWh: '[Wh-word] + did + [Subject] + [V1] ... ?',
      details: [
        'الأفعال المنتظمة (Regular): يضاف لها ed أو d أو ied (مثل: study -> studied, play -> played).',
        'الأفعال الشاذة (Irregular): نستخدم التصريف الثاني V2 (مثل: go -> went, write -> wrote, build -> built).',
        'في النفي والسؤال: نستخدم Did / Didn\'t مع جميع الضمائر ونرجع الفعل فوراً لمصدره V1 المجرد.'
      ],
      components: {
        subject: 'All Subjects (I, He, She, It, We, They)',
        auxiliary: 'Did / Didn\'t (في النفي والسؤال)',
        verb: 'V2 في الإثبات / V1 المصدر في النفي والسؤال',
        complement: 'yesterday / last night / in 2024'
      },
      subjectSplit: {
        singular: {
          subject: 'I / He / She / It / المفرد',
          helper: 'did / didn\'t (was / wasn\'t مع صفات)',
          verbRule: 'V2 (التصريف الثاني)',
          example: 'He developed the algorithm yesterday.'
        },
        plural: {
          subject: 'We / You / They / الجمع',
          helper: 'did / didn\'t (were / weren\'t مع صفات)',
          verbRule: 'V2 (التصريف الثاني)',
          example: 'They launched the database in 2024.'
        }
      },
      spellingRules: [
        {
          title: 'إضافة (d) فقط',
          rule: 'إذا انتهى الفعل المنتظم بحرف (e) نضيف (d) فقط.',
          examples: 'create -> created, live -> lived, compile -> compiled'
        },
        {
          title: 'تحويل (y) إلى (ied)',
          rule: 'إذا انتهى الفعل بـ (y) قبلها ساكن تقلب إلى (ied).',
          examples: 'study -> studied, apply -> applied (لكن play -> played لأن قبلها متحرك)'
        }
      ]
    },
    ruleSimple: 'ببساطة: أي جملة فيها تاريخ قديم أو كلمة بتدل على الماضي، بنختار الفعل في التصريف التاني (V2). ولو نفيت بـ didn\'t رجع الفعل لأصله في المصدر!',
    keywords: ['Yesterday', 'Last (night / week / month / year)', 'Ago (e.g., two days ago)', 'In (past year e.g., 2020 / 2024)', 'In the past', 'Once', 'The other day'],
    keywordsGuide: '🎯 تعرفه من السؤال إزاي؟ دور على yesterday أو last... أو ...ago أو سنة في الماضي زي (in 2024). بمجرد ما تلاقي الكلمات دي، اختار التصريف التاني على طول.',
    examples: [
      {
        affirmative: 'The team completed the cybersecurity audit yesterday.',
        negative: 'They did not (didn\'t) find any critical vulnerabilities.',
        question: 'Did the team complete the audit yesterday?',
        translationAr: 'أكمل الفريق التدقيق الأمني السيبراني بالأمس.'
      },
      {
        affirmative: 'He wrote the entire script last night.',
        negative: 'He didn\'t write the documentation yet.',
        question: 'Did he write the script last night?',
        translationAr: 'هو كتب السكربت كاملاً الليلة الماضية (write -> wrote).'
      }
    ],
    watchOut: '⚠️ خد بالك: الأفعال غير المنتظمة (irregular verbs) زي write بتتحول لـ wrote مش writed، و go بتتحول لـ went. وعند النفي بـ didn\'t نستخدم write في المصدر!',
    takeaway: [
      'حدث خلص في الماضي في وقت محدد -> Past Simple.',
      'التكوين: التصريف الثاني للفعل (V2) أو إضافة (ed).',
      'النفي: didn\'t + المصدر (V1).',
      'الكلمات الدالة: yesterday, last..., ...ago, in 2024.'
    ],
    appliedExercises: [
      { id: 1, prompt: 'I (study) yesterday.', answer: 'studied', explanation: 'فعل منتظم مع وجود yesterday -> studied.' },
      { id: 2, prompt: 'She (watch) a movie last night.', answer: 'watched', explanation: 'فعل منتظم مع last night -> watched.' },
      { id: 3, prompt: 'They (play) football last week.', answer: 'played', explanation: 'فعل منتظم مع last week -> played.' },
      { id: 4, prompt: 'We (start) college in 2024.', answer: 'started', explanation: 'سنة ماضية محددة -> started.' },
      { id: 5, prompt: 'He (write) the code yesterday.', answer: 'wrote', explanation: 'فعل شاذ غير منتظم (write -> wrote) مع yesterday.' }
    ]
  },
  {
    id: 'past-continuous',
    nameEn: 'Past Continuous Tense',
    nameAr: 'الماضي المستمر',
    shortDesc: 'يعبر عن حدث كان مستمراً في وقت معين في الماضي، أو حدث طويل قطعه حدث آخر قصير.',
    quickIdea: 'حاجة كانت شغالة ومستمرة في وقت محدد في الماضي أو قطعها حدث مفاجئ.',
    usage: [
      'Action ongoing at a specific past time (حدث كان مستمراً في وقت محدد بالماضي)',
      'Long background action interrupted by a short past action (حدث طويل كان مستمراً وقطعه حدث ماضٍ قصير)',
      'Two parallel actions happening simultaneously in the past (حدثان مستمران في نفس الوقت بالماضي)'
    ],
    usageSimple: 'ببساطة: الزمن ده بيعبر عن حاجة كنت قاعد بتعملها ومستمرة في وقت معين في الماضي (مثلا الساعة 8 إمبارح)، أو كنت بتعمل حاجة مستمرة وفجأة حاجة تانية قطعتها (كنت بكتب كود لما النور قطع).',
    timeline: {
      period: 'past_continuous',
      pointLabel: 'امتداد زمني مستمر في الماضي (Ongoing in Past)',
      description: 'حدث كان مستمراً لفترة في الماضي أو كان جارياً عندما قطعه حدث ماضٍ بسيط آخر.'
    },
    rule: {
      affirmative: '[Subject] + [ was / were ] + [ Verb + ing ]',
      negative: '[Subject] + [ was / were ] + NOT + [ Verb + ing ]',
      questionYesNo: 'Was / Were + [Subject] + [ Verb + ing ] ... ?',
      questionWh: '[Wh-word] + was / were + [Subject] + [ Verb + ing ] ... ?',
      details: [
        'I / He / She / It / الاسم المفرد يأخذ was + (V-ing).',
        'We / You / They / الاسم الجمع يأخذ were + (V-ing).',
        'قاعدة الروابط: While / As يتبعها ماضي مستمر (was/were + ing)، بينما When غالباً يتبعها ماضي بسيط (V2).'
      ],
      components: {
        subject: 'I, He, She, It (was) | We, You, They (were)',
        auxiliary: 'was / were (فعل مساعد للماضي)',
        verb: 'Base Verb + ing (الفعل مضافاً له ing)',
        complement: 'when the power cut / at 8 PM yesterday'
      },
      subjectSplit: {
        singular: {
          subject: 'I / He / She / It / الاسم المفرد',
          helper: 'was / wasn\'t',
          verbRule: 'was + (Verb-ing)',
          example: 'He was configuring the firewall at 8 PM.'
        },
        plural: {
          subject: 'We / You / They / الاسم الجمع',
          helper: 'were / weren\'t',
          verbRule: 'were + (Verb-ing)',
          example: 'They were analyzing data while the test was running.'
        }
      },
      spellingRules: [
        {
          title: 'قاعدة الروابط المشهورة',
          rule: 'While + ماضي مستمر (was/were + ing) , ماضي بسيط (V2)',
          examples: 'While I was coding, the server crashed.'
        },
        {
          title: 'قاعدة When',
          rule: 'When + ماضي بسيط (V2) , ماضي مستمر (was/were + ing)',
          examples: 'When the phone rang, I was writing an email.'
        }
      ]
    },
    ruleSimple: 'ببساطة: المفرد و I بياخدوا was + ing. الجمع بياخدوا were + ing. لو لقيت While حط بعدها مستمر، ولو لقيت When حط بعدها بسيط.',
    keywords: ['While', 'When', 'As', 'At 8 PM yesterday', 'All day yesterday', 'At that time yesterday', 'From 3 to 5 yesterday'],
    keywordsGuide: '🎯 تعرفه من السؤال إزاي؟ دور على تحديد دقيق للوقت في الماضي (مش مجرد yesterday، بل at 8 PM yesterday أو at that time)، أو وجود الروابط While / When في جملة من شقين.',
    examples: [
      {
        affirmative: 'I was testing the API when the network disconnected.',
        negative: 'I was not (wasn\'t) playing games during work hours.',
        question: 'What were you doing at 8 PM yesterday?',
        translationAr: 'كنت أختبر الـ API عندما انقطع الاتصال بالشبكة.'
      },
      {
        affirmative: 'They were monitoring system logs all night long.',
        negative: 'They were not ignoring the security alerts.',
        question: 'Were they monitoring the logs while the attack happened?',
        translationAr: 'كانوا يراقبون سجلات النظام طوال الليل.'
      }
    ],
    watchOut: '⚠️ خد بالك: في قاعدة When، الحدث الطويل اللي كان شغال بيكون Past Continuous والحدث القصير اللي قطعه بيكون Past Simple.',
    takeaway: [
      'حدث مستمر في وقت محدد بالماضي أو قاطعه حدث آخر -> Past Continuous.',
      'التكوين: was / were + Verb-ing.',
      'الروابط: While + ماضي مستمر | When + ماضي بسيط.'
    ],
    appliedExercises: [
      { id: 1, prompt: 'She (study) at 8 PM yesterday.', answer: 'was studying', explanation: 'تحديد وقت دقيق في الماضي (at 8 PM yesterday) مع فاعل مفرد (She) -> was studying.' },
      { id: 2, prompt: 'They (watch) TV when I arrived.', answer: 'were watching', explanation: 'حدث مستمر طويل تم قطعه مع فاعل جمع (They) -> were watching.' },
      { id: 3, prompt: 'We (play) football at that time.', answer: 'were playing', explanation: 'حدث مستمر في وقت محدد مع فاعل جمع (We) -> were playing.' },
      { id: 4, prompt: 'You (work) on the project.', answer: 'were working', explanation: 'الضمير You ياخد were -> were working.' },
      { id: 5, prompt: 'He (write) code when power went off.', answer: 'was writing', explanation: 'حدث مستمر قطعه انقطاع الكهرباء مع فاعل مفرد (He) -> was writing.' }
    ]
  },
  {
    id: 'future-simple',
    nameEn: 'Future Simple (Will)',
    nameAr: 'المستقبل البسيط (Will)',
    shortDesc: 'يعبر عن القرارات السريعة، والتنبؤات بدون دليل، والوعود وعروض المساعدة.',
    quickIdea: 'حاجة هتحصل في المستقبل لسه (قرار فوري، توقع عام، أو وعد ومساعدة).',
    usage: [
      'Instant decisions made at the moment of speaking (قرارات سريعة وفورية اتخذت في لحظة التحدث)',
      'Predictions without present evidence (توقعات وتنبؤات عامة بدون دليل حالي قاطع)',
      'Promises, offers, and requests (الوعود، عروض المساعدة، والطلبات المهذبة)'
    ],
    usageSimple: 'ببساطة: بنستخدم will لما نقرر نعمل حاجة بسرعة دلوقتي حالا (الباب بيخبط هقوم أفتح)، أو بنتوقع حاجة هتحصل بكرة أو في المستقبل بدون دليل قطعي قدامنا، أو بنوعد شخص بحاجة.',
    timeline: {
      period: 'future',
      pointLabel: 'نقطة متوقعة في المستقبل (Future Target)',
      description: 'الحدث سيقع في وقت قادم بعد لحظة التحدث.'
    },
    rule: {
      affirmative: '[Subject] + [ will ] + [ V1 (Infinitive / Base Form) ]',
      negative: '[Subject] + will NOT (won\'t) + [ V1 (Base Form) ]',
      questionYesNo: 'Will + [Subject] + [ V1 (Base Form) ] ... ?',
      questionWh: '[Wh-word] + will + [Subject] + [ V1 ] ... ?',
      details: [
        'يأتي بعد Will الفعل دائماً في المصدر المجرد (Base Form) بدون أي إضافات (لا s ولا ed ولا ing).',
        'تستخدم Will و Won\'t مع جميع الضمائر بلا استثناء (I, He, She, It, We, You, They).',
        'اختصار will هو (\'ll) واختصار will not هو (won\'t).'
      ],
      components: {
        subject: 'All Subjects (I, He, She, It, We, They)',
        auxiliary: 'will / won\'t (فعل مساعد للمستقبل)',
        verb: 'V1 (المصدر الأساسي المجرد)',
        complement: 'tomorrow / next year / soon'
      },
      subjectSplit: {
        singular: {
          subject: 'I / He / She / It / المفرد',
          helper: 'will (\'ll) / will not (won\'t)',
          verbRule: 'will + Base Verb (V1)',
          example: 'AI will transform software engineering.'
        },
        plural: {
          subject: 'We / You / They / الجمع',
          helper: 'will (\'ll) / will not (won\'t)',
          verbRule: 'will + Base Verb (V1)',
          example: 'We will deploy the model next week.'
        }
      },
      spellingRules: [
        {
          title: 'صيغ الاختصارات الشائعة',
          rule: 'I will -> I\'ll | He will -> He\'ll | will not -> won\'t',
          examples: 'I won\'t be late. / She\'ll help you.'
        },
        {
          title: 'الكلمات الافتتاحية الدالة على الرأي والتنبؤ',
          rule: 'I think, I believe, I hope, Probably, Definitely + will',
          examples: 'I think robots will assist doctors.'
        }
      ]
    },
    ruleSimple: 'ببساطة: حط will وبعدها الفعل سادة زي ما اتولد في المصدر (Infinitive). والنفي بـ won\'t + المصدر برضه!',
    keywords: ['Tomorrow', 'Next week / Next year', 'Soon', 'In the future', 'I think / I hope / I believe', 'Someday', 'Probably', 'In 2030'],
    keywordsGuide: '🎯 تعرفه من السؤال إزاي؟ أول ما تشوف tomorrow أو next... أو soon أو عبارات الرأي والتوقع زي I think / I hope، اختار مباشرة (will + infinitive).',
    examples: [
      {
        affirmative: 'Autonomous systems will handle routine IT tasks in the future.',
        negative: 'Quantum computers will not (won\'t) replace all classic chips soon.',
        question: 'Will AI replace software developers?',
        translationAr: 'الأنظمة الذاتية ستتولى مهام تكنولوجيا المعلومات الروتينية في المستقبل.'
      },
      {
        affirmative: 'I will help you debug this code right now.',
        negative: 'I won\'t let this bug reach production.',
        question: 'Will you send me the documentation tomorrow?',
        translationAr: 'سأساعدك في تصحيح هذا الكود الآن (عرض مساعدة).'
      }
    ],
    watchOut: '⚠️ خد بالك: الفعل بعد will لازم يكون في المصدر (Base form). اوعى تختار فعل مضاف له s أو ing بعد will.',
    takeaway: [
      'قرار سريع أو تنبؤ مستقبلي أو وعد -> Future Simple (Will).',
      'التكوين: Will + المصدر (V1).',
      'النفي: Won\'t + المصدر (V1).',
      'الكلمات الدالة: tomorrow, next..., soon, in the future, I think.'
    ],
    appliedExercises: [
      { id: 1, prompt: 'I (study) AI tomorrow.', answer: 'will study', explanation: 'وجود كلمة tomorrow -> will + مصدر: will study.' },
      { id: 2, prompt: 'She (be) a great engineer.', answer: 'will be', explanation: 'تنبؤ مستقبلي عام -> will + مصدر: will be.' },
      { id: 3, prompt: 'They (finish) the project soon.', answer: 'will finish', explanation: 'وجود كلمة soon -> will finish.' },
      { id: 4, prompt: 'We (build) an AI model next week.', answer: 'will build', explanation: 'وجود next week -> will build.' },
      { id: 5, prompt: 'He (help) you with code.', answer: 'will help', explanation: 'عرض مساعدة ووعد -> will help.' }
    ]
  }
];

// ----------------------------------------------------
// 2. IT DEFINITIONS GLOSSARY (Cleaned, Filtered & Complete)
// ----------------------------------------------------
export const glossaryTerms: GlossaryTerm[] = [
  // 2.1 Networking & Web
  {
    id: 'net-1',
    termEn: 'Internet',
    termAr: 'الإنترنت',
    definitionEn: 'A global network of interconnected computers communicating via standardized protocols.',
    arabicExplanation: 'الإنترنت شبكة كبيرة بتوصل أجهزة الكمبيوتر ببعض عشان تشارك معلومات وخدمات.',
    category: 'Networking & Web',
    simpleExplanation: 'ببساطة: الشبكة العالمية العملاقة اللي رابطة كل أجهزة ومواقع العالم ببعضها وفق بروتوكولات قياسية موحدة.',
    takeaway: 'الإنترنت = الشبكة العالمية الشاملة (Global Network).',
    recognitionTip: 'في الأسئلة: دور على "global network of interconnected computers" أو "interconnected worldwide".'
  },
  {
    id: 'net-2',
    termEn: 'Network',
    termAr: 'الشبكة',
    definitionEn: 'A group of linked computer systems.',
    arabicExplanation: 'المجموعة من الأجهزة المتوصلة ببعض عشان تشارك ملفات ونت.',
    category: 'Networking & Web',
    simpleExplanation: 'ببساطة: أي مجموعة أجهزة كمبيوتر مربوطة ببعض عشان يتبادلوا الداتا والملفات والموارد.',
    takeaway: 'الشبكة = مجموعة أجهزة متصلة (Linked computer systems).',
    recognitionTip: 'في الأسئلة: دور على "A group of linked computer systems" لمشاركة الملفات والموارد.'
  },
  {
    id: 'net-3',
    termEn: 'Web browser',
    termAr: 'متصفح الويب',
    definitionEn: 'Software used to access and view websites on the internet (e.g., Chrome, Firefox).',
    arabicExplanation: 'المتصفح البرنامج اللي بتفتح منه المواقع زي جوجل كروم وفايرفوكس.',
    category: 'Networking & Web',
    simpleExplanation: 'ببساطة: البرنامج اللي بتفتحه على جهازك أو موبايلك عشان تتصفح وتفتح المواقع زي كروم أو إيدج أو فايرفوكس.',
    takeaway: 'المتصفح = برنامج عرض وتصفح المواقع (Chrome, Firefox).',
    recognitionTip: 'في الأسئلة: دور على "Software used to access and view websites" أو أمثلة زي Chrome و Firefox.'
  },
  {
    id: 'net-4',
    termEn: 'IP address',
    termAr: 'عنوان الآي بي (IP)',
    definitionEn: 'A unique numerical label assigned to each device on a network to identify and communicate with it.',
    arabicExplanation: 'عنوان الآي بي رقم مميز لكل جهاز على النت عشان يعرفوا يتواصلوا معاه.',
    category: 'Networking & Web',
    simpleExplanation: 'ببساطة: هو العنوان الرقمي الفريد الخاص بكل جهاز متصل بالشبكة (زي الرقم القومي للجهاز) عشان نقدر نوصله داتا بدقة.',
    takeaway: 'IP = الرقم والعنوان المميز للجهاز على الشبكة (Unique numerical label).',
    recognitionTip: 'في الأسئلة: دور على "unique numerical label" أو "identify and communicate".'
  },
  {
    id: 'net-5',
    termEn: 'Switch',
    termAr: 'السويتش (مبدل الشبكة)',
    definitionEn: 'A network device that connects devices within a network and forwards data only to the intended device.',
    arabicExplanation: 'السويتش جهاز بيربط الأجهزة ببعض جوا الشبكة ويوصل الداتا للجهاز الصح.',
    category: 'Networking & Web',
    simpleExplanation: 'ببساطة: جهاز ذكي داخل الشبكة المحلية بيربط الأجهزة ببعضها، ويبعت البيانات للجهاز المستهدف فقط مش لكل الأجهزة.',
    takeaway: 'السويتش = جهاز توزيع الداتا للجهاز المستهدف فقط داخل الشبكة.',
    recognitionTip: 'في الأسئلة: دور على "within a network" و "forwards data only to the intended device".'
  },
  {
    id: 'net-6',
    termEn: 'Router',
    termAr: 'الراوتر (الموجه)',
    definitionEn: 'A device that connects different networks and directs data between them (e.g., home network to internet).',
    arabicExplanation: 'الراوتر جهاز بيربط شبكتك بالنت ويوزع النت على الأجهزة.',
    category: 'Networking & Web',
    simpleExplanation: 'ببساطة: الجهاز اللي بيربط بين شبكات مختلفة (زي شبكة بيتك بالإنترنت الخارجي) ويوجه مرور البيانات بينهم.',
    takeaway: 'الراوتر = جهاز التوجيه بين الشبكات المختلفة (Connects different networks).',
    recognitionTip: 'في الأسئلة: دور على "connects different networks" و "directs data between them".'
  },
  {
    id: 'net-9',
    termEn: 'LAN',
    termAr: 'الشبكة المحلية (LAN)',
    definitionEn: 'Local Area Network; connects devices within a limited area such as a home or office.',
    arabicExplanation: 'الشبكة المحلية شبكة صغيرة في مكان واحد زي البيت أو المكتب.',
    category: 'Networking & Web',
    simpleExplanation: 'ببساطة: شبكة بتغطي نطاق جغرافي محدود وصغير زي معمل، مكتب، أو مبنى واحد.',
    takeaway: 'LAN = شبكة محلية محدودة المساحة (Limited area / home / office).',
    recognitionTip: 'في الأسئلة: دور على "Local Area Network" أو "limited area such as home or office".'
  },
  {
    id: 'net-10',
    termEn: 'WAN',
    termAr: 'الشبكة الواسعة (WAN)',
    definitionEn: 'Wide Area Network; covers a large geographical area, like the internet.',
    arabicExplanation: 'الشبكة الواسعة: شبكة كبيرة بتغطي مدن ودول زي الإنترنت.',
    category: 'Networking & Web',
    simpleExplanation: 'ببساطة: شبكة بتغطي مساحات جغرافية واسعة جداً زي المدن والدول، وأشهر مثال ليها هو الإنترنت.',
    takeaway: 'WAN = شبكة واسعة النطاق الجغرافي (Large geographical area / internet).',
    recognitionTip: 'في الأسئلة: دور على "Wide Area Network" أو "large geographical area".'
  },
  {
    id: 'net-11',
    termEn: 'Homepage',
    termAr: 'الصفحة الرئيسية',
    definitionEn: 'The main or introductory page of a website seen when visiting its URL.',
    arabicExplanation: 'الصفحة الرئيسية: أول صفحة بتفتحلك لما تدخل على موقع.',
    category: 'Networking & Web',
    simpleExplanation: 'ببساطة: أول وأهم صفحة افتتاحية بتشوفها لما تدخل على رابط أو دومين أي موقع.',
    takeaway: 'Homepage = الصفحة الافتتاحية للموقع (Main / introductory page).',
    recognitionTip: 'في الأسئلة: دور على "main or introductory page of a website".'
  },
  {
    id: 'net-12',
    termEn: 'Website',
    termAr: 'الموقع الإلكتروني',
    definitionEn: 'A collection of web pages and related content identified by a common domain name.',
    arabicExplanation: 'الموقع مجموعة صفحات على النت ليها اسم واحد.',
    category: 'Networking & Web',
    simpleExplanation: 'ببساطة: مجموعة كاملة من صفحات الويب والمحتوى المترابط تحت اسم نطاق (Domain Name) واحد.',
    takeaway: 'Website = مجموعة صفحات الويب المترابطة (Collection of web pages).',
    recognitionTip: 'في الأسئلة: دور على "collection of web pages" و "common domain name".'
  },
  {
    id: 'net-13',
    termEn: 'HTML',
    termAr: 'لغة HTML',
    definitionEn: 'HyperText Markup Language; the standard language used to create and structure web pages.',
    arabicExplanation: 'اللغة الأساسية اللي بتتبني بيها صفحات الويب.',
    category: 'Networking & Web',
    simpleExplanation: 'ببساطة: هيكل ولغة الترميز الأساسية لبناء وتنظيم صفحات الويب.',
    takeaway: 'HTML = لغة هيكلة وبناء صفحات الويب القياسية (Structure web pages).',
    recognitionTip: 'في الأسئلة: دور على "HyperText Markup Language" أو "create and structure web pages".'
  },

  // 2.2 Cybersecurity (Focused as requested: Cyber Security, Encryption, Decryption, Virus, Authentication)
  {
    id: 'sec-cyber',
    termEn: 'Cyber Security',
    termAr: 'الأمن السيبراني',
    definitionEn: 'The practice of protecting systems, networks, devices, and data from digital attacks, damage, or unauthorized access.',
    arabicExplanation: 'حماية الأجهزة والشبكات والبيانات من أي هجوم أو اختراق إلكتروني.',
    category: 'Cybersecurity',
    simpleExplanation: 'ببساطة: درع الحماية الرقمي الشامل اللي بيحمي السيرفرات والشبكات والبيانات من الهجمات والاختراقات.',
    takeaway: 'Cyber Security = حماية الأنظمة والبيانات من الهجمات الرقمية (Protecting systems & data).',
    recognitionTip: 'في الأسئلة: دور على "protecting systems, networks, devices, and data from digital attacks".'
  },
  {
    id: 'sec-2',
    termEn: 'Encryption',
    termAr: 'التشفير',
    definitionEn: 'The process of converting data into a coded form to prevent unauthorized access.',
    arabicExplanation: 'التشفير تحويل البيانات لشفرة عشان محدش يقراها غير اللي معاه المفتاح.',
    category: 'Cybersecurity',
    simpleExplanation: 'ببساطة: تحويل البيانات من نص عادي لنص مشفر غير مفهوم لمنع أي شخص غير مصرح له من قراءتها.',
    takeaway: 'Encryption = تحويل البيانات لشفرة آمنة (Converting data into a coded form).',
    recognitionTip: 'في الأسئلة: دور على "converting data into a coded form" أو "prevent unauthorized access".'
  },
  {
    id: 'sec-3',
    termEn: 'Decryption',
    termAr: 'فك التشفير',
    definitionEn: 'The process of converting encrypted data back into its original readable form.',
    arabicExplanation: 'فك التشفير رجوع البيانات المشفرة لأصلها العادي تاني.',
    category: 'Cybersecurity',
    simpleExplanation: 'ببساطة: العملية العكسية للتشفير؛ بترجع البيانات المشفرة لشكلها الأصلي القابل للقراءة.',
    takeaway: 'Decryption = إعادة النص المشفر لأصله المقروء (Back into original readable form).',
    recognitionTip: 'في الأسئلة: دور على "converting encrypted data back into its original readable form".'
  },
  {
    id: 'sec-4',
    termEn: 'Virus',
    termAr: 'الفيروس البرمجي',
    definitionEn: 'Malicious software designed to damage, disrupt, or gain unauthorized access.',
    arabicExplanation: 'الفيروس برنامج خبيث بيبوظ الجهاز أو يسرق بياناتك.',
    category: 'Cybersecurity',
    simpleExplanation: 'ببساطة: برنامج ضار وخبيث مصمم لتخريب النظام، تعطيل العمليات، أو اختراق البيانات.',
    takeaway: 'Virus = برمجية خبيثة للتخريب والاختراق (Malicious software).',
    recognitionTip: 'في الأسئلة: دور على "Malicious software designed to damage, disrupt".'
  },
  {
    id: 'sec-5',
    termEn: 'Authentication',
    termAr: 'المصادقة (التحقق من الهوية)',
    definitionEn: 'The process of verifying the identity of a user or system.',
    arabicExplanation: 'المصادقة التأكد إن الشخص ده هو نفسه، زي كلمة السر والبصمة.',
    category: 'Cybersecurity',
    simpleExplanation: 'ببساطة: التأكد من هوية الشخص اللي بيسجل دخول (زي كتابة الباسورد أو البصمة).',
    takeaway: 'Authentication = التحقق من الهوية (Verifying identity).',
    recognitionTip: 'في الأسئلة: دور على "verifying the identity of a user or system".'
  },

  // 2.3 Software Engineering
  {
    id: 'soft-1',
    termEn: 'Algorithm',
    termAr: 'الخوارزمية',
    definitionEn: 'A set of step-by-step instructions designed to solve a problem or perform a task.',
    arabicExplanation: 'الخوارزمية خطوات مرتبة بتعملها عشان تحل مشكلة أو تنفذ مهمة.',
    category: 'Software Engineering',
    simpleExplanation: 'ببساطة: مجموعة خطوات منطقية مرتبة بدقة لحل مشكلة معينة أو إنجاز مهمة برمجية.',
    takeaway: 'Algorithm = خطوات متسلسلة لحل مشكلة (Step-by-step instructions).',
    recognitionTip: 'في الأسئلة: دور على "step-by-step instructions to solve a problem".'
  },
  {
    id: 'soft-2',
    termEn: 'Operating system',
    termAr: 'نظام التشغيل',
    definitionEn: 'Software that manages computer hardware and provides services for computer programs.',
    arabicExplanation: 'نظام التشغيل البرنامج الأساسي اللي بيشغل الجهاز زي الويندوز واللينكس.',
    category: 'Software Engineering',
    simpleExplanation: 'ببساطة: البرنامج الأساسي اللي بيدير عتاد الجهاز وبيخلي باقي البرامج التانية تشتغل (زي Windows و Linux).',
    takeaway: 'نظام التشغيل = مدير العتاد والبرامج الأساسي (Manages hardware and services).',
    recognitionTip: 'في الأسئلة: دور على "manages computer hardware and provides services".'
  },
  {
    id: 'soft-3',
    termEn: 'Application software',
    termAr: 'البرامج التطبيقية',
    definitionEn: 'Programs designed to help users perform specific tasks (e.g., Word, Excel, Photoshop).',
    arabicExplanation: 'البرامج التطبيقية البرامج اللي بتستخدمها في شغلك زي الوورد والإكسل.',
    category: 'Software Engineering',
    simpleExplanation: 'ببساطة: البرامج اللي بتنزلها عشان تعمل مهمة معينة زي كتابة تقرير (Word) أو حسابات (Excel) أو تصميم (Photoshop).',
    takeaway: 'البرامج التطبيقية = برامج المهام المحددة للمستخدم (Perform specific tasks).',
    recognitionTip: 'في الأسئلة: دور على "perform specific tasks" مع أمثلة Word و Excel.'
  },
  {
    id: 'soft-4',
    termEn: 'Word processor',
    termAr: 'معالج الكلمات',
    definitionEn: 'Software used for creating, editing, and formatting text documents.',
    arabicExplanation: 'برنامج الكتابة برنامج بتكتب وتعدل عليه الملفات النصية زي الوورد.',
    category: 'Software Engineering',
    simpleExplanation: 'ببساطة: البرامج المخصصة لكتابة وتنسيق وتعديل النصوص والمستندات زي Microsoft Word.',
    takeaway: 'معالج الكلمات = برنامج إنشاء وتنسيق المستندات النصية (Creating and formatting text).',
    recognitionTip: 'في الأسئلة: دور على "creating, editing, and formatting text documents".'
  },
  {
    id: 'soft-5',
    termEn: 'Presentation software',
    termAr: 'برامج العروض التقديمية',
    definitionEn: 'Software used to create slideshows for presentations, like PowerPoint.',
    arabicExplanation: 'برامج العروض التقديمية زي الباوربوينت بتعمل بيه شرايح للشرح.',
    category: 'Software Engineering',
    simpleExplanation: 'ببساطة: البرامج اللي بنعمل بيها شرائح عرض تقديمية لعرض الأفكار والمشاريع زي PowerPoint.',
    takeaway: 'برامج العروض = صانع الشرائح التقديمية (Create slideshows for presentations).',
    recognitionTip: 'في الأسئلة: دور على "create slideshows" أو "PowerPoint".'
  },
  {
    id: 'soft-6',
    termEn: 'Bug',
    termAr: 'الخطأ البرمجي (Bug)',
    definitionEn: 'An error or flaw in software that causes incorrect or unexpected results.',
    arabicExplanation: 'الباج غلطة في البرنامج بتخليه يهنج أو يطلع نتيجة غلط.',
    category: 'Software Engineering',
    simpleExplanation: 'ببساطة: غلطة أو خلل في الكود بتخلي البرنامج يتصرف غلط أو يطلع نتايج غير متوقعة.',
    takeaway: 'Bug = خطأ أو عيب في الكود (Error or flaw in software).',
    recognitionTip: 'في الأسئلة: دور على "error or flaw in software" و "incorrect or unexpected results".'
  },
  {
    id: 'soft-7',
    termEn: 'Debugging',
    termAr: 'تصحيح الأخطاء (Debugging)',
    definitionEn: 'The process of finding and fixing errors or bugs in software code.',
    arabicExplanation: 'تصحيح الأخطاء تدوير على الغلط في الكود وتصليحه.',
    category: 'Software Engineering',
    simpleExplanation: 'ببساطة: عملية البحث عن الأخطاء البرمجية وإصلاحها ليعمل البرنامج بشكل سليم.',
    takeaway: 'Debugging = عملية تتبع وإصلاح الأخطاء (Finding and fixing bugs).',
    recognitionTip: 'في الأسئلة: دور على "finding and fixing errors or bugs".'
  },

  // 2.4 Data & Analytics
  {
    id: 'data-ds',
    termEn: 'Data Science',
    termAr: 'علم البيانات',
    definitionEn: 'An interdisciplinary field that uses scientific methods and algorithms to extract actionable insights and knowledge from data.',
    arabicExplanation: 'علم تحليل البيانات الضخمة واستخراج معلومات وقرارات مفيدة منها.',
    category: 'Data & Analytics',
    simpleExplanation: 'ببساطة: علم بيجمع بين البرمجة والإحصاء والذكاء الاصطناعي عشان يحلل البيانات ويطلع منها قرارات مفيدة.',
    takeaway: 'Data Science = استخراج المعرفة والرؤى من البيانات (Extract insights from data).',
    recognitionTip: 'في الأسئلة: دور على "extract insights and knowledge from data" أو "interdisciplinary field".'
  },
  {
    id: 'data-1',
    termEn: 'Database',
    termAr: 'قاعدة البيانات',
    definitionEn: 'An organized collection of structured data stored and managed electronically.',
    arabicExplanation: 'قاعدة البيانات مكان منظم بيتخزن فيه الداتا عشان نعرف نجيبها ونعدلها بسهولة.',
    category: 'Data & Analytics',
    simpleExplanation: 'ببساطة: مستودع إلكتروني منظم ومحكم لتخزين وإدارة واسترجاع البيانات بكفاءة عالية.',
    takeaway: 'قاعدة البيانات = مستودع البيانات المنظم إلكترونياً (Organized collection of structured data).',
    recognitionTip: 'في الأسئلة: دور على "organized collection of structured data stored electronically".'
  },
  {
    id: 'data-2',
    termEn: 'Table',
    termAr: 'الجدول',
    definitionEn: 'A structured arrangement of data in rows and columns within a database or spreadsheet.',
    arabicExplanation: 'الجدول بيانات مترتبة في صفوف وأعمدة زي جدول الإكسل.',
    category: 'Data & Analytics',
    simpleExplanation: 'ببساطة: الهيكل اللي بنخزن جواه البيانات في صورة صفوف وأعمدة مرتبة داخل قاعدة البيانات.',
    takeaway: 'الجدول = صفوف وأعمدة لتنظيم الداتا (Rows and columns).',
    recognitionTip: 'في الأسئلة: دور على "rows and columns within a database".'
  },
  {
    id: 'data-3',
    termEn: 'SQL',
    termAr: 'لغة SQL',
    definitionEn: 'Structured Query Language; a programming language used to manage relational databases.',
    arabicExplanation: 'لغة الاستعلامات لغة بتستخدمها عشان تتعامل مع قواعد البيانات.',
    category: 'Data & Analytics',
    simpleExplanation: 'ببساطة: لغة الاستعلام القياسية اللي بنتعامل بيها مع قواعد البيانات العلائقية لكتابة استعلامات وتعديل البيانات.',
    takeaway: 'SQL = لغة إدارة واستعلام قواعد البيانات (Structured Query Language).',
    recognitionTip: 'في الأسئلة: دور على "Structured Query Language" أو "manage relational databases".'
  },
  {
    id: 'data-4',
    termEn: 'Big data',
    termAr: 'البيانات الضخمة',
    definitionEn: 'Extremely large datasets that require advanced computational tools to store and analyze.',
    arabicExplanation: 'البيانات الضخمة كمية داتا ضخمة جداً محتاجة برامج قوية عشان تتحلل.',
    category: 'Data & Analytics',
    simpleExplanation: 'ببساطة: كميات بيانات هائلة ومعقدة جداً محتاجة أدوات وسيرفرات متقدمة لتخزينها وتحليلها.',
    takeaway: 'Big data = مجموعات البيانات الضخمة جداً (Extremely large datasets).',
    recognitionTip: 'في الأسئلة: دور على "Extremely large datasets" أو "advanced computational tools".'
  },
  {
    id: 'data-5',
    termEn: 'Chart',
    termAr: 'الرسم البياني',
    definitionEn: 'A graphical representation of data used to make information easier to understand.',
    arabicExplanation: 'الرسم البياني رسمة بتوضح الداتا عشان تبقى أسهل في الفهم.',
    category: 'Data & Analytics',
    simpleExplanation: 'ببساطة: تمثيل مرئي للبيانات والأرقام يسهل قراءتها ومقارنتها واستخراج الرؤى منها بسرعة.',
    takeaway: 'الرسم البياني = تمثيل مرئي للبيانات (Graphical representation of data).',
    recognitionTip: 'في الأسئلة: دور على "graphical representation of data" و "easier to understand".'
  },

  // 2.5 Hardware & Memory
  {
    id: 'hw-1',
    termEn: 'Hard disk',
    termAr: 'القرص الصلب (Hard Disk)',
    definitionEn: 'A hardware device used for permanent/long-term non-volatile data storage.',
    arabicExplanation: 'الهارد ديسك القطعة اللي بتخزن عليها ملفاتك وبرامجك.',
    category: 'Hardware & Memory',
    simpleExplanation: 'ببساطة: وحدة التخزين الدائمة في الكمبيوتر اللي بتحتفظ بملفاتك ونظام التشغيل حتى لما الجهاز يتقفل.',
    takeaway: 'Hard disk = وحدة التخزين الدائم غير المتطاير (Permanent / non-volatile storage).',
    recognitionTip: 'في الأسئلة: دور على "permanent/long-term non-volatile data storage".'
  },
  {
    id: 'hw-2',
    termEn: 'RAM',
    termAr: 'ذاكرة الوصول العشوائي (RAM)',
    definitionEn: 'Random Access Memory; temporary working memory used to store active data.',
    arabicExplanation: 'الرامات الذاكرة المؤقتة اللي الجهاز بيشتغل عليها دلوقتي وتتمسح عند الإيقاف.',
    category: 'Hardware & Memory',
    simpleExplanation: 'ببساطة: ذاكرة العمل المؤقتة والسريعة اللي المعالج بيحط فيها البرامج المفتوحة حالياً وتتمسح أول ما الكهربا تقطع.',
    takeaway: 'RAM = الذاكرة المؤقتة العاملة (Temporary working memory).',
    recognitionTip: 'في الأسئلة: دور على "Random Access Memory" أو "temporary working memory" أو "stores data temporarily".'
  },
  {
    id: 'hw-3',
    termEn: 'ROM',
    termAr: 'ذاكرة القراءة فقط (ROM)',
    definitionEn: 'Read Only Memory; non-volatile memory storing permanent system data.',
    arabicExplanation: 'الروم ذاكرة ثابتة مش بتتمسح وبيتخزن عليها البيانات الأساسية للجهاز.',
    category: 'Hardware & Memory',
    simpleExplanation: 'ببساطة: شريحة ذاكرة ثابتة لا يمكن مسحها بسهولة، متخزن عليها تعليمات تشغيل الجهاز الأساسية (BIOS/Firmware).',
    takeaway: 'ROM = ذاكرة القراءة الدائمة (Read Only Memory / non-volatile).',
    recognitionTip: 'في الأسئلة: دور على "Read Only Memory" أو "permanent system data".'
  },
  {
    id: 'hw-4',
    termEn: 'Cache memory',
    termAr: 'الذاكرة المخبأة (Cache Memory)',
    definitionEn: 'A small, fast memory component that stores frequently accessed data for speed.',
    arabicExplanation: 'الذاكرة المخبأة ذاكرة سريعة بتخزن الحاجات اللي بتستخدمها كتير عشان تبقى أسرع.',
    category: 'Hardware & Memory',
    simpleExplanation: 'ببساطة: ذاكرة فائقة السرعة قريبة جداً من المعالج بتخزن البيانات اللي بنحتاجها كتير عشان نوفر وقت الوصول.',
    takeaway: 'Cache = ذاكرة سريعة للبيانات المتكررة (Small, fast memory / frequently accessed).',
    recognitionTip: 'في الأسئلة: دور على "small, fast memory" و "frequently accessed data".'
  },
  {
    id: 'hw-5',
    termEn: 'Keyboard',
    termAr: 'لوحة المفاتيح',
    definitionEn: 'An input device used to enter text, commands, and characters into a computer.',
    arabicExplanation: 'الكيبورد اللي بتكتب بيه على الكمبيوتر.',
    category: 'Hardware & Memory',
    simpleExplanation: 'ببساطة: وحدة الإدخال الأساسية لكتابة النصوص وإدخال الأوامر والرموز لجهاز الكمبيوتر.',
    takeaway: 'Keyboard = وحدة إدخال النصوص والأوامر (Input device for text and commands).',
    recognitionTip: 'في الأسئلة: دور على "input device" و "enter text, commands, and characters".'
  },
  {
    id: 'hw-6',
    termEn: 'Mouse',
    termAr: 'الفأرة (Mouse)',
    definitionEn: 'An input hardware device used to control the cursor and interact with the GUI.',
    arabicExplanation: 'الماوس اللي بتحرك بيه المؤشر وتختار بيه الحاجات.',
    category: 'Hardware & Memory',
    simpleExplanation: 'ببساطة: أداة تأشير وإدخال بنحرك بيها المؤشر على الشاشة ونتفاعل مع واجهة المستخدم الرسومية.',
    takeaway: 'Mouse = أداة التحكم في المؤشر (Control cursor and interact with GUI).',
    recognitionTip: 'في الأسئلة: دور على "control the cursor and interact with the GUI".'
  },

  // 2.6 Cloud & AI (AI, Machine Learning, Deep Learning)
  {
    id: 'ai-1',
    termEn: 'Artificial Intelligence',
    termAr: 'الذكاء الاصطناعي (AI)',
    definitionEn: 'Simulation of human intelligence processes by computer systems (learning, reasoning, and self-correction).',
    arabicExplanation: 'الذكاء الاصطناعي إن الكمبيوتر يفكر ويتعلم زي البني آدم.',
    category: 'Cloud & AI',
    simpleExplanation: 'ببساطة: محاكاة قدرات العقل البشري بواسطة الآلات والبرمجيات للتعلم، تحليل الأنماط، واتخاذ القرارات الذكية.',
    takeaway: 'AI = محاكاة الذكاء البشري بواسطة الحواسيب (Simulation of human intelligence).',
    recognitionTip: 'في الأسئلة: دور على "Simulation of human intelligence processes" أو "learning, decision-making".'
  },
  {
    id: 'ai-ml',
    termEn: 'Machine Learning',
    termAr: 'تعلم الآلة (ML)',
    definitionEn: 'A branch of AI that enables computer systems to learn and improve automatically from data without being explicitly programmed.',
    arabicExplanation: 'فرع من الذكاء الاصطناعي بيخلي الكمبيوتر يتعلم لوحده من البيانات بدون كتابة كود لكل خطوة.',
    category: 'Cloud & AI',
    simpleExplanation: 'ببساطة: تدريب الكمبيوتر على أمثلة وبيانات كتير لحد ما يتعلم يتوقع أو ياخد قرار لوحده.',
    takeaway: 'Machine Learning = تعلم النظام تلقائياً من البيانات (Learn automatically from data).',
    recognitionTip: 'في الأسئلة: دور على "branch of AI" و "learn and improve from data without explicit programming".'
  },
  {
    id: 'ai-dl',
    termEn: 'Deep Learning',
    termAr: 'التعلم العميق (DL)',
    definitionEn: 'A specialized subset of machine learning based on multi-layered artificial neural networks.',
    arabicExplanation: 'جزء متقدم من تعلم الآلة بيعتمد على شبكات عصبية تشبه مخ الإنسان لفهم الصور والكلام المعقد.',
    category: 'Cloud & AI',
    simpleExplanation: 'ببساطة: مستوى عميق جداً من الذكاء الاصطناعي بيحاكي خلايا المخ لتحليل الصور، الصوت، والنصوص الكبيرة.',
    takeaway: 'Deep Learning = شبكات عصبية متعددة الطبقات (Neural networks with multiple layers).',
    recognitionTip: 'في الأسئلة: دور على "artificial neural networks" أو "subset of machine learning".'
  }
];

export const missingTerms: MissingTerm[] = [];

// ----------------------------------------------------
// 3. WORD FORMATION DATA (Master Tables & Transformations)
// ----------------------------------------------------

export interface MasterAffix {
  affix: string;
  type: 'Prefix' | 'Suffix';
  meaningEn: string;
  meaningAr: string;
  itExamples: { word: string; translation: string; breakdown?: string }[];
  takeaway: string;
  tip: string;
}

export const masterPrefixesList: MasterAffix[] = [
  {
    affix: 'inter-',
    type: 'Prefix',
    meaningEn: 'Between / Among',
    meaningAr: 'بين / متبادل / عبر',
    itExamples: [
      { word: 'Internet', translation: 'شبكة الحواسيب العالمية المترابطة', breakdown: 'inter + net' },
      { word: 'Interface', translation: 'واجهة التفاعل والربط', breakdown: 'inter + face' },
      { word: 'Interaction', translation: 'تفاعل بين المستخدم والنظام', breakdown: 'inter + action' }
    ],
    takeaway: 'inter- = Between (بين أنظمة أو أجهزة مختلفة)',
    tip: 'متلخبطش بين inter (بين أطراف مختلفة) و intra (داخلي في نفس الشبكة مثل Intranet).'
  },
  {
    affix: 'auto-',
    type: 'Prefix',
    meaningEn: 'Self / Automatic',
    meaningAr: 'ذاتي / تلقائي',
    itExamples: [
      { word: 'Autopilot', translation: 'طيار آلي / قيادة ذاتية', breakdown: 'auto + pilot' },
      { word: 'Automation', translation: 'أتمتة العمليات تلقائياً', breakdown: 'auto + mation' },
      { word: 'Autonomous', translation: 'مستقل ذاتياً بدون تدخل بشري', breakdown: 'auto + nomous' }
    ],
    takeaway: 'auto- = Self / By itself (بيشتغل لوحده تلقائياً)',
    tip: 'تُستخدم دائماً مع العمليات التي لا تحتاج تدخلاً بشرياً.'
  },
  {
    affix: 'cyber-',
    type: 'Prefix',
    meaningEn: 'Relating to computers / internet',
    meaningAr: 'سيبراني / رقمي / متصل بالحواسيب',
    itExamples: [
      { word: 'Cybersecurity', translation: 'الأمن السيبراني', breakdown: 'cyber + security' },
      { word: 'Cyberspace', translation: 'الفضاء الرقمي والشبكي', breakdown: 'cyber + space' },
      { word: 'Cyberattack', translation: 'هجوم إلكتروني رقمي', breakdown: 'cyber + attack' }
    ],
    takeaway: 'cyber- = Digital / Computers (كل ما يخص عالم النت والحواسيب)',
    tip: 'تضاف للكلمات لتعطي صفة رقمية أو شبكية أمنية.'
  },
  {
    affix: 'micro-',
    type: 'Prefix',
    meaningEn: 'Extremely small',
    meaningAr: 'دقيق / فائق الصغر',
    itExamples: [
      { word: 'Microprocessor', translation: 'معالج دقيق', breakdown: 'micro + processor' },
      { word: 'Microchip', translation: 'شريحة إلكترونية دقيقة', breakdown: 'micro + chip' },
      { word: 'Microcontroller', translation: 'متحكم دقيق', breakdown: 'micro + controller' }
    ],
    takeaway: 'micro- = Extremely small (عتاد أو شرائح إلكترونية مصغرة)',
    tip: 'عكسها macro- (كبير أو شامل).'
  },
  {
    affix: 'multi-',
    type: 'Prefix',
    meaningEn: 'Many / Multiple',
    meaningAr: 'متعدد / أكثر من واحد',
    itExamples: [
      { word: 'Multimedia', translation: 'وسائط متعددة (صوت، فيديو، صور)', breakdown: 'multi + media' },
      { word: 'Multitasking', translation: 'تعدد المهام في وقت واحد', breakdown: 'multi + tasking' },
      { word: 'Multi-threaded', translation: 'متعدد خيوط المعالجة', breakdown: 'multi + threaded' }
    ],
    takeaway: 'multi- = Many (أكثر من عنصر أو مسار)',
    tip: 'توضح قدرة النظام على معالجة عدة أشياء معاً.'
  },
  {
    affix: 'tele-',
    type: 'Prefix',
    meaningEn: 'Distant / Far away',
    meaningAr: 'عن بُعد / مسافات بعيدة',
    itExamples: [
      { word: 'Telecommunication', translation: 'الاتصالات السلكية واللاسلكية عن بُعد', breakdown: 'tele + communication' },
      { word: 'Telemetry', translation: 'القياس والمراقبة عن بُعد', breakdown: 'tele + metry' },
      { word: 'Teleconference', translation: 'اجتماع مرئي عن بُعد', breakdown: 'tele + conference' }
    ],
    takeaway: 'tele- = Far / Distant (نقل البيانات عبر مسافات بعيدة)',
    tip: 'مرتبطة دائماً بمسافات الاتصال الخارجية.'
  },
  {
    affix: 're-',
    type: 'Prefix',
    meaningEn: 'Again / Back',
    meaningAr: 'إعادة / تكرار العملية',
    itExamples: [
      { word: 'Reboot', translation: 'إعادة إقلاع وتشغيل الجهاز', breakdown: 're + boot' },
      { word: 'Restore', translation: 'استعادة النسخة الاحتياطية', breakdown: 're + store' },
      { word: 'Reload', translation: 'إعادة تحميل الصفحة أو البيانات', breakdown: 're + load' }
    ],
    takeaway: 're- = Again (تكرار الفعل من جديد)',
    tip: 'تأتي دائماً قبل الأفعال للإشارة إلى تكرار الإجراء.'
  },
  {
    affix: 'de-',
    type: 'Prefix',
    meaningEn: 'Reverse / Remove',
    meaningAr: 'إلغاء / عكس العملية / فك',
    itExamples: [
      { word: 'Decryption', translation: 'فك التشفير (عكس التشفير)', breakdown: 'de + cryption' },
      { word: 'Debugging', translation: 'إزالة وتصحيح الأخطاء', breakdown: 'de + bugging' },
      { word: 'Decompress', translation: 'فك ضغط الملفات', breakdown: 'de + compress' }
    ],
    takeaway: 'de- = Reverse action (عكس الإجراء الأصلي)',
    tip: 'افتكر: Encryption تشفير -> Decryption فك التشفير.'
  }
];

export const masterSuffixesList: MasterAffix[] = [
  {
    affix: '-er / -or',
    type: 'Suffix',
    meaningEn: 'Person or device performing the action',
    meaningAr: 'اسم الفاعل أو الجهاز المنفذ للفعل',
    itExamples: [
      { word: 'Designer', translation: 'مصمم (الشخص الذي يصمم)', breakdown: 'design + er' },
      { word: 'Processor', translation: 'المعالج (الجهاز الذي يعالج)', breakdown: 'process + or' },
      { word: 'Router', translation: 'الموجه (جهاز توجيه البيانات)', breakdown: 'route + er' },
      { word: 'Developer', translation: 'مطور البرمجيات', breakdown: 'develop + er' }
    ],
    takeaway: '-er / -or = منفذ الفعل (شخص أو جهاز عتادي)',
    tip: 'تحول الفعل (Verb) إلى اسم فاعل أو اسم آلة (Noun).'
  },
  {
    affix: '-less',
    type: 'Suffix',
    meaningEn: 'Without / Lacking',
    meaningAr: 'بدون / خالي من / لاسلكي',
    itExamples: [
      { word: 'Wireless', translation: 'لاسلكي (بدون أسلاك)', breakdown: 'wire + less' },
      { word: 'Serverless', translation: 'حوسبة بدون خوادم مدارة', breakdown: 'server + less' },
      { word: 'Stateless', translation: 'بدون الاحتفاظ بالحالة السابقة', breakdown: 'state + less' }
    ],
    takeaway: '-less = Without (نفي وجود الشيء)',
    tip: 'تحول الاسم إلى صفة (Adjective) تفيد انعدام الخاصية.'
  },
  {
    affix: '-tion / -ation',
    type: 'Suffix',
    meaningEn: 'Action, process, or resulting state',
    meaningAr: 'عملية أو حدث ناتج (تحويل لاسم)',
    itExamples: [
      { word: 'Automation', translation: 'الأتمتة (عملية جعل الشيء تلقائياً)', breakdown: 'automate + ion' },
      { word: 'Protection', translation: 'الحماية (عملية الحفظ والدفاع)', breakdown: 'protect + ion' },
      { word: 'Encryption', translation: 'التشفير (عملية تكويد البيانات)', breakdown: 'encrypt + ion' },
      { word: 'Innovation', translation: 'الابتكار والريادة', breakdown: 'innovate + ion' }
    ],
    takeaway: '-tion = Action / Process (العملية أو الاسم المجرّد)',
    tip: 'تحول الفعل (Verb) إلى اسم العملية (Noun).'
  },
  {
    affix: '-ity / -ty',
    type: 'Suffix',
    meaningEn: 'State or quality of being',
    meaningAr: 'خاصية / جودة / حالة (تحويل لاسم جودة)',
    itExamples: [
      { word: 'Security', translation: 'الأمان والموثوقية', breakdown: 'secure + ity' },
      { word: 'Accuracy', translation: 'الدقة والصحة', breakdown: 'accurate + cy' },
      { word: 'Connectivity', translation: 'قابلية الاتصال بالشبكة', breakdown: 'connect + ivity' },
      { word: 'Scalability', translation: 'قابلية التوسع والزيادة', breakdown: 'scale + ability' }
    ],
    takeaway: '-ity = Quality / State (الاسم الدال على الحالة أو الجودة)',
    tip: 'تحول الصفة (Adjective) إلى اسم الجودة (Noun).'
  },
  {
    affix: '-able / -ible',
    type: 'Suffix',
    meaningEn: 'Capable of being / Worthy of',
    meaningAr: 'قابل لـ / يمكن إجراؤه (تحويل لصفة إمكانية)',
    itExamples: [
      { word: 'Scalable', translation: 'قابل للتوسع حسب الحمل', breakdown: 'scale + able' },
      { word: 'Accessible', translation: 'سهل الوصول والاستخدام', breakdown: 'access + ible' },
      { word: 'Compatible', translation: 'متوافق مع الأنظمة الأخرى', breakdown: 'compat + ible' }
    ],
    takeaway: '-able = Capable of (قابلية واستطاعة)',
    tip: 'تحول الفعل أو الاسم إلى صفة (Adjective).'
  },
  {
    affix: '-ly',
    type: 'Suffix',
    meaningEn: 'In a specified manner (Adverb)',
    meaningAr: 'بصورة كذا / بأسلوب (تحويل لظرف حال)',
    itExamples: [
      { word: 'Securely', translation: 'بأمان وحماية تامة', breakdown: 'secure + ly' },
      { word: 'Automatically', translation: 'بشكل تلقائي', breakdown: 'automatic + ally' },
      { word: 'Digitally', translation: 'رقمياً / عبر الوسائط الرقمية', breakdown: 'digital + ly' }
    ],
    takeaway: '-ly = In a manner (ظرف يصف طريقة حدوث الفعل)',
    tip: 'تحول الصفة (Adjective) إلى ظرف حال (Adverb).'
  }
];

export const prefixesRootsSuffixes: PrefixRootSuffix[] = [
  {
    id: 'p-1',
    item: 'inter-',
    type: 'Prefix',
    exampleWord: 'Internet',
    meaningEn: 'Between',
    meaningAr: 'بين / متبادل',
    simpleExplanation: 'ببساطة: البادئة (inter-) بتدخل على الكلمة وتدي معنى "بين" أو "علاقة متبادلة بين كذا حاجة". عشان كدة Internet معناها شبكة واصلة بين الحواسيب.',
    takeaway: 'inter- = Between (بين / متبادل).',
    watchOut: '⚠️ خد بالك: متلخبطش بين inter- (بين أطراف مختلفة) و intra- (داخلي في نفس الطرف).'
  },
  {
    id: 'p-2',
    item: 'auto-',
    type: 'Prefix',
    exampleWord: 'autopilot',
    meaningEn: 'Self',
    meaningAr: 'تلقائي / ذاتي',
    simpleExplanation: 'ببساطة: البادئة (auto-) بتعبر عن حاجة ذاتية بتشتغل لوحدها تلقائياً بدون تدخل يدوي.',
    takeaway: 'auto- = Self / Automatic (ذاتي / تلقائي).'
  },
  {
    id: 'p-3',
    item: '-er',
    type: 'Suffix',
    exampleWord: 'designer',
    meaningEn: 'A person',
    meaningAr: 'شخص يقوم بالفعل',
    simpleExplanation: 'ببساطة: اللاحقة (-er) بتتحط في آخر الفعل عشان تحوله لاسم فاعل (الشخص أو الأداة اللي بتعمل الفعل)، زي design (يصمم) -> designer (مصمم).',
    takeaway: '-er = A person who does the action (الشخص القائم بالفعل).'
  },
  {
    id: 'p-4',
    item: 'tech',
    type: 'Root',
    exampleWord: 'technology',
    meaningEn: 'Skill',
    meaningAr: 'مهارة / تقنية',
    simpleExplanation: 'ببساطة: الجذر اللغوي (tech) معناه في الأصل الحرفة أو المهارة أو التقنية المطبقة عملياً.',
    takeaway: 'tech = Skill (مهارة / فن تقني).'
  },
  {
    id: 'p-5',
    item: '-less',
    type: 'Suffix',
    exampleWord: 'wireless',
    meaningEn: 'Without',
    meaningAr: 'بدون / خالي من',
    simpleExplanation: 'ببساطة: اللاحقة (-less) بتعني نفي الشيء أو عدم وجوده، زي wire (سلك) -> wireless (لاسلكي / بدون أسلاك).',
    takeaway: '-less = Without (بدون / من غير).'
  }
];

export const wordFamilyTransformations: WordFamilyTransformation[] = [
  {
    id: 1,
    baseWord: 'Protect',
    basePos: 'Verb (فعل)',
    targetWord: 'protection',
    targetPos: 'Noun (اسم)',
    sentence: 'Data protection is a key part of cybersecurity.',
    blankSentence: 'Data _______ is a key part of cybersecurity. (Protect)',
    whyExplanation: 'ليه اتحولت؟ الجملة هنا محتاجة فاعل (Subject) كاسم في أول الجملة قبل الفعل المساعد is، فالاسم من Protect هو protection.',
    takeaway: 'Protect (فعل يحمي) -> Protection (اسم: حماية).'
  },
  {
    id: 2,
    baseWord: 'Automate',
    basePos: 'Verb (فعل)',
    targetWord: 'automation',
    targetPos: 'Noun (اسم)',
    sentence: 'Designed for automation of repetitive tasks.',
    blankSentence: 'Designed for _______ of repetitive tasks. (Automate)',
    whyExplanation: 'ليه اتحولت؟ بعد حرف الجر for بنحتاج اسم (Noun)، فالاسم من Automate هو automation بإضافة اللاحقة ion.',
    takeaway: 'Automate (فعل يؤتمت) -> Automation (اسم: أتمتة).'
  },
  {
    id: 3,
    baseWord: 'Accurate',
    basePos: 'Adjective (صفة)',
    targetWord: 'accuracy',
    targetPos: 'Noun (اسم)',
    sentence: 'Need accuracy when interpreting datasets.',
    blankSentence: 'Need _______ when interpreting datasets. (Accurate)',
    whyExplanation: 'ليه اتحولت؟ بعد فعل Need بنحتاج مفعول به على هيئة اسم (Noun)، فالاسم من الصفة Accurate هو accuracy.',
    takeaway: 'Accurate (صفة دقيق) -> Accuracy (اسم: دقة).'
  },
  {
    id: 4,
    baseWord: 'Transparent',
    basePos: 'Adjective (صفة)',
    targetWord: 'transparency',
    targetPos: 'Noun (اسم)',
    sentence: 'Promotes transparency in decision-making.',
    blankSentence: 'Promotes _______ in decision-making. (Transparent)',
    whyExplanation: 'ليه اتحولت؟ الفعل Promotes (يعزز) بيحتاج مفعول به اسم (Noun)، فالاسم من Transparent هو transparency.',
    takeaway: 'Transparent (صفة شفاف) -> Transparency (اسم: شفافية).'
  },
  {
    id: 5,
    baseWord: 'Monitor',
    basePos: 'Verb (فعل)',
    targetWord: 'monitoring',
    targetPos: 'Noun (Gerund / اسم)',
    sentence: 'Requires constant monitoring of network activity.',
    blankSentence: 'Requires constant _______ of network activity. (Monitor)',
    whyExplanation: 'ليه اتحولت؟ كلمة constant هنا صفة (Adjective)، والصفة لازم ييجي بعدها اسم موصوف (Noun)، فالاسم هو monitoring.',
    takeaway: 'Monitor (فعل يراقب) -> Monitoring (اسم: مراقبة مستمرة).'
  },
  {
    id: 6,
    baseWord: 'Connect',
    basePos: 'Verb (فعل)',
    targetWord: 'connected',
    targetPos: 'Adjective (صفة)',
    sentence: 'The Internet makes people more connected.',
    blankSentence: 'The Internet makes people more _______. (Connect)',
    whyExplanation: 'ليه اتحولت؟ بعد more بنحتاج صفة (Adjective) لوصف حال الناس، فالصفة هي connected (متصلين / مترابطين).',
    takeaway: 'Connect (فعل يربط) -> Connected (صفة: متصلين/مترابطين).'
  },
  {
    id: 7,
    baseWord: 'Innovate',
    basePos: 'Verb (فعل)',
    targetWord: 'innovations',
    targetPos: 'Noun (اسم جمع)',
    sentence: 'Artificial Intelligence is one of the biggest innovations.',
    blankSentence: 'Artificial Intelligence is one of the biggest _______. (Innovate)',
    whyExplanation: 'ليه اتحولت؟ بعد one of the biggest بنحتاج اسم جمع (Plural Noun)، فالاسم الجمع هو innovations (ابتكارات).',
    takeaway: 'Innovate (فعل يبتكر) -> Innovations (اسم جمع: ابتكارات).'
  },
  {
    id: 8,
    baseWord: 'Process',
    basePos: 'Verb (فعل)',
    targetWord: 'process',
    targetPos: 'Verb (Infinitive / مصدر)',
    sentence: 'Computers help us to process information quickly.',
    blankSentence: 'Computers help us to _______ information quickly. (Process)',
    whyExplanation: 'ليه فضلت زي ما هي؟ بعد حرف الجر to هنا (help us to...) بنحتاج الفعل في المصدر المجرد (Infinitive Verb)، فيفضل process.',
    takeaway: 'To + process (مصدر: يعالج البيانات).'
  }
];

// ----------------------------------------------------
// 4. GRAMMAR PRACTICE (50 Questions with Explanations)
// ----------------------------------------------------
export const grammarQuestions: GrammarQuestion[] = [
  {
    id: 1,
    question: 'She _______ to school every day.',
    options: [
      { label: 'a', text: 'go' },
      { label: 'b', text: 'going' },
      { label: 'c', text: 'gone' },
      { label: 'd', text: 'goes' }
    ],
    correctAnswer: 'd',
    category: 'Present Simple',
    whyExplanation: 'الفاعل مفرد (She) مع وجود عادة متكررة وظرف دال (every day) -> بنضيف es للفعل go ليكون goes.',
    watchOut: 'مع She أو He أو It بنضيف s أو es للفعل.',
    takeaway: 'She + goes (Present Simple مع المفرد).'
  },
  {
    id: 2,
    question: 'They _______ football now.',
    options: [
      { label: 'a', text: 'play' },
      { label: 'b', text: 'are playing' },
      { label: 'c', text: 'played' },
      { label: 'd', text: 'plays' }
    ],
    correctAnswer: 'b',
    category: 'Present Continuous',
    whyExplanation: 'وجود كلمة now بتدل على المضارع المستمر، والفاعل جمع (They) فيأخذ are + verb-ing -> are playing.',
    takeaway: 'They + are playing (Present Continuous).'
  },
  {
    id: 3,
    question: 'I _______ already finished my homework.',
    options: [
      { label: 'a', text: 'has' },
      { label: 'b', text: 'am' },
      { label: 'c', text: 'have' },
      { label: 'd', text: 'was' }
    ],
    correctAnswer: 'c',
    category: 'Present Perfect',
    whyExplanation: 'وجود already مع التصريف الثالث finished يدل على المضارع التام، والضمير I يأخذ have.',
    takeaway: 'I + have + already + V3.'
  },
  {
    id: 4,
    question: 'He _______ not like coffee.',
    options: [
      { label: 'a', text: 'do' },
      { label: 'b', text: 'does' },
      { label: 'c', text: 'is' },
      { label: 'd', text: 'are' }
    ],
    correctAnswer: 'b',
    category: 'Present Simple Negation',
    whyExplanation: 'لنفي المضارع البسيط مع الفاعل المفرد (He) نستخدم does not ويليها المصدر like.',
    takeaway: 'He + does not + like.'
  },
  {
    id: 5,
    question: 'We _______ for the exam at the moment.',
    options: [
      { label: 'a', text: 'study' },
      { label: 'b', text: 'studied' },
      { label: 'c', text: 'is studying' },
      { label: 'd', text: 'are studying' }
    ],
    correctAnswer: 'd',
    category: 'Present Continuous',
    whyExplanation: 'وجود at the moment يدل على المضارع المستمر، والفاعل جمع (We) فيأخذ are studying.',
    takeaway: 'We + are studying at the moment.'
  },
  {
    id: 6,
    question: 'She _______ lived here since 2020.',
    options: [
      { label: 'a', text: 'have' },
      { label: 'b', text: 'has' },
      { label: 'c', text: 'is' },
      { label: 'd', text: 'was' }
    ],
    correctAnswer: 'b',
    category: 'Present Perfect',
    whyExplanation: 'وجود since + سنة مع التصريف الثالث lived يدل على المضارع التام، والفاعل المفرد (She) يأخذ has.',
    takeaway: 'She + has lived since...'
  },
  {
    id: 7,
    question: 'They _______ dinner every night at 8.',
    options: [
      { label: 'a', text: 'eats' },
      { label: 'b', text: 'eat' },
      { label: 'c', text: 'eating' },
      { label: 'd', text: 'ate' }
    ],
    correctAnswer: 'b',
    category: 'Present Simple',
    whyExplanation: 'عادة متكررة (every night) مع فاعل جمع (They) -> الفعل يظل في المصدر eat.',
    takeaway: 'They + eat (مصدر مع الجمع).'
  },
  {
    id: 8,
    question: 'I _______ working on the project now.',
    options: [
      { label: 'a', text: 'is' },
      { label: 'b', text: 'am' },
      { label: 'c', text: 'are' },
      { label: 'd', text: 'be' }
    ],
    correctAnswer: 'b',
    category: 'Present Continuous',
    whyExplanation: 'الضمير I يأخذ فعل المساعد am مع working في المضارع المستمر.',
    takeaway: 'I am working.'
  },
  {
    id: 9,
    question: 'He _______ to Cairo yesterday.',
    options: [
      { label: 'a', text: 'go' },
      { label: 'b', text: 'goes' },
      { label: 'c', text: 'going' },
      { label: 'd', text: 'went' }
    ],
    correctAnswer: 'd',
    category: 'Past Simple',
    whyExplanation: 'وجود كلمة yesterday تدل على الماضي البسيط، والتصريف الثاني للماضي الشاذ من go هو went.',
    takeaway: 'Yesterday -> went (V2).'
  },
  {
    id: 10,
    question: 'They _______ when I called them.',
    options: [
      { label: 'a', text: 'sleep' },
      { label: 'b', text: 'were sleeping' },
      { label: 'c', text: 'slept' },
      { label: 'd', text: 'are sleeping' }
    ],
    correctAnswer: 'b',
    category: 'Past Continuous',
    whyExplanation: 'حدث مستمر طويل قطعه حدث ماضٍ بسيط (when I called) مع فاعل جمع (They) -> were sleeping.',
    takeaway: 'They were sleeping when I called.'
  },
  {
    id: 11,
    question: 'She _______ a letter last night.',
    options: [
      { label: 'a', text: 'write' },
      { label: 'b', text: 'writes' },
      { label: 'c', text: 'wrote' },
      { label: 'd', text: 'writing' }
    ],
    correctAnswer: 'c',
    category: 'Past Simple',
    whyExplanation: 'وجود last night يدل على الماضي البسيط، والتصريف الثاني الشاذ للفعل write هو wrote.',
    takeaway: 'Last night -> wrote.'
  },
  {
    id: 12,
    question: 'I _______ TV when the lights went out.',
    options: [
      { label: 'a', text: 'watch' },
      { label: 'b', text: 'was watching' },
      { label: 'c', text: 'watched' },
      { label: 'd', text: 'am watching' }
    ],
    correctAnswer: 'b',
    category: 'Past Continuous',
    whyExplanation: 'حدث مستمر في الماضي قطعه انقطاع النور، والضمير I يأخذ was watching.',
    takeaway: 'I was watching when...'
  },
  {
    id: 13,
    question: 'We _______ the match yesterday.',
    options: [
      { label: 'a', text: 'win' },
      { label: 'b', text: 'wins' },
      { label: 'c', text: 'won' },
      { label: 'd', text: 'winning' }
    ],
    correctAnswer: 'c',
    category: 'Past Simple',
    whyExplanation: 'وجود yesterday يدل على الماضي البسيط، والتصريف الثاني للفعل win هو won.',
    takeaway: 'Yesterday -> won.'
  },
  {
    id: 14,
    question: 'He _______ working when I arrived.',
    options: [
      { label: 'a', text: 'is' },
      { label: 'b', text: 'was' },
      { label: 'c', text: 'were' },
      { label: 'd', text: 'are' }
    ],
    correctAnswer: 'b',
    category: 'Past Continuous',
    whyExplanation: 'الجملة ماضي مستمر مع فاعل مفرد (He) فيأخذ was working.',
    takeaway: 'He was working.'
  },
  {
    id: 15,
    question: 'The book is _______ the table.',
    options: [
      { label: 'a', text: 'on' },
      { label: 'b', text: 'in' },
      { label: 'c', text: 'at' },
      { label: 'd', text: 'to' }
    ],
    correctAnswer: 'a',
    category: 'Prepositions',
    whyExplanation: 'حرف الجر on يستخدم لملامسة الأسطح (على الطاولة -> on the table).',
    takeaway: 'On the table (على السطح).'
  },
  {
    id: 16,
    question: 'She is good _______ math.',
    options: [
      { label: 'a', text: 'in' },
      { label: 'b', text: 'at' },
      { label: 'c', text: 'on' },
      { label: 'd', text: 'with' }
    ],
    correctAnswer: 'b',
    category: 'Prepositions',
    whyExplanation: 'التعبير القياسي للإجادة والبراعة في مادة أو مهارة هو good at.',
    takeaway: 'Good at math (ماهر في).'
  },
  {
    id: 17,
    question: 'We arrived _______ school early.',
    options: [
      { label: 'a', text: 'to' },
      { label: 'b', text: 'at' },
      { label: 'c', text: 'in' },
      { label: 'd', text: 'on' }
    ],
    correctAnswer: 'b',
    category: 'Prepositions',
    whyExplanation: 'فعل arrive يأخذ at عند الوصول إلى مكان محدد ونقطة مثل المدرسة أو المطار.',
    takeaway: 'Arrived at school.'
  },
  {
    id: 18,
    question: 'He lives _______ Cairo.',
    options: [
      { label: 'a', text: 'at' },
      { label: 'b', text: 'in' },
      { label: 'c', text: 'on' },
      { label: 'd', text: 'to' }
    ],
    correctAnswer: 'b',
    category: 'Prepositions',
    whyExplanation: 'المدن الكبيرة والدول تأخذ دائماً حرف الجر in (in Cairo).',
    takeaway: 'In + المدن والدول.'
  },
  {
    id: 19,
    question: 'The meeting is _______ Monday.',
    options: [
      { label: 'a', text: 'at' },
      { label: 'b', text: 'in' },
      { label: 'c', text: 'on' },
      { label: 'd', text: 'by' }
    ],
    correctAnswer: 'c',
    category: 'Prepositions',
    whyExplanation: 'أيام الأسبوع تأخذ دائماً حرف الجر on (on Monday).',
    takeaway: 'On + أيام الأسبوع.'
  },
  {
    id: 20,
    question: 'She is a _______ student.',
    options: [
      { label: 'a', text: 'quickly' },
      { label: 'b', text: 'quick' },
      { label: 'c', text: 'quicker' },
      { label: 'd', text: 'quickest' }
    ],
    correctAnswer: 'b',
    category: 'Adjectives & Adverbs',
    whyExplanation: 'قبل الاسم student نحتاج إلى صفة عادية (Adjective) لوصف الطالبة، والصفة هي quick.',
    takeaway: 'A quick student (صفة + اسم).'
  },
  {
    id: 21,
    question: 'He runs _______ in the race.',
    options: [
      { label: 'a', text: 'fast' },
      { label: 'b', text: 'fastly' },
      { label: 'c', text: 'faster' },
      { label: 'd', text: 'fastest' }
    ],
    correctAnswer: 'a',
    category: 'Adjectives & Adverbs',
    whyExplanation: 'كلمة fast صفة وحال في نفس الوقت (لا توجد كلمة fastly في الإنجليزية)، وهنا تصف الفعل runs.',
    takeaway: 'Runs fast (حال).'
  },
  {
    id: 22,
    question: 'This is the _______ book I have read.',
    options: [
      { label: 'a', text: 'good' },
      { label: 'b', text: 'better' },
      { label: 'c', text: 'best' },
      { label: 'd', text: 'goodest' }
    ],
    correctAnswer: 'c',
    category: 'Superlatives',
    whyExplanation: 'وجود the مع صيغة التفضيل العليا للصفة الشاذة good يحولها إلى the best.',
    takeaway: 'The best (صيغة تفضيل عليا).'
  },
  {
    id: 23,
    question: 'They speak English _______.',
    options: [
      { label: 'a', text: 'good' },
      { label: 'b', text: 'goodly' },
      { label: 'c', text: 'better' },
      { label: 'd', text: 'well' }
    ],
    correctAnswer: 'd',
    category: 'Adjectives & Adverbs',
    whyExplanation: 'لوصف طريقة التحدث (الفعل speak) نحتاج إلى حال (Adverb)، والحال من good هو well.',
    takeaway: 'Speak English well.'
  },
  {
    id: 24,
    question: 'It is a _______ day today.',
    options: [
      { label: 'a', text: 'beautifully' },
      { label: 'b', text: 'beautiful' },
      { label: 'c', text: 'beauty' },
      { label: 'd', text: 'beautify' }
    ],
    correctAnswer: 'b',
    category: 'Adjectives',
    whyExplanation: 'قبل الاسم day نحتاج صفة (Adjective) لوصف اليوم، والصفة هي beautiful.',
    takeaway: 'A beautiful day.'
  },
  {
    id: 25,
    question: '_______ is my friend Ahmed.',
    options: [
      { label: 'a', text: 'This' },
      { label: 'b', text: 'These' },
      { label: 'c', text: 'Those' },
      { label: 'd', text: 'They' }
    ],
    correctAnswer: 'a',
    category: 'Demonstrative Pronouns',
    whyExplanation: 'للإشارة إلى مفرد قريب مع فعل مفرد is نستخدم اسم الإشارة This.',
    takeaway: 'This is + مفرد.'
  },
  {
    id: 26,
    question: 'She _______ a new car.',
    options: [
      { label: 'a', text: 'have' },
      { label: 'b', text: 'is' },
      { label: 'c', text: 'has' },
      { label: 'd', text: 'are' }
    ],
    correctAnswer: 'c',
    category: 'Verb to Have',
    whyExplanation: 'مع الفاعل المفرد (She) للتعبير عن الملكية نستخدم has.',
    takeaway: 'She has a new car.'
  },
  {
    id: 27,
    question: 'I _______ my homework yesterday.',
    options: [
      { label: 'a', text: 'do' },
      { label: 'b', text: 'does' },
      { label: 'c', text: 'did' },
      { label: 'd', text: 'doing' }
    ],
    correctAnswer: 'c',
    category: 'Past Simple',
    whyExplanation: 'وجود yesterday يدل على الماضي البسيط، والتصريف الثاني للفعل do هو did.',
    takeaway: 'Yesterday -> did.'
  },
  {
    id: 28,
    question: 'They _______ to school every day.',
    options: [
      { label: 'a', text: 'go' },
      { label: 'b', text: 'goes' },
      { label: 'c', text: 'going' },
      { label: 'd', text: 'went' }
    ],
    correctAnswer: 'a',
    category: 'Present Simple',
    whyExplanation: 'عادة متكررة (every day) مع فاعل جمع (They) -> الفعل في المصدر go.',
    takeaway: 'They go.'
  },
  {
    id: 29,
    question: '_______ you like tea?',
    options: [
      { label: 'a', text: 'Does' },
      { label: 'b', text: 'Do' },
      { label: 'c', text: 'Are' },
      { label: 'd', text: 'Is' }
    ],
    correctAnswer: 'b',
    category: 'Questions Formation',
    whyExplanation: 'لتكوين سؤال مضارع بسيط مع الضمير you وفعل رئيسي في المصدر like، نستخدم فعل المساعد Do.',
    takeaway: 'Do you like...?'
  },
  {
    id: 30,
    question: 'I stayed home _______ I was sick.',
    options: [
      { label: 'a', text: 'so' },
      { label: 'b', text: 'because' },
      { label: 'c', text: 'but' },
      { label: 'd', text: 'and' }
    ],
    correctAnswer: 'b',
    category: 'Conjunctions',
    whyExplanation: 'لبيان السبب وراء البقاء في المنزل (كنت مريضاً) نستخدم رابط السببية because.',
    takeaway: 'Because + السبب.'
  },
  {
    id: 31,
    question: 'This is the place _______ I was born.',
    options: [
      { label: 'a', text: 'when' },
      { label: 'b', text: 'where' },
      { label: 'c', text: 'which' },
      { label: 'd', text: 'who' }
    ],
    correctAnswer: 'b',
    category: 'Relative Pronouns',
    whyExplanation: 'للإشارة إلى المكان (the place) نستخدم ضمير الوصل where.',
    takeaway: 'The place where (للمكان).'
  },
  {
    id: 32,
    question: 'He didn\'t come _______ he was busy.',
    options: [
      { label: 'a', text: 'so' },
      { label: 'b', text: 'because' },
      { label: 'c', text: 'although' },
      { label: 'd', text: 'but' }
    ],
    correctAnswer: 'b',
    category: 'Conjunctions',
    whyExplanation: 'بيان سبب عدم حضوره هو انشغاله، فالرابط السببي الصحيح هو because.',
    takeaway: 'Because he was busy.'
  },
  {
    id: 33,
    question: 'I know the man _______ helped us.',
    options: [
      { label: 'a', text: 'which' },
      { label: 'b', text: 'who' },
      { label: 'c', text: 'where' },
      { label: 'd', text: 'when' }
    ],
    correctAnswer: 'b',
    category: 'Relative Pronouns',
    whyExplanation: 'للإشارة إلى الفاعل العاقل (the man) نستخدم ضمير الوصل who.',
    takeaway: 'The man who (للعاقل).'
  },
  {
    id: 34,
    question: 'She went home _______ she finished work.',
    options: [
      { label: 'a', text: 'before' },
      { label: 'b', text: 'while' },
      { label: 'c', text: 'after' },
      { label: 'd', text: 'during' }
    ],
    correctAnswer: 'c',
    category: 'Time Conjunctions',
    whyExplanation: 'المعنى المنطقي للترتيب الزمني: ذهبت إلى البيت بعد أن انتهت من العمل -> after.',
    takeaway: 'After she finished work.'
  },
  {
    id: 35,
    question: 'There _______ many students in the class.',
    options: [
      { label: 'a', text: 'is' },
      { label: 'b', text: 'was' },
      { label: 'c', text: 'are' },
      { label: 'd', text: 'be' }
    ],
    correctAnswer: 'c',
    category: 'There is / There are',
    whyExplanation: 'الاسم الذي يلي الفراغ اسم جمع (many students) في المضارع، فيأخذ There are.',
    takeaway: 'There are + اسم جمع.'
  },
  {
    id: 36,
    question: 'I have _______ finished my project.',
    options: [
      { label: 'a', text: 'yet' },
      { label: 'b', text: 'ever' },
      { label: 'c', text: 'already' },
      { label: 'd', text: 'never' }
    ],
    correctAnswer: 'c',
    category: 'Present Perfect Adverbs',
    whyExplanation: 'في الجملة المثبتة بين have والتصريف الثالث finished نستخدم already للدلالة على تمام الفعل مسبقاً.',
    takeaway: 'Have already finished.'
  },
  {
    id: 37,
    question: 'He _______ to music every evening.',
    options: [
      { label: 'a', text: 'listen' },
      { label: 'b', text: 'listens' },
      { label: 'c', text: 'listening' },
      { label: 'd', text: 'listened' }
    ],
    correctAnswer: 'b',
    category: 'Present Simple',
    whyExplanation: 'عادة متكررة (every evening) مع فاعل مفرد (He) -> نضيف s للفعل: listens.',
    takeaway: 'He listens.'
  },
  {
    id: 38,
    question: 'We _______ playing football now.',
    options: [
      { label: 'a', text: 'is' },
      { label: 'b', text: 'are' },
      { label: 'c', text: 'was' },
      { label: 'd', text: 'be' }
    ],
    correctAnswer: 'b',
    category: 'Present Continuous',
    whyExplanation: 'الفاعل جمع (We) مع الفعل المنتهي بـ ing وكلمة now يأخذ are.',
    takeaway: 'We are playing.'
  },
  {
    id: 39,
    question: 'She _______ not come yesterday.',
    options: [
      { label: 'a', text: 'does' },
      { label: 'b', text: 'do' },
      { label: 'c', text: 'did' },
      { label: 'd', text: 'is' }
    ],
    correctAnswer: 'c',
    category: 'Past Simple Negation',
    whyExplanation: 'لنفي الجملة في الماضي لوجود كلمة yesterday نستخدم فعل المساعد did not + المصدر come.',
    takeaway: 'Did not come yesterday.'
  },
  {
    id: 40,
    question: 'They have lived here _______ five years.',
    options: [
      { label: 'a', text: 'for' },
      { label: 'b', text: 'since' },
      { label: 'c', text: 'in' },
      { label: 'd', text: 'at' }
    ],
    correctAnswer: 'a',
    category: 'Present Perfect Prepositions',
    whyExplanation: 'قبل المدة الزمنية المحسوبة والمجملة (five years) نستخدم حرف الجر for.',
    takeaway: 'For + مدة محسوبة (for 5 years).'
  },
  {
    id: 41,
    question: 'I _______ seen that movie before.',
    options: [
      { label: 'a', text: 'has' },
      { label: 'b', text: 'am' },
      { label: 'c', text: 'have' },
      { label: 'd', text: 'was' }
    ],
    correctAnswer: 'c',
    category: 'Present Perfect',
    whyExplanation: 'مع التصريف الثالث seen والضمير I في زمن المضارع التام نستخدم have.',
    takeaway: 'I have seen.'
  },
  {
    id: 42,
    question: 'He was reading when I _______.',
    options: [
      { label: 'a', text: 'come' },
      { label: 'b', text: 'came' },
      { label: 'c', text: 'coming' },
      { label: 'd', text: 'comes' }
    ],
    correctAnswer: 'b',
    category: 'Past Simple with When',
    whyExplanation: 'بعد When يأتي الحدث القاطع في الماضي البسيط (التصريف الثاني جاء -> came).',
    takeaway: 'When + ماضي بسيط (came).'
  },
  {
    id: 43,
    question: 'She _______ English very well.',
    options: [
      { label: 'a', text: 'speak' },
      { label: 'b', text: 'speaks' },
      { label: 'c', text: 'speaking' },
      { label: 'd', text: 'spoke' }
    ],
    correctAnswer: 'b',
    category: 'Present Simple',
    whyExplanation: 'حقيقة وقدرة دائمة في المضارع مع فاعل مفرد (She) -> نضيف s للفعل: speaks.',
    takeaway: 'She speaks.'
  },
  {
    id: 44,
    question: 'The train _______ at 6 pm yesterday.',
    options: [
      { label: 'a', text: 'arrive' },
      { label: 'b', text: 'arrives' },
      { label: 'c', text: 'arrived' },
      { label: 'd', text: 'arriving' }
    ],
    correctAnswer: 'c',
    category: 'Past Simple',
    whyExplanation: 'وجود كلمة yesterday يحدد الحدث في الماضي البسيط -> arrived.',
    takeaway: 'Yesterday -> arrived.'
  },
  {
    id: 45,
    question: 'They _______ dinner now.',
    options: [
      { label: 'a', text: 'eat' },
      { label: 'b', text: 'ate' },
      { label: 'c', text: 'are eating' },
      { label: 'd', text: 'eats' }
    ],
    correctAnswer: 'c',
    category: 'Present Continuous',
    whyExplanation: 'وجود كلمة now مع فاعل جمع (They) يستلزم مضارع مستمر: are eating.',
    takeaway: 'They are eating now.'
  },
  {
    id: 46,
    question: 'He is the boy _______ helped me.',
    options: [
      { label: 'a', text: 'which' },
      { label: 'b', text: 'where' },
      { label: 'c', text: 'who' },
      { label: 'd', text: 'when' }
    ],
    correctAnswer: 'c',
    category: 'Relative Pronouns',
    whyExplanation: 'للإشارة إلى الفاعل العاقل (the boy) نستخدم ضمير الوصل who.',
    takeaway: 'The boy who helped me.'
  },
  {
    id: 47,
    question: 'I _______ never been to London.',
    options: [
      { label: 'a', text: 'has' },
      { label: 'b', text: 'am' },
      { label: 'c', text: 'have' },
      { label: 'd', text: 'was' }
    ],
    correctAnswer: 'c',
    category: 'Present Perfect',
    whyExplanation: 'الضمير I يأخذ have في المضارع التام مع never + التصريف الثالث been.',
    takeaway: 'I have never been.'
  },
  {
    id: 48,
    question: 'She _______ watching TV at 8 pm.',
    options: [
      { label: 'a', text: 'is' },
      { label: 'b', text: 'was' },
      { label: 'c', text: 'were' },
      { label: 'd', text: 'are' }
    ],
    correctAnswer: 'b',
    category: 'Past Continuous',
    whyExplanation: 'تحديد وقت ماضٍ محدد مع فاعل مفرد (She) يستلزم استخدام was watching.',
    takeaway: 'She was watching at 8 pm.'
  },
  {
    id: 49,
    question: 'We _______ finished our work.',
    options: [
      { label: 'a', text: 'has' },
      { label: 'b', text: 'is' },
      { label: 'c', text: 'have' },
      { label: 'd', text: 'are' }
    ],
    correctAnswer: 'c',
    category: 'Present Perfect',
    whyExplanation: 'الفاعل جمع (We) يأخذ have مع التصريف الثالث finished للدلالة على تمام العمل.',
    takeaway: 'We have finished.'
  },
  {
    id: 50,
    question: 'They _______ to school every day.',
    options: [
      { label: 'a', text: 'go' },
      { label: 'b', text: 'goes' },
      { label: 'c', text: 'going' },
      { label: 'd', text: 'gone' }
    ],
    correctAnswer: 'a',
    category: 'Present Simple',
    whyExplanation: 'عادة يومية (every day) مع فاعل جمع (They) -> الفعل في المصدر go.',
    takeaway: 'They go every day.'
  }
];

// ----------------------------------------------------
// 5. READING PASSAGES & ESP (Part 5)
// ----------------------------------------------------
export const readingPassages: ReadingPassage[] = [
  {
    id: 'passage-1',
    title: 'The Role of Computers in Daily Life',
    titleAr: 'القطعة الأولى: دور الحاسوب في الحياة اليومية',
    passageText: `Computers are an important part of modern life. They help people work, study, and communicate. In offices, computers store data, send emails, and create reports. At schools and universities, students use computers for online learning, research, and projects. At home, people use computers to shop, watch videos, and talk with friends. Computers can also control machines, cars, and smart devices.

Every computer system includes hardware and software. Hardware is the physical part that you can touch, such as the screen or keyboard, while software gives instructions to the hardware. Today, computers are smaller, faster, and connected through the Internet. Because of this, IT skills are now essential for almost every job in the world.`,
    sections: [
      {
        sectionId: 'sec-a',
        sectionTitle: 'Section A: Reading Comprehension MCQ (5 Questions)',
        questions: [
          {
            id: 1,
            question: 'What do computers help people do?',
            options: [
              { label: 'a', text: 'Sleep' },
              { label: 'b', text: 'Communicate' },
              { label: 'c', text: 'Cook' },
              { label: 'd', text: 'Drive only' }
            ],
            correctAnswer: 'b',
            type: 'mcq',
            whyExplanation: 'النص يذكر صراحة في السطر الأول: "They help people work, study, and communicate".'
          },
          {
            id: 2,
            question: 'What are the two main parts of a computer?',
            options: [
              { label: 'a', text: 'Screen & Mouse' },
              { label: 'b', text: 'Hardware & Software' },
              { label: 'c', text: 'Internet & Email' },
              { label: 'd', text: 'Keyboard & CPU' }
            ],
            correctAnswer: 'b',
            type: 'mcq',
            whyExplanation: 'النص يوضح في الفقرة الثانية: "Every computer system includes hardware and software".'
          },
          {
            id: 3,
            question: 'What is software?',
            options: [
              { label: 'a', text: 'Physical parts' },
              { label: 'b', text: 'The screen and keyboard' },
              { label: 'c', text: 'Instructions and programs' },
              { label: 'd', text: 'The computer case' }
            ],
            correctAnswer: 'c',
            type: 'mcq',
            whyExplanation: 'النص يذكر: "software gives instructions to the hardware" أي التعليمات والبرمجيات.'
          },
          {
            id: 4,
            question: 'What can students use computers for?',
            options: [
              { label: 'a', text: 'Repairing cars' },
              { label: 'b', text: 'Online learning' },
              { label: 'c', text: 'Building houses' },
              { label: 'd', text: 'Cooking meals' }
            ],
            correctAnswer: 'b',
            type: 'mcq',
            whyExplanation: 'النص يذكر: "students use computers for online learning, research, and projects".'
          },
          {
            id: 5,
            question: 'What connects computers together?',
            options: [
              { label: 'a', text: 'Software only' },
              { label: 'b', text: 'Internet' },
              { label: 'c', text: 'Printers' },
              { label: 'd', text: 'Monitors' }
            ],
            correctAnswer: 'b',
            type: 'mcq',
            whyExplanation: 'النص يذكر: "connected through the Internet".'
          }
        ]
      },
      {
        sectionId: 'sec-b',
        sectionTitle: 'Section B: True / False Statements (5 Questions)',
        questions: [
          {
            id: 6,
            question: 'Computers are used only in schools.',
            correctAnswer: 'False',
            type: 'true_false',
            whyExplanation: 'خطأ (False) لأن الكمبيوتر يُستخدم في المكاتب والمنازل والمصانع وليس في المدارس فقط.'
          },
          {
            id: 7,
            question: 'Hardware is the part of a computer you can touch.',
            correctAnswer: 'True',
            type: 'true_false',
            whyExplanation: 'صحيح (True)؛ النص يذكر: "Hardware is the physical part that you can touch".'
          },
          {
            id: 8,
            question: 'Software gives instructions to hardware.',
            correctAnswer: 'True',
            type: 'true_false',
            whyExplanation: 'صحيح (True)؛ النص يذكر: "software gives instructions to the hardware".'
          },
          {
            id: 9,
            question: 'The Internet connects many computers worldwide.',
            correctAnswer: 'True',
            type: 'true_false',
            whyExplanation: 'صحيح (True)؛ الإنترنت يربط الحواسيب على مستوى العالم.'
          },
          {
            id: 10,
            question: 'IT skills are not needed in today\'s jobs.',
            correctAnswer: 'False',
            type: 'true_false',
            whyExplanation: 'خطأ (False)؛ النص يختم بأن "IT skills are now essential for almost every job".'
          }
        ]
      },
      {
        sectionId: 'sec-c',
        sectionTitle: 'Section C: IT Terminology MCQ (5 Questions)',
        questions: [
          {
            id: 11,
            question: 'The CPU is the computer\'s _______',
            options: [
              { label: 'a', text: 'Memory' },
              { label: 'b', text: 'Brain' },
              { label: 'c', text: 'Power' },
              { label: 'd', text: 'Screen' }
            ],
            correctAnswer: 'b',
            type: 'mcq',
            whyExplanation: 'المعالج CPU يُعرف تقليدياً وتطبيقياً بعقل الحاسوب (Brain) الذي يدير كافة المعالجات.'
          },
          {
            id: 12,
            question: 'A printer is an _______',
            options: [
              { label: 'a', text: 'Input device' },
              { label: 'b', text: 'Output device' },
              { label: 'c', text: 'Storage device' },
              { label: 'd', text: 'Software' }
            ],
            correctAnswer: 'b',
            type: 'mcq',
            whyExplanation: 'الطابعة تقوم بإخراج البيانات على الورق فهي وحدة إخراج (Output device).'
          },
          {
            id: 13,
            question: 'The keyboard is used to _______',
            options: [
              { label: 'a', text: 'Display images' },
              { label: 'b', text: 'Print pages' },
              { label: 'c', text: 'Input data' },
              { label: 'd', text: 'Store files' }
            ],
            correctAnswer: 'c',
            type: 'mcq',
            whyExplanation: 'لوحة المفاتيح وحدة إدخال تستخدم لإدخال البيانات والنصوص (Input data).'
          },
          {
            id: 14,
            question: 'The monitor shows text and images; it is an _______',
            options: [
              { label: 'a', text: 'Input device' },
              { label: 'b', text: 'Processing unit' },
              { label: 'c', text: 'Output device' },
              { label: 'd', text: 'Storage device' }
            ],
            correctAnswer: 'c',
            type: 'mcq',
            whyExplanation: 'الشاشة تعرض النصوص والصور للمستخدم فهي وحدة إخراج (Output device).'
          },
          {
            id: 15,
            question: 'RAM stores data _______',
            options: [
              { label: 'a', text: 'Temporarily' },
              { label: 'b', text: 'Permanently' },
              { label: 'c', text: 'On paper' },
              { label: 'd', text: 'Forever' }
            ],
            correctAnswer: 'a',
            type: 'mcq',
            whyExplanation: 'الرام RAM ذاكرة عشوائية مؤقتة تخزن البيانات بشكل مؤقت (Temporarily).'
          }
        ]
      }
    ]
  },
  {
    id: 'passage-2',
    title: 'The Future of IT: AI and Cybersecurity',
    titleAr: 'القطعة الثانية: مستقبل تكنولوجيا المعلومات (الذكاء الاصطناعي والأمن السيبراني)',
    passageText: `Artificial Intelligence (AI) and cybersecurity are shaping the future of technology. AI systems analyze large amounts of data to make predictions, detect patterns, and automate tasks. Cybersecurity ensures that these systems and the data they process are protected from cyberattacks, malware, and data breaches. As AI advances, the need for secure algorithms and ethical AI practices grows. AI engineers, data analysts, and cybersecurity specialists collaborate to design smart and safe systems for businesses, healthcare, finance, and many other sectors.`,
    sections: [
      {
        sectionId: 'sec-part-2',
        sectionTitle: 'Part 2: Comprehension Multiple Choice (5 Questions)',
        questions: [
          {
            id: 1,
            question: 'AI systems primarily work by:',
            options: [
              { label: 'a', text: 'Deleting obsolete files' },
              { label: 'b', text: 'Analyzing large amounts of data' },
              { label: 'c', text: 'Replacing computer hardware' },
              { label: 'd', text: 'Sending promotional emails' }
            ],
            correctAnswer: 'b',
            type: 'mcq',
            whyExplanation: 'النص يذكر: "AI systems analyze large amounts of data to make predictions".'
          },
          {
            id: 2,
            question: 'Cybersecurity protects systems from:',
            options: [
              { label: 'a', text: 'Cyberattacks' },
              { label: 'b', text: 'Hardware upgrades' },
              { label: 'c', text: 'Faster internet' },
              { label: 'd', text: 'Software installations' }
            ],
            correctAnswer: 'a',
            type: 'mcq',
            whyExplanation: 'النص يذكر: "protected from cyberattacks, malware, and data breaches".'
          },
          {
            id: 3,
            question: 'AI can help organizations by:',
            options: [
              { label: 'a', text: 'Automating tasks' },
              { label: 'b', text: 'Increasing power usage' },
              { label: 'c', text: 'Slowing operations' },
              { label: 'd', text: 'Manual calculations' }
            ],
            correctAnswer: 'a',
            type: 'mcq',
            whyExplanation: 'النص يذكر: "make predictions, detect patterns, and automate tasks".'
          },
          {
            id: 4,
            question: 'Which professional is responsible for detecting data breaches?',
            options: [
              { label: 'a', text: 'Graphic designer' },
              { label: 'b', text: 'Cybersecurity specialist' },
              { label: 'c', text: 'Sales executive' },
              { label: 'd', text: 'Hardware manufacturer' }
            ],
            correctAnswer: 'b',
            type: 'mcq',
            whyExplanation: 'أخصائي الأمن السيبراني (Cybersecurity specialist) هو المسؤول عن حماية وكشف الاختراقات.'
          },
          {
            id: 5,
            question: 'Ethical AI practices aim to:',
            options: [
              { label: 'a', text: 'Ensure fairness and transparency' },
              { label: 'b', text: 'Maximize system speed' },
              { label: 'c', text: 'Eliminate human oversight' },
              { label: 'd', text: 'Increase software cost' }
            ],
            correctAnswer: 'a',
            type: 'mcq',
            whyExplanation: 'الممارسات الأخلاقية للذكاء الاصطناعي تهدف لضمان العدالة والشفافية والأمان.'
          }
        ]
      },
      {
        sectionId: 'sec-part-3',
        sectionTitle: 'Part 3: True / False Statements (5 Questions)',
        questions: [
          {
            id: 6,
            question: 'AI can analyze patterns in large datasets.',
            correctAnswer: 'True',
            type: 'true_false',
            whyExplanation: 'صحيح (True)؛ النص يؤكد: "AI systems analyze large amounts of data to detect patterns".'
          },
          {
            id: 7,
            question: 'Cybersecurity is only needed for personal computers.',
            correctAnswer: 'False',
            type: 'true_false',
            whyExplanation: 'خطأ (False)؛ الأمن السيبراني ضروري لكل الشركات، القطاع المالي، الرعاية الصحية، والمؤسسات.'
          },
          {
            id: 8,
            question: 'Data breaches occur when unauthorized users access sensitive information.',
            correctAnswer: 'True',
            type: 'true_false',
            whyExplanation: 'صحيح (True)؛ اختراق البيانات هو وصول غير مصرح به للمعلومات الحساسة.'
          },
          {
            id: 9,
            question: 'AI engineers do not need to consider ethics in AI systems.',
            correctAnswer: 'False',
            type: 'true_false',
            whyExplanation: 'خطأ (False)؛ النص يوضح: "the need for secure algorithms and ethical AI practices grows".'
          },
          {
            id: 10,
            question: 'AI and cybersecurity are unrelated fields.',
            correctAnswer: 'False',
            type: 'true_false',
            whyExplanation: 'خطأ (False)؛ المجالان مترابطان ويتعاون فيهما المهندسون لتصميم أنظمة ذكية وآمنة.'
          }
        ]
      }
    ]
  }
];

// ----------------------------------------------------
// 6. ESP PARTS OF SPEECH (20 Terms with Multi-Classifications)
// ----------------------------------------------------
export const espPartsOfSpeech: EspPartOfSpeech[] = [
  { id: 1, word: 'Algorithm', partOfSpeech: ['Noun'], notes: 'اسم (الخوارزمية)' },
  { id: 2, word: 'Encrypt', partOfSpeech: ['Verb'], notes: 'فعل (يشفر)' },
  { id: 3, word: 'Firewall', partOfSpeech: ['Noun'], notes: 'اسم (الجدار الناري)' },
  { id: 4, word: 'Secure', partOfSpeech: ['Adjective', 'Verb'], notes: 'صفة (آمن) أو فعل (يؤمّن) - تصنيف مزدوج معتمد' },
  { id: 5, word: 'Quickly', partOfSpeech: ['Adverb'], notes: 'حال (بسرعة)' },
  { id: 6, word: 'Database', partOfSpeech: ['Noun'], notes: 'اسم (قاعدة بيانات)' },
  { id: 7, word: 'Backup', partOfSpeech: ['Noun', 'Verb'], notes: 'اسم (نسخة احتياطية) أو فعل (ينسخ احتياطياً) - تصنيف مزدوج معتمد' },
  { id: 8, word: 'Authenticate', partOfSpeech: ['Verb'], notes: 'فعل (يوثق / يتحقق من الهوية)' },
  { id: 9, word: 'Malware', partOfSpeech: ['Noun'], notes: 'اسم (برمجيات خبيثة)' },
  { id: 10, word: 'Efficient', partOfSpeech: ['Adjective'], notes: 'صفة (كفء / فعال)' },
  { id: 11, word: 'Network', partOfSpeech: ['Noun', 'Verb'], notes: 'اسم (شبكة) أو فعل (يشبك / يتواصل) - تصنيف مزدوج معتمد' },
  { id: 12, word: 'Update', partOfSpeech: ['Noun', 'Verb'], notes: 'اسم (تحديث) أو فعل (يحدّث) - تصنيف مزدوج معتمد' },
  { id: 13, word: 'Virtual', partOfSpeech: ['Adjective'], notes: 'صفة (افتراضي)' },
  { id: 14, word: 'Process', partOfSpeech: ['Noun', 'Verb'], notes: 'اسم (عملية) أو فعل (يعالج) - تصنيف مزدوج معتمد' },
  { id: 15, word: 'Security', partOfSpeech: ['Noun'], notes: 'اسم (الأمان / الحماية)' },
  { id: 16, word: 'Compatible', partOfSpeech: ['Adjective'], notes: 'صفة (متوافق)' },
  { id: 17, word: 'Execute', partOfSpeech: ['Verb'], notes: 'فعل (ينفذ أمر برمجياً)' },
  { id: 18, word: 'Automatically', partOfSpeech: ['Adverb'], notes: 'حال (تلقائياً)' },
  { id: 19, word: 'Protocol', partOfSpeech: ['Noun'], notes: 'اسم (بروتوكول)' },
  { id: 20, word: 'Robust', partOfSpeech: ['Adjective'], notes: 'صفة (قوي / متين)' }
];
