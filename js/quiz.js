App.header('Test');
const id = Q.get('id') || 'L' + (App.lesson || 3), all = LESSONS.filter(l => l.n > 2);   // lessons 1-2 are letters, practised on the sound board
let from, title;
if (id === 'FINAL') { from = all; title = 'Büyük Final Testi'; $('ic').textContent = '🏁'; }
else if (id[0] === 'W') { const w = +id.slice(1); from = all.filter(l => l.week === w); title = `${w}. Hafta Testi`; }
else { const n = +id.slice(1); from = all.filter(l => l.n === n); title = App.data(n).en; }
$('t').textContent = title;
let P = App.shuffle(from.flatMap(l => l.phrases)); const pool = all.flatMap(l => l.phrases);
// Short lesson: top up to 10 questions with earlier phrases.
if (P.length < 10) { const n = Math.max(...from.map(l => l.n)); P = [...P, ...App.shuffle(all.filter(l => l.n < n && !from.includes(l)).flatMap(l => l.phrases))]; }
const qs = App.shuffle(P.slice(0, id === 'FINAL' ? 20 : 10)).map((p, k) => {
  const opts = App.shuffle([p, ...App.shuffle(pool.filter(x => x !== p)).slice(0, 3)]), audio = App.phraseAudio(p);
  if (k % 3 === 0) return { q: '🎧 Bu ne demek?', audio, listen: true, opts: opts.map(x => x[2]), a: p[2], p };
  if (k % 3 === 1) return { q: `“${p[2]}” nasıl denir?`, audio, opts: opts.map(x => x[0]), a: p[0], p };
  return { q: p[0], audio, opts: opts.map(x => x[2]), a: p[2], p };
});
let i = 0, score = 0; const wrong = [];
function show() {
  if (i >= qs.length) return App.finish($('box'), 'Quiz: ' + title, score, qs.length, { percent: Math.round(score / qs.length * 100), missed: wrong.join(' | ') });
  const x = qs[i], c = $('c'); $('bar').style.width = i / qs.length * 100 + '%'; $('qn').textContent = `Soru ${i + 1} / ${qs.length}`; $('sc').textContent = '★ ' + score; $('q').textContent = x.q;
  $('hearRow').hidden = !x.listen; if (x.listen) App.say(x.audio);
  c.innerHTML = ''; x.opts.forEach(o => { const b = document.createElement('button'); b.textContent = o; b.onclick = async () => {
    [...c.children].forEach(y => { y.disabled = true; if (y.textContent === x.a) y.className = 'right'; });
    const ok = o === x.a; if (ok) score++; else { b.className = 'wrong'; wrong.push(x.p[0]); }
    await Promise.all([App.say(x.audio), new Promise(r => setTimeout(r, ok ? 1200 : 2600))]); i++; show(); }; c.append(b); });
}
$('hear').onclick = () => App.say(qs[i].audio);
show();
