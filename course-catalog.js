/* Every course uses the same renderer and tools. Keep IDs and progress keys stable. */
(()=>{
const java=window.COURSE,logic=window.LOGIC_COURSE;
const termTranslations=new Map();
for(const [en,ar] of window.MARJAA_TERMS){if(!termTranslations.has(en.toLowerCase()))termTranslations.set(en.toLowerCase(),ar);}
termTranslations.set('hierarchical','الوراثة الهرمية');termTranslations.set('multilevel','الوراثة متعددة المستويات');
const arabicChoice=text=>termTranslations.get(text.toLowerCase())||text;
Marjaa.registerCourse({id:'csc2302',code:'CSC 2302',name:'برمجة الحاسب ١',en:'Computer Programming 1',description:'من الأصناف والكائنات إلى الوراثة وتعدد الأشكال والتجريد والواجهات.',progressKey:'badr-java-study-v1',...java,
 lessons:java.lessons.map(l=>({...l,definitionAr:l.definitionAr,definitionEn:l.definitionEn})),
 questions:java.questions.map(q=>({...q,options:q.options?.map(arabicChoice),optionsEn:q.optionsEn||q.options})),
 reviewNote:'الشروح والتدريبات مبنية على المحاضرات الست والأوراق العملية المرفقة. ركّز على الفهم والتطبيق؛ التدريبات ليست أسئلة اختبار مؤكدة.'});
Marjaa.registerCourse({id:'cne2302',code:'CNE 2302',name:'تصميم المنطق الرقمي ١',en:'Digital Logic Design 1',description:'من أنظمة الأعداد والتمثيل إلى البوابات والدوائر.',progressKey:'marjaa-logic-progress-v1',chapters:logic.chapters,
 lessons:logic.lessons.map(l=>({...l,definitionAr:l.definition,definitionEn:l.english,code:l.rule,exampleCode:l.example,tip:l.trap})),
 questions:logic.questions.map(q=>{const choices=q.options?.map(o=>o.split(' / '));return {...q,prompt:q.ar,promptEn:q.en,type:q.options?'mcq':'text',options:choices?.map(p=>p[0]),optionsEn:choices?.map(p=>p[1]||p[0]),correct:q.options?.indexOf(q.answer),explain:q.whyAr,explainEn:q.why,normalize:'logic'};}),
 reviewNote:'مراجعة ميد ١ مبنية على المحاضرات الثلاث والسبورة والملخص المرفق. ملاحظات شكل الاختبار وتوقيتات الفيديو من الملخص، ولم تُراجع سماعيًا بالكامل.',
 reviewTopics:[['أنظمة الأعداد','Number systems','التحويل في الاتجاهين والكسور والحساب الثنائي.','fractions'],['التمثيل والترميز','Representations & codes','السالب والمتممات والمدى والفاصلة العائمة وBCD وغراي والتكافؤ.','signed'],['البوابات والدوائر','Gates & circuits','جدول الحقيقة وتتبع الدائرة والمخططات الزمنية.','gates']],lab:'gates'});
})();
