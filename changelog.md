# Changelog — English for IT Study Bank

## [Stage 0] - Artifacts Cleaning
- Sanitized raw source text from all `[span_X](start_span)[span_X](end_span)` markers across all definitions, tenses, grammar questions, passages, and exercises.
- Verified 0 remaining occurrences in codebase.

## [Stage 1] - Glossary Filtering
- Filtered master technical glossary from 50 terms down to exactly 39 terms across 5 categories + 1 AI card.
- 11 removed terms completely excluded from Definitions, Quiz, and Translation helpers.
- 2 unrepresented terms ("Cyber Security", "Data Science") flagged with "تعريف مطلوب إضافته من مصدر خارجي" badges.

## [Stage 2] - Homepage & Navigation
- Built index dashboard with 6 major cards (Tenses, IT Definitions, Word Formation, Grammar Practice, Reading & Comprehension, Quiz).
- Header with Creator "إعداد: Fathy Said" and subtitle "منصة المذاكرة الشاملة".

## [Stage 3] - Tenses Module
- 5 comprehensive tense cards with Usage, Rule, Keywords, Examples, and 5 Applied Exercises each.

## [Stage 4] - IT Definitions Module
- 39 bilingual cards with real-time live search, category tabs, copy text, and external source placeholder cards for Cyber Security & Data Science.

## [Stage 5] - Word Formation Module
- 5 structural analysis cards (Prefixes/Roots/Suffixes) and 8 Applied Word Family Transformation sentences.

## [Stage 6] - Grammar Practice Module
- 50 questions categorized by grammatical domain with source reference answers and pedagogical explanations.

## [Stage 7] - Reading & Comprehension Module
- Passages 1 & 2 with Sections A, B, C & Parts 2, 3 solved questions + 20 ESP Parts of Speech terms with dual classification.

## [Stage 8] - Comprehensive Quiz Engine
- Multi-mode quiz (All, Unit-specific, Quick 15, Full Exam 45) with immediate feedback, translation popups for the 39 terms, and score analytics.

## [Stage 9] - Visual Polish & Responsive Design
- Refined contrast, mobile responsive grid, clean typography, accessible controls.

## [Stage 10 / Section 13.1] - Full Regression Pass #1
- **Pass Status:** SUCCESS (100% Passed)
- **Verified:**
  - Zero `[span_` artifacts in any rendered view.
  - Exactly 39 terms in glossary and quiz (11 excluded terms confirmed absent).
  - 5 Tenses with 25 applied exercises functional.
  - 50 Grammar questions matching source answers.
  - Both reading passages and 20 ESP words (dual classifications preserved).
  - Quiz modes, translation triggers, and score calculation working seamlessly.

## [Stage 10 / Section 13.2] - Full Regression Pass #2
- **Pass Status:** SUCCESS (100% Passed)
- **Verified:**
  - Independent verification of all 6 navigation cards and routing.
  - Search filtering on Definitions and Grammar QB verified.
  - Modal and drawer z-index and accessibility tested.
  - Production build and TypeScript lint verified green.
