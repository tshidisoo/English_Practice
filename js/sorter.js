const set = SORTERS[Q.get('set')] || SORTERS.plural; App.header(set.title);
$('t').textContent = set.title; $('ic').textContent = set.icon; $('ask').textContent = set.ask;
$('rules').innerHTML = set.rules.map((r, i) => `<span class="pill ${i % 2 ? 'redp' : 'tealp'}" style="text-transform:none">${r}</span>`).join('');
const qs = App.shuffle(set.items); let i = 0, score = 0, locked; const wrong = [];
set.buttons.forEach(s => { const b = document.createElement('button'); b.className = 'sort'; b.textContent = s; b.onclick = () => pick(s); $('btns').append(b); });
function show() {
  if (i >= qs.length) return App.finish($('box'), 'Game: ' + set.title, score, qs.length, { missed: wrong.join(' | ') });
  locked = false; $('bar').style.width = i / qs.length * 100 + '%'; $('sc').textContent = `${i + 1} / ${qs.length}`; $('w').textContent = qs[i][0] + (qs[i][0].includes('_') ? '' : ' + ?'); $('m').textContent = qs[i][3];
}
async function pick(s) {
  if (locked) return; locked = true;
  const [, right, full, , why] = qs[i], ok = s === right; if (ok) score++; else wrong.push(full);
  $('w').textContent = full; $('m').innerHTML = ok ? '✔ Correct!' : `✘ Doğrusu <b>${right}</b> (${why})`;
  await Promise.all([App.say(full), new Promise(r => setTimeout(r, ok ? 1100 : 2600))]); i++; show();
}
show();
