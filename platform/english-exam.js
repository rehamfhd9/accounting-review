/* اختبار: اللغة الإنجليزية — مبني على «ملخص الإنجليزي للاختبار النهائي» (تلخيص هيفاء النغيمشي) فقط */
(function(S){
  S.chLabel = "الوحدة";
  S.chs = {
 "1": "1",
 "2": "2",
 "3": "3",
 "4": "4",
 "5": "5"
};
  S.chT = {
 "1": "الحوكمة والرقابة",
 "2": "الهيكل التنظيمي",
 "3": "السياسات والإجراءات",
 "4": "الرقابة الداخلية",
 "5": "المخاطر"
};
  S.parts = [
 {
  "k": "r",
  "src": "tr",
  "type": "d",
  "name": "ترجمة المصطلحات (إنجليزي ← عربي)",
  "short": "الترجمة",
  "verb": "ترجم",
  "of": "ترجمة"
 },
 {
  "k": "t",
  "src": "tf",
  "type": "t",
  "name": "صح وخطأ",
  "short": "صح وخطأ"
 },
 {
  "k": "m",
  "src": "mcq",
  "type": "m",
  "name": "الاختيار من متعدد",
  "short": "الاختيار"
 },
 {
  "k": "x",
  "src": "mt",
  "type": "d",
  "name": "التوصيل (صل المصطلح بتعريفه)",
  "short": "التوصيل",
  "verb": "صل المصطلح بتعريفه",
  "of": "تعريف"
 }
];
  S.mcq = [
 {
  "ch": 1,
  "p": 1,
  "q": "What is the main purpose of corporate governance?",
  "o": [
   "To direct and control an organization responsibly and ethically",
   "To increase regulatory fines and delay business operations",
   "To replace all managers with external consultants",
   "To hide financial records from stakeholders"
  ],
  "a": 0,
  "ar": "ما هو الهدف الرئيسي لحوكمة الشركات؟ — توجيه وإدارة المؤسسة بمسؤولية وأخلاقية"
 },
 {
  "ch": 1,
  "p": 1,
  "q": "What is the role of an internal auditor?",
  "o": [
   "To make day-to-day business decisions for the management",
   "To objectively review operations, internal controls, and risks to recommend improvements",
   "To sell products and services to external customers",
   "To design and implement marketing campaigns"
  ],
  "a": 1,
  "ar": "ما هو دور المدقق الداخلي؟ — مراجعة العمليات والضوابط الداخلية والمخاطر بشكل موضوعي والتوصية بالتحسينات"
 },
 {
  "ch": 1,
  "p": 1,
  "q": "Which of the following defines transparency in an organization?",
  "o": [
   "Restricting access to all financial documents",
   "Sharing information clearly, honestly, and openly with stakeholders",
   "Delegating tasks without keeping records",
   "Overriding internal controls when convenient"
  ],
  "a": 1,
  "ar": "أي مما يلي يعرّف الشفافية في المؤسسة؟ — مشاركة المعلومات بوضوح وصدق وبصراحة مع أصحاب المصلحة"
 },
 {
  "ch": 1,
  "p": 1,
  "q": "What does accountability ensure?",
  "o": [
   "That employees can avoid responsibility for errors",
   "That individuals are required to explain and accept responsibility for their actions",
   "That the board of directors manages daily activities",
   "That the organization does not require audits"
  ],
  "a": 1,
  "ar": "ما الذي تضمنه المساءلة؟ — أن الأفراد مطالبون بتفسير أفعالهم وتحمّل مسؤوليتها"
 },
 {
  "ch": 1,
  "p": 1,
  "q": "A high-level statement of principles and rules established by leadership to guide decisions is called a:",
  "o": [
   "Procedure",
   "Control",
   "Policy",
   "Risk"
  ],
  "a": 2,
  "ar": "بيان رفيع المستوى للمبادئ والقواعد التي تضعها القيادة لتوجيه القرارات يسمى: — السياسة"
 },
 {
  "ch": 1,
  "p": 1,
  "q": "What are controls designed to do?",
  "o": [
   "Prevent, detect, or correct errors, fraud, and non-compliance",
   "Restrict all communications between departments",
   "Eliminate the need for any organizational structure",
   "Increase operational costs and staff numbers"
  ],
  "a": 0,
  "ar": "ما الذي صُممت الضوابط لعمله؟ — منع الأخطاء والاحتيال وعدم الالتزام أو اكتشافها أو تصحيحها"
 },
 {
  "ch": 1,
  "p": 1,
  "q": "The possibility of an event occurring that will adversely affect an organization's objectives is a:",
  "o": [
   "Resource",
   "Policy",
   "Risk",
   "Control"
  ],
  "a": 2,
  "ar": "احتمالية وقوع حدث يؤثر سلبًا على أهداف المؤسسة هي: — الخطر"
 },
 {
  "ch": 1,
  "p": 1,
  "q": "Who are the stakeholders of an organization?",
  "o": [
   "Only the internal auditors",
   "Any individual or group that can affect or be affected by the organization's actions",
   "Only the members of the board of directors",
   "Only the government regulators"
  ],
  "a": 1,
  "ar": "من هم أصحاب المصلحة في المنظمة؟ — أي فرد أو مجموعة يمكنها التأثير على أفعال المؤسسة أو التأثر بها"
 },
 {
  "ch": 2,
  "p": 3,
  "q": "What does a clear organizational structure show?",
  "o": [
   "Personal interests of employees",
   "Departments, positions, reporting lines, and responsibilities",
   "Weather patterns and external market prices",
   "Only the list of company holidays"
  ],
  "a": 1,
  "ar": "ماذا يوضح الهيكل التنظيمي الواضح؟ — الأقسام والمناصب وخطوط التبعية والمسؤوليات"
 },
 {
  "ch": 2,
  "p": 3,
  "q": "Who is responsible for managing the daily operational activities of an organization?",
  "o": [
   "The board of directors",
   "Senior management and department managers",
   "External auditors",
   "Government regulators"
  ],
  "a": 1,
  "ar": "من المسؤول عن إدارة الأنشطة التشغيلية اليومية للمنظمة؟ — الإدارة العليا ومديرو الإدارات"
 },
 {
  "ch": 2,
  "p": 3,
  "q": "What is the process of assigning responsibility or authority to another person to perform a task?",
  "o": [
   "Coordination",
   "Delegation",
   "Supervision",
   "Leadership"
  ],
  "a": 1,
  "ar": "ما هي عملية إسناد المسؤولية أو الصلاحية لشخص آخر ليؤدي مهمة؟ — التفويض"
 },
 {
  "ch": 2,
  "p": 3,
  "q": "Which of the following is a key purpose of a committee?",
  "o": [
   "To let one person make all company decisions alone",
   "To bring a group of people together to oversee, review, or make decisions on specific matters",
   "To replace the internal audit department",
   "To eliminate the need for reporting lines"
  ],
  "a": 1,
  "ar": "أي مما يلي هدف رئيسي للجنة؟ — جمع مجموعة من الأشخاص معًا للإشراف أو المراجعة أو اتخاذ القرارات بشأن أمور محددة"
 },
 {
  "ch": 2,
  "p": 3,
  "q": "The formal power to make decisions and issue commands is known as:",
  "o": [
   "Delegation",
   "Authority",
   "Coordination",
   "Teamwork"
  ],
  "a": 1,
  "ar": "القوة الرسمية لاتخاذ القرارات وإصدار الأوامر تُعرف بـ: — السلطة"
 },
 {
  "ch": 2,
  "p": 3,
  "q": "What is the main role of a supervisor?",
  "o": [
   "To audit the board of directors",
   "To oversee and direct the work of employees and provide daily guidance",
   "To prepare the organization's annual tax return",
   "To make strategic investment decisions"
  ],
  "a": 1,
  "ar": "ما هو الدور الرئيسي للمشرف؟ — الإشراف على عمل الموظفين وتوجيهه وتوفير التوجيه اليومي"
 },
 {
  "ch": 2,
  "p": 3,
  "q": "Coordinating and aligning activities across different departments is called:",
  "o": [
   "Communication",
   "Delegation",
   "Coordination",
   "Leadership"
  ],
  "a": 2,
  "ar": "تنسيق ومواءمة الأنشطة عبر أقسام مختلفة يسمى: — التنسيق"
 },
 {
  "ch": 2,
  "p": 3,
  "q": "Why are clear reporting lines important in an organization?",
  "o": [
   "They allow employees to ignore their supervisors",
   "They show the established path of authority and who reports to whom",
   "They increase administrative errors",
   "They eliminate the need for teamwork"
  ],
  "a": 1,
  "ar": "لماذا خطوط التبعية الواضحة مهمة في المنظمة؟ — توضح المسار المعتمد للسلطة ومن يتبع لمن"
 },
 {
  "ch": 3,
  "p": 4,
  "q": "What is the main difference between a policy and a procedure?",
  "o": [
   "A policy is optional, while a procedure is mandatory",
   "A policy defines high-level rules, while a procedure outlines the step-by-step actions",
   "A policy is written by regulators, while a procedure is written by employees",
   "There is no difference, they are the same"
  ],
  "a": 1,
  "ar": "ما الفرق الرئيسي بين السياسة والإجراء؟ — السياسة تحدد قواعد رفيعة المستوى والإجراء يوضح الخطوات خطوة بخطوة"
 },
 {
  "ch": 3,
  "p": 4,
  "q": "Where do regulations typically come from?",
  "o": [
   "Internal employees",
   "External government or regulatory authorities",
   "The internal audit team only",
   "Suppliers and vendors"
  ],
  "a": 1,
  "ar": "من أين تأتي اللوائح التنظيمية عادةً؟ — الجهات الحكومية أو التنظيمية الخارجية"
 },
 {
  "ch": 3,
  "p": 4,
  "q": "Why should documents show a version number and an effective date?",
  "o": [
   "To make the document look colorful and professional",
   "To track updates and ensure employees use the most current and active version",
   "To hide previous revisions from auditors",
   "To reduce printing costs"
  ],
  "a": 1,
  "ar": "لماذا يجب أن تُظهر الوثائق رقم الإصدار وتاريخ النفاذ؟ — لتتبع التحديثات وضمان استخدام الموظفين لأحدث نسخة سارية"
 },
 {
  "ch": 3,
  "p": 4,
  "q": "What should be done when an exception to a policy is necessary?",
  "o": [
   "It should be executed secretly without records",
   "It must be formally authorized, justified, and recorded",
   "It should be ignored unless an auditor asks",
   "The policy should be deleted immediately"
  ],
  "a": 1,
  "ar": "ماذا يجب فعله عندما يكون الاستثناء من السياسة ضروريًا؟ — يجب أن يكون مصرحًا به رسميًا ومبررًا ومسجلًا"
 },
 {
  "ch": 3,
  "p": 4,
  "q": "Which of the following is a non-mandatory, recommended practice?",
  "o": [
   "Policy",
   "Regulation",
   "Guideline",
   "Standard"
  ],
  "a": 2,
  "ar": "أي من التالي ممارسة غير إلزامية وموصى بها؟ — الدليل الإرشادي"
 },
 {
  "ch": 3,
  "p": 4,
  "q": "The process of putting an approved policy or plan into practice is called:",
  "o": [
   "Revision",
   "Review",
   "Implementation",
   "Approval"
  ],
  "a": 2,
  "ar": "عملية وضع سياسة أو خطة معتمدة حيز التنفيذ تسمى: — التنفيذ"
 },
 {
  "ch": 3,
  "p": 4,
  "q": "Who is responsible for formally reviewing and updating procedures?",
  "o": [
   "External regulators only",
   "Management and process owners",
   "The board of directors only",
   "Customers"
  ],
  "a": 1,
  "ar": "من المسؤول عن مراجعة وتحديث الإجراءات رسميًا؟ — الإدارة وملاك العمليات"
 },
 {
  "ch": 3,
  "p": 4,
  "q": "An explicit directive that states what must or must not be done in a specific situation is a:",
  "o": [
   "Guideline",
   "Rule",
   "Revision",
   "Version"
  ],
  "a": 1,
  "ar": "التوجيه الصريح الذي يبين ما يجب أو لا يجب فعله في موقف محدد هو: — قاعدة"
 },
 {
  "ch": 4,
  "p": 6,
  "q": "Which of the following is an example of a preventive control?",
  "o": [
   "A monthly bank reconciliation",
   "Segregation of duties",
   "A surprise inventory count",
   "A post-payment audit review"
  ],
  "a": 1,
  "ar": "أي مما يلي مثال على رقابة وقائية؟ — فصل المهام"
 },
 {
  "ch": 4,
  "p": 6,
  "q": "What is the main purpose of detective controls?",
  "o": [
   "To stop errors from happening in the first place",
   "To identify and reveal errors or fraud after they have occurred",
   "To automatically correct software bugs",
   "To replace management decision-making"
  ],
  "a": 1,
  "ar": "ما الغرض الرئيسي للضوابط الكشفية؟ — تحديد وكشف الأخطاء أو الاحتيال بعد حدوثها"
 },
 {
  "ch": 4,
  "p": 6,
  "q": "Why is separation of duties implemented in financial departments?",
  "o": [
   "To increase the speed of payment approvals",
   "To reduce the risk of fraud or error by dividing a task among multiple people",
   "To allow one person to control the entire cash cycle",
   "To eliminate the need for supervisors"
  ],
  "a": 1,
  "ar": "لماذا يُطبق فصل المهام في الأقسام المالية؟ — لتقليل خطر الاحتيال أو الخطأ بتقسيم المهمة بين عدة أشخاص"
 },
 {
  "ch": 4,
  "p": 6,
  "q": "Comparing cash records against bank statements is an example of:",
  "o": [
   "Access control",
   "Reconciliation",
   "Preventive control",
   "Policy revision"
  ],
  "a": 1,
  "ar": "مقارنة السجلات النقدية بكشوف البنك مثال على: — التسوية"
 },
 {
  "ch": 4,
  "p": 6,
  "q": "What type of control is a physical lock on a server room door?",
  "o": [
   "Detective control",
   "Physical and preventive control",
   "Corrective control",
   "Monitoring control"
  ],
  "a": 1,
  "ar": "ما نوع الرقابة للقفل المادي على باب غرفة الخادم؟ — رقابة مادية ووقائية"
 },
 {
  "ch": 4,
  "p": 6,
  "q": "Unintentional mistakes or omissions in financial records are classified as:",
  "o": [
   "Fraud",
   "Errors",
   "Violations",
   "Breaches"
  ],
  "a": 1,
  "ar": "الأخطاء أو السهو غير المتعمد في السجلات المالية تُصنف على أنها: — أخطاء غير متعمدة"
 },
 {
  "ch": 4,
  "p": 6,
  "q": "The ongoing evaluation of the design and operation of internal controls is:",
  "o": [
   "Verification",
   "Reconciliation",
   "Monitoring",
   "Authorization"
  ],
  "a": 2,
  "ar": "التقييم المستمر لتصميم وتشغيل الرقابة الداخلية هو: — المتابعة"
 },
 {
  "ch": 4,
  "p": 6,
  "q": "Which control is designed to fix a problem after it has been detected?",
  "o": [
   "Preventive control",
   "Detective control",
   "Corrective control",
   "Access control"
  ],
  "a": 2,
  "ar": "أي رقابة صُممت لإصلاح مشكلة بعد اكتشافها؟ — رقابة تصحيحية"
 },
 {
  "ch": 5,
  "p": 8,
  "q": "What does risk assessment include?",
  "o": [
   "Only risk treatment",
   "Risk identification, risk analysis, and risk evaluation",
   "Only writing a contingency plan",
   "Eliminating all business opportunities"
  ],
  "a": 1,
  "ar": "ماذا يشمل تقييم المخاطر؟ — تحديد المخاطر وتحليلها وتقييمها"
 },
 {
  "ch": 5,
  "p": 8,
  "q": "What is the term for the probability or chance that a risk event will occur?",
  "o": [
   "Impact",
   "Consequence",
   "Likelihood",
   "Mitigation"
  ],
  "a": 2,
  "ar": "ما المصطلح لاحتمال أو فرصة حدوث الخطر؟ — الاحتمالية"
 },
 {
  "ch": 5,
  "p": 8,
  "q": "What is a risk register used for?",
  "o": [
   "To list employee names and contact details",
   "To document identified risks, causes, impacts, levels, and controls",
   "To record daily financial transactions",
   "To publish government regulations"
  ],
  "a": 1,
  "ar": "في ماذا يُستخدم سجل المخاطر؟ — لتوثيق المخاطر المحددة وأسبابها وآثارها ومستوياتها وضوابطها"
 },
 {
  "ch": 5,
  "p": 8,
  "q": "Which risk response action reduces the likelihood or impact of a risk?",
  "o": [
   "Risk avoidance",
   "Risk acceptance",
   "Risk mitigation",
   "Risk transfer"
  ],
  "a": 2,
  "ar": "أي استجابة للخطر تقلل احتماليته أو تأثيره؟ — تخفيف الخطر"
 },
 {
  "ch": 5,
  "p": 8,
  "q": "A potential event that could cause harm, loss, or financial damage is a:",
  "o": [
   "Threat",
   "Opportunity",
   "Control",
   "Policy"
  ],
  "a": 0,
  "ar": "الحدث المحتمل الذي قد يسبب ضررًا أو خسارة أو ضررًا ماليًا هو: — تهديد"
 },
 {
  "ch": 5,
  "p": 8,
  "q": "Who is responsible for overseeing and managing a specific risk on the risk register?",
  "o": [
   "The lead auditor",
   "The risk owner",
   "The government regulator",
   "The external customer"
  ],
  "a": 1,
  "ar": "من المسؤول عن متابعة وإدارة خطر محدد في سجل المخاطر؟ — مالك الخطر"
 },
 {
  "ch": 5,
  "p": 8,
  "q": "A plan designed to prepare an organization for an emergency or system failure is a:",
  "o": [
   "Risk register",
   "Contingency plan",
   "Audit plan",
   "Code of conduct"
  ],
  "a": 1,
  "ar": "الخطة المصممة لتجهيز المنظمة للطوارئ أو تعطل النظام هي: — خطة طوارئ"
 },
 {
  "ch": 5,
  "p": 8,
  "q": "How is the level of a risk typically determined?",
  "o": [
   "By the size of the department",
   "By combining its likelihood of occurrence and its potential impact",
   "By the number of employees involved",
   "By the age of the organization"
  ],
  "a": 1,
  "ar": "كيف يُحدد مستوى الخطر عادةً؟ — بالجمع بين احتمالية حدوثه وتأثيره المحتمل"
 }
];
  S.tf = [
 {
  "ch": 1,
  "p": 11,
  "q": "Governance is only necessary for large, publicly traded companies and has no role in smaller organizations.",
  "a": false,
  "ar": "الحوكمة ضرورية فقط للشركات الكبيرة المتداولة علنًا وليس لها دور في المنظمات الأصغر.",
  "kw": "only · no role"
 },
 {
  "ch": 1,
  "p": 11,
  "q": "The primary purpose of an internal audit is to find errors and punish employees.",
  "a": false,
  "ar": "الغرض الأساسي من التدقيق الداخلي هو إيجاد الأخطاء ومعاقبة الموظفين."
 },
 {
  "ch": 3,
  "p": 11,
  "q": "A policy is a step-by-step description of how to complete a specific daily task.",
  "a": false,
  "ar": "السياسة هي وصف خطوة بخطوة لكيفية إكمال مهمة يومية محددة."
 },
 {
  "ch": 2,
  "p": 11,
  "q": "Management is responsible for establishing the overall direction, while the Board of directors manages daily operations.",
  "a": false,
  "ar": "الإدارة مسؤولة عن تحديد الاتجاه العام، بينما يدير مجلس الإدارة العمليات اليومية."
 },
 {
  "ch": 1,
  "p": 11,
  "q": "Responsibility and accountability are identical concepts and can be used interchangeably in governance.",
  "a": false,
  "ar": "المسؤولية والمساءلة مفهومان متطابقان ويمكن استخدامهما بالتبادل في الحوكمة."
 },
 {
  "ch": 1,
  "p": 11,
  "q": "Governance helps an organization work in a disorganized and irresponsible way.",
  "a": false,
  "ar": "الحوكمة تساعد المنظمة على العمل بطريقة غير منظمة وغير مسؤولة."
 },
 {
  "ch": 1,
  "p": 11,
  "q": "The only purpose of an internal audit is to find mistakes in an organization.",
  "a": false,
  "ar": "الغرض الوحيد للتدقيق الداخلي هو إيجاد الأخطاء في المنظمة.",
  "kw": "only"
 },
 {
  "ch": 1,
  "p": 11,
  "q": "The reading passage states that the only purpose of an internal audit is to find mistakes.",
  "a": false,
  "ar": "يذكر نص القراءة أن الهدف الوحيد للتدقيق الداخلي هو إيجاد الأخطاء.",
  "kw": "only"
 },
 {
  "ch": 1,
  "p": 11,
  "q": "According to the passage, employees should avoid asking for guidance when they are uncertain.",
  "a": false,
  "ar": "وفقًا للنص، يجب على الموظفين تجنب طلب الإرشاد عندما يكونون غير متأكدين.",
  "kw": "avoid"
 },
 {
  "ch": 1,
  "p": 11,
  "q": "Internal audit only examines financial records and ignores risks or controls.",
  "a": false,
  "ar": "التدقيق الداخلي يفحص السجلات المالية فقط ويتجاهل المخاطر أو الضوابط.",
  "kw": "only · ignores"
 },
 {
  "ch": 1,
  "p": 11,
  "q": "Good governance helps an organization work in a disorganized and irresponsible way.",
  "a": false,
  "ar": "الحوكمة الجيدة تساعد المنظمة على العمل بطريقة غير منظمة وغير مسؤولة."
 },
 {
  "ch": 2,
  "p": 11,
  "q": "Delegation means that a manager passes a task and all of their ultimate accountability to another employee.",
  "a": false,
  "ar": "التفويض يعني أن المدير ينقل المهمة وكل مساءلته النهائية إلى موظف آخر."
 },
 {
  "ch": 2,
  "p": 11,
  "q": "The board of directors is responsible for the daily operations and administrative work of a company.",
  "a": false,
  "ar": "مجلس الإدارة مسؤول عن العمليات اليومية والعمل الإداري للشركة."
 },
 {
  "ch": 2,
  "p": 11,
  "q": "Teamwork is only useful in small organizations with no formal departments.",
  "a": false,
  "ar": "العمل الجماعي مفيد فقط في المنظمات الصغيرة التي ليس لديها أقسام رسمية.",
  "kw": "only"
 },
 {
  "ch": 2,
  "p": 11,
  "q": "Delegation of authority should always be done verbally without any formal documentation.",
  "a": false,
  "ar": "يجب أن يتم تفويض السلطة دائمًا شفهيًا دون أي توثيق رسمي.",
  "kw": "always · verbally"
 },
 {
  "ch": 2,
  "p": 11,
  "q": "The board of directors is responsible for managing the daily operational activities of all departments.",
  "a": false,
  "ar": "مجلس الإدارة مسؤول عن إدارة الأنشطة التشغيلية اليومية لجميع الأقسام."
 },
 {
  "ch": 2,
  "p": 11,
  "q": "Delegation means the manager is no longer responsible for checking the delegated work.",
  "a": false,
  "ar": "التفويض يعني أن المدير لم يعد مسؤولًا عن مراجعة العمل المفوَّض."
 },
 {
  "ch": 3,
  "p": 11,
  "q": "A procedure explains the general rules and high-level positions of an organization.",
  "a": false,
  "ar": "الإجراء يشرح القواعد العامة والمواقف رفيعة المستوى للمنظمة."
 },
 {
  "ch": 3,
  "p": 11,
  "q": "Approved documents can be implemented before receiving formal approval.",
  "a": false,
  "ar": "يمكن تنفيذ الوثائق المعتمدة قبل الحصول على الموافقة الرسمية.",
  "kw": "before"
 },
 {
  "ch": 3,
  "p": 11,
  "q": "Exceptions to policies do not need to be authorized or recorded.",
  "a": false,
  "ar": "استثناءات السياسات لا تحتاج إلى تصريح أو تسجيل."
 },
 {
  "ch": 3,
  "p": 12,
  "q": "Regulations are optional suggestions made by external industry experts that an organization can ignore.",
  "a": false,
  "ar": "اللوائح اقتراحات اختيارية من خبراء خارجيين يمكن للمنظمة تجاهلها.",
  "kw": "optional · ignore"
 },
 {
  "ch": 3,
  "p": 12,
  "q": "A document's version number and effective date are unnecessary if the document has a clear title.",
  "a": false,
  "ar": "رقم إصدار الوثيقة وتاريخ سريانها غير ضروريين إذا كان للوثيقة عنوان واضح.",
  "kw": "unnecessary"
 },
 {
  "ch": 3,
  "p": 12,
  "q": "A guideline is a mandatory rule that must be followed under all circumstances.",
  "a": false,
  "ar": "الدليل الإرشادي قاعدة إلزامية يجب اتباعها في جميع الظروف."
 },
 {
  "ch": 3,
  "p": 12,
  "q": "Compliance means choosing which regulations to follow based on convenience.",
  "a": false,
  "ar": "الامتثال يعني اختيار اللوائح التي تتبعها حسب الملاءمة."
 },
 {
  "ch": 3,
  "p": 12,
  "q": "Implementation of a policy should begin before formal management approval is received.",
  "a": false,
  "ar": "يجب أن يبدأ تنفيذ السياسة قبل الحصول على موافقة الإدارة الرسمية.",
  "kw": "before"
 },
 {
  "ch": 4,
  "p": 12,
  "q": "Preventive controls are designed to find problems after they have already occurred.",
  "a": false,
  "ar": "الضوابط الوقائية صُممت لإيجاد المشاكل بعد أن تكون قد حدثت.",
  "kw": "after"
 },
 {
  "ch": 4,
  "p": 12,
  "q": "Once internal controls are established, they never need to be monitored or reviewed.",
  "a": false,
  "ar": "بمجرد إنشاء الضوابط الداخلية، لا تحتاج أبدًا إلى المراقبة أو المراجعة.",
  "kw": "never"
 },
 {
  "ch": 4,
  "p": 12,
  "q": "Preventive controls are designed to identify errors or fraud after they have occurred.",
  "a": false,
  "ar": "الضوابط الوقائية صُممت لاكتشاف الأخطاء أو الاحتيال بعد حدوثها.",
  "kw": "after"
 },
 {
  "ch": 4,
  "p": 12,
  "q": "Once internal controls are established, they do not require ongoing monitoring.",
  "a": false,
  "ar": "بمجرد إنشاء الضوابط الداخلية، لا تتطلب مراقبة مستمرة."
 },
 {
  "ch": 4,
  "p": 12,
  "q": "Detective controls try to stop a problem before it actually occurs.",
  "a": false,
  "ar": "الضوابط الكشفية تحاول إيقاف المشكلة قبل حدوثها فعلًا.",
  "kw": "before"
 },
 {
  "ch": 4,
  "p": 12,
  "q": "Internal controls can completely eliminate all risks and guarantee zero fraud.",
  "a": false,
  "ar": "يمكن للرقابة الداخلية إلغاء جميع المخاطر تمامًا وضمان عدم وجود احتيال.",
  "kw": "completely · zero"
 },
 {
  "ch": 4,
  "p": 12,
  "q": "An error is an intentional act of deception performed to secure unlawful gain.",
  "a": false,
  "ar": "الخطأ هو فعل خداع متعمد للحصول على مكسب غير قانوني."
 },
 {
  "ch": 5,
  "p": 12,
  "q": "Risk management is a one-time activity that does not require continuous monitoring.",
  "a": false,
  "ar": "إدارة المخاطر نشاط لمرة واحدة لا يتطلب مراقبة مستمرة.",
  "kw": "one-time"
 },
 {
  "ch": 5,
  "p": 12,
  "q": "Likelihood refers to the severity or possible effect of a risk event.",
  "a": false,
  "ar": "الاحتمالية تشير إلى شدة حدث الخطر أو تأثيره المحتمل.",
  "kw": "Likelihood (أول كلمة في الجملة)"
 },
 {
  "ch": 5,
  "p": 12,
  "q": "Likelihood is the potential impact or severity of a risk event.",
  "a": false,
  "ar": "الاحتمالية هي التأثير المحتمل أو شدة حدث الخطر.",
  "kw": "Likelihood (أول كلمة في الجملة)"
 },
 {
  "ch": 5,
  "p": 12,
  "q": "Mitigation refers to actions taken to increase the chance of a risk occurring.",
  "a": false,
  "ar": "التخفيف يشير إلى الإجراءات المتخذة لزيادة فرصة حدوث الخطر.",
  "kw": "Mitigation (أول كلمة في الجملة)"
 },
 {
  "ch": 5,
  "p": 12,
  "q": "Risk identification is the process of deciding which risks are acceptable.",
  "a": false,
  "ar": "تحديد المخاطر هو عملية تقرير أي المخاطر مقبولة."
 },
 {
  "ch": 1,
  "p": 13,
  "q": "Accountability means an individual or department is required to explain and accept responsibility for their decisions.",
  "a": true,
  "ar": "المساءلة تعني أن الفرد أو القسم ملزم بتوضيح قراراته وقبول مسؤوليتها."
 },
 {
  "ch": 1,
  "p": 13,
  "q": "Transparency refers to sharing information clearly, honestly, and openly with all stakeholders.",
  "a": true,
  "ar": "الشفافية تشير إلى مشاركة المعلومات بوضوح وصدق وبصراحة مع جميع أصحاب المصلحة."
 },
 {
  "ch": 1,
  "p": 13,
  "q": "An internal auditor must maintain independence and objectivity when performing audits.",
  "a": true,
  "ar": "يجب على المدقق الداخلي المحافظة على الاستقلالية والموضوعية عند تنفيذ التدقيق."
 },
 {
  "ch": 1,
  "p": 13,
  "q": "Controls are mechanisms implemented to manage risks and help the organization achieve its objectives.",
  "a": true,
  "ar": "الضوابط هي آليات تُطبق لإدارة المخاطر ومساعدة المنظمة على تحقيق أهدافها."
 },
 {
  "ch": 1,
  "p": 13,
  "q": "A stakeholder is any person or group that has an interest in or is affected by an organization's activities.",
  "a": true,
  "ar": "صاحب المصلحة هو أي شخص أو مجموعة لها مصلحة في أنشطة المنظمة أو تتأثر بها."
 },
 {
  "ch": 1,
  "p": 13,
  "q": "Governance explains who makes decisions and who is responsible for different tasks.",
  "a": true,
  "ar": "الحوكمة توضح من يتخذ القرارات ومن المسؤول عن المهام المختلفة."
 },
 {
  "ch": 1,
  "p": 13,
  "q": "Good governance includes responsibility, accountability, transparency, and compliance.",
  "a": true,
  "ar": "الحوكمة الجيدة تتضمن المسؤولية والمساءلة والشفافية والامتثال."
 },
 {
  "ch": 1,
  "p": 13,
  "q": "Internal audit examines work, controls, documents, and risks.",
  "a": true,
  "ar": "التدقيق الداخلي يفحص العمل والضوابط والوثائق والمخاطر."
 },
 {
  "ch": 1,
  "p": 13,
  "q": "Managers and auditors should review information fairly and protect confidential documents.",
  "a": true,
  "ar": "يجب على المديرين والمدققين مراجعة المعلومات بعدالة وحماية المستندات السرية."
 },
 {
  "ch": 1,
  "p": 13,
  "q": "Following approved policies and procedures helps the organization achieve its objectives.",
  "a": true,
  "ar": "اتباع السياسات والإجراءات المعتمدة يساعد المنظمة على تحقيق أهدافها."
 },
 {
  "ch": 2,
  "p": 13,
  "q": "Organizational structure defines the departments, positions, and reporting lines in a company.",
  "a": true,
  "ar": "الهيكل التنظيمي يحدد الأقسام والمناصب وخطوط التبعية في الشركة."
 },
 {
  "ch": 2,
  "p": 13,
  "q": "A committee is a formal group of people appointed to perform a specific function or make decisions.",
  "a": true,
  "ar": "اللجنة مجموعة رسمية من الأشخاص يتم تعيينهم لأداء وظيفة محددة أو اتخاذ القرارات."
 },
 {
  "ch": 2,
  "p": 13,
  "q": "Authority is the legal or official power to make decisions and enforce compliance.",
  "a": true,
  "ar": "السلطة هي القوة القانونية أو الرسمية لاتخاذ القرارات وفرض الامتثال."
 },
 {
  "ch": 2,
  "p": 13,
  "q": "A supervisor is an employee who oversees the work of others and provides guidance.",
  "a": true,
  "ar": "المشرف موظف يشرف على عمل الآخرين ويقدم التوجيه."
 },
 {
  "ch": 2,
  "p": 14,
  "q": "Coordination involves aligning activities across different departments to ensure smooth operations.",
  "a": true,
  "ar": "التنسيق يتضمن مواءمة الأنشطة عبر الأقسام المختلفة لضمان عمليات سلسة."
 },
 {
  "ch": 2,
  "p": 14,
  "q": "Clear reporting lines help employees understand who they report to and who oversees their work.",
  "a": true,
  "ar": "خطوط التبعية الواضحة تساعد الموظفين على فهم لمن يرفعون تقاريرهم ومن يشرف على عملهم."
 },
 {
  "ch": 2,
  "p": 14,
  "q": "A clear organizational structure shows departments, positions, reporting lines, and responsibilities.",
  "a": true,
  "ar": "الهيكل التنظيمي الواضح يظهر الأقسام والمناصب وخطوط التبعية والمسؤوليات."
 },
 {
  "ch": 2,
  "p": 14,
  "q": "Employees should understand their roles and communicate effectively with their supervisors.",
  "a": true,
  "ar": "يجب على الموظفين فهم أدوارهم والتواصل بفعالية مع مشرفيهم."
 },
 {
  "ch": 2,
  "p": 14,
  "q": "Managers are responsible for planning and controlling departmental work.",
  "a": true,
  "ar": "المديرون مسؤولون عن التخطيط والرقابة على عمل أقسامهم."
 },
 {
  "ch": 3,
  "p": 14,
  "q": "Regulations may come from external government authorities.",
  "a": true,
  "ar": "قد تأتي اللوائح من جهات حكومية خارجية."
 },
 {
  "ch": 3,
  "p": 14,
  "q": "Each approved document should display its version number and effective date.",
  "a": true,
  "ar": "يجب أن تعرض كل وثيقة معتمدة رقم الإصدار وتاريخ السريان."
 },
 {
  "ch": 3,
  "p": 14,
  "q": "A policy explains 'why' and 'what' an organization does, while a procedure explains 'how' to do it.",
  "a": true,
  "ar": "السياسة تشرح «لماذا» و«ماذا» تفعل المنظمة، بينما الإجراء يشرح «كيف» تفعله."
 },
 {
  "ch": 3,
  "p": 14,
  "q": "All corporate policies must be formally approved before they can be implemented.",
  "a": true,
  "ar": "يجب اعتماد جميع سياسات الشركة رسميًا قبل تنفيذها."
 },
 {
  "ch": 3,
  "p": 14,
  "q": "Exceptions to policies should be authorized, documented, and recorded.",
  "a": true,
  "ar": "يجب التصريح باستثناءات السياسات وتوثيقها وتسجيلها."
 },
 {
  "ch": 3,
  "p": 14,
  "q": "Reviewing and updating policies regularly helps ensure they remain relevant and compliant.",
  "a": true,
  "ar": "مراجعة وتحديث السياسات بانتظام يساعد على ضمان بقائها ملائمة ومتوافقة."
 },
 {
  "ch": 3,
  "p": 14,
  "q": "Standard Operating Procedures (SOPs) help organizations maintain consistency in their operations.",
  "a": true,
  "ar": "إجراءات التشغيل القياسية تساعد المنظمات على الحفاظ على الثبات في عملياتها."
 },
 {
  "ch": 4,
  "p": 14,
  "q": "Internal controls are implemented to safeguard assets like money, equipment, and information.",
  "a": true,
  "ar": "تُطبق الرقابة الداخلية لحماية الأصول مثل المال والمعدات والمعلومات."
 },
 {
  "ch": 4,
  "p": 14,
  "q": "Reconciliation is the process of comparing two different sets of information.",
  "a": true,
  "ar": "التسوية هي عملية مقارنة مجموعتين مختلفتين من المعلومات."
 },
 {
  "ch": 4,
  "p": 14,
  "q": "Separation of duties divides key tasks among multiple people to reduce the possibility of fraud.",
  "a": true,
  "ar": "فصل المهام يقسم المهام الرئيسية بين عدة أشخاص لتقليل احتمال الاحتيال."
 },
 {
  "ch": 4,
  "p": 14,
  "q": "Internal controls are designed to safeguard assets and ensure the reliability of financial records.",
  "a": true,
  "ar": "الرقابة الداخلية صُممت لحماية الأصول وضمان موثوقية السجلات المالية."
 },
 {
  "ch": 4,
  "p": 15,
  "q": "Separation of duties divides key transactions among multiple people to prevent fraud or error.",
  "a": true,
  "ar": "فصل المهام يقسم المعاملات الرئيسية بين عدة أشخاص لمنع الاحتيال أو الخطأ."
 },
 {
  "ch": 4,
  "p": 15,
  "q": "Reconciliation involves comparing two independent sets of records to ensure they match.",
  "a": true,
  "ar": "التسوية تتضمن مقارنة مجموعتين مستقلتين من السجلات للتأكد من تطابقهما."
 },
 {
  "ch": 4,
  "p": 15,
  "q": "Physical controls include security cameras, locked doors, and firewalls.",
  "a": true,
  "ar": "تشمل الضوابط المادية كاميرات المراقبة والأبواب المقفلة وجدران الحماية."
 },
 {
  "ch": 4,
  "p": 15,
  "q": "Access control restricts both physical and electronic access to sensitive systems and data.",
  "a": true,
  "ar": "رقابة الوصول تقيد الوصول المادي والإلكتروني إلى الأنظمة والبيانات الحساسة."
 },
 {
  "ch": 5,
  "p": 15,
  "q": "Late delivery, system failure, and financial errors are examples of risks.",
  "a": true,
  "ar": "التسليم المتأخر وتعطل النظام والأخطاء المالية أمثلة على المخاطر."
 },
 {
  "ch": 5,
  "p": 15,
  "q": "A risk register is used to record the risk, its cause, impact, control, and owner.",
  "a": true,
  "ar": "يُستخدم سجل المخاطر لتسجيل الخطر وسببه وتأثيره وضابطه ومالكه."
 },
 {
  "ch": 5,
  "p": 15,
  "q": "A contingency plan is a backup plan designed to prepare for emergencies.",
  "a": true,
  "ar": "خطة الطوارئ خطة احتياطية صُممت للاستعداد للحالات الطارئة."
 },
 {
  "ch": 5,
  "p": 15,
  "q": "Risk management involves identifying, analyzing, evaluating, treating, and monitoring risks.",
  "a": true,
  "ar": "إدارة المخاطر تتضمن تحديد المخاطر وتحليلها وتقييمها ومعالجتها ومراقبتها."
 },
 {
  "ch": 5,
  "p": 15,
  "q": "A risk register is a document used to record risks, their levels, and their owners.",
  "a": true,
  "ar": "سجل المخاطر مستند يُستخدم لتسجيل المخاطر ومستوياتها ومالكيها."
 },
 {
  "ch": 5,
  "p": 15,
  "q": "A contingency plan is a backup plan prepared for emergencies or unexpected events.",
  "a": true,
  "ar": "خطة الطوارئ خطة احتياطية مُعدة للطوارئ أو الأحداث غير المتوقعة."
 },
 {
  "ch": 5,
  "p": 15,
  "q": "An opportunity is a potential event that can result in a positive outcome for the organization.",
  "a": true,
  "ar": "الفرصة حدث محتمل يمكن أن يؤدي إلى نتيجة إيجابية للمنظمة."
 },
 {
  "ch": 5,
  "p": 15,
  "q": "The risk owner is the person responsible for managing and monitoring a specific risk.",
  "a": true,
  "ar": "مالك الخطر هو الشخص المسؤول عن إدارة ومراقبة خطر محدد."
 },
 {
  "ch": 5,
  "p": 15,
  "q": "Risk treatment can include avoiding, sharing, reducing, or accepting risk.",
  "a": true,
  "ar": "معالجة المخاطر قد تشمل تجنب الخطر أو مشاركته أو تقليله أو قبوله."
 },
 {
  "ch": 5,
  "p": 15,
  "q": "Risk level is determined by combining the likelihood of an event and its impact.",
  "a": true,
  "ar": "يُحدد مستوى الخطر بالجمع بين احتمالية الحدث وتأثيره."
 }
];
  S.tr = [
 {
  "ch": 1,
  "p": 16,
  "term": "Governance",
  "d": "الحوكمة"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Organization",
  "d": "المنظمة / المؤسسة"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Internal audit",
  "d": "التدقيق الداخلي"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Internal auditor",
  "d": "المدقق الداخلي"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Management",
  "d": "الإدارة"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Board of directors",
  "d": "مجلس الإدارة"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Responsibility",
  "d": "المسؤولية"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Accountability",
  "d": "المساءلة"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Transparency",
  "d": "الشفافية"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Policy",
  "d": "السياسة"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Procedure",
  "d": "الإجراء"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Control",
  "d": "الرقابة / الضابط الرقابي"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Risk",
  "d": "الخطر / المخاطرة"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Compliance",
  "d": "الامتثال"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Objective",
  "d": "الهدف"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Resource",
  "d": "المورد / الموارد"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Report",
  "d": "التقرير"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Evidence",
  "d": "الدليل / الإثبات"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Stakeholder",
  "d": "صاحب مصلحة / أصحاب المصلحة"
 },
 {
  "ch": 1,
  "p": 16,
  "term": "Improvement",
  "d": "التحسين / التطوير"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Organizational structure",
  "d": "الهيكل التنظيمي"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Department",
  "d": "القسم / الإدارة"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Role",
  "d": "الدور"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Position",
  "d": "المنصب / الوظيفة"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Authority",
  "d": "السلطة / الصلاحية"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Decision",
  "d": "القرار"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Leadership",
  "d": "القيادة"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Supervisor",
  "d": "المشرف"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Manager",
  "d": "المدير"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Employee",
  "d": "الموظف"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Committee",
  "d": "اللجنة"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Reporting line",
  "d": "خط التبعية (خطوط التبعية)"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Delegation",
  "d": "التفويض"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Coordination",
  "d": "التنسيق"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Communication",
  "d": "الاتصال / التواصل"
 },
 {
  "ch": 2,
  "p": 16,
  "term": "Teamwork",
  "d": "العمل الجماعي"
 },
 {
  "ch": 3,
  "p": 16,
  "term": "Regulation",
  "d": "اللائحة / اللوائح التنظيمية"
 },
 {
  "ch": 3,
  "p": 16,
  "term": "Rule",
  "d": "القاعدة"
 },
 {
  "ch": 3,
  "p": 16,
  "term": "Guideline",
  "d": "الدليل الإرشادي / الإرشادات"
 },
 {
  "ch": 3,
  "p": 16,
  "term": "Instruction",
  "d": "التعليمات"
 },
 {
  "ch": 3,
  "p": 16,
  "term": "Standard",
  "d": "المعيار"
 },
 {
  "ch": 3,
  "p": 16,
  "term": "Requirement",
  "d": "المتطلب / المتطلبات"
 },
 {
  "ch": 3,
  "p": 16,
  "term": "Approval",
  "d": "الموافقة / الاعتماد"
 },
 {
  "ch": 3,
  "p": 16,
  "term": "Update",
  "d": "التحديث"
 },
 {
  "ch": 3,
  "p": 16,
  "term": "Revision",
  "d": "التنقيح / التعديل"
 },
 {
  "ch": 3,
  "p": 16,
  "term": "Exception",
  "d": "الاستثناء"
 },
 {
  "ch": 3,
  "p": 16,
  "term": "Record",
  "d": "السجل"
 },
 {
  "ch": 3,
  "p": 16,
  "term": "Document",
  "d": "المستند / الوثيقة"
 },
 {
  "ch": 3,
  "p": 16,
  "term": "Version",
  "d": "النسخة / الإصدار"
 },
 {
  "ch": 3,
  "p": 16,
  "term": "Effective date",
  "d": "تاريخ النفاذ / تاريخ السريان"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Internal control",
  "d": "الرقابة الداخلية"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Control activity",
  "d": "نشاط الرقابة / الأنشطة الرقابية"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Preventive control",
  "d": "الرقابة الوقائية"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Detective control",
  "d": "الرقابة الكشفية"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Corrective control",
  "d": "الرقابة التصحيحية"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Authorization",
  "d": "التفويض / الترخيص"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Verification",
  "d": "التحقق / التأكيد"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Separation of duties",
  "d": "الفصل بين الواجبات / فصل المهام"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Access control",
  "d": "الرقابة على الوصول / التحكم في الدخول"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Physical control",
  "d": "الرقابة المادية / الرقابة الفعلية"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Reconciliation",
  "d": "التسوية / المطابقة"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Review",
  "d": "المراجعة"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Monitoring",
  "d": "الرصد / المراقبة"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Safeguard",
  "d": "الحماية / وقاية"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Asset",
  "d": "الأصل / الأصول"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Fraud",
  "d": "الاحتيال"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Error",
  "d": "الخطأ"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Accuracy",
  "d": "الدقة"
 },
 {
  "ch": 4,
  "p": 16,
  "term": "Reliability",
  "d": "الموثوقية"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Risk management",
  "d": "إدارة المخاطر"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Risk assessment",
  "d": "تقييم المخاطر"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Risk identification",
  "d": "تحديد المخاطر"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Risk analysis",
  "d": "تحليل المخاطر"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Risk evaluation",
  "d": "تقييم المخاطر / تقدير المخاطر"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Risk treatment",
  "d": "معالجة المخاطر"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Risk register",
  "d": "سجل المخاطر"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Likelihood",
  "d": "الاحتمالية / احتمال الحدوث"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Impact",
  "d": "الأثر / التأثير"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Consequence",
  "d": "النتيجة / العواقب"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Cause",
  "d": "السبب"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Event",
  "d": "الحدث"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Threat",
  "d": "التهديد"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Opportunity",
  "d": "الفرصة"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Risk level",
  "d": "مستوى الخطر"
 },
 {
  "ch": 5,
  "p": 16,
  "term": "Risk owner",
  "d": "مالك الخطر"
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
  "ch": 3,
  "p": 7,
  "term": "Policy",
  "d": "A formal, high-level statement of principles, rules, and direction established by leadership."
 },
 {
  "ch": 3,
  "p": 7,
  "term": "Procedure",
  "d": "A series of established, specific steps or actions required to complete a particular process or task."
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
  "p": 25,
  "term": "Authorization",
  "d": "The official permission or power granted to an individual to perform a specific action or access resources."
 },
 {
  "ch": 4,
  "p": 34,
  "term": "Verification",
  "d": "The act of checking and confirming that an activity or transaction is accurate and authorized."
 },
 {
  "ch": 4,
  "p": 25,
  "term": "Approval",
  "d": "The formal act of agreeing to or accepting a document, decision, or action."
 },
 {
  "ch": 5,
  "p": 7,
  "term": "Risk",
  "d": "The possibility of an event or action occurring that will adversely affect an organization's objectives."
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
 }
];
  S.passages = null;
})(window.SUBJECT);
