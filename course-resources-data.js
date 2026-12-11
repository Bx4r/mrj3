/* Shared resources: future courses add documents/videos here or call registerCourse. */
window.MARJAA_RESOURCE_CONFIG={
  'usul-islam':{documents:[{id:'usul-complete',kind:'reference',title:'أصول الإسلام — الكتاب الكامل، النسخة الداكنة (٢٣٣ صفحة)',href:'docs/usul-islam/usul-complete-dark.pdf',format:'PDF',pages:233}],videos:[]},
  csc2302:{
    documents:[1,2,3,4].flatMap(ch=>[
      {id:'java-lecture-'+ch,ch,kind:'lecture',title:'محاضرة البرمجة '+ch,en:'Programming lecture '+ch,href:'docs/csc2302/lecture-0'+ch+'.pdf',format:'PDF',originalName:['Lecture_01-2 - Tagged.pdf','Lecture_02 - Tagged.pdf','Lecture_03 - Tagged.pdf','Lecture_04 - Tagged.pdf'][ch-1]},
      {id:'java-practice-'+ch,ch,kind:'practice',title:'تمارين المحاضرة '+ch,en:'Lecture '+ch+' practical exercises',href:'docs/csc2302/practice-0'+ch+'.pdf',format:'PDF',originalName:['Lecture_1_Practical_Questions (1).pdf','CSC2302_Lecture2_Practical_Questions(3).pdf','Lecture_03_Practical_7_Questions(2).pdf','Lecture_04_Practical_Questions(2).pdf'][ch-1]}
    ]).concat([5,6].map(ch=>({id:'java-lecture-'+ch,ch,kind:'lecture',title:'محاضرة البرمجة '+ch,en:'Programming lecture '+ch,href:'docs/csc2302/lecture-0'+ch+'.pdf',format:'PDF',pages:ch===5?24:26,originalName:'Lecture_0'+ch+'.pdf'}))),videos:[]
  },
  cne2302:{documents:[
    {id:'logic-lecture-1',ch:1,kind:'lecture',title:'محاضرة المنطق الأولى',en:'Number systems & arithmetic',href:'docs/lecture-01.pdf',format:'PDF'},
    {id:'logic-lecture-2',ch:2,kind:'lecture',title:'محاضرة المنطق الثانية',en:'Signed numbers, floating point & codes',href:'docs/lecture-02.pdf',format:'PDF'},
    {id:'logic-lecture-3',ch:3,kind:'lecture',title:'محاضرة المنطق الثالثة',en:'Logic gates',href:'docs/lecture-03.pdf',format:'PDF'},
    {id:'logic-whiteboard',kind:'review',title:'سبورة مراجعة ميد ١',en:'Midterm 1 whiteboard',href:'docs/midterm-whiteboard.pdf',format:'PDF'},
    {id:'logic-summary',kind:'review',title:'ملخص مراجعة ميد ١',en:'Midterm 1 summary',href:'docs/review-summary.pdf',format:'PDF'}
  ],videos:[{id:'logic-mid1',title:'مراجعة ميد ١: تصميم المنطق الرقمي',en:'Digital Logic Design — Midterm 1 review',url:'https://drive.google.com/file/d/1r6eaQkC3ieOB-HZbvi5LQ16D3QX4jROg/view',approximate:true,marks:[[0,'نموذج الواجب'],[110,'شكل الاختبار'],[180,'نظرة عامة'],[1110,'طرق التحويل'],[1560,'مثال 44.125'],[2070,'الطرح الثنائي'],[2440,'الضرب الثنائي'],[2910,'تمثيل −20'],[3350,'الفاصلة العائمة'],[4350,'ترميز المحارف وغراي'],[4640,'جمع العشري المشفّر'],[4980,'تتبع الدائرة'],[5570,'المخططات الزمنية'],[6290,'الأسئلة والآلة الحاسبة']]}]}
};

// Original Lectures 7–8 and their supplied practical sheets.
window.MARJAA_RESOURCE_CONFIG.csc2302.documents.push(
{"id":"java-lecture-7","ch":7,"kind":"lecture","title":"محاضرة البرمجة 7","en":"Programming lecture 7","href":"docs/csc2302/lecture-07.pdf","format":"PDF","pages":27,"originalName":"Lecture_07 - Tagged.pdf"},
{"id":"java-practice-7","ch":7,"kind":"practice","title":"تمارين المصفوفات الصحيحة","en":"Integer Array Practical Exercises","href":"docs/csc2302/practice-07.pdf","format":"PDF","pages":1,"originalName":"Java_Integer_Array_Practical_Exercises_Updated.pdf"},
{"id":"java-lecture-8","ch":8,"kind":"lecture","title":"محاضرة البرمجة 8","en":"Programming lecture 8","href":"docs/csc2302/lecture-08.pdf","format":"PDF","pages":26,"originalName":"Lecture_08 - Tagged.pdf"},
{"id":"java-practice-8","ch":8,"kind":"practice","title":"تمرين دوال النصوص","en":"String Methods Practical Question","href":"docs/csc2302/practice-08.pdf","format":"PDF","pages":1,"originalName":"Java_String_Methods_Practical_Question.pdf"}
);

window.MARJAA_RESOURCE_CONFIG.cne2302.documents.push(
{"id":"logic-lecture-4","ch":4,"kind":"lecture","title":"محاضرة المنطق الرابعة","en":"Boolean Algebra and Logic Simplification","href":"docs/cne2302/lecture-04.pdf","format":"PDF","pages":57,"originalName":"CNE2302_26-27-1_lecture_04(1).pdf"},
{"id":"logic-lecture-5","ch":5,"kind":"lecture","title":"محاضرة المنطق الخامسة","en":"Combinational Logic Analysis","href":"docs/cne2302/lecture-05.pdf","format":"PDF","pages":18,"originalName":"CNE2302_26-27-1_lecture_05.pdf"},
{"id":"logic-midterm2-board","kind":"review","title":"سبورة مراجعة ميد ٢ — نسخة عرض","en":"Midterm 2 Whiteboard — Display Copy","href":"docs/cne2302/midterm2-whiteboard.pdf","format":"PDF","pages":1,"originalName":"CNE2302_26-27-1_review_midterm2 (2026-11-16).png"}
);
window.MARJAA_RESOURCE_CONFIG.cne2302.documents.push(
  {id:'logic-midterm2-paper',kind:'practice',title:'نموذج اختبار الميد الثاني',en:'Midterm 2 Exam Paper',href:'docs/cne2302/midterm-02.pdf',format:'PDF',pages:5,originalName:'Mid 2.pdf'},
  {id:'logic-solved-4',ch:4,kind:'practice',title:'المسائل المحلولة — الفصل ٤',en:'Solved Problems — Chapter 4',href:'docs/cne2302/solved-problems-04.pdf',format:'PDF',pages:12,originalName:'CNE2302_26-27-1_solved_problems_04.pdf'},
  {id:'logic-solved-5',ch:5,kind:'practice',title:'المسائل المحلولة — الفصل ٥',en:'Solved Problems — Chapter 5',href:'docs/cne2302/solved-problems-05.pdf',format:'PDF',pages:5,originalName:'CNE2302_26-27-1_solved_problems_05.pdf'}
);
