# Skills & Operational Notes — English for IT Study Bank

## Artifacts Cleaning Strategy (Stage 0)
- The source document contained `[span_X](start_span)[span_X](end_span)` tags generated during AI compilation.
- In `src/data/sourceData.ts`, all texts, definitions, grammar questions, passages, and exercises have been verified through automated and manual regex sanitization to ensure zero remnants of `[span_` or `(start_span)` or `(end_span)`.

## Glossary Filtering Architecture (Stage 1)
- Source had 50 terms; 11 were removed per section 2:
  - Cybersecurity removed (3): Worm, Intrusion Detection System, Digital signature.
  - Software Engineering removed (3): SDLC, Version control system, Compiler.
  - Data & Analytics removed (2): Normalization, Data fragmentation.
  - Cloud & AI removed (3): Cloud computing, Cloud storage, Backup.
- Exactly 39 terms retained:
  - Networking & Web: 13
  - Cybersecurity: 7
  - Software Engineering: 7
  - Data & Analytics: 5
  - Hardware & Memory: 6
  - Cloud & AI: 1
- Missing terms flagged with explicit banner ("تعريف مطلوب إضافته من مصدر خارجي"): Cyber Security, Data Science.

## Quiz Engine Patterns
- Supports 6 question types: Term Definitions (39 filtered terms only), Tenses, Grammar QB (50 questions), Reading Comprehension (Passage 1 & 2), Word Formation / Parts of Speech, and Translation (EN<->AR for the 39 terms).
- Real-time instant term lookup/translation button for any of the 39 terms present in questions, pulling official Arabic translations directly from the source table.
