/**
 * Strict Data Contract for Electronics III Chapter Modules.
 *
 * Every chapter file (src/data/chapters/chapter1.js, chapter2.js, chapter3.js)
 * must default-export an object conforming to ChapterSchema below.
 *
 * Arabic Explain Contract (used inside EVERY '?' popover button):
 * {
 *   what: string,       // شنو سوينا هنا؟
 *   why: string,        // ليش استخدمنا هذا القانون / الخطوة؟
 *   numbers: string,    // منين أجت الأرقام والتحويلات؟
 *   examTrap?: string   // (optional) Arabic exam-trap warning
 * }
 *
 * Valid schematic IDs (rendered by SchematicDiagram.jsx):
 * - 'opamp-equiv', 'inverting', 'inverting-t', 'non-inverting', 'voltage-follower'
 * - 'summing', 'difference', 'integrator', 'differentiator'
 * - 'comparator-zero', 'comparator-ref', 'schmitt-trigger', 'zener-bounding'
 * - 'offset-bias', 'rc-lpf', 'rc-hpf', 'sallen-key-lpf', 'sallen-key-hpf'
 * - 'cascaded-lpf', 'cascaded-hpf', 'mfb-bpf', 'state-variable', 'mfb-bsf', 'notch-60hz'
 * - 'instrumentation-3op', 'ad622', 'iso124', 'transformer-iso', 'ota-basic', 'ota-am'
 * - 'log-diode', 'log-bjt', 'antilog-bjt', 'const-current', 'i-to-v', 'v-to-i'
 *
 * Valid simulator IDs (registered in src/simulations/index.js):
 * - 'ch1-inv-noninv'
 * - 'ch1-int-diff'
 * - 'ch1-schmitt-zener'
 * - 'ch1-slew-rate'
 * - 'ch2-approx-splane'   (Priority Lab: Butterworth vs Chebyshev vs Bessel Bode & s-Plane)
 * - 'ch2-sallen-key'      (Priority Lab: Sallen-Key LPF & HPF)
 * - 'ch2-mfb-sv'          (Priority Lab: MFB & State-Variable BPF/BSF)
 * - 'ch3-inst-amp'        (AD622 Instrumentation Amplifier)
 * - 'ch3-ota-am'          (LM13700 OTA Amplitude Modulator)
 * - 'ch3-log-antilog'     (Diode/BJT Log & Antilog Transfer Curve)
 */

export function validateArabicExplain(explain, ctx = '') {
  const issues = [];
  if (!explain || typeof explain !== 'object') {
    issues.push(`${ctx}: missing arabic explain object`);
    return issues;
  }
  for (const field of ['what', 'why', 'numbers']) {
    if (typeof explain[field] !== 'string' || !explain[field].trim()) {
      issues.push(`${ctx}: empty arabic explain.${field}`);
    }
  }
  return issues;
}

export function validateChapter(chapter) {
  const issues = [];
  if (!chapter?.id || !chapter?.title || !Array.isArray(chapter.topics)) {
    return [`Invalid chapter structure: ${chapter?.id || 'unknown'}`];
  }
  chapter.topics.forEach((topic) => {
    if (!topic.id || !topic.code || !topic.title) {
      issues.push(`${chapter.id}: topic missing id/code/title`);
    }
    (topic.formulas || []).forEach((f, idx) => {
      if (!f.latex || !f.name) issues.push(`${topic.id}.formulas[${idx}]: missing name/latex`);
      issues.push(...validateArabicExplain(f.arabic, `${topic.id}.formulas[${idx}]`));
    });
    (topic.problems || []).forEach((p, pidx) => {
      if (!p.statement || !p.finalAnswer) {
        issues.push(`${topic.id}.problems[${pidx}]: missing statement/finalAnswer`);
      }
      (p.steps || []).forEach((s, sidx) => {
        if (!s.formulaLatex || !s.calcLatex) {
          issues.push(`${topic.id}.problems[${pidx}].steps[${sidx}]: missing formulaLatex/calcLatex`);
        }
        issues.push(
          ...validateArabicExplain(s.formulaArabic, `${topic.id}.problems[${pidx}].steps[${sidx}].formulaArabic`)
        );
        issues.push(
          ...validateArabicExplain(s.calcArabic, `${topic.id}.problems[${pidx}].steps[${sidx}].calcArabic`)
        );
      });
    });
    (topic.quiz || []).forEach((q, qidx) => {
      if (!q.question || !Array.isArray(q.options) || q.options.length < 3) {
        issues.push(`${topic.id}.quiz[${qidx}]: invalid question/options`);
      }
      if (typeof q.answerIndex !== 'number' || q.answerIndex < 0 || q.answerIndex >= (q.options || []).length) {
        issues.push(`${topic.id}.quiz[${qidx}]: invalid answerIndex`);
      }
    });
  });
  return issues;
}
