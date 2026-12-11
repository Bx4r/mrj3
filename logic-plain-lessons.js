/* Short explanations for Digital Logic, with the move and its reason side by side. */
(()=>{
'use strict';
const course=Marjaa.courses.get('cne2302');
const short=window.MarjaaLessonExplanations.cne2302;
const paragraph=(text,en)=>({type:'paragraph',text,en});
const examples={
 'terms':[
  "اقرأ A' «عكس A»، و+ «أو»، والحروف المتجاورة «و». إذا A=1 وB=0، فـB'=1، ولذلك AB'=1. في OR واحد يكفي، وفي AND لازم الجميع يكون 1.",
  "Read A' as NOT A, + as OR, and adjacent letters as AND. If A=1 and B=0, then B'=1, so AB'=1. OR needs one true input. AND needs them all.",
  "A=1, B=0  →  B'=1\nA+B=1      AB=0      AB'=1"
 ],
 'laws':[
  "مع OR أو AND تقدر تبدّل ترتيب المدخلات أو مكان الأقواس إذا العملية نفسها. أما A(B+C) فاقرأها «A مع B أو A مع C»، ولذلك A لازم تظهر في الحدين.",
  "With OR or AND, you can swap input order or regroup the same operation. Read A(B+C) as “A with B or A with C,” so A belongs in both products.",
  "A+B=B+A      AB=BA\nA+(B+C)=(A+B)+C      A(BC)=(AB)C\nA(B+C)=AB+AC"
 ],
 'rules':[
  "في OR الصفر ما يغيّر النتيجة والواحد يحسمها. في AND العكس: الواحد ما يغيّرها والصفر يحسمها. عشان كذا A(B+B') تصير A·1 ثم A.",
  "For OR, zero changes nothing and one settles the result. For AND, one changes nothing and zero settles it. That is why A(B+B') becomes A·1, then A.",
  "R1 A+0=A     R2 A+1=1\nR3 A·0=0     R4 A·1=A\nR5 A+A=A     R6 A+A'=1\nR7 AA=A      R8 AA'=0\nR9 (A')'=A",
  "تكرار الشرط ما يضيف شيئًا. وبين A وعكسها واحد فقط صحيح، وعكس العكس يرجّعك للأصل.",
  "Repeating a condition adds nothing. Exactly one of A and A' is true, and double negation restores A."
 ],
 'absorption':[
  "في A+AB، إذا اشتغلت A يكفي الحد الأول، وإذا طفت A يطفي AB معها. أما في A+A'B، فحين تطفئ A يكفي B، لذلك تصير A+B.",
  "In A+AB, A already covers every case where AB is true. In A+A'B, when A is off, B alone decides the result, so it becomes A+B.",
  "R10  A+AB=A\nR11  A+A'B=A+B\nR12  (A+B)(A+C)=A+BC",
  "لفهم السطر الأخير، إذا A=1 ينجح القوسان. إذا A=0 ما يبقى إلا B وC، ولازم الاثنين يكونون 1.",
  "In the last line, A=1 makes both brackets true. If A=0, only B and C remain, and both must be 1."
 ],
 'demorgan':[
  "إذا النفي فوق قوس كامل، فكّه بتبديل العملية وقلب كل جزء. فقولك «مو الاثنين شغالين» يعني واحد على الأقل مطفّي. خلّ الأقواس قدامك عشان تعرف وش داخل النفي.",
  "When negation covers a whole bracket, swap the operation and negate each part. “Not both are on” means at least one is off. Keep the brackets so the scope stays clear.",
  "(AB)' = A'+B'\n(A+B)' = A'B'\n(AB'+A'B)' = (A'+B)(A+B') = A'B'+AB",
  "في آخر مثال، بعد التوزيع AA' وBB' يصيران صفرًا. الحدّان الباقيان يعطيان XNOR، يعني المدخلين متساويين.",
  "In the last example, expansion leaves AA' and BB' as zero. The remaining terms give XNOR, true when the inputs match."
 ],
 'circuit-table':[
  "علّم كل سلك وسيط باسم، وابدأ من أول بوابة. هنا C وD يدخلان AND، ثم نضم الناتج إلى B بـOR، وآخر AND تشترط A=1.",
  "Label each intermediate wire and start at the first gate. Here C and D enter AND, that result joins B through OR, and the final AND requires A=1.",
  "G1=CD\nG2=B+G1\nX=A(B+CD)\n1011 → 1(0+1·1) → 1",
  "في جدول ABCD اكتب ١ للصف 1011 وللصفوف الأربعة اللي تبدأ بـ11. سائر الصفوف صفر.",
  "In the ABCD table, put 1 at 1011 and the four rows starting with 11. All other rows are zero."
 ],
 'algebra-simplify':[
  "اشتغل على جزء واحد في كل سطر. وسّع الأقواس، بعدين شِل الحد المكرر، وبعدها اسأل: هل هذا الحد يضيف حالة جديدة؟ هنا B يغطي كلًا من AB وBC.",
  "Change one part per line. Expand brackets, remove repeated terms, then ask whether a term adds a new true case. Here B already covers both AB and BC.",
  "AB+A(B+C)+B(B+C)\n= AB+AB+AC+BB+BC   [DL]\n= AB+AC+B+BC      [R5, R7]\n= B+AC            [R10 twice]",
  "الحل الجديد يحتاج AND لـAC، ثم OR مع B. إذا اختلف الناتج في أي صف عن الدائرة الأصلية، فالتبسيط غلط.",
  "The new circuit needs AND for AC, then OR with B. If any output row differs from the original circuit, the simplification is wrong."
 ],
 'forms':[
  "اقرأ آخر عملية تسويها. في AB+C'D أول شيء AND لكل حد، والأخير OR، فهذه SOP. في (A+B')(C+D) أول شيء OR داخل الأقواس، والأخير AND، فهذه POS.",
  "Look at the last operation. AB+C'D ANDs each term and ends in OR, so it is SOP. (A+B')(C+D) ORs each bracket and ends in AND, so it is POS.",
  "SOP: AB + C'D     → AND → OR\nPOS: (A+B')(C+D)  → OR  → AND",
  "الحرف المفرد مثل C' ممكن يكون حدًا. إذا النفي يغطي حدًا كاملًا مثل (AB)'، فكّه قبل التصنيف.",
  "A single literal such as C' can be a term. Remove a whole-term negation such as (AB)' before classifying it."
 ],
 'standard':[
  "إذا السؤال قال «قياسي»، عدّ الحروف في كل حد. عندك A وB وC؟ لازم الثلاثة تظهر في كل حد. AB' وحده يسمح بأي C، فافصله إلى حالتين C=0 وC=1.",
  "If the question says “canonical,” count the variables in each term. For A, B and C, every term needs all three. AB' alone allows either C value, so split it into two cases.",
  "AB' = AB'C' + AB'C\n(A'+C) = (A'+B+C)(A'+B'+C)",
  "القياسي يطلب كل الحروف. التبسيط عادة يحذف حروفًا، لذلك انتبه لأيّهما يطلب السؤال.",
  "Canonical form requires all variables. Minimizing often removes variables, so read which form the question asks for."
 ],
 'general-sop':[
  "ابدأ من النفي الخارجي. في المثال، يقلب OR إلى AND، وعكس عكس A+B يرجّع القوس كما هو. بعدها وزّع C' على A وعلى B.",
  "Start with the outer negation. Here it changes OR to AND, and double negation restores A+B. Then distribute C' to both A and B.",
  "((A+B)'+C)'\n= ((A+B)')'C'\n= (A+B)C'\n= AC'+BC'"
 ],
 'standard-sop':[
  "الحد AB' يشتغل في حالتين لأن C ما عليه شرط. اضربه في C+C'، وهي 1. لما توزّع تظهر الحالتان بدون ما تغيّر الدالة.",
  "AB' is true in two cases because C is unrestricted. Multiply by C+C', which is 1. Distributing lists both cases without changing the function.",
  "AB'+A'BC\n= AB'(C+C')+A'BC\n= AB'C + AB'C' + A'BC = Σm(3,4,5)",
  "لقراءة رقم حد يساوي 1، العادي يمثّل 1 والمنفي 0. مثال A'BC يطابق 011، أي الصف ٣.",
  "For a true minterm, uncomplemented means 1 and complemented means 0. A'BC matches 011, row 3."
 ],
 'standard-pos':[
  "القوس A'+C ناقص B. أضف BB' لأنه صفر، ثم فكّه إلى قوسين. واحد فيه B والثاني فيه B'. كذا تمثّل حالتي B وتحفظ مكان الأصفار.",
  "A'+C is missing B. Add BB', which is zero, then split into two sums. One has B and the other B'. This preserves the zeros for both B values.",
  "Q+BB' = (Q+B)(Q+B')   [R12]\n(A'+C)(A+B+C')\n= (A'+B+C)(A'+B'+C)(A+B+C')\n= ΠM(1,4,6)",
  "اقرأ حد الصفر بالعكس: الحرف العادي 0، والمنفي 1. مثلًا A'+B+C يساوي صفر عند 100.",
  "Read zero terms in reverse: uncomplemented means 0 and complemented means 1. A'+B+C is zero at 100."
 ],
 'truth-forms':[
  "في جدول الحقيقة، خذ صفوف الناتج 1 إذا يطلب SOP، وصفوف الناتج 0 إذا يطلب POS. هدفك تكتب حدًا يطابق صفًا واحدًا بالضبط.",
  "From a truth table, use the output-1 rows for SOP and output-0 rows for POS. Each canonical term represents exactly one row.",
  "Row ABC=101\nIf X=1: AB'C       (minterm)\nIf X=0: (A'+B+C')  (maxterm)",
  "جرّب التعويض بـ101. الضرب يصير 1، لكن قوس الجمع يصير 0. من هنا يبان سبب اختلاف النفي بين الاثنين.",
  "Substitute 101. The product becomes 1 and the sum becomes 0. That is why the complement pattern reverses."
 ],
 'sop-pos':[
  "إذا قالوا نفس الدالة، لا تقلب الناتج. اكتب الصفوف اللي أعطاك، وخذ الباقي للصيغة الثانية. لو الواحدات 1 و4 و7، إذًا كل الصفوف الثانية أصفار.",
  "For the same function, keep the outputs unchanged. List the given rows and use the remaining rows for the other form. If 1, 4 and 7 are true, every other row is zero.",
  "ABC rows:   0 1 2 3 4 5 6 7\nOutput:     0 1 0 0 1 0 0 1\nΣm(1,4,7) = ΠM(0,2,3,5,6)"
 ],
 'kmap-layout':[
  "كل خلية هي صف من جدول الحقيقة. اكتب 00، 01، 11، 10 على الجهة اللي فيها متغيران. كذا الجارتان تختلفان في خانة واحدة، حتى أول وآخر صف أو عمود.",
  "Each cell is a truth-table row. Label two-variable axes 00, 01, 11, 10. Neighbors then differ in just one bit, including the first and last rows or columns.",
  "AB × C   0   1\n00      m0  m1\n01      m2  m3\n11      m6  m7\n10      m4  m5",
  "الخلايا القطرية ما تتجاور. في خريطة أربعة متغيرات، الأركان الأربعة ممكن تجتمع لأن الحافتين تلتفان في الاتجاهين.",
  "Diagonal cells are not adjacent. In a four-variable map, the four corners can group because both axes wrap."
 ],
 'map-sop':[
  "إذا الحد فيه الحروف كلها، علّم خلية واحدة. إذا حرف ناقص، علّم كل الحالات الممكنة له. عشان كذا A' وحدها تملأ أربع خلايا في خريطة ABC.",
  "A full product marks one cell. If a variable is missing, mark all values it can take. That is why A' alone marks four cells of an ABC map.",
  "X=A'+AB'+ABC'\nA'   → 0,1,2,3\nAB'  → 4,5\nABC' → 6\nX=1 at 0–6. X=0 at 7.",
  "لو السؤال أعطاك جدولًا، انقل الواحدات مباشرة إلى الخلايا المطابقة.",
  "If you are given a table, copy its ones directly to the matching cells."
 ],
 'group-sop':[
  "لفّ الواحدات بمستطيلات حجمها 1 أو 2 أو 4 أو 8 أو 16. غطِّ كل واحد بدون إدخال صفر. داخل كل مجموعة شطب الحرف اللي تغيّر، واحتفظ بالثابت.",
  "Circle ones in rectangles of 1, 2, 4, 8 or 16 cells. Cover every one without including a zero. Drop changing variables and keep the fixed ones.",
  "Σm(0,1,4,6)\n{0,1} = {000,001} → A'B' (C changes)\n{4,6} = {100,110} → AC'  (B changes)\nX=A'B'+AC'",
  "المجموعات ممكن تتداخل أو تلتف حول الحافة. إذا احتجت تغطية خلية يتيمة لفّها وحدها، لكن تأكد أولًا أنها ما تقدر تنضم لمجموعة أكبر.",
  "Groups may overlap or wrap around edges. Use a singleton only after checking whether that cell can join a larger useful group."
 ],
 'dont-care':[
  "خانة X مسموح تستعملها إذا تكبّر مجموعة وتختصر الحل. ممكن تتركها. مثال: إذا عندك ١ في الخليتين 0 و1 وX في 2 و3، خذ الأربع مع بعض.",
  "Use an X cell if it lets you make a larger group and shorten the result. You can leave it unused. For example, if 0 and 1 are ones and 2 and 3 are X, group all four.",
  "ABC: {000,001,010,011}\nWith X: A'\nWithout using X: A'B'",
  "الاختصار ممكن يغيّر خرج خانات X فقط. الواحد والصفر المطلوبان لازم يبقون كما هما.",
  "The simplification may change outputs only at X cells. Required ones and zeros must stay intact."
 ],
 'group-pos':[
  "نفس مستطيلات كارنوف، بس لفّ الأصفار. احذف الحرف اللي يتغيّر. في قوس POS اكتب الثابت 0 عادي والثابت 1 منفي، عشان القوس يصير صفر على المجموعة.",
  "Use the same map rectangles but group the zeros. Drop changing variables. In a POS sum, write fixed 0 uncomplemented and fixed 1 complemented so the sum is zero for its group.",
  "Zeros: 0,1,5\n{0,1}: A=0,B=0 → (A+B)\n{1,5}: B=0,C=1 → (B+C')\nX=(A+B)(B+C')",
  "الخلية 1 دخلت في المجموعتين. هذا عادي. اجمع الحروف داخل كل قوس، ثم اضرب الأقواس في بعض.",
  "Cell 1 belongs to both groups, which is allowed. OR literals inside each bracket, then AND the brackets."
 ],
 'map-convert':[
  "استخدم نفس الخريطة مرتين. لو الأصفار 0 و1 و5، املأ الباقي بالواحدات. لفّ الأصفار تطلع POS، ولفّ الواحدات تطلع SOP للدالة نفسها.",
  "Use the same map twice. With zeros at 0, 1 and 5, fill the others with ones. Group zeros for POS and ones for SOP of the same function.",
  "Zeros {0,1},{1,5} → (A+B)(B+C')\nOnes  {2,3,6,7},{4,6} → B+AC'"
 ],
 'review-route':[
  "أول سؤال اسأله لنفسك: وش أعطاني ووش طلب؟ إذا قوس منفي، ابدأ بدي مورغان. إذا عطاك جدول، اقرأ الواحدات لـSOP أو الأصفار لـPOS. وإذا عطاك خريطة، شوف وش يطلب تجمع.",
  "First ask what you are given and what you must produce. For negated brackets, start with De Morgan. From a table, read ones for SOP or zeros for POS. On a map, group the value the target form needs.",
  "Whiteboard example:\nX=[(A'+B+C')(A+B+C')(A'+B+C)(BC+A'B'C')']'\n= AB'C+A'B'C+AB'C'+BC+A'B'C'\n= B'C+BC+B'C'   [factor A+A']\n= C+B'C'        [factor B+B']\n= C+B'          [R11]",
  "في مثال السبورة كل عامل داخل النفي الخارجي ينقلب. العامل الأخير منفي أصلًا، فيروح عنه النفي المزدوج. بعدها جمّع الحدود المتشابهة.",
  "In the board example, complement each factor under the outer negation. The last factor is already negated, so its double negation cancels. Then group like terms."
 ],
 'circuit-types':[
  "في الجامع، نفس الأرقام تعطي نفس الناتج كل مرة. أما العداد فممكن توصله نبضة الآن وتطلع قيمة مختلفة على حسب كم نبضة جته قبل. الفرق هو حفظ الحالة.",
  "An adder gives the same result for the same inputs every time. A counter receiving the same pulse can give a different value depending on earlier pulses. The difference is stored state.",
  "Combinational: adder, decoder, multiplexer\nSequential: latch, register, counter"
 ],
 'and-or':[
  "ارسم بوابة لكل حد صغير، بعدين صِل المخارج. إذا التعبير SOP، كل حد AND وبعدهم OR. إذا POS، كل قوس OR وبعدهم AND. مثلًا B' يعني حط عاكس على B قبل البوابة.",
  "Draw a gate for each small term, then connect the outputs. SOP uses AND for each product and OR at the end. POS uses OR for each bracket and AND at the end. B' takes an inverter on B first.",
  "SOP: A'BC+AB'C'\nX=OR(AND(A',B,C),AND(A,B',C'))\nPOS: (A+B')(B+C+D)(A'+D)\nX=AND(OR(A,B'),OR(B,C,D),OR(A',D))"
 ],
 'nand':[
  "تبغى تجمع حدّين P وQ؟ أول NAND تعطيك P'، والثانية Q'. شبّك الاثنين في NAND أخيرة: تنفي ضرب المتممين، فيطلع P+Q. لو احتجت عكس مدخل، اربطه في جهتي NAND.",
  "Need to OR P and Q? The first two NANDs produce P' and Q'. A final NAND negates their product, giving P+Q. Tie both NAND inputs to a signal when you need to invert it.",
  "NOT A = NAND(A,A)\nAND(A,B) = NOT(NAND(A,B))\nOR(A,B) = NAND(A',B')\nNOR(A,B) = NOT(NAND(A',B'))\nSOP: NAND(P',Q') = (P'Q')' = P+Q",
  "كل NOT هنا تنرسم بـNAND مربوطة المدخلين. احذف عاكسين فقط إذا كانوا وراء بعض على السلك نفسه.",
  "Build each NOT here with tied-input NAND. Cancel two inverters only when they are consecutive on the same wire."
 ],
 'nor':[
  "تبغى تضرب قوسَي جمع S وT؟ أول طبقة NOR تعطي S' وT'. شبّكهم في NOR أخيرة، فترجع الدائرة S·T.",
  "Need to AND two sums S and T? The first NOR level gives S' and T'. Feed them to a final NOR, obtaining S·T.",
  "NOT A = NOR(A,A)\nOR(A,B) = NOT(NOR(A,B))\nAND(A,B) = NOR(A',B')\nNAND(A,B) = NOT(NOR(A',B'))\nPOS: NOR(S',T') = (S'+T')' = ST",
  "إذا احتجت B'، اربط B في مدخلي NOR للحصول على النفي. هذا يقابل طريقة NAND لكن للصيغة POS.",
  "For B', tie B to both NOR inputs. This is the counterpart of the NAND method for POS."
 ],
 'xor-xnor':[
  "مع مدخلين، XOR تقول «مختلفين؟» وXNOR تقول «نفس بعض؟». صفّا الاختلاف 01 و10، فاكتب حد ضرب لكل صف واجمعهم.",
  "For two inputs, XOR asks “different?” and XNOR asks “equal?” The different rows are 01 and 10. Write a product for each and OR them.",
  "AB:      00 01 10 11\nXOR:      0  1  1  0  → A'B+AB'\nXNOR:     1  0  0  1  → A'B'+AB"
 ],
 'timing':[
  "ارسم خطًا عموديًا عند كل تغير في أي مدخل، ثم خذ القيم في الفراغ بين خطين. في مثال السلايد نحتاج نحسب (A'+B) و(C+D) أول، وبعدها نضرب الناتجين.",
  "Mark each input change with a vertical line, then read the values in the interval between two lines. In the slide example, compute (A'+B) and (C+D) first, then AND their results.",
  "X=(A'+B)(C+D)\n0000 → 1·0 = 0\n0001 → 1·1 = 1\n1001 → 0·1 = 0",
  "في ورقة الرسم تقدر تكتب خرج كل بوابة تحت مدخلاتها، أو تستعمل جدول الحقيقة لكل فترة. في هذه المسائل نفترض ما فيه تأخير للبوابات.",
  "On the diagram, write each intermediate output below its inputs or use a truth table for each interval. These exercises ignore gate delays."
 ]
};
for(const lesson of course.lessons){
 const entry=lesson.id.startsWith('logic45-')?examples[lesson.id.slice('logic45-'.length)]:undefined;
 if(!entry){
  const pair=short[lesson.id];
  if(!pair)continue;
  lesson.teachingBlocks=[paragraph(...pair),...[lesson.code,lesson.exampleCode].filter(Boolean).map(text=>({type:'code',text})),...(lesson.tip&&lesson.tipEn?[paragraph(lesson.tip,lesson.tipEn)]:[])];
  continue;
 }
 const [ar,en,example,reason,reasonEn]=entry;
 const figures=lesson.teachingBlocks.filter(b=>b.type==='figure');
 lesson.teachingBlocks=[paragraph(ar,en),{type:'code',text:example},...(reason?[paragraph(reason,reasonEn)]:[]),...figures];
}
course.reviewNote='ابدأ بالفكرة والمثال، ثم اختر نموذج الميد أو ورقة المسائل من «مصدر التدريب».';
course.reviewNoteEn='Start with the idea and example, then choose the exam paper or a solved problem set under Practice source.';
})();
