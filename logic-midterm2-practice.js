/* Source-based practice for the new Logic chapters. */
(()=>{
'use strict';
const c=Marjaa.courses.get('cne2302');
const find=id=>c.lessons.find(l=>l.id==='logic45-'+id);
function mc(id,ar,en,choices,choicesEn,why,whyEn){
 const l=find(id),offset=c.items.length%choices.length;
 const rotate=xs=>xs.slice(offset).concat(xs.slice(0,offset));
 const q={id:l.id+'-mc',ch:l.ch,type:'mcq',lessonId:l.id,prompt:ar,promptEn:en,options:rotate(choices),optionsEn:rotate(choicesEn),
  correct:(choices.length-offset)%choices.length,explain:why,explainEn:whyEn,source:l.source,sourcePages:l.sourcePages};
 q.optionsAr=q.options.map(text=>/[\u0600-\u06ff]/.test(text)?text:'الصيغة '+text);
 c.questions.push(q);c.items.push(q);
}
function numeric(id,ar,en,code,answer,why,whyEn){
 const l=find(id),q={id:l.id+'-work',ch:l.ch,type:'text',lessonId:l.id,prompt:ar,promptEn:en,code,answer,normalize:'logic',explain:why,explainEn:whyEn,source:l.source,sourcePages:l.sourcePages};
 c.questions.push(q);c.items.push(q);
}
mc('terms','أي وصف صحيح للجمع البولياني؟','Which description of Boolean addition is correct?',
 ['OR ويكفي مدخل واحد يساوي1','جمع عادي وقد يعطي2','AND ويتطلب كل المدخلات1','يعكس القيمة دائمًا'],
 ['OR: one true input is enough','Ordinary addition may produce 2','AND: every input must be true','Always inverts the value'],
 'الجمع البولياني هو OR، لذلك1+1=1.','Boolean addition is OR, so 1+1=1.');
numeric('terms','احسب X عندما A=1 وB=0. أجب بـ0 أو1.','Evaluate X for A=1 and B=0. Enter 0 or 1.',"X=AB'",'1','B\'=1 و1·1=1.','B\'=1 and 1·1=1.');
mc('laws','أي تعبير يساوي A(B+C)؟','Which expression equals A(B+C)?',
 ['AB+AC','AB+C','A+B+C','ABC'],['AB+AC','AB+C','A+B+C','ABC'],
 'نوزع A على حدّي القوس.','Distribute A to both terms.');
numeric('laws','عند A=0 وB=0 وC=1، ما قيمة A(B+C)؟','For A=0, B=0, C=1, what is A(B+C)?','A(B+C)','0','القوس1 لكن A=0، فيبقى حاصل الضرب0.','The bracket is 1 but A=0 makes the product 0.');
mc('rules','أي قاعدة تختصر A(A\'+1)؟','Which result simplifies A(A\'+1)?',
 ['A','0','1','A\''],['A','0','1',"A'"],
 'A\'+1=1، ثم A·1=A.','A\'+1=1, then A·1=A.');
numeric('rules','احسب الناتج لجميع قيم A. اكتب قيمة واحدة.','Evaluate for any A. Enter the constant result.',"AA' + 1",'1','AA\'=0 و0+1=1.','AA\'=0 and 0+1=1.');
mc('absorption','ما اختصار A+A\'B؟','What simplifies A+A\'B?',
 ['A+B','AB','A','B\''],['A+B','AB','A',"B'"],
 'هذه R11، ويمكن إثباتها بالتوزيع.','This is R11, provable by distribution.');
numeric('absorption','عند A=0 وB=1 وC=0، ما الناتج؟','For A=0, B=1, C=0, what is the output?','(A+B)(A+C)','0','القوسان1 و0، فحاصل ضربهما0.','The sums are 1 and 0, so their product is 0.');
mc('demorgan','ما نفي حاصل الضرب AB؟','What is the complement of AB?',
 ["A'+B'","A'B'",'A+B','AB'],["A'+B'","A'B'",'A+B','AB'],
 'بدّل AND إلى OR وانفِ كل متغير.','Swap AND to OR and complement each variable.');
numeric('demorgan','احسب الناتج عند A=0 وB=1.','Evaluate for A=0 and B=1.',"(A+B)'",'0','A+B=1، ونفيه0.','A+B=1 and its complement is 0.');
mc('circuit-table','من G1=CD وG2=B+G1 وX=A·G2، ما التعبير النهائي؟','Given G1=CD, G2=B+G1 and X=A·G2, what is X?',
 ['A(B+CD)','AB+CD','(A+B)CD','A+B+C+D'],['A(B+CD)','AB+CD','(A+B)CD','A+B+C+D'],
 'A مرتبطة بكل خرج OR، لذلك تبقى خارج قوس B+CD.','A ANDs the entire OR output, so it multiplies the bracket B+CD.');
numeric('circuit-table','بترتيب ABCD، كم صفًا يجعل X=1؟ اكتب العدد.','In ABCD order, how many rows make X=1? Enter the count.','X=A(B+CD)','5','صفوف A=B=1 أربعة، ويضاف1011، فيكون العدد5.','Four rows have A=B=1, and row1011 adds one more, totaling5.');
mc('algebra-simplify','ما اختصار دائرة مثال المحاضرة؟','What is the simplified lecture circuit expression?',
 ['B+AC','A+B+C','AB+BC','ABC'],['B+AC','A+B+C','AB+BC','ABC'],
 'AB+A(B+C)+B(B+C) تختصر إلى B+AC بالتوزيع والامتصاص.','AB+A(B+C)+B(B+C) reduces to B+AC by distribution and absorption.');
numeric('algebra-simplify','ما الناتج عند A=1 وB=0 وC=1؟','What is the output for A=1, B=0, C=1?','AB+A(B+C)+B(B+C)','1','باستخدام B+AC نحصل على0+1·1=1.','Using B+AC gives0+1·1=1.');
mc('forms','أي عبارة في صورة POS؟','Which expression is POS?',
 ["(A+B')(C+D)","AB'+CD",'A(B+C)+D',"(AB)'+C"],
 ["(A+B')(C+D)","AB'+CD",'A(B+C)+D',"(AB)'+C"],
 'POS حاصل ضرب حدود جمع literals.','POS is a product of sums of literals.');
numeric('forms','كم حد ضرب في SOP التالية؟','How many product terms are in this SOP?',"A'B + AB'C + C'",'3','كل حد مفصول بـ+ حد مستقل، والـliteral المفردة C\' تعد حدًا.','Each + separates a term, and the single literal C\' is also a term.');
mc('standard','الدالة بمتغيرات ABC. أي حد قياسي؟','For variables ABC, which term is canonical?',
 ["AB'C",'AB','A+C','A'],["AB'C",'AB','A+C','A'],
 'يحتوي المتغيرات الثلاثة مرة واحدة.','It contains all three variables once.');
numeric('standard','كم متغيرًا ناقصًا في الحد AB\' إذا كانت المتغيرات ABCD؟','How many variables are missing from AB\' for variables ABCD?',"AB'",'2','C وD ناقصان.','C and D are missing.');
mc('general-sop','أي تعبير يكافئ ((A+B)\'+C)\'؟','Which expression equals ((A+B)\'+C)\'?',
 ["AC'+BC'",'A+B+C',"A'B'C",'AB+C'],["AC'+BC'",'A+B+C',"A'B'C",'AB+C'],
 'دي مورغان تعطي(A+B)C\'، ثم نوزع.','De Morgan gives(A+B)C\', then distribute.');
numeric('general-sop','احسب التعبير عند A=0 وB=1 وC=0.','Evaluate for A=0, B=1, C=0.',"((A+B)'+C)'",'1','A+B=1، نفيه0، و(0+0)\'=1.','A+B=1, its complement is0, and(0+0)\'=1.');
mc('standard-sop','ماذا نضرب في AB\' لإدخال C دون تغيير القيمة؟','What multiplies AB\' to introduce C without changing it?',
 ["C+C'","CC'",'C',"C'"],["C+C'","CC'",'C',"C'"],
 'C+C\'=1، والضرب في1 يحفظ القيمة.','C+C\'=1, and multiplying by1 preserves the value.');
numeric('standard-sop','بترتيب ABC، اكتب فهارس الواحد تصاعديًا مفصولة بفواصل.','In ABC order, enter true minterm indexes in ascending comma-separated order.',"AB'+A'BC",'3,4,5','A\'BC تعطي3 وAB\' يغطي4 و5.','A\'BC gives3 and AB\' covers4 and5.');
mc('standard-pos','ماذا نضيف إلى A\'+C لإدخال B؟','What do we add to A\'+C to introduce B?',
 ["BB'","B+B'",'B',"B'"],["BB'","B+B'",'B',"B'"],
 'BB\'=0، ثم Q+BB\'=(Q+B)(Q+B\').','BB\'=0, then Q+BB\'=(Q+B)(Q+B\').');
numeric('standard-pos','بترتيب ABC، اكتب فهارس الصفر تصاعديًا مفصولة بفواصل.','In ABC order, enter zero maxterm indexes in ascending comma-separated order.',"(A'+C)(A+B+C')",'1,4,6','القوس الأول صفر عند4 و6، والثاني عند1.','The first sum is zero at4 and6; the second at1.');
mc('truth-forms','الصف101 له خرج0. أي maxterm يمثله؟','Row101 has output0. Which maxterm represents it?',
 ["A'+B+C'","A+B'+C","AB'C","A'BC'"],["A'+B+C'","A+B'+C","AB'C","A'BC'"],
 'في حد الصفر، bit1 يكتب منفيًا وbit0 عاديًا.','For a zero term, bit1 is complemented and bit0 is uncomplemented.');
numeric('truth-forms','كم صفًا في جدول حقيقة كامل لثلاثة متغيرات؟','How many rows are in a complete three-variable truth table?','n=3','8','2^3=8.','2^3=8.');
mc('sop-pos','للدالة نفسها X=Σm(1,4,7)، أي تمثيل قياسي صحيح؟','For the same function X=Σm(1,4,7), which canonical representation is correct?',
 ['ΠM(0,2,3,5,6)','ΠM(1,4,7)','Σm(0,2,3,5,6)','X\'=X'],
 ['ΠM(0,2,3,5,6)','ΠM(1,4,7)','Σm(0,2,3,5,6)',"X'=X"],
 'فهارس الصفر هي بقية الصفوف، ولا ننفي الدالة عند تغيير الصيغة.','Zero indexes are the remaining rows; conversion does not complement X.');
numeric('sop-pos','كم صفًا يساوي0 للدالة التالية ذات ثلاثة متغيرات؟','How many rows are0 for this three-variable function?','X=Σm(1,4,7)','5','من8 صفوف،3 واحدات، فيبقى5 أصفار.','Eight rows minus three true rows leaves five zero rows.');
mc('kmap-layout','ما ترتيب Gray لجهة متغيرين في الخريطة؟','What is the two-bit Gray ordering on a K-map?',
 ['00,01,11,10','00,01,10,11','00,10,01,11','00,11,01,10'],
 ['00,01,11,10','00,01,10,11','00,10,01,11','00,11,01,10'],
 'يتغير bit واحد فقط بين كل خانتين متجاورتين، بما في ذلك الالتفاف.','Only one bit changes between neighbors, including wraparound.');
numeric('kmap-layout','كم خلية في خريطة أربعة متغيرات؟','How many cells are in a four-variable K-map?','n=4','16','2^4=16.','2^4=16.');
mc('map-sop','الحد A\' في دالة من ABC يغطي كم خلية؟','How many ABC cells are covered by A\'?',
 ['4','1','2','8'],['4','1','2','8'],
 'A ثابت0، وB وC حران في أربع حالات.','A is fixed at0, while B and C vary in four combinations.');
numeric('map-sop','كم خلية1 في الدالة التالية؟','How many true cells does this expression have?',"A'+AB'+ABC'",'7','يغطي0–6، وتبقى7 صفرًا.','It covers0–6, leaving7 zero.');
mc('group-sop','أي مجموعة صحيحة لاستخراج SOP؟','Which is a legal SOP group?',
 ['مستطيل من4 واحدات مع السماح بالالتفاف','ثلاث واحدات في شكلL','خليتان قطريتان فقط','مجموعة تضم صفرًا مطلوبًا'],
 ['A four-one rectangle, allowing wraparound','Three ones in an L shape','Only two diagonal cells','A group containing a required zero'],
 'التجميع مستطيل من قوة2 ولا يضم صفرًا مطلوبًا.','A group is a power-of-two rectangle without a required zero.');
numeric('group-sop','في خريطة ثلاثة متغيرات، كم literal تبقى من مجموعة4 خلايا؟','How many literals remain from a four-cell group in a three-variable map?','n=3, group size=4','1','المجموعة تحذف متغيرين، فيبقى واحد.','A four-cell group removes two variables, leaving one.');
mc('dont-care','أي تصرف صحيح مع X؟','Which treatment of X is correct?',
 ['استعملها إذا وسّعت مجموعة مفيدة ويمكن تركها','يجب تغطية كل X','هي دائمًا1','تسمح بضم أي صفر مطلوب'],
 ['Use it when useful; it may be left unused','Every X must be covered','It is always1','It allows including any required zero'],
 'هي حالة غير مطلوبة، بينما يجب حفظ مخرجات الحالات المطلوبة.','Its output is unspecified; required outputs must still be preserved.');
numeric('dont-care','في مثال المحاضرة لأربعة متغيرات، كم حالة don’t-care؟','How many don’t-care rows are in this four-variable lecture example?','X rows: 10,11,12,13,14,15','6','من10 إلى15 ست حالات.','Indexes10 through15 contain six cases.');
mc('group-pos','مجموعة أصفار فيها B=0 وC=1 وA متغيرة تعطي ماذا؟','A zero group has B=0, C=1 and changing A. What sum term does it give?',
 ["B+C'","B'+C","BC'","B'C"],["B+C'","B'+C","BC'","B'C"],
 'في POS، الثابت0 عادي والثابت1 منفي، والمتغير المتغير يُحذف.','In POS, keep fixed0 uncomplemented, fixed1 complemented, and omit the changing variable.');
numeric('group-pos','عند A=1 وB=0 وC=1، ما قيمة التعبير؟','For A=1, B=0, C=1, evaluate the expression.',"(A+B)(B+C')",'0','القوس الثاني0+0=0، فيكون حاصل الضرب0.','The second sum is0+0=0, making the product0.');
mc('map-convert','ما SOP المكافئة لـ(A+B)(B+C\')؟','Which SOP equals(A+B)(B+C\')?',
 ["B+AC'","B'+AC","AB+BC",'A+B+C'],["B+AC'","B'+AC","AB+BC",'A+B+C'],
 'بقاعدة R12، الجزء المشترك B، فيبقى B+AC\'.','By R12 the shared part is B, leaving B+AC\'.');
numeric('map-convert','كم واحدًا في خريطة الدالة التي أصفارها0 و1 و5 من8 صفوف؟','How many ones are in a map with zero indexes0,1,5 out of8 rows?','Total rows=8; zero indexes=0,1,5','5','8-3=5.','8-3=5.');
mc('circuit-types','أي دائرة تعتمد على الحالة السابقة؟','Which circuit depends on prior state?',
 ['عداد','جامع توافقي','مفكك ترميز توافقي','مبدّل توافقي'],['Counter','Combinational adder','Combinational decoder','Combinational multiplexer'],
 'العداد دائرة تتابعية تحتفظ بحالة.','A counter is sequential and retains state.');
numeric('circuit-types','الدائرة التوافقية نفسها تلقت التركيب ذاته مرتين. كم قيمة خرج ممكنة لذلك التركيب مع تجاهل التأخير؟','The same combinational circuit receives the same input combination twice. How many output values can that combination have, ignoring delays?','Same circuit, same current inputs','1','الدالة تعطي خرجًا محددًا لنفس المدخلات الحالية.','The function determines one output for the same current inputs.');
mc('and-or','ما ترتيب المراحل لتنفيذ POS مباشرة؟','What is the direct stage order for POS?',
 ['OR ثم AND','AND ثم OR','XOR ثم NOT فقط','NOT فقط'],['OR then AND','AND then OR','Only XOR then NOT','Only NOT'],
 'كل قوس OR، ثم نضرب مخارج الأقواس بـAND.','Each sum uses OR, and their outputs feed AND.');
numeric('and-or','لتنفيذ SOP بحدّي ضرب، كم بوابة OR نهائية تحتاج مع السماح ببوابة متعددة المداخل؟','For a two-product SOP, how many final OR gates are needed when multi-input gates are allowed?',"A'BC+AB'C'",'1','نجمع خرجي AND ببوابة OR واحدة، مع بوابات NOT منفصلة عند الحاجة.','One OR combines the two AND outputs, with separate inversion as needed.');
mc('nand','ما الذي تعطيه NAND بمدخلين مربوطين إلى A؟','What does NAND with both inputs tied to A produce?',
 ["A'",'A','1','0'],["A'",'A','1','0'],
 '(AA)\'=A\'.','(AA)\'=A\'.');
numeric('nand','ما خرج بوابة NAND النهائية إذا كان مدخلاها1 و1؟','What is the final NAND output for inputs1 and1?','NAND(1,1)','0','AND تعطي1 ونفيها0.','AND is1 and its complement is0.');
mc('nor','أي تركيب ينفذ POS مباشرة؟','Which structure directly implements POS?',
 ['NOR لمتممات الأقواس ثم NOR نهائية','AND ثم OR دون أي نفي','NOT لكل حرف ثم AND فقط','XOR لكل قوس'],
 ['First-level NOR sums feeding a final NOR','AND then OR without inversions','NOT each variable then only AND','XOR for each sum'],
 '(S1\'+S2\')\'=S1S2 بدي مورغان.','(S1\'+S2\')\'=S1S2 by De Morgan.');
numeric('nor','ما خرج NOR إذا كان المدخلان0 و0؟','What is NOR for inputs0 and0?','NOR(0,0)','1','OR تعطي0، ثم النفي1.','OR gives0, then negation gives1.');
mc('xor-xnor','أي تعبير يمثل XNOR لمدخلين؟','Which expression is two-input XNOR?',
 ["A'B'+AB","A'B+AB'",'A+B','AB'],["A'B'+AB","A'B+AB'",'A+B','AB'],
 'تنجح عند00 و11، أي تساوي المدخلين.','It is true at00 and11, when the inputs agree.');
numeric('xor-xnor','بترتيب صفوف AB=00,01,10,11، اكتب عمود XOR.','For AB rows00,01,10,11, enter the XOR column.','AB=00,01,10,11','0,1,1,0','XOR تنجح في حالتي الاختلاف فقط.','XOR is true only for the two differing-input rows.');
mc('timing','أي تعبير يطابق دائرة النبضات في المحاضرة؟','Which expression matches the lecture waveform circuit?',
 ["(A'+B)(C+D)","A'(B+C+D)","A+B+C+D",'ABCD'],
 ["(A'+B)(C+D)","A'(B+C+D)","A+B+C+D",'ABCD'],
 'NOT على A، ثم OR مع B، وOR لـC وD، ثم AND بين الناتجين.','A is inverted and ORed with B; C and D are ORed; the two sums feed AND.');
numeric('timing','للفترات ABCD=0000 ثم0001 ثم1001، اكتب X بالترتيب.','For successive intervals ABCD=0000,0001,1001, enter X in order.',"X=(A'+B)(C+D)",'0,1,0','الأولى تفشل عند C+D، والثانية تنجح، والثالثة تفشل عند A\'+B.','The first fails at C+D, the second succeeds, and the third fails at A\'+B.');
mc('review-route','في مثال السبورة، ما اختصار التعبير بعد فك النفي والتجميع؟','What is the simplified whiteboard result after negation and factoring?',["C+B'","C'+B","BC","B+C"],["C+B'","C'+B","BC","B+C"],"يجمع الحل B'C+BC إلى C ثم يطبق R11 على C+B'C'.","Combine B'C+BC into C, then apply R11 to C+B'C'.");
numeric('review-route','كم صفًا يجعل الدالة المبسطة تساوي1 بترتيب ABC؟','How many ABC rows make the simplified function true?', "X=C+B'",'6','صفوف الصفر عند B=1 وC=0 فقط، وعددها2، فيبقى6 صفوف واحد.','Only B=1,C=0 gives zero, for two rows, leaving six true rows.');
})();
