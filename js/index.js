App.header('Kurs');
const done = new Set(App.log().filter(x => x.activity === 'Lesson complete').map(x => x.lesson));
const pct = Math.round(done.size / LESSONS.length * 100), nx = LESSONS.find(l => !done.has(l.n));
$('ring').style.setProperty('--p', pct); $('pct').textContent = pct + '%';
$('sum').textContent = `${LESSONS.length} dersten ${done.size} tanesi bitti`;
$('next').innerHTML = nx ? `<a class="btn" href="lesson.html?l=${nx.n}">▶ Ders ${nx.n}: ${nx.tr}</a>` : 'Congratulations! Kursu bitirdin 🎉';
WEEKS.forEach(([badge, name], i) => {
  const ls = LESSONS.filter(l => l.week === i + 1), sec = document.createElement('section');
  sec.className = 'week';
  sec.innerHTML = `<h2><span class="badge">${badge}</span>${i + 1}. Hafta · ${name} <small>${ls.filter(l => done.has(l.n)).length}/${ls.length}</small></h2>` + ls.map(l => {
    const d = done.has(l.n);
    return `<div class="lesson${d ? ' is-done' : ''}"><div class="num">${d ? '✓' : l.n}</div><div class="body"><div class="title"><a href="lesson.html?l=${l.n}">${l.en}</a>${l.live ? '<span class="pill">Canlı</span>' : ''}</div><div class="act">${l.tr}</div></div><a class="btn secondary go" href="lesson.html?l=${l.n}">${d ? 'Tekrar' : 'Başla'}</a></div>`;
  }).join('');
  $('weeks').append(sec);
});
