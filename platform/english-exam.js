/* اختبار: اللغة الإنجليزية — تحديد النهائي (الوحدات 1–5)، بنفس أقسام الاختبار الفعلي
   كل سؤال من الكتاب ومعه رقم الصفحة. إعداد: رهام فهد الداود */
(function(S){
  S.chLabel = "الوحدة";
  S.chs = {1: "1", 2: "2", 3: "3", 4: "4", 5: "5"};
  S.chT = {
 "1": "مدخل إلى الحوكمة والتدقيق الداخلي",
 "2": "الهيكل التنظيمي وأدوار الحوكمة",
 "3": "السياسات والإجراءات واللوائح",
 "4": "الرقابة الداخلية",
 "5": "أساسيات إدارة المخاطر"
};
  S.parts = [
    {k: "r", src: "tr", type: "d", name: "ترجمة المصطلحات (إنجليزي ← عربي)", short: "الترجمة", verb: "ترجم", of: "ترجمة"},
    {k: "t", src: "tf", type: "t", name: "صح وخطأ (القطعة والعبارات)", short: "صح وخطأ"},
    {k: "m", src: "mcq", type: "m", name: "اختيار الكلمة الصحيحة", short: "الاختيار"},
    {k: "x", src: "mt", type: "d", name: "التوصيل (المصطلح بتعريفه)", short: "التوصيل", verb: "صل المصطلح بتعريفه", of: "تعريف"}
  ];
  S.passages = {
 "1": "Every organization needs good governance. Governance helps an organization work in an organized, responsible, and honest way. It explains who makes decisions and who is responsible for different tasks. Internal audit examines work, controls, documents, and risks. Its purpose is not only to find mistakes; it also helps the organization improve. Good governance includes responsibility, accountability, transparency, and compliance. In practice, employees should follow approved policies and procedures, keep accurate records, communicate clearly, and ask for guidance when they are uncertain. Managers and auditors should review information fairly, protect confidential documents, and record important decisions. These actions help the organization achieve its objectives and improve its work.",
 "2": "A clear organizational structure shows departments, positions, reporting lines, and responsibilities. The board provides direction, senior management manages daily activities, and managers plan and control departmental work. Employees should understand their roles, communicate with supervisors, and cooperate with other departments. Delegation gives a task or authority to another person, while the manager remains responsible for checking the work. In practice, employees should follow approved policies and procedures, keep accurate records, communicate clearly, and ask for guidance when they are uncertain. Managers and auditors should review information fairly, protect confidential documents, and record important decisions. These actions help the organization achieve its objectives and improve its work.",
 "3": "Organizations use policies and procedures to guide work. A policy explains an important rule or position, while a procedure explains the steps employees must follow. Regulations may come from government authorities. Documents need approval before implementation and should be reviewed and updated. Each document should show a version number and effective date. Exceptions should be authorized and recorded. In practice, employees should follow approved policies and procedures, keep accurate records, communicate clearly, and ask for guidance when they are uncertain. Managers and auditors should review information fairly, protect confidential documents, and record important decisions. These actions help the organization achieve its objectives and improve its work.",
 "4": "Internal controls protect money, equipment, information, buildings, and working time. Preventive controls try to stop problems; detective controls find problems after they occur; corrective controls solve problems. Reconciliation compares two sets of information. Separation of duties divides a task between people and reduces the possibility of fraud or error. Controls must be monitored regularly. In practice, employees should follow approved policies and procedures, keep accurate records, communicate clearly, and ask for guidance when they are uncertain. Managers and auditors should review information fairly, protect confidential documents, and record important decisions. These actions help the organization achieve its objectives and improve its work.",
 "5": "Every organization faces risks, such as system failure, late delivery, financial errors, or safety problems. Risk management identifies, analyzes, evaluates, treats, and monitors risks. Likelihood means the chance of an event; impact means its possible effect. A risk register records the risk, cause, impact, level, control, and owner. Mitigation reduces risk, and a contingency plan prepares for an emergency. In practice, employees should follow approved policies and procedures, keep accurate records, communicate clearly, and ask for guidance when they are uncertain. Managers and auditors should review information fairly, protect confidential documents, and record important decisions. These actions help the organization achieve its objectives and improve its work."
};
  S.tr = [
 {
  "ch": 1,
  "p": 5,
  "term": "Governance",
  "d": "الحوكمة"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Organization",
  "d": "المؤسسة / المنظمة"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Internal audit",
  "d": "التدقيق الداخلي"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Internal auditor",
  "d": "المدقق الداخلي"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Management",
  "d": "الإدارة"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Board of directors",
  "d": "مجلس الإدارة"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Responsibility",
  "d": "المسؤولية"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Accountability",
  "d": "المساءلة"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Transparency",
  "d": "الشفافية"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Policy",
  "d": "السياسة"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Procedure",
  "d": "الإجراء"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Control",
  "d": "الضابط الرقابي / الرقابة"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Risk",
  "d": "المخاطرة / الخطر"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Compliance",
  "d": "الامتثال"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Objective",
  "d": "الهدف"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Resource",
  "d": "الموارد / المورد"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Report",
  "d": "التقرير"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Evidence",
  "d": "الإثبات / الدليل"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Stakeholder",
  "d": "أصحاب المصلحة / صاحب مصلحة"
 },
 {
  "ch": 1,
  "p": 5,
  "term": "Improvement",
  "d": "التطوير / التحسين"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Organizational structure",
  "d": "الهيكل التنظيمي"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Department",
  "d": "الإدارة / القسم"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Role",
  "d": "الدور"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Position",
  "d": "الوظيفة / المنصب"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Authority",
  "d": "الصلاحية / السلطة"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Decision",
  "d": "القرار"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Leadership",
  "d": "القيادة"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Supervisor",
  "d": "المشرف"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Manager",
  "d": "المدير"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Employee",
  "d": "الموظف"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Committee",
  "d": "اللجنة"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Reporting line",
  "d": "خط تقديم التقارير / خط الإبلاغ"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Delegation",
  "d": "التفويض"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Coordination",
  "d": "التنسيق"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Communication",
  "d": "التواصل / الاتصال"
 },
 {
  "ch": 2,
  "p": 14,
  "term": "Teamwork",
  "d": "العمل الجماعي"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Regulation",
  "d": "اللوائح التنظيمية / اللائحة"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Rule",
  "d": "القاعدة"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Guideline",
  "d": "الإرشادات / الدليل الإرشادي"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Instruction",
  "d": "التعليمات"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Standard",
  "d": "المعيار"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Requirement",
  "d": "المتطلبات / المتطلب"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Approval",
  "d": "الاعتماد / الموافقة"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Authorization",
  "d": "الترخيص / التفويض"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Implementation",
  "d": "التنفيذ / التطبيق"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Review",
  "d": "المراجعة"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Update",
  "d": "التحديث"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Revision",
  "d": "التعديل / التنقيح"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Exception",
  "d": "الاستثناء"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Record",
  "d": "السجل"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Document",
  "d": "الوثيقة / المستند"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Version",
  "d": "الإصدار / النسخة"
 },
 {
  "ch": 3,
  "p": 23,
  "term": "Effective date",
  "d": "تاريخ السريان / تاريخ النفاذ"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Internal control",
  "d": "الرقابة الداخلية"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Control activity",
  "d": "الأنشطة الرقابية / نشاط الرقابة"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Preventive control",
  "d": "الرقابة الوقائية"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Detective control",
  "d": "الرقابة الكشفية"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Corrective control",
  "d": "الرقابة التصحيحية"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Verification",
  "d": "التأكيد / التحقق"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Separation of duties",
  "d": "فصل المهام / الفصل بين الواجبات"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Access control",
  "d": "التحكم في الدخول / الرقابة على الوصول"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Physical control",
  "d": "الرقابة الفعلية / الرقابة المادية"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Reconciliation",
  "d": "المطابقة / التسوية"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Monitoring",
  "d": "المراقبة / الرصد"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Safeguard",
  "d": "وقاية / الحماية"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Asset",
  "d": "الأصول / الأصل"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Fraud",
  "d": "الاحتيال"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Error",
  "d": "الخطأ"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Accuracy",
  "d": "الدقة"
 },
 {
  "ch": 4,
  "p": 32,
  "term": "Reliability",
  "d": "الموثوقية"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Risk management",
  "d": "إدارة المخاطر"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Risk assessment",
  "d": "تقييم المخاطر"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Risk identification",
  "d": "تحديد المخاطر"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Risk analysis",
  "d": "تحليل المخاطر"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Risk evaluation",
  "d": "تقدير المخاطر / تقييم المخاطر"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Risk treatment",
  "d": "معالجة المخاطر"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Risk register",
  "d": "سجل المخاطر"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Likelihood",
  "d": "احتمال الحدوث / الاحتمالية"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Impact",
  "d": "التأثير / الأثر"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Consequence",
  "d": "العواقب / النتيجة"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Cause",
  "d": "السبب"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Event",
  "d": "الحدث"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Threat",
  "d": "التهديد"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Opportunity",
  "d": "الفرصة"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Risk level",
  "d": "مستوى الخطر"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Risk owner",
  "d": "مالك الخطر"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Mitigation",
  "d": "التخفيف من المخاطر"
 },
 {
  "ch": 5,
  "p": 41,
  "term": "Contingency plan",
  "d": "خطة الطوارئ"
 }
];
  S.mt = [
 {
  "ch": 1,
  "p": 7,
  "term": "Governance",
  "d": "The system of rules, practices, and processes by which an organization is directed and controlled."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Organization",
  "d": "An organized group of people with a particular purpose, such as a business, society, or association."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Internal audit",
  "d": "An independent, objective assurance and consulting activity designed to add value and improve operations."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Internal auditor",
  "d": "A professional who performs audits to evaluate risk management, control, and governance processes."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Management",
  "d": "The group of people who are responsible for running an organization and making daily operational decisions."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Board of directors",
  "d": "A group of individuals elected to represent shareholders and oversee the management of an organization."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Responsibility",
  "d": "The state or fact of having a duty to deal with something or of having control over someone."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Accountability",
  "d": "The obligation of an individual or organization to account for its activities and accept responsibility."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Transparency",
  "d": "The practice of sharing information clearly, honestly, and openly with all stakeholders."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Policy",
  "d": "A formal, high-level statement of principles, rules, and direction established by leadership."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Procedure",
  "d": "A series of established, specific steps or actions required to complete a particular process or task."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Control",
  "d": "A mechanism or practice designed to prevent, detect, or correct errors, fraud, and non-compliance."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Risk",
  "d": "The possibility of an event or action occurring that will adversely affect an organization's objectives."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Compliance",
  "d": "The act of adhering to relevant laws, regulations, standards, guidelines, and internal policies."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Objective",
  "d": "A specific, measurable goal that an organization aims to achieve within a defined time frame."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Resource",
  "d": "An asset, such as finance, personnel, equipment, or information, used by an organization to function."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Report",
  "d": "A formal document that presents structured information, findings, and recommendations to stakeholders."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Evidence",
  "d": "Information, documents, records, or observations that support an audit's findings and conclusions."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Stakeholder",
  "d": "Any individual, group, or organization that can affect or be affected by a business's operations."
 },
 {
  "ch": 1,
  "p": 7,
  "term": "Improvement",
  "d": "The process of making something better, more effective, or more efficient."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Organizational structure",
  "d": "The framework that defines the hierarchy, reporting relationships, and functional areas of an organization."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Department",
  "d": "A specialized division within an organization that is responsible for a specific function or activity."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Role",
  "d": "The prescribed behavior, responsibilities, and tasks associated with a specific position in an organization."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Position",
  "d": "A formal job title or role within an organization's hierarchy."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Authority",
  "d": "The formal or legal power to make decisions, issue commands, and allocate resources."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Decision",
  "d": "A choice made from among available alternatives to guide an organization's actions or resolve a problem."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Leadership",
  "d": "The ability to influence, guide, and motivate individuals or teams to achieve organizational goals."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Supervisor",
  "d": "A person who oversees and directs the work, activities, and daily performance of employees."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Manager",
  "d": "An individual responsible for planning, organizing, and controlling resources to achieve departmental goals."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Employee",
  "d": "An individual hired by an organization to perform specific services or tasks in exchange for compensation."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Committee",
  "d": "A formal group of people appointed by a larger body to oversee, review, or make decisions on specific matters."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Reporting line",
  "d": "The established path of authority and communication showing who reports to whom in an organization."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Delegation",
  "d": "The assignment of responsibility or authority to another person to carry out specific activities."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Coordination",
  "d": "The process of organizing and aligning activities across different departments to ensure efficiency."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Communication",
  "d": "The exchange of information, ideas, or feedback between individuals or departments."
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Teamwork",
  "d": "The collaborative effort of a group of people working together to achieve a common goal."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Regulation",
  "d": "A rule or directive made and maintained by an external authority, such as a government or industry regulator."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Rule",
  "d": "An explicit directive that states what must or must not be done in a specific situation."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Guideline",
  "d": "A recommended practice or non-mandatory recommendation that provides guidance on how to achieve an objective."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Instruction",
  "d": "A detailed direction on how to perform a specific task or operate a system."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Standard",
  "d": "An established norm or requirement used as a consistent basis for comparison or quality control."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Requirement",
  "d": "Something that is mandatory or necessary, established by law, regulation, or internal policy."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Approval",
  "d": "The formal act of agreeing to or accepting a document, decision, or action."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Authorization",
  "d": "The official permission or power granted to an individual to perform a specific action or access resources."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Implementation",
  "d": "The process of putting a decision, plan, policy, or procedure into effect."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Review",
  "d": "The systematic examination of a process, document, or control to evaluate its effectiveness or accuracy."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Update",
  "d": "The process of modifying a document or system to include the latest information."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Revision",
  "d": "A change or set of changes made to a document, plan, or procedure to improve or correct it."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Exception",
  "d": "A case that does not follow a general rule or policy, which must be authorized and recorded."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Record",
  "d": "A document or data file that provides evidence of activities performed or results achieved."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Document",
  "d": "A written, printed, or electronic file that provides information or evidence."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Version",
  "d": "A specific edition of a document or software, identified by a number to track updates."
 },
 {
  "ch": 3,
  "p": 25,
  "term": "Effective date",
  "d": "The specific date on which a policy, procedure, or contract becomes active and enforceable."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Internal control",
  "d": "A process implemented by management to provide reasonable assurance regarding the achievement of objectives."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Control activity",
  "d": "The specific policies, procedures, and actions designed to ensure that management's risk responses are carried out."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Preventive control",
  "d": "A control designed to stop errors or fraud before they occur."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Detective control",
  "d": "A control designed to find and identify errors or fraud after they have occurred."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Corrective control",
  "d": "A control designed to correct errors or problems that have been detected."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Verification",
  "d": "The act of checking and confirming that an activity or transaction is accurate and authorized."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Separation of duties",
  "d": "The practice of dividing key tasks and authorizations among different people to reduce risk."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Access control",
  "d": "The mechanism of limiting physical or electronic entry to resources, systems, or buildings."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Physical control",
  "d": "A tangible barrier or control designed to safeguard physical assets and equipment."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Reconciliation",
  "d": "The process of comparing two sets of records to ensure they agree and are accurate."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Monitoring",
  "d": "The ongoing evaluation of the design and operation of internal controls over time."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Safeguard",
  "d": "A precautionary measure or control designed to protect assets from loss, theft, or damage."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Asset",
  "d": "A resource of value owned or controlled by an organization that is expected to provide future benefit."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Fraud",
  "d": "An intentional deception or dishonest act designed to secure unfair or unlawful gain."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Error",
  "d": "An unintentional mistake, omission, or oversight in financial records or operational processes."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Accuracy",
  "d": "The state of being correct, precise, and free from error."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Reliability",
  "d": "The quality of being trustworthy, consistent, and dependable."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Risk management",
  "d": "The coordinated activities to direct and control an organization with regard to risk."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Risk assessment",
  "d": "The overall process of risk identification, risk analysis, and risk evaluation."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Risk identification",
  "d": "The process of finding, recognizing, and describing risks that could affect the organization."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Risk analysis",
  "d": "The process of understanding the nature of risk and determining its level of risk."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Risk evaluation",
  "d": "The process of comparing risk analysis results with risk criteria to determine acceptability."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Risk treatment",
  "d": "The process of selecting and implementing measures to modify risk, such as mitigation or avoidance."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Risk register",
  "d": "A repository or database where all identified risks, their ratings, and mitigation plans are recorded."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Likelihood",
  "d": "The chance or probability of an event occurring, measured qualitatively or quantitatively."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Impact",
  "d": "The potential outcome or effect of a risk event on an organization's operations or finances."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Consequence",
  "d": "The outcome of an event affecting objectives, which can be positive or negative."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Cause",
  "d": "The source or reason why a specific risk event occurs."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Event",
  "d": "An occurrence or change of a particular set of circumstances that could affect objectives."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Threat",
  "d": "A potential event or action that could cause harm, loss, or damage to an organization."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Opportunity",
  "d": "A potential event or action that can result in a positive outcome or benefit for the organization."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Risk level",
  "d": "The magnitude of a risk, expressed in terms of the combination of consequences and their likelihood."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Risk owner",
  "d": "The person with the accountability and authority to manage a specific identified risk."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Mitigation",
  "d": "The actions taken to reduce the likelihood and/or impact of an identified risk."
 },
 {
  "ch": 5,
  "p": 43,
  "term": "Contingency plan",
  "d": "A structured plan outlining actions to be taken in the event of an emergency or unexpected situation."
 }
];
  S.tf = [
 {
  "ch": 1,
  "p": 6,
  "q": "Governance helps an organization work in a disorganized and irresponsible way.",
  "a": false,
  "ps": "1",
  "fix": "Governance helps an organization work in an organized, responsible, and honest way."
 },
 {
  "ch": 1,
  "p": 6,
  "q": "Governance explains who makes decisions and who is responsible for different tasks.",
  "a": true,
  "ps": "1"
 },
 {
  "ch": 1,
  "p": 6,
  "q": "The only purpose of an internal audit is to find mistakes in an organization.",
  "a": false,
  "ps": "1",
  "fix": "Its purpose is not only to find mistakes; it also helps the organization improve."
 },
 {
  "ch": 1,
  "p": 6,
  "q": "Good governance includes responsibility, accountability, transparency, and compliance.",
  "a": true,
  "ps": "1"
 },
 {
  "ch": 1,
  "p": 6,
  "q": "Internal audit examines work, controls, documents, and risks.",
  "a": true,
  "ps": "1"
 },
 {
  "ch": 1,
  "p": 12,
  "q": "The reading passage states that the only purpose of an internal audit is to find mistakes.",
  "a": false,
  "ps": "1",
  "fix": "Its purpose is not only to find mistakes; it also helps the organization improve."
 },
 {
  "ch": 1,
  "p": 12,
  "q": "According to the passage, employees should avoid asking for guidance when they are uncertain.",
  "a": false,
  "ps": "1",
  "fix": "In practice, employees should follow approved policies and procedures, keep accurate records, communicate clearly, and ask for guidance when they are uncertain."
 },
 {
  "ch": 1,
  "p": 12,
  "q": "Managers and auditors should review information fairly and protect confidential documents.",
  "a": true,
  "ps": "1"
 },
 {
  "ch": 1,
  "p": 12,
  "q": "Internal audit only examines financial records and ignores risks or controls.",
  "a": false,
  "ps": "1",
  "fix": "Internal audit examines work, controls, documents, and risks."
 },
 {
  "ch": 1,
  "p": 12,
  "q": "Following approved policies and procedures helps the organization achieve its objectives.",
  "a": true,
  "ps": "1"
 },
 {
  "ch": 1,
  "p": 12,
  "q": "Good governance helps an organization work in a disorganized and irresponsible way.",
  "a": false,
  "ps": "1",
  "fix": "Governance helps an organization work in an organized, responsible, and honest way."
 },
 {
  "ch": 1,
  "p": 9,
  "q": "Governance is only necessary for large, publicly traded companies and has no role in smaller organizations.",
  "a": false,
  "fix": "Every organization needs good governance."
 },
 {
  "ch": 1,
  "p": 9,
  "q": "The primary purpose of an internal audit is to find errors and punish employees.",
  "a": false,
  "fix": "Its purpose is not only to find mistakes; it also helps the organization improve."
 },
 {
  "ch": 1,
  "p": 9,
  "q": "Accountability means an individual or department is required to explain and accept responsibility for their decisions.",
  "a": true
 },
 {
  "ch": 1,
  "p": 9,
  "q": "Transparency refers to sharing information clearly, honestly, and openly with all stakeholders.",
  "a": true
 },
 {
  "ch": 1,
  "p": 9,
  "q": "A policy is a step-by-step description of how to complete a specific daily task.",
  "a": false,
  "fix": "Policy: A formal, high-level statement of principles, rules, and direction established by leadership."
 },
 {
  "ch": 1,
  "p": 9,
  "q": "Management is responsible for establishing the overall direction, while the Board of directors manages daily operations.",
  "a": false,
  "fix": "The board provides direction, senior management manages daily activities, and managers plan and control departmental work."
 },
 {
  "ch": 1,
  "p": 9,
  "q": "Responsibility and accountability are identical concepts and can be used interchangeably in governance.",
  "a": false,
  "fix": "Responsibility: The state or fact of having a duty to deal with something or of having control over someone. / Accountability: The obligation of an individual or organization to account for its activities and accept responsibility."
 },
 {
  "ch": 1,
  "p": 9,
  "q": "An internal auditor must maintain independence and objectivity when performing audits.",
  "a": true
 },
 {
  "ch": 1,
  "p": 9,
  "q": "Controls are mechanisms implemented to manage risks and help the organization achieve its objectives.",
  "a": true
 },
 {
  "ch": 1,
  "p": 9,
  "q": "A stakeholder is any person or group that has an interest in or is affected by an organization's activities.",
  "a": true
 },
 {
  "ch": 2,
  "p": 15,
  "q": "A clear organizational structure shows departments, positions, reporting lines, and responsibilities.",
  "a": true,
  "ps": "2"
 },
 {
  "ch": 2,
  "p": 15,
  "q": "The board of directors is responsible for managing the daily operational activities of all departments.",
  "a": false,
  "ps": "2",
  "fix": "The board provides direction, senior management manages daily activities, and managers plan and control departmental work."
 },
 {
  "ch": 2,
  "p": 15,
  "q": "Employees should understand their roles and communicate effectively with their supervisors.",
  "a": true,
  "ps": "2"
 },
 {
  "ch": 2,
  "p": 15,
  "q": "Delegation means the manager is no longer responsible for checking the delegated work.",
  "a": false,
  "ps": "2",
  "fix": "Delegation gives a task or authority to another person, while the manager remains responsible for checking the work."
 },
 {
  "ch": 2,
  "p": 15,
  "q": "Managers are responsible for planning and controlling departmental work.",
  "a": true,
  "ps": "2"
 },
 {
  "ch": 2,
  "p": 21,
  "q": "A clear organizational structure shows departments, positions, and reporting lines.",
  "a": true,
  "ps": "2"
 },
 {
  "ch": 2,
  "p": 21,
  "q": "The board of directors is responsible for managing daily activities of departments.",
  "a": false,
  "ps": "2",
  "fix": "The board provides direction, senior management manages daily activities, and managers plan and control departmental work."
 },
 {
  "ch": 2,
  "p": 21,
  "q": "Managers plan and control departmental work according to the passage.",
  "a": true,
  "ps": "2"
 },
 {
  "ch": 2,
  "p": 21,
  "q": "According to the passage, delegation of a task relieves the manager of ultimate responsibility.",
  "a": false,
  "ps": "2",
  "fix": "Delegation gives a task or authority to another person, while the manager remains responsible for checking the work."
 },
 {
  "ch": 2,
  "p": 21,
  "q": "Employees should understand their roles and communicate with supervisors.",
  "a": true,
  "ps": "2"
 },
 {
  "ch": 2,
  "p": 21,
  "q": "Cooperating with other departments is discouraged in the reading passage.",
  "a": false,
  "ps": "2",
  "fix": "Employees should understand their roles, communicate with supervisors, and cooperate with other departments."
 },
 {
  "ch": 2,
  "p": 21,
  "q": "The manager remains responsible for checking the work after delegating a task.",
  "a": true,
  "ps": "2"
 },
 {
  "ch": 2,
  "p": 21,
  "q": "Establishing departments helps in organizing the work of the company.",
  "a": true,
  "ps": "2"
 },
 {
  "ch": 2,
  "p": 18,
  "q": "Organizational structure defines the departments, positions, and reporting lines in a company.",
  "a": true
 },
 {
  "ch": 2,
  "p": 18,
  "q": "Delegation means that a manager passes a task and all of their ultimate accountability to another employee.",
  "a": false,
  "fix": "Delegation gives a task or authority to another person, while the manager remains responsible for checking the work."
 },
 {
  "ch": 2,
  "p": 18,
  "q": "The board of directors is responsible for the daily operations and administrative work of a company.",
  "a": false,
  "fix": "The board provides direction, senior management manages daily activities, and managers plan and control departmental work."
 },
 {
  "ch": 2,
  "p": 18,
  "q": "A committee is a formal group of people appointed to perform a specific function or make decisions.",
  "a": true
 },
 {
  "ch": 2,
  "p": 18,
  "q": "Authority is the legal or official power to make decisions and enforce compliance.",
  "a": true
 },
 {
  "ch": 2,
  "p": 18,
  "q": "A supervisor is an employee who oversees the work of others and provides guidance.",
  "a": true
 },
 {
  "ch": 2,
  "p": 18,
  "q": "Teamwork is only useful in small organizations with no formal departments.",
  "a": false,
  "fix": "Teamwork: The collaborative effort of a group of people working together to achieve a common goal."
 },
 {
  "ch": 2,
  "p": 18,
  "q": "Coordination involves aligning activities across different departments to ensure smooth operations.",
  "a": true
 },
 {
  "ch": 2,
  "p": 18,
  "q": "Clear reporting lines help employees understand who they report to and who oversees their work.",
  "a": true
 },
 {
  "ch": 2,
  "p": 18,
  "q": "Delegation of authority should always be done verbally without any formal documentation.",
  "a": false,
  "fix": "Delegation of authority must be documented and approved by senior management."
 },
 {
  "ch": 3,
  "p": 24,
  "q": "A procedure explains the general rules and high-level positions of an organization.",
  "a": false,
  "ps": "3",
  "fix": "A policy explains an important rule or position, while a procedure explains the steps employees must follow."
 },
 {
  "ch": 3,
  "p": 24,
  "q": "Regulations may come from external government authorities.",
  "a": true,
  "ps": "3"
 },
 {
  "ch": 3,
  "p": 24,
  "q": "Approved documents can be implemented before receiving formal approval.",
  "a": false,
  "ps": "3",
  "fix": "Documents need approval before implementation and should be reviewed and updated."
 },
 {
  "ch": 3,
  "p": 24,
  "q": "Each approved document should display its version number and effective date.",
  "a": true,
  "ps": "3"
 },
 {
  "ch": 3,
  "p": 24,
  "q": "Exceptions to policies do not need to be authorized or recorded.",
  "a": false,
  "ps": "3",
  "fix": "Exceptions should be authorized and recorded."
 },
 {
  "ch": 3,
  "p": 30,
  "q": "Organizations use policies and procedures to guide their daily work.",
  "a": true,
  "ps": "3"
 },
 {
  "ch": 3,
  "p": 30,
  "q": "A policy explains the step-by-step actions employees must follow.",
  "a": false,
  "ps": "3",
  "fix": "A policy explains an important rule or position, while a procedure explains the steps employees must follow."
 },
 {
  "ch": 3,
  "p": 30,
  "q": "Regulations may come from government authorities according to the passage.",
  "a": true,
  "ps": "3"
 },
 {
  "ch": 3,
  "p": 30,
  "q": "Documents can be implemented before receiving formal approval.",
  "a": false,
  "ps": "3",
  "fix": "Documents need approval before implementation and should be reviewed and updated."
 },
 {
  "ch": 3,
  "p": 30,
  "q": "Each approved document should show a version number and effective date.",
  "a": true,
  "ps": "3"
 },
 {
  "ch": 3,
  "p": 30,
  "q": "Exceptions to policies should be authorized but do not need to be recorded.",
  "a": false,
  "ps": "3",
  "fix": "Exceptions should be authorized and recorded."
 },
 {
  "ch": 3,
  "p": 30,
  "q": "Reviewing and updating documents is necessary to keep them relevant.",
  "a": true,
  "ps": "3"
 },
 {
  "ch": 3,
  "p": 30,
  "q": "Government regulations are mandatory requirements for the organization.",
  "a": true,
  "ps": "3"
 },
 {
  "ch": 3,
  "p": 27,
  "q": "A policy explains 'why' and 'what' an organization does, while a procedure explains 'how' to do it.",
  "a": true
 },
 {
  "ch": 3,
  "p": 27,
  "q": "Regulations are optional suggestions made by external industry experts that an organization can ignore.",
  "a": false,
  "fix": "Regulation: A rule or directive made and maintained by an external authority, such as a government or industry regulator."
 },
 {
  "ch": 3,
  "p": 27,
  "q": "All corporate policies must be formally approved before they can be implemented.",
  "a": true
 },
 {
  "ch": 3,
  "p": 27,
  "q": "A document's version number and effective date are unnecessary if the document has a clear title.",
  "a": false,
  "fix": "Each document should show a version number and effective date."
 },
 {
  "ch": 3,
  "p": 27,
  "q": "Exceptions to policies should be authorized, documented, and recorded.",
  "a": true
 },
 {
  "ch": 3,
  "p": 27,
  "q": "A guideline is a mandatory rule that must be followed under all circumstances.",
  "a": false,
  "fix": "Guideline: A recommended practice or non-mandatory recommendation that provides guidance on how to achieve an objective."
 },
 {
  "ch": 3,
  "p": 27,
  "q": "Reviewing and updating policies regularly helps ensure they remain relevant and compliant.",
  "a": true
 },
 {
  "ch": 3,
  "p": 27,
  "q": "Compliance means choosing which regulations to follow based on convenience.",
  "a": false,
  "fix": "Compliance: The act of adhering to relevant laws, regulations, standards, guidelines, and internal policies."
 },
 {
  "ch": 3,
  "p": 27,
  "q": "Standard Operating Procedures (SOPs) help organizations maintain consistency in their operations.",
  "a": true
 },
 {
  "ch": 3,
  "p": 27,
  "q": "Implementation of a policy should begin before formal management approval is received.",
  "a": false,
  "fix": "Documents need approval before implementation and should be reviewed and updated."
 },
 {
  "ch": 4,
  "p": 33,
  "q": "Internal controls are implemented to safeguard assets like money, equipment, and information.",
  "a": true,
  "ps": "4"
 },
 {
  "ch": 4,
  "p": 33,
  "q": "Preventive controls are designed to find problems after they have already occurred.",
  "a": false,
  "ps": "4",
  "fix": "Preventive controls try to stop problems; detective controls find problems after they occur; corrective controls solve problems."
 },
 {
  "ch": 4,
  "p": 33,
  "q": "Reconciliation is the process of comparing two different sets of information.",
  "a": true,
  "ps": "4"
 },
 {
  "ch": 4,
  "p": 33,
  "q": "Separation of duties divides key tasks among multiple people to reduce the possibility of fraud.",
  "a": true,
  "ps": "4"
 },
 {
  "ch": 4,
  "p": 33,
  "q": "Once internal controls are established, they never need to be monitored or reviewed.",
  "a": false,
  "ps": "4",
  "fix": "Controls must be monitored regularly."
 },
 {
  "ch": 4,
  "p": 39,
  "q": "Internal controls safeguard buildings, money, equipment, and information.",
  "a": true,
  "ps": "4"
 },
 {
  "ch": 4,
  "p": 39,
  "q": "According to the passage, detective controls try to stop problems before they occur.",
  "a": false,
  "ps": "4",
  "fix": "Preventive controls try to stop problems; detective controls find problems after they occur; corrective controls solve problems."
 },
 {
  "ch": 4,
  "p": 39,
  "q": "Corrective controls solve problems after they are identified.",
  "a": true,
  "ps": "4"
 },
 {
  "ch": 4,
  "p": 39,
  "q": "Reconciliation is defined in the passage as comparing two sets of information.",
  "a": true,
  "ps": "4"
 },
 {
  "ch": 4,
  "p": 39,
  "q": "Separation of duties increases the possibility of fraud or error.",
  "a": false,
  "ps": "4",
  "fix": "Separation of duties divides a task between people and reduces the possibility of fraud or error."
 },
 {
  "ch": 4,
  "p": 39,
  "q": "The reading passage states that controls must be monitored regularly.",
  "a": true,
  "ps": "4"
 },
 {
  "ch": 4,
  "p": 39,
  "q": "Protecting working time is not a goal of internal controls.",
  "a": false,
  "ps": "4",
  "fix": "Internal controls protect money, equipment, information, buildings, and working time."
 },
 {
  "ch": 4,
  "p": 39,
  "q": "Dividing tasks between people is a core practice of internal control.",
  "a": true,
  "ps": "4"
 },
 {
  "ch": 4,
  "p": 36,
  "q": "Internal controls are designed to safeguard assets and ensure the reliability of financial records.",
  "a": true
 },
 {
  "ch": 4,
  "p": 36,
  "q": "Preventive controls are designed to identify errors or fraud after they have occurred.",
  "a": false,
  "fix": "Preventive control: A control designed to stop errors or fraud before they occur."
 },
 {
  "ch": 4,
  "p": 36,
  "q": "Separation of duties divides key transactions among multiple people to prevent fraud or error.",
  "a": true
 },
 {
  "ch": 4,
  "p": 36,
  "q": "Reconciliation involves comparing two independent sets of records to ensure they match.",
  "a": true
 },
 {
  "ch": 4,
  "p": 36,
  "q": "Physical controls include security cameras, locked doors, and firewalls.",
  "a": true
 },
 {
  "ch": 4,
  "p": 36,
  "q": "Once internal controls are established, they do not require ongoing monitoring.",
  "a": false,
  "fix": "Controls must be monitored regularly."
 },
 {
  "ch": 4,
  "p": 36,
  "q": "Access control restricts both physical and electronic access to sensitive systems and data.",
  "a": true
 },
 {
  "ch": 4,
  "p": 36,
  "q": "Detective controls try to stop a problem before it actually occurs.",
  "a": false,
  "fix": "Preventive controls try to stop problems; detective controls find problems after they occur; corrective controls solve problems."
 },
 {
  "ch": 4,
  "p": 36,
  "q": "Internal controls can completely eliminate all risks and guarantee zero fraud.",
  "a": false,
  "fix": "Internal control: A process implemented by management to provide reasonable assurance regarding the achievement of objectives."
 },
 {
  "ch": 4,
  "p": 36,
  "q": "An error is an intentional act of deception performed to secure unlawful gain.",
  "a": false,
  "fix": "Error: An unintentional mistake, omission, or oversight in financial records or operational processes."
 },
 {
  "ch": 5,
  "p": 42,
  "q": "Late delivery, system failure, and financial errors are examples of risks.",
  "a": true,
  "ps": "5"
 },
 {
  "ch": 5,
  "p": 42,
  "q": "Risk management is a one-time activity that does not require continuous monitoring.",
  "a": false,
  "ps": "5",
  "fix": "Risk management identifies, analyzes, evaluates, treats, and monitors risks."
 },
 {
  "ch": 5,
  "p": 42,
  "q": "Likelihood refers to the severity or possible effect of a risk event.",
  "a": false,
  "ps": "5",
  "fix": "Likelihood means the chance of an event; impact means its possible effect."
 },
 {
  "ch": 5,
  "p": 42,
  "q": "A risk register is used to record the risk, its cause, impact, control, and owner.",
  "a": true,
  "ps": "5"
 },
 {
  "ch": 5,
  "p": 42,
  "q": "A contingency plan is a backup plan designed to prepare for emergencies.",
  "a": true,
  "ps": "5"
 },
 {
  "ch": 5,
  "p": 48,
  "q": "Every organization faces risks such as system failure or financial errors.",
  "a": true,
  "ps": "5"
 },
 {
  "ch": 5,
  "p": 48,
  "q": "Risk management consists of identifying, analyzing, evaluating, treating, and monitoring.",
  "a": true,
  "ps": "5"
 },
 {
  "ch": 5,
  "p": 48,
  "q": "A risk register records the risk, its cause, impact, level, control, and owner.",
  "a": true,
  "ps": "5"
 },
 {
  "ch": 5,
  "p": 48,
  "q": "Mitigation increases the likelihood and financial impact of a risk.",
  "a": false,
  "ps": "5",
  "fix": "Mitigation: The actions taken to reduce the likelihood and/or impact of an identified risk."
 },
 {
  "ch": 5,
  "p": 48,
  "q": "A contingency plan is used to prepare for emergencies.",
  "a": true,
  "ps": "5"
 },
 {
  "ch": 5,
  "p": 48,
  "q": "System failure and late deliveries are examples of operational risks.",
  "a": true,
  "ps": "5"
 },
 {
  "ch": 5,
  "p": 48,
  "q": "According to the passage, organizations should ignore risks that have low impact.",
  "a": false,
  "ps": "5"
 },
 {
  "ch": 5,
  "p": 45,
  "q": "Risk management involves identifying, analyzing, evaluating, treating, and monitoring risks.",
  "a": true
 },
 {
  "ch": 5,
  "p": 45,
  "q": "Likelihood is the potential impact or severity of a risk event.",
  "a": false,
  "fix": "Likelihood means the chance of an event; impact means its possible effect."
 },
 {
  "ch": 5,
  "p": 45,
  "q": "A risk register is a document used to record risks, their levels, and their owners.",
  "a": true
 },
 {
  "ch": 5,
  "p": 45,
  "q": "Mitigation refers to actions taken to increase the chance of a risk occurring.",
  "a": false,
  "fix": "Mitigation: The actions taken to reduce the likelihood and/or impact of an identified risk."
 },
 {
  "ch": 5,
  "p": 45,
  "q": "A contingency plan is a backup plan prepared for emergencies or unexpected events.",
  "a": true
 },
 {
  "ch": 5,
  "p": 45,
  "q": "Risk identification is the process of deciding which risks are acceptable.",
  "a": false,
  "fix": "Risk identification: The process of finding, recognizing, and describing risks that could affect the organization."
 },
 {
  "ch": 5,
  "p": 45,
  "q": "An opportunity is a potential event that can result in a positive outcome for the organization.",
  "a": true
 },
 {
  "ch": 5,
  "p": 45,
  "q": "The risk owner is the person responsible for managing and monitoring a specific risk.",
  "a": true
 },
 {
  "ch": 5,
  "p": 45,
  "q": "Risk treatment can include avoiding, sharing, reducing, or accepting risk.",
  "a": true
 },
 {
  "ch": 5,
  "p": 45,
  "q": "Risk level is determined by combining the likelihood of an event and its impact.",
  "a": true
 }
];
  S.mcq = [
 {
  "ch": 1,
  "p": 11,
  "q": "What is the main purpose of corporate governance?",
  "o": [
   "To direct and control an organization responsibly and ethically",
   "To increase regulatory fines and delay business operations",
   "To replace all managers with external consultants",
   "To hide financial records from stakeholders"
  ],
  "a": 0
 },
 {
  "ch": 1,
  "p": 11,
  "q": "What is the role of an internal auditor?",
  "o": [
   "To make day-to-day business decisions for the management",
   "To objectively review operations, internal controls, and risks to recommend improvements",
   "To sell products and services to external customers",
   "To design and implement marketing campaigns"
  ],
  "a": 1
 },
 {
  "ch": 1,
  "p": 11,
  "q": "Which of the following defines transparency in an organization?",
  "o": [
   "Restricting access to all financial documents",
   "Sharing information clearly, honestly, and openly with stakeholders",
   "Delegating tasks without keeping records",
   "Overriding internal controls when convenient"
  ],
  "a": 1
 },
 {
  "ch": 1,
  "p": 11,
  "q": "What does accountability ensure?",
  "o": [
   "That employees can avoid responsibility for errors",
   "That individuals are required to explain and accept responsibility for their actions",
   "That the board of directors manages daily activities",
   "That the organization does not require audits"
  ],
  "a": 1
 },
 {
  "ch": 1,
  "p": 11,
  "q": "A high-level statement of principles and rules established by leadership to guide decisions is called a:",
  "o": [
   "Procedure",
   "Control",
   "Policy",
   "Risk /"
  ],
  "a": 2
 },
 {
  "ch": 1,
  "p": 11,
  "q": "What are controls designed to do?",
  "o": [
   "Prevent, detect, or correct errors, fraud, and non-compliance",
   "Restrict all communications between departments",
   "Eliminate the need for any organizational structure",
   "Increase operational costs and staff numbers"
  ],
  "a": 0
 },
 {
  "ch": 1,
  "p": 11,
  "q": "The possibility of an event occurring that will adversely affect an organization's objectives is a:",
  "o": [
   "Resource",
   "Policy",
   "Risk",
   "Control"
  ],
  "a": 2
 },
 {
  "ch": 1,
  "p": 11,
  "q": "Who are the stakeholders of an organization?",
  "o": [
   "Only the internal auditors",
   "Any individual or group that can affect or be affected by the organization's actions",
   "Only the members of the board of directors",
   "Only the government regulators"
  ],
  "a": 1
 },
 {
  "ch": 2,
  "p": 19,
  "q": "What does a clear organizational structure show?",
  "o": [
   "Personal interests of employees",
   "Departments, positions, reporting lines, and responsibilities",
   "Weather patterns and external market prices",
   "Only the list of company holidays"
  ],
  "a": 1
 },
 {
  "ch": 2,
  "p": 19,
  "q": "Who is responsible for managing the daily operational activities of an organization?",
  "o": [
   "The board of directors",
   "Senior management and department managers",
   "External auditors",
   "Government regulators"
  ],
  "a": 1
 },
 {
  "ch": 2,
  "p": 19,
  "q": "What is the process of assigning responsibility or authority to another person to perform a task?",
  "o": [
   "Coordination",
   "Delegation",
   "Supervision",
   "Leadership"
  ],
  "a": 1
 },
 {
  "ch": 2,
  "p": 19,
  "q": "Which of the following is a key purpose of a committee?",
  "o": [
   "To let one person make all company decisions alone",
   "To bring a group of people together to oversee, review, or make decisions on specific matters",
   "To replace the internal audit department",
   "To eliminate the need for reporting lines"
  ],
  "a": 1
 },
 {
  "ch": 2,
  "p": 19,
  "q": "The formal power to make decisions and issue commands is known as:",
  "o": [
   "Delegation",
   "Authority",
   "Coordination",
   "Teamwork"
  ],
  "a": 1
 },
 {
  "ch": 2,
  "p": 19,
  "q": "What is the main role of a supervisor?",
  "o": [
   "To audit the board of directors",
   "To oversee and direct the work of employees and provide daily guidance",
   "To prepare the organization's annual tax return",
   "To make strategic investment decisions"
  ],
  "a": 1
 },
 {
  "ch": 2,
  "p": 19,
  "q": "Coordinating and aligning activities across different departments is called:",
  "o": [
   "Communication",
   "Delegation",
   "Coordination",
   "Leadership"
  ],
  "a": 2
 },
 {
  "ch": 2,
  "p": 19,
  "q": "Why are clear reporting lines important in an organization?",
  "o": [
   "They allow employees to ignore their supervisors",
   "They show the established path of authority and who reports to whom",
   "They increase administrative errors",
   "They eliminate the need for teamwork"
  ],
  "a": 1
 },
 {
  "ch": 3,
  "p": 29,
  "q": "What is the main difference between a policy and a procedure?",
  "o": [
   "A policy is optional, while a procedure is mandatory",
   "A policy defines high-level rules, while a procedure outlines the step-by-step actions",
   "A policy is written by regulators, while a procedure is written by employees",
   "There is no difference; they are the same"
  ],
  "a": 1
 },
 {
  "ch": 3,
  "p": 29,
  "q": "Where do regulations typically come from?",
  "o": [
   "Internal employees",
   "External government or regulatory authorities",
   "The internal audit team only",
   "Suppliers and vendors"
  ],
  "a": 1
 },
 {
  "ch": 3,
  "p": 29,
  "q": "Why should documents show a version number and an effective date?",
  "o": [
   "To make the document look colorful and professional",
   "To track updates and ensure employees use the most current and active version",
   "To hide previous revisions from auditors",
   "To reduce printing costs"
  ],
  "a": 1
 },
 {
  "ch": 3,
  "p": 29,
  "q": "What should be done when an exception to a policy is necessary?",
  "o": [
   "It should be executed secretly without records",
   "It must be formally authorized, justified, and recorded",
   "It should be ignored unless an auditor asks",
   "The policy should be deleted immediately"
  ],
  "a": 1
 },
 {
  "ch": 3,
  "p": 29,
  "q": "Which of the following is a non-mandatory, recommended practice?",
  "o": [
   "Policy",
   "Regulation",
   "Guideline",
   "Standard"
  ],
  "a": 2
 },
 {
  "ch": 3,
  "p": 29,
  "q": "The process of putting an approved policy or plan into practice is called:",
  "o": [
   "Revision",
   "Review",
   "Implementation",
   "Approval"
  ],
  "a": 2
 },
 {
  "ch": 3,
  "p": 29,
  "q": "Who is responsible for formally reviewing and updating procedures?",
  "o": [
   "External regulators only",
   "Management and process owners",
   "The board of directors only",
   "Customers"
  ],
  "a": 1
 },
 {
  "ch": 3,
  "p": 29,
  "q": "An explicit directive that states what must or must not be done in a specific situation is a:",
  "o": [
   "Guideline",
   "Rule",
   "Revision",
   "Version"
  ],
  "a": 1
 },
 {
  "ch": 4,
  "p": 38,
  "q": "Which of the following is an example of a preventive control?",
  "o": [
   "A monthly bank reconciliation",
   "Segregation of duties",
   "A surprise inventory count",
   "A post-payment audit review"
  ],
  "a": 1
 },
 {
  "ch": 4,
  "p": 38,
  "q": "What is the main purpose of detective controls?",
  "o": [
   "To stop errors from happening in the first place",
   "To identify and reveal errors or fraud after they have occurred",
   "To automatically correct software bugs",
   "To replace management decision-making"
  ],
  "a": 1
 },
 {
  "ch": 4,
  "p": 38,
  "q": "Why is separation of duties implemented in financial departments?",
  "o": [
   "To increase the speed of payment approvals",
   "To reduce the risk of fraud or error by dividing a task among multiple people",
   "To allow one person to control the entire cash cycle",
   "To eliminate the need for supervisors"
  ],
  "a": 1
 },
 {
  "ch": 4,
  "p": 38,
  "q": "Comparing cash records against bank statements is an example of:",
  "o": [
   "Access control",
   "Reconciliation",
   "Preventive control",
   "Policy revision"
  ],
  "a": 1
 },
 {
  "ch": 4,
  "p": 38,
  "q": "What type of control is a physical lock on a server room door?",
  "o": [
   "Detective control",
   "Physical and preventive control",
   "Corrective control",
   "Monitoring control"
  ],
  "a": 1
 },
 {
  "ch": 4,
  "p": 38,
  "q": "Unintentional mistakes or omissions in financial records are classified as:",
  "o": [
   "Fraud",
   "Errors",
   "Violations",
   "Breaches"
  ],
  "a": 1
 },
 {
  "ch": 4,
  "p": 38,
  "q": "The ongoing evaluation of the design and operation of internal controls is:",
  "o": [
   "Verification",
   "Reconciliation",
   "Monitoring",
   "Authorization"
  ],
  "a": 2
 },
 {
  "ch": 4,
  "p": 38,
  "q": "Which control is designed to fix a problem after it has been detected?",
  "o": [
   "Preventive control",
   "Detective control",
   "Corrective control",
   "Access control"
  ],
  "a": 2
 },
 {
  "ch": 5,
  "p": 46,
  "q": "What does risk assessment include?",
  "o": [
   "Only risk treatment",
   "Risk identification, risk analysis, and risk evaluation",
   "Only writing a contingency plan",
   "Eliminating all business opportunities"
  ],
  "a": 1
 },
 {
  "ch": 5,
  "p": 46,
  "q": "What is the term for the probability or chance that a risk event will occur?",
  "o": [
   "Impact",
   "Consequence",
   "Likelihood",
   "Mitigation"
  ],
  "a": 2
 },
 {
  "ch": 5,
  "p": 46,
  "q": "What is a risk register used for?",
  "o": [
   "To list employee names and contact details",
   "To document identified risks, causes, impacts, levels, and controls",
   "To record daily financial transactions",
   "To publish government regulations"
  ],
  "a": 1
 },
 {
  "ch": 5,
  "p": 46,
  "q": "Which risk response action reduces the likelihood or impact of a risk?",
  "o": [
   "Risk avoidance",
   "Risk acceptance",
   "Risk mitigation",
   "Risk transfer"
  ],
  "a": 2
 },
 {
  "ch": 5,
  "p": 46,
  "q": "A potential event that could cause harm, loss, or financial damage is a:",
  "o": [
   "Threat",
   "Opportunity",
   "Control",
   "Policy"
  ],
  "a": 0
 },
 {
  "ch": 5,
  "p": 46,
  "q": "Who is responsible for overseeing and managing a specific risk on the risk register?",
  "o": [
   "The lead auditor",
   "The risk owner",
   "The government regulator",
   "The external customer"
  ],
  "a": 1
 },
 {
  "ch": 5,
  "p": 46,
  "q": "A plan designed to prepare an organization for an emergency or system failure is a:",
  "o": [
   "Risk register",
   "Contingency plan",
   "Audit plan",
   "Code of conduct"
  ],
  "a": 1
 },
 {
  "ch": 5,
  "p": 46,
  "q": "How is the level of a risk typically determined?",
  "o": [
   "By the size of the department",
   "By combining its likelihood of occurrence and its potential impact",
   "By the number of employees involved",
   "By the age of the organization"
  ],
  "a": 1
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: The board of directors is responsible for establishing strong corporate ______.",
  "o": [
   "document",
   "revision",
   "governance",
   "preventive control"
  ],
  "a": 2
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: The ______ expanded its internal audit department this year.",
  "o": [
   "organization",
   "standard",
   "reporting line",
   "committee"
  ],
  "a": 0
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: The ______ department helps the organization achieve its objectives.",
  "o": [
   "communication",
   "internal audit",
   "risk management",
   "risk identification"
  ],
  "a": 1
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: An ______ must maintain independence and objectivity.",
  "o": [
   "internal auditor",
   "decision",
   "implementation",
   "committee"
  ],
  "a": 0
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: ______ is responsible for designing and implementing internal controls.",
  "o": [
   "Cause",
   "Authorization",
   "Management",
   "Implementation"
  ],
  "a": 2
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: The ______ meets quarterly to review compliance reports.",
  "o": [
   "board of directors",
   "position",
   "document",
   "delegation"
  ],
  "a": 0
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: The manager has the ______ of verifying financial reconciliations.",
  "o": [
   "control activity",
   "responsibility",
   "communication",
   "review"
  ],
  "a": 1
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: ______ is strengthened when there is a clear separation of duties.",
  "o": [
   "Safeguard",
   "Accountability",
   "Update",
   "Risk evaluation"
  ],
  "a": 1
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: The organization values ______ in its reporting lines and financial disclosures.",
  "o": [
   "transparency",
   "reliability",
   "leadership",
   "physical control"
  ],
  "a": 0
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: All employees must read and sign the information security ______.",
  "o": [
   "consequence",
   "update",
   "position",
   "policy"
  ],
  "a": 3
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: The ______ outlines how to perform monthly bank reconciliations.",
  "o": [
   "decision",
   "compliance",
   "opportunity",
   "procedure"
  ],
  "a": 3
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: We must identify and analyze every operational ______.",
  "o": [
   "update",
   "leadership",
   "compliance",
   "risk"
  ],
  "a": 3
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: The primary ______ of the audit planning phase is to define the scope.",
  "o": [
   "version",
   "position",
   "objective",
   "reconciliation"
  ],
  "a": 2
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: The lead auditor presented the final audit ______ to the audit committee.",
  "o": [
   "report",
   "risk register",
   "compliance",
   "control activity"
  ],
  "a": 0
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: Auditors must gather sufficient and reliable audit ______.",
  "o": [
   "committee",
   "policy",
   "evidence",
   "risk management"
  ],
  "a": 2
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: The board must balance the interests of every key ______.",
  "o": [
   "approval",
   "stakeholder",
   "record",
   "risk register"
  ],
  "a": 1
 },
 {
  "ch": 1,
  "p": 7,
  "q": "Choose the correct word: The corrective action plan is designed to drive continuous process ______.",
  "o": [
   "committee",
   "improvement",
   "safeguard",
   "impact"
  ],
  "a": 1
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: Our ______ was revised to create a direct reporting line from internal audit to the board.",
  "o": [
   "risk analysis",
   "contingency plan",
   "organizational structure",
   "standard"
  ],
  "a": 2
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: The finance ______ is responsible for preparing monthly reconciliations.",
  "o": [
   "version",
   "objective",
   "error",
   "department"
  ],
  "a": 3
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: Each employee must understand their ______ to avoid overlapping responsibilities.",
  "o": [
   "role",
   "resource",
   "risk analysis",
   "reliability"
  ],
  "a": 0
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: The compliance officer ______ reports directly to the Chief Executive Officer. CEO",
  "o": [
   "internal control",
   "position",
   "guideline",
   "exception"
  ],
  "a": 1
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: Delegation of ______ must be documented and approved by senior management.",
  "o": [
   "physical control",
   "objective",
   "authority",
   "impact"
  ],
  "a": 2
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: The board made a ______ to approve the annual risk mitigation budget.",
  "o": [
   "decision",
   "verification",
   "procedure",
   "resource"
  ],
  "a": 0
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: Effective ______ is essential for promoting an ethical culture of compliance.",
  "o": [
   "risk",
   "revision",
   "risk owner",
   "leadership"
  ],
  "a": 3
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: The ______ reviewed the employee's working papers for completeness.",
  "o": [
   "impact",
   "cause",
   "supervisor",
   "risk"
  ],
  "a": 2
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: The risk ______ updated the risk register after the quarterly review.",
  "o": [
   "detective control",
   "record",
   "manager",
   "exception"
  ],
  "a": 2
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: Every ______ must comply with the code of conduct. /",
  "o": [
   "transparency",
   "evidence",
   "employee",
   "control activity"
  ],
  "a": 2
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: The audit ______ reviews the performance and findings of the internal audit team.",
  "o": [
   "consequence",
   "committee",
   "responsibility",
   "improvement"
  ],
  "a": 1
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: The organizational structure provides a clear ______ from staff to management. /",
  "o": [
   "safeguard",
   "responsibility",
   "reporting line",
   "requirement"
  ],
  "a": 2
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: ______ of duties / does not relieve the manager of ultimate accountability.",
  "o": [
   "Rule",
   "Preventive control",
   "Delegation",
   "Risk register"
  ],
  "a": 2
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: Close ______ between IT and compliance is required for data security.",
  "o": [
   "coordination",
   "regulation",
   "rule",
   "monitoring"
  ],
  "a": 0
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: Clear ______ reduces errors during audit fieldwork.",
  "o": [
   "communication",
   "instruction",
   "requirement",
   "transparency"
  ],
  "a": 0
 },
 {
  "ch": 2,
  "p": 16,
  "q": "Choose the correct word: ______ within the audit department helps complete engagements on schedule.",
  "o": [
   "Threat",
   "Physical control",
   "Teamwork",
   "Control"
  ],
  "a": 2
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: The financial institution must comply with the new ______ on data privacy.",
  "o": [
   "management",
   "position",
   "approval",
   "regulation"
  ],
  "a": 3
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: The internal audit team must follow the ______ of strict confidentiality.",
  "o": [
   "risk evaluation",
   "procedure",
   "rule",
   "position"
  ],
  "a": 2
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: The ______ provides helpful tips on formatting audit reports.",
  "o": [
   "guideline",
   "risk management",
   "improvement",
   "evidence"
  ],
  "a": 0
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: A written management response is a mandatory ______ for each audit finding.",
  "o": [
   "risk owner",
   "requirement",
   "position",
   "access control"
  ],
  "a": 1
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: The audit plan requires formal ______ from the audit committee.",
  "o": [
   "reporting line",
   "risk register",
   "approval",
   "governance"
  ],
  "a": 2
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: Only employees with written ______ can enter the secure server room.",
  "o": [
   "resource",
   "consequence",
   "risk management",
   "authorization"
  ],
  "a": 3
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: The ______ of the new risk management software will begin next month.",
  "o": [
   "coordination",
   "detective control",
   "implementation",
   "department"
  ],
  "a": 2
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: Management performs a semi-annual ______ of the risk register.",
  "o": [
   "review",
   "decision",
   "position",
   "risk treatment"
  ],
  "a": 0
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: The compliance officer will ______ the policy to reflect new legal requirements.",
  "o": [
   "control",
   "accuracy",
   "update",
   "accountability"
  ],
  "a": 2
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: The ______ of the audit program was approved by the lead auditor.",
  "o": [
   "internal control",
   "governance",
   "revision",
   "approval"
  ],
  "a": 2
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: Any ______ to the procurement policy must be approved by the CFO.",
  "o": [
   "leadership",
   "teamwork",
   "organization",
   "exception"
  ],
  "a": 3
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: We must keep an accurate ______ of all employee training sessions.",
  "o": [
   "risk identification",
   "preventive control",
   "separation of duties",
   "record"
  ],
  "a": 3
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: Please provide the requested ______ to the internal audit team.",
  "o": [
   "stakeholder",
   "document",
   "delegation",
   "supervisor"
  ],
  "a": 1
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: Please make sure you are using ______ 2.0 of the travel procedure.",
  "o": [
   "employee",
   "access control",
   "version",
   "delegation"
  ],
  "a": 2
 },
 {
  "ch": 3,
  "p": 25,
  "q": "Choose the correct word: The ______ of the new code of conduct is January 1, 2027.",
  "o": [
   "board of directors",
   "organization",
   "threat",
   "effective date"
  ],
  "a": 3
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: Strong ______ reduces the likelihood of financial misstatements.",
  "o": [
   "policy",
   "implementation",
   "internal control",
   "objective"
  ],
  "a": 2
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: A key ______ is the daily reconciliation of cash balances.",
  "o": [
   "compliance",
   "authorization",
   "control activity",
   "risk management"
  ],
  "a": 2
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: Segregation of duties is a primary ______.",
  "o": [
   "risk register",
   "organization",
   "threat",
   "preventive control"
  ],
  "a": 3
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: The monthly inventory count is an effective ______.",
  "o": [
   "improvement",
   "mitigation",
   "threat",
   "detective control"
  ],
  "a": 3
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: Restoring data from a backup is a ______ after a system failure.",
  "o": [
   "risk",
   "corrective control",
   "document",
   "risk management"
  ],
  "a": 1
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: The supervisor performs ______ of all high-value invoice payments.",
  "o": [
   "management",
   "requirement",
   "verification",
   "employee"
  ],
  "a": 2
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: ______ ensures that no single person can approve and execute a transaction.",
  "o": [
   "Exception",
   "Teamwork",
   "Risk level",
   "Separation of duties"
  ],
  "a": 3
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: ______ prevents unauthorized users from modifying payroll records.",
  "o": [
   "Access control",
   "Responsibility",
   "Regulation",
   "Instruction"
  ],
  "a": 0
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: Locking the warehouse gates is a ______ to prevent inventory theft.",
  "o": [
   "reporting line",
   "authority",
   "risk treatment",
   "physical control"
  ],
  "a": 3
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: The accountant performs a monthly bank ______ to identify discrepancies.",
  "o": [
   "record",
   "review",
   "reconciliation",
   "teamwork"
  ],
  "a": 2
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: The internal audit team is responsible for ______ the control environment.",
  "o": [
   "cause",
   "opportunity",
   "monitoring",
   "impact"
  ],
  "a": 2
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: Installing firewalls is an essential ______ for the organization's network.",
  "o": [
   "risk analysis",
   "event",
   "update",
   "safeguard"
  ],
  "a": 3
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: The internal audit discovered ______ in the procurement department.",
  "o": [
   "communication",
   "control",
   "fraud",
   "organization"
  ],
  "a": 2
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: The bank reconciliation detected a minor typing ______ in the ledger.",
  "o": [
   "authority",
   "error",
   "mitigation",
   "control"
  ],
  "a": 1
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: The auditor checked the ______ of the financial statements.",
  "o": [
   "department",
   "manager",
   "compliance",
   "accuracy"
  ],
  "a": 3
 },
 {
  "ch": 4,
  "p": 34,
  "q": "Choose the correct word: We must ensure the ______ of the reports generated by our IT systems.",
  "o": [
   "mitigation",
   "reliability",
   "document",
   "risk evaluation"
  ],
  "a": 1
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: Effective ______ allows the company to pursue opportunities safely.",
  "o": [
   "risk management",
   "organizational structure",
   "version",
   "governance"
  ],
  "a": 0
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: The internal audit team conducts a ______ prior to defining the audit plan.",
  "o": [
   "procedure",
   "risk assessment",
   "management",
   "accuracy"
  ],
  "a": 1
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: The ______ workshop involved managers from all departments.",
  "o": [
   "fraud",
   "update",
   "accuracy",
   "risk identification"
  ],
  "a": 3
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: ______ estimates the likelihood and impact of each identified threat.",
  "o": [
   "Coordination",
   "Review",
   "Supervisor",
   "Risk analysis"
  ],
  "a": 3
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: ______ helps prioritize which risks require immediate treatment.",
  "o": [
   "Risk evaluation",
   "Guideline",
   "Position",
   "Improvement"
  ],
  "a": 0
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: The board approved a new ______ plan for cyber threats.",
  "o": [
   "risk treatment",
   "authorization",
   "reporting line",
   "preventive control"
  ],
  "a": 0
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: The project manager updated the ______ after identifying a new supply chain threat.",
  "o": [
   "effective date",
   "revision",
   "risk register",
   "internal auditor"
  ],
  "a": 2
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: The ______ of a system crash is low due to redundant servers.",
  "o": [
   "likelihood",
   "manager",
   "supervisor",
   "internal audit"
  ],
  "a": 0
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: A fire in the main server room would have a catastrophic ______ on business continuity.",
  "o": [
   "leadership",
   "effective date",
   "evidence",
   "impact"
  ],
  "a": 3
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: A major ______ of regulatory non-compliance is heavy financial penalties.",
  "o": [
   "policy",
   "consequence",
   "record",
   "position"
  ],
  "a": 1
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: Human error is often the root ______ of minor data entry mistakes.",
  "o": [
   "cause",
   "exception",
   "reconciliation",
   "implementation"
  ],
  "a": 0
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: A severe weather ______ caused a temporary delay in cargo shipping.",
  "o": [
   "event",
   "management",
   "compliance",
   "safeguard"
  ],
  "a": 0
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: Competitor expansion is a strategic ______ to our market share.",
  "o": [
   "internal control",
   "control",
   "detective control",
   "threat"
  ],
  "a": 3
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: The new trade regulation represents a growth ______ for our export division.",
  "o": [
   "accuracy",
   "reporting line",
   "opportunity",
   "objective"
  ],
  "a": 2
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: The ______ of the outdated software was classified as High.",
  "o": [
   "compliance",
   "document",
   "verification",
   "risk level"
  ],
  "a": 3
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: The IT director is the ______ for all network security threats.",
  "o": [
   "risk owner",
   "manager",
   "detective control",
   "document"
  ],
  "a": 0
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: Regular data backups are an essential ______ strategy for ransomware risks.",
  "o": [
   "department",
   "mitigation",
   "verification",
   "teamwork"
  ],
  "a": 1
 },
 {
  "ch": 5,
  "p": 43,
  "q": "Choose the correct word: The company has a ______ in case of a complete power outage.",
  "o": [
   "compliance",
   "contingency plan",
   "authority",
   "approval"
  ],
  "a": 1
 }
];
})(window.SUBJECT);
