// Shared helpers: student name, progress, teacher reports and Michelle's audio.
const Q = new URLSearchParams(location.search);
const $ = id => document.getElementById(id);
const store = {
  get(k) { try { return localStorage.getItem('en-' + k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem('en-' + k, v); } catch { /* private mode */ } }
};
const App = {
  lesson: parseInt(Q.get('l'), 10) || null,
  data(n = this.lesson) { return LESSONS.find(l => l.n === n) || LESSONS[0]; },
  student() { if (Q.get('student')) store.set('student', Q.get('student')); return store.get('student') || window.STUDENT; },
  log() { try { return JSON.parse(store.get('progress') || '[]'); } catch { return []; } },
  link(l) { return l.activity.href + (l.activity.href.includes('?') ? '&' : '?') + 'l=' + l.n; },

  // Saves on the device and, if a form ID is set, emails the teacher through Formspree.
  async report(activity, fields = {}) {
    const entry = { student: this.student(), course: COURSE, lesson: this.lesson, activity, ...fields, time: new Date().toISOString() };
    const log = this.log(); log.push(entry); store.set('progress', JSON.stringify(log));
    if (!FORMSPREE_ID) return { ok: true, msg: 'Bu cihaza kaydedildi ✔' };
    const _subject = `[English] ${entry.student} · L${entry.lesson ?? '-'} · ${activity}` + (fields.score !== undefined ? ` · ${fields.score}/${fields.total}` : '');
    try {
      const r = await fetch('https://formspree.io/f/' + FORMSPREE_ID, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ _subject, ...entry }) });
      return r.ok ? { ok: true, msg: 'Öğretmenine gönderildi ✔' } : { ok: false, msg: 'Kaydedildi ama gönderilemedi. Sonra tekrar dene.' };
    } catch { return { ok: false, msg: 'Kaydedildi ama internet bağlantın yok gibi.' }; }
  },

  // ---- audio ----
  norm(t) { return String(t).replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s*(\.\.\.|…)\s*(?=[?]|$)/g, '').replace(/\s+/g, ' ').trim(); },
  _run: 0, _audio: null,
  // Plays one text or a list, one after another. slow = 0.75 speed.
  async say(text, slow = false, gap = 250) {
    const run = ++this._run;
    if (this._audio) this._audio.pause();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    for (const t of [].concat(text).map(this.norm)) {
      if (run !== this._run) return;
      const file = CLIPS[t];
      if (file) await this.play(file, slow); else await this.speak(t, slow);
      if (gap) await new Promise(r => setTimeout(r, gap));
    }
  },
  play(file, slow) {
    return new Promise(done => {
      const a = this._audio = new Audio('assets/audio/' + file);
      a.playbackRate = slow ? 0.75 : 1;
      a.onended = a.onerror = a.onpause = done;
      a.play().catch(done);
    });
  },
  // Only used for new text that has no Michelle clip yet.
  speak(t, slow) {
    return new Promise(done => {
      if (!('speechSynthesis' in window)) return done();
      const u = new SpeechSynthesisUtterance(t.replace(/ [\/→] /g, ', '));
      u.lang = 'en-US'; u.rate = slow ? 0.6 : 0.85; u.onend = u.onerror = done;
      speechSynthesis.speak(u); setTimeout(done, 6000);
    });
  },
  number(n) {
    const w = [], h = Math.floor(n / 100), r = n % 100;
    if (h) w.push(NUMS.ones[h], 'hundred');
    if (r >= 20) { w.push(NUMS.tens[Math.floor(r / 10)]); if (r % 10) w.push(NUMS.ones[r % 10]); }
    else if (r || !h) w.push(NUMS.ones[r]);
    return w;
  },
  phraseAudio(p) { return p[3] || p[0]; },

  // ---- interface ----
  shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  header(title) {
    document.title = title + ' · English Academy';
    const h = document.createElement('header');
    h.innerHTML = `<a class="brand" href="index.html"><span class="mark">En</span>English Academy</a>${this.lesson ? `<a class="crumb" style="text-decoration:none" href="lesson.html?l=${this.lesson}">Ders ${this.lesson}</a>` : ''}<span class="who"><i>👤</i><span id="who"></span></span>`;
    document.body.prepend(h); $('who').textContent = this.student();
  },
  chips(id) {
    const box = $(id), all = [...box.children];
    const mark = () => all.forEach(x => x.setAttribute('aria-pressed', x.classList.contains('on')));
    all.forEach(b => b.onclick = () => { all.forEach(x => x.classList.remove('on')); b.classList.add('on'); mark(); });
    mark(); return () => box.querySelector('.on').textContent;
  },
  onTap(el, fn) { el.onclick = fn; el.onkeydown = e => { if (e.target === el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); fn(); } }; },
  // End screen for every game: score, praise from Michelle, report, next step.
  async finish(box, activity, score, total, extra = {}) {
    const p = score / total;
    this.say(p >= .8 ? 'Great job!' : p >= .5 ? 'Well done!' : 'Keep practicing!');
    box.innerHTML = `<div class="pic">${p >= .8 ? '🎉' : p >= .5 ? '👍' : '💪'}</div><p class="big">${score}/${total}</p><p class="hint">${p >= .8 ? 'Harika!' : p >= .5 ? 'İyi, biraz daha çalış.' : 'Tekrar dene, olacak!'}</p><div id="endst" class="status info">Kaydediliyor…</div><p class="row center" style="margin-top:1rem"><button onclick="location.reload()">↺ Tekrar</button><a class="btn secondary" href="${this.lesson ? 'lesson.html?l=' + this.lesson : 'index.html'}">${this.lesson ? 'Derse dön' : 'Ana sayfa'}</a></p>`;
    this.status($('endst'), await this.report(activity, { score, total, ...extra }));
  },
  status(el, r) { el.textContent = r.msg; el.className = 'status ' + (r.ok ? 'ok' : 'info'); }
};
