/* تذكير: عند تعديل أي ملخص، أعد توليد ملفات PDF الملونة والأبيض والأسود.
   سجل مواد منصة الدبلوم — هذا الملف وحده يتحدّث عند إضافة مادة جديدة
   إعداد: رهام فهد الداود */
window.DIPLOMA = {
  title: "منصة مذاكرة الدبلوم العالي",
  sub: "الحوكمة والمراجعة الداخلية · جامعة الحدود الشمالية",
  updated: "2026-12-17",
  shareUrl: "https://rehamfhd9.github.io/accounting-review/platform/",

  subjects: [
    { id: "assurance", seq: 1, examDate: "2026-12-31", kw: "مراحل عملية المراجعة توثيق عمل المراجع أوراق العمل مراجعة الرواتب والمخزون معايير التدقيق الدولية", name: "المراجعة وخدمات التأكيد", tone: 1, status: "done", isNew: true, added: "2026-12-14", desc: "ملخص واختبار تحديد النهائي: الأبواب الرابع والثامن والعاشر والحادي عشر.", links: { digital: "summary.html?s=assurance", print: "assurance.pdf", printBW: "assurance-bw.pdf", exam: "exam.html?s=assurance" } },
    { id: "riskbank", seq: 6.5, examDate: "2026-12-27", kw: "بنك أسئلة إدارة المخاطر صح وخطأ اختيار من متعدد مقالي", name: "بنك أسئلة إدارة المخاطر", tone: 2, status: "done", isNew: true, added: "2026-12-26", desc: "بنك أسئلة الدكتور: صح وخطأ (24)، واختيار من متعدد (25) مع التفسير، والمواضيع المقالية الأربعة (الموضوع 3 من المذكرة).", links: { digital: "summary.html?s=riskbank", print: "riskbank.pdf", printBW: "riskbank-bw.pdf", exam: "exam.html?s=riskbank" } },
    { id: "risk", seq: 6, examDate: "2026-12-27", name: "إدارة المخاطر", tone: 2, status: "done", isNew: true, added: "2026-12-17", desc: "ملخص واختبار النهائي: اختيار من متعدد، وصح وخطأ، والمواضيع المقالية الأربعة (ISO 31000، التكامل مع الحوكمة، مؤشرات المخاطر، تقارير المخاطر).", links: { digital: "summary.html?s=risk", print: "risk.pdf", printBW: "risk-bw.pdf", exam: "exam.html?s=risk" } },
    { id: "legal", seq: 2, examDate: "2026-12-24", kw: "نظام المحاسبين القانونيين الزكاة الضريبة الأنظمة الزكوية والضريبية هيئة السوق المالية غسيل الأموال", name: "النظام القانوني المالي والمحاسبي في المملكة", tone: 3, status: "done", isNew: true, added: "2026-12-15", desc: "محدّث على النسخة الأخيرة من ملف التركيز: الأبواب الثالث والرابع والخامس والسادس، مع تنبيه الدكتور بالتركيز على مفهوم غسيل الأموال والضريبة والزكاة.", links: { digital: "summary.html?s=legal", print: "legal.pdf", printBW: "legal-bw.pdf", exam: "exam.html?s=legal" } },
    { id: "english", seq: 4, examDate: "2026-12-22", kw: "English Governance Internal Audit الإنجليزي اللغة الإنجليزية", name: "اللغة الإنجليزية", mono: "E", tone: 1, status: "done", isNew: true, added: "2026-12-17", desc: "الوحدات 1–3 فقط: ملخص واختبار بأقسام النهائي: الترجمة، والصح والخطأ من القطعة، والاختيار، والتوصيل.",  links: { digital: "summary.html?s=english", print: "english.pdf", printBW: "english-bw.pdf", exam: "exam.html?s=english" } },
    { id: "ethics", seq: 5, examDate: "2026-12-21", name: "أخلاقيات العمل والمسؤوليات الاجتماعية", tone: 2, status: "done", isNew: true, added: "2026-12-17", desc: "ملخص واختبار بنك أسئلة النهائي: صح وخطأ (20)، واختيار من متعدد (20)، والمصطلحات.", links: { digital: "summary.html?s=ethics", print: "ethics.pdf", printBW: "ethics-bw.pdf", exam: "exam.html?s=ethics" } },
    { id: "gov", seq: 3, examDate: "2026-12-20", kw: "مجلس الإدارة اللجان لجنة المراجعة لجنة الترشيحات الشفافية الإفصاح المساهمين الجمعية العامة الأقلية الرقابة المؤسسية COSO التدقيق الداخلي الخارجي المساءلة", name: "حوكمة المنظمات", tone: 3, status: "done", isNew: true, added: "2026-12-16", desc: "ملخص واختبار تحديد النهائي: الصفحات المحددة من الفصول الثالث والرابع والخامس.", links: { digital: "summary.html?s=gov", print: "gov.pdf", printBW: "gov-bw.pdf", exam: "exam.html?s=gov" } },
    { id: "acc", seq: 7, examDate: "2026-12-29", name: "مبادئ المحاسبة والتقرير المالي", tone: 1, status: "done", isNew: true, added: "2026-12-17", desc: "ملخص واختبار مراجعة النهائي: المفاهيم، وقوائم الدخل والمركز المالي، والنسب المالية، والأمثلة المحلولة، وتدريبات الدكتور.", links: { digital: "summary.html?s=acc", print: "acc.pdf", printBW: "acc-bw.pdf", exam: "exam.html?s=acc" } }
  ]
};
