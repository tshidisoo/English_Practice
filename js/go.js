App.header('Kaynak');
const d = App.data(), r = d.web[(parseInt(Q.get('r'), 10) || 1) - 1] || d.web[0];
if (!r) location.replace('lesson.html?l=' + d.n);
else {
  $('t').textContent = r.name; $('what').textContent = `Ders ${d.n} · ${d.tr}. Görev: ${r.what}.`; $('open').href = r.url;
  let opened = null; $('open').onclick = () => { opened = Date.now(); };
  const feel = App.chips('feel');
  $('done').onclick = async e => { e.target.disabled = true; App.status($('st'), await App.report('Web: ' + r.name, { feeling: feel(), minutes_since_opened: opened ? Math.round((Date.now() - opened) / 60000) : null })); };
}
