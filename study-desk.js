/* Quick study tools use the current catalog, independently of course and exam state. */
(() => {
  'use strict';
  const M = window.Marjaa;
  const { e, icon, pair } = StudyUI;
  const PLAN = 'marjaa-plan-v1';
  const FOCUS = 'marjaa-focus-v1';
  const VIEW = 'marjaa-library-view-v1';
  const RECENT = 'marjaa-recent-v1';
  const durations = [15, 25, 45];
  const minute = 60000;
  const dialog = document.createElement('dialog');
  dialog.className = 'study-desk';
  dialog.dir = 'rtl';
  dialog.setAttribute('aria-label', 'أدوات المذاكرة');
  document.body.append(dialog);

  const labels = {
    search: ['المكتبة', 'Library'],
    plan: ['خطة مذاكرة', 'Study plan'],
    focus: ['وضع التركيز', 'Focus']
  };
  const paths = {
    list: 'M4 6h.1M4 12h.1M4 18h.1M8 6h12M8 12h12M8 18h12',
    gallery: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
    plan: 'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4',
    focus: 'M9 3h6m-3 0v3m7 1 2-2M12 6a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm0 8 3-4',
    edit: 'M3 17 16 4a2.8 2.8 0 0 1 4 4L7 21H3zm11-11 4 4',
    pause: 'M8 5v14M16 5v14',
    play: 'M7 4v16l12-8z',
    reset: 'M3 11a9 9 0 1 1 2 8M3 4v7h7'
  };
  function glyph(key) {
    if (!paths[key]) return icon(key);
    return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
  }
  function text(ar, en) {
    return M.language === 'ar' ? ar : en + ' / ' + ar;
  }
  function nameOf(item) {
    return item.arabic ? M.arabic(item.title) : pair(item.title, item.en);
  }
  function optionName(item) {
    return item.arabic || !item.en || item.en === item.title ? item.title : text(item.title,item.en);
  }
  function command(action, label, symbol, value = '') {
    return `<button type="button" class="desk-icon icon-button" data-desk="${action}" data-key="${e(value)}" aria-label="${e(label)}" title="${e(label)}">${glyph(symbol)}</button>`;
  }
  const pad = number => String(number).padStart(2, '0');
  const normalize = value => String(value || '').normalize('NFKD').toLowerCase()
    .replace(/[\p{M}ـ]/gu, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي')
    .replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c))
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const keyFor = (course, type, id) => JSON.stringify([course, type, id]);
  // Save the activated catalog entry, never the URL, file contents or a reading position.
  function historyRows() {
    const rows = M.readJSON(RECENT, []);
    return Array.isArray(rows) ? rows.filter(row => typeof row?.key==='string' &&
      Number.isSafeInteger(row.at) && row.at>0 && row.at<=Date.now()).slice(0,5) : [];
  }
  function remember(course, type, id, page) {
    if (!id || !M.courses.has(course)) return;
    const key = keyFor(course,type,id);
    const row = {key,at:Date.now()};
    if (type==='file' && Number.isSafeInteger(page) && page>0) row.page=page;
    const rows = [row,...historyRows().filter(entry=>entry.key!==key)].slice(0,5);
    if (M.writeJSON(RECENT,rows)) refreshHistory();
  }
  function refreshHistory() {
    const trigger = document.querySelector('.desk-recent');
    const rows = historyRows();
    if (trigger) trigger.hidden = !rows.length;
    if (!dialog.open) return;
    for (const entry of catalog) entry.lastOpenedAt = rows.find(row=>row.key===entry.key)?.at;
    if (currentTab==='recent') show('recent');
    else if (currentTab==='search') showResults();
  }
  function fileClick(event) {
    if (event.defaultPrevented || event.button>1) return;
    const link = event.target.closest('a[href]');
    if (!link || link.origin!==location.origin || !link.pathname.endsWith('.pdf')) return;
    for (const course of M.courses.values()) {
      const doc = MarjaaResources.resources(course.id).documents?.find(d =>
        new URL(d.href,document.baseURI).pathname===link.pathname);
      if (!doc) continue;
      const page = Number(/^#page=(\d+)$/.exec(link.hash)?.[1]);
      // Let the native link open before updating the list that contains it.
      setTimeout(()=>remember(course.id,'file',doc.id,page),0);
      break;
    }
  }
  document.addEventListener('click',fileClick);
  document.addEventListener('auxclick',fileClick);
  let catalog = [];
  let currentTab = '';
  let query = '';
  let scope = 'all';
  let subject = '';
  let view = M.readJSON(VIEW,'list') === 'gallery' ? 'gallery' : 'list';
  let matches = [];
  let limit = 18;
  let editing = null;

  // Only use local figures attached to the lesson or its source document.
  function lessonImage(lesson) {
    return lesson.teachingBlocks?.find(block => block.type === 'figure' &&
      /^lesson-images\/[\w/-]+\.jpg$/.test(block.src))?.src;
  }
  function documentImage(course, doc) {
    const diagram = course.diagrams?.find(d => d.documentId === doc.id);
    if (diagram) {
      const src = `diagram-images/${course.id}/${doc.id}/${diagram.page}.jpg`;
      if (/^diagram-images\/[\w-]+\/[\w-]+\/\d+\.jpg$/.test(src)) return src;
    }
    for (const lesson of course.lessons) {
      if (lesson.source?.documentId !== doc.id) continue;
      const image = lessonImage(lesson);
      if (image) return image;
    }
  }

  // Rebuild when opening the dialog so newly registered resources are searchable.
  function readCatalog() {
    const entries = [];
    const opened = new Map(historyRows().map(row=>[row.key,row.at]));
    for (const course of M.courses.values()) {
      const context = [course.name, course.en, course.code, course.id];
      function add(type, source, href) {
        const title = type === 'course' ? course.name : source.title || source.name;
        if (!title || !source.id) return;
        const chapter = course.chapters.find(ch => ch.id === source.ch);
        const fields = [title, source.en, source.originalName, href, source.id, source.ch,
          chapter?.title, chapter?.en, ...context];
        entries.push({
          key: keyFor(course.id, type, source.id), type, course, title, href,
          image: type === 'file' ? documentImage(course, source) : type === 'lesson' ? lessonImage(source) : null,
          lastOpenedAt: opened.get(keyFor(course.id,type,source.id)),
          id: source.id, en: source.en, arabic: course.language === 'ar',
          terms: normalize(fields.filter(Boolean).join(' ')),
          primary: normalize([title, source.en, source.originalName, type === 'course' ? course.code : ''].join(' '))
        });
      }
      add('course', course);
      for (const doc of MarjaaResources.resources(course.id).documents || []) {
        if (/^docs\/(?:[\w-]+\/)*[\w.-]+\.pdf$/i.test(doc.href)) add('file', doc, doc.href);
      }
      for (const video of MarjaaResources.videos(course.id)) add('video', video);
      for (const lesson of course.lessons) add('lesson', lesson);
    }
    return entries;
  }
  function destination(item, label, className) {
    if (item.href) return `<a class="${className}" href="${e(item.href)}" target="_blank" rel="noopener">${label}</a>`;
    return `<button type="button" class="text-button ${className}" data-desk="open" data-key="${e(item.key)}">${label}</button>`;
  }
  const find = key => catalog.find(entry => entry.key === key);
  const types = {
    course: ['مادة','Course','gallery'], file: ['ملف','PDF','docs'],
    video: ['مقطع','Video','videos'], lesson: ['درس','Lesson','book']
  };
  function libraryButton(route, id) {
    const filter = {learn:'lesson',docs:'file',videos:'video'}[route];
    if (!filter) return '';
    return `<button type="button" class="ghost desk-browse" data-desk="search" data-scope="${filter}"
      data-subject="${e(id)}" aria-haspopup="dialog" data-bilingual-ui>${glyph('gallery')}${pair('تصفّح المكتبة','Browse library')}</button>`;
  }
  function searchPanel() {
    const filters = [
      ['all','الكل','All'], ['course','المواد','Courses'],
      ['file','الملفات','Files'], ['video','المقاطع','Videos'], ['lesson','الدروس','Lessons']
    ];
    const courses = catalog.filter(item=>item.type==='course').map(item=>
      `<option value="${e(item.id)}" ${subject===item.id?'selected':''}>${e(optionName(item))}</option>`).join('');
    const layouts = [['list','قائمة','List'],['gallery','معرض','Gallery']];
    return `<div class="desk-library-tools"><div class="desk-query">${glyph('search')}
      <input type="search" id="desk-query" maxlength="120" dir="auto" autocomplete="off"
        aria-label="${text('ابحث باسم المادة أو الملف أو الدرس','Search courses, files and lessons')}"
        placeholder="ابحث باسم المادة أو الملف أو الدرس…" value="${e(query)}">
    </div><select id="desk-subject" aria-label="${text('تصفية حسب المادة','Filter by course')}">
      <option value="">${text('كل المواد','All courses')}</option>${courses}</select>
      <div class="desk-layout" role="group" aria-label="${text('طريقة العرض','View')}">
        ${layouts.map(([key,ar,en])=>`<button type="button" class="icon-button" data-desk="view" data-key="${key}"
          aria-pressed="${view===key}" aria-label="${text(ar,en)}" title="${text(ar,en)}">${glyph(key)}</button>`).join('')}
      </div>
    </div><div class="desk-filters">${filters.map(([key, ar, en]) =>
      `<button type="button" class="ghost" data-desk="filter" data-key="${key}" aria-pressed="${key===scope}">${pair(ar,en)}</button>`
    ).join('')}</div><div class="desk-results" id="desk-results"></div>`;
  }
  function bookmark(item) {
    if (item.type==='course') return;
    const key = M.bookmarkId(item.type,item.id);
    return M.progress(item.course.id).bookmarks.find(id =>
      id===key || (item.type==='file' && id.startsWith(key+'#page=')));
  }
  function pinButton(item) {
    if (item.type==='course') return '';
    const pinned = !!bookmark(item);
    const label = (pinned ? text('إزالة التثبيت','Unpin') : text('تثبيت المصدر','Pin source')) + ' · ' + item.title;
    return `<button type="button" class="desk-icon icon-button" data-desk="pin" data-key="${e(item.key)}"
      aria-pressed="${pinned}" title="${e(label)}" aria-label="${e(label)}">${glyph('star')}</button>`;
  }
  function savedPanel() {
    const items = catalog.filter(bookmark).map(item=>{
      const page = item.href && /#page=[1-9]\d{0,6}$/.exec(bookmark(item))?.[0];
      return renderResult(page ? {...item,href:item.href+page} : item,'list');
    });
    return `<div class="desk-plan-head"><strong>${pair('المصادر المثبتة','Pinned sources')}</strong></div>
      <div class="desk-results" data-view="list">${items.join('') ||
        `<div class="desk-empty"><p>${pair('اضغط النجمة بجانب أي درس أو ملف أو مقطع ليظهر هنا.','Use the star on a lesson, file or video to pin it here.')}</p>
        <button type="button" class="ghost" data-desk="clear">${pair('تصفّح المكتبة','Browse library')}</button></div>`}</div>`;
  }
  function togglePin(button) {
    const item = find(button.dataset.key);
    if (!item || item.type==='course') return;
    const row = button.closest('.desk-result');
    const page = item.href && row.querySelector('a')?.hash;
    const anchor = /^#page=[1-9]\d{0,6}$/.test(page) ? page : '';
    const key = bookmark(item) || M.bookmarkId(item.type,item.id)+anchor;
    if (!MarjaaApp.toggleBookmark(item.course.id,key)) {
      dialog.querySelector('.desk-status').textContent = text('تعذّر حفظ التغيير.','Could not save the change.');
      return;
    }
    dialog.querySelector('.desk-status').textContent = '';
    if (currentTab==='saved') {
      const next = row.nextElementSibling || row.previousElementSibling;
      if (!next) return show('saved');
      row.remove();
      next.querySelector('.desk-destination').focus();
    } else {
      button.outerHTML = pinButton(item);
      row.querySelector('[data-desk=pin]').focus({preventScroll:true});
    }
  }
  function recentPanel() {
    const items = historyRows().map(({key,page})=>{
      const item = find(key);
      if (!item) return '';
      const href = item.href && Number.isSafeInteger(page) && page>0 ? item.href+'#page='+page : item.href;
      return renderResult({...item,href},'list');
    }).join('');
    return `<div class="desk-plan-head"><strong>${pair('تابع من حيث توقفت','Pick up where you left off')}</strong>
      <button class="text-button desk-delete" data-desk="forget">${pair('مسح السجل','Clear history')}</button></div>
      <div class="desk-results" data-view="list">${items || pair('لا توجد مصادر حديثة متاحة','No recent sources available')}</div>`;
  }
  const availability = {
    saved: ['محفوظ دون اتصال','Saved offline'],
    lesson: ['نص الدرس متاح دون اتصال','Lesson text offline'],
    missing: ['غير محفوظ على الجهاز','Not saved locally'],
    online: ['يتطلب الإنترنت','Internet required'],
    unknown: ['التوفر غير مؤكد','Availability unknown']
  };
  function availabilityLabel(state, arabic) {
    const [ar,en] = availability[state];
    return arabic ? ar : text(ar,en);
  }
  function availabilityBadge(item, arabic) {
    if (item.type==='course') return '';
    const status = item.type==='video' ? 'online' : 'unknown';
    const path = item.href?.split('#')[0] || '';
    return `<small class="desk-availability" data-status="${status}" data-path="${e(path)}" ${arabic?'data-ar':''}>${availabilityLabel(status,arabic)}</small>`;
  }
  // Ask the controlling worker only about rendered cards. No fetch or cache writes.
  let pendingCheck, replyPort;
  function checkAvailability() {
    clearTimeout(pendingCheck);
    replyPort?.close();
    if (document.hidden || !dialog.open) return;
    const nodes = [...dialog.querySelectorAll('.desk-availability:not([data-status=online])')];
    if (!nodes.length) return;
    const update = ({files={},lessons=false}={})=>{
      for (const node of nodes) {
        const {path} = node.dataset;
        const state = path ? files[path] || 'unknown' : lessons ? 'lesson' : 'unknown';
        if (node.dataset.status===state) continue;
        node.dataset.status=state;
        node.textContent=availabilityLabel(state,node.hasAttribute('data-ar'));
      }
    };
    pendingCheck = setTimeout(()=>{
      const worker = navigator.serviceWorker?.controller;
      if (!worker) return update();
      const {port1,port2} = new MessageChannel();
      replyPort = port1;
      port1.onmessage = event=>{ port1.close(); update(event.data); };
      const paths = nodes.map(node=>node.dataset.path);
      try {
        worker.postMessage({type:'marjaa-availability',files:paths.filter(Boolean),lessons:paths.includes('')},[port2]);
      } catch { port1.close(); update(); }
    },80);
  }
  function renderResult(item, layout) {
    const {course,type,image} = item;
    const [ar,en,symbol] = types[type];
    const arabic = item.arabic || M.language==='ar';
    const kind = arabic ? ar : text(ar,en);
    const detail = type === 'course' ? (!arabic ? e(course.code) : '') :
      (item.arabic ? M.arabic(course.name) : pair(course.name,course.en));
    // Completion, playback position and file creation date do not imply an opening time.
    const at = item.lastOpenedAt;
    const opened = Number.isSafeInteger(at) && at>0 && at<=Date.now()
      ? `<small>${arabic ? 'آخر فتح' : text('آخر فتح','Last opened')} · ${new Date(at).toLocaleString('ar-SA-u-ca-gregory',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}</small>` : '';
    const cover = layout==='gallery' ? `<span class="desk-cover" aria-hidden="true">${glyph(symbol)}
      ${image ? `<img loading="lazy" decoding="async" alt="" src="${e(image)}">` : ''}</span>` : '';
    const label = `${cover}<span class="desk-result-copy">${nameOf(item)}${detail ? `<small>${detail}</small>` : ''}${opened}${availabilityBadge(item,arabic)}</span>
      <span class="desk-kind">${glyph(symbol)}<span>${kind}</span></span>`;
    return `<div class="desk-result" data-type="${type}">${destination(item,label,'desk-destination')}
      <span class="desk-result-tools">${pinButton(item)}
        ${command('new',text('أضف للخطة','Add to plan')+' · '+item.title,'plus',item.key)}</span></div>`;
  }
  function showResults() {
    const terms = normalize(query).split(' ').filter(Boolean);
    const accepts = item => (!subject || item.course.id===subject) && (scope==='all' || item.type===scope);
    matches = catalog.filter(item => accepts(item) && terms.every(term => item.terms.includes(term)));
    if (terms.length) {
      const score = item => terms.filter(term => item.primary.includes(term)).length * 2 + (item.type==='course' ? 1 : 0);
      matches.sort((a,b) => score(b) - score(a));
    } else if (scope==='all') {
      const order = {course:0, file:1, video:2, lesson:3};
      matches.sort((a,b)=>order[a.type]-order[b.type]);
    }
    const container = dialog.querySelector('#desk-results');
    container.dataset.view = view;
    const list = matches.slice(0,limit).map(item=>renderResult(item,view)).join('');
    const empty = `<div class="desk-empty"><p role="status">${pair('ما لقينا نتيجة بهذي الخيارات.','No matches for these filters.')}</p>
      <button type="button" class="ghost" data-desk="clear">${pair('مسح البحث والفلاتر','Clear search and filters')}</button></div>`;
    if (limit===18) container.scrollTop = 0;
    container.innerHTML = (list || empty) + (matches.length > limit
      ? `<button class="ghost desk-more" data-desk="more">${pair('عرض المزيد','Show more')}</button>` : '');
    if (dialog.open) checkAvailability();
  }

  // Only store a reference, never a file URL or a copy of the course content.
  function readTasks() {
    const rows = M.readJSON(PLAN, []);
    if (!Array.isArray(rows)) return [];
    return rows.filter(task => task && typeof task.id === 'string' && typeof task.key === 'string' &&
      typeof task.title === 'string' && task.title.trim() && typeof task.done === 'boolean');
  }
  function saveTasks(tasks) {
    if (!M.writeJSON(PLAN, tasks)) {
      dialog.querySelector('.desk-status').textContent = text('تعذّر حفظ خطتك على هذا الجهاز.','Could not save on this device.');
      return false;
    }
    updatePlanSummary();
    return true;
  }
  function planPanel() {
    const tasks = readTasks();
    const done = tasks.filter(task => task.done).length;
    const rows = tasks.map(task => {
      const item = find(task.key);
      const link = item ? destination(item, nameOf(item), 'desk-task-link') :
        pair('المصدر غير متاح. عدّل المهمة لربطها من جديد.','Source unavailable. Edit to relink.');
      return `<li class="desk-task">
        <label><input type="checkbox" data-task="${e(task.id)}" ${task.done ? 'checked' : ''}>
          <bdi dir="auto">${e(task.title)}</bdi></label>
        <div class="desk-task-source">${link}</div>
        ${command('edit',text('تعديل المهمة','Edit task')+' · '+task.title,'edit',task.id)}
      </li>`;
    }).join('');
    const summary = tasks.length ? `<span class="desk-completed">${pair('المهام المكتملة','Completed tasks')}<bdi dir="ltr">${done} / ${tasks.length}</bdi></span>` : '';
    return `<div class="desk-plan-head">${summary}
      <button data-desk="new" class="desk-primary">${glyph('plus')}${pair('مهمة جديدة','New task')}</button>
    </div>${rows ? `<ul class="desk-tasks">${rows}</ul>` :
      `<p class="desk-empty">${pair('اربط مهمتك بمادة أو ملف أو درس عشان ترجع له مباشرة.','Link a task to a course, file or lesson to open it from here.')}</p>`}`;
  }
  function sources(courseId, selected) {
    return catalog.filter(item => item.course.id === courseId).map(item => {
      const label = item.type === 'course' ? text('صفحة المادة','Course home') :
        (item.type === 'file' ? text('ملف','File') : item.type === 'video' ? text('مقطع','Video') :
          text('درس','Lesson')) + ' · ' + optionName(item);
      return `<option value="${e(item.key)}" ${item.key === selected ? 'selected' : ''}>${e(label)}</option>`;
    }).join('');
  }
  function taskForm(task, target) {
    const item = target || catalog.find(row => row.course.id === document.querySelector('#course-select')?.value) || catalog[0];
    if (!item) return `<p class="desk-empty">${pair('لا توجد مواد متاحة','No courses available')}</p>`;
    const options = catalog.filter(row => row.type === 'course').map(row =>
      `<option value="${e(row.course.id)}" ${row.course.id === item.course.id ? 'selected' : ''}>${e(optionName(row))}</option>`).join('');
    return `<form id="desk-task-form">
      <label>${pair('المهمة','Task')}<input name="task" required maxlength="140" dir="auto" autocomplete="off"
        value="${e(task?.title ?? target?.title ?? '')}"></label>
      <label>${pair('المادة','Course')}<select name="course">${options}</select></label>
      <label>${pair('افتح عند المذاكرة','Study link')}<select name="source">${sources(item.course.id,item.key)}</select></label>
      <div class="desk-edit-actions">
        <button type="submit" class="desk-primary">${glyph('check')}${pair('حفظ المهمة','Save task')}</button>
        <button type="button" class="ghost" data-desk="plan">${pair('إلغاء','Cancel')}</button>
        ${task ? `<button type="button" class="text-button desk-delete" data-desk="delete">${pair('حذف','Delete')}</button>` : ''}
      </div>
    </form>`;
  }
  function submitTask(event) {
    event.preventDefault();
    const {task,source} = event.target.elements;
    const title = task.value.trim();
    if (!title || !find(source.value)) {
      dialog.querySelector('.desk-status').textContent = text('اكتب مهمة واختر مصدرها.','Enter a task and select a source.');
      task.focus();
      return;
    }
    const tasks = readTasks();
    if (editing) {
      const current = tasks.find(row => row.id === editing.id);
      if (!current) return show('plan');
      current.title = title;
      current.key = source.value;
    } else {
      const id = crypto.getRandomValues(new Uint32Array(3)).join('-');
      tasks.push({id,title,key:source.value,done:false});
    }
    if (saveTasks(tasks)) show('plan');
  }

  // A running session has a wall-clock deadline. Paused sessions keep a fixed remainder.
  function readFocus() {
    const saved = M.readJSON(FOCUS,null);
    if (!durations.includes(saved?.minutes) || !Number.isFinite(saved.left) ||
        saved.left < 0 || saved.left > saved.minutes*minute || !Number.isFinite(saved.endsAt)) {
      return {minutes:25,left:25*minute,endsAt:0};
    }
    return saved;
  }
  let clock = readFocus();
  let tickId;
  function remaining() {
    return clock.endsAt ? Math.max(0, Math.min(clock.minutes*minute, clock.endsAt-Date.now())) : clock.left;
  }
  function timeString() {
    const seconds = Math.ceil(remaining()/1000);
    return pad(Math.floor(seconds/60))+':'+pad(seconds%60);
  }
  function focusState() {
    if (!remaining()) return 'finished';
    if (clock.endsAt) return 'running';
    return clock.left === clock.minutes*minute ? 'ready' : 'paused';
  }
  function focusPanel() {
    const state = focusState();
    const captions = {
      ready:['ابدأ التركيز','Start focus'], running:['إيقاف مؤقت','Pause'],
      paused:['استئناف','Resume'], finished:['جلسة جديدة','New session']
    };
    const canChoose = state === 'ready' || state === 'finished';
    return `<div class="desk-focus">
      <div class="desk-dial"><span class="desk-time" dir="ltr" role="timer">${timeString()}</span></div>
      ${canChoose ? `<div class="desk-duration">${durations.map(minutes =>
        `<button type="button" class="ghost" data-desk="duration" data-key="${minutes}" aria-pressed="${minutes === clock.minutes}">${pair(minutes+' دقيقة',minutes+' min')}</button>`
      ).join('')}</div>` : ''}
      <div class="desk-focus-actions">
        <button class="desk-primary" data-desk="toggle">${glyph(state==='running'?'pause':'play')}${pair(...captions[state])}</button>
        ${!canChoose ? command('reset',text('إعادة ضبط','Reset'),'reset') : ''}
      </div>
      <div role="status">${state==='finished' ? pair('اكتملت جلسة التركيز','Focus session complete') :
        pair('تقدر تقفل النافذة وتكمل مذاكرتك.','Close this window to keep studying.')}</div>
    </div>`;
  }
  function paintTime() {
    const state = focusState();
    for (const output of document.querySelectorAll('.desk-time')) {
      if (output.firstChild) output.firstChild.nodeValue = timeString();
    }
    for (const tag of document.querySelectorAll('[data-desk="focus"]')) tag.dataset.state = state;
    dialog.querySelector('.desk-dial')?.style.setProperty('--elapsed', (1-remaining()/(clock.minutes*minute))*360+'deg');
  }
  function schedule() {
    clearTimeout(tickId);
    const time = remaining();
    if (clock.endsAt && !time) {
      clock = {...clock,endsAt:0,left:0};
      M.writeJSON(FOCUS,clock);
      if (dialog.open && currentTab==='focus') show('focus');
      else window.toast(text('اكتملت جلسة التركيز','Focus session complete'));
    }
    paintTime();
    if (time && clock.endsAt && !document.hidden) tickId = setTimeout(schedule,(time%1000 || 1000)+5);
  }
  function changeClock(action, value) {
    const left = remaining();
    const minutes = action === 'duration' ? Number(value) : clock.minutes;
    if (!durations.includes(minutes)) return;
    if (action === 'toggle') {
      const duration = left || minutes*minute;
      clock = {minutes,left:duration,endsAt:clock.endsAt && left ? 0 : Date.now()+duration};
    } else clock = {minutes,left:minutes*minute,endsAt:0};
    const saved = M.writeJSON(FOCUS,clock);
    show('focus');
    schedule();
    if (!saved) dialog.querySelector('.desk-status').textContent = text('المؤقت يعمل في هذه النافذة فقط.','Timer available in this window only.');
  }
  function planSummary() {
    const next = readTasks().find(task => !task.done);
    return next ? `<bdi dir="auto">${e(next.title)}</bdi>` : '';
  }
  function updatePlanSummary() {
    const summary = document.querySelector('.desk-next');
    if (summary) summary.innerHTML = planSummary();
  }
  function toolbar(home=false) {
    const shortcut = M.language === 'ar' ? '' : '<kbd dir="ltr">Ctrl K</kbd>';
    return `<div class="desk-bar ${home ? 'desk-home' : 'desk-course'}" data-bilingual-ui>
      <button type="button" class="ghost desk-search" data-desk="search" aria-haspopup="dialog"
          aria-label="${text('البحث في المكتبة','Search library')}" title="${text('البحث في المكتبة','Search library')}" aria-keyshortcuts="Control+k Meta+k">
        ${glyph('search')}${home ? pair('ابحث في مكتبة المواد','Search the library') : pair('بحث','Search')}${shortcut}
      </button>
      <button type="button" class="ghost desk-plan" data-desk="plan" aria-haspopup="dialog" aria-label="${text(...labels.plan)}" title="${text(...labels.plan)}">
        ${glyph('plan')}${pair(...labels.plan)}${home ? `<span class="desk-next">${planSummary()}</span>` : ''}
      </button>
      <button type="button" class="ghost desk-clock" data-desk="focus" data-state="${focusState()}" aria-haspopup="dialog" aria-label="${text(...labels.focus)}" title="${text(...labels.focus)}">
        ${glyph('focus')}${pair(...labels.focus)}<span dir="ltr" class="desk-time">${timeString()}</span>
      </button>
    </div>${home ? `<div class="desk-shortcuts" data-bilingual-ui>
      <button type="button" class="text-button" data-desk="saved" aria-haspopup="dialog">${glyph('star')}${pair('المصادر المثبتة','Pinned sources')}</button>
      <button type="button" class="text-button desk-recent" data-desk="recent" aria-haspopup="dialog"
        ${historyRows().length?'':'hidden'}>${glyph('reset')}${pair('تابع من حيث توقفت','Pick up where you left off')}</button></div>` : ''}`;
  }

  function show(tab, editor) {
    currentTab = tab;
    if (!editor) editing = null;
    const body = editor || ({search:searchPanel,plan:planPanel,recent:recentPanel,saved:savedPanel,focus:focusPanel})[tab]();
    dialog.innerHTML = `<div class="desk-nav">
      ${Object.entries(labels).map(([key,label]) =>
        `<button type="button" class="text-button" data-desk="${key}" aria-pressed="${key===tab}">${glyph(key)}${pair(...label)}</button>`
      ).join('')}
      ${command('close',text('إغلاق','Close'),'close')}
    </div><div class="desk-panel">${body}<div class="desk-status" role="alert"></div></div>`;
    if (tab==='search') showResults();
    if (tab==='focus') paintTime();
    if (!dialog.open) dialog.showModal();
    checkAvailability();
    const searchTarget = subject ? '#desk-subject' : '#desk-query';
    const target = editor ? '[name=task]' : tab==='recent' || tab==='saved' ? '.desk-destination, .desk-empty button' :
      tab==='search' ? searchTarget : tab==='plan' ? '[data-desk=new]' : '[data-desk=toggle]';
    dialog.querySelector(target)?.focus({preventScroll:true});
    if (editor) dialog.querySelector('[name=task]')?.select();
  }
  function launch(tab, options={}) {
    catalog = readCatalog();
    query = '';
    scope = options.scope || 'all';
    subject = options.subject || '';
    limit = 18;
    show(tab);
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-desk]');
    if (!button) return;
    const {desk:action,key} = button.dataset;
    if (!dialog.contains(button)) return launch(action,button.dataset);
    if (action === 'close') return dialog.close();
    if (action === 'pin') return togglePin(button);
    if (action === 'forget') {
      if (!confirm(text('مسح آخر المصادر من هذا الجهاز؟','Clear recent sources on this device?'))) return;
      if (!M.writeJSON(RECENT,[])) {
        dialog.querySelector('.desk-status').textContent = text('تعذّر مسح السجل.','Could not clear history.');
        return;
      }
      dialog.close();
      refreshHistory();
      document.querySelector('.desk-search')?.focus({preventScroll:true});
      return;
    }
    if (Object.hasOwn(labels, action)) return show(action);
    if (action === 'clear') return launch('search');
    if (action === 'view') {
      if (key===view) return;
      view = key;
      dialog.querySelectorAll('[data-desk=view]').forEach(el=>el.setAttribute('aria-pressed',el===button));
      showResults();
      dialog.querySelector('.desk-status').textContent = M.writeJSON(VIEW,view) ? '' : text('تعذّر حفظ العرض.','Could not save the view.');
    } else if (action === 'filter') {
      scope = key;
      limit = 18;
      dialog.querySelectorAll('[data-desk=filter]').forEach(el=>el.setAttribute('aria-pressed',el===button));
      showResults();
    } else if (action === 'more') {
      const start = limit;
      limit += 18;
      showResults();
      dialog.querySelectorAll('.desk-destination')[start]?.focus();
    } else if (action === 'open') {
      const item = find(key);
      if (!item) return;
      dialog.close();
      if (item.type === 'lesson') MarjaaApp.openLesson(item.course.id,item.id);
      else if (item.type === 'video') MarjaaApp.openVideo(item.course.id,item.id);
      else MarjaaApp.openCourse(item.course.id);
    } else if (action === 'new' || action === 'edit') {
      editing = action === 'edit' ? readTasks().find(task=>task.id===key) : null;
      show('plan',taskForm(editing,find(editing?.key || key)));
    } else if (action === 'delete' && editing) {
      if (confirm(text('حذف هذه المهمة؟','Delete this task?')) &&
          saveTasks(readTasks().filter(row => row.id !== editing.id))) show('plan');
    } else if (['toggle','duration','reset'].includes(action)) changeClock(action,key);
  });
  dialog.addEventListener('submit',submitTask);
  dialog.addEventListener('error',event=>{
    if (event.target.matches('.desk-cover img')) event.target.remove();
  },true);
  dialog.addEventListener('change',event=>{
    const input = event.target;
    if (input.id==='desk-subject') {
      subject = input.value;
      limit = 18;
      return showResults();
    }
    if (input.name === 'course') input.form.elements.source.innerHTML = sources(input.value);
    if (!input.dataset.task) return;
    const tasks = readTasks();
    const task = tasks.find(row => row.id === input.dataset.task);
    if (!task) return show('plan');
    task.done = input.checked;
    if (!saveTasks(tasks)) {
      input.checked = !input.checked;
      return;
    }
    const count = dialog.querySelector('.desk-completed bdi');
    count.textContent = tasks.filter(row => row.done).length+' / '+tasks.length;
  });
  dialog.addEventListener('input',event=>{
    if (event.target.id !== 'desk-query') return;
    query = event.target.value;
    limit = 18;
    showResults();
  });
  document.addEventListener('keydown',event=>{
    if (event.isComposing || event.defaultPrevented) return;
    if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey &&
        (event.code==='KeyK'||event.key.toLowerCase()==='k') && document.querySelector('.desk-bar') &&
        !document.querySelector('.sidebar.mobile-open') && !event.target.closest('input,textarea,select,[contenteditable]')) {
      event.preventDefault();
      if (!dialog.open) launch('search');
      else if (!dialog.querySelector('form')) show('search');
      return;
    }
    if (!dialog.open || currentTab!=='search') return;
    const input = dialog.querySelector('#desk-query');
    if (event.target===input && event.key==='Enter') {
      event.preventDefault();
      dialog.querySelector('.desk-destination')?.click();
    }
    if (!['ArrowDown','ArrowUp'].includes(event.key)) return;
    const choices = [input,...dialog.querySelectorAll('.desk-destination')];
    const index = choices.indexOf(event.target);
    if (index<0) return;
    event.preventDefault();
    choices[(index+(event.key==='ArrowDown'?1:-1)+choices.length)%choices.length].focus();
  });
  window.addEventListener('storage', event=>{
    if (event.key===RECENT || !event.key) refreshHistory();
    if (event.key===FOCUS || !event.key) {
      clock = readFocus();
      if (dialog.open && currentTab==='focus') show('focus');
      schedule();
    }
    if (event.key===PLAN || !event.key) {
      updatePlanSummary();
      if (dialog.open && currentTab==='plan' && !dialog.querySelector('form')) show('plan');
    }
  });
  document.addEventListener('visibilitychange',schedule);
  document.addEventListener('visibilitychange',checkAvailability);
  window.addEventListener('focus',checkAvailability);
  navigator.serviceWorker?.addEventListener('controllerchange',checkAvailability);
  dialog.addEventListener('close',checkAvailability);
  window.addEventListener('pageshow',schedule);
  window.StudyDesk = {toolbar,libraryButton,remember};
})();
