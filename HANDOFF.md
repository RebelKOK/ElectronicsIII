## Current Task: Phase 3 — Strictly Problem-Used Formulas Only, Ordering & Clean Formula Sheet UI

**Goal:**
Audit, prune, and reorganize all `formulas` arrays across Chapters 1, 2, and 3 so the platform contains **STRICTLY AND ONLY the formulas actively used to solve the worked problems** inside each topic — zero unused theory formulas, zero external formulas, and zero redundant rearrangements — displayed in a clean, scannable formula sheet.

**Target Files:**
- `src/data/chapters/chapter1.js`
- `src/data/chapters/chapter2.js`
- `src/data/chapters/chapter3.js`
- `src/components/TopicWorkspace.jsx` (Formulas tab layout & empty state)
- `src/components/FormulaVaultModal.jsx` (Global Formula Vault layout)

**Step-by-Step Plan:**
1. **Extract Ground-Truth Formulas Directly from Worked Problems (`chapter1.js`, `chapter2.js`, `chapter3.js`):**
   - For every topic in Chapters 1, 2, and 3, inspect its `problems` array (every step's formula and substitution).
   - Build an exact list of equations that are **actually applied to compute a step or answer** in at least one worked problem of that topic.

2. **Strict Pruning & Deduplication (Zero Exceptions):**
   - **KEEP ONLY:** Formulas that are directly used in solving at least one worked problem in that topic.
   - **DELETE EVERYTHING ELSE:** Remove every formula not used in a worked problem — even if it appears in theory text, lecture slides, or external textbooks.
   - **NO DUPLICATES / NO TRIVIAL REARRANGEMENTS:** If a base equation is solved for different variables across problems (e.g., solving $f_c = \frac{1}{2\pi R C}$ for $R$ or $C$), keep **only ONE canonical card** matching the primary form used in the problems, and mention the rearranged use briefly in `note` if helpful.
   - **EXACT PROBLEM NOTATION:** Match the exact variable symbols used in the worked problem steps.
   - **EMPTY-PROBLEM TOPICS:** If a topic has no worked problems (or its problems use no calculation formulas), set `formulas: []` and list it clearly in `FOR_NEON.md`.

3. **Logical Ordering & Clean Copy:**
   - Order each topic's kept `formulas` strictly by their order of first appearance across that topic's worked problems.
   - Keep `name` short and clear, and `note` to a single concise line (units / condition only).
   - Preserve accurate `arabic` explanation objects for every kept formula so the `?` button works cleanly.

4. **Clean Exam-Ready Formula Sheet UI (`TopicWorkspace.jsx` & `FormulaVaultModal.jsx`):**
   - **`TopicWorkspace.jsx` (Formulas tab):**
     - Render each formula with a subtle monospace index (`01`, `02`, ...), concise title, clean KaTeX equation area, short 1-line note, and aligned `?` trigger — calm printed formula-sheet feel with zero clutter.
     - Handle empty `formulas` (`length === 0`) gracefully with a clean muted empty-state note instead of a blank area.
   - **`FormulaVaultModal.jsx`:**
     - Group kept formulas cleanly by Chapter and Topic (skipping topics with `0` formulas) and display the accurate total count of problem-used formulas.

5. **Mandatory Verification & Traceability Log (`FOR_NEON.md`):**
   - Validate every remaining KaTeX expression (`0` errors) and run `npm run build` (verify exit code `0`).
   - Write into `FOR_NEON.md`:
     1. Before vs. After formula counts per chapter (and total).
     2. **Kept Formulas Traceability Table:** Every kept formula grouped by chapter/topic with the exact `problem.id` / `refNumber` where it is used (proof that zero unused formulas slipped through).
     3. **Removed Formulas List:** Every deleted formula grouped by chapter/topic with its reason (`Not used in any worked problem`, `Redundant rearrangement of ...`, etc.).
     4. The full `git diff`.

**Constraints:**
- **HARD RULE:** Do NOT keep or add ANY formula that is not explicitly used in a worked problem's solution steps.
- Do NOT alter worked problems, quizzes, schematics, or simulators.
- Preserve the existing formula schema (`name`, `latex`, `note`, `arabic`).


# Execution Report (From Executor)
- **Completed Changes:**
  1. **Strictly Problem-Used Formulas Pruning, Deduplication & Reordering (`chapter1.js`, `chapter2.js`, `chapter3.js`):**
     - Audited all 20 topics and 70 worked problems across Chapters 1–3; kept **ONLY** formulas actively computed in at least one worked problem step of that topic.
     - Removed 26 unused theory formulas / redundant rearrangements; preserved accurate `arabic` explanation objects and schema fields (`name`, `latex`, `note`, `arabic`).
     - Reordered every topic's kept `formulas` strictly by first appearance across its worked problems.
     - Counts (Before → After):
       - **Chapter 1:** `42 → 29` (`−13`)
       - **Chapter 2:** `53 → 45` (`−8`)
       - **Chapter 3:** `26 → 21` (`−5`)
       - **Total:** **`121 → 95` (`−26`)**
     - Empty-problem / zero-formula topics: **None** (all 20 topics have ≥3 active calculation formulas).
  2. **Clean Formula Sheet UI (`TopicWorkspace.jsx` & `FormulaVaultModal.jsx`):**
     - `TopicWorkspace.jsx` (Formulas tab): Rendered kept formulas inside a cohesive printed-sheet card divided by hairline borders, with monospace index (`01`, `02`, ...), concise title, subtle KaTeX block, 1-line note, aligned `?` trigger, and a muted empty-state message for `formulas.length === 0`.
     - `FormulaVaultModal.jsx`: Grouped kept formulas cleanly by Chapter and Topic (skipping topics with `0` formulas), showing accurate problem-used total (`95 problem-used formulas`), per-topic count, and `01`, `02`, ... numbering matching each topic tab.
- **Modified Files (Phase 3):**
  - `src/data/chapters/chapter1.js`
  - `src/data/chapters/chapter2.js`
  - `src/data/chapters/chapter3.js`
  - `src/components/TopicWorkspace.jsx`
  - `src/components/FormulaVaultModal.jsx`
  - `HANDOFF.md`
  *(Earlier Phase 1–2 edits remain uncommitted in working tree pending Architect sign-off.)*
- **Test / Terminal Output:**
  - Strict KaTeX check on all 95 kept formulas + notes: `chapter1.js` (`59` exprs, `0` errors), `chapter2.js` (`169` exprs, `0` errors), `chapter3.js` (`59` exprs, `0` errors).
  - `validateChapter()` on all 3 chapters: `0` issues.
  - `node --check` on `chapter1.js`, `chapter2.js`, `chapter3.js`: `SYNTAX_EXIT=0`.
  - `npm.cmd run build`: `BUILD_EXIT=0` in `3.33s` (`dist/assets/index-DRo5OHqS.css` 63.48 kB, `dist/assets/index-CoXau5bf.js` 1,194.13 kB).
- **Open Issues:**
  - Complete traceability table (every kept formula → `problem.id`) and removed formulas list with reasons are written in `FOR_NEON.md`.
  - Note: The earlier Phase 2.5 minor SVG clearance snapshot (`mfb-bpf` label spacing & `BjtH` `antilog-in` value alignment in `SchematicDiagram.jsx`) was overwritten by Phase 3 inside `HANDOFF.md` before execution, so per `WORKFLOW_RULES.md` those files were not touched during Phase 3. Ready to apply in the next step if desired.

# Review & Fixes (From Architect)
- Bugs or Gaps Found:
- Required Fixes:
