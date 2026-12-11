/* Summary Slides.pdf. Each lesson has a bilingual definition and a short practical explanation. */
(() => {
 const courseId = 'digital-transformation';
 const sourceDocument = {
  id: 'dt-summary', title: 'ملخص التحول الرقمي', en: 'Digital Transformation Summary',
  href: 'docs/digital-transformation/summary-slides.pdf', pages: 102,
  originalName: 'Summary Slides.pdf', kind: 'lecture', format: 'PDF',
  chapterPages: {3: 1, 4: 25, 5: 48, 6: 69}
 };
 const lessons = [];
 const questions = [];

 function addLesson(key, ch, [from, to], [title, en], [definitionAr, definitionEn], [text, explanationEn], [prompt, promptEn], choices) {
  const id = `dt-${key}`;
  const source = {documentId: sourceDocument.id, href: sourceDocument.href, from, to};
  const sourcePages = Array.from({length: to - from + 1}, (_, i) => from + i);
  lessons.push({
   id, ch, title, en, source, sourcePages,
   definitionAr, definitionEn,
   readingBlocks: [
    {type: 'heading', text: 'شرح مبسّط', en: 'Simple explanation'},
    {type: 'paragraph', text, en: explanationEn}
   ]
  });

  // The first authored choice is correct. Rotate its display position across the bank.
  const correct = questions.length % choices.length;
  const ordered = choices.map((_, i) => choices[(i - correct + choices.length) % choices.length]);
  questions.push({
   id: `${id}-q`, lessonId: id, ch, type: 'mcq', prompt, promptEn, correct, source, sourcePages,
   options: ordered.map(([ar]) => ar), optionsEn: ordered.map(([, en]) => en),
   explain: definitionAr, explainEn: definitionEn
  });
 }

 // Module 3: what makes digital transformation possible.
 addLesson('diverse-data', 3, [7, 10],
  ['جمع بيانات متنوعة', 'Diverse Data Collection'],
  ['دمج بيانات التطبيقات وحساسات إنترنت الأشياء (IoT) والسوق والوثائق المرقمنة يعطي صورة أوسع عن العمل. تفيد هذه الصورة في التحليل والأتمتة والقرارات.',
   'Combining data from apps, Internet of Things (IoT) sensors, market sources, and digitized records gives a fuller view for analysis, automation, and decisions.'],
  ['كل مصدر يجاوب عن سؤال مختلف. في المتجر، الطلبات تقول وش انباع، وحساس الحرارة يقول هل ظروف التخزين مناسبة.',
   'Each source answers a different question. In a store, orders show what sold, while a temperature sensor shows whether storage conditions are suitable.'],
  ['وش الفائدة من تنويع مصادر البيانات؟', 'Why collect data from diverse sources?'],
  [['تكوين صورة أشمل للتحليل', 'Build a fuller picture for analysis'], ['الاستغناء عن فحص الجودة', 'Eliminate quality checks'], ['زيادة تكرار البيانات فقط', 'Only duplicate existing data'], ['حصر العمل في التقارير اليدوية', 'Limit work to manual reports']]);

 addLesson('data-science', 3, [11, 13],
  ['علم البيانات الحديث', 'Contemporary Data Science'],
  ['علم البيانات يرتب السجلات وينقّيها ويبحث عن أنماط فيها. النتيجة معلومة تساعد على فهم ما حدث أو تقدير ما قد يحدث.',
   'Data science organizes and filters records to find patterns. Those patterns help explain what happened or estimate what might happen next.'],
  ['السجل الواحد يعطيك حالة، وتحليل سجلات كثيرة يكشف وش يتكرر. مثلًا، نمط متكرر في سجلات المرضى يساعد الطبيب في تقييم حالة مشابهة.',
   'One record tells you about one case. Looking across many patient records can reveal a recurring pattern that helps a doctor assess a similar case.'],
  ['وش اللي يحوّل السجلات الخام إلى معلومة مفيدة؟', 'What turns raw records into useful insights?'],
  [['تنظيمها وتنقيتها وتحليلها', 'Organizing, filtering, and analyzing them'], ['زيادة حجمها وحده', 'Increasing their volume alone'], ['قفلها ضد التعديل', 'Locking them against changes'], ['عرضها عبر قنوات أكثر', 'Displaying them through more channels']]);

 addLesson('advanced-automation', 3, [14, 15],
  ['الأتمتة المتقدمة', 'Sophisticated Automation'],
  ['أتمتة العمليات البرمجية (RPA) تستخدم برامج تنفذ مهام متكررة. وتسمى أتمتة ذكية عندما يعتمد تصرف البوت على نتائج تحليل البيانات.',
   'Robotic process automation (RPA) uses software bots to carry out repetitive work. Feeding analytical results into a bot’s actions enables intelligent automation.'],
  ['إذا كان الموظف يكرر نفس الخطوات، يقدر البوت يتولاها. يرسل الطلبات للمستودع آليًا، ويقدر يقدم طلبًا على غيره إذا أشار التحليل لاحتمال تأخّره.',
   'A bot can take over repeated steps such as forwarding orders. It can also prioritize an order if analysis shows it is likely to be late.'],
  ['أي وصف ينطبق على RPA؟', 'Which statement describes RPA?'],
  [['بوت ينفذ مهامًا متكررة', 'A software bot performs repetitive tasks'], ['حساس يرسل قراءة', 'A sensor transmits a reading'], ['مخزن يحمي السجلات من التعديل', 'A repository prevents record edits'], ['سحابة تزيد قدرة المعالجة', 'A cloud adds processing capacity']]);

 addLesson('autonomous-decisions', 3, [16, 17],
  ['اتخاذ القرار الذاتي', 'Autonomous Decision-Making'],
  ['النظام قد يستخدم الذكاء الاصطناعي لتحليل الحالة واختيار تصرف ضمن صلاحياته. ويمكنه الاستفادة من نتائج قراراته السابقة لتحسين اختياراته.',
   'A system can use artificial intelligence (AI) to assess a situation and choose an action within its authority. Outcomes from earlier decisions can help improve future choices.'],
  ['الفكرة أن النظام يختار وش يسوي بالمعلومة. إذا عرف أن الطريق مزدحم واختار مسارًا ثانيًا للشاحنة، فالاختيار نفسه هو القرار.',
   'The system chooses what to do with the information. If it detects traffic and picks a different route for the truck, the route choice is the decision.'],
  ['متى يكون النظام اتخذ قرارًا بنفسه؟', 'When has the system made a decision itself?'],
  [['عندما يختار المسار بناءً على البيانات', 'When it chooses a route based on the data'], ['عندما يحفظ مسارًا اختاره المدير', 'When it saves a route chosen by a manager'], ['عندما يعرض القراءات فقط', 'When it only displays readings'], ['عندما ينقل ملفًا للموظف', 'When it forwards a file to an employee']]);

 addLesson('cloud-resources', 3, [18, 20],
  ['موارد السحابة', 'Cloud Resources'],
  ['السحابة تجمع موارد مشتركة للمعالجة. التوسع الديناميكي يغيّر السعة مع الطلب، والتعافي يعيد الخدمة بعد العطل، والتجهيز السريع يضيف الموارد وقت الحاجة.',
   'Cloud infrastructure pools computing resources. Dynamic scaling adjusts capacity to demand, resilience restores service after failures, and rapid provisioning supplies resources when needed.'],
  ['وقت العروض يقدر المتجر يستعين بموارد سحابية إضافية ويخفّضها بعد انتهاء الضغط. إذا كان الدفع حسب الاستخدام، يدفع على قد الموارد اللي استخدمها.',
   'During a sale, a store can add cloud resources and release them when traffic eases. With usage-based pricing, it pays for the resources it used.'],
  ['وش اسم زيادة السعة تلقائيًا عند ارتفاع الاستخدام؟', 'What is automatic capacity adjustment as usage rises called?'],
  [['التوسع الديناميكي', 'Dynamic scaling'], ['التعافي من الأعطال', 'Resilience'], ['التخزين غير القابل للتعديل', 'Immutable storage'], ['الرقمنة', 'Digitization']]);

 addLesson('immutable-storage', 3, [21, 22],
  ['التخزين غير القابل للتعديل', 'Immutable Data Storage'],
  ['يحفظ هذا التخزين السجلات من التعديل أو الحذف، فيبقى محتواها متاحًا للتحقق لاحقًا. يذكر الملف سلسلة الكتل (Blockchain) ويشير إلى صعوبة دمج بعض هذه المخازن.',
   'Immutable storage preserves records against edits or deletion so they can be checked later. The slides discuss blockchain and note that integrating such storage can be challenging.'],
  ['قيمة السجل إنك تقدر تعرف وش كان مكتوب وقتها. لما يرجع المدقق لعملية بيع، يلقى السجل المحفوظ كما أُودع يوم العملية.',
   'A record is useful when you can see what was recorded at the time. An auditor checking a sale can inspect the entry as it was originally stored.'],
  ['أي خاصية تساعد المدقق يتأكد أن السجل بقي كما أُودع؟', 'Which property lets an auditor check the record as originally deposited?'],
  [['منع التعديل والحذف', 'Protection against edits and deletion'], ['توسيع عدد القنوات', 'More access channels'], ['تخصيص تجربة العميل', 'Customer personalization'], ['الإدخال اليدوي', 'Manual data entry']]);

 addLesson('multiexperience', 3, [23, 24],
  ['تجربة متصلة عبر قنوات متعددة', 'Connected Multiexperience Access'],
  ['التجربة المتصلة تحفظ حالة المعاملة بين قنوات الخدمة. تقدر القناة التالية تكمل العمل باستخدام المعلومات التي حفظتها القناة السابقة.',
   'A connected multiexperience preserves transaction state across channels. The next channel can continue using the information saved by the previous one.'],
  ['يتغير المكان اللي تستخدم فيه الخدمة وتبقى معلوماتك محفوظة. لو بدأت الطلب من الجوال، يقدر موظف الفرع يكمله من النقطة اللي وقفت عندها.',
   'The channel changes and your information carries over. If you start an order on your phone, a branch employee can pick up where you left off.'],
  ['وش اللي يخلي العميل يكمل نفس المعاملة من قناة ثانية؟', 'What lets a customer continue the same transaction on another channel?'],
  [['حفظ حالة المعاملة ومشاركتها بين القنوات', 'Preserving and sharing transaction state'], ['فتح معاملة جديدة في كل قناة', 'Starting a new transaction on each channel'], ['زيادة عدد القنوات فقط', 'Adding more channels alone'], ['إزالة بيانات الطلب', 'Removing order data']]);

 // Module 4: what an organization wants to achieve.
 addLesson('business-alignment', 4, [25, 31],
  ['مواءمة الأعمال', 'Business Alignment'],
  ['تتعاون الأقسام وفرق التقنية حول أهداف مشتركة. تُدمج الإجراءات المتفرقة أو يُعاد تصميمها، ويقيس الفريق نتيجة العمل كاملة بدل قياس أداء كل قسم بمعزل عن البقية.',
   'Business and IT teams coordinate around common goals. They combine or redesign fragmented workflows and measure the overall outcome alongside individual contributions.'],
  ['الأقسام ترتّب شغلها حول حاجة واحدة للعميل. إذا كانت ثلاثة أقسام تبيع ثلاثة منتجات، يقدرون يوحّدون الطلب عشان يشتريها العميل من حساب واحد.',
   'Departments organize their work around one customer need. Three teams selling different products can share an ordering process so the customer buys them through one account.'],
  ['وش الإجراء اللي يساعد على تفكيك الصوامع التنظيمية؟', 'Which action helps break down organizational silos?'],
  [['تعاون الأقسام على إجراءات وأهداف مشتركة', 'Coordinate departments around common workflows and goals'], ['عزل مؤشرات كل قسم عن رحلة العميل', 'Separate department metrics from the customer journey'], ['إنشاء حساب لكل منتج', 'Create a separate account for each product'], ['إبقاء مسارات الطلب منفصلة', 'Keep order workflows separate']]);

 addLesson('productivity', 4, [32, 34],
  ['الأتمتة والإنتاجية', 'Automation and Productivity'],
  ['الأتمتة توسّع قدرة المؤسسة على إنجاز المهام بسرعة وموثوقية. تقدر تجمع بيانات من أماكن بعيدة، وتشغّل أجهزة عن بعد، وتدعم أحجام عمل أكبر وخدمات جديدة.',
   'Automation increases how much work an organization can complete quickly and reliably. It can collect remote data, operate remote devices, and support higher workloads and new services.'],
  ['السرعة تجي من تقليل الانتظار بين المعلومة والتصرف. في المستودع، النظام يشغّل التبريد عند ارتفاع الحرارة بدل انتظار جولة الموظف.',
   'Productivity improves when less time passes between a signal and action. A warehouse system can turn on cooling when the temperature rises, without waiting for a staff round.'],
  ['وش الفائدة التشغيلية المباشرة للأتمتة؟', 'What is a direct operational benefit of automation?'],
  [['تنفيذ مهام أكثر بكفاءة أعلى', 'Handle more work with higher efficiency'], ['تحويل كل البيانات إلى طرف ثالث', 'Turn all data into third-party data'], ['ضمان نمو الحصة السوقية مباشرة', 'Guarantee immediate market-share growth'], ['إلغاء الحاجة لجودة البيانات', 'Remove the need for data quality']]);

 addLesson('decision-intelligence', 4, [35, 37],
  ['ذكاء البيانات وتحسين القرار', 'Data Intelligence and Better Decisions'],
  ['دمج البيانات المتفرقة يكشف علاقات ما تبان في تقارير منفصلة. تصل النتيجة بسرعة لمتخذ القرار، أو يستخدمها النظام لتنفيذ قرار آلي في الوقت الفعلي أو قريبًا منه.',
   'Combining separate data sources reveals relationships that isolated reports can miss. The result can reach a decision maker quickly or drive an automated decision in near real time.'],
  ['إذا قرأت التقارير مع بعض، تقدر تربط الأحداث. تقرير الشحن يبيّن التأخير، وتقرير الدعم يبيّن الشكاوى، ودمجهما يحدد المناطق اللي اجتمع فيها الاثنان.',
   'Reading the reports together connects events. Combining shipping delays with support complaints reveals where both occur.'],
  ['وش يميز التقرير المبني على بيانات مدمجة؟', 'What distinguishes a report based on combined data?'],
  [['يكشف العلاقات بين مصادر مختلفة', 'It reveals relationships across sources'], ['يعرض بيانات كل قسم بمعزل عن الآخر', 'It isolates data from each department'], ['يكتفي بمضاعفة عدد الملفات', 'It merely doubles the file count'], ['يحصر اتخاذ القرار في النظام الآلي', 'It requires every decision to be automated']]);

 addLesson('customer-experience', 4, [38, 40],
  ['تجربة العميل وثقته', 'Customer Experience and Confidence'],
  ['التركيز على العميل يعني تصميم الخدمة حول حاجته. سرعة الاستفادة وجودة الخدمة والتواصل المستمر تساعد على تعزيز ثقته وولائه.',
   'Customer-centric design builds the service around the customer’s needs. Faster time to value, better service, and continued communication can strengthen confidence and loyalty.'],
  ['جزء من التجربة الجيدة أن العميل يعرف وش صار وما يضطر يعيد كلامه. مثلًا، يشوف تحديث الطلب بنفسه، والدعم يفتح سجل الطلب إذا احتاج مساعدة.',
   'A good experience keeps the customer informed and saves them from repeating details. They can see order updates, and support can open the order history if needed.'],
  ['وش يعني الوقت حتى الاستفادة (Time-to-Value) للعميل؟', 'What does time to value mean for a customer?'],
  [['المدة حتى يستفيد فعليًا من الخدمة', 'The time until the customer benefits from the service'], ['عدد القنوات المتاحة', 'The number of available channels'], ['مدة تدريب النموذج', 'The time spent training a model'], ['المدة اللازمة لتخزين السجل', 'The time required to store a record']]);

 addLesson('agility', 4, [41, 43],
  ['المرونة التنظيمية', 'Organizational Agility'],
  ['المرونة التنظيمية هي سرعة تعديل العمل عند تغير الظروف. ترابط الإجراءات والأنظمة يساعد المؤسسة على التكيف مع المنافسة أو اللوائح أو نتائج التحليل بأثر أقل على العمليات.',
   'Organizational agility is the ability to adjust operations quickly. Aligned workflows and systems help an organization respond to competition, regulations, or new insights with less disruption.'],
  ['تظهر المرونة لما يتغير شرط وتقدر تعدّل شغلك بسرعة. لو تغيرت متطلبات تخزين الأغذية والملصقات، تحدّث الشركة العمليات المتأثرة وتكمل بقية شغلها.',
   'Agility shows up when a requirement changes and work can adapt quickly. If food storage and labeling rules change, the company can update those operations while the rest continues.'],
  ['أي نتيجة تدل مباشرة على المرونة التنظيمية؟', 'Which result directly indicates organizational agility?'],
  [['تعديل العمليات بسرعة عند تغير المتطلبات', 'Rapidly adjusting operations when requirements change'], ['زيادة حجم التخزين فقط', 'Increasing storage alone'], ['تسجيل عدد العملاء الحاليين', 'Recording the number of current customers'], ['حفظ السجل دون تعديل', 'Preserving a record against edits']]);

 addLesson('market-growth', 4, [44, 47],
  ['النمو في السوق', 'Market Growth'],
  ['التحول الرقمي قد يوسّع الوصول للعملاء، ويدعم منتجات جديدة، ويشجّع العميل على العودة. وتساعد كفاءة التشغيل على التوسع بتكلفة أقل.',
   'Digital transformation can broaden customer reach, support new offerings, and encourage repeat visits. Efficient operations can make expansion less costly.'],
  ['في رسم الملف، تطوّر الشركة خدماتها وتضيف عروضًا عشان ترفع حصتها من ٢٥٪ إلى ٢٨٪. كذا تكون أخذت ثلاث نقاط مئوية إضافية من السوق.',
   'In the slide, a company improves services and adds offerings to raise its share from 25% to 28%. It gains three percentage points of the market.'],
  ['أي هدف يقيس النمو في السوق مباشرة؟', 'Which target directly measures market growth?'],
  [['رفع الحصة السوقية', 'Increasing market share'], ['تجهيز الخوادم بسرعة', 'Provisioning servers quickly'], ['مراجعة مصدر القراءات', 'Checking where readings came from'], ['حفظ حالة المعاملة', 'Preserving transaction state']]);

 // Module 5: what can make transformation fail.
 addLesson('quality-and-bias', 5, [51, 53],
  ['جودة البيانات والتحيّز', 'Data Quality and Bias'],
  ['الجودة تتعلق بصحة البيانات واكتمالها. والتحيز يحصل لما تمثّل البيانات بعض الحالات أو الفئات أكثر من اللازم، فيطلع التحليل مائلًا وقد يقود لقرارات خاطئة.',
   'Data quality concerns accuracy and completeness. Bias occurs when some cases or groups are overrepresented, skewing analysis and potentially leading to bad decisions.'],
  ['اسأل نفسك هل الرقم صحيح وهل يمثل اللي تقيسه. تكرار الطلب يخرب الدقة، واستخدام طلبات فرع واحد للحكم على كل الفروع يسبب تحيزًا.',
   'Ask whether the data is accurate and representative. Duplicate orders hurt accuracy, while using one branch to judge all branches introduces bias.'],
  ['بيانات صحيحة عن فئة واحدة استُخدمت لتعميم نتيجة على الجميع. وش المشكلة؟', 'Accurate data about one group is used to generalize to everyone. What is the problem?'],
  [['تحيز في التمثيل', 'Representation bias'], ['توسع ديناميكي', 'Dynamic scaling'], ['تخزين ثابت', 'Immutable storage'], ['إدخال يدوي', 'Manual data entry']]);

 addLesson('data-security', 5, [54, 55],
  ['البيانات المعرّضة للخطر', 'Vulnerable Digital Data'],
  ['زيادة البيانات والخدمات المتصلة توسّع فرص الوصول أو التعديل بلا إذن. تحتاج الأنظمة إلى ضوابط أمنية، وقد تُحفظ بعض السجلات المهمة في مخازن غير قابلة للتعديل.',
   'More data and connected services create more opportunities for unauthorized access or changes. Systems need security controls, and selected critical records may use immutable storage.'],
  ['كل نظام متصل يضيف مكانًا يحتاج ضبط الوصول. لما يربط المتجر الموقع بالمخزون، يحتاج يحدد مين يقدر يشوف سجلات المخزون أو يغيّرها.',
   'Each connection adds an access path to control. When a store links its website to inventory, it needs to decide who can read or change stock records.'],
  ['ليش قد يزيد خطر الوصول غير المصرح به بعد التحول؟', 'Why can unauthorized access risk rise after transformation?'],
  [['لأن البيانات ونقاط الوصول المتصلة تزيد', 'Because data and connected access points increase'], ['لأن كل البيانات تتحول لورق', 'Because all data turns into paper records'], ['لأن الصلاحيات تصبح تلقائيًا أقوى', 'Because permissions automatically get stronger'], ['لأن كل البيانات تصبح غير قابلة للتعديل', 'Because all data becomes immutable']]);

 addLesson('digital-culture', 5, [56, 60],
  ['مقاومة الثقافة الرقمية', 'Resistance to Digital Culture'],
  ['تغيير المهام والصلاحيات وطريقة التعاون قد يسبب قلقًا ومقاومة. التدخل المبكر وتدريب الموظفين على الأدوار الجديدة يساعدان على تقبّل التغيير.',
   'Changes to tasks, authority, and collaboration can cause concern and resistance. Early support and training for new roles help employees adapt.'],
  ['القلق طبيعي إذا تغيّر دور الموظف وصار مجهول. لما يتولى البوت إدخال الطلبات، تدريب الموظف على حل الحالات الخاصة يوضح له دوره الجديد.',
   'An unclear role can make change worrying. If a bot takes over order entry, training the employee to handle unusual orders gives them a clear role.'],
  ['أي تصرف يخفف مقاومة الموظفين لما تتغير مهامهم؟', 'Which action helps reduce resistance when jobs change?'],
  [['دعمهم مبكرًا وتدريبهم على الأدوار الجديدة', 'Support them early and train them for new roles'], ['إخفاء أثر التغيير عليهم', 'Hide how the change affects them'], ['تجاهل مخاوفهم حول الصلاحيات', 'Ignore concerns about authority'], ['تأجيل التواصل إلى ما بعد الإطلاق', 'Delay communication until after rollout']]);

 addLesson('over-automation', 5, [61, 64],
  ['الإفراط في الأتمتة', 'Over-Automation'],
  ['الأتمتة تحتاج بيانات موثوقة وإجراءات جاهزة. إذا كانت البيانات ضعيفة أو العمل نفسه فيه خلل، يمكن تأجيل الأتمتة أو إبقاء الإنسان في جزء من العملية.',
   'Automation depends on reliable data and well-prepared workflows. Weak data or a flawed process can justify delaying automation or retaining human involvement.'],
  ['تسريع خطوة فيها أخطاء يسرّع انتقالها للنتيجة. إذا كانت أتمتة إدخال الفواتير تطلع أرقامًا غلط، يقدر الموظف يراجعها بعد الرقمنة قبل اعتماد التقرير.',
   'Speeding up a flawed step passes its errors along faster. If automated invoice entry produces wrong figures, an employee can review the digitized invoices before approving the report.'],
  ['إذا كان مسار العمل فيه خلل، وش الأنسب قبل أتمتته بالكامل؟', 'If a workflow is flawed, what should happen before full automation?'],
  [['إصلاح المسار والتحقق من جاهزية البيانات', 'Fix the workflow and verify data readiness'], ['تسريع تنفيذ المسار كما هو', 'Run the same workflow faster'], ['منع الموظفين من مراجعة النتائج', 'Prevent employees from reviewing outcomes'], ['إخفاء اختلاف النتائج', 'Hide discrepancies in the results']]);

 addLesson('governance', 5, [65, 67],
  ['حوكمة التحول', 'Transformation Governance'],
  ['الحوكمة تحدد مسؤولية القرارات ومتابعة التغييرات. فريق مشترك من الأعمال وتقنية المعلومات ينسّق المشاريع ويراجع توافقها مع أهداف المؤسسة.',
   'Governance assigns decision responsibility and oversees changes. A joint business and IT team coordinates projects and checks alignment with organizational goals.'],
  ['إذا مسّ التغيير أكثر من فريق، لازم يكون واضح مين يقرّه ومين يتابعه. تحديث نظام المبيعات قد يغيّر أرقام المخزون، فينسّق فريق الحوكمة بين القسمين.',
   'When a change affects several teams, someone needs to approve and track it. Updating sales software can change inventory figures, so governance coordinates the two teams.'],
  ['من الأنسب لتنسيق حوكمة تحول يشمل عدة أقسام؟', 'Who is best placed to govern a transformation across departments?'],
  [['فريق يجمع الأعمال وتقنية المعلومات', 'A joint business and IT team'], ['كل قسم يغيّر نظامه بمعزل عن البقية', 'Each department working independently'], ['مزوّد بيانات دون إشراف داخلي', 'A data provider without internal oversight'], ['بوت يحدد كل الأهداف دون مراجعة', 'A bot setting every goal without review']]);

 // Module 6: data origins and sources.
 addLesson('data-origins', 6, [71, 78],
  ['أصل البيانات', 'Data Origins'],
  ['أصل البيانات يوضح علاقتها بالمؤسسة. بيانات المؤسسة تنتج داخلها وتديرها، وبيانات الطرف الثالث تأتي من خارجها وقد تكون مفتوحة أو مشتراة. دمجها يوسّع ما تقدر المؤسسة تفهمه.',
   'Data origin describes its relationship to the organization. Corporate data is produced and managed internally. Third-party data comes from outside and can be open or purchased. Combining both broadens what the organization can learn.'],
  ['لتعرف أصل البيانات، اسأل مين أنتجها. طلبات عملاء المتجر جُمعت داخله، ودراسة عن عملاء محتملين اشتراها من جهة خارجية.',
   'To identify the origin, ask who produced the data. A store collects its own orders internally and buys a study of potential customers from outside.'],
  ['أي وصف ينطبق على دراسة سوق اشتراها المتجر من جهة خارجية؟', 'How do you classify a market study purchased from an outside provider?'],
  [['بيانات طرف ثالث', 'Third-party data'], ['بيانات تشغيل أنتجها المتجر', 'Operations data produced by the store'], ['بيانات داخلية بحكم شرائها', 'Internally produced data because it was purchased'], ['بيانات حساسات بالضرورة', 'Necessarily sensor data']]);

 addLesson('operations-data', 6, [77, 80],
  ['بيانات التشغيل', 'Operations Data'],
  ['تصف بيانات التشغيل كيف تشتغل المؤسسة، من أداء الفرق والميزانيات إلى الإنتاج والمبيعات وقياسات الأجهزة. تساعد في متابعة الأداء والاستعداد لتغيّر الطلب.',
   'Operations data describes how the organization runs, from team performance and budgets to production, sales, and sensor readings. It helps track performance and prepare for changes in demand.'],
  ['هذه البيانات توريك وش يصير داخل الشغل. في المصنع، مقارنة عدد القطع المنتجة بأوقات توقف الآلات تساعدك تعرف وين يتأخر الإنتاج.',
   'This data shows what happens inside an operation. A factory can compare output counts with machine downtime to see where production slows.'],
  ['سجلات ميزانية الأقسام وأداء الإنتاج من أي مصدر؟', 'What source category covers department budgets and production performance?'],
  [['بيانات التشغيل', 'Operations data'], ['بيانات التواصل الاجتماعي', 'Social media data'], ['بيانات القطاع العام دائمًا', 'Always public-sector data'], ['ملفات جلسات العملاء', 'Customer session profiles']]);

 addLesson('customer-data', 6, [77, 83],
  ['بيانات العملاء', 'Customer Data'],
  ['تراكم تفاعلات العميل يكشف تفضيلاته وطريقة تصفحه وإنفاقه واستجابته للعروض وتواصله. يستخدم النظام هذه الصورة لتخصيص الخدمة وتحديثها مع تغيّر السلوك.',
   'Accumulated interactions reveal preferences, browsing sessions, spending, offer responses, and communication. The system uses that profile to personalize service and adapt as behavior changes.'],
  ['توقّع اهتمام العميل يساعد المتجر يختار العرض. في ص ٨٢، احتمال شراء «أ» و«ب» ٧٨٪ والاهتمام بـ«ج» ٥٧٪، فيعرض النظام خصم ٢٠٪ على «ج» معهما.',
   'Predicted interest helps the store choose an offer. On page 82, a 78% chance of buying A and B and 57% interest in C leads to a 20% bundle discount on C.'],
  ['أي ملف يوضح استجابة العميل للتخفيضات والتوصيات؟', 'Which profile describes how a customer responds to discounts and recommendations?'],
  [['ملف العلاقة مع العميل', 'Relationship profile'], ['ملف مدة جلسة التصفح', 'Session profile'], ['ميزانية الأقسام', 'Department budget'], ['ملف طبي عام', 'Public health record']]);

 addLesson('social-media-data', 6, [84, 85],
  ['بيانات التواصل الاجتماعي', 'Social Media Data'],
  ['تحليل محتوى المنصات وتفاعلاتها يساعد المؤسسة على فهم الاهتمامات ومتابعة رسائل المنافسين وتقييم الإعلانات. التصفية مهمة حتى ترتبط النتائج بهدف العمل.',
   'Analyzing posts and interactions can help identify interests, track competitor messaging, and assess advertising. Filtering keeps the insights relevant to the business goal.'],
  ['ردود الناس تعطيك فكرة عمّا يهمهم. مثلًا، يقارن متجر تفاعل الناس مع صور المنتج وتفاعلهم مع مقطع يوضح طريقة استخدامه.',
   'Reactions give you a sense of what people care about. A store can compare engagement with product photos and with a video showing how to use it.'],
  ['أي مدخل يناسب تحليل استجابة الجمهور لحملة على منصة اجتماعية؟', 'Which input helps analyze response to a social media campaign?'],
  [['التعليقات والتفاعلات مع الحملة', 'Comments and engagement on the campaign'], ['سعة الخوادم', 'Server capacity'], ['عدد سجلات المحاسبة', 'The number of accounting records'], ['قياسات الآلات فقط', 'Machine readings alone']]);

 addLesson('public-sector-data', 6, [86, 87],
  ['بيانات القطاع العام', 'Public Sector Data'],
  ['تنشر جهات حكومية بيانات مثل السكان والمرور والطاقة والبيئة. تدعم الشفافية والمشاركة والاستثمار، وقد تكون متاحة بترخيص مفتوح أو بمقابل.',
   'Government bodies publish data such as population, traffic, energy, and environmental statistics. These can support transparency, participation, and investment, and may be openly licensed or available for a fee.'],
  ['جهة خارج شركتك ممكن توفر معلومة تحتاجها. شركة توصيل تستخدم إحصاءات المرور المنشورة من جهة حكومية لتقدير الوقت بين الأحياء.',
   'An organization outside your company may publish data you need. A delivery company can use government traffic statistics to estimate travel times between neighborhoods.'],
  ['أي مصدر يُعد من القطاع العام؟', 'Which source is public-sector data?'],
  [['إحصاءات سكانية نشرتها جهة حكومية', 'Population statistics published by a government agency'], ['طلبات العملاء في متجر خاص', 'Customer orders from a private store'], ['سجل آلات مصنع خاص', 'Machine logs from a private factory'], ['تعليقات حملة شركة على منصة اجتماعية', 'Comments on a company’s social campaign']]);

 addLesson('private-sector-data', 6, [88, 88],
  ['بيانات القطاع الخاص', 'Private Sector Data'],
  ['تنشر الشركات والجمعيات المهنية معلومات عن قطاعاتها. أحيانًا تكون البيانات مفتوحة للجميع، وأحيانًا يكون الوصول مخصصًا لأعضاء القطاع.',
   'Businesses and industry associations publish information about their industries. Some datasets are open to everyone, while others are restricted to members.'],
  ['البيانات أحيانًا يشاركها أهل القطاع مع بعض. جمعية لشركات النقل ممكن تنشر متوسط تكاليف الشحن وتخلي التفاصيل للأعضاء.',
   'Industry members sometimes share information with one another. A transport association might publish average freight costs and reserve the details for members.'],
  ['أي وصف يميز بيانات القطاع الخاص في الملف؟', 'What distinguishes private-sector data in the slides?'],
  [['تنشرها شركات أو جمعيات مرتبطة بالقطاع', 'Businesses or industry associations publish it'], ['تنشرها الجهات الحكومية فقط', 'Only government agencies publish it'], ['تُجمع بالحساسات دائمًا', 'It is always collected by sensors'], ['تُستخدم لتدريب النماذج فقط', 'It is only used to train models']]);

 // Module 6: how the data is collected.
 addLesson('manual-entry', 6, [89, 90],
  ['الإدخال اليدوي', 'Manual Data Entry'],
  ['الإدخال اليدوي يحصل لما يكتب شخص البيانات في النظام. قد يكون الشخص موظفًا داخل المؤسسة أو مستخدمًا من خارجها.',
   'Manual entry happens when a person enters data into the system. The person can be an employee or an outside user.'],
  ['المهم مين عبّى الحقل. إذا كتب العميل عنوانه في نموذج الطلب بيده، هذا إدخال يدوي حتى لو حفظه النظام تلقائيًا.',
   'Look at who filled in the field. A customer typing an address is manual entry even if the system saves it automatically.'],
  ['وش الشرط اللي يحدد أن الإدخال يدوي؟', 'What makes data entry manual?'],
  [['إنسان يدخل البيانات مباشرة', 'A person directly enters the data'], ['البيانات تكون داخلية دائمًا', 'The data is always internal'], ['البيانات تصل من حساس', 'The data arrives from a sensor'], ['البيانات تُرسل على دفعات', 'The data arrives in batches']]);

 addLesson('automated-entry', 6, [91, 91],
  ['الجمع والإدخال الآلي', 'Automated Collection and Entry'],
  ['ينقل البوت البيانات أو يدخلها آليًا من مصدر أو أكثر. هذا يقلل العمل اليدوي في مهام الإدخال المتكررة.',
   'A software bot collects or enters data automatically from one or more sources. This reduces manual effort on repeated entry tasks.'],
  ['البرنامج يتولى خطوة نقل البيانات. مثلًا، يقرأ أرقام الطلبات من جدول ويعبّي حقولها في نظام الطلبات تلقائيًا.',
   'The software handles the transfer step. For example, it reads order numbers from a spreadsheet and fills the corresponding fields automatically.'],
  ['برنامج ينقل قيم نموذج إلى نظام آخر تلقائيًا. وش الطريقة؟', 'A program automatically copies form values into another system. Which method is this?'],
  [['الإدخال الآلي', 'Automated data entry'], ['الإدخال اليدوي', 'Manual data entry'], ['تدريب نموذج', 'Model training'], ['حفظ سجل تاريخي', 'Historical record keeping']]);

 addLesson('telemetry', 6, [92, 93],
  ['التقاط القياسات عن بُعد', 'Telemetry Data Capture'],
  ['القياس عن بُعد يسجّل قراءات من مكان بعيد ويرسلها للنظام للمعالجة أو الحفظ. الحساسات هي أداة الالتقاط في هذا النوع من الجمع.',
   'Telemetry captures readings at a remote location and transmits them for processing or storage. Sensors provide the measurements.'],
  ['تقدر تعرف حالة الجهاز وأنت بعيد عنه. مثلًا، جهاز إنذار يرسل قراءة بطارية منخفضة، فتعرف الشركة أنه يحتاج فنيًا قبل ما يتوقف.',
   'You can learn how a device is doing from a distance. When an alarm sends a low battery reading, the company can send a technician before it stops.'],
  ['حساس بعيد يرسل قراءته للنظام. وش اسم جمع البيانات هنا؟', 'A remote sensor sends its reading to the system. What is this collection method?'],
  [['القياس عن بُعد', 'Telemetry data capture'], ['الرقمنة بالمسح الضوئي', 'Digitization by scanning'], ['الإدخال اليدوي', 'Manual data entry'], ['إعداد التقارير', 'Reporting']]);

 addLesson('digitization', 6, [94, 94],
  ['رقمنة المستندات', 'Digitization'],
  ['الرقمنة تحوّل المعلومات الورقية أو التناظرية إلى بيانات رقمية. المسح يصنع صورة، والتعرّف الضوئي على الحروف (OCR) يستخرج منها نصًا قابلًا للبحث والمعالجة.',
   'Digitization converts paper or analog information into digital data. Scanning produces an image, and optical character recognition (OCR) extracts searchable, processable text.'],
  ['صورة الفاتورة تخليك تشوفها، وقراءة حروفها تخليك تبحث في محتواها. إذا استخرج النظام أرقام الفواتير بـOCR، تقدر تلاقي فاتورة برقمها.',
   'A scanned invoice lets you see the page. Extracting its text with OCR lets you search for the invoice by number.'],
  ['وش وظيفة OCR بعد مسح المستند؟', 'What does OCR do after a document is scanned?'],
  [['يتعرف على الحروف داخل الصورة', 'Recognizes characters in the image'], ['يختار قرارًا تشغيليًا', 'Makes an operational decision'], ['يزيد قدرة الخوادم', 'Increases server capacity'], ['يحفظ حالة المعاملة', 'Preserves transaction state']]);

 addLesson('data-ingress', 6, [95, 95],
  ['دخول البيانات إلى النظام', 'Data Ingress'],
  ['دخول البيانات هو استقبال مجموعات البيانات في بيئة النظام. ممكن تدخل على دفعات (Batch)، أو كتدفق لحظي (Streaming)، أو عبر واجهة برمجية (API).',
   'Data ingress brings datasets into the system. It can happen through batch imports, real-time streams, or application programming interfaces (APIs).'],
  ['الفرق هنا في وقت وصول البيانات. ملف المبيعات اللي يدخل كاملًا كل ليلة دفعة، وتحديثات الشحن اللي توصل أولًا بأول تدفق لحظي.',
   'The difference here is when data arrives. A nightly sales file is a batch, while delivery updates that arrive as they happen are a stream.'],
  ['استيراد ملف بيانات كامل كل ليلة يُعد أي طريقة؟', 'What kind of ingress imports an entire data file each night?'],
  [['استيراد على دفعة', 'Batch import'], ['تدفق لحظي', 'Real-time streaming'], ['تعرّف ضوئي على الحروف', 'Optical character recognition'], ['قرار آلي', 'Automated decision-making']]);

 // Module 6: what the collected data is used for.
 addLesson('analysis-reporting', 6, [96, 98],
  ['التحليل والتقارير', 'Analysis and Reporting'],
  ['التحليل يحوّل السجلات إلى نتائج مفهومة، والتقرير يعرضها لمن يحتاجها. لوحات المتابعة تساعد متخذي القرار على متابعة الأداء واكتشاف التغيرات.',
   'Analysis turns records into understandable findings. Reports and dashboards deliver those findings so decision makers can track performance and spot changes.'],
  ['التقرير يبيّن للمدير وين المشكلة عشان يقدر يتصرف. مثلًا، لوحة الشحن توضح الأحياء اللي يتكرر فيها التأخير.',
   'A report shows the manager where a problem is so they can act. A shipping dashboard, for example, highlights neighborhoods with repeated delays.'],
  ['لوحة تعرض مؤشرات للمدير عشان يقرر. وش استخدام البيانات هنا؟', 'A dashboard shows metrics so a manager can decide. How is the data being used?'],
  [['التحليل وإعداد التقارير', 'Analysis and reporting'], ['تدريب النموذج', 'Model training'], ['الإدخال اليدوي', 'Manual entry'], ['قرار آلي ينفذه النظام', 'An automated decision made by the system']]);

 addLesson('solution-input', 6, [99, 99],
  ['مدخلات الحل أثناء التشغيل', 'Solution Input at Runtime'],
  ['يستقبل النظام بيانات وهو يعمل، ويستخدمها مباشرة لتكييف استجابته مع الحالة الحالية. هذه البيانات تُستخدم لتشغيل الوظيفة في تلك اللحظة.',
   'The running system receives data and uses it immediately to adapt to the current situation. The input shapes what the solution does at that moment.'],
  ['تتغير استجابة النظام بتغيّر المدخل. إذا غيّر العميل عنوان التوصيل، يحسب النظام موعدًا يناسب العنوان الجديد مباشرة.',
   'The response changes with the input. If a customer changes the delivery address, the system immediately calculates a date for the new address.'],
  ['معلومة جديدة تدخل لنظام شغّال وتغيّر استجابته فورًا. كيف تُستخدم؟', 'New information immediately changes a running system’s response. How is it being used?'],
  [['كمدخل للحل أثناء التشغيل', 'As solution input at runtime'], ['كسجل محفوظ للتدقيق فقط', 'Only as a record saved for audit'], ['لتدريب النموذج قبل التشغيل', 'To train the model before deployment'], ['كتقرير منفصل للمدير فقط', 'Only as a separate report for a manager']]);

 addLesson('automated-decisions', 6, [99, 99],
  ['البيانات في اتخاذ قرار آلي', 'Data for Automated Decisions'],
  ['يحلل النظام البيانات الحالية ويختار قرارًا ثم يمرره للتنفيذ. جودة القرار تعتمد على بيانات مناسبة وموثوقة تصل باستمرار.',
   'The system analyzes current input, selects a decision, and passes it on for execution. Decision quality depends on a steady supply of relevant, reliable data.'],
  ['البيانات هنا تؤثر في الاختيار مباشرة. إذا ظهر ازدحام في القراءات الحالية، يقرر النظام تغيير مسار الشاحنة ويرسل المسار الجديد للسائق.',
   'The data directly affects the choice. If current readings show congestion, the system chooses a different truck route and sends it to the driver.'],
  ['أي وصف يميز القرار الآلي عن مجرد عرض تقرير؟', 'What distinguishes an automated decision from displaying a report?'],
  [['النظام يختار التصرف ويمرره للتنفيذ', 'The system selects an action and passes it on for execution'], ['النظام يعرض النتيجة ويترك الاختيار للمدير', 'The system displays findings and leaves the choice to a manager'], ['النظام ينسخ البيانات دون تقييم', 'The system copies the data without evaluating it'], ['النظام يحفظ السجل فقط', 'The system only stores the record']]);

 addLesson('bot-driven-use', 6, [100, 100],
  ['استخدام البيانات في تشغيل البوتات', 'Data for Bot-Driven Automation'],
  ['يمكن للبيانات الواردة تحديد ما ينفذه البوت. لما توصله نتيجة تحليل ويستخدمها لاختيار المهمة أو أولويتها، يصير جزءًا من الأتمتة الذكية.',
   'Incoming data can determine what a bot executes. Using analytical results to select or prioritize tasks makes the bot part of intelligent automation.'],
  ['التحليل يحدد الحالات اللي تحتاج إجراء، والبوت ينفذه. مثلًا، يرسل تنبيهًا لعملاء الشحنات اللي أظهر التحليل احتمال تأخرها.',
   'Analysis identifies the cases that need action, and the bot carries it out. It can alert customers whose shipments are likely to be late.'],
  ['وش دور نتيجة التحليل في أتمتة يقودها بوت؟', 'What role can an analytical result play in bot-driven automation?'],
  [['تحدد المهمة اللي ينفذها البوت أو أولويتها', 'It determines the bot’s task or its priority'], ['تمنع البوت من استقبال مدخلات', 'It prevents the bot from receiving inputs'], ['تجعل الإدخال يدويًا', 'It makes entry manual'], ['تحوّل السجل إلى صورة ورقية', 'It turns a record into a paper image']]);

 addLesson('model-training', 6, [100, 101],
  ['تدريب النماذج وإعادة تدريبها', 'Model Training and Retraining'],
  ['التدريب يضبط النموذج ليتعلم أنماطًا من البيانات، وغالبًا تكون تاريخية ومجهّلة الهوية. يُستخدم النموذج بعدها مع حالات جديدة، ويمكن إعادة تدريبه ببيانات أحدث.',
   'Training fits a model to patterns in data, often using historical, anonymized records. The model can then handle new cases and be retrained with newer data.'],
  ['فرّق بين التعلّم والاستخدام. يتعلّم النموذج من سجلات التوصيل القديمة، وبعدها يستخدم اللي تعلّمه عشان يتوقع مدة طلب جديد.',
   'Training and using the model are separate. The model learns from past delivery records, then applies what it learned to estimate a new order’s duration.'],
  ['متى تكون البيانات مستخدمة لإعادة التدريب؟', 'When is data being used for retraining?'],
  [['عند ضبط النموذج مرة أخرى ببيانات أحدث', 'When the model is fitted again with newer data'], ['عند طلب تقدير لحالة واحدة', 'When asking for a prediction for one case'], ['عند إظهار المؤشر في تقرير', 'When displaying a metric in a report'], ['عند نسخ الملف دون تغيير النموذج', 'When copying a file without changing the model']]);

 addLesson('historical-records', 6, [102, 102],
  ['حفظ السجل التاريخي', 'Historical Record Keeping'],
  ['يسجل النظام الأحداث ووقتها حتى يمكن مراجعتها أو تدقيقها لاحقًا. السجلات الحساسة قد تحتاج تخزينًا آمنًا وغير قابل للتعديل.',
   'The system records events and their times for later review or audit. Sensitive records may need secure, immutable storage.'],
  ['السجل يعطيك مرجعًا لما تحتاج تتحقق من شيء صار. إذا اختلف موظفان على وقت تحديث طلب، يقدرون يرجعون للوقت المسجّل.',
   'A log gives you a reference when you need to check what happened. If two employees disagree about an order update, they can check the recorded time.'],
  ['وش الغرض المباشر من حفظ سجل الأحداث؟', 'What is the direct purpose of keeping an event log?'],
  [['إتاحة المراجعة والتدقيق لاحقًا', 'Enable later review and audit'], ['تغيير سجل العملية القديمة', 'Change the record of an old event'], ['توسعة سعة النظام وقت الضغط', 'Increase system capacity under load'], ['إنشاء قناة صوتية جديدة', 'Create a new voice channel']]);

 window.MARJAA_RESOURCE_CONFIG = {
  ...window.MARJAA_RESOURCE_CONFIG,
  [courseId]: {documents: [sourceDocument], videos: []}
 };
 Marjaa.registerCourse({
  id: courseId, code: 'DT', name: 'التحول الرقمي', en: 'Digital Transformation',
  progressKey: 'marjaa-digital-transformation-progress-v1', lessonStyle: 'explanation', showLessonDefinition: true,
  description: 'شرح مختصر لتقنيات التحول الرقمي وفوائده ومخاطره وذكاء البيانات.',
  descriptionEn: 'Short lessons on digital transformation technologies, benefits, risks, and data intelligence.',
  chapters: [
   {id: 3, title: 'التقنيات الممكنة', en: 'Technology Drivers', desc: 'البيانات والأتمتة والسحابة والقنوات المتصلة.', descEn: 'Data, automation, cloud infrastructure, and connected channels.'},
   {id: 4, title: 'الفوائد والأهداف', en: 'Benefits and Goals', desc: 'الأهداف تحدد متى تبدأ، وكم تغيّر، وبأي سرعة.', descEn: 'Business goals guide when to start, how much to change, and how fast.'},
   {id: 5, title: 'المخاطر والتحديات', en: 'Risks and Challenges', desc: 'جودة البيانات والأمن والثقافة الرقمية والأتمتة والحوكمة.', descEn: 'Data quality, security, digital culture, automation, and governance.'},
   {id: 6, title: 'أساسيات ذكاء البيانات', en: 'Data Intelligence Basics', desc: 'أصل البيانات ومصادرها وطرق جمعها واستخدامها.', descEn: 'Data origins, sources, collection methods, and uses.'}
  ],
  lessons, questions,
  reviewNote: 'تغطي الدروس الوحدات ٣–٦ من الملف. في كل درس تعريف باللغتين وبعده شرح قصير يربط الفكرة بموقف عملي.',
  reviewNoteEn: 'The lessons cover Modules 3–6. Each lesson pairs a bilingual definition with a short practical explanation.'
 });
})();
