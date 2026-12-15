/* تذكير: عند تعديل أي ملخص، أعد توليد ملفات PDF الملونة والأبيض والأسود.
   سجل مواد منصة الدبلوم — هذا الملف وحده يتحدّث عند إضافة مادة جديدة
   إعداد: رهام فهد الداود */
window.DIPLOMA = {
  title: "منصة مذاكرة الدبلوم العالي",
  sub: "الحوكمة والمراجعة الداخلية · جامعة الحدود الشمالية",
  updated: "2026-12-15",

  subjects: [
    { id: "assurance", kw: "مراحل عملية المراجعة توثيق عمل المراجع أوراق العمل مراجعة الرواتب والمخزون معايير التدقيق الدولية", name: "المراجعة وخدمات التأكيد", tone: 1, status: "done", isNew: true, added: "2026-12-14", desc: "ملخص واختبار تحديد النهائي: الأبواب الرابع والثامن والعاشر والحادي عشر.", links: { digital: "summary.html?s=assurance", print: "assurance.pdf", printBW: "assurance-bw.pdf", exam: "exam.html?s=assurance" } },
    { id: "risk", name: "إدارة المخاطر", tone: 2, status: "wait", desc: "الملخص والاختبار للنهائي قريبًا.", links: {} },
    { id: "legal", kw: "نظام المحاسبين القانونيين الزكاة الضريبة الأنظمة الزكوية والضريبية هيئة السوق المالية غسيل الأموال", name: "النظام القانوني المالي والمحاسبي في المملكة", tone: 3, status: "done", isNew: true, added: "2026-12-15", desc: "ملخص واختبار تحديد النهائي: الأبواب الثالث والرابع والخامس والسادس.", links: { digital: "summary.html?s=legal", print: "legal.pdf", printBW: "legal-bw.pdf", exam: "exam.html?s=legal" } },
    { id: "english", kw: "English Governance Internal Audit Policy Procedure Internal Controls Risk Management الإنجليزي اللغة الإنجليزية ترجمة المصطلحات", name: "اللغة الإنجليزية", mono: "E", tone: 1, status: "done", isNew: true, added: "2026-12-15", desc: "ملخص واختبار تحديد النهائي: الوحدات من 1 إلى 5 (ترجمة، صح وخطأ، اختيار، توصيل).", links: { digital: "summary.html?s=english", print: "english.pdf", printBW: "english-bw.pdf", exam: "exam.html?s=english" } },
    { id: "ethics", name: "أخلاقيات العمل والمسؤوليات الاجتماعية", tone: 2, status: "wait", desc: "الملخص والاختبار للنهائي قريبًا.", links: {} },
    { id: "gov", name: "حوكمة المنظمات", tone: 3, status: "wait", desc: "الملخص والاختبار للنهائي قريبًا.", links: {} },
    { id: "acc", name: "مبادئ المحاسبة", tone: 1, status: "wait", desc: "الملخص والاختبار للنهائي قريبًا.", links: {} }
  ]
};
