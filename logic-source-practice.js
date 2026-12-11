/* Questions adapted from the two solved sets and the second midterm. */
(()=>{
'use strict';

const course=Marjaa.courses.get('cne2302');
const sources={
 mid:{id:'mid',ar:'نموذج الميد الثاني',en:'Midterm 2',href:'docs/cne2302/midterm-02.pdf'},
 s4:{id:'s4',ar:'تمارين الفصل ٤',en:'Solved Set 4',href:'docs/cne2302/solved-problems-04.pdf'},
 s5:{id:'s5',ar:'تمارين الفصل ٥',en:'Solved Set 5',href:'docs/cne2302/solved-problems-05.pdf'}
};
course.practiceSources=Object.values(sources);

function add(group,no,page,lessonKey,prompt,promptEn,work,choices,explain,explainEn,figure){
 const lesson=course.lessons.find(l=>l.id==='logic45-'+lessonKey);
 const source=sources[group];
 const question={
  id:'logic-source-'+group+'-'+no,ch:lesson.ch,type:'mcq',lessonId:lesson.id,practiceSource:group,
  prompt:source.ar+' · '+prompt,promptEn:source.en+' · '+promptEn,code:work,
  explain,explainEn,source,sourcePages:[page]
 };
 const offset=course.items.length%choices.length;
 const rotated=choices.slice(offset).concat(choices.slice(0,offset));
 question.options=rotated.map(choice=>typeof choice==='string'?choice:choice[0]);
 question.optionsAr=question.options;
 question.optionsEn=rotated.map(choice=>typeof choice==='string'?choice:choice[1]);
 question.correct=(choices.length-offset)%choices.length;
 if(figure){
  question.diagramImage='diagram-images/cne2302/practice/'+figure[0]+'.jpg';
  question.diagramAltAr=figure[1];
  question.diagramAltEn=figure[2];
 }
 course.questions.push(question);
 course.items.push(question);
}

const s4=(...args)=>add('s4',...args);
const s5=(...args)=>add('s5',...args);
const mid=(...args)=>add('mid',...args);

mid('1',1,'absorption','س١. اختر أبسط تعبير مكافئ.','Q1. Choose the simplest equivalent expression.',
 "Z = B(AB')' + AC + B'C'",
 ["A+B+C'","AB+C'","A+B'+C'","A+B+C"],
 "فك (AB')' إلى A'+B، فيصير أول حد B. ثم B+B'C'=B+C'، وأخيرًا C'+AC=C'+A.",
 "De Morgan gives (AB')'=A'+B, making the first term B. Then B+B'C'=B+C', and C'+AC=C'+A.");

mid('2',2,'circuit-table','س٢. تتبّع الدائرة واختر التعبير المبسّط للخرج.','Q2. Trace the circuit and choose the simplified output.',
 "G1 = NAND(A,B)\nG2 = NOT(C)\nG3 = NOR(G1,G2)\nZ  = AND(G3,D)",
 ["ABCD","(AB)'+C'D","(A+B)CD","ABC+D"],
 "اقرأ G3 بوصفه ((AB)'+C')'. فك النفي ليصبح AB·C، ثم اضرب في D.",
 "Read G3 as ((AB)'+C')'. Apply De Morgan to obtain AB·C, then AND with D.");

mid('3',3,'dont-care','س٣. اختر أقل صيغة SOP من الخريطة. استخدم X إذا ساعدت في تكبير مجموعة.','Q3. Choose the minimum SOP from the map. Use an X if it makes a group larger.',
 "AB \\ CD   00  01  11  10\n00         0   X   0   0\n01         X   1   1   0\n11         X   1   1   1\n10         1   0   1   1",
 ["BD+AC+AD'","BD+AC","AD'+BC+AC","BD+A'C+AD'"],
 "اجمع 5، 7، 13، 15 لتحصل على BD. واجمع 10، 11، 14، 15 لتحصل على AC. واجمع 8، 10، 12، 14 عبر الحافتين لتحصل على AD'.",
 "Group 5, 7, 13, 15 for BD and 10, 11, 14, 15 for AC. Wrap across the edges for 8, 10, 12, 14 to obtain AD'.");

mid('4a',4,'standard-sop','س٤ (أ). حوّل التعبير إلى SOP القياسية.','Q4(a). Convert the expression to standard SOP.',
 "Z = A'B'+BC'+AB'C'",
 ["A'B'C'+A'B'C+A'BC'+AB'C'+ABC'","A'B'+BC'+AB'C'","A'BC+AB'C+ABC","A'B'C'+A'B'C+A'BC'+AB'C+ABC'"],
 "أكمل الحرف الناقص في كل حد. مثلًا A'B' يصبح A'B'(C+C')، وBC' يصبح (A+A')BC'. يبقى AB'C' كما هو لأنه كامل.",
 "Add the missing input to each product. For example, A'B' becomes A'B'(C+C') and BC' becomes (A+A')BC'. The complete term AB'C' stays as written.");

mid('4b',4,'truth-forms','س٤ (ب). ما قيم الخرج بترتيب الصفوف من 000 إلى 111؟','Q4(b). What are the outputs from row 000 through row 111?',
 "Z = A'B'C'+A'B'C+A'BC'+AB'C'+ABC'\nABC: 000 001 010 011 100 101 110 111",
 ['1 1 1 0 1 0 1 0','1 0 1 0 1 0 1 1','0 0 0 1 0 1 0 1','1 1 1 0 0 0 1 0'],
 "كل حد كامل يغطي صفًا واحدًا: 000، 001، 010، 100، 110 بالترتيب. ضع ١ في هذه الصفوف و٠ في الباقي.",
 "Each complete product covers one row: 000, 001, 010, 100 and 110 respectively. Mark those rows 1 and the rest 0.");

mid('4c',4,'standard-pos','س٤ (ج). اختر صيغة POS القياسية من صفوف الصفر.','Q4(c). Choose the standard POS from the output-0 rows.',
 'ABC row numbers with Z = 0: 3, 5, 7',
 ["(A+B'+C')(A'+B+C')(A'+B'+C')","(A'+B+C)(A+B'+C)(A+B+C)","(A+B'+C')(A'+B+C)(A'+B'+C')","(A+B'+C')+(A'+B+C')+(A'+B'+C')"],
 "كل قوس لازم يساوي صفرًا في صفه. في 011 مثلًا، A وB' وC' كلها صفر، فيكون القوس A+B'+C'.",
 "Each sum must equal 0 in its row. In 011, A, B', and C' are all zero, giving A+B'+C'.");

s4('1',1,'terms','س١. اكتب تعبيرًا يساوي ١ إذا كان واحد على الأقل من المدخلات يساوي ١.','Q1. Select the expression that is 1 whenever at least one input is 1.',
 'Inputs: A, B, C, D',
 ['A+B+C+D','ABCD','(A+B)(C+D)',"(A+B+C+D)'"],
 'علامة + تعني OR. يكفي أن يساوي أي مدخل ١ ليصير الخرج ١.',
 'The + sign means OR. Any input equal to 1 makes the output 1.');

s4('3',1,'terms','س٣. اكتب تعبيرًا يساوي ١ إذا وُجد صفر واحد على الأقل.','Q3. Choose the expression that is 1 whenever at least one input is 0.',
 'Inputs: A, B, C',
 ["A'+B'+C'","A'B'C'","A+B+C","(A+B+C)'"],
 "اقلب كل مدخل أولًا. أي صفر يتحول إلى واحد، وOR تنقل هذا الواحد إلى الخرج.",
 "Invert each input first. Any 0 becomes 1, and OR passes that 1 to the output.");

s4('5b',1,'terms','س٥ (ب). أي قيم تجعل حد الضرب يساوي ١؟','Q5(b). Which values make the product term 1?',
 "AB'C    (input order ABC)",
 ['101','111','010','100'],
 "كل عامل لازم يساوي ١: اختر A=1 وB=0 حتى B'=1 وC=1.",
 "Every factor must be 1: set A=1, B=0 so B'=1, and C=1.");

s4('5f',1,'terms','س٥ (و). أي قيم تجعل حد الجمع يساوي ٠؟','Q5(f). Which values make the sum term 0?',
 "A'+B    (input order AB)",
 ['10','01','00','11'],
 "لازم حدّا OR يصيران صفرًا معًا، أي A'=0 وB=0، لذلك A=1.",
 "Both OR inputs must be zero, so A'=0 and B=0. This requires A=1.");

s4('6b',1,'circuit-table','س٦ (ب). في أي صف يساوي X الواحد؟ بقية الصفوف أصفار.','Q6(b). In which row is X equal to 1? All other rows output 0.',
 "X=(A+B)'C    (input order ABC)",
 ['001','000','011','111'],
 "لجعل (A+B)' يساوي ١ نحتاج A=B=0. بعدها C لازم يساوي ١ لأن العملية الأخيرة AND.",
 "For (A+B)' to be 1, A=B=0. The final AND also requires C=1.");

s4('7b',1,'laws','س٧ (ب). ما القانون المستخدم لتغيير ترتيب العوامل؟','Q7(b). Which law changes the order of the factors?',
 "ABC'D+(ABC)' = DC'BA+(CBA)'",
 [['التبديل','Commutative'],['التجميع','Associative'],['التوزيع','Distributive'],['دي مورغان','De Morgan']],
 'تغير ترتيب الحروف فقط. أخذ النفي لا يغيّر أن حاصل ضرب ABC نفسه يساوي CBA.',
 'Only the order changed. The product ABC is still CBA inside the complement.');

s4('7c',1,'laws','س٧ (ج). أي قانون يفك القوس هنا؟','Q7(c). Which law expands the bracket?',
 "AB(CD+EF'+GH) = ABCD+ABEF'+ABGH",
 [['التوزيع','Distributive'],['التجميع','Associative'],['التبديل','Commutative'],['الامتصاص','Absorption']],
 'عامل AB يضرب كل حد داخل القوس، ثم نجمع النواتج.',
 'Multiply each term inside the bracket by AB and OR the results.');

s4('8b',1,'rules','س٨ (ب). لماذا يختفي الحد الأول والأخير؟','Q8(b). Why do the first and last terms disappear?',
 "AA'B+ABC'+ABB' = ABC'",
 [["X·X'=0, X+0=X","X·X'=0, X+0=X"],["X+X'=1, X·1=X","X+X'=1, X·1=X"],['التوزيع فقط','Distribution only'],['النفي المزدوج','Double negation']],
 "كل حد فيه A·A' أو B·B' يساوي صفرًا كاملًا. بعدها صفر + أي حد يترك نفس الحد.",
 "A product containing A·A' or B·B' is entirely zero. Adding those zeros leaves ABC'.");

s4('8e',1,'absorption','س٨ (هـ). أي قاعدة تحذف الحد الثاني؟','Q8(e). Which rule removes the second term?',
 "AB'+AB'C = AB'",
 ['X+XY=X',"X+X'Y=X+Y",'X+XY=Y',"X·X'=0"],
 "اعتبر AB' كتلة واحدة اسمها X. إذا اشتغل X اشتغل الخرج مباشرة؛ زيادة الشرط C في الحد الآخر لا تضيف حالات جديدة.",
 "Treat AB' as one block X. Whenever X is already true, the second term's extra requirement C adds nothing.");

s4('8f',1,'absorption','س٨ (و). ما القاعدة التي تسمح بحذف نفي ABC من الحد الأخير؟','Q8(f). Which rule removes the complement of ABC from the last term?',
 "ABC+(AB)'+(ABC)'D = ABC+(AB)'+D",
 ["X+X'Y=X+Y","X+XY=X","(XY)'=X'+Y'","X+X'=0"],
 "اجمع ABC مع (ABC)'D، واعتبر ABC هو X. الناتج X+D، ثم أعد الحد (AB)'.",
 "Combine ABC with (ABC)'D, treating ABC as X. The result is X+D; keep the separate (AB)' term.");

s4('9g',1,'demorgan','س٩ (ز). فكّ النفي الكبير باستخدام دي مورغان.','Q9(g). Apply De Morgan to the outer complement.',
 "(AB+CD)'",
 ["(A'+B')(C'+D')","A'B'+C'D'","(A+B)(C+D)","A'+B'+C'+D'"],
 "حوّل OR الكبيرة إلى AND بين (AB)' و(CD)'. فك كل واحدة لتحصل على قوسي جمع.",
 "The outer OR becomes an AND between (AB)' and (CD)'. Expand each into a sum.");

s4('10c',1,'demorgan','س١٠ (ج). فك النفي ثم اختر الناتج المبسّط.','Q10(c). Expand the complements and choose the simplified result.',
 "(A+B'+C+D')'+(ABCD')'",
 ["A'+B'+C'+D","A'+B+C'+D","A'BC'D","(A'+B'+C'+D)(A'+B+C'+D)"],
 "الحد الأول يصبح A'BC'D. والحد الثاني A'+B'+C'+D، وهو يغطي الأول أصلًا لوجود A' مثلًا فيه.",
 "The first term becomes A'BC'D. The second is A'+B'+C'+D and already covers the first, for instance via A'.");

s4('11b',1,'demorgan','س١١ (ب). فك النفي ثم اختر الناتج المبسّط.','Q11(b). Expand the complements and choose the simplified expression.',
 "(A+(BC')'+CD)'+((BC)')'",
 ["A'B+BC","A'B+BC'","AB+BC","A'BC'+B'C'"],
 "النفي المزدوج يعطي BC. القوس المنفي يعطي A'BC'(C'+D')=A'BC'. وبجمعهما B(A'C'+C)=B(A'+C).",
 "The double complement gives BC. The outer bracket gives A'BC'(C'+D')=A'BC'. Adding gives B(A'C'+C)=B(A'+C).");

s4('13c',2,'circuit-table','س١٣ (ج). اقرأ البوابات من المدخلات نحو الخرج. ما قيمة X؟','Q13(c). Follow the gates from the inputs. What is X?',
 undefined,["(A'B)'","(AB)'","A'B","(A+B)'"],
 "تنقلب A أولًا، ثم تدخل AND مع B. العاكس الأخير ينفي حاصل الضرب كاملًا، فيكافئ A+B'.",
 "A is inverted first, then ANDed with B. The final inverter complements the whole product, giving the equivalent A+B'.",
 ['s4-13c','دائرة الشكل ٤–٥٧ (ج)','Figure 4–57(c) circuit']);

s4('13d',2,'circuit-table','س١٣ (د). اقرأ البوابات من المدخلات نحو الخرج. ما قيمة X؟','Q13(d). Follow the gates from the inputs. What is X?',
 undefined,['(A+B)C','A+BC','AB+C','A+B+C'],
 'الخرج الأول A+B من بوابة OR. بوابة AND الأخيرة تضرب هذا الخرج كله في C.',
 'The OR gate outputs A+B. The final AND multiplies that entire output by C.',
 ['s4-13d','دائرة الشكل ٤–٥٧ (د)','Figure 4–57(d) circuit']);

s4('15d',2,'circuit-table','س١٥ (د). ارسم البوابات للتعبير كما هو، ثم اختر مسار الرسم الصحيح.','Q15(d). Sketch the gates for the expression as written, then choose the correct gate path.',
 "Z=A+B[C+D(B+C')]",
 ["C' → +B → ·D → +C → ·B → +A", "C' → ·B → +D → ·C → +B → +A", "B' → +C → ·D → +C → ·B → +A", "B+C → ·D → +C → ·A → +B"],
 "ابدأ من داخل القوس B+C' واكتب اسمًا لكل خرج وسيط. وصل الخرج الوسيط بالمتغير اللي بعده حتى تصل إلى OR الأخيرة مع A.",
 "Start inside B+C' and label each intermediate output. Connect that output to the next input until the final OR with A.");

s4('16b',2,'circuit-table','س١٦ (ب). اختر دائرة تجعل HOLD يساوي ١ فقط حين LOAD يساوي ٠ وREADY يساوي ١.','Q16(b). Choose a circuit that makes HOLD high only if LOAD is low and READY is high.',
 'HOLD = 1 when LOAD = 0 and READY = 1',
 ["LOAD'·READY","LOAD·READY'","LOAD'+READY","LOAD·READY"],
 "نحتاج الشرطين معًا، فنستخدم AND. نعكس LOAD لأن المطلوب أن يكون منخفضًا، ونترك READY لأنه مطلوب مرتفعًا.",
 "We need both conditions, so use AND. Invert LOAD because it must be low. Leave READY unchanged because it must be high.");

s4('18e',2,'truth-forms','س١٨ (هـ). سوِّ جدول الحقيقة، ثم اختر أرقام الصفوف التي يكون خرجها ١.','Q18(e). Build the truth table, then choose the row numbers with output 1.',
 "(A+B)(B'+C)    (input order ABC)",
 ['3, 4, 5, 7','0, 1, 2, 6','1, 3, 5, 7','2, 3, 6, 7'],
 "إذا B=0 احتجت A=1، فيطلع الصفان 4 و5. وإذا B=1 احتجت C=1، فيطلع الصفان 3 و7.",
 "When B=0, A must be 1, giving rows 4 and 5. When B=1, C must be 1, giving rows 3 and 7.");

s4('19e',2,'algebra-simplify','س١٩ (هـ). بسّط التعبير. ابدأ بإخراج C عاملًا مشتركًا.','Q19(e). Simplify the expression. Start by factoring out C.',
 "AB'C+A'BC+A'B'C",
 ["B'C+A'C","AC+BC","A'B'C","A'B'+C"],
 "أول حد وثالث حد يعطيان B'C لأن A+A'=1. ويمكن استخدام ثالث حد أيضًا مع الثاني فيعطيان A'C لأن B+B'=1.",
 "The first and third terms give B'C because A+A'=1. The third can also group with the second to give A'C because B+B'=1.");

s4('21c',2,'absorption','س٢١ (ج). اختر أقصر تعبير مكافئ.','Q21(c). Choose the shortest equivalent expression.',
 "(B+BC)(B+B'C)(B+D)",
 ['B','C','B+C','BC'],
 "القوس الأول B بالامتصاص. إذا كان B=0 فالخرج صفر، وإذا كان B=1 تصبح الأقواس كلها واحدًا.",
 "The first factor reduces to B. When B is 0, the output is 0. When B is 1, all factors equal 1.");

s4('24c',2,'general-sop','س٢٤ (ج). حوّل التعبير إلى SOP ثم اختصر.','Q24(c). Convert to SOP, then simplify.',
 "A+B[AC+(B+C')D]",
 ['A+BD',"A+BC'D",'A+B+D','AB+CD'],
 "بالتوزيع تحصل على A+ABC+BD+BC'D. الحد A يغطي ABC، والحد BD يغطي BC'D.",
 "Distribution gives A+ABC+BD+BC'D. A absorbs ABC, and BD absorbs BC'D.");

s4('26c',2,'standard-sop','س٢٦ (ج). اختر أرقام الحدود الصغرى في SOP القياسية، مع إبقاء المدخلات الأربعة.','Q26(c). Choose the minterm indices for standard SOP, keeping all four inputs.',
 "Z=A+B[AC+(B+C')D]=A+BD    (input order ABCD)",
 ['Σm(5,7,8,9,10,11,12,13,14,15)','Σm(0,1,2,3,4,6)','Σm(3,4,5,6,7)','Σm(5,7,13,15)'],
 "مع A=1 كل الصفوف من 8 إلى 15 تعمل. ومع A=0 نحتاج B=D=1، فيضاف 5 و7. أبقينا C في جدول المسألة الأصلي حتى لو اختفى بالتبسيط.",
 "A=1 covers every row from 8 to 15. When A=0, B=D=1 adds 5 and 7. Keep C as an original input even though it drops out of the reduced expression.");

s4('30c',2,'sop-pos','س٣٠ (ج). اختر أرقام الحدود الكبرى في POS القياسية، مع ترتيب ABCD نفسه.','Q30(c). Choose the maxterm indices for standard POS in the same ABCD order.',
 'Z=Σm(5,7,8,9,10,11,12,13,14,15)',
 ['ΠM(0,1,2,3,4,6)','ΠM(5,7,8,9,10,11,12,13,14,15)','ΠM(0,1,2)','ΠM(1,2,3,4,5,6)'],
 "خذ الأرقام التي بقيت بعد حذف صفوف الواحد من 0 إلى 15. هذه صفوف الصفر، وكل واحد منها يُكتب كقوس جمع في POS.",
 "Remove the output-1 rows from 0 through 15. The remaining output-0 rows each supply a sum factor in POS.");

s4('35b',3,'truth-forms','س٣٥ (ب). سوِّ الجدول واختر صفوف الخرج ٠.','Q35(b). Build the truth table and choose the output-0 rows.',
 "(A+B')(A+B'+C')(B+C+D')(A'+B+C'+D)\nInput order: ABCD",
 ['1, 4, 5, 6, 7, 9, 10','0, 2, 3, 8, 11, 12, 13, 14, 15','1, 5, 7, 9, 10','0, 4, 5, 6, 7, 8, 10'],
 "A+B' يصفر في 4، 5، 6، 7. القوس الثاني ما يضيف صفًا جديدًا. الثالث يصفر في 1 و9، والأخير في 10. يكفي أن يصفر قوس واحد.",
 "A+B' is zero in 4, 5, 6, 7. The second factor adds no new rows. The third contributes 1 and 9, and the last contributes 10. One zero factor is enough.");

s4('36b',3,'truth-forms','س٣٦ (ب). اختر زوج SOP وPOS القياسيين لهذا الجدول.','Q36(b). Choose the standard SOP and POS pair for this table.',
 'ABC: 000 001 010 011 100 101 110 111\n X :   0   0   0   0   0   1   1   1',
 ['Σm(5,6,7) / ΠM(0,1,2,3,4)','Σm(0,1,2,3,4) / ΠM(5,6,7)','Σm(4,5,6,7) / ΠM(0,1,2,3)','Σm(5,6,7) / ΠM(5,6,7)'],
 "اكتب حدود SOP من صفوف الواحد 5 و6 و7. اكتب أقواس POS من صفوف الصفر 0 إلى 4. مثال: الصف 101 يعطي AB'C في SOP.",
 "Write SOP products from the ones in rows 5, 6 and 7. Write POS sums from the zeros in rows 0 through 4. For example, row 101 gives AB'C in SOP.");

s4('40d',3,'group-sop','س٤٠ (د). ضع الحدود في خريطة كارنوف واختر Minimum SOP.','Q40(d). Plot the terms on a K-map and choose the minimum SOP.',
 "A'B'C'+AB'C'+A'BC'+ABC'",
 ["C'","C","A'B'","A'+B'+C'"],
 "الأربعة حدود تغطي كل حالات A وB عند C=0. لذلك تختفي A وB من المجموعة ويبقى C'.",
 "The four cells cover every A and B combination with C=0. A and B vary, leaving only C'.");

s4('42c',3,'standard-sop','س٤٢ (ج). اختر أرقام الحدود الصغرى بعد إكمال المتغيرات الناقصة.','Q42(c). Choose the minterm indices after expanding the missing inputs.',
 "AB'C'D+ACD'+BC'D+A'BCD'    (input order ABCD)",
 ['Σm(5,6,9,10,13,14)','Σm(5,6,9,10)','Σm(5,6,8,9,13,15)','Σm(0,1,2,3,4,7,8,11,12,15)'],
 "ACD' يغطي 10 و14 لأن B حر، وBC'D يغطي 5 و13 لأن A حر. الحدان الكاملان يضيفان 9 و6.",
 "ACD' covers 10 and 14 because B is free, and BC'D covers 5 and 13 because A is free. The fully specified terms add 9 and 6.");

s4('43c',3,'group-sop','س٤٣ (ج). اختر الصيغة الصغرى للتعبير نفسه باستخدام الخريطة.','Q43(c). Use the K-map to choose the minimum form of the same expression.',
 "AB'C'D+ACD'+BC'D+A'BCD'\n1s: 5, 6, 9, 10, 13, 14",
 ["BC'D+AC'D+BCD'+ACD'","BC'D+ACD'","BD+AC","BC'D+AC'D+BCD'"],
 "الصفان 5 و9 يتصل كل منهما بـ13. والصفان 6 و10 يتصل كل منهما بـ14. تحصل على أربعة أزواج، وكل زوج يحذف المتغير الذي تغيّر فيه.",
 "Rows 5 and 9 each pair with 13. Rows 6 and 10 each pair with 14. Each of these four pairs drops the input that changes.");

s4('46',4,'group-sop','س٤٦. اختر أقل SOP من جدول الحقيقة.','Q46. Choose a minimum SOP for the truth table.',
 "ABCD row numbers with X = 1: 1, 2, 6, 7, 8, 10, 12, 13, 15",
 ["AC'D'+ABD+A'BC+B'CD'+A'B'C'D","AC'D'+ABD+A'BC+B'CD'","A'BC+ABD+CD'+B'C'D","AC'D'+ABD+A'BC+B'CD'+A'B'CD"],
 "اجمع الأزواج 8 و12، 13 و15، 6 و7، و2 و10. الخلية 1 منفصلة، فتبقى حدًا كاملًا A'B'C'D. يمكن أن توجد اختيارات تجميع صغرى مكافئة.",
 "Use pairs 8 and 12, 13 and 15, 6 and 7, and 2 and 10. Row 1 is isolated, so it remains the full term A'B'C'D. Other equivalent minimum covers may exist.");

s4('7seg',12,'dont-care','تصميم إضافي. اختر صيغة تشغيل الشريط العلوي a في شاشة رقمية فعّالة بالواحد.','Design exercise. Choose the active-high expression for the top segment a.',
 "BCD inputs ABCD\nON: 0, 2, 3, 5, 6, 7, 8, 9\nOFF: 1, 4\nDon't care: 10–15",
 ["A+C+BD+B'D'","A+C+BD","A+B+C+D","A+C+B'D"],
 "كل قيم A=1 إما مطلوبة أو X، فتكوّن مجموعة تعطي A. وبقية الأرقام المطلوبة تغطيها مجموعات C وBD وB'D' بدون لمس 1 أو4.",
 "Every row with A=1 is either required or a don't-care, giving A. The remaining required digits are covered by C, BD, and B'D' without including 1 or 4.");

s5('4d',1,'and-or','س٤ (د). اقرأ البوابات بالترتيب، ثم اختر التعبير قبل التبسيط.','Q4(d). Trace the gates, then choose the expression before simplification.',
 "U=NOR(A',B)   V=NAND(B,C)\nW=NAND(U,V)",
 ["((W+D)')'","(W+D)'","(WD')'","W'D"],
 "بعد W توجد NOR مع D، وبعدها عاكس. النفيان يتلاشيان، فيبقى W+D. وتبسيط W يعطي A'+B، فيصير الخرج A'+B+D.",
 "W enters a NOR with D and then an inverter. The two complements cancel, leaving W+D. W reduces to A'+B, so the output is A'+B+D.",
 ['s5-4d','الدائرة من الشكل ٥–٥٦ (د)','Circuit from Figure 5–56(d)']);

s5('13',1,'and-or','س١٣. اختر أبسط دائرة تحقق جدول الحقيقة.','Q13. Choose the simplest circuit that implements this truth table.',
 'ABC: 000 001 010 011 100 101 110 111\n X :   1   0   1   0   1   0   1   1',
 ["OR(NOT(C),AND(A,B))","AND(NOT(C),OR(A,B))","OR(C,AND(A,B))","OR(NOT(C),AND(NOT(A),B))"],
 "كل صف فيه C=0 خرجه ١، وهذا يعطي C'. ومع C=1 لا يعمل الخرج إلا إذا A=B=1، فيكفي إضافة AB.",
 "Every row with C=0 outputs 1, giving C'. With C=1 the output is 1 only when A=B=1, so add AB.");

s5('19d',1,'and-or','س١٩ (د). بسّط خرج الدائرة إلى SOP بأقل عدد من الحدود.','Q19(d). Simplify this circuit to an SOP with the fewest terms.',
 undefined,["A'+B+D","A'+BC+D","A'+B'+D","A+B+D"],
 "قبل آخر بوابتين، W = A'+B+BC. قاعدة الامتصاص تختصر B+BC إلى B، والنفيان في آخر الدائرة يلغيان بعضهما، فيضاف D.",
 "Before the last two gates, W=A'+B+BC. Absorption turns B+BC into B. The last two inversions cancel, leaving the additional term D.",
 ['s5-4d','الدائرة من الشكل ٥–٥٦ (د)','Circuit from Figure 5–56(d)']);

s5('21',1,'nand','س٢١. أعد تنفيذ الدائرة باستخدام NAND فقط. أي توصيل يحافظ على الخرج؟','Q21. Rebuild the circuit using only NAND. Which connections preserve the output?',
 "P=NAND(B,B)     Q=NAND(C,C)\nT=NAND(P,Q)",
 ['NAND(T,T)','NAND(B,C)','NAND(P,Q)','NAND(P,C)'],
 "مع C=1 يفرض آخر NOR خرجًا صفرًا. ومع C=0 ينتقل تأثير B عبر الدائرة فيصير الخرج B'. إذًا الخرج B'C'. تعطي P وQ هذين العاملين، ونفي T يعيد حاصل ضربهما.",
 "When C=1, the final NOR forces 0. With C=0, tracing B through the circuit gives B'. The output is B'C'. P and Q are those two factors, and inverting T restores their AND.",
 ['s5-21','الدائرة من الشكل ٥–٥٨','Circuit from Figure 5–58']);

s5('23',1,'nor','س٢٣. أعد تنفيذ الدائرة باستخدام NOR فقط. أي بوابة تكفي بعد التبسيط؟','Q23. Rebuild the circuit with NOR only. Which single gate suffices after simplification?',
 undefined,['NOR(B,C)','NOR(A,C)','NOR(B,B)','NOR(A,B)'],
 "بتتبّع الدائرة تجد أن الخرج ١ فقط عند B=C=0 مهما كانت A. هذا هو تعريف NOR بمدخلي B وC.",
 "Tracing the circuit shows that the output is 1 only when B=C=0, regardless of A. That is exactly NOR(B,C).",
 ['s5-21','الدائرة من الشكل ٥–٥٨','Circuit from Figure 5–58']);

s5('28',2,'timing','س٢٨. تتبّع خرج الدائرة في كل فترة. ما شكل X؟','Q28. Trace the circuit output in each interval. What does X look like?',
 undefined,[['منخفض طوال المخطط','Always low'],['مرتفع طوال المخطط','Always high'],['يتبع B','Follows B'],['يتبع نفي A','Follows NOT(A)']],
 "خرج البوابة الأولى Y=A'+B'. عند الثانية يدخل Y مع B، فيصبح مجموعهما A'+B'+B=1. بوابة NOR تقلبه إلى صفر في كل فترة.",
 "The first gate gives Y=A'+B'. The second gate sees Y+B=A'+B'+B=1. Its NOR output is therefore 0 in every interval.",
 ['s5-28','الدائرة وموجات الدخل من الشكل ٥–٥٩','Circuit and input waveforms from Figure 5–59']);

s5('31',2,'timing','س٣١. أي تعبير يولّد نبضة X في الجزء المبيّن؟','Q31. Which expression produces the X pulse in the highlighted interval?',
 undefined,["AB'C'","A'BC'","ABC'","AB'C"],
 "اقرأ مستويات المدخلات بين الخطين المتقطعين: A مرتفع، وB وC منخفضان. اكتب كل إشارة مرتفعة كما هي، واعكس المنخفضة، ثم اربط الثلاث بـAND.",
 "Between the dashed lines, A is high and both B and C are low. Use the high input directly, invert the low inputs, and AND the three terms.",
 ['s5-31','موجات المدخلات الثلاثة والخرج من الشكل ٥–٦٢','Three input waveforms and the output from Figure 5–62']);

s5('56',2,'and-or','س٥٦. صمّم دائرة تشغّل الخرج إذا كانت القيمة الثنائية أكبر من ١٢ أو أصغر من ٣. اختر SOP المكافئة.','Q56. Design a circuit that goes high for values above 12 or below 3. Choose an equivalent SOP.',
 'Input: 4-bit unsigned binary ABCD',
 ["A'B'C'+A'B'D'+ABC+ABD","A'B'C'+ABC","A'B'+AB","A'B'C'+A'B'D'+AB"],
 "صفوف التشغيل هي 0، 1، 2، 13، 14، 15. اجمع 0 مع 1 ثم 0 مع 2، واجمع 14 و13 كلًا على حدة مع 15. أوصل حدود الضرب الأربعة إلى بوابة OR.",
 "The on rows are 0, 1, 2, 13, 14 and 15. Pair 0 with 1 and 2, and pair 15 with 14 and 13. Feed the four product terms into an OR gate.");
})();


