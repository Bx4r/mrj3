/* The single application shell and controller for every registered course. */
(()=>{
'use strict';
const M=Marjaa,{e,pair,icon,button,routeButton,progress}=StudyUI,app=document.getElementById('app');
const nav=[['home','مساحة المذاكرة'],['learn','الشرح والدروس'],['review','مراجعة المادة'],['practice','التدريب'],['flash','بطاقات الحفظ'],['exam','اختبار المراجعة'],['mistakes','دفتر الأخطاء'],['glossary','قاموس التعريفات'],['docs','ملفات المحاضرات'],['videos','المقاطع'],['progress','تقدّمي وملاحظاتي']];
let profile=M.readJSON('marjaa-profile-v1',{}),active='',route='subjects',timer=null,editingName=false,toastTimer;
if(typeof profile?.name!=='string')profile={name:''};profile.name=profile.name.trim().slice(0,40);
const screens=new Map();
const ui=()=>{if(!screens.has(active))screens.set(active,{lesson:M.courses.get(active).lessons[0]?.id,ch:0,search:'',glossSearch:'',type:'all',practiceSource:'',queue:[],index:0,answer:undefined,result:null,flash:0,flipped:false,unmastered:false,examOpen:false});return screens.get(active);};
const current=()=>M.courses.get(active),state=()=>M.progress(active);
const context=()=>({c:current(),s:state(),u:ui()});
function toast(message){const el=document.getElementById('toast');clearTimeout(toastTimer);el.textContent=message;el.hidden=false;toastTimer=setTimeout(()=>el.hidden=true,4000);}
window.addEventListener('marjaa-toast',ev=>toast(ev.detail));window.addEventListener('marjaa-storage-error',()=>toast('تعذر الحفظ في المتصفح. صدّر نسخة من تقدمك قبل إغلاق الصفحة.'));
function themeButton(){return `<button class="icon-button theme-toggle" data-action="theme" aria-label="تبديل المظهر" title="تبديل المظهر">${icon(document.documentElement.dataset.theme==='light'?'moon':'sun')}</button>`;}
function brand(){return `<a class="brand" href="#subjects" data-route="subjects" aria-label="مرجع — كل المواد"><img src="brand-logo.png" alt="" width="40" height="40"><span>مرجع<small>مساحتك للفهم</small></span></a>`;}
function portal(content){clearInterval(timer);timer=null;app.innerHTML=`<div class="portal"><header class="portal-header">${brand()}<div class="header-actions">${themeButton()}${profile.name?`<button class="ghost" data-action="editName">${e(profile.name)}</button><span class="avatar" aria-hidden="true">${e(Array.from(profile.name)[0])}</span>`:''}</div></header><main id="main-content">${content}</main><footer class="portal-footer">مرجع · افهم الفكرة، وارجع لها وقت ما تحتاج.</footer></div>`;}
function onboarding(){portal(`<div class="welcome"><section><span class="eyebrow">أهلًا بك في مرجع</span><h1 tabindex="-1">كل فكرة تفهمها،<br><em>خطوة لقدّام.</em></h1><p>شرح واضح، تدريب يثبت المعلومة، وملاحظات ترجع لها. موادك كلها في مساحة واحدة.</p><div class="welcome-tools"><span>${icon('book')} افهم</span><span>${icon('practice')} جرّب</span><span>${icon('progress')} تابع تقدمك</span></div></section><form id="nameForm" class="card welcome-form"><span class="eyebrow">${editingName?'تعديل الاسم':'نبدأ بالتعارف'}</span><h2>وش تحب نناديك؟</h2><label for="displayName">اسمك أو الاسم اللي تفضّله</label><input id="displayName" maxlength="40" autocomplete="given-name" dir="auto" required value="${e(profile.name)}" placeholder="اكتب اسمك هنا"><p id="nameError" role="alert"></p><button type="submit">${editingName?'احفظ الاسم':'خلّنا نبدأ'} ${icon('arrow')}</button>${editingName?button('إلغاء','cancelName','ghost'):''}<p class="small muted">الاسم محفوظ على جهازك. ما تحتاج حسابًا أو كلمة مرور.</p></form></div>`);}
// Surface unfinished work without collecting new browsing history.
function coursePriority(course, saved) {
  if (saved.session && !saved.session.finished && saved.session.deadline > Date.now()) return 3;
  if (course.lessons.length && saved.read.length === course.lessons.length) return -1;
  if (saved.read.length) return 2;
  const hasActivity = saved.bookmarks.length || saved.mastered.length || saved.exams.length ||
    Object.keys(saved.attempts).length || Object.keys(saved.notes).length || Object.keys(saved.drafts).length;
  return hasActivity ? 1 : 0;
}

function subjectIcon(course) {
  const paths = {
    cne2302: 'M7 5h4a7 7 0 0 1 0 14H7zM2 8h5M2 16h5M18 12h4',
    csc2201: 'M12 3v17M6 21h12M3 7l9-2 9 2M5 7l-4 8h8L5 7Zm14 0-4 8h8l-4-8ZM1 15q4 5 8 0m6 0q4 5 8 0',
    'digital-transformation': 'M3 3h7v7H3zM3 14h7v7H3zM14 14h7v7h-7zM14 4h6v6M13 11l7-7'
  };
  if (paths[course.id]) return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[course.id]}"/></svg>`;
  return icon(course.lab === 'diagrams' ? 'diagrams' : course.id === 'csc2302' ? 'practice' : 'book');
}

function studyIllustration() {
  return `<svg class="study-art" viewBox="0 0 270 220" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <g stroke-width="1.4">
      <path opacity=".25" stroke-dasharray="3 6" d="M23 137 136 196 252 137M65 48Q95 7 168 29M221 64q30 13 25 43"/>
      <g class="book-cover">
        <path d="M33 125 139 75 236 119 236 141 130 194 33 148Q25 139 33 125Z"/>
        <path d="m33 125 97 45 106-51M130 170q-8 12 0 24M37 130l87 41M37 143l86 41M134 174l96-47v10l-96 48"/>
        <path opacity=".48" d="m139 177 84-41M65 146l34 16"/>
        <path d="M49 108 151 60 235 100 235 119 132 168 49 129Q41 120 49 108Z"/>
        <path d="m49 108 83 39 103-47M132 147q-7 9 0 21M136 151l94-46v10l-94 45M56 116l65 30M55 124l65 30"/>
        <path fill="currentColor" d="m174 134 17-8v26l-9-3-8 11z"/>
      </g>
      <g class="book-pages">
        <path d="M36 88 122 47 232 90 144 137 36 96Z"/>
        <path d="m36 88 108 43 88-46v6l-88 46M144 131v6"/>
        <path d="M38 84 46 68 127 29 145 68 207 58 231 85 145 128Q136 113 38 84Z"/>
        <path d="M47 69Q96 64 144 122L225 79Q194 37 141 49Z"/>
        <path d="M49 63 128 25Q184 24 224 76L144 118Q106 69 49 63Z"/>
        <path d="M144 118Q108 69 49 63L49 45Q115 41 144 98Z"/>
        <path d="M144 98Q164 62 213 46L213 70Q168 84 144 118Z"/>
        <path d="M144 98 223 58Q191 9 128 8L49 45Q112 43 144 98Z"/>
        <path d="M144 98 223 58Q224 38 230 26L154 64Q144 79 144 98Z"/>
        <path d="M144 97Q163 59 215 48L221 71Q162 83 144 118Z"/>
        <path d="M144 98Q165 64 216 54L227 74Q170 86 144 118Z"/>
        <path opacity=".6" d="m91 45 48-23m-35 28 48-23m-36 30 27-13m-16 21 47-23m-40 31 31-15M55 72q51 6 85 51m12-4q21-24 72-37"/>
      </g>
      <path d="M36 22v18m-9-9h18m-15-5 11 11m0-11L30 37M244 51v12m-6-6h12M69 174v14m-7-7h14"/>
      <circle cx="210" cy="17" r="2"/><circle cx="24" cy="66" r="2"/><circle cx="228" cy="162" r="2"/>
    </g>
  </svg>`;
}

function subjectCard({course, saved}, featured) {
  const ar = course.language === 'ar';
  const label = (arabic, english) => ar ? M.arabic(arabic) : pair(arabic, english);
  const done = saved.read.length;
  const lessons = course.lessons.length;
  const id = e(course.id);
  const title = label(course.name, course.en);
  const stats = [
    [course.chapters.length, 'محاضرات', 'Lectures'],
    [lessons, 'دروس', 'Lessons'],
    [course.items.length, 'أسئلة', 'Questions']
  ].filter(([count]) => count > 0);
  const action = done && done < lessons ? label('كمّل مذاكرتك', 'Continue') : label('افتح المادة', 'Open course');
  const summary = stats.map(([count, arabic, english]) =>
    `<li><strong dir="ltr">${count}</strong><span>${label(arabic, english)}</span></li>`).join('');
  return `<article class="card subject-card${featured ? ' featured-subject' : ''}" aria-labelledby="name-${id}">
    ${featured ? studyIllustration() : ''}
    <div class="subject-ident">
      <span class="course-symbol">${subjectIcon(course)}</span>
      ${course.code && course.code !== course.name ? `<bdi>${e(course.code)}</bdi>` : ''}
    </div>
    <h2 id="name-${id}">${title}</h2>
    <p class="subject-description" id="intro-${id}" ${featured ? '' : 'hidden'}>${label(course.description,course.descriptionEn)}</p>
    ${summary ? `<ul class="course-counts">${summary}</ul>` : ''}
    ${!lessons && !course.items.length ? `<p class="muted">${label('لا توجد دروس أو أسئلة حاليًا','No lessons or questions yet')}</p>` : ''}
    ${lessons && (done || featured) ? `<div class="subject-progress">
      <span>${label('الدروس المكتملة','Lessons completed')}</span>
      <bdi dir="ltr">${done} / ${lessons}</bdi>
      ${progress(done, lessons)}
    </div>` : ''}
    <button type="button" data-open-course="${id}" class="subject-open${featured ? '' : ' icon-button'}"
        aria-labelledby="action-${id} name-${id}" aria-describedby="intro-${id}">
      <span id="action-${id}" ${featured ? '' : 'hidden'}>${action}</span>${icon('arrow')}
    </button>
  </article>`;
}

function subjects() {
  const entries = [...M.courses.values()].map(course => {
    const saved = M.progress(course.id);
    return {course, saved, priority: coursePriority(course, saved)};
  });
  entries.sort((a, b) => b.priority - a.priority);
  const total = entries.reduce((sum, entry) => sum + entry.course.lessons.length, 0);
  const completed = entries.reduce((sum, entry) => sum + entry.saved.read.length, 0);
  portal(`<div class="subjects-heading">
    <h1 tabindex="-1">${pair('وش بنذاكر اليوم يا ' + profile.name + '؟', 'What shall we study today?')}</h1>
    ${total ? `<div class="subjects-total">
      <span class="total-ring" aria-hidden="true" style="--completion:${completed/total*100}%">${icon('book')}</span>
      <div><bdi dir="ltr">${completed} <span>/ ${total}</span></bdi>${pair('الدروس المكتملة','Lessons completed')}</div>
    </div>` : ''}
  </div>
  ${StudyDesk.toolbar(true)}
  <section class="subject-grid" aria-label="موادك">
    ${entries.map((entry,index) => subjectCard(entry, index === 0)).join('') || `<p>${pair('لا توجد مواد حاليًا','No courses available yet')}</p>`}
  </section>
  <div class="local-notice">${icon('progress')}<p>تقدمك محفوظ في هذا المتصفح. تقدر تصدّر نسخة من صفحة «تقدّمي وملاحظاتي» داخل كل مادة.</p></div>`);
}
function keepFocus(){const el=document.activeElement;if(!app.contains(el))return ()=>{};const attributes=['id','data-action','data-choice','data-bookmark','data-read','data-master','data-exam-index','data-doc-kind'];const key=attributes.find(a=>el.hasAttribute(a));if(!key)return ()=>{};const selector='['+key+'="'+CSS.escape(el.getAttribute(key))+'"]';return ()=>{const next=app.querySelector(selector);if(next&&!next.disabled)next.focus({preventScroll:true});else{const feedback=app.querySelector('.feedback');if(feedback){feedback.tabIndex=-1;feedback.focus({preventScroll:true});}}};}
function shell(content){const restoreFocus=keepFocus();const c=current();app.innerHTML=`<div class="study-shell"><aside class="sidebar" id="study-sidebar">${brand()}<div class="course-switch"><label for="course-select">مادتك الحالية</label><select id="course-select">${[...M.courses.values()].map(x=>`<option value="${e(x.id)}" ${x.id===c.id?'selected':''}>${e(x.name)}</option>`).join('')}</select><span class="course-code" dir="ltr">${e(c.code)}</span></div><nav aria-label="أدوات المادة"><button class="back-subjects" data-route="subjects">${icon('arrow')} كل المواد</button><span class="nav-group-label">تعلّم وراجع</span>${nav.map(([id,label],i)=>`${i===9?'<span class="nav-group-label">مواردك وتقدمك</span>':''}<button data-route="${id}" data-nav="${id}" class="nav-link ${route===id?'active':''}" ${route===id?'aria-current="page"':''}>${icon(id==='learn'?'book':id)}<span>${label}</span></button>`).join('')}${c.lab?`<span class="nav-group-label">أدوات المادة</span><button class="nav-link ${route==='lab'?'active':''}" data-route="lab" ${route==='lab'?'aria-current="page"':''}>${icon(c.lab==='diagrams'?'diagrams':'lab')}<span>${e(c.labLabel||'مختبر البوابات')}</span></button>`:''}</nav><div class="sidebar-foot"><span class="status-dot"></span> التقدم محفوظ على جهازك</div></aside><button class="nav-backdrop" data-action="closeMenu" aria-label="أغلق القائمة" tabindex="-1" hidden></button><div class="main-wrap"><header class="topbar"><div><span class="small muted">${e(c.code)} <span aria-hidden="true">/</span> ${e(c.name)}</span><strong>${e(nav.find(([r])=>r===route)?.[1]||(route==='lab'?(c.labLabel||'مختبر البوابات'):'أدوات المادة'))}</strong></div>${StudyDesk.toolbar()}<div class="header-actions">${themeButton()}<button class="avatar" data-action="editName" aria-label="تغيير الاسم">${e(Array.from(profile.name)[0])}</button><button class="icon-button menu-toggle" data-action="menu" aria-label="قائمة أدوات المادة" aria-controls="study-sidebar" aria-expanded="false">${icon('menu')}</button></div></header><main id="main-content">${content}</main><footer class="app-footer">التدريبات تعليمية، وليست أسئلة اختبار مؤكدة.<span>مرجع · خطوة واضحة كل مرة</span></footer></div><div class="mobile-tabs" role="group" aria-label="تنقل سريع">${[['home','الرئيسية'],['learn','الشرح'],['practice','التدريب'],['progress','تقدمي']].map(([r,t])=>`<button data-route="${r}" ${route===r?'aria-current="page"':''}>${icon(r==='learn'?'book':r)}<span>${t}</span></button>`).join('')}<button data-action="menu" aria-label="كل الأدوات" aria-controls="study-sidebar" aria-expanded="false">${icon('menu')}<span>المزيد</span></button></div></div>`;
const browse = StudyDesk.libraryButton(route,c.id);
if (browse) app.querySelector('main .page-heading')?.insertAdjacentHTML('beforeend',browse);
syncSidebar();restoreFocus();startClock();if(route==='exam'&&state().session?.finished){const archive=app.querySelector('[data-action="archiveExam"]');if(archive)archive.disabled=state().session.ids.some(id=>current().items.find(q=>q.id===id).type==='code'&&state().session.self?.[id]===undefined);}}
function render(){M.setLanguage(active&&route!=='subjects'&&current()?.language==='ar'?'ar':'bilingual');if(!profile.name||editingName){onboarding();return;}if(route==='subjects'||!active){subjects();return;}const c=current();if(route==='docs'){MarjaaResources.mountDocs(c.id,shell);return;}if(route==='videos'){MarjaaResources.mountVideo(c.id,shell);return;}if(route==='lab'&&c.lab){CourseLabs[c.lab](shell,c);return;}if(route==='practice'&&!ui().queue.length)resetQueue();shell((StudyViews[route]||StudyViews.home)(context()));}
// Animate deliberate navigation, without delaying state changes or typing.
let keyboardNavigation=false,contentMotion;
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
document.addEventListener('keydown',()=>{keyboardNavigation=true;},true);
document.addEventListener('pointerdown',()=>{keyboardNavigation=false;},true);
reducedMotion.addEventListener('change',()=>contentMotion?.cancel());
function animateContent(selector='main'){
 contentMotion?.cancel();
 if(keyboardNavigation||reducedMotion.matches)return;
 const target=app.querySelector(selector);
 if(target?.animate)contentMotion=target.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:200,easing:getComputedStyle(document.documentElement).getPropertyValue('--ease-out').trim()||'ease-out'});
}
function navigate(next){MarjaaResources.leaveMedia();const same=route===next;route=next;render();
 if (next==='learn') StudyDesk.remember(active,'lesson',app.querySelector('#lesson-note')?.dataset.note);
 window.scrollTo({top:0,behavior:'instant'});app.querySelector('main h1')?.focus({preventScroll:true});animateContent(same&&next==='learn'?'.lesson-content':'main');}
function openCourse(id){
  if(!M.courses.has(id))return;
  const fromGrid = route === 'subjects';
  MarjaaResources.leaveMedia();
  active=id;
  route='home';
  render();
  StudyDesk.remember(id,'course',id);
  window.scrollTo({top:0,behavior:'instant'});
  if (fromGrid && keyboardNavigation) app.querySelector('main h1')?.focus({preventScroll:true});
  animateContent();
}
function openVideo(courseId, videoId) {
  if (!M.courses.has(courseId) || !MarjaaResources.selectVideo(courseId,videoId)) return;
  active = courseId;
  navigate('videos');
  StudyDesk.remember(courseId,'video',videoId);
}
function openLesson(courseId, lessonId) {
  const lesson = M.courses.get(courseId)?.lessons.find(row => row.id === lessonId);
  if (!lesson) return;
  active = courseId;
  Object.assign(ui(), {lesson:lessonId, ch:lesson.ch, search:''});
  navigate('learn');
}
function resetQueue(ids,shuffleSource=false){
 const c=current(),u=ui();
 const filtered=ids||c.items.filter(q=>(!u.ch||q.ch===u.ch)&&(u.type==='all'||q.type===u.type)&&(!u.practiceSource||q.practiceSource===u.practiceSource)).map(q=>q.id);
 const keepOrder=ids||(u.practiceSource&&!shuffleSource);
 u.queue=keepOrder?filtered:M.shuffle(filtered);
 u.index=0;u.answer=undefined;u.result=null;
}
function practiceCurrent(){return current().items.find(q=>q.id===ui().queue[ui().index]);}
function toggleArray(key,id,courseId=active){
 const s=M.progress(courseId), before=s[key];
 s[key]=before.includes(id)?before.filter(x=>x!==id):[...before,id];
 if(!M.save(courseId) && key==='bookmarks'){s[key]=before;return false;}
 if(key!=='bookmarks'||(courseId===active && route==='progress'))render();
 else if(courseId===active && route==='learn'){
  const star=app.querySelector('[data-bookmark]');
  if(star?.dataset.bookmark===id){
   const saved=s.bookmarks.includes(id);
   star.classList.toggle('saved',saved);
   star.setAttribute('aria-pressed',String(saved));
  }
 }
 return true;
}
function toggleBookmark(courseId,id){
 return toggleArray('bookmarks',id,courseId);
}
function finishExam(auto=false){const session=state().session;if(!session||session.finished)return;if(!auto&&!confirm(MarjaaUI.message('تسليم المحاولة الآن وإظهار الحلول؟')))return;session.finished=true;session.date=new Date().toISOString();session.self=session.self||{};for(const id of session.ids){const q=current().items.find(q=>q.id===id);if(q.type!=='code')M.record(active,q,session.answers[id]);}M.save(active);if(auto)toast('انتهى وقت الاختبار، وحُفظت المحاولة للمراجعة.');render();}
function startClock(){clearInterval(timer);const session=state().session;if(!session||session.finished)return;const tick=()=>{const secs=Math.max(0,Math.ceil((session.deadline-Date.now())/1000)),el=document.getElementById('examClock');if(el)el.textContent=String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');if(!secs)finishExam(true);};timer=setInterval(tick,1000);tick();}
function menu(open){const sidebar=document.getElementById('study-sidebar');if(!sidebar)return;sidebar.classList.toggle('mobile-open',open);sidebar.inert=!open;sidebar.setAttribute('aria-hidden',String(!open));app.querySelector('.nav-backdrop').hidden=!open;app.querySelectorAll('[data-action="menu"]').forEach(b=>b.setAttribute('aria-expanded',String(open)));document.body.classList.toggle('menu-open',open);if(open)sidebar.querySelector('select,button,a')?.focus();else app.querySelector('.menu-toggle')?.focus();}
function syncSidebar(){const side=document.getElementById('study-sidebar');if(!side)return;const small=matchMedia('(max-width: 900px)').matches;side.inert=small;side.setAttribute('aria-hidden',String(small));side.classList.remove('mobile-open');document.body.classList.remove('menu-open');app.querySelector('.nav-backdrop').hidden=true;app.querySelectorAll('[data-action="menu"]').forEach(b=>b.setAttribute('aria-expanded','false'));}
window.addEventListener('resize',syncSidebar);document.addEventListener('keydown',ev=>{const side=document.getElementById('study-sidebar');if(!side?.classList.contains('mobile-open'))return;if(ev.key==='Escape'){ev.preventDefault();menu(false);}if(ev.key==='Tab'){const items=[...side.querySelectorAll('a,button,select')],first=items[0],last=items.at(-1);if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus();}else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus();}}});
function action(name){if(name==='theme'){const theme=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=theme;try{localStorage.setItem('marjaa-theme',theme);}catch{}app.querySelectorAll('.theme-toggle').forEach(b=>b.innerHTML=icon(theme==='light'?'moon':'sun'));return;}if(name==='editName'){editingName=true;render();return;}if(name==='cancelName'){editingName=false;render();return;}if(name==='menu'){menu(!app.querySelector('.sidebar')?.classList.contains('mobile-open'));return;}if(name==='closeMenu'){menu(false);return;}
 const c=current(),s=state(),u=ui(),q=practiceCurrent();
 if(name==='check'||name==='reveal'){const answer=u.answer??s.drafts[q.id];if(name==='check'&&(answer===undefined||String(answer).trim()==='')){toast('اكتب إجابتك أو اختر أحد الخيارات أولًا.');return;}u.result={...M.grade(q,answer),revealed:name==='reveal'};if(name==='reveal')u.result.correct=false;M.record(active,q,answer,{revealed:name==='reveal'});render();}
 else if(name==='selfCorrect'){M.record(active,q,u.answer,{selfCorrect:true});u.result.correct=true;render();toast('حُفظ تقييمك الذاتي للحل.');}
 else if(name==='next'){u.index=(u.index+1)%u.queue.length;u.answer=undefined;u.result=null;render();}
 else if(name==='shuffle'){resetQueue(undefined,true);render();}
 else if(name==='resetPractice'){u.ch=0;u.type='all';u.practiceSource='';resetQueue();render();}
 else if(name==='hint'){document.getElementById('hintBox').innerHTML=`<aside class="callout">${pair(q.hint,q.hintEn)}</aside>`;}
 else if(name==='flip'){u.flipped=!u.flipped;render();}
 else if(name==='flashPrev'||name==='flashNext'){const count=c.lessons.filter(l=>(!u.ch||l.ch===u.ch)&&(!u.unmastered||!s.mastered.includes(l.id))).length;u.flash=(u.flash+(name==='flashNext'?1:-1)+count)%count;u.flipped=false;render();}
 else if(name==='retryMistakes'){u.ch=0;u.type='all';u.practiceSource='';resetQueue(c.items.filter(q=>s.attempts[q.id]?.correct===false).map(q=>q.id));navigate('practice');}
 else if(name==='startExam'){if(s.session&&!confirm(MarjaaUI.message('توجد محاولة محفوظة. هل تستبدلها بمحاولة جديدة؟')))return;if(!M.createExam(active)){toast('لا توجد أسئلة لهذه المادة بعد.');return;}u.examOpen=true;render();}
 else if(name==='resumeExam'){u.examOpen=true;render();}
 else if(name==='pauseExam'){u.examOpen=false;navigate('home');toast('حُفظت المحاولة. المؤقت يستمر حتى موعد النهاية.');}
 else if(name==='examPrev'||name==='examNext'){if(name==='examNext'&&s.session.index===s.session.ids.length-1){finishExam();return;}s.session.index=Math.max(0,Math.min(s.session.ids.length-1,s.session.index+(name==='examNext'?1:-1)));M.save(active);render();}
 else if(name==='submitExam')finishExam();
 else if(name==='archiveExam'){const ex=s.session;if(ex.ids.some(id=>c.items.find(q=>q.id===id).type==='code'&&ex.self?.[id]===undefined))return;for(const id of ex.ids){const q=c.items.find(q=>q.id===id);if(q.type==='code')M.record(active,q,ex.answers[id],{selfCorrect:ex.self[id]===2,revealed:ex.self[id]!==2});}s.exams.push({date:ex.date||new Date().toISOString(),score:M.examScore(c,ex),selfAssessed:ex.ids.some(id=>c.items.find(q=>q.id===id).type==='code')});s.session=null;u.examOpen=false;M.save(active);navigate('progress');toast('حُفظت نتيجة الاختبار.');}
 else if(name==='print')window.print();
 else if(name==='export'){const blob=new Blob([JSON.stringify(M.exportProgress(active),null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`marjaa-${active}-progress.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 else if(name==='import')document.getElementById('importFile').click();
}
app.addEventListener('click',ev=>{const el=ev.target.closest('button,a');if(!el)return;if(el.dataset.openCourse){openCourse(el.dataset.openCourse);return;}if(el.dataset.route){ev.preventDefault();navigate(el.dataset.route);return;}if(el.dataset.action){action(el.dataset.action);if(['flip','flashPrev','flashNext','next','examPrev','examNext'].includes(el.dataset.action))animateContent();return;}if(!active)return;const u=ui(),s=state();
 if(el.dataset.lesson){u.lesson=el.dataset.lesson;u.ch=current().lessons.find(l=>l.id===u.lesson)?.ch||0;u.search='';navigate('learn');}
 else if(el.dataset.bookmark)toggleBookmark(active,el.dataset.bookmark);
 else if(el.dataset.read)toggleArray('read',el.dataset.read);
 else if(el.dataset.master){toggleArray('mastered',el.dataset.master);}
 else if(el.dataset.practiceCh){u.ch=+el.dataset.practiceCh;u.type='all';u.practiceSource='';resetQueue();navigate('practice');}
 else if(el.dataset.retry){u.ch=0;u.type='all';u.practiceSource='';resetQueue([el.dataset.retry]);navigate('practice');}
 else if(el.hasAttribute('data-choice')){const answer=+el.dataset.choice;if(route==='exam'){s.session.answers[s.session.ids[s.session.index]]=answer;M.save(active);}else u.answer=answer;render();}
 else if(el.hasAttribute('data-exam-index')){s.session.index=+el.dataset.examIndex;M.save(active);render();}
});
app.addEventListener('submit',ev=>{if(ev.target.id!=='nameForm')return;ev.preventDefault();const name=document.getElementById('displayName').value.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,'').trim().slice(0,40);if(!name){document.getElementById('nameError').textContent='اكتب اسمًا أولًا.';return;}const firstVisit=!profile.name;profile={name};M.writeJSON('marjaa-profile-v1',profile);editingName=false;render();if(firstVisit)window.scrollTo({top:0,behavior:'instant'});});
app.addEventListener('input',ev=>{const el=ev.target;if(el.dataset.note){state().notes[el.dataset.note]=el.value;const ok=M.save(active);document.getElementById('note-status').textContent=ok?'تم الحفظ ✓':'تعذر الحفظ؛ صدّر نسخة من تقدمك.';}
 if(el.id==='response'){if(route==='exam'){state().session.answers[state().session.ids[state().session.index]]=el.value;}else{ui().answer=el.value;state().drafts[practiceCurrent().id]=el.value;}M.save(active);}
 if(el.dataset.search){const key=el.dataset.search==='lesson'?'search':'glossSearch',start=el.selectionStart;ui()[key]=el.value;const id=el.id;render();const next=document.getElementById(id);next.focus();next.setSelectionRange(start,start);}});
app.addEventListener('change',async ev=>{const el=ev.target;if(el.id==='course-select'){openCourse(el.value);return;}if(el.dataset.filter){const u=ui();if(el.dataset.filter==='chapter')u.ch=+el.value;if(el.dataset.filter==='type')u.type=el.value;if(el.dataset.filter==='practice-source'){u.practiceSource=el.value;u.ch=0;u.type='all';}if(el.dataset.filter==='unmastered')u.unmastered=el.checked;u.flash=0;u.flipped=false;resetQueue();render();}
 if(el.dataset.selfScore){const ex=state().session;if(el.value==='')delete ex.self[el.dataset.selfScore];else ex.self[el.dataset.selfScore]=+el.value;M.save(active);const opened=[...app.querySelectorAll('.exam-review details[open]')].map(x=>[...x.parentNode.children].indexOf(x));render();for(const i of opened)app.querySelectorAll('.exam-review details')[i].open=true;}
 if(el.id==='importFile'){const id=active;try{const file=el.files?.[0];if(!file||file.size>2e6)throw Error();const raw=JSON.parse(await file.text());if(!confirm(MarjaaUI.message('استبدال تقدم هذه المادة بالنسخة المستوردة؟ تأكد من تصدير تقدمك الحالي إذا كنت تحتاجه.')))return;M.importProgress(id,raw);screens.delete(id);render();toast('تم استيراد تقدم المادة.');}catch(error){toast(error.message==='STORAGE_UNAVAILABLE'?'تعذر حفظ النسخة المستوردة؛ تقدمك السابق باقٍ. صدّر نسخة ووفّر مساحة ثم جرّب مرة ثانية.':'الملف غير صالح لهذه المادة. اختر نسخة تقدم صدّرتها من مرجع.');}}});
window.addEventListener('marjaa-course-added',()=>{if(document.readyState!=='loading')render();});
app.addEventListener('change',ev=>{
  if (ev.target.id==='resource-video-select') StudyDesk.remember(active,'video',ev.target.value);
},true);
window.MarjaaApp={render,toggleBookmark,openCourse,openLesson,openVideo,navigate};render();
})();

