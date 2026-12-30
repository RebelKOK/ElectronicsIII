export default {
  "id": "ch1",
  "code": "Ch 1",
  "title": "Chapter 1: Operational Amplifiers",
  "shortTitle": "Ch 1: Op-Amps",
  "priority": false,
  "sourceNote": "Chapter one OP-AMP.pdf · Floyd 9th Ch.12–13 · Boylestad 11th Ch.10–11",
  "topics": [
    {
      "id": "t1-1",
      "code": "1.1",
      "title": "Op-Amp Fundamentals, Equivalent Circuit & CMRR",
      "shortTitle": "Fundamentals & CMRR",
      "subtitle": "Internal block architecture, equivalent circuit ($r_d, A_{ol}, r_o$), input modes, and Common-Mode Rejection Ratio.",
      "simulatorId": "ch1-inv-noninv",
      "theory": [
        {
          "heading": "What Is an Operational Amplifier?",
          "body": "An operational amplifier (op-amp) is a high-gain, direct-coupled differential voltage amplifier designed to perform mathematical operations—addition, subtraction, integration, differentiation, and scaling—when surrounded by external feedback components. Its standard symbol has two inputs: the inverting input ($-$) and the non-inverting input ($+$), and a single output ($V_o$).",
          "bullets": [
            "Input stage: Dual-input, balanced-output differential amplifier providing high input impedance $r_d$, high CMRR, and low offset.",
            "Intermediate stage: Additional differential and single-ended gain stages boosting total open-loop gain $A_{ol}$ (typically $10^5$ or more).",
            "Level shifter: Shifts the DC quiescent level back to $0\\text{ V}$ so the output swings symmetrically around ground.",
            "Output stage: Complementary Class-B push-pull emitter follower offering low output impedance $r_o$ and high current-drive capability."
          ],
          "schematic": "opamp-equiv",
          "schematicValues": {
            "rd": "2 MΩ",
            "ro": "75 Ω"
          },
          "caption": "Fig. 1.1: Practical op-amp small-signal equivalent circuit showing r_d, dependent source A_ol v_id, and r_o."
        },
        {
          "heading": "Input Modes & Signal Decomposition",
          "body": "Any pair of voltages ($v_1, v_2$) applied to the inverting ($-$) and non-inverting ($+$) terminals can be decomposed uniquely into a differential-mode component $v_d$ (the desired signal) and a common-mode component $v_{cm}$ (typically unwanted power-line hum or thermal drift appearing identically on both leads).",
          "table": {
            "headers": [
              "Input Mode",
              "Terminal Connection",
              "Key Relationship",
              "Primary Role"
            ],
            "rows": [
              [
                "Single-Ended",
                "One input driven, other grounded",
                "$v_{id} = +v_2$ or $-v_1$",
                "Basic inverting / non-inverting stages"
              ],
              [
                "Differential-Mode",
                "Opposite-phase or distinct signals on both inputs",
                "$v_d = v_2 - v_1$",
                "Amplifies wanted sensor difference"
              ],
              [
                "Common-Mode",
                "Identical voltage on both inputs simultaneously",
                "$v_{cm} = \\frac{v_1 + v_2}{2}$",
                "Noise / hum that must be rejected"
              ]
            ]
          },
          "examTip": "Always watch polarity: $v_{id} = v_+ - v_- = v_2 - v_1$. Swapping the two input terminals negates $v_d$ while leaving $v_{cm}$ unchanged."
        },
        {
          "heading": "Common-Mode Rejection Ratio (CMRR) & Ideal vs. Practical 741",
          "body": "CMRR quantifies how strongly an op-amp favors desired differential signals over unwanted common-mode interference. Higher CMRR means cleaner amplification in noisy industrial and biomedical environments. The table below contrasts the ideal model with a classic general-purpose $\\mu$A741 IC.",
          "table": {
            "headers": [
              "Parameter",
              "Ideal Op-Amp",
              "Typical 741 Op-Amp",
              "Exam Significance"
            ],
            "rows": [
              [
                "Open-loop gain $A_{ol}$",
                "$\\infty$",
                "$200{,}000$ ($106\\text{ dB}$)",
                "Forces $v_{id} \\to 0$ with negative feedback"
              ],
              [
                "Input impedance $r_d$",
                "$\\infty$",
                "$2\\text{ M}\\Omega$",
                "Zero input current assumption"
              ],
              [
                "Output impedance $r_o$",
                "$0\\,\\Omega$",
                "$75\\,\\Omega$",
                "Ideal voltage source output"
              ],
              [
                "Bandwidth $BW$",
                "$\\infty$",
                "$\\approx 10\\text{ Hz}$ (open-loop)",
                "Internally compensated for stability"
              ],
              [
                "CMRR",
                "$\\infty$",
                "$90\\text{ dB}$ ($31{,}623$)",
                "Suppresses 50/60 Hz common-mode hum"
              ],
              [
                "Input offset $V_{IO}$ / $I_{IB}$",
                "$0$",
                "$1\\text{–}2\\text{ mV}$ / $80\\text{ nA}$",
                "Causes DC output error"
              ],
              [
                "Slew rate $SR$",
                "$\\infty$",
                "$0.5\\text{ V}/\\mu\\text{s}$",
                "Limits large-signal frequency"
              ]
            ]
          }
        }
      ],
      "formulas": [
        {
          "name": "Differential Input Voltage",
          "latex": "v_d = v_{id} = v_2 - v_1 = v_+ - v_-",
          "note": "Difference between non-inverting and inverting input potentials.",
          "arabic": {
            "what": "حسبنا جهد الإدخال التفاضلي v_d بطرح جهد الطرف العاكس من جهد الطرف غير العاكس.",
            "why": "لأن الأوب-آمب يكبّر الفرق بين المدخلين فقط في الحالة المثالية، وهذا الفرق يمثل الإشارة المطلوبة.",
            "numbers": "نأخذ القيمتين بنفس الوحدة (مثلاً الفولت V أو الملي فولت mV) وننتبه للإشارة السالبة إذا كان v_1 > v_2.",
            "examTrap": "انتبه لا تطرح v_1 - v_2 وتنسى الإشارة؛ القاعدة القياسية هي طرف (+) ناقص طرف (−)."
          }
        },
        {
          "name": "Common-Mode Input Voltage",
          "latex": "v_{cm} = \\frac{v_1 + v_2}{2}",
          "note": "Average voltage shared identically by both input terminals.",
          "arabic": {
            "what": "وجدنا جهد النمط المشترك v_cm بأخذ المعدل الحسابي لجهدي الإدخال.",
            "why": "حتى نعزل الإشارة المشتركة (مثل ضوضاء 50 Hz أو انجراف الحرارة) التي تظهر على السلكين بنفس القيمة والطور.",
            "numbers": "نجمع v_1 + v_2 بنفس الوحدة ونقسم على 2؛ الناتج يحمل نفس وحدة الإدخال (V أو mV)."
          }
        },
        {
          "name": "Total Output with Differential & Common-Mode Gains",
          "latex": "V_o = A_d V_d + A_{cm} V_{cm}",
          "note": "Superposition of desired signal output and unwanted common-mode error.",
          "arabic": {
            "what": "كتبنا الجهد الخارج الكلي كمجموع جزء الإشارة التفاضلية وجزء الضوضاء المشتركة.",
            "why": "لأن الأوب-آمب العملي يمتلك كسباً صغيراً غير صفري للنمط المشترك A_cm يسبب خطأً بالخرج.",
            "numbers": "A_d و A_cm كميات بدون وحدات (V/V)، ولذلك وحدة V_o هي نفس وحدة V_d و V_cm.",
            "examTrap": "في المسائل اللي ما تحدد إشارة الضوضاء، قد يُكتب الخطأ بصورة ± A_cm V_cm كأقصى خطأ متوقع."
          }
        },
        {
          "name": "Linear CMRR",
          "latex": "\\text{CMRR} = \\left|\\frac{A_{ol}}{A_{cm}}\\right| = \\left|\\frac{A_d}{A_{cm}}\\right|",
          "note": "Ratio of open-loop (or differential) gain to common-mode gain (unitless).",
          "arabic": {
            "what": "عرّفنا نسبة رفض النمط المشترك (CMRR) كنسبة الكسب التفاضلي إلى كسب النمط المشترك.",
            "why": "حتى نقيس كفاءة الأوب-آمب في تكبير الإشارة المطلوبة ورفض الضوضاء المشتركة؛ كلما كبرت النسبة كان الأداء أفضل.",
            "numbers": "الكسبان بلا وحدات (أو كلاهما V/V)، فتطلع النتيجة عدداً موجباً بلا وحدة وغالباً كبير جداً مثل 10⁴ أو 5× 10⁵."
          }
        },
        {
          "name": "CMRR in Decibels",
          "latex": "\\text{CMRR}_{\\text{dB}} = 20\\log_{10}(\\text{CMRR})",
          "note": "Logarithmic voltage-ratio expression; invert using $\\text{CMRR} = 10^{\\text{CMRR}_{\\text{dB}}/20}$.",
          "arabic": {
            "what": "حولنا قيمة CMRR الخطية إلى وحدة الديسيبل (dB) باستخدام لوغاريتم الأساس 10 مضروباً في 20.",
            "why": "لأن قيم CMRR الحقيقية ضخمة جداً (آلاف إلى ملايين)، فالتعبير بالـ dB يسهّل المقارنة وقراءة الـ datasheet.",
            "numbers": "نضرب في 20 (وليس 10) لأن CMRR نسبة جهد وليست نسبة قدرة؛ وللتحويل العكسي نستخدم 10^(dB/20).",
            "examTrap": "خطأ شائع جداً: استخدام 10log₁₀ بدل 20log₁₀! تذكّر دائماً: الجهود تأخذ معامل 20."
          }
        },
        {
          "name": "Output Voltage Expressed via CMRR",
          "latex": "V_o = A_d V_d \\left(1 + \\frac{1}{\\text{CMRR}} \\cdot \\frac{V_{cm}}{V_d}\\right)",
          "note": "Directly reveals the fractional common-mode error term $\\frac{V_{cm}}{\\text{CMRR}\\cdot V_d}$.",
          "arabic": {
            "what": "عدنا كتابة معادلة الخرج بدلالة CMRR لإظهار نسبة الخطأ الناتجة عن النمط المشترك بشكل مباشر.",
            "why": "تفيد بحساب النسبة المئوية للخطأ بالخرج بسرعة عند مقارنة V_cm مع V_d.",
            "numbers": "تأكد إن V_cm و V_d بنفس الوحدة قبل القسمة، واستخدم CMRR الخطية (وليس قيمة الـ dB!) داخل القوس."
          }
        }
      ],
      "problems": [
        {
          "id": "p1-1-lec1",
          "source": "Lecture Example",
          "refNumber": "Example 1",
          "title": "Calculating Linear and dB CMRR of an Op-Amp",
          "statement": "Determine the Common-Mode Rejection Ratio (CMRR) both as a linear ratio and in decibels (dB) for an op-amp having an open-loop voltage gain of $A_{ol} = 100{,}000$ and a common-mode gain of $A_{cm} = 0.2$.",
          "schematic": "opamp-equiv",
          "schematicValues": {
            "rd": "2 MΩ",
            "ro": "75 Ω"
          },
          "schematicCaption": "Open-loop op-amp model with differential gain A_ol = 100,000.",
          "given": [
            "$A_{ol} = 100{,}000$",
            "$A_{cm} = 0.2$"
          ],
          "required": [
            "Linear $\\text{CMRR}$",
            "$\\text{CMRR}$ in decibels (dB)"
          ],
          "simulatorId": "ch1-inv-noninv",
          "steps": [
            {
              "label": "Compute the linear CMRR ratio",
              "formulaLatex": "\\text{CMRR} = \\frac{A_{ol}}{A_{cm}}",
              "formulaArabic": {
                "what": "طبقنا قانون نسبة رفض النمط المشترك الخطية بقسمة الكسب المفتوح على كسب النمط المشترك.",
                "why": "لأن السؤال معطينا A_ol و A_cm مباشرة، وهذه النسبة تقيس تفوّق تكبير الإشارة المطلوبة على الضوضاء.",
                "numbers": "لا توجد تحويلات وحدات لأن كلا الكسبين بلا وحدة (V/V)."
              },
              "calcLatex": "\\text{CMRR} = \\frac{100{,}000}{0.2} = 500{,}000",
              "calcArabic": {
                "what": "عوضنا القيم وحصلنا على قيمة CMRR الخطية تساوي 500,000.",
                "why": "القسمة على 0.2 تعادل الضرب في 5، فيتضاعف الرقم 100,000 خمس مرات.",
                "numbers": "100,000 ÷ 0.2 = 100,000 × 5 = 500,000 بدون وحدة."
              }
            },
            {
              "label": "Convert CMRR to decibels (dB)",
              "formulaLatex": "\\text{CMRR}_{\\text{dB}} = 20\\log_{10}(\\text{CMRR})",
              "formulaArabic": {
                "what": "حولنا النسبة الخطية إلى مقياس الديسيبل باستخدام دالة 20log₁₀.",
                "why": "المطلوب بالمسألة إيجاد CMRR بوحدة dB، وهي الوحدة المعتمدة بكتالوجات (datasheets) الأوب-آمب.",
                "numbers": "استخدمنا المعامل 20 لأن النسبة بين كسبَي جهد (A_ol و A_cm).",
                "examTrap": "لا تستعمل ln (اللوغاريتم الطبيعي) بالحاسبة بالغلط! لازم مفتاح log للأساس 10."
              },
              "calcLatex": "\\text{CMRR}_{\\text{dB}} = 20\\log_{10}(500{,}000) = 20(5.69897) = 113.98\\text{ dB} \\approx 114\\text{ dB}",
              "calcArabic": {
                "what": "حسبنا لوغاريتم 500,000 وضربناه في 20 فطلع الناتج 113.98 dB (وتُقرّب بالمحاضرة إلى 114 dB).",
                "why": "حتى نكتب الرقم النهائي بالصورة القياسية المطلوبة بالامتحان.",
                "numbers": "log₁₀(5 × 10⁵) = 5 + log₁₀(5) = 5 + 0.69897 = 5.69897؛ ثم 20 × 5.69897 = 113.98 dB."
              }
            }
          ],
          "finalAnswer": "$\\text{CMRR} = 500{,}000 = 114\\text{ dB}\\text{ (exact: }113.98\\text{ dB)}$",
          "examTrap": "Using $10\\log_{10}(500{,}000) = 57\\text{ dB}$ is a classic penalty mistake—voltage ratios always use $20\\log_{10}$.",
          "examTrapArabic": "غلط امتحاني مشهور: استخدام 10log₁₀ يعطيك 57 dB وهو خاطئ! دائماً نسب الجهد والكسب تأخذ 20."
        },
        {
          "id": "p1-1-floyd1",
          "source": "Floyd 9th Ed.",
          "refNumber": "Ch. 12 · Practice",
          "title": "Output Error from Finite CMRR on Differential Inputs",
          "statement": "A closed-loop differential amplifier has a differential gain of $A_d = 200$ and $\\text{CMRR}_{\\text{dB}} = 80\\text{ dB}$. The input voltages are $v_1 = 0.995\\text{ V}$ at the inverting terminal and $v_2 = 1.005\\text{ V}$ at the non-inverting terminal. Find $v_d$, $v_{cm}$, $A_{cm}$, the total output $V_o$, and the percentage common-mode error.",
          "schematic": "difference",
          "schematicValues": {
            "R1": "R₁",
            "R2": "200R₁",
            "R3": "R₁",
            "R4": "200R₁"
          },
          "schematicCaption": "Differential amplifier amplifying v_2 - v_1 while rejecting v_cm = 1.000 V.",
          "given": [
            "$A_d = 200$",
            "$\\text{CMRR}_{\\text{dB}} = 80\\text{ dB}$",
            "$v_1 = 0.995\\text{ V}$",
            "$v_2 = 1.005\\text{ V}$"
          ],
          "required": [
            "$v_d$ and $v_{cm}$",
            "$A_{cm}$",
            "Total output $V_o$ and % error"
          ],
          "steps": [
            {
              "label": "Decompose input voltages into differential and common-mode components",
              "formulaLatex": "v_d = v_2 - v_1, \\qquad v_{cm} = \\frac{v_1 + v_2}{2}",
              "formulaArabic": {
                "what": "فصلنا جهدي الإدخال إلى مركبة تفاضلية v_d ومركبة مشتركة v_cm.",
                "why": "حتى نعرف مقدار الإشارة الفعلية المطلوب تكبيرها ومقدار الجهد المشترك المسبب للخطأ.",
                "numbers": "كلا الجهدين معطى بالفولت (V) مباشرة."
              },
              "calcLatex": "v_d = 1.005 - 0.995 = 0.010\\text{ V} = 10\\text{ mV}, \\quad v_{cm} = \\frac{0.995 + 1.005}{2} = 1.000\\text{ V}",
              "calcArabic": {
                "what": "طلع الفرق التفاضلي 10 mV بينما الجهد المشترك كبير يساوي 1 V.",
                "why": "نلاحظ أن الضوضاء المشتركة أكبر من الإشارة بـ 100 مرة، وهذا يبيّن أهمية CMRR العالي.",
                "numbers": "1.005 - 0.995 = 0.010 V = 10 mV؛ والمعدل (0.995 + 1.005)/2 = 2.000/2 = 1.000 V."
              }
            },
            {
              "label": "Convert CMRR from dB to linear and solve for $A_{cm}$",
              "formulaLatex": "\\text{CMRR} = 10^{\\text{CMRR}_{\\text{dB}}/20}, \\qquad A_{cm} = \\frac{A_d}{\\text{CMRR}}",
              "formulaArabic": {
                "what": "رجّعنا CMRR من وحدة dB إلى قيمتها الخطية ثم استخرجنا A_cm.",
                "why": "لأن معادلة الخرج تتطلب A_cm الخطي ولا يجوز أبداً تعويض رقم 80 dB مباشرة.",
                "numbers": "نقسم 80 على 20 يعطي الأس 4، يعني 10⁴ = 10,000."
              },
              "calcLatex": "\\text{CMRR} = 10^{80/20} = 10^4 = 10{,}000 \\implies A_{cm} = \\frac{200}{10{,}000} = 0.02",
              "calcArabic": {
                "what": "حسبنا A_cm فطلع 0.02 (أي إن الأوب-آمب يخفف الجهد المشترك إلى 2% منه).",
                "why": "هذه هي القيمة الفعلية اللي تنضرب في v_cm لتحديد الخطأ بالخرج.",
                "numbers": "200 ÷ 10,000 = 0.02 بدون وحدة."
              }
            },
            {
              "label": "Find total output voltage and percentage error",
              "formulaLatex": "V_o = A_d v_d + A_{cm} v_{cm}, \\qquad \\%\\text{Error} = \\frac{A_{cm} v_{cm}}{A_d v_d} \\times 100\\%",
              "formulaArabic": {
                "what": "جمعنا خرج الإشارة المطلوبة مع خرج الخطأ المشترك وحسبنا النسبة المئوية للخطأ.",
                "why": "حتى نعرف مدى دقة التكبير مقارنة بالخرج المثالي.",
                "numbers": "كلا الحدين يطلعان بوحدة الفولت (V)."
              },
              "calcLatex": "V_o = (200)(0.010) + (0.02)(1.000) = 2.00 + 0.02 = 2.02\\text{ V}, \\quad \\%\\text{Error} = \\frac{0.02}{2.00} \\times 100\\% = 1\\%",
              "calcArabic": {
                "what": "الخرج المثالي 2.00 V لكن الخطأ المشترك أضاف 20 mV فصار الخرج 2.02 V بنسبة خطأ 1%.",
                "why": "بسبب كون v_cm/v_d = 100 و CMRR = 10,000، نسبة الخطأ هي ببساطة 100/10,000 = 1%.",
                "numbers": "200 × 0.010 = 2.00 V و 0.02 × 1.000 = 0.02 V والمجموع 2.02 V."
              }
            }
          ],
          "finalAnswer": "$v_d = 10\\text{ mV},\\; v_{cm} = 1.00\\text{ V},\\; A_{cm} = 0.02,\\; V_o = 2.02\\text{ V}\\text{ (1\\% error)}$",
          "examTrap": "Never substitute $\\text{CMRR}_{\\text{dB}} = 80$ directly into $A_d / \\text{CMRR}$; always convert via $10^{80/20} = 10{,}000$.",
          "examTrapArabic": "لا تعوّض 80 dB مباشرة بالمقام! لازم تحوّلها إلى قيمة خطية أولاً: 10^(80/20) = 10,000."
        },
        {
          "id": "p1-1-boyl1",
          "source": "Boylestad 11th Ed.",
          "refNumber": "Ch. 10 · §10.2",
          "title": "50 Hz Common-Mode Hum Rejection & Output SNR",
          "statement": "A biomedical preamplifier has differential gain $A_d = 4000$ and $\\text{CMRR}_{\\text{dB}} = 95\\text{ dB}$. If a $1.5\\text{ mV}$ differential ECG signal arrives together with a $2\\text{ V}$ common-mode $50\\text{ Hz}$ hum, find the desired signal output, the unwanted hum output, and the output signal-to-noise ratio in dB.",
          "schematic": "difference",
          "schematicValues": {
            "R1": "R₁",
            "R2": "R₂",
            "R3": "R₃",
            "R4": "R₄"
          },
          "schematicCaption": "Differential preamplifier separating millivolt ECG signal from volts of 50 Hz common-mode hum.",
          "given": [
            "$A_d = 4000$",
            "$\\text{CMRR}_{\\text{dB}} = 95\\text{ dB}$",
            "$v_d = 1.5\\text{ mV}$",
            "$v_{cm} = 2\\text{ V}$"
          ],
          "required": [
            "$V_{o(\\text{sig})}$",
            "$V_{o(\\text{noise})}$",
            "Output $\\text{SNR}_{\\text{dB}}$"
          ],
          "steps": [
            {
              "label": "Compute linear CMRR and common-mode gain",
              "formulaLatex": "\\text{CMRR} = 10^{\\text{CMRR}_{\\text{dB}}/20}, \\qquad A_{cm} = \\frac{A_d}{\\text{CMRR}}",
              "formulaArabic": {
                "what": "حولنا 95 dB إلى النسبة الخطية ثم حسبنا كسب النمط المشترك A_cm.",
                "why": "حتى نتمكن من حساب مقدار ضوضاء الـ 50 Hz اللي تعبر للخرج.",
                "numbers": "95 ÷ 20 = 4.75 ونحسب 10^4.75."
              },
              "calcLatex": "\\text{CMRR} = 10^{4.75} = 56{,}234.13, \\qquad A_{cm} = \\frac{4000}{56{,}234.13} = 0.07113",
              "calcArabic": {
                "what": "وجدنا CMRR الخطية تساوي 56,234 وكسب الضوضاء A_cm = 0.07113.",
                "why": "هذا الكسب الصغير جداً يخمد إشارة الـ 50 Hz مقارنة بتكبير إشارة ECG أربعة آلاف مرة.",
                "numbers": "4000 ÷ 56,234.13 = 0.07113 بدون وحدة."
              }
            },
            {
              "label": "Calculate signal output, noise output, and output SNR",
              "formulaLatex": "V_{o(\\text{sig})} = A_d v_d, \\quad V_{o(\\text{noise})} = A_{cm} v_{cm}, \\quad \\text{SNR}_{\\text{dB}} = 20\\log_{10}\\!\\left(\\frac{V_{o(\\text{sig})}}{V_{o(\\text{noise})}}\\right)",
              "formulaArabic": {
                "what": "حسبنا جهد الإشارة بالخرج وجهد الضوضاء بالخرج ثم نسبة الإشارة إلى الضوضاء بالـ dB.",
                "why": "لأن الهدف العملي هو التأكد أن إشارة القلب واضحة جداً فوق الضوضاء.",
                "numbers": "نحوّل 1.5 mV إلى 1.5 × 10⁻³ V قبل الضرب، ونحوّل ناتج الضوضاء للملي فولت للمقارنة."
              },
              "calcLatex": "V_{o(\\text{sig})} = 4000(1.5\\times 10^{-3}) = 6.0\\text{ V}, \\quad V_{o(\\text{noise})} = 0.07113(2) = 142.3\\text{ mV}, \\quad \\text{SNR}_{\\text{dB}} = 20\\log_{10}\\!\\left(\\frac{6.0}{0.14226}\\right) = 32.5\\text{ dB}",
              "calcArabic": {
                "what": "طلعت إشارة ECG بالخرج 6.0 V بينما الضوضاء 142.3 mV فقط، يعني تحسنت نسبة الإشارة للضوضاء إلى 32.5 dB.",
                "why": "لاحظ العلاقة الذكية: دخلت الإشارة أسوأ من الضوضاء بـ -62.5 dB ومع CMRR قدره 95 dB صار الناتج 95 - 62.5 = 32.5 dB!",
                "numbers": "6.0 ÷ 0.14226 = 42.18؛ ثم 20log₁₀(42.18) = 32.50 dB."
              }
            }
          ],
          "finalAnswer": "$V_{o(\\text{sig})} = 6.0\\text{ V},\\; V_{o(\\text{noise})} = 142.3\\text{ mV},\\; \\text{SNR}_{\\text{dB}} = 32.5\\text{ dB}$"
        }
      ],
      "quiz": [
        {
          "id": "q1-1-1",
          "type": "Concept",
          "question": "Which internal stage of a standard op-amp provides its very low output impedance?",
          "options": [
            "Dual-input differential amplifier",
            "Intermediate voltage gain stage",
            "DC level shifter stage",
            "Complementary Class-B push-pull output stage"
          ],
          "answerIndex": 3,
          "explanation": "The push-pull emitter-follower output stage delivers current gain and low output impedance $r_o$; the input stage sets high $r_d$ and CMRR."
        },
        {
          "id": "q1-1-2",
          "type": "Numerical",
          "question": "An op-amp has $A_{ol} = 150{,}000$ and $A_{cm} = 0.5$. What is its linear $\\text{CMRR}$?",
          "options": [
            "$75{,}000$",
            "$300{,}000$",
            "$150{,}000$",
            "$30{,}000$"
          ],
          "answerIndex": 1,
          "explanation": "$\\text{CMRR} = A_{ol}/A_{cm} = 150{,}000 / 0.5 = 300{,}000$."
        },
        {
          "id": "q1-1-3",
          "type": "Trap",
          "question": "A student converts $\\text{CMRR} = 100{,}000$ to dB and gets $50\\text{ dB}$. What mistake occurred?",
          "options": [
            "Divided instead of multiplying by 20",
            "Used $10\\log_{10}$ (power formula) instead of $20\\log_{10}$ (voltage formula)",
            "Used natural log $\\ln$ instead of $\\log_{10}$",
            "Forgot to invert $A_{cm}$"
          ],
          "answerIndex": 1,
          "explanation": "CMRR is a ratio of voltage gains, so $\\text{CMRR}_{\\text{dB}} = 20\\log_{10}(100{,}000) = 100\\text{ dB}$, not $10\\log_{10}(100{,}000) = 50\\text{ dB}$."
        },
        {
          "id": "q1-1-4",
          "type": "Numerical",
          "question": "If $v_1 = 2.4\\text{ V}$ and $v_2 = 2.6\\text{ V}$, what are $v_d$ and $v_{cm}$?",
          "options": [
            "$v_d = 0.2\\text{ V},\\; v_{cm} = 2.5\\text{ V}$",
            "$v_d = -0.2\\text{ V},\\; v_{cm} = 2.5\\text{ V}$",
            "$v_d = 0.2\\text{ V},\\; v_{cm} = 5.0\\text{ V}$",
            "$v_d = 0.1\\text{ V},\\; v_{cm} = 2.4\\text{ V}$"
          ],
          "answerIndex": 0,
          "explanation": "$v_d = v_2 - v_1 = 2.6 - 2.4 = 0.2\\text{ V}$ and $v_{cm} = (v_1 + v_2)/2 = 5.0/2 = 2.5\\text{ V}$."
        },
        {
          "id": "q1-1-5",
          "type": "Concept",
          "question": "For an ideal op-amp, what are the values of $A_{ol}$, $r_d$, and $r_o$ respectively?",
          "options": [
            "$0,\\; \\infty,\\; \\infty$",
            "$\\infty,\\; 0,\\; \\infty$",
            "$\\infty,\\; \\infty,\\; 0$",
            "$10^5,\\; 2\\text{ M}\\Omega,\\; 75\\,\\Omega$"
          ],
          "answerIndex": 2,
          "explanation": "An ideal op-amp has infinite open-loop gain, infinite input impedance (zero input current), and zero output impedance. The last choice describes a practical 741."
        },
        {
          "id": "q1-1-6",
          "type": "Numerical",
          "question": "An op-amp specifies $\\text{CMRR}_{\\text{dB}} = 86\\text{ dB}$ and $A_{ol} = 200{,}000$. Approximately what is $A_{cm}$?",
          "options": [
            "$10.0$",
            "$1.0$",
            "$0.1$",
            "$20.0$"
          ],
          "answerIndex": 0,
          "explanation": "$\\text{CMRR} = 10^{86/20} = 10^{4.3} \\approx 19{,}953$. Thus $A_{cm} = 200{,}000 / 19{,}953 \\approx 10.02$."
        },
        {
          "id": "q1-1-7",
          "type": "Concept",
          "question": "In the practical op-amp equivalent circuit, what drives the output dependent voltage source?",
          "options": [
            "$A_{ol} v_{cm}$",
            "$A_{ol} (v_2 - v_1)$",
            "$A_{ol} (v_1 + v_2)$",
            "$r_d i_{in}$"
          ],
          "answerIndex": 1,
          "explanation": "The internal controlled source is $A_{ol} v_{id} = A_{ol}(v_+ - v_-) = A_{ol}(v_2 - v_1)$, amplifying the differential input."
        },
        {
          "id": "q1-1-8",
          "type": "Trap",
          "question": "Two identical $50\\text{ Hz}$ hum voltages of $+3\\text{ V}$ appear simultaneously at both inputs of an op-amp. Ideally, what is $v_d$?",
          "options": [
            "$+6\\text{ V}$",
            "$+3\\text{ V}$",
            "$+1.5\\text{ V}$",
            "$0\\text{ V}$"
          ],
          "answerIndex": 3,
          "explanation": "Because both terminals see the exact same voltage, $v_d = 3 - 3 = 0\\text{ V}$ while $v_{cm} = 3\\text{ V}$. Ideal CMRR completely rejects this."
        },
        {
          "id": "q1-1-9",
          "type": "Numerical",
          "question": "If $\\text{CMRR}$ increases from $60\\text{ dB}$ to $100\\text{ dB}$, by what factor does the linear common-mode rejection improve?",
          "options": [
            "$1.67\\times$",
            "$40\\times$",
            "$100\\times$",
            "$10{,}000\\times$"
          ],
          "answerIndex": 2,
          "explanation": "A $+40\\text{ dB}$ increase corresponds to $10^{40/20} = 10^2 = 100\\times$ larger linear CMRR."
        }
      ]
    },
    {
      "id": "t1-2",
      "code": "1.2",
      "title": "Ideal Op-Amp, Virtual Ground & Basic Closed-Loop Amplifiers",
      "shortTitle": "Inverting & Non-Inverting",
      "subtitle": "Golden rules of negative feedback, virtual short/ground, inverting, T-network inverting, and non-inverting stages.",
      "simulatorId": "ch1-inv-noninv",
      "theory": [
        {
          "heading": "The Two Golden Rules (Negative Feedback Only)",
          "body": "When negative feedback connects the output back to the inverting ($-$) terminal, the enormous open-loop gain $A_{ol}$ forces the op-amp to adjust $V_o$ until the two inputs are virtually equal. This gives the two Golden Rules for linear op-amp analysis:",
          "bullets": [
            "Current Rule ($i_+ = i_- = 0$): Because $r_d \\to \\infty$, zero current flows into or out of either input terminal.",
            "Voltage Rule ($v_+ = v_-$): Called the virtual short. If the non-inverting terminal is grounded ($v_+ = 0\\text{ V}$), the inverting node sits at $v_- = 0\\text{ V}$—this special case is called virtual ground (it carries $0\\text{ V}$ but sinks no current into ground!)."
          ],
          "examTip": "The voltage rule $v_+ = v_-$ holds ONLY under negative feedback in the linear region (output not saturated at $\\pm V_{sat}$). Never apply virtual ground to an open-loop comparator or Schmitt trigger!"
        },
        {
          "heading": "Inverting Amplifier & T-Network Extension",
          "body": "In the standard inverting amplifier, $V_{in}$ connects through $R_1$ to the virtual-ground node while $R_f$ feeds back from $V_o$. Because $v_- = 0$, input impedance equals $R_1$ and gain is $-R_f/R_1$. When very high gain is needed, a single $R_f$ becomes huge (several $\\text{M}\\Omega$, noisy and prone to drift). A T-network solves this using four moderate resistors.",
          "schematic": "inverting-t",
          "schematicValues": {
            "R1": "R₁",
            "R2": "R₂",
            "R3": "R₃",
            "R4": "R₄"
          },
          "caption": "Fig. 1.2: Inverting amplifier with T-network feedback (R_2, R_3, R_4) achieving high gain without multi-MΩ resistors."
        },
        {
          "heading": "Non-Inverting Amplifier",
          "body": "Applying $V_{in}$ directly to the ($+$) terminal keeps the output in phase ($0^\\circ$ shift) with the input and raises input impedance dramatically ($Z_{in} \\approx r_d(1 + A_{ol}B) \\to \\infty$). Resistors $R_f$ and $R_1$ form a voltage divider feeding fraction $B = R_1/(R_1 + R_f)$ back to the ($-$) terminal.",
          "schematic": "non-inverting",
          "schematicValues": {
            "R1": "R₁",
            "Rf": "R_f"
          },
          "caption": "Fig. 1.3: Non-inverting amplifier with feedback divider R_f and R_1; gain is always ≥ 1."
        }
      ],
      "formulas": [
        {
          "name": "Ideal Op-Amp Golden Rules",
          "latex": "i_+ = i_- = 0, \\qquad v_+ \\approx v_-",
          "note": "Valid only with negative feedback and unsaturated output ($|V_o| < V_{sat}$).",
          "arabic": {
            "what": "كتبنا القاعدتين الذهبيتين لتحليل الأوب-آمب المثالي: تيار الداخلين صفر وجهدهما متساوٍ.",
            "why": "لأن مقاومة الدخل ضخمة جداً (r_d → ∞) والكسب المفتوح هائل جداً (A_ol → ∞) مع وجود تغذية راجعة سالبة.",
            "numbers": "إذا كان الطرف الموجب مربوطاً بالأرض (0 V)، يصبح الطرف السالب أرضي افتراضي (Virtual Ground) جهده 0 V لكن لا يمرر تياراً للأرض.",
            "examTrap": "ممنوع تطبيق v_+ = v_- في المقارن (Comparator) أو قداحة شميت (Schmitt Trigger) لأن ما بيهم تغذية راجعة سالبة!"
          }
        },
        {
          "name": "Inverting Amplifier Closed-Loop Gain",
          "latex": "A_{v(\\text{inv})} = \\frac{v_o}{v_i} = -\\frac{R_f}{R_1}, \\qquad Z_{in} = R_1",
          "note": "Negative sign denotes $180^\\circ$ phase inversion; $Z_{in}$ is set directly by $R_1$.",
          "arabic": {
            "what": "قانون كسب المكبر العاكس وممانعة دخله.",
            "why": "لأن التيار المار في R_1 يساوي v_i/R_1 وبما أن i_- = 0 فهو نفسه يمر في R_f نحو الخرج فيعطي v_o = -i_1 R_f.",
            "numbers": "يجب وضع R_f و R_1 بنفس الوحدة (كلاهما kΩ أو كلاهما Ω) حتى تُختصر الوحدات ويطلع الكسب بدون وحدة.",
            "examTrap": "لا تنسى الإشارة السالبة! وهي تعني فرق طور 180^° بين الدخل والخرج."
          }
        },
        {
          "name": "T-Network Inverting Amplifier Gain",
          "latex": "A_v = \\frac{v_o}{v_i} = -\\frac{R_2}{R_1}\\left(1 + \\frac{R_4}{R_2} + \\frac{R_4}{R_3}\\right)",
          "note": "Equivalent effective feedback resistance is $R_{f(\\text{eq})} = R_2 + R_4 + \\frac{R_2 R_4}{R_3}$.",
          "arabic": {
            "what": "قانون كسب المكبر العاكس المزوّد بشبكة T في مسار التغذية الراجعة.",
            "why": "لتحقيق كسب عالٍ جداً باستعمال مقاومات عملية متوسطة القيمة بدل مقاومة واحدة ضخمة بوحدة MΩ تسبب ضوضاء وتأثر بالرطوبة.",
            "numbers": "كل المقاومات R_1, R_2, R_3, R_4 تُعوّض بنفس الوحدة (kΩ)؛ لاحظ أن العامل الإضافي (1 + R_4/R_2 + R_4/R_3) يضاعف الكسب الأساسي -R_2/R_1."
          }
        },
        {
          "name": "Non-Inverting Amplifier Closed-Loop Gain",
          "latex": "A_{v(\\text{ni})} = \\frac{v_o}{v_i} = 1 + \\frac{R_f}{R_1}",
          "note": "Always $\\ge 1$ and in phase ($0^\\circ$ shift) with the input signal.",
          "arabic": {
            "what": "قانون كسب المكبر غير العاكس.",
            "why": "لأن مجزّئ الجهد يعيد جزءاً من الخرج v_- = v_o (R_1)/(R_1 + R_f) ليتساوى مع v_i = v_+, وبعد الترتيب نحصل على 1 + R_f/R_1.",
            "numbers": "وحّد وحدات R_f و R_1 قبل القسمة، وتأكد أن الناتج دائماً أكبر أو يساوي 1.",
            "examTrap": "انتبه: هذا الكسب يُسمّى أيضاً كسب الضوضاء (Noise Gain)، ولا يمكن جعله أقل من 1 (عكس المكبر العاكس)."
          }
        },
        {
          "name": "Feedback Fraction & Loop Gain",
          "latex": "B = \\frac{R_1}{R_1 + R_f}, \\qquad A_{cl(\\text{ni})} = \\frac{1}{B} = 1 + \\frac{R_f}{R_1}",
          "note": "Connects circuit resistors to classic feedback theory ($A_{cl} = A_{ol}/(1 + A_{ol}B) \\approx 1/B$).",
          "arabic": {
            "what": "ربطنا نسب المقاومات بمعامل التغذية الراجعة B (Attenuation Factor).",
            "why": "حتى نحلل الاستقرار وعرض النطاق (Bandwidth) ومعادلة الكسب الدقيق باستخدام نظرية التغذية الراجعة.",
            "numbers": "قيمة B دائماً تقع بين 0 و 1، فمقلوبها 1/B يطلع أكبر أو يساوي 1."
          }
        },
        {
          "name": "Exact Finite-$A_{ol}$ Inverting Gain",
          "latex": "A_{cl} = \\frac{-R_f/R_1}{1 + \\dfrac{1 + R_f/R_1}{A_{ol}}}",
          "note": "Shows accuracy error when $A_{ol}$ is finite rather than infinite.",
          "arabic": {
            "what": "الصيغة الدقيقة لكسب المكبر العاكس عند أخذ القيمة المحدودة لـ A_ol بالحسبان.",
            "why": "تبيّن متى يبدأ التقريب المثالي يفقد دقته (عند الترددات العالية أو الكسب العالي جداً حيث يصغر A_ol).",
            "numbers": "عندما يكون A_ol ≫ (1 + R_f/R_1) يصير الكسر الصغير بالمقام مقارباً للصفر ونرجع للقانون المثالي -R_f/R_1."
          }
        }
      ],
      "problems": [
        {
          "id": "p1-2-lec2",
          "source": "Lecture Example",
          "refNumber": "Example 2",
          "title": "T-Network Inverting Op-Amp Gain Derivation & Evaluation",
          "statement": "For the inverting amplifier using a T-network feedback ($R_1, R_2, R_3, R_4$ with intermediate node $v_x$), derive the closed-loop voltage gain expression $v_o / v_i$. Then evaluate $A_v$ if $R_1 = 10\\text{ k}\\Omega$, $R_2 = 100\\text{ k}\\Omega$, $R_3 = 10\\text{ k}\\Omega$, and $R_4 = 100\\text{ k}\\Omega$.",
          "schematic": "inverting-t",
          "schematicValues": {
            "R1": "10 kΩ",
            "R2": "100 kΩ",
            "R3": "10 kΩ",
            "R4": "100 kΩ"
          },
          "schematicCaption": "Lecture Example 2: T-network inverting amplifier with node v_x between R_2, R_3, R_4.",
          "given": [
            "Ideal op-amp ($v_- = v_+ = 0$, $i_- = 0$)",
            "$R_1 = 10\\text{ k}\\Omega$, $R_2 = 100\\text{ k}\\Omega$",
            "$R_3 = 10\\text{ k}\\Omega$, $R_4 = 100\\text{ k}\\Omega$"
          ],
          "required": [
            "Derive $A_v = v_o / v_i$",
            "Compute numerical $A_v$"
          ],
          "simulatorId": "ch1-inv-noninv",
          "steps": [
            {
              "label": "Apply KCL at the inverting input (virtual ground $v_- = 0$)",
              "formulaLatex": "\\frac{v_i - 0}{R_1} + \\frac{v_x - 0}{R_2} = 0 \\implies v_x = -\\frac{R_2}{R_1} v_i",
              "formulaArabic": {
                "what": "طبقنا قانون كيرشوف للتيار (KCL) عند عقدة الإدخال السالب اللي جهدها صفر (أرضي افتراضي).",
                "why": "لأن تيار دخل الأوب-آمب صفر، كل التيار القادم من v_i عبر R_1 يكمل طريقه عبر R_2 نحو العقدة v_x.",
                "numbers": "التعبير رمزي بالكامل بالاشتقاق؛ إشارة السالب تظهر لأن v_x عكس قطبية v_i."
              },
              "calcLatex": "i_1 = \\frac{v_i}{R_1} = -\\frac{v_x}{R_2} \\implies v_x = -\\frac{R_2}{R_1} v_i",
              "calcArabic": {
                "what": "رتبنا المعادلة لاستخراج جهد العقدة الوسطى v_x بدلالة جهد الدخل v_i.",
                "why": "حتى نقدر نعوض v_x في معادلة KCL الثانية ونحذف المتغير المساعد.",
                "numbers": "نضرب الطرفين في -R_2 للحصول على v_x = -(R_2/R_1)v_i."
              }
            },
            {
              "label": "Apply KCL at the T-junction node $v_x$",
              "formulaLatex": "\\frac{v_x - 0}{R_2} + \\frac{v_x - 0}{R_3} + \\frac{v_x - v_o}{R_4} = 0",
              "formulaArabic": {
                "what": "طبقنا قانون كيرشوف للتيار عند العقدة الوسطى v_x المتصلة بالمقاومات R_2, R_3, R_4.",
                "why": "لأنها تربط v_x بالأرضي (عبر R_3) وبالأرضي الافتراضي (عبر R_2) وبالخرج v_o (عبر R_4).",
                "numbers": "مجموع التيارات الخارجة من العقدة v_x يساوي صفراً."
              },
              "calcLatex": "\\frac{v_o}{R_4} = v_x\\!\\left(\\frac{1}{R_2} + \\frac{1}{R_3} + \\frac{1}{R_4}\\right) \\implies v_o = v_x\\!\\left(1 + \\frac{R_4}{R_2} + \\frac{R_4}{R_3}\\right)",
              "calcArabic": {
                "what": "عزلنا v_o بالطرف الأيسر وضربنا المعادلة كلها في R_4.",
                "why": "حتى نربط الخرج مباشرة بالجهد الوسطى v_x.",
                "numbers": "R_4(1/R_4) = 1، فتظهر الحدود (1 + R_4/R_2 + R_4/R_3)."
              }
            },
            {
              "label": "Substitute $v_x$ and evaluate numerically",
              "formulaLatex": "A_v = \\frac{v_o}{v_i} = -\\frac{R_2}{R_1}\\left(1 + \\frac{R_4}{R_2} + \\frac{R_4}{R_3}\\right)",
              "formulaArabic": {
                "what": "عوضنا قيمة v_x = -(R_2/R_1)v_i في معادلة الخرج لاستخراج الكسب النهائي.",
                "why": "هذه الصيغة القياسية للمكبر العاكس ذي شبكة T كما وردت في المحاضرة.",
                "numbers": "الآن نعوض القيم الرقمية بوحدة kΩ (تُختصر الوحدات داخل كل كسر)."
              },
              "calcLatex": "A_v = -\\frac{100}{10}\\left(1 + \\frac{100}{100} + \\frac{100}{10}\\right) = -10(1 + 1 + 10) = -120",
              "calcArabic": {
                "what": "طلع الكسب الكلي يساوي -120 باستخدام مقاومة قصوى قدرها 100 kΩ فقط!",
                "why": "لو أردنا نفس الكسب بمكبر عاكس تقليدي لاحتجنا R_f = 120 × 10 kΩ = 1.2 MΩ!",
                "numbers": "100/10 = 10، وداخل القوس 1 + 1 + 10 = 12، وحاصل الضرب -10 × 12 = -120."
              }
            }
          ],
          "finalAnswer": "$A_v = -\\dfrac{R_2}{R_1}\\left(1 + \\dfrac{R_4}{R_2} + \\dfrac{R_4}{R_3}\\right)$; for given values, $A_v = -120$",
          "examTrap": "Do not forget the $+1$ term inside the parentheses when applying KCL at $v_x$; omitting $v_x/R_4$ gives an incorrect gain.",
          "examTrapArabic": "لا تنسى الحد +1 داخل القوس الناتج من v_x/R_4؛ نسيانه ينقص الكسب بمقدار R_2/R_1."
        },
        {
          "id": "p1-2-lec3",
          "source": "Lecture Example",
          "refNumber": "Example 3",
          "title": "Designing an Inverting Amplifier with Maximum Input Current Limit",
          "statement": "Design an inverting op-amp amplifier with a closed-loop voltage gain of $A_v = -5$. The input signal is $v_s = 0.1\\sin(\\omega t)\\text{ V}$, and the maximum allowable input current through $R_1$ is $i_{1(\\max)} = 5\\,\\mu\\text{A}$. Find the required resistors $R_1$ and $R_2$ ($R_f$).",
          "schematic": "inverting",
          "schematicValues": {
            "R1": "20 kΩ",
            "Rf": "100 kΩ",
            "rfLabel": "R₂ (R_f)"
          },
          "schematicCaption": "Lecture Example 3: Designed inverting stage with R_1 = 20 kΩ and R_2 = 100 kΩ.",
          "given": [
            "$A_v = -5$",
            "$v_s = 0.1\\sin(\\omega t)\\text{ V}$",
            "$i_{1(\\max)} = 5\\,\\mu\\text{A}$"
          ],
          "required": [
            "Input resistor $R_1$",
            "Feedback resistor $R_2$ ($R_f$)"
          ],
          "simulatorId": "ch1-inv-noninv",
          "steps": [
            {
              "label": "Calculate $R_1$ from the peak input voltage and current limit",
              "formulaLatex": "R_1 = \\frac{v_{s(\\max)}}{i_{1(\\max)}}",
              "formulaArabic": {
                "what": "حسبنا قيمة مقاومة الدخل R_1 بقسمة أقصى جهد للدخل على أقصى تيار مسموح.",
                "why": "لأن العقدة السالبة هي أرضي افتراضي (0 V)، فجهد الدخل كله يسقط على R_1 فقط.",
                "numbers": "أقصى قيمة لدالة sin(ω t) هي 1، فـ v_s(max) = 0.1 V، ونحوّل 5 μA إلى 5 × 10⁻⁶ A.",
                "examTrap": "لا تستخدم RMS هنا! السؤال أعطى القيمة العظمى (peak) للموجة الجيبية 0.1 V وتياراً أقصى i_1(max)."
              },
              "calcLatex": "R_1 = \\frac{0.1\\text{ V}}{5 \\times 10^{-6}\\text{ A}} = 20{,}000\\,\\Omega = 20\\text{ k}\\Omega",
              "calcArabic": {
                "what": "طلعت مقاومة الدخل R_1 تساوي 20 kΩ.",
                "why": "هذه أقل قيمة تضمن ألا يتجاوز التيار 5 μA عند قمة الموجة الجيبية.",
                "numbers": "0.1 ÷ (5 × 10⁻⁶) = 0.02 × 10⁶ = 20,000 Ω = 20 kΩ."
              }
            },
            {
              "label": "Find feedback resistor $R_2$ from the required gain",
              "formulaLatex": "A_v = -\\frac{R_2}{R_1} \\implies R_2 = |A_v| \\cdot R_1",
              "formulaArabic": {
                "what": "استخرجنا مقاومة التغذية الراجعة R_2 بضرب مقدار الكسب في R_1.",
                "why": "لأن نسبة R_2 / R_1 هي اللي تحدد مقدار التكبير في المكبر العاكس.",
                "numbers": "المقاومة دائماً موجبة فنأخذ القيمة المطلقة |-5| = 5."
              },
              "calcLatex": "R_2 = 5 \\times 20\\text{ k}\\Omega = 100\\text{ k}\\Omega",
              "calcArabic": {
                "what": "طلعت مقاومة التغذية الراجعة R_2 تساوي 100 kΩ.",
                "why": "لنتأكد: A_v = -100 kΩ / 20 kΩ = -5 وأقصى خرج v_o = -0.5sin(ω t) V.",
                "numbers": "5 × 20 kΩ = 100 kΩ."
              }
            }
          ],
          "finalAnswer": "$R_1 = 20\\text{ k}\\Omega, \\qquad R_2 = 100\\text{ k}\\Omega$"
        },
        {
          "id": "p1-2-lec4",
          "source": "Lecture Example",
          "refNumber": "Example 4",
          "title": "Non-Inverting Amplifier Voltage Gain & Lecture Unit Discrepancy",
          "statement": "A non-inverting op-amp amplifier has $R_f = 240\\text{ k}\\Omega$ and $R_1 = 2.4\\text{ k}\\Omega$. Calculate the closed-loop voltage gain and the output voltage when the printed problem states an input of $V_i = 120\\text{ mV}$ (note: the printed lecture solution substitutes $V_i = 120\\,\\mu\\text{V}$).",
          "schematic": "non-inverting",
          "schematicValues": {
            "R1": "2.4 kΩ",
            "Rf": "240 kΩ"
          },
          "schematicCaption": "Lecture Example 4: Non-inverting stage with A_cl = 101.",
          "given": [
            "$R_f = 240\\text{ k}\\Omega$",
            "$R_1 = 2.4\\text{ k}\\Omega$",
            "Statement: $V_i = 120\\text{ mV}$",
            "Lecture solution: $V_i = 120\\,\\mu\\text{V}$"
          ],
          "required": [
            "Closed-loop gain $A_{cl}$",
            "Output voltage $V_o$ (both cases shown clearly)"
          ],
          "simulatorId": "ch1-inv-noninv",
          "steps": [
            {
              "label": "Calculate the non-inverting closed-loop gain",
              "formulaLatex": "A_{cl} = 1 + \\frac{R_f}{R_1}",
              "formulaArabic": {
                "what": "حسبنا الكسب المغلق للمكبر غير العاكس.",
                "why": "لأن الدخل مربوط على الطرف غير العاكس (+) وليس العاكس (−).",
                "numbers": "المقاومتان بوحدة kΩ فتُختصر الوحدة مباشرة.",
                "examTrap": "لا تنسى الـ +1! كتابة 240/2.4 = 100 فقط هو خطأ المكبر العاكس."
              },
              "calcLatex": "A_{cl} = 1 + \\frac{240\\text{ k}\\Omega}{2.4\\text{ k}\\Omega} = 1 + 100 = 101",
              "calcArabic": {
                "what": "طلع الكسب الكلي يساوي 101 (موجب وبنفس طور الدخل).",
                "why": "لأن نسبة 240 / 2.4 = 100 ونضيف لها 1.",
                "numbers": "240 ÷ 2.4 = 100 ⇒ 1 + 100 = 101."
              }
            },
            {
              "label": "Compute output voltage (printed solution vs. literal statement)",
              "formulaLatex": "V_o = A_{cl} \\cdot V_i",
              "formulaArabic": {
                "what": "ضربنا الكسب في جهد الإدخال لإيجاد الخرج لكلتا الحالتين (حل المحاضرة المطبوع والنص الحرفي).",
                "why": "حتى تنتبه للفرق بالوحدات في ملزمة المحاضرة وتكتب الحل بدقة بالامتحان.",
                "numbers": "مع 120 μV = 120 × 10⁻⁶ V يطلع الخرج 12.12 mV؛ ومع 120 mV = 0.12 V يطلع الخرج المثالي 12.12 V."
              },
              "calcLatex": "\\text{Lecture sol. } (120\\,\\mu\\text{V}):\\; V_o = 101(120\\times 10^{-6}) = 12.12\\text{ mV} \\\\ \\text{Literal text } (120\\text{ mV}):\\; V_o = 101(0.120) = 12.12\\text{ V}",
              "calcArabic": {
                "what": "في حل المحاضرة المطبوع تم تعويض 120 μV فنتج 12.12 mV؛ أما حرفياً بـ 120 mV فالناتج المثالي 12.12 V.",
                "why": "المهم بالامتحان أن تراقب وحدة V_i وتفحص هل V_o يتجاوز جهد التغذية (Saturation) أم لا!",
                "numbers": "101 × 120 = 12,120؛ إذا بالـ μV تصبح 12.12 mV وإذا بالـ mV تصبح 12.12 V."
              }
            }
          ],
          "finalAnswer": "$A_{cl} = 101$; Lecture printed solution ($120\\,\\mu\\text{V}$): $V_o = 12.12\\text{ mV}$ | Literal ($120\\text{ mV}$): $V_o = 12.12\\text{ V}$",
          "examTrap": "Lecture PDF typo alert! The problem prints $120\\text{ mV}$, while the worked solution substitutes $120\\,\\mu\\text{V}$. With true $120\\text{ mV}$, ideal $V_o = 12.12\\text{ V}$—which saturates near $\\pm 10\\text{–}11\\text{ V}$ if powered by $\\pm 12\\text{ V}$ supplies (linear only on $\\pm 15\\text{ V}$ supplies)!",
          "examTrapArabic": "تنبيه خطأ مطبعي بالملزمة! نص المثال يكتب 120 mV بينما الحل المطبوع يعوّض 120 μV فيطلع 12.12 mV. إذا طبقت 120 mV فعلاً يطلع الخرج المثالي 12.12 V (ويدخل بحالة إشباع Saturation إذا كان المصدر ± 12 V، بينما يبقى خطياً مع ± 15 V)."
        },
        {
          "id": "p1-2-floyd2",
          "source": "Floyd 9th Ed.",
          "refNumber": "Ch. 12 · §12-4",
          "title": "Two-Stage Cascaded Non-Inverting & Inverting Amplifier",
          "statement": "A two-stage op-amp amplifier cascades a non-inverting stage ($R_1 = 10\\text{ k}\\Omega, R_f = 39\\text{ k}\\Omega$) into an inverting stage ($R_1 = 10\\text{ k}\\Omega, R_f = 100\\text{ k}\\Omega$). Find the overall voltage gain $A_{vT}$, the output peak-to-peak voltage for $v_{in} = 50\\text{ mV}_{pp}$, and the phase shift relative to the input.",
          "schematic": "non-inverting",
          "schematicValues": {
            "R1": "10 kΩ",
            "Rf": "39 kΩ"
          },
          "schematicCaption": "First stage (non-inverting, A_v1 = 4.9) feeds the inverting stage (A_v2 = -10).",
          "given": [
            "Stage 1 (NI): $R_1 = 10\\text{ k}\\Omega,\\; R_f = 39\\text{ k}\\Omega$",
            "Stage 2 (INV): $R_1 = 10\\text{ k}\\Omega,\\; R_f = 100\\text{ k}\\Omega$",
            "$v_{in} = 50\\text{ mV}_{pp}$"
          ],
          "required": [
            "Overall gain $A_{vT}$",
            "Output $v_{out}$ ($V_{pp}$)",
            "Phase shift"
          ],
          "steps": [
            {
              "label": "Compute each stage gain independently",
              "formulaLatex": "A_{v1} = 1 + \\frac{R_{f1}}{R_{11}}, \\qquad A_{v2} = -\\frac{R_{f2}}{R_{12}}",
              "formulaArabic": {
                "what": "حسبنا كسب المرحلة الأولى (غير عاكسة) وكسب المرحلة الثانية (عاكسة).",
                "why": "لأن ممانعة خرج الأوب-آمب الأول شبه صفر، فلا يحدث تحميل (Loading) عند ربط المرحلة الثانية به.",
                "numbers": "جميع المقاومات بوحدة kΩ."
              },
              "calcLatex": "A_{v1} = 1 + \\frac{39}{10} = 4.9, \\qquad A_{v2} = -\\frac{100}{10} = -10",
              "calcArabic": {
                "what": "الأولى تكبّر 4.9 مرة بدون قلب طور، والثانية تكبّر 10 مرات مع قلب طور.",
                "why": "وجود المرحلة غير العاكسة بالبداية يعطي ممانعة دخل عالية جداً للمصدر.",
                "numbers": "1 + 3.9 = 4.9 و -100/10 = -10."
              }
            },
            {
              "label": "Multiply gains and find output voltage",
              "formulaLatex": "A_{vT} = A_{v1} \\cdot A_{v2}, \\qquad v_{out} = |A_{vT}| \\cdot v_{in}",
              "formulaArabic": {
                "what": "ضربنا كسبي المرحلتين لإيجاد الكسب الكلي ثم ضربناه بجهد الدخل.",
                "why": "في المراحل المتتالية (Cascaded) الكسب الكلي هو حاصل الضرب وليس الجمع!",
                "numbers": "50 mV_pp = 0.050 V_pp.",
                "examTrap": "انتبه: الكسب الكلي يُضرب ولا يُجمع (4.9 × (-10) = -49 وليس -5.1)."
              },
              "calcLatex": "A_{vT} = (4.9)(-10) = -49, \\qquad v_{out} = 49 \\times 0.050\\text{ V}_{pp} = 2.45\\text{ V}_{pp}\\; (180^\\circ\\text{ out of phase})",
              "calcArabic": {
                "what": "الكسب الكلي -49، والخرج 2.45 V_pp مع فرق طور 180^° عن الدخل.",
                "why": "الإشارة السالبة الواحدة من المرحلة الثانية هي التي قلبت الطور الكلي.",
                "numbers": "49 × 50 mV = 2450 mV = 2.45 V_pp."
              }
            }
          ],
          "finalAnswer": "$A_{vT} = -49, \\quad v_{out} = 2.45\\text{ V}_{pp}, \\quad \\phi = 180^\\circ$"
        }
      ],
      "quiz": [
        {
          "id": "q1-2-1",
          "type": "Concept",
          "question": "What does \"virtual ground\" mean at the inverting input of an inverting op-amp amplifier?",
          "options": [
            "The node is physically soldered to earth ground",
            "The node sits at $0\\text{ V}$ due to negative feedback, but draws zero current into ground",
            "The op-amp output voltage is always $0\\text{ V}$",
            "The input impedance is infinite"
          ],
          "answerIndex": 1,
          "explanation": "Virtual ground means $v_- \\approx v_+ = 0\\text{ V}$ because $A_{ol} \\to \\infty$, yet $i_- = 0$ so no current actually enters the ground terminal through the op-amp."
        },
        {
          "id": "q1-2-2",
          "type": "Numerical",
          "question": "An inverting amplifier has $R_1 = 15\\text{ k}\\Omega$ and $R_f = 90\\text{ k}\\Omega$. What are $A_v$ and $Z_{in}$?",
          "options": [
            "$A_v = -6,\\; Z_{in} = 15\\text{ k}\\Omega$",
            "$A_v = +7,\\; Z_{in} \\to \\infty$",
            "$A_v = -6,\\; Z_{in} = 105\\text{ k}\\Omega$",
            "$A_v = -7,\\; Z_{in} = 15\\text{ k}\\Omega$"
          ],
          "answerIndex": 0,
          "explanation": "$A_v = -R_f/R_1 = -90/15 = -6$. Because $v_- = 0\\text{ V}$ (virtual ground), the input source sees only $R_1 = 15\\text{ k}\\Omega$."
        },
        {
          "id": "q1-2-3",
          "type": "Concept",
          "question": "Why is a T-network used in the feedback path of an inverting op-amp amplifier?",
          "options": [
            "To invert the phase back to $0^\\circ$",
            "To obtain very high voltage gain without using impractically large multi-$\\text{M}\\Omega$ resistors",
            "To increase the input impedance above $R_1$",
            "To eliminate DC offset voltage"
          ],
          "answerIndex": 1,
          "explanation": "The T-network multiplies the effective feedback resistance via $R_2 + R_4 + R_2R_4/R_3$, avoiding huge noisy resistors."
        },
        {
          "id": "q1-2-4",
          "type": "Numerical",
          "question": "In a T-network inverting amp with $R_1 = 10\\text{ k}\\Omega, R_2 = 50\\text{ k}\\Omega, R_3 = 5\\text{ k}\\Omega, R_4 = 50\\text{ k}\\Omega$, what is $A_v$?",
          "options": [
            "$-5$",
            "$-12$",
            "$-60$",
            "$-55$"
          ],
          "answerIndex": 2,
          "explanation": "$A_v = -(50/10)(1 + 50/50 + 50/5) = -5(1 + 1 + 10) = -60$."
        },
        {
          "id": "q1-2-5",
          "type": "Trap",
          "question": "A non-inverting amplifier has $R_f = 100\\text{ k}\\Omega$ and $R_1 = 10\\text{ k}\\Omega$. What is its closed-loop gain?",
          "options": [
            "$-10$",
            "$+10$",
            "$+11$",
            "$+0.91$"
          ],
          "answerIndex": 2,
          "explanation": "Non-inverting gain is $1 + R_f/R_1 = 1 + 100/10 = +11$, never $R_f/R_1 = 10$."
        },
        {
          "id": "q1-2-6",
          "type": "Concept",
          "question": "What is the minimum closed-loop voltage gain achievable with a standard non-inverting op-amp amplifier?",
          "options": [
            "$0$",
            "$0.5$",
            "$1$",
            "$2$"
          ],
          "answerIndex": 2,
          "explanation": "Setting $R_f = 0$ (or $R_1 = \\infty$) gives $A_v = 1 + 0 = 1$ (a voltage follower). Gains below $1$ require an inverting stage or input divider."
        },
        {
          "id": "q1-2-7",
          "type": "Numerical",
          "question": "If an inverting amplifier requires $A_v = -8$ and $v_s(\\max) = 0.2\\text{ V}$ with $i_{1(\\max)} = 10\\,\\mu\\text{A}$, find $R_1$ and $R_f$.",
          "options": [
            "$R_1 = 20\\text{ k}\\Omega,\\; R_f = 160\\text{ k}\\Omega$",
            "$R_1 = 2\\text{ k}\\Omega,\\; R_f = 16\\text{ k}\\Omega$",
            "$R_1 = 20\\text{ k}\\Omega,\\; R_f = 140\\text{ k}\\Omega$",
            "$R_1 = 160\\text{ k}\\Omega,\\; R_f = 20\\text{ k}\\Omega$"
          ],
          "answerIndex": 0,
          "explanation": "$R_1 = 0.2\\text{ V} / 10\\,\\mu\\text{A} = 20\\text{ k}\\Omega$ and $R_f = 8 \\times 20\\text{ k}\\Omega = 160\\text{ k}\\Omega$."
        },
        {
          "id": "q1-2-8",
          "type": "Numerical",
          "question": "What is the feedback fraction $B$ for a non-inverting amplifier with $R_f = 9\\text{ k}\\Omega$ and $R_1 = 1\\text{ k}\\Omega$?",
          "options": [
            "$0.9$",
            "$0.1$",
            "$10$",
            "$0.11$"
          ],
          "answerIndex": 1,
          "explanation": "$B = R_1 / (R_1 + R_f) = 1 / (1 + 9) = 0.1$, and $A_{cl} = 1/B = 10$."
        },
        {
          "id": "q1-2-9",
          "type": "Trap",
          "question": "An amplifier with $\\pm 12\\text{ V}$ supplies has $A_{cl} = 101$ and input $V_i = 120\\text{ mV}$ DC. What actually happens at the output?",
          "options": [
            "$V_o$ reaches $12.12\\text{ V}$ cleanly",
            "$V_o$ clips/saturates near $+10\\text{ to }11\\text{ V}$ (below $+V_{CC}$)",
            "$V_o = 12.12\\text{ mV}$",
            "$V_o$ drops to $0\\text{ V}$"
          ],
          "answerIndex": 1,
          "explanation": "Ideal calculation gives $101 \\times 0.12\\text{ V} = 12.12\\text{ V}$, which exceeds the $\\pm 12\\text{ V}$ rail, driving a practical op-amp into positive saturation."
        }
      ]
    },
    {
      "id": "t1-3",
      "code": "1.3",
      "title": "Summing, Averaging & Difference Amplifiers",
      "shortTitle": "Summing & Difference",
      "subtitle": "Virtual-ground input isolation, scaling adders, averagers, difference amplifier design, and resistor-mismatch CMRR.",
      "simulatorId": "ch1-inv-noninv",
      "theory": [
        {
          "heading": "Summing, Scaling Adder & Averaging Amplifiers",
          "body": "Adding multiple input resistors to the inverting virtual-ground node lets KCL sum the branch currents without crosstalk: each input sees only its own resistor to $0\\text{ V}$, totally isolated from the other sources.",
          "bullets": [
            "Unity-gain summing amplifier: $R_1 = R_2 = \\cdots = R_n = R_f \\implies V_{out} = -(V_1 + V_2 + \\cdots + V_n)$.",
            "Scaling adder (weighted summer): Unequal resistors weight each input independently by $-R_f/R_k$—the core principle of R-2R/binary-weighted DACs.",
            "Averaging amplifier: Equal input resistors $R$ with $R_f = R/n \\implies V_{out} = -\\frac{1}{n}(V_1 + V_2 + \\cdots + V_n)$."
          ],
          "schematic": "summing",
          "schematicValues": {
            "R1": "R₁",
            "R2": "R₂",
            "R3": "R₃",
            "Rf": "R_f"
          },
          "caption": "Fig. 1.4: Three-input inverting summing amplifier; virtual ground prevents interaction between V_1, V_2, V_3."
        },
        {
          "heading": "Difference Amplifier & Resistor Matching for High CMRR",
          "body": "The single op-amp difference amplifier subtracts two signals using superposition: $v_{I1}$ sees an inverting stage while $v_{I2}$ sees a voltage divider followed by a non-inverting stage. Common-mode rejection is infinite only when the bridge condition $R_2/R_1 = R_4/R_3$ holds exactly.",
          "schematic": "difference",
          "schematicValues": {
            "R1": "R₁",
            "R2": "R₂",
            "R3": "R₃",
            "R4": "R₄"
          },
          "caption": "Fig. 1.5: Difference amplifier; exact balance requires R_2/R_1 = R_4/R_3.",
          "examTip": "Even a 1% mismatch in a single resistor drastically ruins CMRR (dropping it from $\\infty$ down to around 40–50 dB!). That is why instrumentation amplifiers (Ch. 3) use laser-trimmed matched resistors."
        }
      ],
      "formulas": [
        {
          "name": "General Weighted Summing Amplifier (Scaling Adder)",
          "latex": "V_{out} = -R_f\\left(\\frac{V_1}{R_1} + \\frac{V_2}{R_2} + \\cdots + \\frac{V_n}{R_n}\\right)",
          "note": "Each input receives its own independent gain $-R_f / R_k$.",
          "arabic": {
            "what": "كتبنا معادلة جامع الجهود الموزون (Scaling Adder) كمجموع التيارات مضروباً في -R_f.",
            "why": "لأن جميع التيارات تتجمع عند الأرضي الافتراضي (0 V) وتمر معاً داخل مقاومة التغذية الراجعة R_f.",
            "numbers": "وحّد وحدات المقاومات (kΩ)؛ كل نسبة R_f/R_k تكون بلا وحدة وتضرب جهد مدخلها فقط."
          }
        },
        {
          "name": "Unity-Gain Summing Amplifier",
          "latex": "V_{out} = -(V_1 + V_2 + \\cdots + V_n) \\quad (R_1 = R_2 = \\cdots = R_f)",
          "note": "Special case when every input resistor equals $R_f$.",
          "arabic": {
            "what": "المعادلة المبسطة للجمع المباشر مع قلب الإشارة عندما تتساوى كل المقاومات.",
            "why": "لأن كل نسبة R_f/R_k تصبح تساوي 1.",
            "numbers": "اجمع الجهود الجبرية مع الانتباه لإشارة كل جهد (+ أو -) ثم اقلب إشارة الناتج الكلي."
          }
        },
        {
          "name": "Averaging Amplifier",
          "latex": "V_{out} = -\\frac{V_1 + V_2 + \\cdots + V_n}{n} \\quad \\left(R_1 = \\cdots = R_n = R,\\; R_f = \\frac{R}{n}\\right)",
          "note": "Produces the negative arithmetic mean of $n$ input voltages.",
          "arabic": {
            "what": "قانون مكبر المعدّل (Averaging Amplifier) الذي يقسم مجموع n مدخلات على عددها n.",
            "why": "باختيار R_f = R/n يصبح وزن كل مدخل R_f/R = 1/n.",
            "numbers": "إذا كان عندك 3 مداخل و R = 30 kΩ، نختار R_f = 30/3 = 10 kΩ."
          }
        },
        {
          "name": "General Difference Amplifier Output (Superposition)",
          "latex": "v_o = \\left(1 + \\frac{R_2}{R_1}\\right)\\left(\\frac{R_4/R_3}{1 + R_4/R_3}\\right)v_{I2} - \\frac{R_2}{R_1}v_{I1}",
          "note": "Valid even when resistors are mismatched ($k_2 v_{I2} - k_1 v_{I1}$).",
          "arabic": {
            "what": "معادلة خرج المكبر التفاضلي العامة باستخدام مبدأ التراكب (Superposition).",
            "why": "مهمة جداً في مسائل عدم تطابق المقاومات وحساب CMRR العملي للمكبر التفاضلي.",
            "numbers": "لاحظ أن المعامل الأول (k_2) يمثل مجزّئ جهد R_4/(R_3+R_4) مضروباً في الكسب غير العاكس (1 + R_2/R_1)."
          }
        },
        {
          "name": "Balanced Difference Amplifier",
          "latex": "v_o = \\frac{R_2}{R_1}(v_{I2} - v_{I1}) \\quad \\left(\\text{when } \\frac{R_2}{R_1} = \\frac{R_4}{R_3}\\right)",
          "note": "Exact balance cancels common-mode signals completely ($A_{cm} = 0$).",
          "arabic": {
            "what": "معادلة المكبر التفاضلي المتوازن عند تحقق شرط تطابق النسب R_2/R_1 = R_4/R_3.",
            "why": "عند التوازن يصبح k_2 = k_1 = R_2/R_1 فتختفي أي مركبة مشتركة ويُكبّر الفرق فقط.",
            "numbers": "غالباً نختار R_1 = R_3 و R_2 = R_4 لتحقيق التوازن بسهولة."
          }
        },
        {
          "name": "Mismatched Difference Amplifier CMRR",
          "latex": "A_d = \\frac{k_2 + k_1}{2}, \\quad A_{cm} = k_2 - k_1, \\quad \\text{CMRR} = \\left|\\frac{A_d}{A_{cm}}\\right|",
          "note": "Derived by substituting $v_{I2} = v_{cm} + v_d/2$ and $v_{I1} = v_{cm} - v_d/2$ into $v_o = k_2 v_{I2} - k_1 v_{I1}$.",
          "arabic": {
            "what": "استخرجنا الكسب التفاضلي A_d وكسب النمط المشترك A_cm من معاملي الخرج k_2 و k_1.",
            "why": "حتى نحسب CMRR مباشرة بعد إيجاد k_2 و k_1 من عدم تطابق المقاومات.",
            "numbers": "عوضنا v_I2 = v_cm + v_d/2 و v_I1 = v_cm - v_d/2 وجمعنا معاملات v_d و v_cm.",
            "examTrap": "انتبه: لو عوضت k_2 = k_1 يطلع A_cm = 0 و CMRR = ∞ (تأكيد منطقي!)."
          }
        }
      ],
      "problems": [
        {
          "id": "p1-3-lec5",
          "source": "Lecture Example",
          "refNumber": "Example 5",
          "title": "Three-Input Unity-Gain Summing Amplifier",
          "statement": "A three-input inverting summing amplifier has equal resistors $R_1 = R_2 = R_3 = R_f = 10\\text{ k}\\Omega$. If the input voltages are $V_1 = +2\\text{ V}$, $V_2 = +3\\text{ V}$, and $V_3 = +4\\text{ V}$, determine the output voltage $V_{out}$ and the total feedback current $I_f$.",
          "schematic": "summing",
          "schematicValues": {
            "R1": "10 kΩ",
            "R2": "10 kΩ",
            "R3": "10 kΩ",
            "Rf": "10 kΩ"
          },
          "schematicCaption": "Lecture Example 5: Unity-gain summing stage producing V_out = -9 V.",
          "given": [
            "$R_1 = R_2 = R_3 = R_f = 10\\text{ k}\\Omega$",
            "$V_1 = +2\\text{ V}$",
            "$V_2 = +3\\text{ V}$",
            "$V_3 = +4\\text{ V}$"
          ],
          "required": [
            "Output voltage $V_{out}$",
            "Feedback current $I_f$"
          ],
          "steps": [
            {
              "label": "Calculate the summed output voltage",
              "formulaLatex": "V_{out} = -\\left(\\frac{R_f}{R_1}V_1 + \\frac{R_f}{R_2}V_2 + \\frac{R_f}{R_3}V_3\\right)",
              "formulaArabic": {
                "what": "استخدمنا قانون جامع الجهود العاكس لأن المقاومات الثلاث مربوطة بعقدة الجمع.",
                "why": "لأن كل مقاومة متساوية مع R_f تصبح نسبة الكسب لكل فرع تساوي 1.",
                "numbers": "كل المقاومات 10 kΩ والجهود موجبة بالفولت."
              },
              "calcLatex": "V_{out} = -(2 + 3 + 4) = -9\\text{ V}",
              "calcArabic": {
                "what": "جمعنا الجهود الثلاثة وقلبنا الإشارة فطلع الخرج -9 V.",
                "why": "لأن الأوب-آمب يعمل بوضع العكس (Inverting) فالناتج سالب.",
                "numbers": "2 + 3 + 4 = 9 V مع إشارة سالب ⇒ -9 V."
              }
            },
            {
              "label": "Compute total feedback current $I_f$",
              "formulaLatex": "I_f = I_1 + I_2 + I_3 = \\frac{V_1 + V_2 + V_3}{R}",
              "formulaArabic": {
                "what": "حسبنا التيار الكلي المار بمقاومة التغذية الراجعة R_f.",
                "why": "لأن تيار دخل الأوب-آمب يساوي صفر، فمجموع تيارات الفروع الثلاثة يمر كله في R_f.",
                "numbers": "10 kΩ = 10 × 10³ Ω، والقسمة بالـ V على kΩ تعطي الناتج مباشرة بالـ mA."
              },
              "calcLatex": "I_f = \\frac{2 + 3 + 4}{10\\text{ k}\\Omega} = \\frac{9\\text{ V}}{10\\text{ k}\\Omega} = 0.9\\text{ mA}",
              "calcArabic": {
                "what": "طلع تيار التغذية الراجعة 0.9 mA.",
                "why": "للتأكد: V_out = -I_f R_f = -(0.9 mA)(10 kΩ) = -9 V مطابق تماماً!",
                "numbers": "9 ÷ 10,000 = 0.0009 A = 0.9 mA."
              }
            }
          ],
          "finalAnswer": "$V_{out} = -9\\text{ V}, \\qquad I_f = 0.9\\text{ mA}$"
        },
        {
          "id": "p1-3-lec6",
          "source": "Lecture Example",
          "refNumber": "Example 6",
          "title": "Three-Input Inverting Averaging Amplifier",
          "statement": "An averaging amplifier has three input resistors $R_1 = R_2 = R_3 = 30\\text{ k}\\Omega$ and feedback resistor $R_f = 10\\text{ k}\\Omega$. Find the output voltage when $V_1 = +1.5\\text{ V}$, $V_2 = +3.0\\text{ V}$, and $V_3 = -0.6\\text{ V}$.",
          "schematic": "summing",
          "schematicValues": {
            "R1": "30 kΩ",
            "R2": "30 kΩ",
            "R3": "30 kΩ",
            "Rf": "10 kΩ"
          },
          "schematicCaption": "Lecture Example 6: Averaging configuration (R_f = R/3).",
          "given": [
            "$R_1 = R_2 = R_3 = 30\\text{ k}\\Omega$",
            "$R_f = 10\\text{ k}\\Omega$",
            "$V_1 = +1.5\\text{ V},\\; V_2 = +3.0\\text{ V},\\; V_3 = -0.6\\text{ V}$"
          ],
          "required": [
            "Output voltage $V_{out}$"
          ],
          "steps": [
            {
              "label": "Verify the averaging condition $R_f = R/n$",
              "formulaLatex": "R_f = \\frac{R}{n} \\implies \\frac{R_f}{R} = \\frac{1}{n}",
              "formulaArabic": {
                "what": "تحققنا إن الدائرة تعمل كمكبر معدّل لأن R_f = R/3.",
                "why": "حتى نتأكد إن وزن كل مدخل يساوي 1/3 بالضبط.",
                "numbers": "عدد المداخل n = 3 و R = 30 kΩ."
              },
              "calcLatex": "\\frac{R_f}{R} = \\frac{10\\text{ k}\\Omega}{30\\text{ k}\\Omega} = \\frac{1}{3}",
              "calcArabic": {
                "what": "النسبة طلعت 1/3 لكل مدخل، فالدائرة بالفعل تحسب المعدل السالب.",
                "why": "الآن نجمع الجهود مع إشاراتها ونقسم على 3.",
                "numbers": "10 ÷ 30 = 1/3."
              }
            },
            {
              "label": "Compute the negative average output",
              "formulaLatex": "V_{out} = -\\frac{V_1 + V_2 + V_3}{3}",
              "formulaArabic": {
                "what": "طبقنا قانون المعدل الحسابي مع الإشارة السالبة الخاصة بالمكبر العاكس.",
                "why": "لازم نحافظ على إشارة V_3 السالبة داخل المجموع الجبري.",
                "numbers": "انتبه: (+1.5) + (+3.0) + (-0.6) = +3.9 V."
              },
              "calcLatex": "V_{out} = -\\frac{1.5 + 3.0 - 0.6}{3} = -\\frac{3.9}{3} = -1.3\\text{ V}",
              "calcArabic": {
                "what": "طلع الخرج يساوي -1.3 V.",
                "why": "وهو سالب معدل الجهود الثلاثة.",
                "numbers": "3.9 ÷ 3 = 1.3 مع السالب الخارجي ⇒ -1.3 V."
              }
            }
          ],
          "finalAnswer": "$V_{out} = -1.3\\text{ V}$"
        },
        {
          "id": "p1-3-lec7",
          "source": "Lecture Example",
          "refNumber": "Example 7",
          "title": "Designing a Weighted Scaling Adder",
          "statement": "Design a three-input weighted summing (scaling adder) amplifier to implement $V_{out} = -(2V_1 + 5V_2 + 10V_3)$ using a feedback resistor $R_f = 100\\text{ k}\\Omega$. Then find $V_{out}$ when $V_1 = 0.5\\text{ V}$, $V_2 = 0.2\\text{ V}$, and $V_3 = 0.1\\text{ V}$.",
          "schematic": "summing",
          "schematicValues": {
            "R1": "50 kΩ",
            "R2": "20 kΩ",
            "R3": "10 kΩ",
            "Rf": "100 kΩ"
          },
          "schematicCaption": "Lecture Example 7: Scaling adder with weights 2, 5, 10.",
          "given": [
            "$V_{out} = -(2V_1 + 5V_2 + 10V_3)$",
            "$R_f = 100\\text{ k}\\Omega$",
            "$V_1 = 0.5\\text{ V},\\; V_2 = 0.2\\text{ V},\\; V_3 = 0.1\\text{ V}$"
          ],
          "required": [
            "Input resistors $R_1, R_2, R_3$",
            "Output voltage $V_{out}$"
          ],
          "steps": [
            {
              "label": "Solve for each input resistor from its assigned weight",
              "formulaLatex": "R_k = \\frac{R_f}{w_k} \\quad \\text{since } \\frac{R_f}{R_k} = w_k",
              "formulaArabic": {
                "what": "حسبنا مقاومة كل مدخل بقسمة مقاومة التغذية الراجعة R_f على معامل (وزن) ذلك المدخل.",
                "why": "لأن كلما كبر الوزن المطلوب لمدخل معين لازم تقل مقاومته ليمرر تياراً أكبر.",
                "numbers": "المعاملات المطلوبة هي w_1 = 2, w_2 = 5, w_3 = 10 و R_f = 100 kΩ."
              },
              "calcLatex": "R_1 = \\frac{100}{2} = 50\\text{ k}\\Omega, \\quad R_2 = \\frac{100}{5} = 20\\text{ k}\\Omega, \\quad R_3 = \\frac{100}{10} = 10\\text{ k}\\Omega",
              "calcArabic": {
                "what": "حصلنا على المقاومات 50 kΩ و 20 kΩ و 10 kΩ.",
                "why": "للتأكد: 100/50 = 2، 100/20 = 5، و 100/10 = 10.",
                "numbers": "الوحدات كلها تبقى kΩ لأن w_k بلا وحدة."
              }
            },
            {
              "label": "Evaluate the output voltage for the given inputs",
              "formulaLatex": "V_{out} = -(2V_1 + 5V_2 + 10V_3)",
              "formulaArabic": {
                "what": "عوضنا قيم الجهود المعطاة في المعادلة الموزونة.",
                "why": "حتى نحسب الجهد الخارج الفعلي للدائرة المصممة.",
                "numbers": "لاحظ أن كل حد يعطي 1.0 V!"
              },
              "calcLatex": "V_{out} = -\\big(2(0.5) + 5(0.2) + 10(0.1)\\big) = -(1.0 + 1.0 + 1.0) = -3.0\\text{ V}",
              "calcArabic": {
                "what": "الخرج يساوي -3.0 V.",
                "why": "رغم أن V_3 هو الأصغر (0.1 V) لكنه أعطى نفس مساهمة V_1 لأن وزنه أكبر بـ 5 مرات.",
                "numbers": "2× 0.5 = 1، 5× 0.2 = 1، 10× 0.1 = 1، والمجموع بعكس الإشارة -3.0 V."
              }
            }
          ],
          "finalAnswer": "$R_1 = 50\\text{ k}\\Omega,\\; R_2 = 20\\text{ k}\\Omega,\\; R_3 = 10\\text{ k}\\Omega; \\quad V_{out} = -3.0\\text{ V}$"
        },
        {
          "id": "p1-3-lec8",
          "source": "Lecture Example",
          "refNumber": "Example 8",
          "title": "Designing a Difference Amplifier with Feedback Current Limit",
          "statement": "Design a balanced difference amplifier ($R_1 = R_3$, $R_2 = R_4$) with differential gain $G_d = R_2/R_1 = 50$. The inputs $v_{I1}$ and $v_{I2}$ vary between $-50\\text{ mV}$ and $+50\\text{ mV}$, and the maximum current in $R_2$ must be limited to $50\\,\\mu\\text{A}$. (a) Determine $R_1, R_2, R_3, R_4$. (b) Find the current through $R_3$ at $v_{I2} = +50\\text{ mV}$.",
          "schematic": "difference",
          "schematicValues": {
            "R1": "2 kΩ",
            "R2": "100 kΩ",
            "R3": "2 kΩ",
            "R4": "100 kΩ"
          },
          "schematicCaption": "Lecture Example 8: Balanced difference amplifier (G_d = 50, rounded standard R_2 = R_4 = 100 kΩ).",
          "given": [
            "$R_1 = R_3,\\; R_2 = R_4$",
            "$G_d = R_2/R_1 = 50$",
            "$-50\\text{ mV} \\le v_{I1}, v_{I2} \\le +50\\text{ mV}$",
            "$|i_{R2}|_{\\max} = 50\\,\\mu\\text{A}$"
          ],
          "required": [
            "(a) Resistors $R_1, R_2, R_3, R_4$",
            "(b) Current $i_{R3}$ at $v_{I2} = +50\\text{ mV}$"
          ],
          "steps": [
            {
              "label": "Find maximum output voltage at worst-case differential input",
              "formulaLatex": "v_o = \\frac{R_2}{R_1}(v_{I2} - v_{I1})",
              "formulaArabic": {
                "what": "أخذنا أقصى فرق ممكن بين المدخلين (+50 mV و -50 mV) لحساب أقصى خرج v_o.",
                "why": "حتى نصمم المقاومات لأسوأ حالة تيار ممكنة داخل R_2.",
                "numbers": "حوّلنا ± 50 mV إلى ± 0.05 V؛ والفرق بينهما 0.05 - (-0.05) = 0.10 V."
              },
              "calcLatex": "v_{o(\\max)} = 50\\big(0.05 - (-0.05)\\big) = 50(0.10) = 5.0\\text{ V}",
              "calcArabic": {
                "what": "أقصى جهد خرج يساوي 5.0 V.",
                "why": "لأن الفرق الأقصى 100 mV مضروب في الكسب 50.",
                "numbers": "50 × 0.10 V = 5.0 V."
              }
            },
            {
              "label": "(a) Calculate $R_2, R_4$ and $R_1, R_3$ from the current limit",
              "formulaLatex": "|i_{R2}| = \\frac{v_o - v_-}{R_2} \\approx \\frac{v_o - v_{I2}}{R_2} \\le 50\\,\\mu\\text{A}, \\qquad R_1 = \\frac{R_2}{G_d}",
              "formulaArabic": {
                "what": "حسبنا R_2 من فرق الجهد بين الخرج والعقدة السالبة مقسوماً على أقصى تيار مسموح.",
                "why": "بما أن R_4 ≫ R_3 فإن v_+ = v_I2 (R_4)/(R_3+R_4) ≈ v_I2 = 50 mV وبفضل القصر الافتراضي v_- = v_+.",
                "numbers": "نحوّل 50 μA إلى 50 × 10⁻⁶ A؛ ثم تقرب المحاضرة 99 kΩ إلى القيمة القياسية 100 kΩ.",
                "examTrap": "انتبه: جهد العقدة السالبة ليس صفراً هنا! هو يساوي v_+ ≈ +49 mV وليس أرضي افتراضي."
              },
              "calcLatex": "R_2 = \\frac{5 - 0.05}{50\\times 10^{-6}} = 99\\text{ k}\\Omega \\xrightarrow{\\text{std}} 100\\text{ k}\\Omega = R_4, \\qquad R_1 = R_3 = \\frac{100\\text{ k}\\Omega}{50} = 2\\text{ k}\\Omega",
              "calcArabic": {
                "what": "طلع R_2 = 99 kΩ (قرّبته المحاضرة إلى 100 kΩ) وبذلك R_1 = R_3 = 2 kΩ.",
                "why": "التقريب للأعلى (100 kΩ) يحافظ على التيار أقل من الحد الأقصى 50 μA بالضبط (49.51 μA)!",
                "numbers": "4.95 ÷ (50 × 10⁻⁶) = 99,000 Ω؛ وبالتقريب 100 kΩ ÷ 50 = 2 kΩ."
              }
            },
            {
              "label": "(b) Find the current through $R_3$ at $v_{I2} = +50\\text{ mV}$",
              "formulaLatex": "i_{R3} = \\frac{v_{I2}}{R_3 + R_4}",
              "formulaArabic": {
                "what": "حسبنا التيار المار في R_3 لأن R_3 و R_4 مربوطتان على التوالي نحو الأرض.",
                "why": "بسبب i_+ = 0 لا يتفرع أي تيار إلى داخل الأوب-آمب.",
                "numbers": "مجموع المقاومتين 2 kΩ + 100 kΩ = 102 kΩ."
              },
              "calcLatex": "i_{R3} = \\frac{0.05\\text{ V}}{2\\text{ k}\\Omega + 100\\text{ k}\\Omega} = \\frac{0.05}{102\\times 10^3} = 0.49\\,\\mu\\text{A}",
              "calcArabic": {
                "what": "تيار الفرع R_3 صغير جداً يساوي 0.49 μA (تقريباً v_+ = 49.02 mV).",
                "why": "يؤكد إن مقاومة الدخل عند الطرف غير العاكس هي R_3 + R_4 = 102 kΩ.",
                "numbers": "0.05 ÷ 102,000 = 4.902 × 10⁻⁷ A = 0.49 μA."
              }
            }
          ],
          "finalAnswer": "(a) $R_2 = R_4 = 100\\text{ k}\\Omega$ (exact $99\\text{ k}\\Omega$), $R_1 = R_3 = 2\\text{ k}\\Omega$; (b) $i_{R3} = 0.49\\,\\mu\\text{A}$",
          "examTrap": "In a difference amplifier, $v_- = v_+ \\ne 0\\text{ V}$! Using $i_{R2} = v_o / R_2$ gives $100\\text{ k}\\Omega$ accidentally here, but using $v_o - v_-$ is the exact method.",
          "examTrapArabic": "في المكبر التفاضلي v_- ليس صفراً بل يساوي v_+; القاعدة الدقيقة هي i_R2 = (v_o - v_-)/R_2."
        },
        {
          "id": "p1-3-lec9",
          "source": "Lecture Example",
          "refNumber": "Example 9",
          "title": "CMRR Degradation from Resistor Mismatch in a Difference Amplifier",
          "statement": "A difference amplifier has mismatched resistor ratios $R_2/R_1 = 10$ and $R_4/R_3 = 11$. Derive its output equation in terms of $v_{I1}$ and $v_{I2}$, then decompose into differential gain $A_d$ and common-mode gain $A_{cm}$ to find its CMRR (linear and in dB).",
          "schematic": "difference",
          "schematicValues": {
            "R1": "R₁",
            "R2": "10R₁",
            "R3": "R₃",
            "R4": "11R₃"
          },
          "schematicCaption": "Lecture Example 9: Unbalanced ratios (10 vs 11) collapse CMRR from ∞ to 41.6 dB.",
          "given": [
            "$R_2 / R_1 = 10$",
            "$R_4 / R_3 = 11$"
          ],
          "required": [
            "Output equation $v_o(v_{I1}, v_{I2})$",
            "$A_d$ and $A_{cm}$",
            "$\\text{CMRR}$ (linear and dB)"
          ],
          "steps": [
            {
              "label": "Compute the two superposition coefficients $k_2$ and $k_1$",
              "formulaLatex": "v_o = \\left(1 + \\frac{R_2}{R_1}\\right)\\frac{R_4/R_3}{1 + R_4/R_3}v_{I2} - \\frac{R_2}{R_1}v_{I1}",
              "formulaArabic": {
                "what": "عوضنا النسبتين في المعادلة العامة للمكبر التفاضلي (التي لا تفترض التوازن).",
                "why": "لأن R_2/R_1 ≠ R_4/R_3، لا يمكن استعمال المعادلة المختصرة (R_2)/(R_1)(v_I2-v_I1).",
                "numbers": "نحوّل الكسر 11/12 = 0.91667 ثم نضرب في (1+10) = 11."
              },
              "calcLatex": "v_o = (1 + 10)\\left(\\frac{11}{1 + 11}\\right)v_{I2} - 10v_{I1} = \\frac{121}{12}v_{I2} - 10v_{I1} = 10.0833\\,v_{I2} - 10\\,v_{I1}",
              "calcArabic": {
                "what": "حصلنا على k_2 = 10.0833 و k_1 = 10.",
                "why": "الفرق البسيط (0.0833) بين المعاملين هو السبب المباشر في تسرب الضوضاء المشتركة!",
                "numbers": "11 × 11 = 121، و 121 ÷ 12 = 10.0833."
              }
            },
            {
              "label": "Substitute $v_{I2} = v_{cm} + v_d/2$ and $v_{I1} = v_{cm} - v_d/2$",
              "formulaLatex": "v_o = k_2\\!\\left(v_{cm} + \\frac{v_d}{2}\\right) - k_1\\!\\left(v_{cm} - \\frac{v_d}{2}\\right) = \\left(\\frac{k_2 + k_1}{2}\\right)v_d + (k_2 - k_1)v_{cm}",
              "formulaArabic": {
                "what": "عبرنا عن v_I1 و v_I2 بدلالة المركبتين v_d و v_cm لفصل A_d عن A_cm.",
                "why": "لأن التعريف القياسي للجهدين هو v_d = v_I2 - v_I1 و v_cm = (v_I2 + v_I1)/2.",
                "numbers": "مجموع المعاملين تقسيم 2 يعطي A_d، والفرق بينهما يعطي A_cm."
              },
              "calcLatex": "A_d = \\frac{10.0833 + 10}{2} = 10.0417, \\qquad A_{cm} = 10.0833 - 10 = 0.0833",
              "calcArabic": {
                "what": "الكسب التفاضلي A_d = 10.0417 وكسب النمط المشترك A_cm = 0.0833.",
                "why": "لاحظ دقة الكسور: A_d = 241/24 و A_cm = 1/12.",
                "numbers": "(10.0833 + 10)/2 = 10.0417 و 10.0833 - 10 = 0.0833."
              }
            },
            {
              "label": "Compute CMRR (linear and dB)",
              "formulaLatex": "\\text{CMRR} = \\frac{A_d}{A_{cm}}, \\qquad \\text{CMRR}_{\\text{dB}} = 20\\log_{10}(\\text{CMRR})",
              "formulaArabic": {
                "what": "قسمنا A_d على A_cm ثم حولنا الناتج للـ dB.",
                "why": "حتى نشوف كيف هبطت CMRR بسبب عدم تطابق نسبة واحدة فقط من 10 إلى 11.",
                "numbers": "بالكسور الدقيقة: (241/24) ÷ (1/12) = 241/2 = 120.5."
              },
              "calcLatex": "\\text{CMRR} = \\frac{10.0417}{0.0833} = 120.5 \\implies \\text{CMRR}_{\\text{dB}} = 20\\log_{10}(120.5) = 41.6\\text{ dB}",
              "calcArabic": {
                "what": "طلعت CMRR الخطية 120.5 وتساوي 41.6 dB فقط (بدل ما لا نهاية)!",
                "why": "هذا مثال امتحاني مهم جداً يوضح لماذا نحتاج مقاومات دقيقة جداً (0.1% أو 0.01%) بالمكبر التفاضلي.",
                "numbers": "20 × log₁₀(120.5) = 20 × 2.0810 = 41.62 dB ≈ 41.6 dB."
              }
            }
          ],
          "finalAnswer": "$v_o = 10.0833v_{I2} - 10v_{I1},\\; A_d = 10.0417,\\; A_{cm} = 0.0833,\\; \\text{CMRR} = 120.5 = 41.6\\text{ dB}$"
        }
      ],
      "quiz": [
        {
          "id": "q1-3-1",
          "type": "Concept",
          "question": "Why do inputs in an inverting summing amplifier not load or interfere with each other?",
          "options": [
            "Because $R_f$ is always much larger than $R_1$",
            "Because the common summing junction is held at virtual ground ($0\\text{ V}$)",
            "Because diodes block reverse currents",
            "Because the op-amp runs open-loop"
          ],
          "answerIndex": 1,
          "explanation": "Virtual ground keeps the summing node pinned at $0\\text{ V}$, isolating every input branch current $V_k / R_k$ from every other branch."
        },
        {
          "id": "q1-3-2",
          "type": "Numerical",
          "question": "A 4-input unity-gain inverting summer receives $+1\\text{ V}, -3\\text{ V}, +5\\text{ V}, +2\\text{ V}$. What is $V_{out}$?",
          "options": [
            "$+5\\text{ V}$",
            "$-5\\text{ V}$",
            "$-1.25\\text{ V}$",
            "$-11\\text{ V}$"
          ],
          "answerIndex": 1,
          "explanation": "$V_{out} = -(1 - 3 + 5 + 2) = -5\\text{ V}$."
        },
        {
          "id": "q1-3-3",
          "type": "Numerical",
          "question": "To build a 4-input averaging amplifier with $R_1 = R_2 = R_3 = R_4 = 40\\text{ k}\\Omega$, what must $R_f$ be?",
          "options": [
            "$160\\text{ k}\\Omega$",
            "$40\\text{ k}\\Omega$",
            "$20\\text{ k}\\Omega$",
            "$10\\text{ k}\\Omega$"
          ],
          "answerIndex": 3,
          "explanation": "For $n = 4$ inputs, $R_f = R/n = 40\\text{ k}\\Omega / 4 = 10\\text{ k}\\Omega$."
        },
        {
          "id": "q1-3-4",
          "type": "Numerical",
          "question": "In a scaling adder with $R_f = 50\\text{ k}\\Omega$, to get $V_{out} = -(2V_1 + 10V_2)$, what are $R_1$ and $R_2$?",
          "options": [
            "$R_1 = 25\\text{ k}\\Omega,\\; R_2 = 5\\text{ k}\\Omega$",
            "$R_1 = 100\\text{ k}\\Omega,\\; R_2 = 500\\text{ k}\\Omega$",
            "$R_1 = 5\\text{ k}\\Omega,\\; R_2 = 25\\text{ k}\\Omega$",
            "$R_1 = 10\\text{ k}\\Omega,\\; R_2 = 50\\text{ k}\\Omega$"
          ],
          "answerIndex": 0,
          "explanation": "$R_1 = R_f/2 = 25\\text{ k}\\Omega$ and $R_2 = R_f/10 = 5\\text{ k}\\Omega$."
        },
        {
          "id": "q1-3-5",
          "type": "Concept",
          "question": "What condition makes the ideal single-op-amp difference amplifier achieve infinite CMRR?",
          "options": [
            "$R_1 = R_2$ and $R_3 = R_4$",
            "$R_2/R_1 = R_4/R_3$",
            "$R_1 + R_2 = R_3 + R_4$",
            "$R_2 R_1 = R_4 R_3$"
          ],
          "answerIndex": 1,
          "explanation": "Balancing the resistance ratios $R_2/R_1 = R_4/R_3$ sets $k_2 = k_1$, making $A_{cm} = 0$."
        },
        {
          "id": "q1-3-6",
          "type": "Numerical",
          "question": "For a balanced difference amplifier with $R_1 = R_3 = 5\\text{ k}\\Omega$, $R_2 = R_4 = 100\\text{ k}\\Omega$, $v_{I1} = 10\\text{ mV}$, and $v_{I2} = 35\\text{ mV}$, find $v_o$.",
          "options": [
            "$-0.5\\text{ V}$",
            "$+0.5\\text{ V}$",
            "$+0.9\\text{ V}$",
            "$+0.25\\text{ V}$"
          ],
          "answerIndex": 1,
          "explanation": "$v_o = (100/5)(35\\text{ mV} - 10\\text{ mV}) = 20 \\times 25\\text{ mV} = +0.5\\text{ V}$."
        },
        {
          "id": "q1-3-7",
          "type": "Trap",
          "question": "A difference amplifier has $v_o = 5.05\\,v_{I2} - 5.00\\,v_{I1}$. What is its common-mode gain $A_{cm}$?",
          "options": [
            "$5.025$",
            "$0.025$",
            "$0.05$",
            "$10.05$"
          ],
          "answerIndex": 2,
          "explanation": "Setting $v_{I1} = v_{I2} = v_{cm}$ gives $v_o = (5.05 - 5.00)v_{cm} = 0.05\\,v_{cm}$, so $A_{cm} = 0.05$ (and $A_d = 5.025$)."
        },
        {
          "id": "q1-3-8",
          "type": "Concept",
          "question": "At the inverting node of a balanced difference amplifier with non-zero $v_{I2}$, what is $v_-$?",
          "options": [
            "Always $0\\text{ V}$ (virtual ground)",
            "Equal to $v_+ = v_{I2} \\frac{R_4}{R_3 + R_4}$",
            "Equal to $v_{I1}$",
            "Equal to $v_o / 2$"
          ],
          "answerIndex": 1,
          "explanation": "Because the ($+$) terminal is not grounded, negative feedback forces $v_- = v_+ = v_{I2} R_4/(R_3 + R_4)$, NOT zero."
        },
        {
          "id": "q1-3-9",
          "type": "Numerical",
          "question": "If $A_d = 10.04$ and $A_{cm} = 0.0833$ for a mismatched difference amplifier, what is $\\text{CMRR}_{\\text{dB}}$?",
          "options": [
            "$20.8\\text{ dB}$",
            "$41.6\\text{ dB}$",
            "$60.0\\text{ dB}$",
            "$120.5\\text{ dB}$"
          ],
          "answerIndex": 1,
          "explanation": "$\\text{CMRR} = 10.04/0.0833 = 120.5$, and $20\\log_{10}(120.5) = 41.6\\text{ dB}$."
        }
      ]
    },
    {
      "id": "t1-4",
      "code": "1.4",
      "title": "Integrators & Differentiators — Ideal & Practical",
      "shortTitle": "Integrators & Differentiators",
      "subtitle": "Capacitor-resistor op-amp wave-shaping circuits, pulse/ramp response, DC drift saturation, and high-frequency stability fixes.",
      "simulatorId": "ch1-int-diff",
      "theory": [
        {
          "heading": "Ideal Op-Amp Integrator",
          "body": "Replacing the feedback resistor $R_f$ of an inverting amplifier with a capacitor $C$ produces an integrator. Because $v_- = 0\\text{ V}$, the constant input current $i = V_{in}/R_i$ charges $C$ directly, yielding an output proportional to the negative time integral of $V_{in}$.",
          "schematic": "integrator",
          "schematicValues": {
            "R": "R_i",
            "C": "C"
          },
          "caption": "Fig. 1.6: Ideal op-amp integrator (negative sign reflects inverting configuration)."
        },
        {
          "heading": "Ideal Op-Amp Differentiator",
          "body": "Swapping the resistor and capacitor places $C$ at the input and $R_f$ in the feedback path. Since $i_C = C \\frac{dV_{in}}{dt}$ flows straight through $R_f$, the output voltage is proportional to the negative derivative (slope) of the input signal.",
          "schematic": "differentiator",
          "schematicValues": {
            "C": "C",
            "R": "R_f"
          },
          "caption": "Fig. 1.7: Ideal op-amp differentiator converting slopes to proportional DC levels."
        },
        {
          "heading": "Waveform Transformations & Practical Fixes",
          "body": "Pure ideal integrators and differentiators suffer from real-world stability issues. Tiny DC offsets saturate an ideal integrator ($X_C \\to \\infty$ at $f = 0$), while high-frequency noise blows up an ideal differentiator ($X_C \\to 0$ as $f \\to \\infty$). Practical circuits add one resistor to cure each problem:",
          "table": {
            "headers": [
              "Circuit",
              "DC Input",
              "Square Input",
              "Triangle Input",
              "Main Flaw",
              "Practical Fix"
            ],
            "rows": [
              [
                "Integrator",
                "Linear ramp",
                "Triangle wave",
                "Parabolic wave",
                "Infinite DC gain → saturation",
                "Add $R_f \\ge 10 R_i$ across $C$"
              ],
              [
                "Differentiator",
                "$0\\text{ V}$",
                "Narrow spikes",
                "Square wave",
                "Infinite HF gain → noise oscillation",
                "Add $R_i$ in series with $C$"
              ]
            ]
          },
          "examTip": "Think of the practical fixes as impedance caps: $R_f$ caps the integrator gain at $f = 0$ ($-R_f/R_i$), while series $R_i$ caps the differentiator gain as $f \\to \\infty$ ($-R_f/R_i$)."
        }
      ],
      "formulas": [
        {
          "name": "Ideal Integrator Output",
          "latex": "V_{out}(t) = -\\frac{1}{R_i C}\\int_0^t V_{in}(t)\\,dt + V_{out}(0)",
          "note": "Time constant is $\\tau = R_i C$; $V_{out}(0)$ is the initial voltage on $C$.",
          "arabic": {
            "what": "المعادلة العامة لخرج المكامل المثالي كتكامل زمني لجهد الدخل مضروباً بـ -1/(R_i C).",
            "why": "لأن تيار الدخل V_in/R_i يشحن المتسعة C فيزداد جهدها مع الزمن عكس قطبية الخرج.",
            "numbers": "يجب تحويل R_i إلى Ω و C إلى Farad (F)؛ مثلاً 100 kΩ × 0.01 μF = 10⁵ × 10⁻⁸ = 10⁻³ s = 1 ms."
          }
        },
        {
          "name": "Integrator Ramp Rate (Constant/Pulse Input)",
          "latex": "\\frac{\\Delta V_{out}}{\\Delta t} = -\\frac{V_{in}}{R_i C} \\implies \\Delta V_{out} = -\\frac{V_{in} \\cdot \\Delta t}{R_i C}",
          "note": "Positive DC input creates a negative-going ramp; negative input creates a positive-going ramp.",
          "arabic": {
            "what": "معدل تغيّر (ميل) الخرج عندما يكون الدخل ثابتاً أو موجة مربعة.",
            "why": "لأن تكامل الرقم الثابت V_in خلال زمن Δ t هو ببساطة V_in · Δ t.",
            "numbers": "تذكر: لو V_in موجب يطلع الميل سالب (ينزل للأسفل) لأن المكامل عاكس!",
            "examTrap": "انتبه لتحويل عرض النبضة Δ t من ms أو μs إلى ثوانٍ (s) ليتوافق مع R_i C."
          }
        },
        {
          "name": "Practical Integrator DC Gain & Break Frequency",
          "latex": "A_{v(\\text{DC})} = -\\frac{R_f}{R_i}, \\qquad f_c = \\frac{1}{2\\pi R_f C}",
          "note": "True integration occurs cleanly for frequencies $f \\ge 10 f_c$. Choose $R_f \\ge 10 R_i$.",
          "arabic": {
            "what": "كسب التيار المستمر وتردد القطع السفلي للمكامل العملي بعد ربط R_f بالتوازي مع C.",
            "why": "لمنع تشبع الخرج بالـ DC الناتج من جهد الانزياح V_IO وتيار الانحياز I_IB.",
            "numbers": "شرط التصميم الشائع أن تكون R_f ≥ 10 R_i، ويعمل المكامل بدقة فوق 10 f_c."
          }
        },
        {
          "name": "Ideal Differentiator Output",
          "latex": "V_{out}(t) = -R_f C \\frac{dV_{in}}{dt}",
          "note": "Rising ramp produces a negative DC level; falling ramp produces a positive DC level.",
          "arabic": {
            "what": "معادلة خرج المفاضل المثالي كحاصل ضرب -R_f C في ميل (مشتقة) جهد الدخل.",
            "why": "لأن تيار المتسعة C dV_in/dt يمر بالكامل عبر R_f فيعطي V_out = -i_C R_f.",
            "numbers": "اضرب R_f بالـ Ω في C بالـ F واضرب بميل الدخل بوحدة V/s.",
            "examTrap": "لو موجة مثلثة تصعد من -5 V إلى +5 V فالميل +10 V/Δ t (وليس +5 V/Δ t!)."
          }
        },
        {
          "name": "Sinusoidal Transfer Functions",
          "latex": "H_{\\text{int}}(j\\omega) = -\\frac{1}{j\\omega R_i C}, \\qquad H_{\\text{diff}}(j\\omega) = -j\\omega R_f C",
          "note": "Integrator rolls off at $-20\\text{ dB/dec}$; differentiator rises at $+20\\text{ dB/dec}$.",
          "arabic": {
            "what": "دالتا التحويل الترددية للمكامل والمفاضل للموجات الجيبية.",
            "why": "تبيّن كيف يتناقص كسب المكامل مع زيادة التردد (يشبه LPF) وكيف يزداد كسب المفاضل (يشبه HPF).",
            "numbers": "ω = 2π f بوحدة rad/s؛ وتردد الكسب الوحيد للمكامل هو f_0 = 1/(2π R_i C)."
          }
        },
        {
          "name": "Practical Differentiator Upper Break Frequency",
          "latex": "f_c = \\frac{1}{2\\pi R_i C}, \\qquad |A_{v(\\text{HF})}| = \\frac{R_f}{R_i}",
          "note": "Adding series input resistor $R_i$ limits high-frequency noise gain and prevents oscillation.",
          "arabic": {
            "what": "تردد القطع العلوي وسقف الكسب عند الترددات العالية للمفاضل العملي.",
            "why": "لأن المتسعة وحدها تصبح قصراً (X_C → 0) عند التردد العالي فتكبر الضوضاء إلى ما لا نهاية.",
            "numbers": "يُحافظ على التفاضل السليم عند الترددات f ≤ 0.1 f_c."
          }
        }
      ],
      "problems": [
        {
          "id": "p1-4-lec10",
          "source": "Lecture Example",
          "refNumber": "Example 10",
          "title": "Ideal Op-Amp Integrator Driven by a Square Wave",
          "statement": "An ideal op-amp integrator uses $R_i = 100\\text{ k}\\Omega$ and $C = 0.01\\,\\mu\\text{F}$. A symmetric square wave switching between $+2.5\\text{ V}$ and $-2.5\\text{ V}$ at $f = 5\\text{ kHz}$ is applied to the input. Determine the output rate of change (slope), the peak-to-peak output triangular amplitude, and sketch the waveform behavior starting from $V_{out}(0) = 0\\text{ V}$.",
          "schematic": "integrator",
          "schematicValues": {
            "R": "100 kΩ",
            "C": "0.01 μF"
          },
          "schematicCaption": "Lecture Example 10: Square-wave integrator (τ = R_i C = 1 ms).",
          "given": [
            "$R_i = 100\\text{ k}\\Omega$",
            "$C = 0.01\\,\\mu\\text{F}$",
            "$V_{in} = \\pm 2.5\\text{ V}$ square wave",
            "$f = 5\\text{ kHz}$"
          ],
          "required": [
            "Output ramp rate $\\Delta V_{out}/\\Delta t$",
            "Peak-to-peak output voltage $V_{out(pp)}$",
            "Output waveform description"
          ],
          "simulatorId": "ch1-int-diff",
          "steps": [
            {
              "label": "Calculate time constant $R_i C$ and half-period pulse width $t_p$",
              "formulaLatex": "\\tau = R_i C, \\qquad T = \\frac{1}{f}, \\qquad t_p = \\frac{T}{2}",
              "formulaArabic": {
                "what": "حسبنا الثابت الزمني للمكامل R_i C وزمن نصف الدورة للموجة المربعة t_p.",
                "why": "نصف الدورة هو الزمن الذي يبقى فيه الدخل ثابتاً على +2.5 V أو -2.5 V.",
                "numbers": "حولنا R_i = 10⁵ Ω، C = 0.01 × 10⁻⁶ = 10⁻⁸ F، و f = 5 × 10³ Hz."
              },
              "calcLatex": "R_i C = (100\\times 10^3)(0.01\\times 10^{-6}) = 10^{-3}\\text{ s} = 1\\text{ ms}, \\qquad t_p = \\frac{1}{2(5000)} = 100\\,\\mu\\text{s} = 0.1\\text{ ms}",
              "calcArabic": {
                "what": "الثابت الزمني يساوي 1 ms وعرض النصف موجة يساوي 100 μs (0.1 ms).",
                "why": "توحيد الزمن بوحدة ms يسهّل القسمة ويمنع أخطاء الأسس.",
                "numbers": "10⁵ × 10⁻⁸ = 10⁻³ s؛ و T = 200 μs ⇒ t_p = 100 μs."
              }
            },
            {
              "label": "Compute output rate of change (slope) during each half-cycle",
              "formulaLatex": "\\frac{\\Delta V_{out}}{\\Delta t} = -\\frac{V_{in}}{R_i C}",
              "formulaArabic": {
                "what": "حسبنا ميل الخرج لكل نصف دورة.",
                "why": "الموجة المربعة ذات قطبية متعاكسة: لما الدخل موجب ينزل الخرج بميل سالب، ولما الدخل سالب يصعد الخرج بميل موجب.",
                "numbers": "نقسم ± 2.5 V على 10⁻³ s."
              },
              "calcLatex": "\\frac{\\Delta V_{out}}{\\Delta t} = -\\frac{\\pm 2.5\\text{ V}}{1\\times 10^{-3}\\text{ s}} = \\mp 2500\\text{ V/s} = \\mp 2.5\\text{ V/ms}",
              "calcArabic": {
                "what": "ميل الخرج هو -2.5 V/ms أثناء النبضة الموجبة و +2.5 V/ms أثناء النبضة السالبة.",
                "why": "الإشارة المقلوبة ∓ تذكّرنا دائماً بالقلب الطوري للمكامل العاكس.",
                "numbers": "2.5 ÷ 0.001 = 2500 V/s = 2.5 V/ms."
              }
            },
            {
              "label": "Calculate peak-to-peak voltage swing over one pulse width",
              "formulaLatex": "\\Delta V_{out} = \\left(\\frac{\\Delta V_{out}}{\\Delta t}\\right) t_p",
              "formulaArabic": {
                "what": "ضربنا الميل في زمن النبضة t_p لإيجاد مقدار الهبوط/الصعود الكلي بالخرج.",
                "why": "يمثل هذا التغير فرق القمة إلى القمة للموجة المثلثية الناتجة.",
                "numbers": "t_p = 100 μs = 10⁻⁴ s = 0.1 ms."
              },
              "calcLatex": "\\Delta V_{out} = (\\mp 2.5\\text{ V/ms})(0.1\\text{ ms}) = \\mp 0.25\\text{ V} \\implies V_{out(pp)} = 0.25\\text{ V}_{pp}",
              "calcArabic": {
                "what": "الخرج يتغير بمقدار 0.25 V ذهاباً وإياباً (من 0 V إلى -0.25 V ثم يعود إلى 0 V؛ وفي الحالة المستقرة المتماثلة يتأرجح بين ± 0.125 V).",
                "why": "هذه هي الموجة المثلثية المثالية الناتجة عن تكامل الموجة المربعة.",
                "numbers": "2.5 × 0.1 = 0.25 V."
              }
            }
          ],
          "finalAnswer": "Slope $= \\mp 2.5\\text{ V/ms}\\; (\\mp 2500\\text{ V/s})$; triangular wave $V_{out(pp)} = 0.25\\text{ V}_{pp}$ ($0 \\to -0.25\\text{ V} \\to 0$)",
          "examTrap": "Using the full period $T = 200\\,\\mu\\text{s}$ instead of the half-period $t_p = 100\\,\\mu\\text{s}$ doubles the calculated triangle amplitude!",
          "examTrapArabic": "لا تعوّض الزمن الكلي للدورة T = 200 μs! لازم تستخدم نصف الدورة t_p = 100 μs لأن الإشارة تغيّر قطبيتها بعد نصف الدورة."
        },
        {
          "id": "p1-4-lec11",
          "source": "Lecture Example",
          "refNumber": "Example 11",
          "title": "Ideal Op-Amp Differentiator Driven by a Triangular Wave",
          "statement": "A triangular wave ramps linearly from $-5\\text{ V}$ to $+5\\text{ V}$ in $50\\,\\mu\\text{s}$ and then linearly back from $+5\\text{ V}$ to $-5\\text{ V}$ in $50\\,\\mu\\text{s}$. It drives an ideal op-amp differentiator with $C = 0.01\\,\\mu\\text{F}$ and $R_f = 2.2\\text{ k}\\Omega$. Find the output waveform and its exact voltage levels.",
          "schematic": "differentiator",
          "schematicValues": {
            "C": "0.01 μF",
            "R": "2.2 kΩ"
          },
          "schematicCaption": "Lecture Example 11: Differentiator transforming linear ramps into a ± 4.4 V square wave.",
          "given": [
            "$C = 0.01\\,\\mu\\text{F}$",
            "$R_f = 2.2\\text{ k}\\Omega$",
            "Ramp: $-5\\text{ V} \\leftrightarrow +5\\text{ V}$ in $50\\,\\mu\\text{s}$"
          ],
          "required": [
            "Input slope $dV_{in}/dt$",
            "Output square-wave levels $V_{out}$"
          ],
          "simulatorId": "ch1-int-diff",
          "steps": [
            {
              "label": "Compute the rising and falling slopes of the input triangle",
              "formulaLatex": "\\frac{dV_{in}}{dt} = \\frac{\\Delta V_{in}}{\\Delta t}",
              "formulaArabic": {
                "what": "حسبنا ميل الحافة الصاعدة وميل الحافة الهابطة للموجة المثلثية.",
                "why": "لأن المفاضل يحوّل كل ميل ثابت إلى مستوى جهد DC ثابت.",
                "numbers": "التغير الكلي بالجهد هو +5 - (-5) = +10 V خلال Δ t = 50 μs = 50 × 10⁻⁶ s.",
                "examTrap": "خطأ قاتل: كتابة Δ V = 5 V! المسافة من -5 V إلى +5 V هي 10 V كاملة."
              },
              "calcLatex": "\\frac{dV_{in}}{dt} = \\frac{\\pm 10\\text{ V}}{50\\times 10^{-6}\\text{ s}} = \\pm 2.0\\times 10^5\\text{ V/s}",
              "calcArabic": {
                "what": "ميل الصعود +2× 10⁵ V/s وميل الهبوط -2× 10⁵ V/s.",
                "why": "سرعة التغير عالية جداً لأن التردد f = 1/100 μs = 10 kHz.",
                "numbers": "10 ÷ (50 × 10⁻⁶) = 0.2 × 10⁶ = 2.0 × 10⁵ V/s."
              }
            },
            {
              "label": "Calculate the output square-wave levels",
              "formulaLatex": "V_{out} = -R_f C \\frac{dV_{in}}{dt}",
              "formulaArabic": {
                "what": "ضربنا الثابت -R_f C في ميل الدخل لإيجاد مستويي الموجة المربعة بالخرج.",
                "why": "كل حافة صاعدة تعطي جهداً سالباً ثابتاً، وكل حافة هابطة تعطي جهداً موجباً ثابتاً.",
                "numbers": "R_f = 2.2 × 10³ Ω و C = 0.01 × 10⁻⁶ F = 10⁻⁸ F، فـ R_f C = 2.2 × 10⁻⁵ s."
              },
              "calcLatex": "V_{out} = -(2.2\\times 10^3)(10^{-8})(\\pm 2.0\\times 10^5) = \\mp 4.4\\text{ V} \\quad (8.8\\text{ V}_{pp})",
              "calcArabic": {
                "what": "الموجة المربعة بالخرج تتأرجح بين -4.4 V و +4.4 V (قيمة قمة لقمة 8.8 V_pp).",
                "why": "تأكد من الوحدات: Ω · F · (V/s) = s · (V/s) = V.",
                "numbers": "(2.2 × 10⁻⁵) × (2.0 × 10⁵) = 4.4 V (الأسس 10⁻⁵ و 10⁵ تلغي بعضها!)."
              }
            }
          ],
          "finalAnswer": "Square wave switching between $-4.4\\text{ V}$ (rising ramp) and $+4.4\\text{ V}$ (falling ramp); $8.8\\text{ V}_{pp}$"
        },
        {
          "id": "p1-4-boyl2",
          "source": "Boylestad 11th Ed.",
          "refNumber": "Ch. 11 · §11.5",
          "title": "Practical Integrator Design: Bounding DC Gain & Finding Operating Band",
          "statement": "To prevent DC drift saturation, a practical op-amp integrator adds a feedback resistor $R_f = 100\\text{ k}\\Omega$ in parallel with $C = 0.01\\,\\mu\\text{F}$, with input resistor $R_i = 10\\text{ k}\\Omega$. Find (a) the DC voltage gain, (b) the lower corner frequency $f_c$, (c) the unity-gain frequency $f_0$, and (d) the minimum frequency for accurate integration.",
          "schematic": "integrator",
          "schematicValues": {
            "R": "10 kΩ",
            "C": "0.01 μF"
          },
          "schematicCaption": "Practical integrator adds R_f = 100 kΩ in parallel with C (not shown on ideal symbol).",
          "given": [
            "$R_i = 10\\text{ k}\\Omega$",
            "$R_f = 100\\text{ k}\\Omega$",
            "$C = 0.01\\,\\mu\\text{F}$"
          ],
          "required": [
            "(a) $A_{v(\\text{DC})}$",
            "(b) $f_c$",
            "(c) $f_0$",
            "(d) Minimum integration frequency"
          ],
          "steps": [
            {
              "label": "(a) Find DC closed-loop gain",
              "formulaLatex": "A_{v(\\text{DC})} = -\\frac{R_f}{R_i}",
              "formulaArabic": {
                "what": "عند التردد f = 0 تكون المتسعة مفتوحة (Open Circuit) فتعمل الدائرة كمكبر عاكس عادي.",
                "why": "المقاومة R_f هي التي وضعت سقفاً لكسب الـ DC ومنعت التشبع.",
                "numbers": "100 kΩ ÷ 10 kΩ = 10."
              },
              "calcLatex": "A_{v(\\text{DC})} = -\\frac{100\\text{ k}\\Omega}{10\\text{ k}\\Omega} = -10",
              "calcArabic": {
                "what": "كسب الـ DC صار -10 فقط بدل ما لا نهاية!",
                "why": "هذا يحفظ الخرج خطياً حتى لو وُجد جهد انزياح DC صغير بالمدخل.",
                "numbers": "-100 / 10 = -10 بدون وحدة."
              }
            },
            {
              "label": "(b) & (c) Find break frequency $f_c$ and unity-gain frequency $f_0$",
              "formulaLatex": "f_c = \\frac{1}{2\\pi R_f C}, \\qquad f_0 = \\frac{1}{2\\pi R_i C}",
              "formulaArabic": {
                "what": "حسبنا تردد القطع f_c من R_f C وتردد الكسب الوحيد f_0 من R_i C.",
                "why": "فوق f_c يبدأ الكسب بالانحدار بمعدل -20 dB/dec كالمكامل الحقيقي، وعند f_0 يصل الكسب إلى 1 (0 dB).",
                "numbers": "نحوّل R_f = 10⁵ Ω، R_i = 10⁴ Ω، و C = 10⁻⁸ F."
              },
              "calcLatex": "f_c = \\frac{1}{2\\pi(10^5)(10^{-8})} = 159.15\\text{ Hz}, \\qquad f_0 = \\frac{1}{2\\pi(10^4)(10^{-8})} = 1.592\\text{ kHz}",
              "calcArabic": {
                "what": "تردد القطع f_c = 159.2 Hz وتردد الكسب الوحيد f_0 = 1.592 kHz.",
                "why": "بما إن R_f = 10 R_i فإن f_0 = 10 f_c دائماً!",
                "numbers": "1 / (2π × 10⁻³) = 159.15 Hz و 1 / (2π × 10⁻⁴) = 1591.55 Hz."
              }
            },
            {
              "label": "(d) Specify the minimum clean integration frequency",
              "formulaLatex": "f_{\\min} \\ge 10\\,f_c",
              "formulaArabic": {
                "what": "حددنا أدنى تردد عملي للحصول على تكامل دقيق بدون تأثير كبير من R_f.",
                "why": "على بعد عقد (decade) واحد فوق f_c تصبح مفاعلة المتسعة X_C ≤ R_f/10 فتسيطر المتسعة على المسار.",
                "numbers": "10 × 159.15 Hz = 1.59 kHz."
              },
              "calcLatex": "f_{\\min} = 10 \\times 159.15\\text{ Hz} \\approx 1.59\\text{ kHz}",
              "calcArabic": {
                "what": "أدنى تردد للتكامل النظيف هو 1.59 kHz تقريباً.",
                "why": "تحت هذا التردد تبدأ الموجة المثلثية بالتشوه والانحناء نحو موجة مربعة مقلوبة.",
                "numbers": "10 × 159.15 = 1591.5 Hz = 1.59 kHz."
              }
            }
          ],
          "finalAnswer": "$A_{v(\\text{DC})} = -10,\\; f_c = 159.2\\text{ Hz},\\; f_0 = 1.59\\text{ kHz},\\; f_{\\min} \\ge 1.59\\text{ kHz}$"
        }
      ],
      "quiz": [
        {
          "id": "q1-4-1",
          "type": "Concept",
          "question": "When a symmetric square wave drives an ideal op-amp integrator, what is the output waveform?",
          "options": [
            "A pulse train",
            "A sine wave",
            "A triangular wave",
            "A DC level"
          ],
          "answerIndex": 2,
          "explanation": "Integrating a constant positive level produces a negative linear ramp; integrating a constant negative level produces a positive linear ramp—forming a triangle."
        },
        {
          "id": "q1-4-2",
          "type": "Concept",
          "question": "Why is a large resistor $R_f$ connected in parallel with capacitor $C$ in a practical integrator?",
          "options": [
            "To increase high-frequency noise gain",
            "To bound the DC gain and prevent saturation caused by input offsets",
            "To convert the integrator into a differentiator",
            "To shift the phase by $+90^\\circ$"
          ],
          "answerIndex": 1,
          "explanation": "At DC, an open capacitor gives infinite open-loop gain, driving tiny offsets into saturation. $R_f$ caps the DC gain at $-R_f/R_i$."
        },
        {
          "id": "q1-4-3",
          "type": "Concept",
          "question": "How is a practical op-amp differentiator stabilized against high-frequency noise oscillation?",
          "options": [
            "Adding a capacitor in parallel with $R_f$",
            "Removing $R_f$ completely",
            "Placing a small resistor $R_i$ in series with the input capacitor $C$",
            "Connecting the input to the ($+$) terminal"
          ],
          "answerIndex": 2,
          "explanation": "Series $R_i$ limits the minimum input impedance at high frequencies so HF gain caps at $-R_f/R_i$ instead of rising without bound."
        },
        {
          "id": "q1-4-4",
          "type": "Numerical",
          "question": "An ideal integrator has $R_i = 50\\text{ k}\\Omega$ and $C = 0.02\\,\\mu\\text{F}$. For a constant input $V_{in} = +2\\text{ V}$, what is the output ramp rate?",
          "options": [
            "$-2000\\text{ V/s}$",
            "$+2000\\text{ V/s}$",
            "$-2\\text{ V/s}$",
            "$-500\\text{ V/s}$"
          ],
          "answerIndex": 0,
          "explanation": "$R_i C = (50\\times 10^3)(0.02\\times 10^{-6}) = 10^{-3}\\text{ s}$. Slope $= -V_{in}/(R_i C) = -2/0.001 = -2000\\text{ V/s}$."
        },
        {
          "id": "q1-4-5",
          "type": "Numerical",
          "question": "For a differentiator with $R_f = 10\\text{ k}\\Omega$ and $C = 0.05\\,\\mu\\text{F}$, a ramp rises at $+4000\\text{ V/s}$. What is $V_{out}$?",
          "options": [
            "$+2\\text{ V}$",
            "$-2\\text{ V}$",
            "$-20\\text{ V}$",
            "$-0.2\\text{ V}$"
          ],
          "answerIndex": 1,
          "explanation": "$R_f C = 10^4 \\times 5\\times 10^{-8} = 5\\times 10^{-4}\\text{ s}$. $V_{out} = -(5\\times 10^{-4})(4000) = -2\\text{ V}$."
        },
        {
          "id": "q1-4-6",
          "type": "Trap",
          "question": "A triangular wave ramps from $-3\\text{ V}$ to $+3\\text{ V}$ in $20\\,\\mu\\text{s}$. What is the slope $dV_{in}/dt$?",
          "options": [
            "$1.5\\times 10^5\\text{ V/s}$",
            "$3.0\\times 10^5\\text{ V/s}$",
            "$6.0\\times 10^5\\text{ V/s}$",
            "$300\\text{ V/s}$"
          ],
          "answerIndex": 1,
          "explanation": "$\\Delta V = +3 - (-3) = 6\\text{ V}$ (NOT $3\\text{ V}$), so slope $= 6 / (20\\times 10^{-6}) = 3.0\\times 10^5\\text{ V/s}$."
        },
        {
          "id": "q1-4-7",
          "type": "Concept",
          "question": "What is the output of an ideal differentiator when a pure constant DC voltage of $+5\\text{ V}$ is applied (in steady state)?",
          "options": [
            "A negative ramp",
            "$-5\\text{ V}$",
            "$0\\text{ V}$",
            "$-V_{sat}$"
          ],
          "answerIndex": 2,
          "explanation": "The derivative of a constant DC voltage is zero, and the input capacitor blocks DC current completely."
        },
        {
          "id": "q1-4-8",
          "type": "Numerical",
          "question": "A practical integrator uses $R_f = 200\\text{ k}\\Omega$ and $C = 0.01\\,\\mu\\text{F}$. What is its lower break frequency $f_c$?",
          "options": [
            "$79.6\\text{ Hz}$",
            "$796\\text{ Hz}$",
            "$159.2\\text{ Hz}$",
            "$15.9\\text{ Hz}$"
          ],
          "answerIndex": 0,
          "explanation": "$f_c = 1/(2\\pi \\times 2\\times 10^5 \\times 10^{-8}) = 1/(2\\pi \\times 2\\times 10^{-3}) = 79.58\\text{ Hz}$."
        },
        {
          "id": "q1-4-9",
          "type": "Concept",
          "question": "At what rate does the closed-loop gain magnitude of an ideal op-amp integrator decrease with frequency?",
          "options": [
            "$-6\\text{ dB/dec}$",
            "$-20\\text{ dB/dec}$",
            "$-40\\text{ dB/dec}$",
            "$+20\\text{ dB/dec}$"
          ],
          "answerIndex": 1,
          "explanation": "$|H(j\\omega)| = 1/(\\omega R_i C)$ is inversely proportional to frequency $f$, giving a $-20\\text{ dB/decade}$ ($-6\\text{ dB/octave}$) roll-off."
        }
      ]
    },
    {
      "id": "t1-5",
      "code": "1.5",
      "title": "Comparators, Schmitt Trigger, Zener Bounding & Voltage Follower",
      "shortTitle": "Comparators & Schmitt",
      "subtitle": "Zero/nonzero-level detection, positive-feedback hysteresis, Zener output clamping, and unity-gain buffering.",
      "simulatorId": "ch1-schmitt-zener",
      "theory": [
        {
          "heading": "Open-Loop Comparators (Zero & Nonzero-Level)",
          "body": "Without feedback, the op-amp acts as a high-gain voltage comparator: even a microvolt difference between $V_{in}$ and the reference slams $V_{out}$ to $+V_{out(\\max)}$ or $-V_{out(\\max)}$ (saturation). Grounding the reference yields a zero-level detector; using a resistive divider supplies a nonzero threshold $V_{REF}$.",
          "schematic": "comparator-ref",
          "schematicValues": {
            "vref": "V_REF"
          },
          "caption": "Fig. 1.8: Nonzero-level comparator; output switches high whenever V_in > V_REF."
        },
        {
          "heading": "Schmitt Trigger (Hysteresis) & Noise Immunity",
          "body": "Plain comparators chatter wildly when slow-moving signals carry small noise spikes near $V_{REF}$. Applying positive feedback creates two distinct thresholds—the Upper Trigger Point ($V_{UTP}$) and Lower Trigger Point ($V_{LTP}$)—separated by the hysteresis band $V_H = V_{UTP} - V_{LTP}$.",
          "schematic": "schmitt-trigger",
          "schematicValues": {
            "R1": "R₁",
            "R2": "R₂"
          },
          "caption": "Fig. 1.9: Inverting Schmitt trigger; positive feedback fraction B = R_2/(R_1+R_2) sets ± V_UTP/LTP.",
          "examTip": "In an inverting Schmitt trigger, when $V_{out} = +V_{out(\\max)}$ the threshold sits at $+V_{UTP}$, and it stays high until $V_{in}$ rises ABOVE $V_{UTP}$. Then output flips to $-V_{out(\\max)}$ and the threshold jumps down to $V_{LTP}$!"
        },
        {
          "heading": "Zener Output Bounding & Voltage Follower Buffer",
          "body": "Open-loop saturation levels ($\\pm 13\\text{ V}$ on $\\pm 15\\text{ V}$ rails) are poorly controlled and too large for $5\\text{ V}$ digital logic. Placing back-to-back Zener diodes in the feedback loop clamps the output symmetrically to $\\pm(V_Z + 0.7\\text{ V})$. Meanwhile, the voltage follower ($A_v = 1$) acts as an ideal impedance buffer between high-resistance sensors and low-resistance loads.",
          "table": {
            "headers": [
              "Circuit",
              "Feedback Type",
              "Output States",
              "Typical Application"
            ],
            "rows": [
              [
                "Zero / Ref Comparator",
                "None (open-loop)",
                "$\\pm V_{sat}$",
                "Zero-crossing & threshold detection"
              ],
              [
                "Schmitt Trigger",
                "Positive ($R_1, R_2$)",
                "$\\pm V_{out(\\max)}$ with $V_H$",
                "Noisy sine-to-square squaring"
              ],
              [
                "Zener-Bounded Comparator",
                "Nonlinear (back-to-back Zener)",
                "$\\pm(V_Z + 0.7\\text{ V})$",
                "Logic-level clamping / limiting"
              ],
              [
                "Voltage Follower",
                "100% Negative ($R_f = 0$)",
                "$V_{out} = V_{in}$",
                "Sensor buffering (no loading loss)"
              ]
            ]
          },
          "schematic": "zener-bounding",
          "schematicValues": {
            "R": "R_i"
          },
          "caption": "Fig. 1.10: Zener-bounded comparator/limiter clamping output voltage to ±(V_Z + 0.7 V)."
        }
      ],
      "formulas": [
        {
          "name": "Comparator Reference Voltage Divider",
          "latex": "V_{REF} = \\frac{R_2}{R_1 + R_2}(+V)",
          "note": "Sets the switching threshold of a nonzero-level detector.",
          "arabic": {
            "what": "استخدمنا قانون مجزّئ الجهد لحساب فولتية المرجع V_REF.",
            "why": "لأن تيار دخل الأوب-آمب صفر، المقاومتان R_1 و R_2 على التوالي تماماً.",
            "numbers": "وحّد وحدات R_1 و R_2 (كلاهما kΩ)؛ الناتج يحمل نفس وحدة جهد المصدر +V."
          }
        },
        {
          "name": "Schmitt Trigger Thresholds (UTP & LTP)",
          "latex": "V_{UTP} = \\frac{R_2}{R_1 + R_2}\\big(+V_{out(\\max)}\\big), \\qquad V_{LTP} = \\frac{R_2}{R_1 + R_2}\\big(-V_{out(\\max)}\\big)",
          "note": "Assumes symmetric output saturation $\\pm V_{out(\\max)}$; $B = R_2/(R_1+R_2)$.",
          "arabic": {
            "what": "حسبنا نقطتي القدح العليا (V_UTP) والدنيا (V_LTP) لقداحة شميت.",
            "why": "لأن الخرج يتغذى راجعاً للطرف غير العاكس (+) عبر مجزّئ الجهد R_1, R_2 مما يخلق عتبتين مختلفتين.",
            "numbers": "انتبه: نضرب في +V_out(max) (وليس جهد المصدر +V_CC إلا إذا أُعطي التساوي تقريباً!).",
            "examTrap": "لا تستخدم V_CC = 15 V إذا السؤال أعطى V_out(max) = 13 V!"
          }
        },
        {
          "name": "Hysteresis Voltage Width",
          "latex": "V_H = V_{UTP} - V_{LTP}",
          "note": "Width of the dead-band; noise smaller than $V_H$ cannot cause false switching.",
          "arabic": {
            "what": "عرض نطاق التخلفية (Hysteresis) يساوي الفرق بين العتبة العليا والعتبة الدنيا.",
            "why": "كلما زادت V_H زادت مناعة الدائرة ضد الضوضاء الموجودة على إشارة الدخل.",
            "numbers": "بسبب الإشارة السالبة لـ V_LTP، يصبح الطرح جمعاً للمقدارين؛ مثلاً +4.16 - (-4.16) = 8.31 V."
          }
        },
        {
          "name": "Symmetric Zener-Bounded Output",
          "latex": "V_{out(\\max)} = \\pm(V_Z + V_D) = \\pm(V_Z + 0.7\\text{ V})",
          "note": "Two identical back-to-back Zener diodes: one conducts in breakdown ($V_Z$), the other forward-biases ($0.7\\text{ V}$).",
          "arabic": {
            "what": "حدود جهد الخرج المقيدة بثنائيي زينر متعاكسين.",
            "why": "في كل نصف موجة يدخل أحد الزينرين منطقة الانهيار (V_Z) والآخر ينحاز أمامياً (0.7 V) فيتجمع الجهدان.",
            "numbers": "إذا V_Z = 4.7 V يكون القيد ±(4.7 + 0.7) = ± 5.4 V وليس ± 4.7 V!",
            "examTrap": "نسيان إضافة 0.7 V للزينر المنحاز أمامياً خطأ شائع جداً في أسئلة الاختيارات!"
          }
        },
        {
          "name": "Asymmetric Zener Bounding",
          "latex": "+V_{out(\\max)} = +(V_{Z1} + 0.7\\text{ V}), \\qquad -V_{out(\\max)} = -(V_{Z2} + 0.7\\text{ V})",
          "note": "Different Zener ratings yield different positive and negative clamping levels.",
          "arabic": {
            "what": "التقييد غير المتماثل عند استعمال زينرين بجهدين مختلفين V_Z1 و V_Z2.",
            "why": "للحصول مثلاً على خرج متوافق مع TTL (+5 V تقريباً وسالب صغير) بمقارن واحد.",
            "numbers": "تأكد من اتجاه كل زينر على الرسم حتى لا تعكس الحدين الموجب والسالب."
          }
        },
        {
          "name": "Voltage Follower Buffer Parameters",
          "latex": "A_v = 1, \\qquad Z_{in} \\approx (1 + A_{ol}) r_d \\to \\infty, \\qquad Z_{out} \\approx \\frac{r_o}{1 + A_{ol}} \\to 0",
          "note": "Eliminates voltage-divider loading error between high-$R_s$ sensors and low-$R_L$ loads.",
          "arabic": {
            "what": "معاملات تابع الجهد (Buffer): كسب يساوي 1، ممانعة دخل هائلة جداً، وممانعة خرج شبه صفر.",
            "why": "لأن التغذية الراجعة 100% (B = 1) تضرب r_d في (1 + A_ol) وتقسم r_o على (1 + A_ol).",
            "numbers": "مثلاً لو r_d = 2 MΩ و A_ol = 100,000، فتصير Z_in ≈ 200 GΩ نظرياً!"
          }
        }
      ],
      "problems": [
        {
          "id": "p1-5-lec12",
          "source": "Lecture Example",
          "refNumber": "Example 12",
          "title": "Nonzero-Level Comparator with Voltage-Divider Reference",
          "statement": "A nonzero-level comparator derives its reference voltage from $+V = +15\\text{ V}$ through a voltage divider with $R_1 = 8.2\\text{ k}\\Omega$ (top resistor) and $R_2 = 1.0\\text{ k}\\Omega$ (bottom resistor to ground). The input $V_{in} = 2\\sin(\\omega t)\\text{ V}$ drives the ($+$) input while $V_{REF}$ drives the ($-$) input. Assuming $\\pm V_{out(\\max)} = \\pm 13\\text{ V}$, determine $V_{REF}$, the output states, and the positive duty cycle.",
          "schematic": "comparator-ref",
          "schematicValues": {
            "vref": "+1.63 V"
          },
          "schematicCaption": "Lecture Example 12: Nonzero-level detector switching whenever V_in crosses +1.63 V.",
          "given": [
            "$+V = +15\\text{ V}$",
            "$R_1 = 8.2\\text{ k}\\Omega,\\; R_2 = 1.0\\text{ k}\\Omega$",
            "$V_{in} = 2\\sin(\\omega t)\\text{ V}$",
            "$\\pm V_{out(\\max)} = \\pm 13\\text{ V}$"
          ],
          "required": [
            "$V_{REF}$",
            "Output switching behavior",
            "Positive pulse duty cycle"
          ],
          "simulatorId": "ch1-schmitt-zener",
          "steps": [
            {
              "label": "Compute the reference threshold voltage $V_{REF}$",
              "formulaLatex": "V_{REF} = \\frac{R_2}{R_1 + R_2}(+V)",
              "formulaArabic": {
                "what": "حسبنا جهد العتبة V_REF بمجزّئ الجهد المربوط بالطرف العاكس (−).",
                "why": "لأن تيار دخل الأوب-آمب صفر، لا يؤثر على قسمة الجهد بين R_1 و R_2.",
                "numbers": "R_1 + R_2 = 8.2 + 1.0 = 9.2 kΩ؛ وحدة kΩ تُختصر بين البسط والمقام."
              },
              "calcLatex": "V_{REF} = \\frac{1.0}{8.2 + 1.0}(15\\text{ V}) = \\frac{15}{9.2} = +1.63\\text{ V}",
              "calcArabic": {
                "what": "جهد المرجع يساوي +1.63 V.",
                "why": "بما إن قمة الموجة الجيبية 2.0 V > 1.63 V، فالخرج سيبدل حالته في كل دورة.",
                "numbers": "15 ÷ 9.2 = 1.6304 V ≈ +1.63 V."
              }
            },
            {
              "label": "Determine output switching angles and duty cycle",
              "formulaLatex": "2\\sin\\theta = 1.63 \\implies \\theta = \\arcsin\\!\\left(\\frac{1.63}{2}\\right), \\qquad D = \\frac{180^\\circ - 2\\theta}{360^\\circ}\\times 100\\%",
              "formulaArabic": {
                "what": "وجدنا الزاوية التي تقطع عندها الموجة الجيبية مستوى +1.63 V وحسبنا نسبة العمل (Duty Cycle).",
                "why": "يكون الخرج +13 V فقط عندما يكون V_in > +1.63 V (بين θ و 180^° - θ) ويبقى -13 V بقية الدورة.",
                "numbers": "1.6304 / 2 = 0.8152؛ وتأكد أن الحاسبة بوضع الدرجات (DEG)."
              },
              "calcLatex": "\\theta = \\arcsin(0.8152) = 54.61^\\circ \\implies \\text{ON span} = 180^\\circ - 2(54.61^\\circ) = 70.78^\\circ \\implies D = \\frac{70.78^\\circ}{360^\\circ} = 19.66\\%",
              "calcArabic": {
                "what": "ينقلب الخرج إلى +13 V لمدة 70.78^° من كل دورة (duty cycle = 19.66%) ويكون -13 V لبقية الدورة.",
                "why": "هكذا نولّد نبضات ضيقة من موجة جيبية بتغيير قيمة V_REF.",
                "numbers": "70.78 ÷ 360 × 100% = 19.66%."
              }
            }
          ],
          "finalAnswer": "$V_{REF} = +1.63\\text{ V}$; $V_{out} = +13\\text{ V}$ for $V_{in} > 1.63\\text{ V}$ ($19.66\\%$ duty cycle), else $-13\\text{ V}$"
        },
        {
          "id": "p1-5-lec13",
          "source": "Lecture Example",
          "refNumber": "Example 13",
          "title": "Inverting Schmitt Trigger: UTP, LTP & Hysteresis Width",
          "statement": "An inverting Schmitt trigger uses feedback resistor $R_1 = 100\\text{ k}\\Omega$ and ground resistor $R_2 = 47\\text{ k}\\Omega$. If the op-amp output saturates at $\\pm V_{out(\\max)} = \\pm 13\\text{ V}$ (powered by $\\pm 15\\text{ V}$ supplies), find $V_{UTP}$, $V_{LTP}$, and the hysteresis voltage $V_H$.",
          "schematic": "schmitt-trigger",
          "schematicValues": {
            "R1": "100 kΩ",
            "R2": "47 kΩ"
          },
          "schematicCaption": "Lecture Example 13: Positive-feedback Schmitt trigger with V_H = 8.31 V.",
          "given": [
            "$R_1 = 100\\text{ k}\\Omega$",
            "$R_2 = 47\\text{ k}\\Omega$",
            "$\\pm V_{out(\\max)} = \\pm 13\\text{ V}$"
          ],
          "required": [
            "$V_{UTP}$",
            "$V_{LTP}$",
            "Hysteresis $V_H$"
          ],
          "simulatorId": "ch1-schmitt-zener",
          "steps": [
            {
              "label": "Compute the positive feedback fraction $B$ and trigger points",
              "formulaLatex": "B = \\frac{R_2}{R_1 + R_2}, \\qquad V_{UTP} = +B\\,V_{out(\\max)}, \\qquad V_{LTP} = -B\\,V_{out(\\max)}",
              "formulaArabic": {
                "what": "حسبنا معامل التغذية الراجعة الموجبة B ثم ضربناه في +13 V و -13 V.",
                "why": "لأن جهد الطرف (+) يتغيّر فور انقلاب الخرج مما يخلق عتبتي قدح متماثلتين.",
                "numbers": "استخدمنا V_out(max) = 13 V وليس جهد المصدر 15 V!"
              },
              "calcLatex": "B = \\frac{47}{100 + 47} = 0.3197 \\implies V_{UTP} = +(0.3197)(13) = +4.16\\text{ V}, \\quad V_{LTP} = -4.16\\text{ V}",
              "calcArabic": {
                "what": "العتبة العليا +4.16 V والعتبة الدنيا -4.16 V.",
                "why": "لو صعد V_in من -6 V يتأخر الانقلاب إلى -13 V حتى يعبر +4.16 V؛ وبالرجوع يتأخر حتى ينزل تحت -4.16 V.",
                "numbers": "47 ÷ 147 = 0.31973؛ و 0.31973 × 13 = 4.156 V ≈ 4.16 V."
              }
            },
            {
              "label": "Calculate the hysteresis band width $V_H$",
              "formulaLatex": "V_H = V_{UTP} - V_{LTP}",
              "formulaArabic": {
                "what": "طرحنا العتبة الدنيا من العتبة العليا لإيجاد عرض نطاق التخلفية.",
                "why": "تمثل V_H أقصى ذبذبة ضوضاء يمكن للدائرة تجاهلها بدون تبديل كاذب.",
                "numbers": "نحافظ على الرقم قبل التقريب (4.1565 × 2 = 8.313 V)."
              },
              "calcLatex": "V_H = 4.156 - (-4.156) = 8.31\\text{ V}",
              "calcArabic": {
                "what": "عرض التخلفية يساوي 8.31 V.",
                "why": "أي ضوضاء سعتها أقل من 8.31 V بعد حدوث الانقلاب لن تستطيع عكس حالة الخرج.",
                "numbers": "4.156 + 4.156 = 8.312 V ≈ 8.31 V."
              }
            }
          ],
          "finalAnswer": "$V_{UTP} = +4.16\\text{ V}, \\qquad V_{LTP} = -4.16\\text{ V}, \\qquad V_H = 8.31\\text{ V}$"
        },
        {
          "id": "p1-5-lec14",
          "source": "Lecture Example",
          "refNumber": "Example 14",
          "title": "Zener-Bounded Comparator Output Levels & Zener Current",
          "statement": "A comparator uses back-to-back $4.7\\text{ V}$ Zener diodes ($V_D = 0.7\\text{ V}$ forward drop) in the feedback path to limit the output swing, with input resistor $R_i = 10\\text{ k}\\Omega$ and op-amp supplies $\\pm 15\\text{ V}$. Determine the bounded output levels $\\pm V_{out(\\max)}$ and the feedback current through the Zeners when $V_{in} = +10\\text{ V}$.",
          "schematic": "zener-bounding",
          "schematicValues": {
            "R": "10 kΩ"
          },
          "schematicCaption": "Lecture Example 14: Symmetric Zener clamping at ± 5.4 V.",
          "given": [
            "$V_Z = 4.7\\text{ V}$",
            "$V_D = 0.7\\text{ V}$",
            "$R_i = 10\\text{ k}\\Omega$",
            "$V_{in} = +10\\text{ V}$"
          ],
          "required": [
            "Bounded output levels $\\pm V_{out(\\max)}$",
            "Current $I_Z$ at $V_{in} = +10\\text{ V}$"
          ],
          "simulatorId": "ch1-schmitt-zener",
          "steps": [
            {
              "label": "Find the positive and negative clamped output limits",
              "formulaLatex": "V_{out(\\max)} = \\pm(V_Z + V_D)",
              "formulaArabic": {
                "what": "جمعنا جهد انهيار أحد الزينرين مع الهبوط الأمامي للزينر المعاكس له.",
                "why": "لأنهما مربوطان بالتعاكس على التوالي (back-to-back)، دائماً واحد ينحاز عكسياً (4.7 V) والثاني أمامياً (0.7 V).",
                "numbers": "التأكد: هل 5.4 V أصغر من جهد تشبع الأوب-آمب (≈ 13 V)؟ نعم، إذن الزينرات هي التي تقيّد الخرج.",
                "examTrap": "لا تنسى الـ 0.7 V؛ الجواب ± 5.4 V وليس ± 4.7 V."
              },
              "calcLatex": "V_{out(\\max)} = \\pm(4.7 + 0.7) = \\pm 5.4\\text{ V}",
              "calcArabic": {
                "what": "الخرج ينحصر بين -5.4 V و +5.4 V (مثالي للعمل مع دارات 5 V المنطقية).",
                "why": "هذا يحمي الدوائر التالية من ارتفاع الجهد إلى ± 13 V.",
                "numbers": "4.7 + 0.7 = 5.4 V."
              }
            },
            {
              "label": "Calculate the current flowing through the Zener branch at $V_{in} = +10\\text{ V}$",
              "formulaLatex": "I_Z = I_{in} = \\frac{V_{in}}{R_i}",
              "formulaArabic": {
                "what": "حسبنا تيار الزينر من قانون أوم عند مقاومة الدخل R_i.",
                "why": "طالما الزينران يوصلان ويقيّدان الخرج، فالأوب-آمب لا يزال ضمن التغذية الراجعة السالبة وتبقى العقدة السالبة أرضي افتراضي (0 V)!",
                "numbers": "10 kΩ = 10⁴ Ω."
              },
              "calcLatex": "I_Z = \\frac{10\\text{ V}}{10\\text{ k}\\Omega} = 1.0\\text{ mA} \\qquad (V_{out} = -5.4\\text{ V})",
              "calcArabic": {
                "what": "يمر تيار 1.0 mA عبر الزينرين بينما يستقر الخرج عند -5.4 V.",
                "why": "لأن الدخل موجب (+10 V) داخل على الطرف العاكس فيُقيّد الخرج عند الحد السالب -5.4 V.",
                "numbers": "10 ÷ 10,000 = 0.001 A = 1.0 mA."
              }
            }
          ],
          "finalAnswer": "$V_{out(\\max)} = \\pm 5.4\\text{ V}$; at $V_{in} = +10\\text{ V}$, $V_{out} = -5.4\\text{ V}$ and $I_Z = 1.0\\text{ mA}$"
        },
        {
          "id": "p1-5-floyd3",
          "source": "Floyd 9th Ed.",
          "refNumber": "Ch. 12 · §12-3",
          "title": "Eliminating Loading Error Using a Voltage Follower Buffer",
          "statement": "A high-impedance sensor ($V_s = 100\\text{ mV}$, internal resistance $R_s = 100\\text{ k}\\Omega$) must drive a $R_L = 1\\text{ k}\\Omega$ load. Compare the load voltage $V_L$ when (a) connected directly and (b) buffered by a voltage follower having $Z_{in} = 200\\text{ M}\\Omega$ and $Z_{out} \\approx 0\\,\\Omega$.",
          "schematic": "voltage-follower",
          "schematicValues": {},
          "schematicCaption": "Unity-gain voltage follower isolates the 100 kΩ sensor from the 1 kΩ load.",
          "given": [
            "$V_s = 100\\text{ mV}$",
            "$R_s = 100\\text{ k}\\Omega$",
            "$R_L = 1\\text{ k}\\Omega$",
            "$Z_{in(\\text{buf})} = 200\\text{ M}\\Omega$"
          ],
          "required": [
            "(a) Direct $V_L$",
            "(b) Buffered $V_L$"
          ],
          "steps": [
            {
              "label": "(a) Direct connection without buffer",
              "formulaLatex": "V_L = V_s \\cdot \\frac{R_L}{R_s + R_L}",
              "formulaArabic": {
                "what": "حسبنا جهد الحمل بمجزّئ الجهد بين مقاومة الحساس ومقاومة الحمل.",
                "why": "عند التوصيل المباشر يضيع معظم جهد الحساس داخل مقاومته الداخلية الكبيرة.",
                "numbers": "R_s + R_L = 100 + 1 = 101 kΩ."
              },
              "calcLatex": "V_L = 100\\text{ mV} \\cdot \\frac{1\\text{ k}\\Omega}{100\\text{ k}\\Omega + 1\\text{ k}\\Omega} = 0.99\\text{ mV}\\quad (99\\%\\text{ signal lost!})",
              "calcArabic": {
                "what": "وصل إلى الحمل 0.99 mV فقط — يعني ضاعت 99% من الإشارة!",
                "why": "هذا مثال كلاسيكي يوضح مشكلة التحميل (Loading Effect).",
                "numbers": "100 ÷ 101 = 0.9901 mV."
              }
            },
            {
              "label": "(b) Buffered connection via voltage follower",
              "formulaLatex": "V_{in(\\text{buf})} = V_s \\cdot \\frac{Z_{in}}{R_s + Z_{in}}, \\qquad V_L = 1 \\cdot V_{in(\\text{buf})}",
              "formulaArabic": {
                "what": "حسبنا الجهد الواصل لمدخل البفر (Z_in = 200 MΩ) وهو نفسه يصل للحمل لأن A_v = 1 و Z_out ≈ 0.",
                "why": "لأن ممانعة الدخل أكبر بـ 2000 مرة من مقاومة الحساس.",
                "numbers": "نحوّل 200 MΩ = 200,000 kΩ لتتطابق الوحدة مع R_s = 100 kΩ."
              },
              "calcLatex": "V_L = 100\\text{ mV} \\cdot \\frac{200{,}000}{100 + 200{,}000} = 99.95\\text{ mV}\\quad (\\approx 100\\%\\text{ transferred!})",
              "calcArabic": {
                "what": "وصل إلى الحمل 99.95 mV — استرجعنا الإشارة كاملة تقريباً!",
                "why": "رغم إن كسب الجهد يساوي 1 فقط، لكن تابع الجهد يوفر كسب قدرة/تيار ممتاز ويمنع التحميل.",
                "numbers": "200,000 ÷ 200,100 × 100 = 99.95 mV."
              }
            }
          ],
          "finalAnswer": "(a) Direct: $V_L = 0.99\\text{ mV}$ | (b) Buffered: $V_L = 99.95\\text{ mV}$"
        }
      ],
      "quiz": [
        {
          "id": "q1-5-1",
          "type": "Concept",
          "question": "Which type of feedback is used in a Schmitt trigger to produce hysteresis?",
          "options": [
            "100% negative feedback",
            "No feedback (open-loop)",
            "Positive feedback",
            "Capacitive feedback"
          ],
          "answerIndex": 2,
          "explanation": "Positive feedback to the ($+$) input creates two distinct trigger thresholds ($V_{UTP}$ and $V_{LTP}$), eliminating noise chatter."
        },
        {
          "id": "q1-5-2",
          "type": "Numerical",
          "question": "In a nonzero-level detector with $+V = +12\\text{ V}$, $R_1 = 9\\text{ k}\\Omega$, and $R_2 = 3\\text{ k}\\Omega$ (to ground), what is $V_{REF}$?",
          "options": [
            "$+9\\text{ V}$",
            "$+4\\text{ V}$",
            "$+3\\text{ V}$",
            "$+6\\text{ V}$"
          ],
          "answerIndex": 2,
          "explanation": "$V_{REF} = 12 \\times 3/(9+3) = 12 \\times 0.25 = +3\\text{ V}$."
        },
        {
          "id": "q1-5-3",
          "type": "Numerical",
          "question": "A Schmitt trigger has $R_1 = 50\\text{ k}\\Omega, R_2 = 10\\text{ k}\\Omega$, and $\\pm V_{out(\\max)} = \\pm 12\\text{ V}$. Find $V_H$.",
          "options": [
            "$2.0\\text{ V}$",
            "$4.0\\text{ V}$",
            "$2.4\\text{ V}$",
            "$4.8\\text{ V}$"
          ],
          "answerIndex": 1,
          "explanation": "$B = 10/(50+10) = 1/6$. $V_{UTP} = +2.0\\text{ V}, V_{LTP} = -2.0\\text{ V}$, so $V_H = 2.0 - (-2.0) = 4.0\\text{ V}$."
        },
        {
          "id": "q1-5-4",
          "type": "Trap",
          "question": "Back-to-back $6.2\\text{ V}$ silicon Zener diodes ($V_D = 0.7\\text{ V}$) bound a comparator output. What are the actual clamping voltages?",
          "options": [
            "$\\pm 6.2\\text{ V}$",
            "$\\pm 5.5\\text{ V}$",
            "$\\pm 6.9\\text{ V}$",
            "$\\pm 12.4\\text{ V}$"
          ],
          "answerIndex": 2,
          "explanation": "One diode is in Zener breakdown ($6.2\\text{ V}$) while the opposing diode is forward-biased ($0.7\\text{ V}$), giving $\\pm(6.2 + 0.7) = \\pm 6.9\\text{ V}$."
        },
        {
          "id": "q1-5-5",
          "type": "Concept",
          "question": "In an inverting Schmitt trigger, if $V_{out} = +V_{out(\\max)}$, what must $V_{in}$ do to flip the output to $-V_{out(\\max)}$?",
          "options": [
            "Drop below $0\\text{ V}$",
            "Rise above $V_{UTP}$",
            "Drop below $V_{LTP}$",
            "Cross $V_H$"
          ],
          "answerIndex": 1,
          "explanation": "When $V_{out}$ is high, the ($+$) input is held at $V_{UTP}$. The inverting input $V_{in}$ must exceed $V_{UTP}$ to switch $V_{out}$ low."
        },
        {
          "id": "q1-5-6",
          "type": "Concept",
          "question": "What is the main advantage of a voltage follower over a direct wire connection?",
          "options": [
            "It provides voltage gain of 10",
            "It inverts the signal by $180^\\circ$",
            "It prevents source loading by offering very high $Z_{in}$ and very low $Z_{out}$",
            "It converts sine waves to square waves"
          ],
          "answerIndex": 2,
          "explanation": "With $A_v = 1$, a voltage follower provides impedance matching / buffering so high-resistance sources deliver full voltage to low-resistance loads."
        },
        {
          "id": "q1-5-7",
          "type": "Trap",
          "question": "A Schmitt trigger runs on $\\pm 15\\text{ V}$ supplies but saturates at $\\pm 13.5\\text{ V}$. Which voltage should be multiplied by $R_2/(R_1+R_2)$ to compute $V_{UTP}$?",
          "options": [
            "$+15\\text{ V}$",
            "$+13.5\\text{ V}$",
            "$+30\\text{ V}$",
            "$+1.5\\text{ V}$"
          ],
          "answerIndex": 1,
          "explanation": "The feedback divider samples the actual output terminal voltage $\\pm V_{out(\\max)} = \\pm 13.5\\text{ V}$, not the internal supply rail."
        },
        {
          "id": "q1-5-8",
          "type": "Numerical",
          "question": "If $V_{Z1} = 5.1\\text{ V}$ and $V_{Z2} = 3.3\\text{ V}$ (asymmetric back-to-back Zeners, $V_D = 0.7\\text{ V}$), what is the total peak-to-peak clamped swing?",
          "options": [
            "$8.4\\text{ V}_{pp}$",
            "$9.1\\text{ V}_{pp}$",
            "$9.8\\text{ V}_{pp}$",
            "$7.0\\text{ V}_{pp}$"
          ],
          "answerIndex": 2,
          "explanation": "Limits are $+(5.1+0.7) = +5.8\\text{ V}$ and $-(3.3+0.7) = -4.0\\text{ V}$; total swing $= 5.8 - (-4.0) = 9.8\\text{ V}_{pp}$."
        },
        {
          "id": "q1-5-9",
          "type": "Concept",
          "question": "Why does a simple zero-level comparator often produce multiple rapid transitions when driven by a slow noisy sine wave?",
          "options": [
            "Because $r_d$ is too small",
            "Because small noise fluctuations repeatedly cross the single $0\\text{ V}$ threshold",
            "Because $V_H$ is too wide",
            "Because of slew-rate limiting"
          ],
          "answerIndex": 1,
          "explanation": "With zero hysteresis ($V_H = 0$), even millivolts of noise trigger false flips near $0\\text{ V}$. A Schmitt trigger solves this."
        }
      ]
    },
    {
      "id": "t1-6",
      "code": "1.6",
      "title": "DC Offset Parameters & Bias-Current Compensation",
      "shortTitle": "DC Offsets & R_c",
      "subtitle": "Input offset voltage ($V_{IO}$), input bias currents ($I_{IB}^+, I_{IB}^-$), offset current ($I_{IO}$), and compensation resistor $R_c = R_1 \\parallel R_f$.",
      "simulatorId": "ch1-inv-noninv",
      "theory": [
        {
          "heading": "Sources of Unwanted DC Output Error",
          "body": "Even when both inputs are grounded ($V_{in} = 0\\text{ V}$), a real op-amp produces a small non-zero DC voltage at its output. Two physical mismatches inside the input differential BJT/FET stage cause this error: input offset voltage $V_{IO}$ (unequal $V_{BE}$ drops) and input bias currents $I_{IB}^+, I_{IB}^-$ (base currents required to bias the input pair).",
          "bullets": [
            "Input bias current $I_{IB}$: Average of the two input base currents, $I_{IB} = (I_{IB}^+ + I_{IB}^-)/2$.",
            "Input offset current $I_{IO}$: Magnitude of their mismatch, $I_{IO} = |I_{IB}^+ - I_{IB}^-|$. Typically $5\\times$ to $10\\times$ smaller than $I_{IB}$.",
            "Input offset voltage $V_{IO}$: Differential DC voltage required across the inputs to force $V_o$ back to $0\\text{ V}$. It is ALWAYS amplified by the noise gain $1 + R_f/R_1$—even in an inverting amplifier!"
          ],
          "schematic": "inverting",
          "schematicValues": {
            "R1": "R₁",
            "Rf": "R_f",
            "vinLabel": "0 V (GND)"
          },
          "caption": "Fig. 1.11: Inverting stage with V_in = 0 V for DC offset analysis; place R_c = R_1 ∥ R_f between (+) input and ground to cancel I_IB."
        },
        {
          "heading": "How $R_c = R_1 \\parallel R_f$ Cancels Common-Mode Bias Current",
          "body": "Without a compensation resistor, $I_{IB}^-$ drops voltage $I_{IB}^- R_f$ across $R_f$ while $v_+ = 0\\text{ V}$. Placing $R_c = R_1 \\parallel R_f$ in the ($+$) lead creates a matching drop $-I_{IB}^+ R_c$, so the output error depends only on the tiny difference $I_{IO} = |I_{IB}^+ - I_{IB}^-|$ instead of the full $I_{IB}$.",
          "table": {
            "headers": [
              "Error Source",
              "Uncompensated ($R_c = 0$)",
              "Compensated ($R_c = R_1 \\parallel R_f$)",
              "Remark"
            ],
            "rows": [
              [
                "Offset Voltage $V_{IO}$",
                "$V_{IO}\\left(1 + \\frac{R_f}{R_1}\\right)$",
                "$V_{IO}\\left(1 + \\frac{R_f}{R_1}\\right)$",
                "Not reduced by $R_c$ (use null pins / low-$V_{IO}$ IC)"
              ],
              [
                "Bias / Offset Current",
                "$I_{IB} R_f$",
                "$I_{IO} R_f$",
                "Typically drops by $70\\%\\text{–}90\\%$!"
              ],
              [
                "Worst-Case Total",
                "$V_{IO}\\left(1+\\frac{R_f}{R_1}\\right) + I_{IB} R_f$",
                "$V_{IO}\\left(1+\\frac{R_f}{R_1}\\right) + I_{IO} R_f$",
                "Magnitudes add for worst-case bound"
              ]
            ]
          },
          "examTip": "In exams, $V_{IO}$ is multiplied by $(1 + R_f/R_1)$, NOT $R_f/R_1$, even for an inverting amplifier! Think of $V_{IO}$ as a tiny battery sitting right inside the ($+$) terminal."
        }
      ],
      "formulas": [
        {
          "name": "Average Input Bias Current",
          "latex": "I_{IB} = \\frac{I_{IB}^+ + I_{IB}^-}{2}",
          "note": "Average DC current drawn by the two op-amp input terminals.",
          "arabic": {
            "what": "حسبنا معدل تيار الانحياز الداخل (I_IB) للطرفين الموجب والسالب.",
            "why": "لأن الترانزستورات بالمرحلة الأولى تحتاج تيار قاعدة صغير لتعمل في المنطقة الفعالة.",
            "numbers": "تأتي القيم بوحدة النانو أمبير (nA = 10⁻⁹ A) للـ BJT أو البيكو أمبير (pA) للـ FET."
          }
        },
        {
          "name": "Input Offset Current",
          "latex": "I_{IO} = \\left|I_{IB}^+ - I_{IB}^-\\right|",
          "note": "Difference magnitude between the two input bias currents.",
          "arabic": {
            "what": "حسبنا تيار الانزياح الداخل (I_IO) كفرق مطلق بين تياري الطرفين.",
            "why": "هذا الفرق هو الخطأ المتبقي بعد وضع مقاومة التعويض R_c.",
            "numbers": "يجب أخذ القيمة المطلقة لأننا لا نعلم أيهما أكبر (I_IB^+ أم I_IB^-)."
          }
        },
        {
          "name": "Output Offset Due to $V_{IO}$",
          "latex": "V_{O(V_{IO})} = V_{IO}\\left(1 + \\frac{R_f}{R_1}\\right)",
          "note": "Uses noise gain $1 + R_f/R_1$ for BOTH inverting and non-inverting amplifiers.",
          "arabic": {
            "what": "الخطأ بالخرج الناتج من جهد الانزياح الداخل V_IO.",
            "why": "لأن V_IO يُنمذج كمصدر جهد صغير على الطرف (+)، فيرى كسب المكبر غير العاكس (1 + R_f/R_1) حتى لو الدائرة عاكسة!",
            "numbers": "حوّل V_IO من mV إلى V (أو اترك الناتج بالـ mV مباشرة).",
            "examTrap": "أكبر فخ بهذا الموضوع: ضرب V_IO في R_f/R_1 فقط! الصحيح دائماً (1 + R_f/R_1)."
          }
        },
        {
          "name": "Uncompensated Bias-Current Output Offset",
          "latex": "V_{O(IB,\\text{uncomp})} = I_{IB} R_f",
          "note": "Applies when no compensation resistor $R_c$ is placed in the non-inverting lead.",
          "arabic": {
            "what": "الخطأ بالخرج الناتج عن تيار الانحياز بدون وجود مقاومة تعويض (R_c = 0).",
            "why": "لأن تيار الطرف السالب I_IB^- يجبر على المرور في R_f (كون v_- = 0 فلا يمر تيار في R_1).",
            "numbers": "حوّل I_IB إلى أمبير (nA = 10⁻⁹) و R_f إلى أوم (kΩ = 10³)، فـ nA × kΩ = μV."
          }
        },
        {
          "name": "Compensation Resistor & Compensated Offset",
          "latex": "R_c = R_1 \\parallel R_f = \\frac{R_1 R_f}{R_1 + R_f}, \\qquad V_{O(IO,\\text{comp})} = I_{IO} R_f",
          "note": "Equalizes DC resistance seen by both inputs, reducing current error from $I_{IB} R_f$ to $I_{IO} R_f$.",
          "arabic": {
            "what": "قيمة مقاومة التعويض المثالية R_c ومقدار الخطأ المتبقي بعدها.",
            "why": "مقاومة R_c تجعل المقاومة التي يراها الطرف (+) تساوي المقاومة المكافئة التي يراها الطرف (−) وهي R_1 ∥ R_f.",
            "numbers": "إذا كانت R_f ≫ R_1 فإن R_c تكون أصغر بقليل من R_1 (دائماً تأكد: ناتج التوازي أصغر من أصغر مقاومة!)."
          }
        },
        {
          "name": "Total Worst-Case DC Output Offset Voltage",
          "latex": "V_{O(\\text{total})} = V_{IO}\\left(1 + \\frac{R_f}{R_1}\\right) + I_{\\text{err}} R_f",
          "note": "Set $I_{\\text{err}} = I_{IB}$ (uncompensated) or $I_{\\text{err}} = I_{IO}$ (compensated).",
          "arabic": {
            "what": "مجموع أقصى خطأ DC كلي بالخرج بسبب كل من V_IO وتيار الانحياز/الانزياح.",
            "why": "لأننا في أسوأ حالة (Worst-case) نفترض إن القطبية العشوائية لكلا الخطأين تتجمع بنفس الاتجاه.",
            "numbers": "اجمع الحدين بنفس الوحدة (كلاهما mV أو كلاهما V)!"
          }
        }
      ],
      "problems": [
        {
          "id": "p1-6-lec15",
          "source": "Lecture Example",
          "refNumber": "Example 15",
          "title": "Bias Current, Offset Current & Compensation Resistor Design",
          "statement": "An op-amp has input bias currents $I_{IB}^+ = 100\\text{ nA}$ and $I_{IB}^- = 80\\text{ nA}$. It is used in an inverting amplifier with $R_1 = 10\\text{ k}\\Omega$ and $R_f = 100\\text{ k}\\Omega$. Find (a) $I_{IB}$ and $I_{IO}$, (b) the uncompensated bias-current output offset, (c) the optimal compensation resistor $R_c$, and (d) the compensated output offset voltage (ignoring $V_{IO}$).",
          "schematic": "inverting",
          "schematicValues": {
            "R1": "10 kΩ",
            "Rf": "100 kΩ",
            "vinLabel": "0 V"
          },
          "schematicCaption": "Lecture Example 15: Adding R_c = 9.09 kΩ to (+) input drops current offset by 77.8%.",
          "given": [
            "$I_{IB}^+ = 100\\text{ nA}$",
            "$I_{IB}^- = 80\\text{ nA}$",
            "$R_1 = 10\\text{ k}\\Omega,\\; R_f = 100\\text{ k}\\Omega$"
          ],
          "required": [
            "(a) $I_{IB}, I_{IO}$",
            "(b) Uncompensated $V_{O(IB)}$",
            "(c) $R_c$",
            "(d) Compensated $V_{O(IO)}$"
          ],
          "steps": [
            {
              "label": "(a) Calculate average bias current and offset current",
              "formulaLatex": "I_{IB} = \\frac{I_{IB}^+ + I_{IB}^-}{2}, \\qquad I_{IO} = \\left|I_{IB}^+ - I_{IB}^-\\right|",
              "formulaArabic": {
                "what": "حسبنا المعدل (I_IB) والفرق المطلق (I_IO) لتياري القاعدة الداخلين.",
                "why": "نحتاج I_IB لحالة عدم التعويض ونحتاج I_IO لحالة وجود R_c.",
                "numbers": "القيمتان بوحدة nA فالناتج أيضاً بوحدة nA."
              },
              "calcLatex": "I_{IB} = \\frac{100 + 80}{2} = 90\\text{ nA}, \\qquad I_{IO} = |100 - 80| = 20\\text{ nA}",
              "calcArabic": {
                "what": "المعدل 90 nA بينما الفرق 20 nA فقط (أصغر بـ 4.5 مرات!).",
                "why": "هذا الفرق الصغير يبيّن مدى فعالية مقاومة التعويض.",
                "numbers": "(100+80)/2 = 90 nA و |100-80| = 20 nA."
              }
            },
            {
              "label": "(b) Uncompensated output offset vs. (c) $R_c$ & (d) compensated offset",
              "formulaLatex": "V_{O(IB)} = I_{IB} R_f, \\qquad R_c = R_1 \\parallel R_f = \\frac{R_1 R_f}{R_1 + R_f}, \\qquad V_{O(IO)} = I_{IO} R_f",
              "formulaArabic": {
                "what": "قارنّا الخطأ قبل وضع R_c وبعد وضع R_c = R_1 ∥ R_f.",
                "why": "مقاومة R_c توازي المقاومة المكافئة عند الطرف السالب فتلغي الجزء المشترك من التيارين.",
                "numbers": "التحويل السريع: 90 nA × 100 kΩ = (90× 10⁻⁹)(10⁵) = 9× 10⁻³ V = 9 mV."
              },
              "calcLatex": "V_{O(IB)} = (90\\times 10^{-9})(100\\times 10^3) = 9.0\\text{ mV} \\\\ R_c = \\frac{10 \\times 100}{10 + 100} = 9.09\\text{ k}\\Omega \\\\ V_{O(IO)} = (20\\times 10^{-9})(100\\times 10^3) = 2.0\\text{ mV}\\; (77.8\\%\\text{ reduction})",
              "calcArabic": {
                "what": "انخفض خطأ الخرج من 9.0 mV إلى 2.0 mV (انخفاض 77.8%) بمجرد إضافة مقاومة 9.09 kΩ!",
                "why": "تأكد من قيمة R_c: أصغر بقليل من R_1 = 10 kΩ لأن ناتج التوازي دائماً أصغر من الأصغر.",
                "numbers": "1000 ÷ 110 = 9.09 kΩ؛ و (9-2)/9 × 100% = 77.8%."
              }
            }
          ],
          "finalAnswer": "$I_{IB} = 90\\text{ nA},\\; I_{IO} = 20\\text{ nA};\\; V_{O(IB)} = 9.0\\text{ mV};\\; R_c = 9.09\\text{ k}\\Omega;\\; V_{O(IO)} = 2.0\\text{ mV}$"
        },
        {
          "id": "p1-6-lec16",
          "source": "Lecture Example",
          "refNumber": "Example 16",
          "title": "Total Worst-Case DC Output Offset Voltage (with & without $R_c$)",
          "statement": "A 741-style op-amp specifies $V_{IO} = 2\\text{ mV}$, $I_{IB} = 80\\text{ nA}$, and $I_{IO} = 20\\text{ nA}$. It is configured as an inverting amplifier with $R_1 = 2\\text{ k}\\Omega$ and $R_f = 200\\text{ k}\\Omega$. Find the total worst-case DC output offset voltage (a) without $R_c$ and (b) with $R_c = R_1 \\parallel R_f$.",
          "schematic": "inverting",
          "schematicValues": {
            "R1": "2 kΩ",
            "Rf": "200 kΩ",
            "vinLabel": "0 V"
          },
          "schematicCaption": "Lecture Example 16: V_IO dominates total offset (202 mV of 218 mV).",
          "given": [
            "$V_{IO} = 2\\text{ mV}$",
            "$I_{IB} = 80\\text{ nA}$",
            "$I_{IO} = 20\\text{ nA}$",
            "$R_1 = 2\\text{ k}\\Omega,\\; R_f = 200\\text{ k}\\Omega$"
          ],
          "required": [
            "(a) $V_{O(\\text{total,uncomp})}$",
            "(b) $R_c$ and $V_{O(\\text{total,comp})}$"
          ],
          "steps": [
            {
              "label": "Compute output offset contributed by $V_{IO}$",
              "formulaLatex": "V_{O(V_{IO})} = V_{IO}\\left(1 + \\frac{R_f}{R_1}\\right)",
              "formulaArabic": {
                "what": "حسبنا مساهمة جهد الانزياح V_IO في خطأ الخرج.",
                "why": "رغم إن الدائرة عاكسة بكسب -100، لكن V_IO يُضرب بكسب الضوضاء 1 + R_f/R_1 = 101.",
                "numbers": "200 / 2 = 100 ⇒ 1 + 100 = 101.",
                "examTrap": "انتبه: استخدام 100 × 2 = 200 mV بدل 101 × 2 = 202 mV خطأ امتحاني شهير!"
              },
              "calcLatex": "V_{O(V_{IO})} = (2\\text{ mV})\\left(1 + \\frac{200}{2}\\right) = (2\\text{ mV})(101) = 202\\text{ mV}",
              "calcArabic": {
                "what": "مساهمة V_IO وحدها هي 202 mV.",
                "why": "لاحظ إنها الجزء الأكبر جداً من الخطأ الكلي ولا تستطيع R_c تقليلها.",
                "numbers": "2 × 101 = 202 mV."
              }
            },
            {
              "label": "(a) Uncompensated total offset",
              "formulaLatex": "V_{O(\\text{total,uncomp})} = V_{O(V_{IO})} + I_{IB} R_f",
              "formulaArabic": {
                "what": "جمعنا خطأ V_IO مع خطأ تيار الانحياز بدون تعويض.",
                "why": "نفترض أسوأ حالة بتوافق إشارتي الخطأين معاً.",
                "numbers": "(80× 10⁻⁹)(200× 10³) = 16× 10⁻³ V = 16 mV."
              },
              "calcLatex": "V_{O(IB)} = (80\\times 10^{-9})(200\\times 10^3) = 16\\text{ mV} \\implies V_{O(\\text{total,uncomp})} = 202 + 16 = 218\\text{ mV}",
              "calcArabic": {
                "what": "إجمالي أسوأ خطأ DC بدون تعويض هو 218 mV.",
                "why": "وحدة الحدين mV فتم الجمع مباشرة.",
                "numbers": "202 + 16 = 218 mV."
              }
            },
            {
              "label": "(b) Compensated total offset with $R_c = R_1 \\parallel R_f$",
              "formulaLatex": "R_c = \\frac{R_1 R_f}{R_1 + R_f}, \\qquad V_{O(\\text{total,comp})} = V_{O(V_{IO})} + I_{IO} R_f",
              "formulaArabic": {
                "what": "أضفنا مقاومة التعويض R_c واستبدلنا I_IB بـ I_IO.",
                "why": "مقاومة R_c تلغي فقط تأثير تيار الانحياز المشترك وليس V_IO.",
                "numbers": "(20× 10⁻⁹)(200× 10³) = 4 mV."
              },
              "calcLatex": "R_c = \\frac{2\\times 200}{2 + 200} = 1.98\\text{ k}\\Omega, \\quad V_{O(IO)} = 4\\text{ mV} \\implies V_{O(\\text{total,comp})} = 202 + 4 = 206\\text{ mV}",
              "calcArabic": {
                "what": "هبط خطأ التيار من 16 mV إلى 4 mV، وصار المجموع 206 mV مع R_c = 1.98 kΩ.",
                "why": "لتقليل الـ 202 mV يجب استخدام أطراف التصفير (Offset Null) أو أوب-آمب حديث قليل V_IO.",
                "numbers": "400 ÷ 202 = 1.98 kΩ؛ و 202 + 4 = 206 mV."
              }
            }
          ],
          "finalAnswer": "(a) $218\\text{ mV}$ (uncomp.) | (b) $R_c = 1.98\\text{ k}\\Omega$, $206\\text{ mV}$ (comp.)",
          "examTrap": "Adding $R_c = R_1 \\parallel R_f$ NEVER cancels $V_{IO}$! Only offset-nulling or choosing a precision low-$V_{IO}$ op-amp removes the $202\\text{ mV}$ error.",
          "examTrapArabic": "تذكّر جيداً: مقاومة R_c لا تُلغي تأثير V_IO أبداً! هي تعالج خطأ تيار الانحياز فقط."
        },
        {
          "id": "p1-6-boyl3",
          "source": "Boylestad 11th Ed.",
          "refNumber": "Ch. 10 · §10.6",
          "title": "Percentage DC Offset Error Relative to AC Signal Output",
          "statement": "An inverting amplifier ($R_1 = 5\\text{ k}\\Omega, R_f = 500\\text{ k}\\Omega$) uses an op-amp with $V_{IO} = 1.5\\text{ mV}$, $I_{IB} = 200\\text{ nA}$, and $I_{IO} = 30\\text{ nA}$. If the desired AC output peak is $5.0\\text{ V}$, compare the worst-case DC offset error percentage with and without $R_c$.",
          "schematic": "inverting",
          "schematicValues": {
            "R1": "5 kΩ",
            "Rf": "500 kΩ",
            "vinLabel": "V_in"
          },
          "schematicCaption": "High-R_f inverting stage where I_IB R_f adds a significant 100 mV error.",
          "given": [
            "$R_1 = 5\\text{ k}\\Omega,\\; R_f = 500\\text{ k}\\Omega$",
            "$V_{IO} = 1.5\\text{ mV}$",
            "$I_{IB} = 200\\text{ nA},\\; I_{IO} = 30\\text{ nA}$",
            "$V_{o(\\text{peak})} = 5.0\\text{ V}$"
          ],
          "required": [
            "Offset voltage & % error without $R_c$",
            "$R_c$, offset voltage & % error with $R_c$"
          ],
          "steps": [
            {
              "label": "Compute $V_{IO}$, $I_{IB}$, and $I_{IO}$ output error terms",
              "formulaLatex": "V_{O(V_{IO})} = V_{IO}\\left(1 + \\frac{R_f}{R_1}\\right), \\quad V_{O(IB)} = I_{IB} R_f, \\quad V_{O(IO)} = I_{IO} R_f",
              "formulaArabic": {
                "what": "حسبنا كل مركبة خطأ على حدة حتى نقارن حجمها بسهولة.",
                "why": "في هذا السؤال R_f = 500 kΩ كبيرة جداً مما يجعل I_IB R_f كبيراً ومؤثراً.",
                "numbers": "1 + 500/5 = 101؛ و R_f = 5× 10⁵ Ω."
              },
              "calcLatex": "V_{O(V_{IO})} = 1.5(101) = 151.5\\text{ mV}, \\quad V_{O(IB)} = (200\\times 10^{-9})(5\\times 10^5) = 100\\text{ mV}, \\quad V_{O(IO)} = (30\\times 10^{-9})(5\\times 10^5) = 15\\text{ mV}",
              "calcArabic": {
                "what": "خطأ V_IO هو 151.5 mV، وخطأ I_IB هو 100 mV، لكن بعد التعويض ينزل خطأ التيار إلى 15 mV فقط.",
                "why": "شوف الفرق الضخم: 85 mV تم حذفها بمقاومة واحدة رخيصة!",
                "numbers": "1.5× 101 = 151.5 mV؛ 200× 0.5 = 100 mV؛ 30× 0.5 = 15 mV."
              }
            },
            {
              "label": "Compute $R_c$ and percentage errors relative to $5.0\\text{ V}$ ($5000\\text{ mV}$)",
              "formulaLatex": "R_c = R_1 \\parallel R_f, \\qquad \\%\\text{Error} = \\frac{V_{O(\\text{total})}}{V_{o(\\text{peak})}} \\times 100\\%",
              "formulaArabic": {
                "what": "قارنّا إجمالي الخطأ بالـ mV مع جهد الخرج المطلوب بعد تحويله إلى 5000 mV.",
                "why": "للتأكد من تطابق الوحدات عند حساب النسبة المئوية.",
                "numbers": "مجموع غير معوّض = 151.5 + 100 = 251.5 mV؛ معوّض = 151.5 + 15 = 166.5 mV."
              },
              "calcLatex": "R_c = \\frac{5\\times 500}{505} = 4.95\\text{ k}\\Omega \\\\ \\%\\text{Error}_{\\text{uncomp}} = \\frac{251.5}{5000} = 5.03\\%, \\qquad \\%\\text{Error}_{\\text{comp}} = \\frac{166.5}{5000} = 3.33\\%",
              "calcArabic": {
                "what": "تحسنت الدقة من خطأ 5.03% إلى 3.33% بإضافة مقاومة 4.95 kΩ.",
                "why": "لو احتجنا خطأ أقل من 1%، فلا بد من تصفير V_IO أيضاً.",
                "numbers": "251.5/50 = 5.03% و 166.5/50 = 3.33%."
              }
            }
          ],
          "finalAnswer": "$R_c = 4.95\\text{ k}\\Omega$; uncomp.: $251.5\\text{ mV}$ ($5.03\\%$) | comp.: $166.5\\text{ mV}$ ($3.33\\%$)"
        }
      ],
      "quiz": [
        {
          "id": "q1-6-1",
          "type": "Numerical",
          "question": "An op-amp has $I_{IB}^+ = 120\\text{ nA}$ and $I_{IB}^- = 100\\text{ nA}$. What are $I_{IB}$ and $I_{IO}$?",
          "options": [
            "$I_{IB} = 110\\text{ nA},\\; I_{IO} = 20\\text{ nA}$",
            "$I_{IB} = 220\\text{ nA},\\; I_{IO} = 20\\text{ nA}$",
            "$I_{IB} = 110\\text{ nA},\\; I_{IO} = 10\\text{ nA}$",
            "$I_{IB} = 20\\text{ nA},\\; I_{IO} = 110\\text{ nA}$"
          ],
          "answerIndex": 0,
          "explanation": "$I_{IB} = (120 + 100)/2 = 110\\text{ nA}$ and $I_{IO} = |120 - 100| = 20\\text{ nA}$."
        },
        {
          "id": "q1-6-2",
          "type": "Numerical",
          "question": "What is the ideal value of the bias-current compensation resistor $R_c$ for an inverting amplifier with $R_1 = 10\\text{ k}\\Omega$ and $R_f = 90\\text{ k}\\Omega$?",
          "options": [
            "$100\\text{ k}\\Omega$",
            "$9.0\\text{ k}\\Omega$",
            "$10\\text{ k}\\Omega$",
            "$80\\text{ k}\\Omega$"
          ],
          "answerIndex": 1,
          "explanation": "$R_c = R_1 \\parallel R_f = (10 \\times 90)/(10 + 90) = 900/100 = 9.0\\text{ k}\\Omega$."
        },
        {
          "id": "q1-6-3",
          "type": "Trap",
          "question": "An inverting amplifier has $R_1 = 1\\text{ k}\\Omega$, $R_f = 50\\text{ k}\\Omega$, and $V_{IO} = 2\\text{ mV}$. Ignoring bias currents, what is the output offset voltage?",
          "options": [
            "$2\\text{ mV}$",
            "$100\\text{ mV}$",
            "$102\\text{ mV}$",
            "$50\\text{ mV}$"
          ],
          "answerIndex": 2,
          "explanation": "$V_{IO}$ is amplified by the noise gain $(1 + R_f/R_1) = 1 + 50 = 51$, giving $51 \\times 2\\text{ mV} = 102\\text{ mV}$ (NOT $100\\text{ mV}$)."
        },
        {
          "id": "q1-6-4",
          "type": "Concept",
          "question": "Which DC error parameter is reduced when $R_c = R_1 \\parallel R_f$ is added to the non-inverting input?",
          "options": [
            "Input offset voltage $V_{IO}$",
            "Common-mode gain $A_{cm}$",
            "Output offset caused by average input bias current $I_{IB}$",
            "Slew-rate distortion"
          ],
          "answerIndex": 2,
          "explanation": "$R_c$ matches DC resistance seen by both inputs so the common-mode bias current $I_{IB}$ cancels, leaving only $I_{IO} R_f$. It has no effect on $V_{IO}$."
        },
        {
          "id": "q1-6-5",
          "type": "Numerical",
          "question": "Without $R_c$, an op-amp with $I_{IB} = 150\\text{ nA}$ and $R_f = 200\\text{ k}\\Omega$ produces what bias-current output offset?",
          "options": [
            "$3\\text{ mV}$",
            "$30\\text{ mV}$",
            "$300\\text{ mV}$",
            "$0.3\\text{ mV}$"
          ],
          "answerIndex": 1,
          "explanation": "$V_{O(IB)} = (150\\times 10^{-9})(200\\times 10^3) = 30\\times 10^{-3}\\text{ V} = 30\\text{ mV}$."
        },
        {
          "id": "q1-6-6",
          "type": "Concept",
          "question": "Why do FET-input op-amps (such as TL071/TL081) suffer much less bias-current offset than BJT-input 741 op-amps?",
          "options": [
            "Their $I_{IB}$ is in the picoampere ($\\text{pA}$) range rather than nanoamperes",
            "They have lower open-loop gain",
            "They do not need feedback resistors",
            "They have zero $V_{IO}$"
          ],
          "answerIndex": 0,
          "explanation": "Insulated-gate / JFET inputs draw negligible gate leakage current (typically tens of $\\text{pA}$ vs. $\\sim 80\\text{ nA}$ for BJTs)."
        },
        {
          "id": "q1-6-7",
          "type": "Numerical",
          "question": "If $R_c$ reduces the current-induced offset from $I_{IB} R_f$ to $I_{IO} R_f$ with $I_{IB} = 100\\text{ nA}$ and $I_{IO} = 10\\text{ nA}$, by what percentage does that term drop?",
          "options": [
            "$10\\%$",
            "$50\\%$",
            "$90\\%$",
            "$99\\%$"
          ],
          "answerIndex": 2,
          "explanation": "Dropping from $100$ to $10$ removes $90$ out of $100$, a $90\\%$ reduction."
        },
        {
          "id": "q1-6-8",
          "type": "Concept",
          "question": "Where is the compensation resistor $R_c$ physically connected in a standard inverting amplifier?",
          "options": [
            "In parallel with $R_f$",
            "In series with the output pin",
            "Between the non-inverting ($+$) input and ground",
            "Between the two supply pins"
          ],
          "answerIndex": 2,
          "explanation": "Connecting $R_c = R_1 \\parallel R_f$ from the ($+$) terminal to ground balances the DC path resistance seen by both input terminals."
        }
      ]
    },
    {
      "id": "t1-7",
      "code": "1.7",
      "title": "Frequency Response, Gain-Bandwidth Product & Slew Rate",
      "shortTitle": "BW, GBW & Slew Rate",
      "subtitle": "Single-pole open-loop roll-off, constant GBW ($f_T$), small-signal closed-loop BW ($f_{cl}$), slew rate ($SR$), and full-power frequency ($f_{\\max}$).",
      "simulatorId": "ch1-slew-rate",
      "theory": [
        {
          "heading": "Open-Loop Roll-Off & Gain-Bandwidth Product (GBW / $f_T$)",
          "body": "General-purpose op-amps include an internal compensation capacitor to prevent oscillation. That capacitor introduces a single dominant pole at a very low open-loop cutoff frequency $f_{c(ol)}$ (around $10\\text{ Hz}$ for a 741). Above $f_{c(ol)}$, gain falls at $-20\\text{ dB/dec}$, keeping the product of gain and bandwidth constant everywhere along the slope.",
          "bullets": [
            "Unity-gain frequency $f_T$ (also written $\\text{GBW}$): Frequency where open-loop gain drops to $1$ ($0\\text{ dB}$). For a 741, $f_T \\approx 1\\text{ MHz}$.",
            "Gain vs. Bandwidth trade-off: Lowering closed-loop gain by $10\\times$ expands closed-loop bandwidth by $10\\times$, because $A_{cl} \\cdot f_{cl} = f_T$.",
            "Noise-gain rule: Always divide $f_T$ by the noise gain $1 + R_f/R_1$, even for an inverting amplifier!"
          ]
        },
        {
          "heading": "Slew Rate ($SR$) & Large-Signal Triangular Distortion",
          "body": "Even if a signal is well inside the small-signal bandwidth $f_{cl}$, a large fast swing can outrun the internal capacitor charging current. Slew rate $SR$ is the maximum rate of change of output voltage (in $\\text{V}/\\mu\\text{s}$). When a sine wave slope $2\\pi f V_p$ exceeds $SR$, the sine wave morphs into a distorted triangular wave.",
          "table": {
            "headers": [
              "Limit Type",
              "Governing Spec",
              "Formula",
              "Depends on Amplitude $V_p$?"
            ],
            "rows": [
              [
                "Small-signal BW ($f_{cl}$)",
                "GBW / $f_T$ (linear pole)",
                "$f_{cl} = \\frac{f_T}{1 + R_f/R_1}$",
                "No (independent of $V_p$)"
              ],
              [
                "Large-signal BW ($f_{\\max}$)",
                "Slew rate $SR$ (nonlinear)",
                "$f_{\\max} = \\frac{SR}{2\\pi V_p}$",
                "Yes (inversely proportional to $V_p$)"
              ],
              [
                "True Usable BW",
                "Stricter of both limits",
                "$\\min(f_{cl},\\; f_{\\max})$",
                "Slew rate dominates at high $V_p$"
              ]
            ]
          },
          "examTip": "In $f_{\\max} = \\frac{SR}{2\\pi V_p}$, ALWAYS use peak voltage $V_p$ (half of $V_{pp}$) and convert $SR$ from $\\text{V}/\\mu\\text{s}$ to $\\text{V/s}$ by multiplying by $10^6$!"
        }
      ],
      "formulas": [
        {
          "name": "Open-Loop Single-Pole Magnitude Response",
          "latex": "A_{ol}(f) = \\frac{A_{ol(\\text{mid})}}{\\sqrt{1 + (f / f_{c(ol)})^2}}",
          "note": "Drops to $0.707\\,A_{ol(\\text{mid})}$ ($-3\\text{ dB}$) at $f_{c(ol)}$, then rolls off at $-20\\text{ dB/dec}$.",
          "arabic": {
            "what": "معادلة استجابة الكسب المفتوح مع التردد لمكبر ذي قطب سائد واحد.",
            "why": "لأن متسعة التعويض الداخلية تُنشئ مرشح تمرير منخفض من الدرجة الأولى.",
            "numbers": "عند f = f_c(ol) يصبح المقام √(2) = 1.414 أي هبوط بمقدار -3 dB."
          }
        },
        {
          "name": "Gain-Bandwidth Product (GBW / $f_T$)",
          "latex": "f_T = \\text{GBW} = A_{ol(\\text{mid})} \\cdot f_{c(ol)} = A_{cl} \\cdot f_{cl}",
          "note": "Constant across the $-20\\text{ dB/dec}$ roll-off region.",
          "arabic": {
            "what": "حاصل ضرب الكسب في عرض النطاق (GBW) وهو ثابت ويساوي تردد الكسب الوحيد f_T.",
            "why": "يمثّل المقايضة الأساسية: تريد كسب أكبر؟ يخف عرض النطاق بنفس النسبة!",
            "numbers": "مثلاً للـ 741: A_ol = 100,000 و f_c(ol) = 10 Hz ⇒ f_T = 10⁵ × 10 = 1 MHz."
          }
        },
        {
          "name": "Closed-Loop Small-Signal Bandwidth",
          "latex": "f_{cl} = \\frac{f_T}{A_{\\text{noise}}} = \\frac{f_T}{1 + R_f/R_1}",
          "note": "Uses noise gain $1 + R_f/R_1$ for BOTH non-inverting and inverting amplifiers.",
          "arabic": {
            "what": "عرض النطاق المغلق للإشارة الصغيرة (f_cl).",
            "why": "لأن استقرار وحلقة التغذية الراجعة تعتمد على معامل B = R_1/(R_1+R_f) أي 1/B = 1 + R_f/R_1 حتى للمكبر العاكس!",
            "numbers": "حوّل f_T إلى Hz (مثلاً 1 MHz = 10⁶ Hz) واقسم على 1 + R_f/R_1.",
            "examTrap": "فخ امتحاني لطيف: للمكبر العاكس بكسب -9، عرض النطاق هو f_T / 10 وليس f_T / 9!"
          }
        },
        {
          "name": "Slew Rate Definition",
          "latex": "SR = \\left.\\frac{\\Delta V_{out}}{\\Delta t}\\right|_{\\max} \\quad \\left[\\text{V}/\\mu\\text{s}\\right]",
          "note": "For standard 10%→90% rise-time measurements, $\\Delta V = 0.8\\,V_{pp}$.",
          "arabic": {
            "what": "معدل التغيّر الأقصى لجهد الخرج بالزمن، ويُقاس عادة بوحدة V/μs.",
            "why": "يمثل أقصى سرعة تستطيع بها الدائرة الداخلية شحن أو تفريغ متسعة التعويض.",
            "numbers": "إذا أُعطي زمن الصعود من 10% إلى 90% لازم تضرب الفرق الكلي V_pp في 0.8 أولاً!",
            "examTrap": "لا تقسم كامل الـ V_pp على زمن الصعود 10%–90%! لازم تاخذ 80% من V_pp فقط."
          }
        },
        {
          "name": "Maximum Slope of a Sinusoidal Output",
          "latex": "\\left.\\frac{dv_o}{dt}\\right|_{\\max} = 2\\pi f V_p",
          "note": "Occurs at the zero crossings of $v_o(t) = V_p \\sin(2\\pi f t)$.",
          "arabic": {
            "what": "أقصى ميل (سرعة تغير) للموجة الجيبية ويحدث لحظة عبورها الصفر.",
            "why": "لأن مشتقة V_p sin(2π f t) هي 2π f V_p cos(2π f t) وأقصى قيمة للـ cos هي 1.",
            "numbers": "الشرط لعدم التشوه هو أن يبقى 2π f V_p ≤ SR (مع تحويل SR إلى V/s!)."
          }
        },
        {
          "name": "Maximum Distortion-Free (Full-Power) Frequency",
          "latex": "f_{\\max} = \\frac{SR}{2\\pi V_p}",
          "note": "Above $f_{\\max}$, the output sine wave distorts into a triangle wave.",
          "arabic": {
            "what": "أقصى تردد يمكن إخراجه بدون تشوه معدل التغيّر (Slew-Rate Distortion) لسعة قمة V_p.",
            "why": "مستنتج مباشرة بمساواة أقصى ميل للجيبية 2π f V_p مع SR.",
            "numbers": "حوّل SR من V/μs إلى V/s بالضرب في 10⁶، وعوّض جهد القمة V_p (نصف V_pp)!",
            "examTrap": "أكبر خطأين بالامتحان: (1) نسيان الضرب في 10⁶ لتحويل μs إلى s، و(2) تعويض V_pp بدل V_p!"
          }
        }
      ],
      "problems": [
        {
          "id": "p1-7-lec17",
          "source": "Lecture Example",
          "refNumber": "Example 17",
          "title": "Determining Op-Amp Slew Rate from 10%–90% Pulse Rise Time",
          "statement": "A step input causes an op-amp output to swing from $-9\\text{ V}$ to $+9\\text{ V}$ ($18\\text{ V}_{pp}$). If the measured $10\\%$ to $90\\%$ rise time is $\\Delta t = 1.0\\,\\mu\\text{s}$, determine the slew rate $SR$ of the op-amp.",
          "schematic": "voltage-follower",
          "schematicValues": {},
          "schematicCaption": "Step-response slew-rate test using a unity-gain voltage follower.",
          "given": [
            "$V_{\\min} = -9\\text{ V},\\; V_{\\max} = +9\\text{ V}$",
            "$V_{pp} = 18\\text{ V}$",
            "$\\Delta t_{10\\%\\to 90\\%} = 1.0\\,\\mu\\text{s}$"
          ],
          "required": [
            "Slew rate $SR$ in $\\text{V}/\\mu\\text{s}$"
          ],
          "simulatorId": "ch1-slew-rate",
          "steps": [
            {
              "label": "Compute the exact 10%–90% voltage change $\\Delta V_{out}$",
              "formulaLatex": "\\Delta V_{out} = 0.8\\,(V_{\\max} - V_{\\min}) = V_{90\\%} - V_{10\\%}",
              "formulaArabic": {
                "what": "حسبنا فرق الجهد بين مستويي 10% و 90% من التأرجح الكلي للخرج.",
                "why": "حتى يطابق نفس الفترة الزمنية المقاسة (10% → 90%).",
                "numbers": "التأرجح الكلي 9 - (-9) = 18 V، ونسبة 80% منه هي 0.8 × 18 = 14.4 V.",
                "examTrap": "لا تعوّض 18 V كاملة! الـ 10% الأولى والأخيرة غير داخلة في زمن الصعود المقاس."
              },
              "calcLatex": "\\Delta V_{out} = 0.8 \\times \\big(9 - (-9)\\big) = 0.8 \\times 18\\text{ V} = 14.4\\text{ V}",
              "calcArabic": {
                "what": "فرق الجهد المقابل لزمن الصعود هو 14.4 V (من -7.2 V إلى +7.2 V).",
                "why": "بهذه الطريقة يكون حساب الميل مضبوطاً 100%.",
                "numbers": "9 - (-9) = 18؛ و 0.8 × 18 = 14.4 V."
              }
            },
            {
              "label": "Calculate the slew rate $SR$",
              "formulaLatex": "SR = \\frac{\\Delta V_{out}}{\\Delta t}",
              "formulaArabic": {
                "what": "قسمنا فرق الجهد على زمن الصعود لإيجاد SR.",
                "why": "الوحدة القياسية لـ SR هي V/μs ولذلك نُبقي الزمن بوحدة μs.",
                "numbers": "14.4 V ÷ 1.0 μs."
              },
              "calcLatex": "SR = \\frac{14.4\\text{ V}}{1.0\\,\\mu\\text{s}} = 14.4\\text{ V}/\\mu\\text{s}",
              "calcArabic": {
                "what": "معدل التغيّر للأوب-آمب هو 14.4 V/μs (وهو أسرع بكثير من 741 البطيء ذي 0.5 V/μs).",
                "why": "للتأكد من النسبة الكلية: يحتاج هذا الأوب-آمب إلى 18/14.4 = 1.25 μs لإكمال قفزة 18 V كاملة.",
                "numbers": "14.4 ÷ 1.0 = 14.4 V/μs."
              }
            }
          ],
          "finalAnswer": "$SR = 14.4\\text{ V}/\\mu\\text{s}$",
          "examTrap": "If a problem gives 10%→90% rise time, you MUST multiply total swing by $0.8$! Using $18\\text{ V}/1\\,\\mu\\text{s} = 18\\text{ V}/\\mu\\text{s}$ overestimates $SR$ by 25%.",
          "examTrapArabic": "إذا أعطى السؤال زمن الصعود 10%←90% لازم تضرب الفرق الكلي في 0.8! قسمة 18 مباشرة تعطي قيمة خاطئة أعلى بـ 25%."
        },
        {
          "id": "p1-7-lec18",
          "source": "Lecture Example",
          "refNumber": "Example 18",
          "title": "Closed-Loop Bandwidth from Unity-Gain Frequency ($f_T$ / GBW)",
          "statement": "A 741 op-amp has unity-gain bandwidth $f_T = \\text{GBW} = 1\\text{ MHz}$ ($A_{ol} = 100{,}000$, $f_{c(ol)} = 10\\text{ Hz}$). Find the small-signal closed-loop bandwidth $f_{cl}$ when wired as: (a) a non-inverting amplifier with $A_{cl} = 100$, and (b) an inverting amplifier with $R_1 = 1\\text{ k}\\Omega$ and $R_f = 9\\text{ k}\\Omega$.",
          "schematic": "inverting",
          "schematicValues": {
            "R1": "1 kΩ",
            "Rf": "9 kΩ"
          },
          "schematicCaption": "Lecture Example 18(b): Inverting gain is -9, yet noise gain = 1 + 9/1 = 10 sets f_cl.",
          "given": [
            "$f_T = 1\\text{ MHz} = 10^6\\text{ Hz}$",
            "(a) Non-inv.: $A_{cl} = 100$",
            "(b) Inv.: $R_1 = 1\\text{ k}\\Omega,\\; R_f = 9\\text{ k}\\Omega$"
          ],
          "required": [
            "(a) $f_{cl}$ (non-inverting)",
            "(b) $f_{cl}$ (inverting)"
          ],
          "simulatorId": "ch1-slew-rate",
          "steps": [
            {
              "label": "(a) Non-inverting closed-loop bandwidth",
              "formulaLatex": "f_{cl} = \\frac{f_T}{A_{cl}}",
              "formulaArabic": {
                "what": "قسمنا تردد الكسب الوحيد f_T على الكسب المغلق للمكبر غير العاكس.",
                "why": "لأن حاصل ضرب الكسب في عرض النطاق ثابت على ميل -20 dB/dec.",
                "numbers": "1 MHz = 1,000 kHz؛ نقسم على 100."
              },
              "calcLatex": "f_{cl(a)} = \\frac{1\\text{ MHz}}{100} = 10\\text{ kHz}",
              "calcArabic": {
                "what": "عرض النطاق ارتفع من 10 Hz (مفتوح) إلى 10 kHz (مغلق بكسب 100).",
                "why": "بفضل التغذية الراجعة السالبة نضحي بالكسب مقابل توسيع الترددات المسموحة 1000 مرة!",
                "numbers": "10⁶ ÷ 100 = 10⁴ Hz = 10 kHz."
              }
            },
            {
              "label": "(b) Inverting closed-loop bandwidth using noise gain",
              "formulaLatex": "f_{cl} = \\frac{f_T}{1 + R_f/R_1}",
              "formulaArabic": {
                "what": "استخدمنا كسب الضوضاء (1 + R_f/R_1) وليس |A_v| = 9 في المقام!",
                "why": "لأن عرض النطاق تحكمه حلقة التغذية الراجعة B = R_1/(R_1+R_f) ومقلوبها 1/B = 1 + R_f/R_1 = 10.",
                "numbers": "1 + 9/1 = 10 وليس 9!",
                "examTrap": "خطأ دقيق ومهم: قسمة 1 MHz/9 = 111.1 kHz خاطئة؛ القيمة الدقيقة هي 100 kHz."
              },
              "calcLatex": "f_{cl(b)} = \\frac{1\\text{ MHz}}{1 + 9/1} = \\frac{1\\text{ MHz}}{10} = 100\\text{ kHz}",
              "calcArabic": {
                "what": "عرض النطاق الفعلي للمكبر العاكس يساوي 100 kHz.",
                "why": "دائماً يظهر الفرق بين A_v و (1 + R_f/R_1) بشكل واضح في المكبرات ذات الكسب المنخفض مثل -1 (حيث يكون f_cl = f_T/2!).",
                "numbers": "10⁶ ÷ 10 = 10⁵ Hz = 100 kHz."
              }
            }
          ],
          "finalAnswer": "(a) $f_{cl} = 10\\text{ kHz}$ | (b) $f_{cl} = 100\\text{ kHz}$ (noise gain $= 10$)"
        },
        {
          "id": "p1-7-lec19",
          "source": "Lecture Example",
          "refNumber": "Example 19",
          "title": "Maximum Distortion-Free Frequency from Slew Rate",
          "statement": "A 741 op-amp has a slew rate of $SR = 0.5\\text{ V}/\\mu\\text{s}$. (a) Find the maximum distortion-free sinusoidal frequency $f_{\\max}$ for an output peak voltage of $V_p = 10\\text{ V}$ ($20\\text{ V}_{pp}$). (b) If the signal frequency must be $f = 20\\text{ kHz}$, what is the largest distortion-free peak output voltage $V_{p(\\max)}$?",
          "schematic": "non-inverting",
          "schematicValues": {
            "R1": "R₁",
            "Rf": "R_f"
          },
          "schematicCaption": "Lecture Example 19: High-amplitude output limited by SR = 0.5 V/μs.",
          "given": [
            "$SR = 0.5\\text{ V}/\\mu\\text{s}$",
            "(a) $V_p = 10\\text{ V}$",
            "(b) $f = 20\\text{ kHz}$"
          ],
          "required": [
            "(a) $f_{\\max}$",
            "(b) $V_{p(\\max)}$ at $20\\text{ kHz}$"
          ],
          "simulatorId": "ch1-slew-rate",
          "steps": [
            {
              "label": "(a) Calculate $f_{\\max}$ for $V_p = 10\\text{ V}$",
              "formulaLatex": "f_{\\max} = \\frac{SR}{2\\pi V_p}",
              "formulaArabic": {
                "what": "حسبنا أقصى تردد بدون تشوه مثلثي باستخدام قانون Slew Rate.",
                "why": "فوق هذا التردد يعجز الأوب-آمب عن متابعة ميل الجيبية عند عبور الصفر.",
                "numbers": "أهم تحويل: 0.5 V/μs = 0.5 × 10⁶ V/s = 500,000 V/s، ونعوّض V_p = 10 V (وليس 20 V_pp!).",
                "examTrap": "انتبه: إذا أعطاك السؤال 20 V_pp اقسم على 2 أولاً للحصول على V_p = 10 V."
              },
              "calcLatex": "f_{\\max} = \\frac{0.5 \\times 10^6\\text{ V/s}}{2\\pi (10\\text{ V})} = \\frac{500{,}000}{62.832} = 7958\\text{ Hz} \\approx 7.96\\text{ kHz}",
              "calcArabic": {
                "what": "أقصى تردد خالٍ من التشوه هو 7.96 kHz فقط!",
                "why": "حتى لو كان عرض النطاق الصغير f_cl = 100 kHz، الموجة الكبيرة (10 V_p) تنكسر إلى مثلث فوق 7.96 kHz.",
                "numbers": "500,000 ÷ (2 × 3.1416 × 10) = 7957.7 Hz ≈ 7.96 kHz."
              }
            },
            {
              "label": "(b) Rearrange to find max distortion-free $V_p$ at $20\\text{ kHz}$",
              "formulaLatex": "V_{p(\\max)} = \\frac{SR}{2\\pi f}",
              "formulaArabic": {
                "what": "رتبنا نفس القانون لإيجاد أقصى سعة قمة مسموحة عند تردد 20 kHz.",
                "why": "لأن كلما زاد التردد يجب تقليل السعة حتى يبقى الميل أقل من SR.",
                "numbers": "حوّل 20 kHz = 20 × 10³ Hz و SR = 0.5 × 10⁶ V/s."
              },
              "calcLatex": "V_{p(\\max)} = \\frac{0.5 \\times 10^6}{2\\pi (20\\times 10^3)} = 3.98\\text{ V}\\quad (7.96\\text{ V}_{pp})",
              "calcArabic": {
                "what": "أقصى سعة ممكنة عند 20 kHz هي 3.98 V_p (أي 7.96 V_pp).",
                "why": "أي محاولة لرفع السعة فوق 3.98 V_p عند 20 kHz تحوّل القمم إلى أضلاع مثلثة مستقيمة.",
                "numbers": "500,000 ÷ (2π × 20,000) = 3.979 V ≈ 3.98 V."
              }
            }
          ],
          "finalAnswer": "(a) $f_{\\max} = 7.96\\text{ kHz}$ | (b) $V_{p(\\max)} = 3.98\\text{ V}$ ($7.96\\text{ V}_{pp}$)"
        },
        {
          "id": "p1-7-floyd4",
          "source": "Floyd 9th Ed.",
          "refNumber": "Ch. 12 · §12-5",
          "title": "Combined GBW & Slew-Rate Bandwidth Bottleneck Check",
          "statement": "An op-amp has $f_T = 3\\text{ MHz}$ and $SR = 1.5\\text{ V}/\\mu\\text{s}$. It is used as a non-inverting amplifier with $A_{cl} = 20$. Determine the TRUE usable distortion-free bandwidth when the required output peak is (a) $V_p = 8\\text{ V}$ and (b) $V_p = 0.5\\text{ V}$.",
          "schematic": "non-inverting",
          "schematicValues": {
            "R1": "1 kΩ",
            "Rf": "19 kΩ"
          },
          "schematicCaption": "Usable bandwidth equals the smaller of small-signal f_cl and slew-rate f_max.",
          "given": [
            "$f_T = 3\\text{ MHz}$",
            "$SR = 1.5\\text{ V}/\\mu\\text{s}$",
            "$A_{cl} = 20$",
            "(a) $V_p = 8\\text{ V}$, (b) $V_p = 0.5\\text{ V}$"
          ],
          "required": [
            "Small-signal $f_{cl}$",
            "Large-signal $f_{\\max}$ for both cases",
            "True usable bandwidth"
          ],
          "simulatorId": "ch1-slew-rate",
          "steps": [
            {
              "label": "Find the amplitude-independent small-signal bandwidth $f_{cl}$",
              "formulaLatex": "f_{cl} = \\frac{f_T}{A_{cl}}",
              "formulaArabic": {
                "what": "حسبنا حد عرض النطاق الخطي الناتج من GBW.",
                "why": "هذا الحد لا يتغيّر بتغيّر سعة الإشارة V_p.",
                "numbers": "3 MHz = 3,000 kHz تقسيم 20."
              },
              "calcLatex": "f_{cl} = \\frac{3\\text{ MHz}}{20} = 150\\text{ kHz}",
              "calcArabic": {
                "what": "حد عرض النطاق الصغير هو 150 kHz.",
                "why": "الآن نقارنه مع حد Slew Rate لكل سعة على حدة.",
                "numbers": "3,000 ÷ 20 = 150 kHz."
              }
            },
            {
              "label": "Compare $f_{\\max}$ against $f_{cl}$ for (a) $8\\text{ V}_p$ and (b) $0.5\\text{ V}_p$",
              "formulaLatex": "f_{\\max} = \\frac{SR}{2\\pi V_p}, \\qquad f_{\\text{usable}} = \\min(f_{cl},\\; f_{\\max})",
              "formulaArabic": {
                "what": "حسبنا حد Slew Rate لكل سعة وأخذنا القيمة الأصغر (الأشد تقييداً).",
                "why": "الدائرة لا تستطيع أبداً تجاوز أضيق عنق زجاجة من الاثنين.",
                "numbers": "SR = 1.5 × 10⁶ V/s."
              },
              "calcLatex": "(a)\\; V_p = 8\\text{ V}:\\; f_{\\max} = \\frac{1.5\\times 10^6}{2\\pi(8)} = 29.8\\text{ kHz} < 150\\text{ kHz} \\implies \\text{SR-limited: } 29.8\\text{ kHz} \\\\ (b)\\; V_p = 0.5\\text{ V}:\\; f_{\\max} = \\frac{1.5\\times 10^6}{2\\pi(0.5)} = 477.5\\text{ kHz} > 150\\text{ kHz} \\implies \\text{GBW-limited: } 150\\text{ kHz}",
              "calcArabic": {
                "what": "عند 8 V_p يقيّد Slew Rate الدائرة عند 29.8 kHz؛ وعند 0.5 V_p يقيّد GBW الدائرة عند 150 kHz.",
                "why": "مقارنة ممتازة تجمع أهم موضوعين في نهاية الفصل الأول بسؤال امتحاني واحد!",
                "numbers": "(a) 1.5× 10⁶ / 50.265 = 29.84 kHz؛ (b) 1.5× 10⁶ / 3.1416 = 477.46 kHz."
              }
            }
          ],
          "finalAnswer": "$f_{cl} = 150\\text{ kHz}$; (a) $29.8\\text{ kHz}$ (SR-limited) | (b) $150\\text{ kHz}$ (GBW-limited)"
        }
      ],
      "quiz": [
        {
          "id": "q1-7-1",
          "type": "Numerical",
          "question": "An op-amp has $A_{ol(\\text{mid})} = 100{,}000$ and $f_{c(ol)} = 15\\text{ Hz}$. What is its unity-gain frequency $f_T$?",
          "options": [
            "$150\\text{ kHz}$",
            "$1.5\\text{ MHz}$",
            "$15\\text{ MHz}$",
            "$6.67\\text{ kHz}$"
          ],
          "answerIndex": 1,
          "explanation": "$f_T = A_{ol(\\text{mid})} \\cdot f_{c(ol)} = 100{,}000 \\times 15 = 1.5\\times 10^6\\text{ Hz} = 1.5\\text{ MHz}$."
        },
        {
          "id": "q1-7-2",
          "type": "Trap",
          "question": "A 741 ($f_T = 1\\text{ MHz}$) is configured as a unity-gain inverting amplifier ($R_1 = R_f = 10\\text{ k}\\Omega$, $A_v = -1$). What is its closed-loop bandwidth?",
          "options": [
            "$1\\text{ MHz}$",
            "$500\\text{ kHz}$",
            "$2\\text{ MHz}$",
            "$100\\text{ kHz}$"
          ],
          "answerIndex": 1,
          "explanation": "Bandwidth depends on the noise gain $1 + R_f/R_1 = 1 + 1 = 2$, so $f_{cl} = 1\\text{ MHz} / 2 = 500\\text{ kHz}$ (NOT $1\\text{ MHz}$)."
        },
        {
          "id": "q1-7-3",
          "type": "Concept",
          "question": "What happens to a large sinusoidal output waveform when the operating frequency exceeds $f_{\\max} = SR/(2\\pi V_p)$?",
          "options": [
            "It turns into a square wave",
            "It distorts toward a triangular wave with constant slope $\\pm SR$",
            "Its frequency doubles",
            "Its amplitude increases infinitely"
          ],
          "answerIndex": 1,
          "explanation": "Because the output voltage cannot change faster than $\\pm SR$, the sine wave slopes become straight linear ramps resembling a triangle."
        },
        {
          "id": "q1-7-4",
          "type": "Numerical",
          "question": "An op-amp output swings from $-5\\text{ V}$ to $+5\\text{ V}$ with a 10%–90% rise time of $0.5\\,\\mu\\text{s}$. What is $SR$?",
          "options": [
            "$20\\text{ V}/\\mu\\text{s}$",
            "$16\\text{ V}/\\mu\\text{s}$",
            "$10\\text{ V}/\\mu\\text{s}$",
            "$8\\text{ V}/\\mu\\text{s}$"
          ],
          "answerIndex": 1,
          "explanation": "$\\Delta V_{10\\text{–}90\\%} = 0.8 \\times 10\\text{ V} = 8\\text{ V}$. Thus $SR = 8\\text{ V} / 0.5\\,\\mu\\text{s} = 16\\text{ V}/\\mu\\text{s}$."
        },
        {
          "id": "q1-7-5",
          "type": "Trap",
          "question": "For $SR = 1.0\\text{ V}/\\mu\\text{s}$ and output voltage $20\\text{ V}_{pp}$, what is $f_{\\max}$?",
          "options": [
            "$7.96\\text{ kHz}$",
            "$15.9\\text{ kHz}$",
            "$31.8\\text{ kHz}$",
            "$1.59\\text{ kHz}$"
          ],
          "answerIndex": 1,
          "explanation": "Convert peak-to-peak to peak first: $V_p = 20/2 = 10\\text{ V}$. Then $f_{\\max} = (1\\times 10^6)/(2\\pi \\times 10) = 15.92\\text{ kHz}$."
        },
        {
          "id": "q1-7-6",
          "type": "Concept",
          "question": "Why does an internally compensated op-amp roll off at $-20\\text{ dB/dec}$ starting around $10\\text{ Hz}$?",
          "options": [
            "Due to a single dominant pole created by an internal compensation capacitor to ensure stability",
            "Due to the output resistors limiting current",
            "Because $V_{IO}$ increases with frequency",
            "Due to Zener diodes inside the package"
          ],
          "answerIndex": 0,
          "explanation": "The single-pole compensation ensures $-90^\\circ$ phase lag at unity gain (good phase margin), preventing oscillation under negative feedback."
        },
        {
          "id": "q1-7-7",
          "type": "Numerical",
          "question": "If $A_{cl}$ of a non-inverting op-amp amplifier doubles from $25$ to $50$, what happens to $f_{cl}$?",
          "options": [
            "It doubles",
            "It stays constant",
            "It is cut in half",
            "It drops by a factor of 4"
          ],
          "answerIndex": 2,
          "explanation": "Because $A_{cl} \\cdot f_{cl} = f_T$ is constant, doubling $A_{cl}$ halves $f_{cl}$."
        },
        {
          "id": "q1-7-8",
          "type": "Numerical",
          "question": "An op-amp has $f_{cl} = 200\\text{ kHz}$ and slew-rate limit $f_{\\max} = 45\\text{ kHz}$ at $V_p = 5\\text{ V}$. What is the distortion-free bandwidth at $V_p = 5\\text{ V}$?",
          "options": [
            "$200\\text{ kHz}$",
            "$45\\text{ kHz}$",
            "$245\\text{ kHz}$",
            "$122.5\\text{ kHz}$"
          ],
          "answerIndex": 1,
          "explanation": "The usable bandwidth is always the stricter (smaller) limit: $\\min(200\\text{ kHz},\\; 45\\text{ kHz}) = 45\\text{ kHz}$."
        },
        {
          "id": "q1-7-9",
          "type": "Numerical",
          "question": "With $SR = 0.5\\text{ V}/\\mu\\text{s}$ and $f = 10\\text{ kHz}$, what is the maximum distortion-free peak output voltage $V_{p(\\max)}$?",
          "options": [
            "$3.98\\text{ V}$",
            "$7.96\\text{ V}$",
            "$15.9\\text{ V}$",
            "$0.80\\text{ V}$"
          ],
          "answerIndex": 1,
          "explanation": "$V_{p(\\max)} = SR / (2\\pi f) = (0.5\\times 10^6) / (2\\pi \\times 10^4) = 7.958\\text{ V}$."
        }
      ]
    }
  ]
};
