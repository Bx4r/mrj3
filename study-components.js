/* UI primitives shared by every current and future course. */
(()=>{
const e=Marjaa.escape,pair=Marjaa.pair;
const paths={copy:'M9 9h12v12H9zM15 5V2H2v13h3',send:'M12 19V5m-6 6 6-6 6 6',stop:'M6 6h12v12H6z',plus:'M12 5v14M5 12h14',chevron:'m6 9 6 6 6-6',home:'m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',book:'M12 5C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Zm0 0v15',review:'m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z',practice:'m8 4-6 8 6 8m8-16 6 8-6 8m-3-17-2 18',flash:'M5 6h15v15H5zM2 17V2h15',exam:'M9 3h6m-3 0v3m6 1 2-2M12 9v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0',mistakes:'M3 11a9 9 0 1 1 2 7M3 4v7h7m2-3v5l3 2',glossary:'M3 19 9 4l6 15M5 14h8m4-3h5m-5 8V7',docs:'M14 2H5v20h14V7Zm0 0v5h5M8 12h8m-8 4h8',videos:'M9 6v12l10-6ZM3 3h18v18H3z',progress:'M4 20h17M7 16V9m6 7V4m6 12v-5',lab:'M8 3v7l-5 9v2h18v-2l-5-9V3M6 3h12M7 15h10',arrow:'M19 12H5m6-6-6 6 6 6',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',moon:'M20 15A8 8 0 0 1 9 4a9 9 0 1 0 11 11',check:'m5 12 4 4L19 6',star:'m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z',menu:'M3 6h18M3 12h18M3 18h18',close:'m6 6 12 12M6 18 18 6',download:'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4'};
paths.diagrams='M9 2h6v5H9zM2 17h6v5H2zM16 17h6v5h-6zM12 7v5M5 17v-5h14v5';
const icon=(name,cls='')=>`<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[Marjaa.language==='ar'&&name==='glossary'?'book':name]||paths.book}"/></svg>`;
const code=value=>`<pre dir="ltr" lang="en"><code>${e(value)}</code></pre>`;
const button=(text,action,cls='')=>`<button class="${cls}" data-action="${action}">${text}</button>`;
const routeButton=(text,route,cls='ghost')=>`<button class="${cls}" data-route="${route}">${text}</button>`;
const progress=(n,total)=>`<div class="progress" role="progressbar" aria-label="التقدم" aria-valuenow="${total?Math.round(n/total*100):0}" aria-valuemin="0" aria-valuemax="100"><i style="width:${total?n/total*100:0}%"></i></div>`;
const title=(ar,en,desc='')=>{const translated=desc&&window.MarjaaUI?.resolve(desc);return `<div class="page-heading"><div><h1 tabindex="-1">${pair(ar,en)}</h1>${desc?`<p>${translated?pair(desc,translated[1]):e(desc)}</p>`:''}</div></div>`;};
const typeLabel=q=>({mcq:'اختيار من متعدد',tf:'صح أو خطأ',output:'تتبّع الناتج',code:'كتابة الكود',text:'حل المسألة'})[q.type]||'تدريب';
const empty=(heading,description,cta='')=>`<div class="empty-state">${icon('book')}<h2>${e(heading)}</h2><p>${e(description)}</p>${cta}</div>`;
const chapterOptions=(c,value)=>`<option value="0">كل المحاضرات</option>${c.chapters.map(ch=>`<option value="${ch.id}" ${Number(value)===ch.id?'selected':''}>${ch.id}. ${e(ch.title)}</option>`).join('')}`;
function diagramFigure(q){
 if(!q.diagramImage||!/^diagram-images\/[a-zA-Z0-9_/-]+\.jpg$/.test(q.diagramImage))return '';
 const t=q.diagramTarget,valid=t&&[t.x,t.y,t.w,t.h].every(Number.isFinite)&&t.x>=0&&t.y>=0&&t.w>0&&t.h>0&&t.x+t.w<=100&&t.y+t.h<=100;
 const overlay=valid?`<span class="diagram-target-box" style="left:${t.x}%;top:${t.y}%;width:${t.w}%;height:${t.h}%" aria-hidden="true"><b>1</b></span>`:'';
 return `<figure class="diagram-question-figure">${valid?`<p class="diagram-target-location">${pair('التحديد ١: '+t.locationAr,'Highlight 1: '+t.locationEn)}</p>`:''}<div class="diagram-image-viewport" tabindex="0" role="region" aria-label="صورة السؤال قابلة للتكبير / Zoomable question image"><div class="diagram-target-frame"><img src="${e(q.diagramImage)}" alt="${e(q.diagramAltAr)} / ${e(q.diagramAltEn)}">${overlay}</div></div><button class="ghost diagram-zoom-button" data-diagram-zoom aria-pressed="false">${pair('تكبير أو تصغير الصورة','Zoom image in or out')}</button><figcaption>${pair(q.diagramAltAr,q.diagramAltEn)}</figcaption></figure>`;
}
if(typeof document!=='undefined')document.addEventListener('click',ev=>{const zoom=ev.target.closest('[data-diagram-zoom]');if(!zoom)return;const viewport=zoom.closest('.diagram-question-figure')?.querySelector('.diagram-image-viewport');if(viewport){ev.stopPropagation();zoom.setAttribute('aria-pressed',String(viewport.classList.toggle('is-zoomed')));}});
function optionText(q,i){
 const ar=q.optionsAr?.[i]||q.options[i],en=q.optionsEn?.[i]||q.options[i];
 return q.practiceSource&&ar===en?`<bdi lang="en" dir="ltr">${e(en)}</bdi>`:pair(ar,en);
}
function question(q,value,{locked=false,exam=false}={}){
 return `${diagramFigure(q)}<div class="question-meta"><span class="badge">المحاضرة ${q.ch}</span><span class="muted">${typeLabel(q)}</span></div><h2 class="question-title" tabindex="-1">${pair(q.title||q.prompt,q.titleEn||q.promptEn)}</h2>${q.title?`<p>${pair(q.prompt,q.promptEn)}</p>`:''}${q.code?code(q.code):''}${['mcq','tf'].includes(q.type)?`<div class="choices" role="group" aria-label="خيارات الإجابة">${q.options.map((o,i)=>`<button class="choice ${Number.isInteger(value)&&value===i?'selected':''}" data-choice="${i}" aria-pressed="${value===i}" ${locked?'disabled':''}><span class="choice-letter" dir="ltr">${Marjaa.language==='ar'?'أبجدهوز'[i]||i+1:String.fromCharCode(65+i)}</span>${optionText(q,i)}</button>`).join('')}</div>`:`<label for="response">${pair(q.type==='code'?'اكتب الكود':'إجابتك',q.type==='code'?'Write your code':'Your answer')}</label>${q.type==='code'||q.type==='output'?`<textarea id="response" class="answer-input ${q.type==='code'?'code-input':''}" dir="ltr" spellcheck="false" autocomplete="off" autocapitalize="off" ${locked?'readonly':''}>${e(value??q.starter??'')}</textarea>`:`<input id="response" class="answer-input" dir="auto" autocomplete="off" spellcheck="false" value="${e(value??'')}" ${locked?'readonly':''}>`}<p class="small muted">${q.type==='code'?'الفحص تعليمي يعتمد على أنماط المتطلبات؛ لا يشغّل Java. قارن بالحل وقيّم الحلول المكافئة بنفسك.':q.type==='output'?'ترتيب الأسطر مهم. يمكنك كتابة ERROR أو NO OUTPUT.':'اكتب الناتج، واحتفظ بالأصفار المطلوبة. تقبل المسافات بين مجموعات الخانات.'}</p>`}${exam?'':'<div id="hintBox"></div>'}`;
}
function feedback(q,result){return `<section class="feedback ${result.correct?'is-correct':''}" role="status"><h3>${result.revealed?'الحل مع التفسير':result.correct?'✓ إجابة صحيحة':'راجع الفكرة، وجرّب مرة ثانية'}</h3>${q.type==='code'?`${code(q.solution)}<ul class="checks">${q.checks.map(([name],i)=>`<li>${result.results?.[i]?.ok?'✓':'○'} ${pair(name,q.checksEn?.[i])}</li>`).join('')}</ul>${q.explain?`<p>${pair(q.explain,q.explainEn)}</p>${sourceLinks(q.source,q.sourcePages)}`:''}${button('حلّي مكافئ وصحيح','selfCorrect','ghost')}`:`<div class="solution">${['mcq','tf'].includes(q.type)?optionText(q,q.correct):code(q.answer)}</div><p>${pair(q.explain,q.explainEn)}</p>${sourceLinks(q.source,q.sourcePages)}`}</section>`;}
function sourceLinks(source,pages){
 if(!source?.href||!/^docs\/[a-zA-Z0-9_/-]+\.pdf$/.test(source.href)||!Array.isArray(pages))return '';
 const valid=[...new Set(pages)].filter(n=>Number.isInteger(n)&&n>0&&n<=2000).sort((a,b)=>a-b);if(!valid.length)return '';
 const digits=n=>String(n).replace(/[0-9]/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);
 const contiguous=valid.every((n,i)=>i===0||n===valid[i-1]+1),label=contiguous?digits(valid[0])+(valid.length>1?'–'+digits(valid.at(-1)):''):null;
 return `<p class="source-links">الملف الأصلي: ${label?`<a href="${e(source.href)}#page=${valid[0]}" target="_blank" rel="noopener">ص${label}</a>`:valid.map(n=>`<a href="${e(source.href)}#page=${n}" target="_blank" rel="noopener">ص${digits(n)}</a>`).join('، ')}</p>`;
}
function readingBlocks(blocks=[],source){const text=(ar,en)=>en?pair(ar,en):Marjaa.arabic(ar);return blocks.map(b=>{const reference=b.type==='heading'?'':sourceLinks(source,b.sourcePages);
 if(b.type==='code')return code(b.text)+reference;
 if(b.type==='figure'&&/^lesson-images\/[a-zA-Z0-9_/-]+\.jpg$/.test(b.src))return `<figure class="lesson-figure"><img src="${e(b.src)}" alt="${e(b.en||b.text)}" loading="lazy" width="1100" height="619"><figcaption>${text(b.text,b.en)}</figcaption></figure>${reference}`;
 if(b.type==='heading')return `<h3>${text(b.text,b.en)}</h3>`;
 if(b.type==='paragraph')return `<p>${text(b.text,b.en)}</p>${reference}`;
 if(b.type==='list')return `<ul>${b.items.map((t,i)=>`<li>${text(t,b.itemsEn?.[i])}</li>`).join('')}</ul>${reference}`;
 if(b.type==='table'&&b.rows.length)return `<div class="reading-table-wrap" tabindex="0" role="region" aria-label="جدول الشرح"><table><thead><tr>${b.rows[0].map((t,i)=>`<th scope="col">${text(t,b.rowsEn?.[0]?.[i])}</th>`).join('')}</tr></thead><tbody>${b.rows.slice(1).map((row,r)=>`<tr>${row.map((t,i)=>`<td>${text(t,b.rowsEn?.[r+1]?.[i])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${reference}`;
 return '';
}).join('');}
window.StudyUI={e,pair,icon,code,button,routeButton,progress,title,typeLabel,empty,chapterOptions,optionText,question,feedback,readingBlocks,sourceLinks};
})();
