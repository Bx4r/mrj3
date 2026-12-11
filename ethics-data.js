/* Computer Ethics: original explanations of the supplied Lectures 4–7.
   Stories illustrate the concepts; they are not quotations or extra historical claims. */
(()=>{
'use strict';
const documents=[
 {id:'ethics-lecture-4',ch:4,title:'المحاضرة الرابعة — تطور القضايا الأخلاقية',en:'Lecture 4 — Evolution of Computer Ethics Issues',pages:24},
 {id:'ethics-lecture-5',ch:5,title:'المحاضرة الخامسة — الملكية الفكرية',en:'Lecture 5 — Intellectual Property',pages:28},
 {id:'ethics-lecture-6',ch:6,title:'المحاضرة السادسة — ما الذي يميز أخلاقيات الحاسب؟',en:'Lecture 6 — What Makes Computer Ethics Different?',pages:22},
 {id:'ethics-lecture-7',ch:7,title:'المحاضرة السابعة — الأخلاقيات المهنية',en:'Lecture 7 — Professional Ethics',pages:24}
].map(d=>({...d,href:'docs/csc2201/lecture-0'+d.ch+'.pdf',originalName:'Lecture '+d.ch+'.pdf',kind:'lecture',format:'PDF'}));
window.MARJAA_RESOURCE_CONFIG={...window.MARJAA_RESOURCE_CONFIG,csc2201:{documents,videos:[]}};
const lessons=[],questions=[];
function L(id,ch,title,en,definitionAr,definitionEn,from,to,paragraphs){
 const doc=documents.find(d=>d.ch===ch);
 lessons.push({id:'ethics-'+id,ch,title,en,definitionAr,definitionEn,
  source:{documentId:doc.id,href:doc.href,from,to},sourcePages:Array.from({length:to-from+1},(_,i)=>from+i),
  readingBlocks:paragraphs.map(([text,en])=>({type:'paragraph',text,en}))});
}

L('evolution',4,'كيف كبرت أسئلة أخلاقيات الحاسب؟','How Did Computer Ethics Grow?',
 'أخلاقيات الحاسب تدرس الاستخدام المسؤول للتقنية وآثارها على الناس.','Computer ethics examines responsible technology use and its effects on people.',3,5,[
 ['تخيل حاسبًا لا يستخدمه إلا عدد قليل من الباحثين. ثم صار في كل مكتب وبيت، وبعدها اتصل بالعالم. كل توسع أضاف سؤالًا: من يحق له الدخول؟ هل أنسخ البرنامج؟ وماذا يحدث لبيانات المستخدمين؟ لهذا تطورت القضايا مع استخدامات الحاسب.',
  'Imagine a computer used by only a few researchers. Then computers enter offices and homes, and finally connect worldwide. Each expansion adds a question: who may access a system, may I copy this program, and what happens to user data? Ethical issues grow with computer use.'],
 ['في الأربعينيات والخمسينيات غلب الاستخدام العسكري والعلمي. في الستينيات برزت الخصوصية والدخول غير المصرح. في السبعينيات قدم Walter Maner مصطلح Computer Ethics. الثمانينيات ارتبطت بالحاسب الشخصي والقرصنة والفيروسات؛ والتسعينيات بالإنترنت وحقوق المحتوى. وفي الألفينات توسعت قضايا جمع البيانات والتواصل الاجتماعي وسرقة الهوية.',
  'Military and scientific use dominated the 1940s–1950s. Privacy and unauthorized access became concerns in the 1960s. Walter Maner introduced the term Computer Ethics in the 1970s. The 1980s brought personal computers, piracy and viruses; the 1990s brought Internet and digital-content issues. The 2000s expanded concerns about data collection, social media and identity theft.']
]);
L('ai-responsibility',4,'إذا أخطأ الذكاء الاصطناعي، من المسؤول؟','When AI Gets It Wrong',
 'التحيز الخوارزمي ينتج قرارات غير عادلة؛ والمساءلة تبحث عمن يتحمل نتائجها.','Algorithmic bias produces unfair decisions; accountability concerns responsibility for their consequences.',6,7,[
 ['تخيل متقدمين لوظيفة عندهم كفاءة متقاربة، لكن النظام يرفض بعضهم بسبب نمط متحيز تعلمه من بيانات قديمة. الجهاز لا يحتاج أن يقول إنه يكره فئة حتى يظلمها؛ قد يكرر الظلم الموجود في البيانات. هذا هو التحيز الخوارزمي.',
  'Imagine similarly qualified job applicants, but a system rejects some because of a biased pattern learned from old data. A machine does not need to express dislike for a group to treat it unfairly. It can repeat unfairness in its training data. That is algorithmic bias.'],
 ['العدل يسأل: هل القرار منصف؟ والشفافية تسأل: هل نعرف كيف وصل إليه؟ والمساءلة تسأل: من يتحمل النتيجة ويصلح الضرر؟ قول الشركة إن الكمبيوتر اختار لا يحل هذه الأسئلة. مثال المحاضرة أداة توظيف لدى Amazon خفضت تقييم سير تتضمن إشارات إلى النساء.',
  'Fairness asks whether a decision is equitable. Transparency asks whether we can understand how it was reached. Accountability asks who must answer for the result and help correct harm. Saying that the computer chose does not settle these questions. The lecture illustrates bias with Amazon’s recruiting tool downgrading resumes containing references to women.']
]);
L('social-media',4,'لماذا أرى الرأي نفسه في كل مكان؟','Social Media, Data and Echo Chambers',
 'غرف الصدى تكرر الآراء المتشابهة، والمعلومات المضللة تنشر محتوى خاطئًا.','Echo chambers reinforce similar viewpoints; misinformation spreads false or misleading content.',5,6,[
 ['تخيل أن كل المنشورات التي تظهر لك تؤيد الفكرة نفسها. تبدأ تحس أن الجميع متفقون، مع أنك تسمع جانبًا واحدًا. هذه غرفة صدى. تكرار الرأي قد يزيد الاستقطاب، لكنه لا يجعل الرأي صحيحًا. وإذا كان المنشور مضللًا، فانتشاره السريع يوسع أثره على الناس والقرارات.',
  'Imagine every post you see supporting the same idea. You may feel that everyone agrees, even though you hear only one side. That is an echo chamber. Repetition can increase polarization without making a claim true. When a post is misleading, rapid sharing spreads its effects on people and decisions.'],
 ['وفي الخلفية قد تجمع المنصة كميات كبيرة من بياناتك لتكوين صورة عن اهتماماتك وسلوكك. المشكلة ليست كمية البيانات وحدها، بل هل عرفت ما يجمع ولماذا، وهل وافقت بوضوح؟ تربط المحاضرة ذلك بالخصوصية والموافقة، وتذكر أيضًا التنمر الرقمي والإدمان الرقمي.',
  'Meanwhile, a platform may collect large amounts of data to profile your interests and behavior. The issue is not just the amount: did you understand what was collected and why, and did you clearly consent? The lecture connects this with privacy and consent, alongside cyberbullying and digital addiction.']
]);
L('foresight',4,'كيف نتوقع المشكلة قبل وقوعها؟','Thinking Before Technology Causes Harm',
 'الاستشراف الأخلاقي توقع المخاطر قبل النشر؛ والنتائج غير المقصودة آثار لم تكن متوقعة أو مقصودة.','Ethical foresight anticipates risks before deployment; unintended consequences are effects that were not intended or anticipated.',10,12,[
 ['صممت تطبيقًا ليقرب الناس، ثم اكتشفت أن بعضهم يستخدمه لنشر الإشاعات. هذه نتيجة غير مقصودة: هدف التطبيق شيء وما نتج عن استخدامه شيء آخر. النية الطيبة لا تكفي لفهم كل ما قد يحدث بعد الإطلاق.',
  'You design an app to connect people, then discover that some use it to spread rumors. This is an unintended consequence: the intended purpose differs from an effect of actual use. Good intentions alone do not reveal everything that can happen after launch.'],
 ['لو سألت قبل الإطلاق: من قد يتضرر؟ كيف يمكن إساءة الاستخدام؟ وكيف نقلل الضرر؟ فأنت تمارس الاستشراف الأخلاقي. أما المسؤولية الشخصية فهي دورك أنت: المطور يفحص التحيز، والموظف يبلغ عن الثغرة، والمستخدم يتحقق قبل إعادة نشر خبر. هذه أدوار متكاملة، وليست مسؤولية الشركة وحدها.',
  'Asking before launch who could be harmed, how a feature might be misused, and how to reduce harm is ethical foresight. Personal responsibility is your own role: developers test for bias, employees report vulnerabilities, and users check information before sharing it. These roles complement one another; responsibility is not the company’s alone.']
]);
L('emerging-tech',4,'تقنيات جديدة، وأسئلة أكبر','Emerging Technology and Future Dilemmas',
 'التقنيات الناشئة تثير أسئلة عن الخصوصية والاستقلالية والكرامة والعدالة والمسؤولية.','Emerging technologies raise questions about privacy, autonomy, dignity, fairness and responsibility.',8,9,[
 ['تخيل روبوت رعاية يساعد كبير سن، أو طائرة تختار هدفًا دون موافقة إنسان. القدرة التقنية وحدها لا تقول لنا هل القرار مقبول. في الرعاية نسأل عن الكرامة والتعاطف والاعتماد على الآلة؛ وفي الأسلحة نسأل عن التحكم البشري والمسؤولية عن ضرر المدنيين. وتطرح المحاضرة AGI كاحتمال مستقبلي بقدرات استدلال شبيهة بالبشر، لا كأمر مضمون الوقوع.',
  'Imagine a care robot helping an older person, or a drone selecting a target without human approval. Technical capability alone does not tell us whether a choice is acceptable. Care raises dignity, empathy and dependency concerns; weapons raise human-control and civilian-harm questions. The lecture presents AGI with human-like reasoning as a future possibility, not a guaranteed prediction.'],
 ['وربط الدماغ بالحاسب أو استخدام البيانات الجينية قد يثير تفاوت الفرص بين الناس. والهجمات بين الدول تفتح سؤال أخلاق استهداف البنية المدنية. الفكرة التي تجمعها: قبل الانبهار بما تستطيع التقنية فعله، اسأل كيف سيؤثر ذلك على حقوق الناس ومن يتحمل عواقبه.',
  'Brain–computer links and genetic-data uses may raise unequal-opportunity concerns. Cyberattacks between nations raise questions about targeting civilian infrastructure. The common idea is to consider people’s rights and responsibility for consequences alongside what technology can achieve.']
]);
L('new-tech-risks',4,'هل كل تقنية مفيدة آمنة أخلاقيًا؟','Biometrics, Blockchain and Virtual Reality',
 'فوائد التقنية لا تلغي مخاطرها على الموافقة والخصوصية والبيئة وسلوك المستخدم.','A technology’s benefits do not remove risks to consent, privacy, the environment or user behavior.',13,13,[
 ['التعرف على وجهك قد يسهل الدخول، لكنه يعني التعامل مع بيانات حساسة عنك. لذلك تربط المحاضرة القياسات الحيوية، ومنها الوجه وDNA، بالخصوصية والموافقة والمراقبة. السؤال ليس هل تعرف النظام عليك، بل هل يحق له استخدام هذه المعلومات بهذه الطريقة؟',
  'Face recognition may make entry easier, but it uses sensitive information about you. The lecture therefore connects biometrics, including faces and DNA, with privacy, consent and surveillance. Recognizing someone technically does not by itself justify a particular use of their information.'],
 ['وبالمثل، شفافية blockchain لا تمنع الاحتيال أو غسل الأموال، ولا تلغي استهلاك الطاقة. والواقع الافتراضي والمعزز قد يقدمان تجربة مفيدة، لكن قد يثيران الإدمان والتلاعب والتباس الواقع. لا تختصر التقييم في فائدة واحدة؛ انظر أيضًا للمخاطر التي تذكرها المحاضرة.',
  'Similarly, blockchain transparency does not eliminate fraud, money laundering or energy consumption. Virtual and augmented reality can be useful while raising addiction, manipulation and blurred-reality concerns. Assessing one benefit is not enough; consider the risks discussed in the lecture as well.']
]);
L('cyber-ethics',4,'وجدت ثغرة: قدرة أم إذن؟','Cybersecurity, Consent and Responsible Disclosure',
 'الأمن السيبراني مسؤولية أخلاقية لحماية الناس، والإفصاح المسؤول يعالج الثغرات مع مراعاة منع الضرر.','Cybersecurity is an ethical duty to protect people; responsible disclosure handles vulnerabilities with attention to preventing harm.',17,19,[
 ['تخيل أنك وجدت ثغرة في تطبيق بنك. قدرتك على الدخول لا تعني أن عندك إذنًا لاستغلالها. والإضرار بالناس لا يصبح مقبولًا لأنك كنت فضوليًا. المحاضرة تذكر الاختراق وسرقة الهوية والتصيد وبرامج الفدية؛ والضرر قد يصل إلى مستشفى لا يستطيع فتح بيانات مرضاه.',
  'Imagine finding a flaw in a banking app. Being able to enter does not mean being authorized to exploit it. Curiosity does not make harm acceptable. The lecture lists hacking, identity theft, phishing and ransomware; harm may reach a hospital unable to access patient records.'],
 ['الإفصاح المسؤول يهتم بإبلاغ الجهة المعنية وتوقيت الكشف بما يساعد الإصلاح ويقلل الاستغلال. والمراقبة لحماية الأمن تطرح سؤالًا آخر: هل الحماية متناسبة وتحترم الخصوصية؟ لا تفهم التوازن على أن الخصوصية عدو للأمن؛ المطلوب حماية المستخدم وبياناته معًا، مع الوضوح والموافقة عند جمع البيانات واستخدامها.',
  'Responsible disclosure considers reporting to the appropriate organization and timing disclosure to support repair and reduce exploitation. Security monitoring raises another question: is protection proportionate and respectful of privacy? Balance does not mean privacy is inherently opposed to security. The aim is to protect users and their data, with transparency and consent for data collection and use.']
]);
L('historical-cases',4,'التجربة والمشاركة والإبلاغ ليست شيئًا واحدًا','Morris Worm, Napster and Whistleblowing',
 'توضح الحالات التاريخية مسؤولية الضرر، وحقوق المحتوى، والتوتر بين الولاء والمصلحة العامة.','Historical cases illustrate responsibility for harm, content ownership, and the tension between loyalty and the public good.',14,16,[
 ['في Morris Worm عام 1988 أطلقت دودة بوصفها تجربة، لكنها عطلت أنظمة كثيرة. الدرس: وصف العمل بأنه تجربة لا يمحو أثره. وفي Napster عام 1999 أتاحت مشاركة الموسيقى بين المستخدمين، فبرزت مشكلة حقوق المؤلف. الدرس هنا مختلف: سهولة مشاركة الملف لا تحسم حق توزيعه.',
  'The Morris Worm in 1988 was released as an experiment but disrupted many systems. Calling something an experiment does not erase its impact. Napster in 1999 enabled peer-to-peer music sharing and raised copyright disputes. That lesson is different: easy sharing does not establish permission to distribute a work.'],
 ['أما Whistleblowing فهو الإبلاغ عن ممارسات غير أخلاقية أو غير قانونية داخل مؤسسة؛ وتذكر المحاضرة كشف Edward Snowden برامج مراقبة واسعة. المعضلة هي الولاء للمؤسسة مقابل المصلحة العامة، مع المخاطر التي قد يتحملها الموظف. لا تخلط الإبلاغ عن مخالفة مع نشر أي بيانات سرية بلا تمييز.',
  'Whistleblowing reports unethical or illegal practices within an organization. The lecture cites Edward Snowden’s disclosure of mass-surveillance programs. The dilemma involves organizational loyalty, the public good and risks to the employee. Reporting wrongdoing should not be confused with indiscriminately publishing confidential information.']
]);
L('divide-environment',4,'من يستطيع الاستفادة، وما تكلفة التقنية؟','Digital Divide and Green Computing',
 'الفجوة الرقمية تفاوت الوصول والمهارات؛ والحوسبة الخضراء تقلل أثر التقنية البيئي.','The digital divide concerns unequal access and skills; green computing reduces technology’s environmental impact.',20,22,[
 ['طالب عنده جهاز وإنترنت سريع، وطالب لا يقدر يدخل الدرس. الفرق ليس بالضرورة في الاجتهاد؛ قد يكون في الدخل أو البنية التحتية أو المهارات الرقمية. هذه الفجوة الرقمية، وتمتد إلى فرص العمل والصحة والخدمات. لذلك تشمل الحلول توفير أجهزة واتصال مناسب، والتدريب، وتوسيع الشبكات عبر التعاون العام والخاص.',
  'One student has a device and fast Internet; another cannot join the lesson. The difference may be income, infrastructure or digital skills rather than effort. This is the digital divide, affecting jobs, healthcare and services too. Responses include affordable devices and access, training, and public–private infrastructure partnerships.'],
 ['والتقنية لها تكلفة على البيئة في ثلاث مراحل: تصنيع الأجهزة يحتاج مواد وطاقة، وتشغيلها يستهلك الكهرباء، ورميها ينتج نفايات قد تتسرب منها مواد سامة. الحوسبة الخضراء تحاول تقليل هذا الأثر: أجهزة تعيش أطول، واستهلاك أقل، وإعادة استخدام وتدوير مناسب. الاستدامة تسأل عن أثر دورة حياة الجهاز، لا عن سعر شرائه فقط.',
  'Technology affects the environment at three stages: manufacturing uses materials and energy, operation consumes electricity, and discarded devices can release toxic substances. Green computing reduces these impacts through longer device lives, lower energy use, reuse and proper recycling. Sustainability considers a device’s lifecycle, not just its purchase price.']
]);
L('ownership',5,'لماذا يكون للإبداع صاحب؟','Why Intellectual Property Has an Owner',
 'الملكية الفكرية نتاج فكري فريد له قيمة تجارية، وحمايتها توازن مصلحة المبدع والمجتمع.','Intellectual property is a unique intellectual creation with commercial value; protection balances creators’ and society’s interests.',4,8,[
 ['تخيل أنك قضيت شهورًا تكتب كتابًا، ثم صار شخص ينسخه ويبيعه مستفيدًا من تعبك. من هنا نفهم لماذا نهتم بحقوق الإبداع. الملكية الفكرية قد تكون كتابًا أو برنامجًا أو أغنية أو اختراعًا؛ الشيء الذي له قيمة هنا هو النتاج الفكري، وليس الورق أو الجهاز وحده.',
  'Imagine spending months writing a book, then someone copies and sells it for their own benefit. This helps explain why creative rights matter. Intellectual property can be a book, program, song or invention. Its value lies in the intellectual creation, not just the paper or device carrying it.'],
 ['تعرض المحاضرة حجة John Locke: للإنسان حق في نفسه وفي عمله وفيما يستخرجه بجهده. حماية الإبداع تتيح لصاحبه الاستفادة وتشجع الابتكار، لكن المجتمع يستفيد أيضًا عندما تدخل المعرفة الملك العام ويستطيع الآخرون البناء عليها. لذلك نسأل عن الحماية وحدودها معًا، لا عن منع الاستخدام إلى الأبد.',
  'The lecture presents John Locke’s argument: people have rights to themselves, their labor, and what they obtain from nature through that labor. Protection allows creators to benefit and encourages innovation. Society also benefits when knowledge enters the public domain and others can build on it. Protection and its limits therefore belong in the same discussion.']
]);
L('trade-secret',5,'الفكرة التي تحميها بإبقائها سرًا','Trade Secrets: Value in Confidentiality',
 'السر التجاري معلومات سرية تمنح ميزة تنافسية، وتتطلب إجراءات فعلية للمحافظة على سريتها.','A trade secret is confidential information that provides a competitive advantage and requires active measures to preserve secrecy.',10,12,[
 ['تخيل أن شركة تعرف طريقة إنتاج تميزها عن منافسيها. إذا أخفت تفاصيلها واتخذت إجراءات للمحافظة عليها، نفهم معنى السر التجاري. قد يكون السر تركيبة أو عملية أو تصميمًا خاصًا أو خطة استراتيجية أو قائمة عملاء؛ ليس لازمًا أن يكون اختراع جهاز.',
  'Imagine a company with a production method that gives it an advantage over competitors. Keeping the details confidential and actively protecting them illustrates a trade secret. It may be a formula, process, proprietary design, strategic plan or customer list; it need not be a physical invention.'],
 ['كلمة سر في اسم النوع مهمة: لا يكفي أن تقول الشركة هذه معلوماتنا، ثم تتركها متاحة للجميع. المحاضرة تؤكد اتخاذ إجراءات للمحافظة على السرية. وستلاحظ الفرق مع براءة الاختراع: هناك يكشف صاحب الاختراع تفاصيله في وثيقة عامة بدل الاعتماد على إخفائها.',
  'The word secret matters. A company cannot merely call information its own while leaving it openly accessible. The lecture stresses active efforts to maintain confidentiality. Contrast this with a patent, where the invention is described in a public document instead of depending on secrecy.']
]);
L('marks',5,'كيف تعرف من صنع المنتج؟','Trademarks and Service Marks',
 'العلامة التجارية تميز مصدر سلعة، والعلامة الخدمية تميز مصدر خدمة.','A trademark identifies the source of goods; a service mark identifies the source of services.',13,14,[
 ['وأنت تختار منتجًا، قد تتعرف على الشركة من اسم أو رمز أو لون مميز. وظيفة العلامة أن تدلك على المصدر وتميزه؛ ليست شرح طريقة صنع المنتج. تذكر المحاضرة أن العلامة قد تكون كلمة أو رمزًا أو صورة أو صوتًا أو لونًا.',
  'When choosing a product, you may recognize its company from a distinctive name, symbol or color. A mark identifies and distinguishes the source; it does not explain how the product is made. The lecture lists words, symbols, images, sounds and colors as possible marks.'],
 ['إذا كانت العلامة تميز سلعة فهي Trademark، وإذا ميزت خدمة فهي Service Mark. بناء اسم تجاري معروف يساعد الناس على تكوين توقع عن الجودة. فإذا كان السؤال عن هوية المنتج أو اسم العلامة، فكر في العلامة التجارية؛ وإذا كان عن آلية اختراع، فأنت تبحث عن نوع حماية آخر.',
  'A mark identifying goods is a trademark; one identifying a service is a service mark. Branding helps people form expectations about quality. For a question about brand identity, think trademark. A question about how an invention works points to another protection category.']
]);
L('patents',5,'أكشف اختراعي أم أخفيه؟','Patents: Disclosure for Temporary Exclusivity',
 'البراءة تكشف وصف الاختراع وتمنح حقًا حصريًا مؤقتًا؛ تذكر المحاضرة مدة عشرين سنة.','A patent discloses an invention and grants temporary exclusive rights; the lecture states a twenty-year term.',15,16,[
 ['تخيل مخترعًا يريد حماية طريقة جديدة لكنه لا يريد الاعتماد على السرية. البراءة، كما تعرضها المحاضرة في السياق الأمريكي، تقدم وصفًا تفصيليًا علنيًا للاختراع مقابل حق حصري مؤقت. يستطيع صاحبها منع الآخرين من صنع الاختراع أو استخدامه أو بيعه خلال مدة الحماية.',
  'Imagine an inventor seeking protection without relying on secrecy. As presented in the lecture’s US context, a patent publicly describes an invention in detail in exchange for temporary exclusive rights. During protection, its owner can prevent others from making, using or selling the invention.'],
 ['المحاضرة تذكر عشرين سنة، وبعد انتهاء البراءة يستطيع الآخرون استخدام أفكارها. هنا ترى الموازنة: يستفيد المخترع فترة، ويستفيد المجتمع من الكشف ثم من انتهاء الحق الحصري. الفرق السهل للحفظ: السر التجاري يحميه الإخفاء، والبراءة تتضمن الإفصاح.',
  'The lecture states twenty years, after which others may use the invention’s ideas. This illustrates the balance: the inventor benefits for a period, while society benefits from disclosure and eventual expiry of exclusivity. The useful contrast is secrecy for a trade secret versus disclosure for a patent.']
]);
L('copyright',5,'هل أملك الفكرة أم طريقة التعبير عنها؟','Copyright: Expression, Not the Idea',
 'حق المؤلف يحمي التعبير الأصلي عن الفكرة، وليس الفكرة المجردة نفسها.','Copyright protects original expression of an idea, not the abstract idea itself.',17,24,[
 ['فكر في فكرة برنامج يساعد الطلاب على تنظيم الدراسة. الفكرة العامة تختلف عن النصوص والكود الذي كتبه شخص لتنفيذها. حماية التعبير تعني احترام العمل الأصلي الذي أنجزه، وليست احتكار كل فكرة مشابهة يمكن أن تخطر لشخص آخر. هذا الفرق توضحه المحاضرة أيضًا في حديثها عن البرامج في الصفحة 24.',
  'Consider the idea of a program that helps students organize study. The general idea differs from the original text and code someone writes to implement it. Protecting expression respects that created work without reserving every similar abstract idea to its author. The lecture also makes this distinction for software on page 24.'],
 ['تعرض المحاضرة خمسة حقوق رئيسية: نسخ العمل، وتوزيع نسخه، وعرضه علنًا، وأداؤه علنًا، وإنتاج أعمال مشتقة منه. إذن المسألة أوسع من منع النسخ فقط. إذا أخذ شخص عملًا وأنتج منه عملًا مشتقًا، فقد مس نوعًا من الحقوق المذكورة أيضًا.',
  'The lecture lists five principal rights: reproducing a work, distributing copies, public display, public performance and creating derivative works. Copyright therefore concerns more than copying alone. Making a new work derived from an existing work also touches one of these listed rights.']
]);
L('fair-use',5,'هل أي استخدام تعليمي مسموح؟','Fair Use Is a Limited Exception',
 'الاستخدام العادل يسمح في ظروف معينة باستخدام عمل محمي دون إذن، وليس إذنًا مفتوحًا لكل نسخ تعليمي.','Fair use permits certain uses of protected work without permission; it is not blanket permission for educational copying.',19,19,[
 ['لو اقتبست جزءًا قصيرًا لتناقش فكرة أو تنتقدها، فذلك يختلف عن إعادة توزيع العمل كاملًا كما هو. تشرح المحاضرة أن حق المؤلف ليس بلا حدود، وأن الاستخدام العادل قد يسمح ببعض الاستخدامات دون إذن صاحب الحق. أمثلتها التعليم والبحث والنقد والتعليق والتقارير الإخبارية.',
  'Quoting a short passage to discuss or criticize an idea differs from redistributing the entire work unchanged. The lecture explains that copyright is limited and fair use may permit some uses without the owner’s permission. Its examples include teaching, scholarship, research, criticism, commentary and news reporting.'],
 ['لا تحول الأمثلة إلى قاعدة تقول كل ما أحتاجه للدراسة يحق لي نسخه. توضيح مهم: الهدف التعليمي وحده لا يحسم أن الاستخدام عادل؛ ظروف الاستخدام مهمة. احفظ أن Fair Use استثناء بشروط وظروف، لا إلغاء لحقوق صاحب العمل.',
  'Do not turn those examples into a rule that anything needed for study may be copied. Important clarification: an educational purpose alone does not establish fair use; the circumstances matter. Think of fair use as a limited, context-dependent exception rather than cancellation of the owner’s rights.']
]);
L('software-protection',5,'لماذا نسخ البرنامج سهل وحقوقه مهمة؟','Digital Copies, Source Code and Software Rights',
 'سهولة النسخ الرقمي لا تمنح الإذن؛ والكود المصدري والتنفيذي صورتان للبرنامج يمكن أن تشمل الحماية كلتيهما.','Easy digital copying does not grant permission; source and object code are forms of a program that can both receive copyright protection.',21,26,[
 ['نسخ ملف رقمي قد يعطي نسخة مطابقة تقريبًا بلا جهد يشبه صناعة المنتج من جديد. لهذا تضغط سهولة النسخ على حقوق المحتوى. وتوضح المحاضرة أن البرامج قديمًا كانت تباع مع الأجهزة ضمن أنظمة كاملة، ثم تصف شركات تحتفظ بالكود المصدري سرًا وتوزع الكود التنفيذي تحت قيود ترخيص.',
  'Copying a digital file can reproduce it perfectly without the effort of creating the work again. That makes easy copying a challenge for content rights. The lecture describes early software bundled with complete hardware systems, then proprietary companies retaining source code confidentially and distributing object code under licensing restrictions.'],
 ['Source Code هو الكود الذي يقرأه المبرمج؛ وObject Code تمثيل بلغة الآلة بعد الترجمة. تصحيح للسلايد 24: حقوق المؤلف يمكن أن تحمي الكود المصدري والتنفيذي، وليست مقتصرة على التنفيذي. وقد يبقى الكود المصدري سرًا تجاريًا أيضًا. السرية والترخيص وحق المؤلف مفاهيم مختلفة يمكن أن تجتمع.',
  'Source code is readable by a programmer; object code represents the translated program in machine language. Correction to slide 24: copyright can protect both source and object code, not only the executable form. Source code may also remain a trade secret. Confidentiality, licensing and copyright are distinct concepts that can coexist.']
]);
L('open-source',5,'مفتوح المصدر لا يعني بلا شروط','Open Source: Freedom Under a License',
 'المصدر المفتوح يتيح الاطلاع والتعديل وإعادة التوزيع وفق الترخيص، ويمكن بيعه.','Open source permits access, modification and redistribution under a license, and can be sold.',26,27,[
 ['تخيل برنامجًا تستطيع قراءة كوده، وفهمه، وتعديله، ثم مشاركة نسختك وفق ترخيصه. هذه طريقة مختلفة عن شركة تخفي المصدر وتتحكم في التوزيع. المصدر المفتوح ليس مجرد زر تحميل مجاني؛ المهم الحقوق التي يمنحها الترخيص.',
  'Imagine software whose code you can read, understand, modify and redistribute under its license. This differs from a company keeping the source confidential and tightly controlling distribution. Open source is not merely a free download; the permissions granted by the license are central.'],
 ['تذكر المحاضرة إتاحة المصدر والتعديل وإعادة التوزيع، وإمكان بيع البرنامج أو إعطائه، وعدم تقييد مجالات استخدامه. الحقوق تنتقل إلى من يحصلون على النسخ المعاد توزيعها دون اتفاق إضافي، ولا يفرض الترخيص قيودًا على البرامج الأخرى المصاحبة. انتبه: الالتزام بالترخيص يظل مطلوبًا؛ ومفتوح المصدر لا يعني أن السعر يجب أن يكون صفرًا.',
  'The lecture covers source availability, modification, redistribution, selling or giving away software, and unrestricted fields of use. Redistribution recipients receive these rights without an additional agreement, and the license must not restrict other software distributed alongside it. License conditions still matter; open source does not require a zero price.']
]);
L('views',6,'هل الأخلاق تغيرت أم المواقف؟','Old Values, New Situations',
 'ترى Johnson امتداد الأخلاق التقليدية، ويركز Bynum على الإمكانات الجديدة والأسئلة وفراغات السياسات.','Johnson emphasizes extending traditional ethics; Bynum emphasizes new possibilities, questions and policy vacuums.',3,6,[
 ['الصدق والعدل واحترام الناس لم تبدأ مع الحاسب. الجديد أن الحاسب يضعنا في مواقف لم تكن موجودة بهذه الصورة: قرارات آلية، وبيانات تنتقل بين دول، وأفعال تؤثر في ملايين. لذلك يسأل الشابتر: هل أخلاقيات الحاسب قديمة في بيئة جديدة، أم فيها أسئلة جديدة أيضًا؟',
  'Honesty, fairness and respect did not begin with computers. Computers put us in situations that did not previously exist in this form: automated decisions, data crossing borders and actions affecting millions. The chapter asks whether computer ethics is familiar ethics in a new setting or also involves new questions.'],
 ['حسب عرض المحاضرة، Deborah G. Johnson تقول إنها ليست جديدة بالكامل، بل امتداد للأخلاق التقليدية. وTerrell Ward Bynum يركز على أن الحاسب يتيح أفعالًا جديدة، فتظهر أسئلة وفراغات في السياسات: نستطيع فعل شيء، لكن القواعد التي ترشدنا لم تواكبه بعد. احفظ الاسم مع الفكرة، لا الاسم وحده.',
  'As presented in the lecture, Deborah G. Johnson sees computer ethics as not wholly new, but an extension of traditional ethics. Terrell Ward Bynum emphasizes new possibilities for action, bringing ethical questions and policy vacuums: we can do something before adequate guidance exists. Connect each name with its view.']
]);
L('shared-values',6,'نفس الاحترام، لكن في عالم رقمي','Shared Ethical Foundations',
 'تشترك الأخلاق التقليدية وأخلاقيات الحاسب في قيم الصدق والعدل والمسؤولية واحترام الحقوق.','Traditional and computer ethics share honesty, fairness, responsibility and respect for rights.',4,8,[
 ['احترام خصوصية شخص في الحياة يشبه احترام معلوماته وهويته الرقمية: انتقال المعلومة إلى شاشة لا يجعلها بلا صاحب أو بلا حساسية. وكذلك احترام ملكية الأشياء يساعدنا نفهم لماذا نناقش حقوق البرامج والمحتوى الرقمي.',
  'Respecting someone’s privacy in everyday life helps explain respect for digital information and identity. Moving information onto a screen does not make it ownerless or harmless to expose. Similarly, respecting physical property helps us understand concern for software and digital-content rights.'],
 ['لكن التشابه في القيمة لا يعني تطابق كل التفاصيل. نسخ برنامج دون ترخيص يختلف تقنيًا عن أخذ جهاز، ومع ذلك يثير احترام الحقوق. وظيفة أخلاقيات الحاسب تطبيق القيم على هذه التفاصيل: الخصوصية والأمن والملكية الفكرية والمسؤولية المهنية.',
  'Sharing a value does not make every detail identical. Unauthorized software copying differs technically from taking a device, yet still raises respect-for-rights questions. Computer ethics applies shared values to such details: privacy, security, intellectual property and professional responsibility.']
]);
L('reach-speed',6,'كيف يؤثر خطأ صغير على عدد كبير؟','Global Reach, Speed and Scale',
 'الانتشار العالمي والسرعة والنطاق الواسع يجعلون أثر الفعل الرقمي يتجاوز مكانه وزمنه بسرعة.','Global reach, speed and scale let digital actions spread effects rapidly beyond their original location.',9,9,[
 ['تخيل خطأ في برنامج يستخدمه أشخاص في دول كثيرة. الخطأ بدأ في مكان واحد، لكن أثره لا ينتظر عبور شخص للحدود. هذه Global Reach. وإذا انتشر الأثر سريعًا فهذه Speed، وإذا أصاب عددًا كبيرًا فهذه Scale. المصطلحات مرتبطة لكنها لا تعني الشيء نفسه.',
  'Imagine a flaw in software used across many countries. It begins in one place, but its effects do not wait for someone to cross a border: global reach. How fast effects spread is speed; how many people are affected is scale. These ideas are connected but not identical.'],
 ['هذه القوة تنشر الفائدة أيضًا، مثل إتاحة المعلومات بسرعة. لكنها تعني أن خطأ برمجيًا أو معلومة مضللة قد يسببان ضررًا واسعًا قبل أن يتدخل الناس. لذلك لا نقيم الفعل على حجمه عند البداية فقط، بل على مدى وسرعة وصول نتائجه.',
  'The same power spreads benefits, such as quick information access. It also means a software bug or misinformation may cause widespread harm before people can react. Assess an action not only by how small it begins, but also by how far and fast its consequences can travel.']
]);
L('data-memory',6,'إذا رفعت الصورة، من يتحكم فيها؟','Data Ownership, Storage and Memory',
 'ملكية البيانات والتحكم فيها قد تكون غير واضحة، وسهولة حفظها ونسخها توسع مخاطر الخصوصية.','Data ownership and control can be unclear; easy storage and copying expand privacy risks.',10,14,[
 ['رفعت صورة على منصة. صار عندنا أسئلة مختلفة: من يملك المحتوى؟ من يستطيع استخدامه؟ ومن يتحكم في نسخه أو مشاركته؟ المحاضرة تستخدم هذه الفكرة لتوضيح ملكية البيانات والموافقة والتحكم، لا لتفترض أن المنصة تملك كل ما يرفعه المستخدم.',
  'You upload a photo to a platform. Several questions follow: who owns the content, who may use it, and who controls copies or sharing? The lecture uses this situation to discuss data ownership, consent and control, not to assume that a platform owns everything users upload.'],
 ['الحاسب يخزن كميات كبيرة زمنًا طويلًا، ويجعل النسخ والمشاركة سهلين. لذلك قد تحذف نسخة ويبقى أثر في نسخ أخرى. عبارة السلايد عن أن البيانات لا تختفي تحذير من استمرار النسخ، لا قاعدة بأن حذف أي بيانات مستحيل. بقاء المعلومة يوسع مسؤولية حمايتها.',
  'Computers store large amounts of information for long periods and make copying and sharing easy. Deleting one copy may leave others. The slide’s warning that data does not disappear is best understood as a warning about persistent copies, not a claim that deleting any data is impossible. Persistence increases the importance of protecting information.']
]);
L('programmability',6,'نفس الجهاز، استخدام مختلف','Programmability, Automation and AI',
 'القابلية للبرمجة تجعل الحاسب يؤدي مهام مختلفة؛ والأتمتة والذكاء الاصطناعي يثيران أسئلة التحكم والمسؤولية.','Programmability lets computers perform different tasks; automation and AI raise questions of control and responsibility.',12,17,[
 ['الجهاز نفسه قد يشغّل برنامجًا مفيدًا أو برنامجًا يسبب ضررًا. لماذا؟ لأن البرمجيات توجه كثيرًا من سلوكه؛ هذه Programmability. لذلك للمطور دور أخلاقي في ما يجعل النظام يفعله. المقصود أهمية قرارات التصميم، وليس أن العتاد لا يؤثر في قدرات الجهاز.',
  'The same machine can run helpful software or harmful software. Programmability means software can direct it to perform many different tasks. Developers therefore carry responsibility for the behavior they design. This emphasizes design choices; it does not mean hardware has no effect on a computer’s capabilities.'],
 ['إذا نفذ النظام قرارات بسرعة وبشكل آلي، قد يصعب التدخل قبل الضرر. ومع AI تظهر مسألة التعلم من بيانات قد تكون متحيزة. السرعة تسأل عن إمكان المراجعة والتحكم؛ والأتمتة تسأل أيضًا عمن يتحمل قرارًا لم يتخذه إنسان مباشرة. قوة الحاسب تحتاج توجيهًا أخلاقيًا، لا تشغيلًا تقنيًا فقط.',
  'Fast automated decisions may be hard to interrupt before harm occurs. AI adds the possibility of learning from biased data. Speed raises oversight and control questions; automation also raises responsibility for decisions not directly made by a person. Computing power needs ethical guidance as well as technical operation.']
]);
L('anonymity',6,'هل إخفاء الهوية دائمًا سيئ؟','Connectivity, Anonymity and Accountability',
 'إخفاء الهوية قد يحمي التعبير وقد يصعب المساءلة، والاتصال العالمي يوسع المسؤولية المشتركة.','Anonymity can protect expression and complicate accountability; global connectivity expands shared responsibility.',16,21,[
 ['قد يستخدم شخص اسمًا مستعارًا ليعبّر بحرية، وقد يستخدمه آخر للتنمر أو الاحتيال. إذن Anonymity ليست شرًا تلقائيًا ولا ضمانًا للسلوك الجيد. المشكلة أن صعوبة معرفة الفاعل قد تعرقل محاسبته إذا سبب ضررًا.',
  'One person may use a pseudonym to speak freely; another may use it for bullying or fraud. Anonymity is neither automatically bad nor a guarantee of good behavior. The challenge is that identifying and holding a harmful actor accountable can become difficult.'],
 ['الاتصال يزيل حواجز المسافة ويفتح التواصل والوصول للمعلومات، لكنه يتيح أيضًا انتشار الجريمة والمراقبة والمعلومات المضللة. ولأن الفوائد والمخاطر عابرة للدول، تظهر العدالة الرقمية واختلاف الثقافات والمسؤولية الدولية. هذا سبب حاجتنا إلى أطر أخلاقية توجه التصميم والاستخدام، بدل الاكتفاء بأن النظام يعمل.',
  'Connectivity reduces distance barriers and enables communication and information access, while also enabling cybercrime, surveillance and misinformation. Benefits and risks cross borders, raising digital inequality, cross-cultural ethics and international responsibility. Ethical frameworks must therefore guide design and use, beyond simply making a system function.']
]);
L('professional-ethics',7,'المختص لا يقاس بمهارته وحدها','Professional Ethics: Skill With Integrity',
 'الأخلاقيات المهنية مبادئ توجه علاقة المهني بالعملاء والزملاء وصاحب العمل والمجتمع.','Professional ethics guides a professional’s conduct toward clients, colleagues, employers and society.',3,7,[
 ['تخيل مبرمجًا ماهرًا، لكنه يخفي أخطاء البرنامج أو يستغل بيانات العملاء. المهارة وحدها لا تجعله مهنيًا مسؤولًا. الأخلاقيات المهنية تضيف إلى سؤال هل يستطيع تنفيذ العمل سؤالًا آخر: هل ينفذه بصدق وعدل ويحترم من يتأثر به؟',
  'Imagine a skilled programmer who hides software errors or misuses client data. Skill alone does not make someone a responsible professional. Professional ethics adds another question to whether a person can do the work: do they do it honestly, fairly and with respect for affected people?'],
 ['الثقة تنمو عندما تكون صادقًا وواضحًا، والنزاهة تظهر عندما تتمسك بالمبدأ تحت الضغط أو الإغراء، والمساءلة تعني تحمل نتائج قرارك. أخلاقيات الحاسب تطبق هذه المعايير على موثوقية البرامج وأمن البيانات وعدالة الخوارزميات وشفافيتها. والهدف خدمة المصلحة العامة والحفاظ على الثقة بالمهنة.',
  'Trust grows through honesty and transparency. Integrity means maintaining principles under pressure or temptation. Accountability means answering for your decisions. Computer ethics applies these standards to software reliability, data security, algorithmic fairness and transparency, supporting the public good and confidence in the profession.']
]);
L('duties',7,'لمن تكون مسؤولًا في عملك؟','Duties, Honesty and Conflicts of Interest',
 'المسؤولية المهنية تجمع واجبات العميل وصاحب العمل والمجتمع مع الصدق وتجنب تعارض المصالح وتحمل الأخطاء.','Professional responsibility combines duties to clients, employers and society with honesty, avoiding conflicts of interest and owning mistakes.',8,10,[
 ['عميلك ينتظر نظامًا آمنًا ودقيقًا ويحفظ السرية، لكن قرارك قد يؤثر أيضًا في أشخاص ليسوا عملاءك. لهذا تجمع المحاضرة واجب صاحب العمل والعميل مع واجب المجتمع. إذا عرفت خطرًا مهمًا، فالصدق يقتضي توضيحه بدل تقديم النظام وكأنه بلا عيوب.',
  'Your client expects an accurate, secure and confidential system, but your decisions may also affect people who are not clients. The lecture therefore combines duties to employers and clients with duties to society. If you know an important limitation or risk, honesty requires communicating it rather than presenting a flawless system.'],
 ['تعارض المصالح يحدث عندما تتداخل مصلحتك الشخصية أو المالية مع حكمك المهني؛ مثل أن ترجح قرارًا لمكسبك بدل مصلحة العمل. والمساءلة تظهر إذا أخطأت: تبلغ بسرعة وتساعد على الإصلاح. ليست المسؤولية مجرد تنفيذ ما يطلبه المدير مهما كان أثره.',
  'A conflict of interest arises when a personal or financial interest interferes with professional judgment, such as favoring a choice for personal gain. Accountability becomes visible when you make a mistake: report it promptly and help correct it. Responsibility is more than obeying instructions regardless of their effects.']
]);
L('codes',7,'كيف تساعدك مدونة السلوك؟','Codes of Conduct: A Guide for Difficult Choices',
 'مدونات السلوك ترشد القرار المهني؛ ومن مبادئها المصلحة العامة والصدق والعدل والخصوصية والكفاءة.','Codes of conduct guide professional decisions through public interest, honesty, fairness, privacy and competence.',11,13,[
 ['أحيانًا تستطيع تنفيذ طلب تقني، لكنك تشك في عدالته أو ضرره. مدونة السلوك تعطيك معايير تناقش بها القرار بدل الاعتماد على المزاج. تذكر المحاضرة ACM، أي Association for Computing Machinery، وIEEE-CS، أي IEEE Computer Society، بوصفهما جهتين تقدمان إرشادات مهنية.',
  'Sometimes you can implement a technical request but question its fairness or harm. A code of conduct gives you standards for discussing the decision instead of relying on personal mood. The lecture names ACM, the Association for Computing Machinery, and IEEE-CS, the IEEE Computer Society, as sources of professional guidance.'],
 ['اربط المبادئ بتصرفات: المصلحة العامة تعني تقليل الضرر، والصدق يعني عدم تزوير النتائج أو انتحال عمل الآخرين، والعدل يعني تجنب التمييز، والخصوصية والسرية تعني حماية المعلومات الحساسة، والكفاءة تعني تحديث مهاراتك واتباع الممارسات الجيدة. المدونة تساعدك تختار وتبرر، وليست مجرد أسماء للحفظ.',
  'Connect each principle with behavior: public interest means reducing harm; honesty means avoiding falsified results and plagiarism; fairness means avoiding discrimination; privacy and confidentiality mean protecting sensitive information; competence means maintaining skills and good practice. A code supports choices and their justification, rather than merely supplying names to memorize.']
]);
L('breach',7,'إذا تسربت البيانات، هل نخفي الخبر؟','Responding Responsibly to a Data Breach',
 'التعامل المهني مع التسرب يجمع الإبلاغ والإصلاح والشفافية وحماية المتضررين ومنع تكراره.','A professional breach response combines reporting, repair, transparency, user protection and prevention.',14,15,[
 ['تخيل أن بيانات مستخدمين شخصية ومالية أصبحت متاحة للآخرين. قد تخاف المؤسسة على سمعتها، لكن إخفاء الحادث لا يعالج الخطر على الناس. الحالة في المحاضرة تركز على المساءلة والشفافية وحماية المستخدم، ومنها خطر سرقة الهوية وانتهاك الخصوصية.',
  'Imagine personal and financial user information becoming accessible to others. An organization may fear reputational damage, but hiding the incident does not address people’s risk. The lecture’s case emphasizes accountability, transparency and user protection, including identity theft and privacy harm.'],
 ['التصرف المسؤول يشمل إبلاغ الجهة أو المشرف المناسب، والمساعدة في معرفة الثغرات وإصلاحها، والتواصل الصادق مع المستخدمين والجهات المعنية، واقتراح حماية أقوى مستقبلًا. تختلف أدوار المطور والإدارة ومسؤول النظام، لكن لا يحل المشكلة أن يلقي كل واحد المسؤولية على الآخر.',
  'A responsible response includes reporting to the appropriate authority or supervisor, helping identify and repair vulnerabilities, communicating honestly with users and relevant regulators, and improving future safeguards. Developers, administrators and managers have different roles, but passing responsibility between them does not solve the problem.']
]);
L('bias-response',7,'كيف نصلح نظامًا يظلم المتقدمين؟','Responding to Bias in an AI System',
 'معالجة تحيز الذكاء الاصطناعي تتطلب فحص البيانات وتصحيح النموذج والشفافية عن النتائج.','Responding to AI bias requires investigating data, correcting the model and communicating findings transparently.',16,17,[
 ['قد يرفض نظام توظيف شخصًا مؤهلًا بسبب جنسه أو عرقه، لأن بيانات التدريب حملت نمطًا متحيزًا. كلمة آلي لا تعني عادلًا. العدل يركز على الفرص المنصفة، والشفافية على فهم سبب القرار، والمسؤولية على دور من صمم النظام ودربه وشغله.',
  'A hiring system may reject a qualified person because of gender or race after learning a biased pattern from training data. Automated does not mean fair. Fairness concerns equitable opportunity, transparency concerns understanding decisions, and responsibility concerns those who designed, trained and deployed the system.'],
 ['المحاضرة تقترح التحقيق في مصدر البيانات وتحديد التحيز، ثم إعادة التدريب أو التصميم باستخدام بيانات متنوعة وممثلة، مع عرض النتائج بوضوح واتخاذ إجراء تصحيحي. تغيير اسم النظام أو إخفاء النتيجة لا يغير سبب الظلم؛ المطلوب معالجة ما ينتج القرار غير العادل.',
  'The lecture recommends investigating data sources and bias, then retraining or redesigning with diverse, representative data while communicating findings and taking corrective action. Renaming the system or hiding results does not address unfairness. The response must tackle what produces the unfair decision.']
]);
L('piracy-response',7,'البرنامج يعمل، لكن هل استخدامه مرخص؟','Software Piracy and Ethical Alternatives',
 'قرصنة البرامج تتجاوز شروط الإذن والترخيص؛ والتصرف المهني احترام الحقوق واختيار استخدام مرخص.','Software piracy disregards permission and licensing; professional conduct respects rights and uses licensed options.',18,19,[
 ['اشترت جهة ترخيصًا لا يغطي كل أجهزتها، ثم ثبتت البرنامج على أجهزة إضافية بلا الإذن المطلوب. تشغيل النسخة بنجاح لا يثبت أن استخدامها مرخص. تربط المحاضرة ذلك بحقوق الملكية والصدق واحترام جهد المبدع، وتعرضه كسلوك غير أخلاقي وغير قانوني في حالتها.',
  'An organization has a license that does not cover all its computers, yet installs the software on additional machines without the required permission. A working copy is not proof of a valid license. The lecture connects this with intellectual property, honesty and respect for creators, describing its case as unethical and illegal.'],
 ['التصرف المهني رفض استخدام أو توزيع البرامج غير المرخصة، وتشجيع شراء التراخيص المناسبة، وتوعية الزملاء، أو اقتراح بديل مفتوح المصدر أو مجاني بترخيص مناسب. لا تخلط البديل المجاني بالنسخة المقرصنة: الأول يمنح صاحبه إذن الاستخدام، والثاني يتجاوز الإذن.',
  'Professional responses include refusing unlicensed use or distribution, encouraging proper licenses, educating colleagues, or suggesting open-source or freely licensed alternatives. A legitimately free option differs from a pirated copy: one provides permission, while the other disregards it.']
]);
L('lifelong-learning',7,'المسؤولية تستمر بعد تسليم البرنامج','Ethics Throughout Development and Learning',
 'المهنية الأخلاقية تجمع الوعي بالمخاطر والابتكار المسؤول والمساءلة والتعلم المستمر.','Ethical professionalism combines risk awareness, responsible innovation, accountability and lifelong learning.',20,23,[
 ['لو انتظرت نهاية المشروع لتسأل عن الخصوصية أو العدالة، فقد تكون المشكلة دخلت في التصميم من البداية. لذلك تجعل المحاضرة التفكير الأخلاقي جزءًا من التصميم والتطوير والاختبار والنشر. الابتكار الجيد يراعي السلامة والشمول وحقوق الناس وتأثيره على الفرص والعمل والمعلومات.',
  'If you wait until a project ends to ask about privacy or fairness, the problem may already be built into its design. The lecture places ethical reflection throughout design, development, testing and deployment. Responsible innovation considers safety, inclusion, rights, employment, opportunity and access to information.'],
 ['والتعلم المستمر ليس شهادة تحصل عليها ثم تتوقف. التقنيات والتحديات تتغير، لذلك تحدث مهاراتك ومعرفتك، وتتعاون مع الآخرين، وتعترف بالخطأ وتتعلم منه. الفكرة أن يبقى حكمك المهني مناسبًا لما تعمل عليه، وأن تخدم التقنية المجتمع، لا مكسب جهة واحدة فقط.',
  'Lifelong learning is not a qualification earned once and then forgotten. Technologies and challenges change, so professionals update knowledge and skills, collaborate, admit mistakes and learn from them. The aim is sound judgment for current work and technology that serves society rather than only one organization’s gain.']
]);

/* One short distinction and one applied situation per lesson; answers rotate. */
function Q(lessonId,prompt,promptEn,choices,explain,explainEn){
 const l=lessons.find(x=>x.id==='ethics-'+lessonId),n=questions.length,shift=n%4;
 const options=choices.map((_,i)=>choices[(i-shift+4)%4]);
 questions.push({id:'ethics-q'+String(n+1).padStart(2,'0'),lessonId:l.id,ch:l.ch,type:'mcq',prompt,promptEn,
  options:options.map(x=>x[0]),optionsEn:options.map(x=>x[1]),correct:shift,explain,explainEn,
  source:{...l.source},sourcePages:[...l.sourcePages]});
}
Q('evolution','بماذا ترتبط قضايا الثمانينيات في المحاضرة؟','Which issues does the lecture associate with the 1980s?',[
 ['انتشار الحاسب الشخصي والقرصنة والفيروسات','Personal computers, piracy and viruses'],['الأسلحة ذات الذكاء العام','Weapons with general intelligence'],['الاستخدام العسكري والعلمي وحده','Military and scientific use alone'],['ربط الدماغ بالحاسب','Brain–computer interfaces']],
 'انتشار الأجهزة في المنازل والمكاتب وسع قضايا نسخ البرامج والفيروسات والمسؤولية المهنية.','Computers entering homes and offices expanded concerns about software copying, viruses and professional responsibility.');
Q('evolution','من قدم مصطلح أخلاقيات الحاسب في السبعينيات حسب الملف؟','Who introduced the term Computer Ethics in the 1970s according to the lecture?',[
 ['والتر مانر','Walter Maner'],['جون لوك','John Locke'],['روبرت موريس','Robert Morris'],['إدوارد سنودن','Edward Snowden']],
 'يربط الملف Walter Maner بالمصطلح؛ Locke يناقش حقوق الملكية، وموريس وسنودن مثالان لحالات أخرى.','The lecture links Walter Maner to the term. Locke concerns property rights, while Morris and Snowden illustrate other cases.');
Q('ai-responsibility','نظام توظيف يرفض فئة مؤهلة بسبب نمط في بيانات قديمة. ما القضية الأقرب؟','A hiring system rejects a qualified group because of a pattern in old data. What is the main issue?',[
 ['التحيز الخوارزمي','Algorithmic bias'],['الفجوة الرقمية','Digital divide'],['النفايات الإلكترونية','E-waste'],['العلامة التجارية','Trademark']],
 'الموقف عن قرار غير منصف تعلمه النظام؛ ليس عن غياب الإنترنت أو التخلص من الأجهزة.','The situation concerns learned unfair decisions, not lack of Internet access or discarded devices.');
Q('ai-responsibility','أي سؤال يركز على المساءلة بدل شفافية القرار؟','Which question focuses on accountability rather than decision transparency?',[
 ['من يتحمل نتيجة القرار ويصلح الضرر؟','Who answers for the decision and addresses harm?'],['كيف وصل النظام إلى القرار؟','How did the system reach the decision?'],['ما لون واجهة النظام؟','What color is the interface?'],['كم ملفًا يخزنه النظام؟','How many files does the system store?']],
 'المساءلة تبحث المسؤولية عن النتائج؛ فهم سبب القرار يركز على الشفافية.','Accountability concerns responsibility for outcomes; understanding a decision’s reasoning concerns transparency.');
Q('social-media','منصة تعرض لك باستمرار آراء تشبه رأيك حتى يبدو أن الجميع متفق. ما الوصف؟','A platform repeatedly shows views like yours until everyone seems to agree. What describes this?',[
 ['غرفة صدى','Echo chamber'],['سر تجاري','Trade secret'],['ملك عام','Public domain'],['إفصاح مسؤول','Responsible disclosure']],
 'غرفة الصدى تعزز رؤية جانب واحد؛ كثرة تكراره لا تثبت اتفاق الجميع أو صحة المعلومة.','An echo chamber reinforces one side; repetition does not establish universal agreement or truth.');
Q('social-media','تجمع منصة بيانات لتكوين ملف عنك دون توضيح الاستخدام. ما القلق الأخلاقي؟','A platform profiles you using collected data without explaining its use. What is the concern?',[
 ['الخصوصية والموافقة الواعية','Privacy and informed consent'],['نهاية مدة البراءة','Patent expiry'],['إعادة تدوير الأجهزة','Device recycling'],['تمييز اسم المنتج','Product branding']],
 'البيانات الشخصية واستخدامها دون وضوح يرتبطان بالخصوصية والموافقة، حتى لو كانت المنصة مفيدة.','Unclear use of personal data concerns privacy and consent, even when the platform provides benefits.');
Q('foresight','فريق يناقش مخاطر التحيز قبل إطلاق نظام توظيف. ماذا يمارس؟','A team discusses bias risks before releasing a hiring system. What is it practicing?',[
 ['الاستشراف الأخلاقي','Ethical foresight'],['الإبلاغ عن مخالفة حدثت','Whistleblowing about existing misconduct'],['قرصنة البرامج','Software piracy'],['حماية علامة خدمية','Service-mark protection']],
 'توقع الأثر قبل النشر ومحاولة تقليل الضرر هو الاستشراف الأخلاقي.','Anticipating effects before deployment and seeking to reduce harm is ethical foresight.');
Q('foresight','أطلق تطبيق للتواصل، ثم ساعد استخدامه على نشر الإشاعات دون قصد مصمميه. ما المفهوم؟','An app built for communication helps spread rumors without its designers intending that effect. Which concept applies?',[
 ['نتيجة غير مقصودة','Unintended consequence'],['حق أداء علني','Public-performance right'],['علامة تجارية','Trademark'],['كفاءة مهنية','Professional competence']],
 'الهدف الأصلي والتأثير الفعلي اختلفا؛ النتيجة غير المقصودة قد تحدث رغم النية الجيدة.','The intended purpose and actual effect differ; unintended consequences can occur despite good intentions.');
Q('emerging-tech','روبوت رعاية يساعد كبار السن. أي سؤال أخلاقي يناسب المثال؟','A care robot assists older people. Which ethical question fits this example?',[
 ['هل يحفظ الكرامة ويراعي الاعتماد والتعاطف؟','Does it respect dignity, dependency and empathy?'],['هل يحمي اسم سلعة من التقليد؟','Does it protect a product brand from imitation?'],['هل هو ملف موسيقى مشترك؟','Is it a shared music file?'],['هل انتهت براءة اختراعه حتمًا؟','Has its patent necessarily expired?']],
 'المحاضرة تربط روبوتات الرعاية بالكرامة والتعاطف والاعتماد، لا بالفائدة العملية وحدها.','The lecture connects care robots with dignity, empathy and dependency, beyond practical usefulness.');
Q('emerging-tech','طائرة تختار وتهاجم هدفًا دون موافقة بشرية. ما السؤال الأخلاقي الأبرز؟','A drone selects and attacks a target without human approval. What is the key ethical question?',[
 ['من يتحمل المسؤولية عن ضرر المدنيين؟','Who is responsible for harm to civilians?'],['كيف نميز العلامة الخدمية؟','How do we identify a service mark?'],['هل مشاركة الموسيقى سهلة؟','Is music easy to share?'],['هل كل المستخدمين يملكون إنترنت؟','Do all users have Internet access?']],
 'هذا المثال يبرز التحكم البشري والمساءلة عن نتائج الأسلحة الذاتية.','This example highlights human control and accountability for autonomous-weapon outcomes.');
Q('new-tech-risks','استخدام الوجه وDNA للتعرف على الأشخاص يثير أساسًا ماذا؟','Using faces and DNA to identify people primarily raises which issues?',[
 ['الموافقة والخصوصية والمراقبة','Consent, privacy and surveillance'],['العرض العام للأغاني فقط','Only public display of songs'],['ترتيب طبقات البرمجيات','Software-layer ordering'],['انتهاء حق الاختراع تلقائيًا','Automatic invention-right expiry']],
 'القياسات الحيوية تستخدم معلومات حساسة، ولذلك تربطها المحاضرة بهذه الحقوق والمخاطر.','Biometrics uses sensitive information, which is why the lecture links it to these rights and risks.');
Q('new-tech-risks','أي تقييم يراعي فوائد التقنيات ومخاطرها معًا؟','Which assessment considers both technological benefits and risks?',[
 ['قد تكون blockchain شفافة مع بقاء مخاطر الاحتيال والطاقة','Blockchain can be transparent while fraud and energy risks remain'],['الشفافية تمنع كل احتيال تلقائيًا','Transparency automatically prevents all fraud'],['الواقع الافتراضي لا يؤثر في سلوك المستخدم','Virtual reality cannot affect user behavior'],['الفائدة تلغي الحاجة إلى موافقة المستخدم','Usefulness removes the need for user consent']],
 'صفة إيجابية واحدة لا تلغي بقية المخاطر؛ تذكر المحاضرة الاحتيال وغسل الأموال والطاقة مع blockchain.','One positive feature does not remove other risks; the lecture lists fraud, money laundering and energy concerns for blockchain.');
Q('cyber-ethics','وجد باحث ثغرة، ويريد إبلاغ الجهة والتنسيق بما يقلل استغلالها. ما المفهوم؟','A researcher wants to report a vulnerability and coordinate to reduce exploitation. Which concept applies?',[
 ['الإفصاح المسؤول','Responsible disclosure'],['التنمر الرقمي','Cyberbullying'],['حق النسخ','Reproduction right'],['الملكية العامة','Public domain']],
 'الفكرة هي التعامل مع الثغرة بما يدعم الإصلاح ويقلل الضرر، لا استغلالها لأن الدخول ممكن.','The aim is to support repair and reduce harm, not exploit a flaw merely because access is possible.');
Q('cyber-ethics','موظف يقول: أستطيع الدخول إلى البيانات، إذن يحق لي استخدامها لأي غرض. ما الخطأ؟','An employee says: I can access the data, so I may use it for any purpose. What is wrong?',[
 ['القدرة على الوصول لا تساوي الإذن بالاستخدام','Ability to access is not permission to use'],['كل وصول تقني ممنوع حتى مع الإذن','All technical access is forbidden even with permission'],['الموافقة تخص العلامات فقط','Consent concerns only trademarks'],['الفضول يلغي المسؤولية عن الضرر','Curiosity removes responsibility for harm']],
 'السؤال الأخلاقي عن الإذن والغرض والضرر، وليس القدرة التقنية وحدها.','Ethical assessment considers permission, purpose and harm, not technical ability alone.');
Q('historical-cases','ما الدرس الذي يوضحه Morris Worm؟','What lesson does the Morris Worm illustrate?',[
 ['وصف العمل بأنه تجربة لا يلغي المسؤولية عن ضرره','Calling an action an experiment does not remove responsibility for harm'],['كل مشاركة ملفات تعد استخدامًا عادلًا','All file sharing is fair use'],['كل معلومات المؤسسة ملك عام','All organizational information is public domain'],['القرصنة تحمي الملكية الفكرية','Piracy protects intellectual property']],
 'تعرض المحاضرة الدودة كتجربة سببت تعطيلًا حقيقيًا؛ النية وحدها لا تحسم تقييم الأثر.','The lecture describes an experiment causing real disruption; intention alone does not settle evaluation of its impact.');
Q('historical-cases','الإبلاغ عن ممارسات غير أخلاقية داخل مؤسسة يرتبط بأي مفهوم ومعضلة؟','Reporting unethical organizational practices relates to which concept and dilemma?',[
 ['الإبلاغ عن المخالفات: الولاء مقابل المصلحة العامة','Whistleblowing: loyalty versus the public good'],['براءة الاختراع: الإخفاء مقابل التخزين','Patenting: secrecy versus storage'],['التدوير: السعر مقابل النسخ','Recycling: price versus copying'],['غرفة الصدى: الخصوصية مقابل العلامة','Echo chamber: privacy versus branding']],
 'المبلغ قد يتحمل مخاطر، بينما يحاول خدمة المساءلة والمصلحة العامة.','A whistleblower may face risks while seeking accountability and the public good.');
Q('divide-environment','طالب لا يستطيع حضور الدروس لضعف الإنترنت وآخر يفتقر للمهارات الرقمية. ما القضية المشتركة؟','One student lacks reliable Internet and another lacks digital skills. What issue connects them?',[
 ['الفجوة الرقمية','Digital divide'],['تعارض المصالح','Conflict of interest'],['الأعمال المشتقة','Derivative works'],['العلامة الخدمية','Service mark']],
 'الفجوة تشمل الوصول إلى التقنية والمهارات اللازمة للاستفادة منها، لا امتلاك جهاز فقط.','The divide includes technology access and skills needed to benefit from it, not device ownership alone.');
Q('divide-environment','أي قرار ينسجم مع الحوسبة الخضراء؟','Which decision aligns with green computing?',[
 ['إطالة عمر الأجهزة وتقليل الطاقة والتدوير المناسب','Extend device life, reduce energy use and recycle properly'],['استبدال الأجهزة السليمة باستمرار','Continuously replace functioning devices'],['تجاهل أثر التصنيع والتخلص من الأجهزة','Ignore manufacturing and disposal impacts'],['اعتبار الطاقة مجانية بيئيًا','Treat energy use as environmentally costless']],
 'الأثر البيئي يشمل التصنيع والاستخدام والتخلص؛ تقليل الضرر عبر المراحل يدعم الاستدامة.','Environmental effects span production, use and disposal; reducing harm across these stages supports sustainability.');
Q('ownership','كيف تفسر حجة Locke التي تعرضها المحاضرة؟','How does the lecture present Locke’s argument?',[
 ['للإنسان حق في نفسه وعمله وما يحصل عليه بجهده','People have rights to themselves, their labor and what they obtain through it'],['كل إبداع يجب أن يبقى سريًا دائمًا','Every creation must remain secret forever'],['كل برنامج يجب أن يباع بلا ترخيص','Every program must be sold without a license'],['التقنية تلغي حق صاحب العمل الفكري','Technology cancels creators’ rights']],
 'تعتمد الحجة على الشخص والعمل ونتاج الجهد؛ وليست وصفًا لطريقة حماية واحدة.','The argument concerns the person, labor and its results, rather than prescribing one protection method.');
Q('ownership','لماذا نناقش حدود حماية الملكية الفكرية إلى جانب فوائدها؟','Why discuss limits to intellectual-property protection as well as benefits?',[
 ['للموازنة بين استفادة المبدع واستفادة المجتمع من المعرفة','To balance creator benefit with society’s benefit from knowledge'],['لأن الإبداع لا قيمة له','Because creation has no value'],['لأن كل نسخ مسموح تلقائيًا','Because all copying is automatically permitted'],['لأن الملك العام يعني معلومات سرية','Because public domain means secret information']],
 'الحماية تشجع الإبداع وتتيح الاستفادة المالية، والملك العام يتيح للآخرين الاستفادة والبناء.','Protection supports creation and financial reward; public-domain availability lets others benefit and build on knowledge.');
Q('trade-secret','شركة تحافظ على قائمة عملاء سرية تمنحها ميزة. أي حماية تناسب الوصف؟','A company safeguards a confidential customer list that gives it an advantage. Which protection fits?',[
 ['سر تجاري','Trade secret'],['علامة خدمية','Service mark'],['براءة منشورة بالضرورة','Necessarily a published patent'],['عمل في الملك العام','Public-domain work']],
 'المعلومة السرية ذات الميزة التنافسية هي جوهر السر التجاري، وقائمة العملاء من أمثلة الملف.','Confidential information providing competitive advantage is central to trade secrets; customer lists are a lecture example.');
Q('trade-secret','أي تصرف يتفق مع المحافظة على سر تجاري؟','Which behavior supports maintaining a trade secret?',[
 ['اتخاذ إجراءات فعلية لمنع كشف المعلومات','Take active measures to prevent disclosure'],['نشر تفاصيله للجميع ثم تسميته سرًا','Publish all details and still call it secret'],['الاعتماد على لون الشعار فقط','Rely only on the logo color'],['اعتبار كل فكرة براءة دون إفصاح','Treat every idea as a patent without disclosure']],
 'تؤكد المحاضرة أن الاحتفاظ بالحماية يتطلب عملًا يحفظ السرية، لا مجرد تسمية.','The lecture emphasizes active confidentiality measures rather than merely naming information secret.');
Q('marks','شركة تريد تمييز اسم سلعتها عن المنتجات الأخرى. ما النوع الأقرب؟','A company wants to distinguish its product name from competing goods. Which category fits?',[
 ['علامة تجارية','Trademark'],['سر تجاري','Trade secret'],['براءة لطريقة التصنيع','Patent on a manufacturing method'],['حق أداء علني','Public-performance right']],
 'العلامة تعرف بمصدر السلعة؛ لا تحمي آلية صنعها كما تفعل حماية الاختراع.','A mark identifies the source of goods rather than protecting how an invention works.');
Q('marks','ما الفرق الذي تعرضه المحاضرة بين Trademark وService Mark؟','What distinction does the lecture make between a trademark and a service mark?',[
 ['الأولى تميز سلعة والثانية خدمة','The first identifies goods and the second services'],['الأولى سرية والثانية كود تنفيذي','The first is secret and the second executable code'],['الأولى براءة والثانية حق نسخ','The first is a patent and the second a reproduction right'],['لا تتعلق أي منهما بهوية المصدر','Neither concerns source identity']],
 'تشتركان في التمييز بالمصدر، ويختلف ما إذا كانت العلامة لسلعة أو خدمة.','Both identify a source; the distinction is whether goods or services are identified.');
Q('patents','أي مقارنة صحيحة بين البراءة والسر التجاري؟','Which comparison between a patent and a trade secret is correct?',[
 ['البراءة تتضمن وصفًا عامًا للاختراع؛ والسر يعتمد على السرية','A patent publicly describes the invention; a trade secret relies on confidentiality'],['كلاهما يتطلب نشر كل التفاصيل للجميع','Both require publishing every detail to everyone'],['البراءة مجرد شعار','A patent is merely a logo'],['السر التجاري تنتهي حمايته بعد عشرين سنة بالضرورة','A trade secret necessarily expires after twenty years']],
 'الفرق الذي تؤكده المحاضرة هو الإفصاح في البراءة مقابل حفظ السرية في السر التجاري.','The lecture’s key contrast is disclosure for patents and confidentiality for trade secrets.');
Q('patents','حسب المحاضرة، ماذا يحدث بعد انتهاء مدة البراءة التي تذكرها بعشرين سنة؟','According to the lecture, what happens after its stated twenty-year patent term expires?',[
 ['يستطيع الآخرون استخدام أفكار الاختراع','Others may use the invention’s ideas'],['تصبح تفاصيل الاختراع سرية تلقائيًا','The invention’s details automatically become secret'],['يتحول الاختراع إلى علامة خدمية','The invention becomes a service mark'],['يصبح كل كتاب متعلق به بلا حقوق','Every related book loses its copyright']],
 'انتهاء الحق الحصري يتيح الاستفادة من أفكار الاختراع؛ لا يلغي تلقائيًا حقوق أعمال أخرى.','Expiry of exclusivity permits use of the invention’s ideas; it does not automatically cancel rights in other works.');
Q('copyright','أي عبارة تشرح الفرق بين الفكرة وتعبيرها؟','Which statement explains the distinction between an idea and its expression?',[
 ['الفكرة العامة لبرنامج تختلف عن كوده ونصوصه الأصلية','A general software idea differs from its original code and text'],['امتلاك كود يعني امتلاك كل فكرة مشابهة','Owning code means owning every similar idea'],['حق المؤلف يحمي الأفكار المجردة وحدها','Copyright protects only abstract ideas'],['البرنامج لا يمكن أن يكون عملًا فكريًا','Software cannot be an intellectual work']],
 'حق المؤلف يحمي التعبير الأصلي، لا يمنح احتكارًا للفكرة المجردة.','Copyright protects original expression rather than granting a monopoly on an abstract idea.');
Q('copyright','أي مجموعة تطابق الحقوق الخمسة المذكورة في الملف؟','Which set matches the five rights listed in the lecture?',[
 ['النسخ والتوزيع والعرض والأداء والأعمال المشتقة','Reproduction, distribution, display, performance and derivative works'],['السرية والطاقة والاتصال والذاكرة والسرعة','Secrecy, energy, connectivity, memory and speed'],['الخصوصية والعدالة والتدوير والتدريب والتوظيف','Privacy, fairness, recycling, training and hiring'],['البيع وحده دون نسخ أو توزيع','Sale alone without reproduction or distribution']],
 'توضح القائمة أن الحقوق أوسع من حق النسخ وحده وتشمل الأعمال المشتقة.','The list shows that the rights extend beyond copying alone and include derivative works.');
Q('fair-use','أي مثال أقرب إلى أمثلة الاستخدام العادل في المحاضرة؟','Which example is closest to the lecture’s fair-use examples?',[
 ['اقتباس قصير لمناقشة العمل ونقده ضمن الظروف المناسبة','A short quotation to discuss and criticize a work in appropriate circumstances'],['توزيع كل الكتب بلا قيود لأنك طالب','Unrestricted distribution of all books because you are a student'],['إلغاء اسم المؤلف وبيع عمله باسمك','Remove the author’s name and sell the work as yours'],['اعتبار أي عمل منشور ملكًا عامًا','Treat every published work as public domain']],
 'يذكر الملف الاقتباسات للتعليم والنقد والبحث، مع بقاء الاستخدام استثناء مرتبطًا بالظروف.','The lecture lists quotations for teaching, criticism and research; fair use remains a context-dependent exception.');
Q('fair-use','قال طالب: ما دام هدفي تعليميًا فنسخ أي كمية مسموح دائمًا. ما التقييم؟','A student says an educational purpose always permits copying any amount. How should this be assessed?',[
 ['غير صحيح؛ الهدف التعليمي وحده لا يحسم الاستخدام العادل','Incorrect; educational purpose alone does not establish fair use'],['صحيح لأن التعليم يلغي كل الحقوق','Correct because education removes all rights'],['صحيح فقط إذا حذف اسم المؤلف','Correct only if the author’s name is removed'],['غير صحيح لأن كل اقتباس ممنوع دائمًا','Incorrect because every quotation is always forbidden']],
 'التوضيح يرفض التعميمين: ليس كل نسخ تعليمي مسموحًا، وليس كل اقتباس ممنوعًا.','The clarification rejects both extremes: not all educational copying is allowed, and not all quotation is forbidden.');
Q('software-protection','أي عبارة صحيحة عن Source Code وObject Code؟','Which statement about source and object code is correct?',[
 ['المصدري يقرأه المبرمج، والتنفيذي تمثيل بلغة الآلة؛ وقد تحمي الحقوق كليهما','Source is programmer-readable and object code is machine-language representation; copyright can protect both'],['المصدري لا يمكن أن تشمله حقوق المؤلف','Source code can never receive copyright protection'],['هما اسمان لعلامة المنتج فقط','They are only names for a product brand'],['إخفاء المصدر يلغي كل ترخيص','Keeping source confidential removes licensing']],
 'هذا يصحح تبسيط السلايد 24: المصدر والتنفيذي صورتان للبرنامج، والسرية مفهوم مستقل.','This corrects slide 24: source and object code represent the program, while confidentiality is a distinct concept.');
Q('software-protection','يمكن نسخ ملف رقمي بشكل مطابق بسهولة. ماذا نستنتج أخلاقيًا؟','A digital file can be copied perfectly with ease. What follows ethically?',[
 ['سهولة النسخ لا تثبت الإذن بنسخه أو توزيعه','Ease of copying does not establish permission to copy or distribute'],['الإمكان التقني يمنح كل الحقوق','Technical possibility grants all rights'],['كل نسخة رقمية ملك عام','Every digital copy is public domain'],['الترخيص يخص الأجهزة وحدها','Licensing concerns hardware alone']],
 'المحاضرة تربط سهولة النسخ بتحديات الحماية، لا بإلغاء حقوق صاحب العمل.','The lecture treats easy copying as a protection challenge, not cancellation of the creator’s rights.');
Q('open-source','أي وصف أدق لبرنامج مفتوح المصدر؟','Which description best fits open-source software?',[
 ['يمكن قراءة مصدره وتعديله وإعادة توزيعه وفق ترخيصه','Its source can be read, modified and redistributed under its license'],['أي برنامج مجاني ولو كان مصدره مغلقًا','Any free-of-charge program even with closed source'],['برنامج يمنع كل تعديل على المصدر','Software forbidding all source modification'],['نسخة مدفوعة تم تجاوز ترخيصها','A paid program with its license bypassed']],
 'المهم حقوق المصدر والتعديل والتوزيع، لا السعر وحده ولا تجاوز الترخيص.','Source, modification and redistribution rights matter, rather than price alone or bypassing a license.');
Q('open-source','هل بيع برنامج مفتوح المصدر يناقض وصفه؟','Does selling open-source software contradict its status?',[
 ['لا؛ تسمح المحاضرة بالبيع أو الإعطاء مع الالتزام بالترخيص','No; the lecture allows selling or giving it away under the license'],['نعم؛ يجب أن يكون السعر صفرًا دائمًا','Yes; its price must always be zero'],['نعم؛ لأن المصدر المفتوح يعني قرصنة','Yes; open source means piracy'],['لا؛ لذلك يجوز تجاهل كل شروطه','No; therefore all license conditions may be ignored']],
 'الحرية في المصدر المفتوح تخص الحقوق التي يمنحها الترخيص، ولا تعني سعرًا إلزاميًا أو غياب الشروط.','Open-source freedom concerns licensed rights, not a mandatory price or absence of conditions.');
Q('views','أي رأي تنسبه المحاضرة إلى Deborah G. Johnson؟','Which view does the lecture attribute to Deborah G. Johnson?',[
 ['أخلاقيات الحاسب امتداد للأخلاق التقليدية إلى مواقف جديدة','Computer ethics extends traditional ethics to new situations'],['كل القيم الأخلاقية بدأت مع الإنترنت','All ethical values began with the Internet'],['الحاسب لا يثير أي سؤال أخلاقي','Computers raise no ethical questions'],['الأخلاق تختص بالأجهزة القديمة','Ethics concerns only old devices']],
 'تؤكد Johnson، حسب الملف، أن المجال ليس جديدًا بالكامل بل يمد القيم إلى مواقف الحوسبة.','Johnson, as presented in the file, emphasizes continuity with traditional ethics in computing situations.');
Q('views','تقنية تتيح فعلًا جديدًا ولا توجد قواعد كافية ترشد استخدامه. ما المفهوم المرتبط بعرض رأي Bynum؟','Technology enables a new action without adequate guiding rules. Which concept connects with the lecture’s Bynum discussion?',[
 ['فراغ في السياسات','Policy vacuum'],['حق العرض العام','Public-display right'],['براءة منتهية','Expired patent'],['نفايات إلكترونية','E-waste']],
 'القدرة سبقت الإرشادات المناسبة؛ هذه هي فكرة فراغ السياسات في العرض.','The capability has outpaced adequate guidance, illustrating a policy vacuum.');
Q('shared-values','أي مثال يوضح اشتراك الأخلاق العامة وأخلاقيات الحاسب في قيمة واحدة؟','Which example shows a shared value between general and computer ethics?',[
 ['احترام خصوصية الشخص وحماية هويته الرقمية','Respecting personal privacy and protecting digital identity'],['اعتبار البيانات الرقمية بلا حقوق','Treating digital data as having no rights'],['إلغاء الصدق عند العمل على الحاسب','Dropping honesty when using computers'],['اعتبار السرعة بديلًا للعدالة','Treating speed as a substitute for fairness']],
 'البيئة تغيرت لكن قيمة احترام الخصوصية مشتركة.','The setting changes, while respect for privacy remains a shared value.');
Q('shared-values','ما العلاقة الأدق بين نسخ برنامج بلا إذن وأخذ شيء مادي؟','What is the most accurate relation between unauthorized software copying and taking a physical item?',[
 ['يختلفان تقنيًا لكن كليهما يثير احترام الحقوق','They differ technically but both raise respect-for-rights issues'],['هما متطابقان في كل التفاصيل','They are identical in every detail'],['اختلافهما يلغي الأخلاق الرقمية','Their difference eliminates digital ethics'],['النسخ لا يمكن أن يثير أي حق','Copying cannot raise any rights issue']],
 'الأساس الأخلاقي المشترك لا يقتضي تجاهل اختلاف تفاصيل البيئة الرقمية.','A shared ethical foundation does not require ignoring digital differences.');
Q('reach-speed','خطأ في دولة واحدة أصاب مستخدمين بدول أخرى. أي خاصية يبرزها المثال؟','A flaw in one country harms users in other countries. Which feature does this emphasize?',[
 ['الانتشار العالمي','Global reach'],['السر التجاري','Trade secret'],['تعارض المصالح','Conflict of interest'],['العلامة الخدمية','Service mark']],
 'التركيز هنا على عبور التأثير للحدود؛ سرعة وصوله وعدد المتضررين جانبان مرتبطان آخران.','The emphasis is cross-border impact; speed and number affected are related but distinct aspects.');
Q('reach-speed','معلومة مضللة تصل إلى ملايين خلال ثوان. أي خاصيتين يبرزهما الوصف؟','Misinformation reaches millions within seconds. Which two features are highlighted?',[
 ['السرعة والنطاق الواسع','Speed and scale'],['السرية والبراءة','Secrecy and patenting'],['العرض والأداء العامان','Public display and performance'],['التدوير والعلامة','Recycling and branding']],
 'خلال ثوان تشير إلى السرعة، وملايين تشير إلى النطاق؛ الانتشار لا يثبت صحة المعلومة.','Within seconds indicates speed; millions indicates scale. Reach does not establish truth.');
Q('data-memory','سؤال: من يحق له استخدام الصور المرفوعة إلى منصة؟ يتعلق أساسًا بماذا؟','Who may use photos uploaded to a platform? What does this question mainly concern?',[
 ['ملكية البيانات والتحكم والموافقة','Data ownership, control and consent'],['طاقة التصنيع وحدها','Manufacturing energy alone'],['مدة براءة كل صورة','The patent term of each photo'],['شكل اسم الشركة فقط','Only the appearance of the company name']],
 'رفع المحتوى لا يحسم وحده من يملكه أو كيف يحق استخدامه.','Uploading content alone does not settle ownership or permitted uses.');
Q('data-memory','لماذا يوسع التخزين الرقمي مخاطر الخصوصية؟','Why can digital storage expand privacy risks?',[
 ['لأن البيانات قد تبقى طويلًا وتتعدد نسخها ومشاركتها','Data can persist and be copied and shared'],['لأن حذف أي بيانات مستحيل في كل الأحوال','Deleting any data is impossible in all circumstances'],['لأن التخزين يمنح الجميع إذن الاستخدام','Storage grants everyone permission to use data'],['لأن المعلومات القديمة لا تحتاج حماية','Older information needs no protection']],
 'التحذير عن استمرار النسخ وانتشارها، وليس ادعاء استحالة كل حذف.','The warning concerns persistent and distributed copies, not the impossibility of all deletion.');
Q('programmability','الجهاز نفسه يؤدي مهام مختلفة عند تغيير برنامجه. ما الخاصية؟','The same machine performs different tasks when its program changes. Which property is this?',[
 ['القابلية للبرمجة','Programmability'],['الملك العام','Public domain'],['حق الأداء','Performance right'],['الفجوة الجغرافية','Geographical divide']],
 'تغيير البرمجيات يوجه السلوك، ولهذا تهم قرارات المطور الأخلاقية.','Software changes direct behavior, which makes developers’ ethical choices important.');
Q('programmability','قرار آلي يسبب ضررًا قبل أن يستطيع شخص إيقافه. ما القلق المناسب؟','An automated decision causes harm before a person can stop it. Which concern fits?',[
 ['التحكم البشري والمسؤولية عن الأثر','Human control and responsibility for effects'],['اختيار صوت العلامة التجارية فقط','Only choosing a trademark sound'],['تحويل كل برنامج إلى ملك عام','Making every program public domain'],['غياب أي دور للمصمم','Absence of any designer responsibility']],
 'تجمع الأتمتة والسرعة سؤال إمكان التدخل مع سؤال من يتحمل القرار ونتائجه.','Automation and speed raise both intervention and responsibility questions.');
Q('anonymity','ما التقييم المتوازن لإخفاء الهوية؟','What is a balanced assessment of anonymity?',[
 ['قد يحمي التعبير وقد يصعب محاسبة المسيء','It can protect expression and make harmful actors harder to hold accountable'],['يضمن دائمًا سلوكًا أخلاقيًا','It always guarantees ethical behavior'],['لا يمكن أن يخدم حرية التعبير','It can never support free expression'],['يلغي مسؤولية من يؤذي الآخرين','It removes responsibility for harming others']],
 'تعرض المحاضرة المنفعة والمخاطر معًا، ولا تجعل إخفاء الهوية خيرًا أو شرًا مطلقًا.','The lecture presents benefits and risks rather than treating anonymity as entirely good or bad.');
Q('anonymity','لماذا لا يكفي أن نقول النظام يعمل ثم نتجاهل أخلاقياته؟','Why is saying the system works not enough to ignore ethics?',[
 ['قد يعمل تقنيًا مع الإضرار بالخصوصية أو العدالة أو فرص الوصول','It may function while harming privacy, fairness or access'],['لأن كل نظام يعمل يعد غير أخلاقي','Every functioning system is unethical'],['لأن الأخلاق تمنع كل ابتكار','Ethics forbids all innovation'],['لأن الاتصال يلغي أثر القرارات','Connectivity removes the effects of decisions']],
 'نجاح الوظيفة التقنية لا يثبت أن تصميمها واستخدامها يحترمان الناس.','Technical functionality does not establish respectful design and use.');
Q('professional-ethics','مبرمج ماهر يخفي أخطاء مؤثرة عن العميل. ما الذي ينقصه؟','A skilled programmer hides significant errors from a client. What is lacking?',[
 ['الصدق والنزاهة المهنية','Professional honesty and integrity'],['القدرة على تشغيل الحاسب فقط','Only the ability to operate a computer'],['زيادة سرعة النسخ فقط','Only faster copying'],['إخفاء هوية المستخدمين','User anonymity']],
 'المهارة لا تعوض إخفاء المخاطر؛ المهنية تشمل السلوك المسؤول لا الإنجاز التقني فقط.','Skill does not excuse concealing risks; professionalism includes responsible conduct.');
Q('professional-ethics','أي وصف يميز النزاهة المهنية؟','Which description best illustrates professional integrity?',[
 ['التمسك بالمبدأ حتى عند الضغط أو المكسب الشخصي','Maintaining principles under pressure or personal temptation'],['تغيير النتائج لإرضاء المدير','Changing results to please a manager'],['إخفاء كل خطأ حفاظًا على السمعة','Hiding every error to preserve reputation'],['الاعتماد على المهارة دون مسؤولية','Relying on skill without responsibility']],
 'النزاهة سلوك أخلاقي متسق، وتساعد مع الصدق والمساءلة على بناء الثقة.','Integrity is consistent ethical conduct that supports trust alongside honesty and accountability.');
Q('duties','اختار مختص موردًا لمكسب مالي شخصي بدل التقييم المهني. ما المشكلة؟','A professional chooses a supplier for personal financial gain instead of professional evaluation. What is the issue?',[
 ['تعارض المصالح','Conflict of interest'],['الاستخدام العادل','Fair use'],['الفجوة الرقمية','Digital divide'],['إعادة التدوير','Recycling']],
 'تداخل المصلحة الشخصية مع الحكم المهني هو تعارض المصالح.','A personal interest interfering with professional judgment is a conflict of interest.');
Q('duties','أي تصرف يحقق المسؤولية المهنية عند اكتشاف خطأ؟','Which response fulfills professional responsibility after discovering an error?',[
 ['الإبلاغ عنه سريعًا والعمل على إصلاحه مع توضيح المخاطر','Report promptly, help fix it and explain risks'],['إخفاؤه ما دام العميل لم يسأل','Hide it unless the client asks'],['اعتبار أثره على المجتمع خارج المسؤولية دائمًا','Always treat social effects as outside responsibility'],['تزوير النتيجة لتبدو صحيحة','Falsify the result to make it look correct']],
 'المساءلة تشمل تحمل الخطأ والإبلاغ والتصحيح؛ والواجب يتجاوز المصلحة الضيقة للمؤسسة.','Accountability includes owning, reporting and correcting errors, beyond narrow organizational interests.');
Q('codes','ما وظيفة مدونة السلوك؟','What is the purpose of a code of conduct?',[
 ['توفير معايير ترشد القرار والسلوك المهني','Provide standards guiding professional decisions and behavior'],['ضمان صحة كل برنامج تلقائيًا','Automatically guarantee every program is correct'],['استبدال كل حكم مهني باسم المنظمة','Replace all professional judgment with an organization’s name'],['السماح بتجاهل المجتمع إذا أمر المدير','Allow ignoring society whenever a manager instructs it']],
 'المدونة إطار للقرار والمسؤولية، وليست أداة تصحح البرامج أو تلغي التفكير.','A code is a framework for decisions and responsibility, not a tool that fixes software or removes judgment.');
Q('codes','أي مبدأ يرتبط بتحديث المهارات واتباع الممارسات الجيدة؟','Which principle concerns maintaining skills and following good practices?',[
 ['الكفاءة المهنية','Professional competence'],['الحق في الأعمال المشتقة','Derivative-work right'],['الملكية العامة','Public domain'],['غرفة الصدى','Echo chamber']],
 'الكفاءة تتطلب استمرار المعرفة والقدرة على تقديم عمل آمن وموثوق، لا الاكتفاء بخبرة قديمة.','Competence requires current knowledge and reliable, secure work rather than relying only on past experience.');
Q('breach','تخفي شركة تسربًا حتى تحمي سمعتها. ما المبدأ المتضرر بوضوح؟','A company hides a breach to protect its reputation. Which principle is clearly harmed?',[
 ['الشفافية والصدق مع المتأثرين','Transparency and honesty toward affected people'],['سهولة نسخ المحتوى','Ease of copying content'],['حماية اسم العلامة وحدها','Brand-name protection alone'],['حرية تعديل المصدر','Freedom to modify source']],
 'إخفاء الحادث يحجب معلومات مهمة لحماية المستخدمين، ولا يحل الثغرة أو الضرر.','Concealment withholds information relevant to user protection and does not fix the flaw or harm.');
Q('breach','أي استجابة أكمل لتسرب بيانات؟','Which is the more complete breach response?',[
 ['الإبلاغ والإصلاح والتواصل الصادق وتحسين الحماية','Report, repair, communicate honestly and improve safeguards'],['تغيير اسم المنتج فقط','Only rename the product'],['إلقاء اللوم دون إصلاح','Assign blame without repair'],['إصلاح الثغرة مع تزوير ما حدث','Repair the flaw while falsifying the incident']],
 'الحالة تجمع معالجة المشكلة الحالية مع المسؤولية والوقاية من تكرارها.','The case combines addressing present harm with accountability and future prevention.');
Q('bias-response','ما أول اتجاه مناسب للتحقيق في نظام توظيف متحيز؟','What is an appropriate investigative focus for a biased hiring system?',[
 ['فحص مصادر البيانات وتحديد نمط التحيز','Examine data sources and identify the bias'],['تغيير لون الواجهة','Change the interface color'],['إخفاء حالات الرفض','Hide rejection cases'],['افتراض أن القرار الآلي عادل دائمًا','Assume automated decisions are always fair']],
 'يبدأ فهم السبب بمراجعة البيانات والتحيز، ثم تعالج المشكلة في التدريب أو التصميم.','Understanding the cause involves data and bias investigation, followed by training or design corrections.');
Q('bias-response','أي معالجة تتفق مع الحالة في المحاضرة؟','Which correction matches the lecture’s case?',[
 ['إعادة التدريب أو التصميم ببيانات متنوعة وممثلة وإعلان النتائج بوضوح','Retrain or redesign with diverse, representative data and communicate findings'],['الإبقاء على البيانات وتغيير اسم النظام فقط','Keep the data and only rename the system'],['تحميل المتقدمين مسؤولية التحيز','Blame applicants for the bias'],['وقف كل توضيح لأسباب القرار','Stop explaining decisions entirely']],
 'الإجراء التصحيحي يعالج السبب ويجمع العدل والشفافية والمسؤولية.','Corrective action addresses the cause and combines fairness, transparency and responsibility.');
Q('piracy-response','نسخة برنامج تعمل على أجهزة إضافية لا يغطيها الترخيص. هل عملها يثبت جواز استخدامها؟','A program runs on extra computers not covered by its license. Does functioning prove permission?',[
 ['لا؛ النجاح التقني مختلف عن الإذن والترخيص','No; technical functionality differs from permission and licensing'],['نعم؛ كل نسخة تعمل تعد مرخصة','Yes; every working copy is licensed'],['نعم؛ إذا كان المستخدم موظفًا','Yes; if the user is an employee'],['لا؛ لأن كل برنامج مدفوع غير أخلاقي','No; because all paid software is unethical']],
 'الحالة تتعلق بتجاوز نطاق الترخيص، وليس بقدرة البرنامج على التشغيل أو كونه مدفوعًا.','The issue is exceeding license permissions, not the program’s ability to run or its price.');
Q('piracy-response','أي بديل مهني عند غياب ترخيص مناسب؟','Which is a professional alternative when a suitable license is missing?',[
 ['الحصول على ترخيص أو اختيار بديل يسمح بالاستخدام المطلوب','Obtain a license or choose an alternative permitting the intended use'],['تجاوز الحماية ثم إخفاء الأمر','Bypass protection and conceal it'],['توزيع النسخة على أجهزة أكثر','Distribute the copy to more computers'],['افتراض أن المجانية والقرصنة متطابقتان','Assume freely licensed software and piracy are identical']],
 'البديل المرخص يحترم الإذن، وقد يكون مفتوح المصدر أو مجانيًا بترخيص مناسب.','A licensed alternative respects permission and may be open-source or freely licensed.');
Q('lifelong-learning','متى ينبغي التفكير في الأخلاق داخل مشروع تقني؟','When should ethical reflection occur in a technology project?',[
 ['أثناء التصميم والتطوير والاختبار والنشر','During design, development, testing and deployment'],['بعد وصول شكوى فقط','Only after a complaint'],['بعد نهاية المشروع دون إمكانية تغيير','Only after completion when changes are impossible'],['لا حاجة إليه إذا نجح التشغيل','It is unnecessary if the system runs']],
 'إدخال الأخلاق عبر المراحل يساعد على التعرف على المشكلات قبل تثبيتها في المنتج.','Ethical reflection across stages helps recognize problems before they become embedded in the product.');
Q('lifelong-learning','ما معنى التعلم المستمر للمختص؟','What does lifelong learning mean for a professional?',[
 ['تحديث المعرفة والمهارات والتعلم من الخطأ مع تغير التحديات','Update knowledge and skills and learn from mistakes as challenges change'],['اعتبار الشهادة القديمة كافية لكل تقنية','Treat an old qualification as sufficient for every technology'],['تجنب الاعتراف بالأخطاء','Avoid admitting mistakes'],['تفضيل الابتكار مهما كان الضرر','Prefer innovation regardless of harm']],
 'المحاضرة تربط التعلم المستمر بالكفاءة والمساءلة ومواكبة التقنيات والتحديات الأخلاقية.','The lecture links lifelong learning with competence, accountability and changing technologies and ethical challenges.');

Marjaa.registerCourse({id:'csc2201',code:'CSC 2201',name:'أخلاقيات الحاسب',en:'Computer Ethics',
 description:'افهم أثر التقنية على الناس بمواقف بسيطة من المحاضرات ٤–٧.',
 descriptionEn:'Understand technology’s effects on people through simple situations from Lectures 4–7.',
 progressKey:'marjaa-ethics-progress-v1',lessonStyle:'explanation',
 chapters:[
  {id:4,title:'تطور القضايا الأخلاقية',en:'Evolution of Computer Ethics',desc:'كيف كبرت القضايا، ومن يستفيد ومن يتضرر؟',descEn:'How issues grew, and who benefits or is harmed.'},
  {id:5,title:'الملكية الفكرية',en:'Intellectual Property',desc:'افهم حقوق الإبداع والفروق بين طرق حمايته.',descEn:'Understand creative rights and the differences between protections.'},
  {id:6,title:'ما الذي يميز أخلاقيات الحاسب؟',en:'What Makes Computer Ethics Different?',desc:'قيم مألوفة في مواقف رقمية واسعة وسريعة.',descEn:'Familiar values in fast, far-reaching digital situations.'},
  {id:7,title:'الأخلاقيات المهنية',en:'Professional Ethics',desc:'كيف يتصرف المختص بمسؤولية ونزاهة؟',descEn:'How professionals act with responsibility and integrity.'}
 ],lessons,questions,
 reviewNote:'شرح مبسط للمحاضرات الأربع المرفقة، مع أمثلة توضيحية وأسئلة لفهم الفكرة وليست أسئلة اختبار مؤكدة. التعريف المختصر في البطاقات والقاموس، والشرح في الدروس.',
 reviewNoteEn:'Plain-language explanations of the four supplied lectures, with illustrative examples and understanding questions, not confirmed exam questions. Short definitions live in flashcards and the glossary; lessons explain the ideas.',
 clarifications:[
  {lessonId:'ethics-software-protection',page:24,href:'https://www.copyright.gov/comp3/chap700/ch700-literary-works.pdf',note:'Copyright can protect both source and object code; secrecy is a distinct protection.'},
  {lessonId:'ethics-fair-use',page:19,href:'https://www.copyright.gov/fair-use/more-info.html',note:'Educational purpose does not automatically establish fair use.'}
 ]
});
})();
