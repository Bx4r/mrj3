/* A course-specific tool inside Marjaa's shared shell, using original PDF figures. */
(()=>{
'use strict';
const remembered=new Map();
CourseLabs.diagrams=function(layout,course){
 const {e,pair,title,icon}=StudyUI,items=course.diagrams||[],docs=window.MARJAA_RESOURCE_CONFIG[course.id]?.documents||[];
 if(!items.length)return;
 const selected=remembered.get(course.id)||items[0].id;
 layout(`${title('دليل الرسومات','Diagrams','اختر الرسم: افهم فكرته، اقرأ رموزه، ثم طبّقه على مثال ملفك.')}<section class="card diagram-toolbar"><label for="diagram-select">الرسم الذي تراجعه<select id="diagram-select">${course.chapters.map(ch=>`<optgroup label="${e(ch.title+' / '+ch.en)}">${items.filter(d=>d.ch===ch.id).map(d=>`<option value="${e(d.id)}" ${d.id===selected?'selected':''}>${e(d.en)} — ${e(d.title)}</option>`).join('')}</optgroup>`).join('')}</select></label><span class="badge">${items.length} رسمًا وأداة مراجعة</span></section><div id="diagram-detail"></div><details class="card diagram-comparison"><summary>أي رسم أستخدم؟ مقارنة سريعة ${icon('chevron')}</summary><div class="reading-table-wrap" role="region" aria-label="مقارنة الرسومات" tabindex="0"><table><thead><tr><th scope="col">الرسم</th><th scope="col">السؤال الذي يجيب عنه</th></tr></thead><tbody>${items.map(d=>`<tr><th scope="row">${pair(d.title,d.en)}</th><td>${pair(d.idea,d.ideaEn)}</td></tr>`).join('')}</tbody></table></div></details>`);
 const select=document.getElementById('diagram-select'),detail=document.getElementById('diagram-detail');
 function show(){
  const d=items.find(x=>x.id===select.value)||items[0],doc=docs.find(x=>x.id===d.documentId);if(!doc)return;
  remembered.set(course.id,d.id);
  const href=doc.href+'#page='+d.page,image=`diagram-images/${course.id}/${doc.id}/${d.page}.jpg`;
  detail.innerHTML=`<article class="diagram-guide" aria-labelledby="diagram-heading"><section class="card diagram-intro"><span class="eyebrow">شابتر ${d.ch}</span><h2 id="diagram-heading">${pair(d.title,d.en)}</h2><p>${pair(d.idea,d.ideaEn)}</p><aside class="callout">${pair(d.compare,d.compareEn)}</aside></section><div class="diagram-grid"><figure class="card diagram-figure"><div class="section-head"><h3>مثال من ملفك</h3><a class="text-button" href="${e(href)}" target="_blank" rel="noopener">ص${d.page} ${icon('docs')}</a></div><a class="diagram-image-link" href="${e(image)}" target="_blank" rel="noopener" aria-label="افتح صورة ${e(d.en)} بدقة كاملة"><img src="${e(image)}" alt="مثال ${e(d.en)} من ${e(doc.title)}، صفحة ${d.page}" decoding="async"></a><p class="diagram-image-note" role="status" hidden>تعذر عرض الصورة. افتح صفحة الملف الأصلية، أو اتصل بالإنترنت مرة واحدة لتخزينها.</p><figcaption>${e(doc.title)} · صفحة ${d.page}. افتح الصورة لتكبيرها أو الملف لرؤية سياقها.</figcaption></figure><section class="card diagram-symbols"><h3>كيف تقرأ الرموز؟</h3><dl>${d.symbols.map(([symbol,ar,en,labelAr])=>`<div><dt>${labelAr?pair(labelAr,symbol):e(symbol)}</dt><dd>${pair(ar,en)}</dd></div>`).join('')}</dl></section></div><div class="diagram-grid diagram-bottom"><section class="card"><h3>ارسمه في خطوات</h3><ol>${d.steps.map((step,i)=>`<li>${pair(step,d.stepsEn[i])}</li>`).join('')}</ol></section><section class="card diagram-trap"><span class="eyebrow">انتبه لهذا الفرق</span><h3>خطأ شائع</h3><p>${pair(d.trap,d.trapEn)}</p><div class="actions"><button class="ghost" data-lesson="${e(d.lessonId)}">افتح الشرح الكامل ${icon('book')}</button><button class="ghost" data-practice-ch="${d.ch}">تدرّب على الشابتر ${icon('practice')}</button></div></section></div></article>`;
  DiagramPractice.mount(course,d,detail.querySelector('.diagram-guide'));
  const img=detail.querySelector('img');img.addEventListener('error',()=>{detail.querySelector('.diagram-image-link').hidden=true;detail.querySelector('.diagram-image-note').hidden=false;},{once:true});
 }
 select.addEventListener('change',show);show();
};
})();
