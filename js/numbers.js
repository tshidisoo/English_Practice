App.header('Sayılar');
const PRICE = Q.get('mode') === 'price', N = 10;
$('t').textContent = PRICE ? 'Fiyat Dinleme' : 'Sayı Antrenmanı'; $('ic').textContent = PRICE ? '💰' : '🔢';
$('ins').textContent = PRICE ? 'Fiyatı dinle ve duyduğuna dokun.' : 'Dinle ve duyduğun sayıyı rakamla yaz.';
$('ref').textContent = NUMS.ones.map((w, n) => n + ' ' + w).join(' · ') + ' · ' + NUMS.tens.slice(2).map((w, k) => (k + 2) * 10 + ' ' + w).join(' · ') + ' · 100 a hundred · 1000 a thousand';
const rnd = n => Math.floor(Math.random() * n);
const qs = PRICE ? Array.from({ length: N }, () => rnd(990) + 10) : App.shuffle([...Array(21).keys()]).slice(0, N);
const words = n => App.number(n).join(' ') + (PRICE ? ' dollars' : '');
let i = 0, score = 0, cur, locked;
const speak = slow => App.say([...App.number(cur), ...(PRICE ? ['dollars'] : [])], slow, 0);
function next() {
  if (i >= N) return App.finish($('box'), PRICE ? 'Price Listening' : 'Number Trainer', score, N);
  cur = qs[i]; locked = false; $('fb').innerHTML = ''; $('bar').style.width = i * 100 / N + '%'; $('qn').textContent = 'Dinle'; $('sc').textContent = `${i + 1} / ${N}`;
  if (PRICE) {
    const s = new Set([cur]), near = [cur + 10, cur - 10, cur + 1, cur + 100, cur - 100].filter(x => x > 9 && x < 1000);
    while (s.size < 4) s.add(near[rnd(near.length)]);
    $('ans').innerHTML = '<div class="choices"></div>';
    App.shuffle([...s]).forEach(v => { const b = document.createElement('button'); b.textContent = '$' + v; b.onclick = () => check(v, b); $('ans').firstChild.append(b); });
  } else {
    $('ans').innerHTML = '<div class="row center"><input id="inp" class="answer" inputmode="numeric" autocomplete="off" placeholder="?" aria-label="Duyduğun sayı"><button id="ok">Kontrol et</button></div>';
    const go = () => $('inp').value.trim() !== '' && check(+$('inp').value);
    $('ok').onclick = go; $('inp').onkeydown = e => { if (e.key === 'Enter') go(); }; $('inp').focus();
  }
  speak();
}
function check(v, b) {
  if (locked) return; locked = true; const ok = v === cur; if (ok) score++; if (b) b.className = ok ? 'right' : 'wrong';
  $('fb').innerHTML = `<p class="status ${ok ? 'ok' : 'info'}">${ok ? '✔ Correct!' : '✘ Doğrusu'} <b>${PRICE ? '$' : ''}${cur}</b> = ${words(cur)}</p>`; i++; setTimeout(next, ok ? 1200 : 2600);
}
$('play').onclick = () => speak(); $('slow').onclick = () => speak(true);
next();
