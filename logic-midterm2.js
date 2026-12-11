/* Supplied Logic Lectures 4–5. Stable additions to the shared course. */
(()=>{
'use strict';
const course=Marjaa.courses.get('cne2302');
course.chapters.push(
 {id:4,title:'الجبر البولياني والتبسيط وخرائط كارنوف',en:'Boolean Algebra and Logic Simplification',desc:'القوانين والصيغ القياسية وجدول الحقيقة وتبسيط SOP وPOS.',descEn:'Laws, canonical forms, truth tables, and SOP/POS minimization.'},
 {id:5,title:'تحليل الدوائر التوافقية وتنفيذها',en:'Combinational Logic Analysis',desc:'تنفيذ AND/OR وNAND وNOR وتتبع المخططات الزمنية.',descEn:'AND/OR, NAND and NOR implementations and timing analysis.'}
);
const p=(text,en)=>({type:'paragraph',text,en});
const math=text=>({type:'code',text});
const figure=(ch,page,text,en)=>({type:'figure',src:'lesson-images/cne2302/lecture-0'+ch+'/'+page+'.jpg',text,en,sourcePages:[page]});
function add(id,ch,from,to,title,en,definitionAr,definitionEn,blocks){
 const source={documentId:'logic-lecture-'+ch,href:'docs/cne2302/lecture-0'+ch+'.pdf',from,to};
 course.lessons.push({id:'logic45-'+id,ch,title,en,definitionAr,definitionEn,source,sourcePages:Array.from({length:to-from+1},(_,i)=>from+i),teachingBlocks:blocks,readingBlocks:[]});
}
add('terms',4,3,5,'كيف تقرأ الرموز البوليانية؟','Read Boolean Terms and Operations',
 'المتغير البولياني قيمته 0 أو 1. المتمم يعكسها، وliteral متغير أو متممه.','A Boolean variable is 0 or 1. Its complement reverses it, and a literal is a variable or its complement.',[
 p('تخيّل A حالة مفتاح: 1 يعني يعمل و0 يعني متوقف. A\' عكس A. في الشرح نستعمل الشرطة العليا بدل الخط فوق الحرف، و+ تعني OR والتجاور أو النقطة يعني AND.','Think of A as a switch state: 1 is on and 0 is off. A\' is its opposite. We use an apostrophe for an overbar, + for OR, and adjacency or a dot for AND.'),
 math("A' = NOT A\nA + B = A OR B\nAB = A AND B\n1 + 1 = 1     1·1 = 1"),
 p('Sum term مثل A+B\' يكفيه literal واحد يساوي 1. Product term مثل AB\' يحتاج أن تكون جميع عوامله 1. مثلًا A=1 وB=0 يجعلان AB\'=1.','A sum term such as A+B\' needs at least one true literal. A product term such as AB\' requires every factor to be 1. For A=1 and B=0, AB\'=1.'),
 p('رتب القراءة: الأقواس والنفي، ثم AND، ثم OR. الجمع هنا منطقي، لذلك لا تكتب 1+1=2.','Read parentheses and negation first, then AND, then OR. This is logical addition, so 1+1 is not 2.')
]);
add('laws',4,6,9,'التبديل والتجميع والتوزيع','Commutative, Associative and Distributive Laws',
 'القوانين تعيد ترتيب التعبير أو تجمعه أو توزعه مع حفظ جدول الحقيقة.','The laws reorder, regroup or distribute an expression without changing its truth table.',[
 p('تبديل A وB لا يغير نتيجة OR أو AND. والتجميع يغير الأقواس بين عمليات من النوع نفسه. التوزيع يربط AND داخل قوس OR بالحدود خارجه.','Swapping A and B preserves OR and AND. Associativity changes grouping among like operations. Distribution expands an AND across an OR group.'),
 math('A+B = B+A       AB = BA\nA+(B+C) = (A+B)+C\nA(BC) = (AB)C\nA(B+C) = AB+AC'),
 p('في A(B+C)، تحتاج A مع B أو A مع C، لذلك تظهر A في الحدين بعد التوزيع. بالعكس، AB+AC فيها عامل A مشترك فتختصر إلى A(B+C).','In A(B+C), A is required with B or with C, so it appears in both expanded terms. In reverse, factor the shared A from AB+AC.'),
 p('لا تحول A(B+C) إلى AB+C، لأن C وحدها قد تجعل الناتج 1 حتى عندما A=0.','Do not turn A(B+C) into AB+C: C alone could then make the output 1 while A=0.')
]);
add('rules',4,10,13,'القواعد الأساسية — ١ إلى ٩','Basic Rules 1–9',
 'الهويات والسيطرة والتكرار والمتمم والنفي المزدوج تختصر التعبير دون تغيير وظيفته.','Identity, domination, idempotence, complements and double negation simplify an expression while preserving its function.',[
 p('الـ0 لا يضيف احتمال نجاح إلى OR، والـ1 لا يمنع AND. أما OR مع1 فتنجح دائمًا، وAND مع0 تفشل دائمًا. هذه طريقة فهم القواعد بدل حفظها كأرقام فقط.','Zero adds no true case to OR, and one does not block AND. OR with one always succeeds, while AND with zero always fails. This explains the rules beyond their numbers.'),
 math("R1 A+0=A       R2 A+1=1\nR3 A·0=0       R4 A·1=A\nR5 A+A=A       R6 A+A'=1\nR7 AA=A        R8 AA'=0\nR9 (A')'=A"),
 p('إعادة الشرط نفسه لا تغيره، لهذا A+A وAA كلاهما A. وبين A ومتممها واحد صحيح دائمًا، لكنهما لا يكونان صحيحين معًا. وعكس العكس يعيد الأصل.','Repeating a condition changes nothing, so A+A and AA are A. Of A and its complement, one is always true, but never both. Reversing twice restores the original.'),
 p('مثال: AB+AB+0 تصبح AB بالتكرار والهوية. ومثال A(B+B\') يصبح A·1 ثم A.','For example, AB+AB+0 reduces to AB by idempotence and identity. A(B+B\') becomes A·1, then A.')
]);
add('absorption',4,14,17,'الامتصاص والقواعد ١٠–١٢','Absorption and Rules 10–12',
 'الامتصاص يحذف حدًا يغطيه حد آخر، وR11 وR12 تعيدان صياغة شروط متداخلة.','Absorption removes a term already covered by another, while R11 and R12 restructure overlapping conditions.',[
 p('إذا كانت A صحيحة، فهي تكفي في A+AB سواء كانت B صحيحة أم لا. وإذا كانت A خاطئة، فالحد AB خاطئ أيضًا. لهذا يمكن حذف AB.','If A is true, it is enough in A+AB regardless of B. If A is false, AB is also false. Thus AB adds no new true case.'),
 math("R10 A+AB=A\nR11 A+A'B=A+B\nR12 (A+B)(A+C)=A+BC\n\nA+A'B = (A+A')(A+B) = 1(A+B) = A+B"),
 p('لفهم R12، نجاح A يكفي القوسين معًا، وإذا فشلت A نحتاج B وC معًا. استخدم القاعدة مباشرة عندما ترى الجزء المشترك A في القوسين.','For R12, A makes both brackets true. If A is false, both B and C are needed. Apply the rule when the brackets share the same A.'),
 p('الحد المشترك يمكن أن يكون تعبيرًا كاملًا، مثل (X+Y+Z)(X+Y+W)=(X+Y)+ZW. عين الجزء المشترك قبل التعويض.','The shared part may be a whole expression: (X+Y+Z)(X+Y+W)=(X+Y)+ZW. Identify the common part before substitution.')
]);
add('demorgan',4,18,21,'فك النفي باستخدام دي مورغان','De Morgan and Negation Scope',
 'نفي حاصل AND يصبح OR للمتممات، ونفي OR يصبح AND للمتممات.','The complement of an AND is an OR of complements, and the complement of an OR is an AND of complements.',[
 p('عند كسر خط نفي يغطي مجموعة، بدّل العملية واعكس كل جزء تحت الخط. مثلًا «ليس الاثنان يعملان معًا» تعني أن واحدًا على الأقل متوقف.','When removing a negation over a group, swap its operation and complement each part. “Not both on” means at least one is off.'),
 math("(AB)'=A'+B'\n(A+B)'=A'B'\n(ABCD)'=A'+B'+C'+D'\n(A+B+C+D)'=A'B'C'D'\n(AB'+A'B)'=(A'+B)(A+B')=A'B'+AB"),
 p('في مثال XNOR، اعكس OR أولًا، ثم اعكس كل حاصل ضرب، وبعدها احذف النفي المزدوج ووزع. تبقى A\'B\'+AB لأن AA\' وBB\' يساويان صفرًا.','For XNOR, negate the outer OR, then each product. Remove double negation and distribute. A\'B\'+AB remains because AA\' and BB\' are zero.'),
 p('النفي فوق الحد كاملًا يختلف عن نفي حرف واحد. احتفظ بالأقواس أثناء الحل حتى تعرف أين ينتهي كل نفي.','Negating a whole term differs from negating one literal. Keep parentheses during the working to preserve each negation’s scope.')
]);
add('circuit-table',4,23,26,'من الدائرة إلى التعبير وجدول الحقيقة','Circuit to Expression to Truth Table',
 'نكتب خرج كل بوابة من مدخلاتها، ثم نقيم التعبير لكل تركيب مدخلات.','Write each gate’s output from its inputs, then evaluate the expression for every input combination.',[
 p('ابدأ من اليسار في مثال المحاضرة. البوابة الأولى تجمع C وD بـAND، والثانية تعمل OR مع B، والأخيرة تشترط A.','Start at the left of the lecture circuit. The first gate ANDs C and D, the second ORs that with B, and the last requires A.'),
 math('G1=CD\nG2=B+G1\nX=A·G2=A(B+CD)'),
 p('لكي يكون X=1، يجب أن تكون A=1 ومعها B=1 أو C=D=1. بترتيب ABCD المعتاد، صفوف الواحد هي 1011 و1100 و1101 و1110 و1111، وباقي الصفوف صفر.','X=1 requires A=1 together with B=1 or C=D=1. In ABCD order, true rows are 1011, 1100, 1101, 1110 and 1111; all others are zero.'),
 figure(4,24,'الدائرة الأصلية وتسلسل مخارجها','Original circuit and intermediate outputs'),
 p('لأربعة متغيرات تحتاج 16 صفًا. مثلًا 1011 يعطي 1(0+1·1)=1، بينما 1001 يعطي 1(0+0·1)=0.','Four variables need 16 rows. For 1011, 1(0+1·1)=1; for 1001, 1(0+0·1)=0.')
]);
add('algebra-simplify',4,27,30,'تبسيط دائرة مع تبرير كل انتقال','Simplify a Circuit Algebraically',
 'الدائرتان متكافئتان إذا اتفقت مخرجاتهما لكل تراكيب المدخلات.','Circuits are equivalent when their outputs agree for every input combination.',[
 p('هدفنا دائرة أقل بوابات تقوم بالعمل نفسه. في مثال السلايد، وسّع الأقواس أولًا ثم احذف التكرار والحدود الممتصة.','We want fewer gates doing the same job. In the slide example, distribute first, then remove duplicates and absorbed terms.'),
 math('X=AB+A(B+C)+B(B+C)\n =AB+AB+AC+BB+BC       [distribution]\n =AB+AC+B+BC           [AA=A, A+A=A]\n =AB+AC+B              [B+BC=B]\n =B+AC                 [B+AB=B]'),
 p('أصبح المطلوب AND واحدة لـAC ثم OR مع B. لا تحذف حدًا لأنه يبدو مكررًا بصريًا فقط؛ اذكر القانون الذي يحفظ المعنى.','The result needs one AND for AC, then an OR with B. Remove a term using a valid law, not merely because it looks repetitive.'),
 figure(4,30,'الدائرة المكافئة بعد التبسيط','Equivalent simplified circuit'),
 p('للتأكد، جرّب كل صف من الصفوف الثمانية لثلاثة متغيرات. تطابق صف واحد فقط لا يثبت التكافؤ.','To verify, compare all eight rows for three variables. Matching one row alone does not establish equivalence.')
]);
add('forms',4,31,32,'التمييز بين SOP وPOS','Recognize SOP and POS',
 'SOP تجمع حدود ضرب literals، وPOS تضرب حدود جمع literals.','SOP ORs product terms of literals; POS ANDs sum terms of literals.',[
 p('انظر للعملية الخارجية: في AB+C\'D تجمع نواتج AND فتكون SOP. في (A+B\')(C+D) تضرب نواتج OR فتكون POS. الحد ذو literal واحدة ممكن ضمن الصيغة.','Inspect the outer operation: AB+C\'D ORs products, so it is SOP. (A+B\')(C+D) ANDs sums, so it is POS. A single literal can also serve as a term.'),
 math("SOP: A'B + AB'C + C'\nPOS: (A'+B+C)(A+C)\nNot yet SOP: (AB)' + C\nNot yet POS: (A+B)'(B+C)"),
 p('إذا كان النفي فوق مجموعة كاملة، فكّه بدي مورغان قبل تصنيفها بهذه الصيغ. ليست كل عبارة فيها + اسمها SOP.','Expand whole-group negations with De Morgan before classifying these forms. The mere presence of + does not make an expression SOP.'),
 p('التنفيذ المباشر لـSOP هو AND ثم OR، ولـPOS هو OR ثم AND. النفي على literals قد يحتاج بوابات NOT.','Direct SOP implementation is AND followed by OR; POS is OR followed by AND. Complemented literals may need NOT gates.')
]);
add('standard',4,33,33,'الصيغة القياسية تختلف عن الأصغر','Standard Is Different from Minimum',
 'في الصيغة القياسية يحتوي كل حد على جميع متغيرات الدالة، كل متغير مرة واحدة بصورته أو متممه.','In canonical form, each term contains every function variable once, complemented or uncomplemented.',[
 p('إذا كانت الدالة تعتمد A وB وC، فالحد AB\' ناقص C، لذا هو SOP لكنه غير قياسي. أما AB\'C ففيه الثلاثة. «قياسي» يصف اكتمال المتغيرات، و«أصغر» يصف قلة الحدود والـliterals.','For a function of A, B and C, AB\' lacks C, so it is SOP but not canonical. AB\'C includes all three. “Canonical” describes complete variable coverage; “minimum” describes fewer terms and literals.'),
 math("AB' + A'BC  →  AB'C' + AB'C + A'BC\n(A'+C)(A+B+C')\n→ (A'+B'+C)(A'+B+C)(A+B+C')"),
 p('إضافة المتغيرات في التحويل القياسي قد تطيل العبارة دون تغيير جدولها. لذلك لا تستعمل «قياسي» و«مبسط» كأنهما طلب واحد.','Canonical expansion can lengthen an expression without changing its table. Treat standardization and minimization as distinct tasks.')
]);
add('general-sop',4,34,34,'تحويل تعبير عام إلى SOP','General Expression to SOP',
 'نزيل نفي المجموعات بدي مورغان والنفي المزدوج، ثم نوزع الضرب حتى نحصل على حدود ضرب مجمعة.','Remove group negations using De Morgan and double negation, then distribute products into a sum of products.',[
 p('لا تبدأ توزيعًا عشوائيًا. اقرأ أوسع نفي وحدد الأجزاء تحته، ثم أزله مع تبديل العملية. المثال التالي يطابق تركيب مثال السلايد.','Do not distribute blindly. Find the outermost negation and its parts, then remove it while swapping the operation. This follows the slide example’s structure.'),
 math("((A+B)'+C)'\n=((A+B)')' C'       [De Morgan]\n=(A+B)C'           [double negation]\n=AC'+BC'           [distribution]"),
 p('كلا الحدين الأخيران ضرب literals فقط، لذلك وصلنا إلى SOP. يمكن أن يبقى الحد ناقص متغيرًا إن لم يطلب السؤال الصيغة القياسية.','Both final terms are products of literals, so the result is SOP. Missing variables are allowed unless the question specifically asks for canonical form.')
]);
add('standard-sop',4,35,35,'إكمال المتغير الناقص في SOP','Expand to Standard SOP',
 'نضرب الحد الناقص في X+X\'=1 ثم نوزع لإدخال المتغير دون تغيير قيمته.','Multiply a term missing X by X+X\'=1 and distribute, introducing X without changing the function.',[
 p('AB\' ينقصه C. نحتاج حالتي C=0 وC=1، لذلك نضرب في C+C\'. هذا مثل تفصيل الحالة الواحدة إلى كل الاحتمالات التي تغطيها.','AB\' lacks C. It covers both C=0 and C=1, so multiply by C+C\'. This expands one condition into all cases it represents.'),
 math("AB'+A'BC\n=AB'(C+C')+A'BC\n=AB'C+AB'C'+A'BC\n=Σm(3,4,5)       [variable order ABC]"),
 p('في minterm الذي قيمته 1، الحرف العادي يمثل bit=1 والمنفي bit=0. مثلًا A\'BC يطابق 011 أي الصف 3. احذف أي حدود متكررة بعد التوسيع.','For a true minterm, an uncomplemented variable represents bit 1 and a complemented one bit 0. A\'BC is row 011, decimal 3. Remove duplicate terms after expanding.')
]);
add('standard-pos',4,36,36,'إكمال المتغير الناقص في POS','Expand to Standard POS',
 'نضيف XX\'=0 داخل حد الجمع الناقص، ثم نفك باستخدام R12 بالعكس.','Add XX\'=0 to a sum missing X, then expand using R12 in reverse.',[
 p('القوس A\'+C ينقصه B. إضافة BB\' لا تغيره لأنها صفر، ثم Q+BB\'=(Q+B)(Q+B\') حيث Q=A\'+C.','The sum A\'+C lacks B. Adding BB\' changes nothing because it is zero. Then Q+BB\'=(Q+B)(Q+B\'), with Q=A\'+C.'),
 math("(A'+C)(A+B+C')\n=(A'+C+BB')(A+B+C')\n=(A'+B+C)(A'+B'+C)(A+B+C')\n=ΠM(1,4,6)       [variable order ABC]"),
 p('في maxterm الذي قيمته 0، الحرف العادي يمثل bit=0 والمنفي bit=1. مثلًا A\'+B+C يساوي صفرًا عند 100، أي الصف 4. هذه القراءة عكس minterm.','For a zero maxterm, an uncomplemented variable represents bit 0 and a complemented one bit 1. A\'+B+C is zero at 100, row 4. This reverses minterm reading.')
]);
add('truth-forms',4,37,40,'جدول الحقيقة والصيغ القياسية','Truth Tables and Canonical Forms',
 'Standard SOP تصف صفوف الواحد، وStandard POS تصف صفوف الصفر في جدول الحقيقة نفسه.','Canonical SOP lists true rows, while canonical POS lists zero rows of the same truth table.',[
 p('اكتب الصفوف بترتيب ABC من 000 إلى 111. لتكوين SOP اختر صفوف X=1، ولتكوين POS اختر صفوف X=0 واعكس طريقة كتابة النفي.','List ABC from 000 to 111. For SOP choose X=1 rows; for POS choose X=0 rows and reverse the literal polarity rule.'),
 math("X=Σm(3,4,6,7)\nSOP=A'BC+AB'C'+ABC'+ABC\nZero rows: 0,1,2,5\nPOS=(A+B+C)(A+B+C')(A+B'+C)(A'+B+C')"),
 p('مثلًا الصف 101 إذا كان واحدًا يعطي AB\'C، وإذا كان صفرًا يعطي القوس A\'+B+C\'. في الاتجاه العكسي، عيّن صف كل حد ثم املأ بقية الصفوف بالقيمة الأخرى.','For row 101, a true row gives AB\'C; a zero row gives A\'+B+C\'. In reverse, locate each listed term’s row, then fill the other rows with the opposite value.'),
 p('ترتيب المتغيرات جزء من السؤال. تغيير ABC إلى CBA يغير رقم الصف حتى لو بقي الحرف نفسه في الحد.','Variable order is part of the problem. Changing ABC to CBA changes row numbers even for the same symbolic term.')
]);
add('sop-pos',4,41,41,'التحويل بين Standard SOP وStandard POS','Convert Standard SOP and POS',
 'للدالة نفسها، فهارس minterms الواحد وفهارس maxterms الصفر مجموعتان مكملتان ضمن جميع الصفوف.','For the same function, true minterm indexes and zero maxterm indexes are complementary subsets of all rows.',[
 p('إذا عرفت أماكن الواحد، فأماكن الصفر هي بقية الجدول. هذه أسهل طريقة للتحويل بين الصيغتين القياسيتين دون توزيع طويل.','Once true rows are known, zero rows are the rest of the table. This converts canonical forms without lengthy expansion.'),
 math('X=Σm(1,4,7)\nAll rows for ABC: 0,1,2,3,4,5,6,7\nX=ΠM(0,2,3,5,6)'),
 p('هذا تمثيلان للدالة X نفسها. أما نفي X فيبادل مخرجات الجدول، وتصبح فهارس الواحد له 0 و2 و3 و5 و6. لا تخلط تغيير الصيغة بنفي الدالة.','These are two representations of X itself. Complementing X instead flips its outputs, making its true indexes 0,2,3,5,6. Changing form does not complement the function.')
]);
add('kmap-layout',4,42,44,'ترتيب خلايا كارنوف والتجاور','K-map Layout and Adjacency',
 'خريطة كارنوف ترتب صفوف الحقيقة بحيث تختلف الخلايا المتجاورة في متغير واحد.','A Karnaugh map arranges truth-table rows so adjacent cells differ in one variable.',[
 p('لـn متغيرات نحتاج 2^n خلية: 4 أو8 أو16 لمتغيرين أوثلاثة أوأربعة. نرتب جهات المتغيرين 00 و01 و11 و10، وليس العد الثنائي المعتاد.','For n variables use 2^n cells: 4, 8 or 16 for two, three or four variables. Two-bit labels follow 00,01,11,10, not ordinary binary order.'),
 math('3 variables, row AB and column C:\nAB\\C   0   1\n00     m0  m1\n01     m2  m3\n11     m6  m7\n10     m4  m5'),
 figure(4,43,'خرائط متغيرين وثلاثة وأربعة من الملف','Source layouts for two, three and four variables'),
 p('اليمين يجاور اليسار، والأعلى يجاور الأسفل، والأركان الأربعة يمكن أن تتجاور بالالتفاف. التجاور أفقي أو رأسي، وليس قطريًا. 0011 و0111 يختلفان في bit واحدة فيتجاوران.','Opposite edges are adjacent, and the four corners can group through wraparound. Adjacency is horizontal or vertical, not diagonal. 0011 and 0111 differ in one bit, so they are adjacent.'),
 p('المحاضرة تركز خرائط 2–4 متغيرات وتذكر ملاءمة الطريقة حتى خمسة. الترتيب المكتوب على الخريطة هو مرجعك، فلا تفترض أن موقع m2 يأتي قبل m3 بصريًا.','The lecture shows 2–4 variable maps and notes use up to five variables. Follow the map labels rather than assuming cells are in numeric order.')
]);
add('map-sop',4,45,47,'ملء الخريطة من SOP','Map SOP into Ones',
 'كل حد ضرب يحدد خلايا يكون فيها الناتج 1، بما في ذلك كل احتمالات المتغير الناقص.','Each product term identifies true cells, including every possibility of a missing variable.',[
 p('في SOP القياسية كل حد يحدد خلية واحدة. إذا غاب متغير، فلا يقيّد الحد قيمته، فيغطي أكثر من خلية.','A canonical product selects one cell. A missing variable is unrestricted, so a noncanonical product covers several cells.'),
 math("A'B'C'+A'B'C+ABC'+AB'C'\n→ place 1 at m0,m1,m6,m4\n\nA'+AB'+ABC'\nA' covers m0,m1,m2,m3\nAB' covers m4,m5\nABC' covers m6"),
 p('في المثال الثاني نضع الواحدات في 0 إلى6، وتبقى الخلية7 صفرًا. لا تضع خلية واحدة فقط للحد A\'، لأنه يغطي حالتي B وحالتي C.','The second example fills rows 0 through 6, leaving row 7 zero. A\' alone cannot be mapped to just one cell: it covers both B values and both C values.'),
 p('إذا أعطيت جدول حقيقة، انقل الواحد مباشرة إلى موقع صفه في الخريطة، دون الحاجة لاشتقاق تعبير أولًا.','From a truth table, move each 1 directly into its corresponding map cell without first deriving an expression.')
]);
add('group-sop',4,48,50,'التجميع واستخراج Minimum SOP','Group Ones for Minimum SOP',
 'نجمع الواحدات في مستطيلات بأحجام قوى العدد 2، ونبقي في كل حد المتغيرات الثابتة فقط.','Group ones in power-of-two rectangles and retain only variables constant throughout each group.',[
 p('الأحجام المسموحة 1 و2 و4 و8 و16، ويمكن التداخل والالتفاف. كل1 يجب أن تغطيه مجموعة، ولا تدخل صفرًا. جرّب المجموعات الكبيرة واختَر تغطية قليلة الحدود.','Allowed sizes are 1,2,4,8,16; overlap and wraparound are allowed. Cover every 1 without including any 0. Prefer large groups and a cover with few terms.'),
 math("X=Σm(0,1,4,6)\nGroup {0,1}: A=0, B=0 → A'B'\nGroup {4,6}: A=1, C=0 → AC'\nMinimum SOP: A'B'+AC'"),
 p('داخل المجموعة، المتغير الذي يتغير يختفي. الثابت1 يكتب عاديًا والثابت0 يكتب منفيًا. مجموعة حجم2 تحذف متغيرًا، وحجم4 تحذف متغيرين.','A varying variable disappears. Keep fixed 1 variables uncomplemented and fixed 0 variables complemented. A two-cell group removes one variable; a four-cell group removes two.'),
 figure(4,49,'أمثلة المحاضرة لاستخراج حدود المجموعات','Lecture examples of extracting group terms'),
 p('السلايد يعرض خرائط أخرى بنتائج B\'+A\'C\'+AC وD\'+BC\'+AB\'C. كل نتيجة تخص خريطتها، وليست ناتج المثال الصغير المكتوب أعلاه.','The source shows separate maps with results B\'+A\'C\'+AC and D\'+BC\'+AB\'C. Each belongs to its own map, not to the smaller worked example above.')
]);
add('dont-care',4,51,51,'التعامل مع Don’t Care','Use Don’t-care Conditions',
 'X في الخريطة حالة غير مطلوبة، ويمكن اختيارها 0 أو1 إذا ساعد ذلك على التبسيط.','An X marks an unspecified case that may be treated as 0 or 1 when useful for simplification.',[
 p('استعمل X كخانة مساعدة تكبر مجموعة، واتركها إذا ما احتجتها. لا يلزم تغطية كل X، بينما الواحدات أو الأصفار المطلوبة بحسب نوع الحل يجب تغطيتها.','Use X to enlarge a useful group and leave it unused otherwise. You need not cover every X, but you must cover all required ones or zeros for the chosen form.'),
 math("Required 1 rows: 3,4,7\nDon't-care rows: 10,11,12,13,14,15\nWithout don't-cares: A'BC'D'+A'CD\nWith don't-cares:    BC'D'+CD"),
 figure(4,51,'مثال المحاضرة مع الحالات غير المطلوبة','Lecture example with don’t-care inputs'),
 p('النتيجة الثانية قد تختلف على صفوف X فقط، وتطابق الأولى في كل صف مطلوب. X ليست قيمة ثالثة لبوابة فعلية وليست صفرًا يجب إدخاله في كل تجميع.','The second result may differ only on X rows and matches all required rows. X is not a third physical gate value or a forced zero to include in every group.')
]);
add('group-pos',4,52,55,'تجميع الأصفار وMinimum POS','Group Zeros for Minimum POS',
 'Minimum POS تأتي من تجميع الأصفار واستخراج حد جمع من كل مجموعة.','Minimum POS comes from grouping zeros and extracting a sum term from each group.',[
 p('شروط التجميع نفسها، لكن هذه المرة نجمع0. وعند قراءة حد الجمع، الثابت0 يكتب عاديًا والثابت1 منفيًا، عكس قراءة مجموعات الواحد.','Use the same grouping rules, but group 0s. For each sum term, fixed 0 becomes uncomplemented and fixed 1 becomes complemented—the reverse of grouping ones.'),
 math("X=(A+B+C)(A+B+C')(A'+B+C')\nZero rows: 0,1,5\nGroup {0,1}: A=0,B=0 → (A+B)\nGroup {1,5}: B=0,C=1 → (B+C')\nMinimum POS: (A+B)(B+C')"),
 figure(4,55,'المجموعتان ونتيجة POS في السلايد','The two groups and POS result in the source'),
 p('القوس A+B يساوي0 عندما A=B=0، لذلك يغطي صفرَي المجموعة. نضرب الأقواس لأن أي قوس صفر يجعل الناتج الكلي صفرًا.','A+B is zero when A=B=0, covering its group’s zeros. Multiply the sums because any zero sum makes the entire product zero.'),
 p('في ص٥٢ عبارة «product terms» في وصف Minimum POS غير دقيقة؛ المقصود هنا تقليل حدود الجمع وعدد الـliterals داخلها.','Page 52’s wording “product terms” for minimum POS is imprecise. Here we minimize sum terms and their literal counts.')
]);
add('map-convert',4,56,56,'التحويل بين SOP وPOS من الخريطة','Convert SOP and POS via a Map',
 'الخريطة نفسها تعطي SOP بتجميع1 وPOS بتجميع0 دون نفي الدالة.','The same map gives SOP by grouping 1s and POS by grouping 0s, without complementing the function.',[
 p('بعد وضع أصفار POS، املأ بقية الخلايا بواحدات. يمكنك الآن استخراج حدين مضروبين من الأصفار أو حدين مجموعين من الواحدات.','After mapping the POS zeros, fill the remaining cells with ones. Extract a product of sums from zeros or a sum of products from ones.'),
 math("X=(A+B)(B+C')\nZeros: 0,1,5\nOnes:  2,3,4,6,7\nMinimum SOP: B+AC'\nMinimum POS: (A+B)(B+C')"),
 p('صف B=1 يعطي المجموعة B، والخليتان4 و6 تعطيان AC\'. ومن R12 أيضًا (B+A)(B+C\')=B+AC\'، فتتحقق من النتيجة جبريًا.','B=1 forms group B, while cells 4 and 6 give AC\'. R12 also confirms (B+A)(B+C\')=B+AC\'.')
]);
add('circuit-types',5,3,4,'التوافقي يختلف عن التتابعي','Combinational versus Sequential Logic',
 'خرج الدائرة التوافقية يتحدد من المدخلات الحالية، والتتابعية تعتمد أيضًا على الحالة أو التاريخ السابق.','A combinational output depends on current inputs; a sequential output also depends on stored state or input history.',[
 p('نفس مدخلات دارة جمع توافقية تعطي النتيجة نفسها. أما العداد فقد تتغير حالته بحسب النبضات السابقة. هذا هو دور الذاكرة في التمييز.','The same inputs to a combinational adder give the same result. A counter’s state can differ because of earlier pulses. Memory distinguishes the two.'),
 math('Combinational: adders, subtractors, encoders, decoders, multiplexers\nSequential: flip-flops, latches, registers, counters, memory'),
 p('المحاضرة تذكر هذه الأمثلة للتصنيف، ولا تفصل تصميم كل واحد منها. التركيز هنا على تحليل وتنفيذ الدائرة التوافقية.','The lecture lists these examples for classification rather than developing each design. Its focus is combinational circuit analysis and implementation.')
]);
add('and-or',5,5,6,'تحويل SOP وPOS إلى بوابات','Build SOP and POS with Gates',
 'SOP تنفذ حدودها ببوابات AND ثم OR، وPOS تنفذ أقواسها ببوابات OR ثم AND.','Implement SOP with product AND gates feeding OR, and POS with sum OR gates feeding AND.',[
 p('عامل كل حد كأنه قطعة صغيرة لها خرج. صل القطع حسب العملية الخارجية، وضع NOT فقط حيث الحرف منفي.','Treat each term as a small block with an output. Connect the blocks using the outer operation, adding NOT where literals are complemented.'),
 math("SOP X=A'BC+AB'C'\nP1=AND(A',B,C)   P2=AND(A,B',C')\nX=OR(P1,P2)\n\nPOS X=(A+B')(B+C+D)(A'+D)\nS1=OR(A,B')  S2=OR(B,C,D)  S3=OR(A',D)\nX=AND(S1,S2,S3)"),
 p('مثال SOP يحتاج معكوس A وB وC ثم حاصلَي ضرب ثم OR. وفي POS اكتب كل قوس على بوابة OR منفصلة، ثم اجمع مخارجها بـAND.','The SOP example needs complements of A, B and C, then two product gates and OR. For POS, put each sum on an OR gate, then AND their outputs.'),
 p('اسم AND-OR في قائمة المحاضرة يشير لعائلة البوابات المستخدمة؛ ترتيب مراحل تنفيذ POS فعليًا OR-AND.','The lecture’s AND-OR label names the gate family; actual stage order for POS is OR-AND.')
]);
add('nand',5,7,10,'تنفيذ SOP باستخدام NAND فقط','NAND-only SOP Implementation',
 'NAND بوابة شاملة؛ طبقتا NAND تحققان SOP باستخدام دي مورغان.','NAND is universal, and a two-level NAND structure implements SOP by De Morgan.',[
 p('اربط مدخلي NAND معًا لتحصل على NOT. لعمل AND أضف عاكسًا بعد NAND، ولعمل OR اعكس المدخلين ثم NAND. هذه التركيبات تشرح لماذا يمكن بناء بقية الدائرة منها.','Tie NAND inputs together to obtain NOT. For AND, invert NAND’s output. For OR, invert both inputs and NAND them. These constructions explain universality.'),
 math("NOT A=NAND(A,A)\nAND(A,B)=NAND(NAND(A,B),NAND(A,B))\nOR(A,B)=NAND(A',B')\nT=NAND(A',B'); NOR(A,B)=NAND(T,T)\n\nX=P1+P2=(P1'·P2')'\nP1=A'BC, P2=AB'C'\nX=NAND(NAND(A',B,C),NAND(A,B',C'))"),
 figure(5,10,'تنفيذ مثال SOP بـNAND من المحاضرة','Lecture SOP example implemented using NAND'),
 p('مخارج الطبقة الأولى متممات حدود الضرب. NAND الأخيرة تحول AND المنفية إلى OR للحدود الأصلية. ولتوفير النفي على المدخلات، استعمل NAND ذات مدخلين مربوطين.','First-level outputs are complemented products. The final NAND turns the negated AND into the OR of original products. Generate complemented inputs using tied-input NAND gates.'),
 p('احذف عاكسين متتاليين فقط على المسار نفسه. الرسم يفترض بوابات بعدد المدخلات المطلوب؛ عند قصر التنفيذ على بوابات ثنائية يلزم تفصيل آخر.','Cancel two consecutive inversions only on the same path. This diagram assumes gates with the required input count; a two-input-only implementation needs further decomposition.')
]);
add('nor',5,11,13,'تنفيذ POS باستخدام NOR فقط','NOR-only POS Implementation',
 'NOR بوابة شاملة، وطبقتا NOR تحققان POS باستخدام دي مورغان.','NOR is universal, and a two-level NOR structure implements POS by De Morgan.',[
 p('بربط مدخلي NOR تحصل على NOT. OR هي NOR يتبعها عاكس، وAND تحصل عليها بعكس المدخلين ثم NOR.','Tied NOR inputs give NOT. OR is NOR followed by inversion, and AND is NOR of complemented inputs.'),
 math("NOT A=NOR(A,A)\nOR(A,B)=NOR(NOR(A,B),NOR(A,B))\nAND(A,B)=NOR(A',B')\nT=NOR(A',B'); NAND(A,B)=NOR(T,T)\n\nX=S1·S2·S3=(S1'+S2'+S3')'\nS1=A+B', S2=B+C+D, S3=A'+D\nX=NOR(NOR(A,B'),NOR(B,C,D),NOR(A',D))"),
 figure(5,13,'تنفيذ مثال POS بـNOR من المحاضرة','Lecture POS example implemented using NOR'),
 p('كل NOR في الطبقة الأولى تعطي متمم قوس جمع. الأخيرة تنفي OR لهذه المتممات فتعود الأقواس مضروبة. حافظ على موضع B\' وA\' كما في التعبير الأصلي.','Each first-level NOR complements a sum. The final NOR complements their OR, restoring the product of the sums. Preserve B\' and A\' exactly as in the original expression.'),
 p('NAND وNOR كل منهما قادر على بناء أي دائرة توافقية. الربط SOP→NAND وPOS→NOR هو الطريق المباشر في هذه المحاضرة.','NAND and NOR can each implement any combinational function. SOP→NAND and POS→NOR are the direct constructions taught here.')
]);
add('xor-xnor',5,14,15,'بناء XOR وXNOR من جدول الحقيقة','Derive XOR and XNOR',
 'XOR لمدخلين تساوي1 عند اختلافهما، وXNOR تساوي1 عند تساويهما.','Two-input XOR is 1 for differing inputs, while XNOR is 1 when the inputs agree.',[
 p('بدل حفظ شكل الدائرة وحده، خذ صفوف الواحد. XOR تنجح عند01 و10، وXNOR تنجح عند00 و11. حول كل صف إلى حاصل ضرب ثم اجمع.','Rather than memorizing only a gate shape, take the true rows. XOR is true at 01 and 10; XNOR at 00 and 11. Turn each true row into a product and OR them.'),
 math("XOR=A'B+AB'\nXNOR=A'B'+AB=(A'B+AB')'\n\nAB   XOR XNOR\n00    0    1\n01    1    0\n10    1    0\n11    0    1"),
 p('لتنفيذ XOR، اعكس A في حد01 واعكس B في حد10، ثم AND لكل حد وOR للنتيجتين. XNOR تستخدم حاصلَي الضرب للحالتين المتساويتين أو عاكسًا بعد XOR.','For XOR, complement A in the 01 product and B in the 10 product, then AND each and OR the results. XNOR uses the matching-input products or inverts XOR.'),
 p('هذه قاعدة «مختلفان أو متساويان» لمدخلين. لا تعمم عبارة «مختلفين» بلا تحديد إذا تغير عدد المدخلات.','The different/equal rule here is for two inputs. Do not generalize “different” without specifying behavior for more inputs.')
]);
add('timing',5,16,17,'تتبع النبضات والمخطط الزمني','Trace Pulsed Waveforms',
 'نقسم الزمن عند تغير أي مدخل، ثم نحسب مخارج البوابات في كل فترة.','Split time whenever any input changes, then evaluate the gate outputs in each interval.',[
 p('في دائرة المحاضرة، G1 تعكس A، ثم G2 تجمعها مع B بـOR، وG3 تجمع C وD. الخرج X هو AND بين G2 وG3.','In the lecture circuit, G1 inverts A, G2 ORs it with B, and G3 ORs C with D. X ANDs G2 and G3.'),
 math("G1=A'\nG2=A'+B\nG3=C+D\nX=(A'+B)(C+D)\n\nABCD=0000 → G1=1,G2=1,G3=0 → X=0\nABCD=0001 → G1=1,G2=1,G3=1 → X=1\nABCD=1001 → G1=0,G2=0,G3=1 → X=0"),
 figure(5,16,'النبضات ومخارج البوابات الوسيطة','Input waveforms and intermediate gate outputs'),
 p('تستطيع حساب كل إشارة وسيطة ثم دمجها، أو قراءة ABCD لكل فترة والرجوع لجدول الحقيقة. الناتج في فترات السلايد العشر هو 0 0 0 0 1 1 1 0 1 0.','Either calculate intermediate waveforms and combine them, or read each interval’s ABCD and consult the truth table. The slide’s ten output intervals are 0 0 0 0 1 1 1 0 1 0.'),
 p('احسب فترة ثابتة بين تغيرين، لا تخلط قيمًا من أزمنة مختلفة. هذه الرسومات التعليمية تهمل تأخير انتشار البوابات.','Evaluate a stable interval between changes, without mixing input values from different times. These teaching diagrams omit gate propagation delays.')
]);
course.description='من أنظمة الأعداد والبوابات إلى الجبر البولياني وخرائط كارنوف وتنفيذ الدوائر.';
course.descriptionEn='From number systems and gates to Boolean algebra, K-maps and circuit implementation.';
course.lessonStyle='explanation';
course.showLessonDefinition=true;
course.reviewTopics.push(
 ['الجبر البولياني وخرائط كارنوف','Boolean Algebra and K-maps','ميّز نوع التحويل وطبّق القانون، ثم استخرج SOP أوPOS من الخريطة.','logic45-review-route','Identify the transformation, apply the law, then extract SOP or POS from the map.'],
 ['تنفيذ الدوائر وتتبع الزمن','Circuit Implementation and Timing','اربط SOP بـNAND وPOS بـNOR، ثم احسب المخارج الوسيطة لكل فترة.','logic45-and-or','Connect SOP with NAND and POS with NOR, then evaluate intermediate outputs in each interval.']
);
course.reviewNote='تغطي المادة المحاضرات1–5. أمثلة الميد الثاني تربط ملفات المحاضرة بالسبورة ومراجعة الدكتور؛ تدرّب على سبب كل خطوة، والتدريبات تعليمية للمراجعة.';
course.reviewNoteEn='The course covers lectures1–5. Midterm2 examples connect the lecture files, whiteboard and instructor review. Practice the reason behind each step; exercises support revision.';
add('review-route',4,1,1,'كيف تربط مسائل المراجعة؟','Connect the Review Problem Types',
 'حدد المعطى والمطلوب أولًا، ثم اختر التحويل الذي يصل بينهما مع تبرير خطوات الجبر.','Identify the given form and target first, then select a connecting transformation and justify algebraic steps.',[
 p('المراجعة تربط بين التعبير وجدول الحقيقة والخريطة والدائرة. اكتب اسم ما عندك وما تريده قبل الحل: التبسيط الجبري يطبق القوانين، والتحويل القياسي يكمل المتغيرات، والخريطة تستخرج الحد الأدنى.','The review links expressions, truth tables, maps and circuits. Name the starting form and goal before solving: algebra applies laws, standardization introduces missing variables, and maps obtain minimum forms.'),
 math('General expression → SOP → K-map → Minimum SOP\nSOP → true rows → Truth table\nPOS → zero rows → Truth table\nTruth table → SOP or POS\nSOP → NAND circuit    POS → NOR circuit'),
 p('في مثال السبورة التالي، آخر قوس عليه نفي داخل النفي الكبير. فكّ الخارجي بدي مورغان، ثم احذف النفي المزدوج عن ذلك القوس. لذلك لا ننقل العبارة كأنها أربعة أقواس POS عادية.','In the following whiteboard example, the last factor has its own negation inside the large outer negation. Apply De Morgan outside, then cancel the last double negation. It is not just four ordinary POS factors.'),
 math("X=[(A'+B+C')(A+B+C')(A'+B+C)(BC+A'B'C')']'\n =AB'C+A'B'C+AB'C'+BC+A'B'C'    [De Morgan, R9]\n =(A+A')B'C+BC+(A+A')B'C'      [distribution]\n =B'C+BC+B'C'                 [R6,R4]\n =(B'+B)C+B'C'                [distribution]\n =C+B'C'                     [R6,R4]\n =C+B'                       [R11]"),
 {type:'figure',src:'lesson-images/cne2302/whiteboard/algebra.jpg',text:'المثال من صورة السبورة مع مواضع النفي الأصلية',en:'Whiteboard example showing the original negation scope',sourcePages:[1]},
 p('من طريقة عرض الدكتور: بعد فك النفي ابحث عن التكرار، ثم العامل المشترك والمتممات، ثم قواعد الامتصاص. دوّن DL أوR6 أوR11 بجانب الانتقال المناسب. الهدف معرفة سبب الخطوة، لا إعادة إثبات كل قاعدة.','The instructor’s working looks for duplicates, common factors, complements and absorption after removing negation. Label the relevant step DL, R6 or R11. Understand the step’s reason rather than reproving every rule.'),
 p('في تحويل البوابات، تابع موضع العاكس على المدخل أو المخرج، ثم ألغِ العاكسين المتتاليين. وأثناء بناء الجدول، اكتب جميع تراكيب المدخلات بترتيب صحيح قبل تعبئة الخرج.','For gate conversion, track inversion at each input or output and cancel consecutive inversions. When building a truth table, write all input combinations in order before filling the output.'),
 p('للمراجعة الذاتية، غطِّ الحل وحدد نوع المسألة والطريق المناسب، ثم قارن جدول الحقيقة قبل التبسيط وبعده. إذا اختلف صف، راجع موضع النفي أو المتغير الذي حُذف.','For self-review, hide the solution, identify the problem type and choose the route. Compare truth tables before and after simplification. A mismatched row points to a misplaced negation or an incorrectly removed variable.')
]);
const review=course.lessons.pop();
review.source={documentId:'logic-midterm2-board',href:'docs/cne2302/midterm2-whiteboard.pdf',from:1,to:1};
course.lessons.splice(course.lessons.findIndex(l=>l.ch===5),0,review);
})();
