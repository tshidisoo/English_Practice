App.header('Alfabe');
// Lesson 1 quizzes the vowels; lesson 2 quizzes the consonants Turkish speakers mix up.
const isV = x => 'AEIOU'.includes(x[0]);
const pool = App.lesson === 1 ? ALPHABET.filter(isV) : App.lesson === 2 ? ALPHABET.filter(x => x[4] && !isV(x)) : ALPHABET;
ALPHABET.forEach(x => {
  const t = document.createElement('div');
  t.className = 'tile' + (x[4] ? ' special' : ''); t.tabIndex = 0; t.setAttribute('role', 'button'); t.setAttribute('aria-label', `${x[0]}, ${x[1]}, ${x[2]}`);
  t.innerHTML = `<b>${x[0]}${x[0].toLowerCase()}</b><span class="em">${x[3]}</span><small>${x[1]}</small>`;
  App.onTap(t, () => { App.say([x[0], x[1]]); $('info').innerHTML = `<div class="pic" style="margin:0">${x[3]}</div><b style="font-size:1.5rem;color:var(--ink)">${x[1]}</b> = ${x[2]}`; });
  $('grid').append(t);
});
let qs = [], i = 0, score = 0, wrong = [];
function mode(quiz) { $('modeQuiz').className = quiz ? 'on' : ''; $('modeLearn').className = quiz ? '' : 'on'; $('learn').hidden = quiz; $('quiz').hidden = !quiz; }
const play = () => App.say(qs[i][0]);
function start() { mode(true); qs = App.shuffle([...pool, ...(pool.length < 10 ? App.shuffle(pool) : [])]).slice(0, 10); i = score = 0; wrong = []; next(); }
function next() {
  if (i >= qs.length) return App.finish($('quiz'), 'Alphabet Listen & Pick', score, qs.length, { missed: wrong.join(', ') });
  $('bar').style.width = i / qs.length * 100 + '%'; $('qn').textContent = 'Hangi harfi duydun?'; $('sc').textContent = `${i + 1} / ${qs.length}`;
  const q = qs[i], g = $('qgrid'); g.innerHTML = ''; let locked = false;
  App.shuffle([q, ...App.shuffle(pool.filter(x => x !== q)).slice(0, 5)]).forEach(o => {
    const b = document.createElement('button'); b.className = 'tile'; b.innerHTML = `<b>${o[0]}</b>`; b.dataset.l = o[0];
    b.onclick = () => {
      if (locked) return; locked = true;
      const paint = (el, ok) => { el.style.borderColor = `var(--${ok ? 'ok' : 'bad'})`; el.style.background = `var(--${ok ? 'ok' : 'bad'}-soft)`; };
      if (o === q) score++; else { paint(b, false); wrong.push(q[0]); }
      paint(g.querySelector(`[data-l="${q[0]}"]`), true); i++; setTimeout(next, o === q ? 700 : 1700);
    };
    g.append(b);
  });
  play();
}
$('again').onclick = play; $('modeQuiz').onclick = start;
$('modeLearn').onclick = () => location.reload();
