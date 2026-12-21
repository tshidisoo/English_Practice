const d = App.data(); App.lesson = d.n; App.header('Ders sonu');
$('t').textContent = d.en; $('eb').textContent = `Ders ${d.n} · ders sonu`;
const conf = App.chips('conf'), mission = App.chips('mission');
$('send').onclick = async e => {
  e.target.disabled = true;
  App.status($('st'), await App.report('Lesson complete', { confidence: conf(), mission: mission(), note: $('note').value }));
  $('st').insertAdjacentHTML('afterend', `<p class="row" style="margin-top:1rem">${d.n < LESSONS.length ? `<a class="btn" href="lesson.html?l=${d.n + 1}">Ders ${d.n + 1} →</a>` : ''}<a class="btn secondary" href="index.html">Tüm dersler</a></p>`);
};
