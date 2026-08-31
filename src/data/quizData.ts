/**
 * Comprehensive Quiz Bank Generator
 * Strictly generated from the clean 5 parts of the source manual.
 */

import {
  glossaryTerms,
  tensesData,
  prefixesRootsSuffixes,
  wordFamilyTransformations,
  grammarQuestions,
  readingPassages,
  espPartsOfSpeech,
  GlossaryTerm
} from './sourceData';

export type QuestionType =
  | 'definition_mcq'
  | 'tense_fill'
  | 'grammar_bank'
  | 'reading_comprehension'
  | 'word_formation'
  | 'translation';

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  category: string;
  question: string;
  codeSnippet?: string;
  contextText?: string;
  options: { id: string; text: string }[];
  correctAnswerId: string;
  explanation: string;
  trapNote?: string;
  associatedTerms?: GlossaryTerm[]; // For instant translation popup (39 terms only)
}

// Helper to generate a stable set of comprehensive questions
export function generateMasterQuizBank(): QuizQuestion[] {
  const bank: QuizQuestion[] = [];

  // 1. Definition MCQs (From 39 filtered terms)
  glossaryTerms.forEach((term, index) => {
    // Pick 3 plausible distractors from the same or nearby categories
    const otherTerms = glossaryTerms.filter((t) => t.id !== term.id);
    const shuffledOthers = [...otherTerms].sort(() => 0.5 - ((index * 7 + 3) % 11) / 10).slice(0, 3);
    const options = [
      { id: 'opt-correct', text: term.termEn },
      { id: 'opt-w1', text: shuffledOthers[0]?.termEn || 'System Software' },
      { id: 'opt-w2', text: shuffledOthers[1]?.termEn || 'Device Driver' },
      { id: 'opt-w3', text: shuffledOthers[2]?.termEn || 'Bandwidth' }
    ].sort(() => 0.5 - ((index * 13 + 5) % 17) / 16);

    bank.push({
      id: `quiz-def-${term.id}`,
      type: 'definition_mcq',
      category: `IT Definitions — ${term.category}`,
      question: `Which IT term matches this official definition?\n"${term.definitionEn}"`,
      options,
      correctAnswerId: 'opt-correct',
      explanation: `المصطلح الصحيح هو ${term.termEn} (${term.termAr}): ${term.arabicExplanation}`,
      trapNote: `تأكد من قراءة الكلمات المفتاحية في التعريف بدقة لعدم الخلط بين المصطلحات المتقاربة في نفس الوحدة.`,
      associatedTerms: [term]
    });
  });

  // 2. Translation Questions (English <-> Arabic for the 39 terms)
  glossaryTerms.forEach((term, index) => {
    // English to Arabic translation
    const otherTerms = glossaryTerms.filter((t) => t.id !== term.id);
    const shuffledOthers = [...otherTerms].sort(() => 0.5 - ((index * 5 + 1) % 9) / 8).slice(0, 3);
    const options = [
      { id: 'opt-trans-correct', text: term.termAr },
      { id: 'opt-t1', text: shuffledOthers[0]?.termAr || 'بروتوكول البيانات' },
      { id: 'opt-t2', text: shuffledOthers[1]?.termAr || 'إدارة الذاكرة' },
      { id: 'opt-t3', text: shuffledOthers[2]?.termAr || 'أمن الشبكات' }
    ].sort(() => 0.5 - ((index * 11 + 2) % 13) / 12);

    bank.push({
      id: `quiz-trans-${term.id}`,
      type: 'translation',
      category: `Translation — ${term.category}`,
      question: `ما هو المعنى والمقابل العربي الدقيق للمصطلح التقني: "${term.termEn}"؟`,
      options,
      correctAnswerId: 'opt-trans-correct',
      explanation: `المصطلح "${term.termEn}" يعني بالعربية "${term.termAr}". التفسير: ${term.arabicExplanation}`,
      associatedTerms: [term]
    });
  });

  // 3. Tenses Fill-in-the-blank Questions (from all 5 tenses applied exercises)
  tensesData.forEach((tense) => {
    tense.appliedExercises.forEach((ex) => {
      // Create options based on verb variations
      const baseWordMatch = ex.prompt.match(/\(([^)]+)\)/);
      const baseVerb = baseWordMatch ? baseWordMatch[1] : 'study';
      
      const wrong1 = baseVerb;
      const wrong2 = baseVerb.endsWith('e') ? baseVerb.slice(0, -1) + 'ing' : baseVerb + 'ing';
      const wrong3 = tense.id.includes('past') ? `will ${baseVerb}` : `was ${baseVerb}`;

      const opts = Array.from(new Set([ex.answer, wrong1, wrong2, wrong3])).slice(0, 4);
      const options = opts.map((text, i) => ({
        id: text === ex.answer ? 'opt-t-correct' : `opt-t-${i}`,
        text
      })).sort(() => 0.5 - ((ex.id * 3 + 1) % 5) / 4);

      bank.push({
        id: `quiz-tense-${tense.id}-${ex.id}`,
        type: 'tense_fill',
        category: `Tenses — ${tense.nameEn}`,
        question: `Complete the sentence with the correct form of the verb:\n"${ex.prompt}"`,
        options,
        correctAnswerId: 'opt-t-correct',
        explanation: `${ex.explanation || ''} | القاعدة: ${tense.rule.affirmative}`,
        trapNote: `الكلمات الدالة للزمن: ${tense.keywords.slice(0, 4).join(', ')}`
      });
    });
  });

  // 4. Grammar Bank Questions (All 50 solved questions from Part 4)
  grammarQuestions.forEach((gq) => {
    // Find associated terms in the question if any
    const matchedTerms = glossaryTerms.filter((term) =>
      gq.question.toLowerCase().includes(term.termEn.toLowerCase())
    );

    bank.push({
      id: `quiz-qb-${gq.id}`,
      type: 'grammar_bank',
      category: `Grammar Practice — ${gq.category}`,
      question: `[Question #${gq.id}] ${gq.question}`,
      options: gq.options.map((opt) => ({
        id: opt.label,
        text: `${opt.label}) ${opt.text}`
      })),
      correctAnswerId: gq.correctAnswer,
      explanation: `الإجابة من المرجع المجمّع: (${gq.correctAnswer}) — ${gq.whyExplanation}`,
      associatedTerms: matchedTerms.length > 0 ? matchedTerms : undefined
    });
  });

  // 5. Reading Comprehension Questions (Passage 1 & 2)
  readingPassages.forEach((passage) => {
    passage.sections.forEach((sec) => {
      sec.questions.forEach((q) => {
        let options: { id: string; text: string }[] = [];
        let correctId = '';

        if (q.type === 'true_false') {
          options = [
            { id: 'True', text: 'True (صح)' },
            { id: 'False', text: 'False (خطأ)' }
          ];
          correctId = q.correctAnswer;
        } else if (q.options) {
          options = q.options.map((opt) => ({
            id: opt.label,
            text: `${opt.label}) ${opt.text}`
          }));
          correctId = q.correctAnswer;
        }

        bank.push({
          id: `quiz-read-${passage.id}-${q.id}`,
          type: 'reading_comprehension',
          category: `Reading — ${passage.title.split(':')[1]?.trim() || passage.title}`,
          contextText: passage.passageText,
          question: q.question,
          options,
          correctAnswerId: correctId,
          explanation: `الإجابة الصحيحة وفقاً لنص القراءة هي: ${q.correctAnswer}`
        });
      });
    });
  });

  // 6. Word Formation & Prefixes/Roots/Suffixes (Part 3)
  prefixesRootsSuffixes.forEach((prs) => {
    const wrongMeanings = ['After', 'Under', 'Against', 'Before', 'Small'];
    const options = [
      { id: 'opt-prs-correct', text: `${prs.meaningEn} (${prs.meaningAr})` },
      { id: 'opt-prs-w1', text: `${wrongMeanings[0]} (بعد)` },
      { id: 'opt-prs-w2', text: `${wrongMeanings[1]} (تحت)` },
      { id: 'opt-prs-w3', text: `${wrongMeanings[2]} (ضد)` }
    ].sort(() => 0.5 - Math.random());

    bank.push({
      id: `quiz-prs-${prs.id}`,
      type: 'word_formation',
      category: 'Word Formation — Prefixes & Suffixes',
      question: `What does the ${prs.type.toLowerCase()} "${prs.item}" mean (as in "${prs.exampleWord}")?`,
      options,
      correctAnswerId: 'opt-prs-correct',
      explanation: `الـ ${prs.type} "${prs.item}" في كلمة "${prs.exampleWord}" يعني "${prs.meaningEn}" (${prs.meaningAr}).`
    });
  });

  // 7. Word Family Transformations (Part 3)
  wordFamilyTransformations.forEach((wf) => {
    const options = [
      { id: 'opt-wf-correct', text: wf.targetWord },
      { id: 'opt-wf-w1', text: wf.baseWord.toLowerCase() },
      { id: 'opt-wf-w2', text: `${wf.baseWord.toLowerCase()}ing` },
      { id: 'opt-wf-w3', text: `${wf.baseWord.toLowerCase()}ly` }
    ].sort(() => 0.5 - Math.random());

    bank.push({
      id: `quiz-wf-${wf.id}`,
      type: 'word_formation',
      category: 'Word Formation — Family Transformations',
      question: `Complete the sentence with the correct form of the word in parentheses:\n"${wf.blankSentence}"`,
      options,
      correctAnswerId: 'opt-wf-correct',
      explanation: `الجملة الكاملة: "${wf.sentence}" — التحويل: من ${wf.basePos} إلى ${wf.targetPos} (${wf.targetWord}).`
    });
  });

  // 8. ESP Parts of Speech (Sheet 2)
  espPartsOfSpeech.forEach((esp) => {
    const posString = esp.partOfSpeech.join(' / ');
    const wrongOptions = ['Conjunction', 'Preposition', 'Interjection', 'Article'];
    const options = [
      { id: 'opt-esp-correct', text: posString },
      { id: 'opt-esp-w1', text: 'Adverb only' },
      { id: 'opt-esp-w2', text: 'Preposition' },
      { id: 'opt-esp-w3', text: 'Conjunction' }
    ].sort(() => 0.5 - Math.random());

    bank.push({
      id: `quiz-esp-${esp.id}`,
      type: 'word_formation',
      category: 'ESP — Parts of Speech Classification',
      question: `What is the Part of Speech classification for the IT term: "${esp.word}"?`,
      options,
      correctAnswerId: 'opt-esp-correct',
      explanation: `تصنيف الكلمة "${esp.word}" في المرجع هو: ${posString}${esp.notes ? ` (${esp.notes})` : ''}`
    });
  });

  return bank;
}
