App.header('Sesli oku');
const qs = App.shuffle(READER).slice(0, 12); let i = 0, score = 0; const misses = [];
function show() {
  if (i >= qs.length) return App.finish($('box'), 'Read it out loud', score, qs.length, { words_to_practise: misses.join(', ') });
  $('bar').style.width = i / qs.length * 100 + '%'; $('sc').textContent = `${i + 1} / ${qs.length}`;
  $('w').textContent = qs[i][0]; $('pic').textContent = qs[i][2]; $('m').innerHTML = '&nbsp;'; $('got').disabled = $('miss').disabled = true;
}
$('hear').onclick = () => { App.say(qs[i][0]); $('m').textContent = '= ' + qs[i][1]; $('got').disabled = $('miss').disabled = false; };
$('got').onclick = () => { score++; i++; show(); };
$('miss').onclick = () => { misses.push(qs[i][0]); i++; show(); };
show();
