/* Shared course contract and backward-compatible local progress. No backend. */
(()=>{
'use strict';
const courses=new Map(),states=new Map();
const own=(v,k)=>Object.prototype.hasOwnProperty.call(v,k);
const object=v=>v&&typeof v==='object'&&!Array.isArray(v);
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function plainArabic(value){const text=String(value??''),rx=/[−–-]?[A-Za-z0-9][A-Za-z0-9_.$<>()\[\]{}:;+*/=!?"', −–×÷′₀-₉⁰-⁹^-]*/g;let at=0,result='',m;while((m=rx.exec(text))){const part=m[0].trimEnd();result+=escape(text.slice(at,m.index))+'<bdi dir="ltr">'+escape(part)+'</bdi>';at=m.index+part.length;}return result+escape(text.slice(at));}
let displayLanguage='bilingual';
const setLanguage=value=>{displayLanguage=value==='ar'?'ar':'bilingual';};
function arabic(value){return String(value??'').split(/(﴿[^﴾]*﴾)/g).map(part=>{
 if(!part.startsWith('﴿')||!part.endsWith('﴾'))return plainArabic(part);
 const raw=part.slice(1,-1),normalize=t=>t.normalize('NFKC').replace(/[\p{M}ـ]/gu,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/\s+/g,' ').trim(),key=normalize(raw),known=window.MARJAA_QURAN_EXCERPTS?.find(q=>q.original===raw||q.text===raw||normalize(q.original)===key||normalize(q.text)===key);
 return `<span class="quran-verse" lang="ar" dir="rtl">﴿${escape(known?.text||raw)}﴾</span>`;
}).join('');}
const pair=(ar,en)=>displayLanguage!=='ar'&&en&&en!==ar?`<span class="bilingual en-first"><span class="primary-text" lang="en" dir="ltr">${escape(en)}</span><span class="translation" lang="ar" dir="rtl">${arabic(ar)}</span></span>`:`<span class="bilingual"><span lang="ar" dir="rtl">${arabic(ar)}</span></span>`;
const fresh=()=>({version:1,read:[],mastered:[],bookmarks:[],attempts:{},notes:{},drafts:{},exams:[],session:null});
function readJSON(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}}
function writeJSON(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{window.dispatchEvent(new CustomEvent('marjaa-storage-error'));return false;}}
function registerCourse(input){
 if(!input||!input.id||!input.progressKey||!Array.isArray(input.chapters)||!Array.isArray(input.lessons)||!Array.isArray(input.questions))throw Error('A course needs id, progressKey, chapters, lessons and questions.');
 if(courses.has(input.id)||[...courses.values()].some(c=>c.progressKey===input.progressKey))throw Error('Course and progress keys must be unique.');
 const c={description:'شرح وتدريب ومراجعة في مكان واحد.',en:'',writing:[],...input};
 c.items=[...c.questions,...c.writing];
 const ids=new Set();for(const item of [...c.lessons,...c.items]){if(!item.id||ids.has(item.id))throw Error('Duplicate or missing lesson/question ID.');ids.add(item.id);}
 const chapters=new Set(c.chapters.map(ch=>ch.id));if([...c.lessons,...c.items].some(x=>!chapters.has(x.ch)))throw Error('Unknown chapter.');
 const types=new Set(['mcq','tf','output','code','text']);for(const q of c.items){if(!types.has(q.type)||(['mcq','tf'].includes(q.type)&&(!Array.isArray(q.options)||!Number.isInteger(q.correct)||q.correct<0||q.correct>=q.options.length))||(q.type==='code'&&!Array.isArray(q.checks)))throw Error('Invalid question.');}
 courses.set(c.id,c);window.dispatchEvent(new CustomEvent('marjaa-course-added',{detail:c.id}));return c;
}
function validateSession(c,s){
 if(!object(s)||!Array.isArray(s.ids)||!s.ids.length||new Set(s.ids).size!==s.ids.length||!s.ids.every(id=>c.items.some(q=>q.id===id))||!Number.isInteger(s.index)||s.index<0||s.index>=s.ids.length||!Number.isFinite(s.deadline)||!object(s.answers))return null;
 const answers=Object.fromEntries(Object.entries(s.answers).filter(([id,a])=>{const q=c.items.find(x=>x.id===id);return q&&(['mcq','tf'].includes(q.type)?Number.isInteger(a)&&a>=0&&a<q.options.length:typeof a==='string');}));
 const self=Object.fromEntries(Object.entries(object(s.self)?s.self:{}).filter(([id,v])=>c.items.some(q=>q.id===id&&q.type==='code')&&[0,1,2].includes(v)));
 return {...s,answers,self,finished:s.finished===true};
}
// Keep lesson IDs compatible with saved progress and validate resource keys against this course.
const bookmarkId=(type,id)=>type==='lesson'?id:type+':'+id;
function sanitize(c,s,{strict=false}={}){
 if(!object(s)||(strict&&(s.version!==1||!['read','mastered'].every(k=>Array.isArray(s[k]))||!object(s.notes)||!object(s.attempts))))throw Error('Invalid progress file.');
 const state={...fresh(),...s,version:1},lessonIDs=new Set(c.lessons.map(l=>l.id)),itemIDs=new Set(c.items.map(q=>q.id));
 for(const k of ['read','mastered'])state[k]=[...new Set((Array.isArray(s[k])?s[k]:[]).filter(id=>lessonIDs.has(id)))];
 const valid=new Set(lessonIDs);
 for(const doc of window.MarjaaResources?.resources(c.id).documents||[])valid.add(bookmarkId('file',doc.id));
 for(const video of window.MarjaaResources?.videos(c.id)||[])valid.add(bookmarkId('video',video.id));
 const bookmarks=new Map();
 for(const key of Array.isArray(s.bookmarks)?s.bookmarks:[]){
  if(typeof key!=='string')continue;
  const id=key.startsWith('file:')?key.replace(/#page=[1-9]\d{0,6}$/,''):key;
  if(valid.has(id))bookmarks.set(id,key);
 }
 state.bookmarks=[...bookmarks.values()];
 state.notes=Object.fromEntries(Object.entries(object(s.notes)?s.notes:{}).filter(([id,n])=>lessonIDs.has(id)&&typeof n==='string'));
 state.drafts=Object.fromEntries(Object.entries(object(s.drafts)?s.drafts:{}).filter(([id,n])=>itemIDs.has(id)&&typeof n==='string'));
 state.attempts=Object.fromEntries(Object.entries(object(s.attempts)?s.attempts:{}).filter(([id,a])=>itemIDs.has(id)&&object(a)&&typeof a.correct==='boolean'));
 state.exams=(Array.isArray(s.exams)?s.exams:[]).filter(e=>object(e)&&typeof e.date==='string'&&Number.isFinite(e.score)&&e.score>=0&&e.score<=20);
 state.session=validateSession(c,s.session);return state;
}
function progress(id){if(!states.has(id)){const c=courses.get(id);let s;try{s=sanitize(c,readJSON(c.progressKey,{}));}catch{s=fresh();}states.set(id,s);}return states.get(id);}
function save(id){return writeJSON(courses.get(id).progressKey,progress(id));}
function importProgress(id,raw){const c=courses.get(id);let s;
 if(object(raw)&&own(raw,'course')){if(raw.course!==id)throw Error('This backup belongs to a different course.');s=raw.data;}
 else{if(id!=='csc2302')throw Error('Choose a backup for this course.');s=raw;}
 const value=sanitize(c,s,{strict:true});if(!writeJSON(c.progressKey,value))throw Error('STORAGE_UNAVAILABLE');states.set(id,value);return value;
}
const exportProgress=id=>({format:'marjaa-course-progress',version:1,course:id,data:progress(id)});
const shuffle=items=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function normal(value){return String(value??'').replace(/\r/g,'').trim().split('\n').map(l=>l.trim().replace(/[ \t]+/g,' ')).join('\n');}
function normalLogic(v){return String(v??'').trim().replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[−–]/g,'-').replace(/٫/g,'.').replace(/[\s,،]/g,'').toUpperCase();}
function grade(q,value){
 if(q.type==='code'){const text=String(value??'').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,'');const results=q.checks.map(([name,pattern])=>({name,ok:new RegExp(pattern).test(text)}));return {correct:results.every(x=>x.ok),results};}
 if(['mcq','tf'].includes(q.type))return {correct:Number.isInteger(value)&&value===q.correct};
 let answer=value;if(q.normalize==='logic')return {correct:normalLogic(value)===normalLogic(q.answer)};
 if(/^(error|compile(?:r| time| compilation)? error|خطأ|خطا|خطأ ترجمة)$/i.test(normal(value)))answer='ERROR';
 if(/^(no output|لا يوجد ناتج|لا يطبع شي(?:ء|ئا)|لا شيء)$/i.test(normal(value)))answer='NO OUTPUT';
 return {correct:normal(answer)===normal(q.answer)};
}
function record(id,q,value,{revealed=false,selfCorrect=false}={}){const s=progress(id),old=s.attempts[q.id];s.attempts[q.id]={...old,correct:!revealed&&(selfCorrect||grade(q,value).correct),count:(old?.count||0)+1,date:new Date().toISOString(),type:q.type,revealed,answer:value??''};save(id);}
function createExam(id){const c=courses.get(id),objective=shuffle(c.items.filter(q=>q.type!=='code')),code=shuffle(c.items.filter(q=>q.type==='code')).slice(0,Math.max(3,20-objective.length));const ids=[...objective.slice(0,20-code.length),...code].map(q=>q.id);
 if(!ids.length)return null;const session={ids,index:0,answers:{},self:{},deadline:Date.now()+35*60000,finished:false,scoring:'equal-v1'};progress(id).session=session;save(id);return session;
}
function examScore(c,session){const legacy=session.scoring!=='equal-v1';let earned=0,total=0;for(const id of session.ids){const q=c.items.find(q=>q.id===id);if(!q)continue;const weight=legacy&&q.type==='code'?2:1;total+=weight;earned+=q.type==='code'?(Number(session.self?.[id])||0)/2*weight:grade(q,session.answers[id]).correct?weight:0;}return total?Math.round(earned/total*200)/10:0;}
window.Marjaa={get language(){return displayLanguage;},setLanguage,courses,registerCourse,bookmarkId,progress,save,importProgress,exportProgress,readJSON,writeJSON,escape,arabic,pair,shuffle,grade,record,createExam,examScore,validateSession};
window.esc=escape;window.toast=message=>window.dispatchEvent(new CustomEvent('marjaa-toast',{detail:message}));
})();
