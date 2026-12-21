App.header('Kartlar');
const d = App.data(); $('t').textContent = d.en;
let deck = App.shuffle(d.phrases), shown = false; const total = deck.length, again = new Set();
const sound = () => App.say(App.phraseAudio(deck[0]));
function show() {
  if (!deck.length) return App.finish($('box'), 'Flashcards: ' + d.en, total - again.size, total, { repeated: [...again].join(', ') });
  shown = false; $('front').textContent = deck[0][2]; $('back').innerHTML = ''; $('tap').textContent = 'Türkçe · çevirmek için dokun'; $('left').textContent = deck.length + ' kart kaldı';
}
function flip() { shown = true; $('tap').textContent = 'English'; $('back').innerHTML = `<b>${deck[0][0]}</b><br><small>${deck[0][1]}</small>`; sound(); }
App.onTap($('card'), flip);
$('hear').onclick = () => shown ? sound() : flip();
$('got').onclick = () => { if (!shown) return flip(); deck.shift(); show(); };
$('again').onclick = () => { if (!shown) return flip(); again.add(deck[0][0]); deck.push(deck.shift()); show(); };
show();
