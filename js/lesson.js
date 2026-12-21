const l = App.data(); App.lesson = l.n; App.header(l.en);
$('ic').textContent = WEEKS[l.week - 1][0];
$('eb').textContent = `Ders ${l.n} · ${l.week}. Hafta · yaklaşık 30 dk`;
$('t').textContent = l.en;
$('goal').innerHTML = `<b>${l.tr}.</b> Hedef: ${l.goal}`;
const steps = [];
steps.push(`<h2>1. Isınma (2 dk)</h2><div class="card say"><div style="flex:1"><p class="big">${l.say}</p><p class="hint" style="text-align:left">Sesli olarak üç kez söyle. ${l.warm}</p></div><button id="warm" aria-label="Dinle">🔊</button></div>`);
if (l.phrases.length) steps.push(`<h2>2. Öğren (10 dk)</h2><p>Dokun, dinle, sesli tekrar et.</p><div class="card" style="padding:.6rem .8rem">${l.phrases.map((p, i) => `<button class="phrase" data-i="${i}"><span class="spk">🔊</span><span><span class="en">${p[0]}</span><span class="how">${p[1]}</span></span><span class="mean">${p[2]}</span></button>`).join('')}</div>
<p class="row"><button class="secondary" id="all">▶ Hepsini çal</button><button class="secondary" id="slow" aria-pressed="false">🐢 Yavaş: kapalı</button></p>
<details class="card"><summary>Okunuşlar nasıl okunur?</summary><p><b>BÜYÜK</b> hece vurguludur. <b>ä</b> = a ile e arası. <b>w</b> = dudaklar yuvarlak, v değil. <b>th</b> / <b>dh</b> = dil dişlerin arasında (sessiz / sesli). Okunuş sadece yardımcıdır, asıl örnek Michelle’in sesi.</p></details>`);
steps.push(`<div class="card tip"><b>💡 Dikkat:</b> ${l.tip}</div>`);
steps.push(`<h2>${l.phrases.length ? 3 : 2}. Alıştırma (10 dk)</h2><div class="card"><p class="row"><a class="btn" href="${App.link(l)}">▶ ${l.activity.name}</a>${l.phrases.length > 3 && !l.activity.href.startsWith('flash') && l.n > 2 ? `<a class="btn secondary" href="flashcards.html?l=${l.n}">🃏 Kartlar</a>` : ''}</p>${l.web.map((w, i) => `<p>🌍 <a href="go.html?l=${l.n}&r=${i + 1}"><b>${w.name}</b></a> · ${w.what}</p>`).join('')}</div>`);
steps.push(`<h2>🎯 Gerçek hayat görevi</h2><div class="card"><p>${l.mission}</p></div>`);
const boxes = ['Öğren ve Alıştırma adımlarını yaptım', 'İfadeleri bakmadan söyleyebiliyorum', 'Gerçek hayat görevini denedim'];
steps.push(`<h2>Bitti mi?</h2><div class="card">${boxes.map((b, i) => `<label class="check"><input type="checkbox" data-c="${i}">${b}</label>`).join('')}<p style="margin-top:1rem"><a class="btn" href="done.html?l=${l.n}">✅ ${l.n}. dersi bitirdim</a></p></div>`);
steps.push(`<p class="row" style="justify-content:space-between">${l.n > 1 ? `<a class="btn secondary" href="lesson.html?l=${l.n - 1}">← Ders ${l.n - 1}</a>` : '<span></span>'}${l.n < LESSONS.length ? `<a class="btn secondary" href="lesson.html?l=${l.n + 1}">Ders ${l.n + 1} →</a>` : ''}</p>`);
$('body').innerHTML = steps.join('');

let slow = false, turn = 0;
const rows = [...document.querySelectorAll('.phrase')];
async function playRow(i) {
  rows.forEach(r => r.classList.remove('playing')); rows[i].classList.add('playing');
  await App.say(App.phraseAudio(l.phrases[i]), slow); rows[i].classList.remove('playing');
}
$('warm').onclick = () => { turn++; App.say(l.say); };
rows.forEach((r, i) => r.onclick = () => { turn++; playRow(i); });
if (rows.length) {
  $('all').onclick = async () => { const me = ++turn; for (let i = 0; i < rows.length && me === turn; i++) { await playRow(i); await new Promise(r => setTimeout(r, 700)); } };
  $('slow').onclick = e => { slow = !slow; e.target.textContent = '🐢 Yavaş: ' + (slow ? 'açık' : 'kapalı'); e.target.setAttribute('aria-pressed', slow); };
}
document.querySelectorAll('[data-c]').forEach(c => { const k = `check-${l.n}-${c.dataset.c}`; c.checked = store.get(k) === '1'; c.onchange = () => store.set(k, c.checked ? '1' : ''); });
