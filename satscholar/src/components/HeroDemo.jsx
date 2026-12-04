import { useState } from 'preact/hooks';

/* Landingdagi jonli savol: katak daftar varag'i, javob doirachalari va o'qituvchining qizil ruchkasi.
   Xato javobda qizil ruchka tanlangan javobni aylantiradi va hoshiyaga tuzoq nomini yozadi. */
const QS = [
  {
    id: 'm', tab: 'Math',
    q: "Do'konda kurtka narxi 20% oshdi. Bir oydan keyin yangi narxga 20% chegirma qilindi. Yakuniy narx boshlang'ich narxga nisbatan qanday o'zgardi?",
    opts: [
      ['O\'zgarmadi', 'Foizlar bir-birini yo\'q qilmaydi', "20% chegirma oshgan, kattaroq narxdan olinadi — shuning uchun ko'proq ayiriladi."],
      ['4% kamaydi', null, null],
      ['4% oshdi', "Yo'nalish teskari", 'Yakuniy narx boshlang\'ichdan kichik chiqadi: 96 < 100.'],
      ['40% kamaydi', "Foizlar qo'shib yuborildi", "Ketma-ket foizlar qo'shilmaydi, ko'paytiriladi: 1,2 × 0,8."],
    ],
    right: 1,
    sol: "Boshlang'ich narxni 100 deb olamiz: 100 → 120 (20% oshdi) → 120 − 24 = 96. Demak, 4% kamaydi.",
    calc: 'Kalkulyatorda bir qator: 100 · 1.2 · 0.8 = 96.',
  },
  {
    id: 'rw', tab: 'Reading and Writing',
    passage: 'The bridge opened in ______ within a decade, it was carrying three times the traffic its engineers had planned for.',
    q: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    opts: [
      ['1932,', 'Comma splice', "Ikkala qism ham to'liq gap. Ikki to'liq gap faqat vergul bilan ulanmaydi."],
      ['1932', 'Run-on', "Ikki to'liq gap hech qanday belgisiz qo'shilib ketdi."],
      ['1932;', null, null],
      ['1932, which', 'Ortiqcha «it»', "«which» ikkinchi qismni ergash gapga aylantiradi, shunda «it» ortiqcha bo'lib qoladi."],
    ],
    right: 2,
    sol: "«The bridge opened in 1932» va «within a decade, it was carrying…» — ikkalasi ham to'liq gap. Ularni nuqtali vergul to'g'ri ajratadi.",
    calc: null,
  },
];

export default function HeroDemo() {
  const [k, setK] = useState(0);
  const [pick, setPick] = useState(null);
  const Q = QS[k], ok = pick === Q.right, picked = pick != null;
  const trap = picked && !ok ? Q.opts[pick] : null;
  return (
    <div class="hd-sheet grid-paper margin-line"><span class="tape" style="top:-11px;left:46%"></span>
      <div class="hd-tabs" role="tablist" aria-label="Savol turi">
        {QS.map((x, i) => <button role="tab" aria-selected={i === k} class={i === k ? 'on' : ''} onClick={() => { setK(i); setPick(null); }}>{x.tab}</button>)}
      </div>
      <div class="hd-body">
        {Q.passage && <p class="hd-pass">{Q.passage.split('______')[0]}<span class="hd-blank">{picked ? Q.opts[pick][0] : ''}</span>{Q.passage.split('______')[1]}</p>}
        <p class="hd-q">{Q.q}</p>
        <div class="hd-opts" role="radiogroup" aria-label="Javoblar">
          {Q.opts.map(([t], i) => {
            const me = pick === i, isRight = picked && i === Q.right;
            return (
              <button role="radio" aria-checked={me} disabled={picked} class={'hd-opt' + (me ? ' me' : '') + (isRight ? ' right' : '')} onClick={() => setPick(i)}>
                <span class="hd-bub">{'ABCD'[i]}
                  {me && !ok && <svg class="pen-ring" viewBox="0 0 60 60" aria-hidden="true"><path d="M30 6c14 0 25 9 24 23-1 15-13 25-27 24C13 52 5 42 6 29 7 16 18 6 33 7" /></svg>}
                </span>
                <span class="hd-ot">{t}</span>
                {isRight && <svg class="pen-tick" viewBox="0 0 40 30" aria-hidden="true"><path d="M3 16c4 3 8 8 10 11C19 16 27 7 37 3" /></svg>}
              </button>
            );
          })}
        </div>
        {picked && (
          <div class="hd-after" aria-live="polite">
            {trap ? <p class="hd-note"><span class="hand">{trap[1]}</span>{trap[2]}</p> : <p class="hd-note ok"><span class="hand">To'g'ri</span>{Q.id === 'm' ? "Ko'pchilik shu savolda «o'zgarmadi» deb adashadi." : "Bu SAT'dagi eng ko'p uchraydigan qoida."}</p>}
            <p class="hd-sol">{Q.sol}</p>
            {Q.calc && <p class="hd-calc">{Q.calc}</p>}
            <div class="hd-acts">
              <a class="btn btn-primary" href={`/practice?sec=${Q.id === 'm' ? 'm' : 'rw'}&skill=${Q.id === 'm' ? 'pchg' : 'boundaries'}&n=5&auto=1`}>Shunday 5 ta savol ishlash</a>
              <button class="btn btn-ghost" onClick={() => { setK((k + 1) % QS.length); setPick(null); }}>Boshqa savol</button>
            </div>
          </div>
        )}
        {!picked && <p class="hd-hint">Javobni tanlang. Xato qilsangiz, qaysi tuzoqqa tushganingizni ko'rasiz.</p>}
      </div>
    </div>
  );
}
