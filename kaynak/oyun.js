{
const $ = (s, k = document) => k.querySelector(s);
const kac = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const metin = s => kac(s).replace(/`([^`]+)`/g, "<code>$1</code>");
const kar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const RENK = /(\/\/.*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(abstract|boolean|catch|char|class|else|extends|final|finally|for|if|implements|instanceof|int|interface|new|null|private|public|record|return|static|synchronized|this|throw|throws|try|var|void|double|long)\b/g;
const boya = l => { let s = "", p = 0; for (const m of l.matchAll(RENK)) { s += kac(l.slice(p, m.index)) + (m[1] ? `<s>${kac(m[0])}</s>` : m[2] ? `<q>${kac(m[0])}</q>` : `<em>${m[0]}</em>`); p = m.index + m[0].length; } return s + kac(l.slice(p)) || " "; };
const kod = c => c ? `<pre>${c.split("\n").map(l => `<span class="s">${boya(l)}</span>`).join("")}</pre>` : "";
const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- kayıt ---------- */
const HEPSI = {}; for (const o of ODALAR) o.soru.forEach((s, i) => { s.id = o.k + i; s.oda = o; HEPSI[s.id] = s; });
const KAT = [...ODALAR, FINAL], ANAHTAR = "java-zindani-v1";
let K = { xp: 0, para: 60, yildiz: {}, kart: {}, zombi: {}, rekor: 0, sakin: false, sessiz: false, acik: false };
try { K = { ...K, ...JSON.parse(localStorage.getItem(ANAHTAR) || "{}") }; } catch {}
const kaydet = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(K)); } catch {} };
const UNVAN = [[0, "Stajyer"], [250, "Junior"], [800, "Mid-level"], [1800, "Senior"], [3200, "Tech lead"], [5000, "Architect"]];
const unvan = () => { let i = UNVAN.length - 1; while (K.xp < UNVAN[i][0]) i--; const a = UNVAN[i][0], b = UNVAN[i + 1]?.[0]; return { ad: UNVAN[i][1], y: b ? (K.xp - a) / (b - a) * 100 : 100, kalan: b ? `${b - K.xp} XP sonra ${UNVAN[i + 1][1]}` : "Zirvedesin" }; };
const acikMi = i => K.acik || i === 0 || KAT[i - 1].k in K.yildiz;
const siradaki = () => { const i = KAT.findIndex(o => !(o.k in K.yildiz)); return i < 0 ? KAT.length - 1 : i; };

/* ---------- ses ---------- */
let ac;
const bip = (...n) => { if (K.sessiz) return; try { ac ??= new AudioContext(); ac.resume(); n.forEach(([f, t = 0, d = .12, tip = "square"]) => { const o = ac.createOscillator(), g = ac.createGain(), z = ac.currentTime + t; o.type = tip; o.frequency.value = f; g.gain.setValueAtTime(.06, z); g.gain.exponentialRampToValueAtTime(.001, z + d); o.connect(g).connect(ac.destination); o.start(z); o.stop(z + d); }); } catch {} };
const SES = { dogru: k => bip([440 + k * 40], [660 + k * 40, .09]), yanlis: () => bip([160, 0, .2, "sawtooth"], [110, .14, .3, "sawtooth"]), tik: () => bip([520, 0, .05]), zafer: () => bip([523], [659, .13], [784, .26], [1046, .39, .4]), olum: () => bip([330, 0, .2], [262, .2, .2], [196, .4, .5]) };

/* ---------- ana ekran ---------- */
function ev() {
  $("#savas").hidden = true; $("#ev").hidden = false; document.body.style.overflow = "";
  const u = unvan(), s = siradaki(), kart = Object.keys(K.kart).length, top = Object.keys(HEPSI).length, z = Object.keys(K.zombi).length;
  $("#ev").innerHTML = `<header class="yer">${manzara}
  <div class="ust"><b>${u.ad}</b><div class="xp" title="${u.kalan}"><i style="width:${u.y}%"></i></div><span><strong>${K.para}</strong> çekirdek</span>
  <div class="sag"><button data-is="deste">Deste ${kart}/${top}</button><button data-is="ayar">Ayarlar</button></div></div>
  <div class="baslik"><h1>Java Zindanı</h1><p>Kahvecinin altında ${KAT.length} oda var. Her odada mülakat sorusu soran bir boss bekliyor.</p>
  <div class="dizi"><button class="ana" data-kat="${s}">${K.xp ? `Devam et: ${KAT[s].boss}` : "Zindana in"}</button>
  <button data-is="prova">Mülakat provası</button>${z ? `<button data-is="zombi">Zombi avı (${z})</button>` : ""}</div></div></header>
  ${KAT.map((o, i) => { const a = acikMi(i), n = o.soru.filter(q => K.kart[q.id]).length, b = o.k in K.yildiz;
    return `<section class="oda ${a ? "" : "kilit"}" style="--r:${o.renk}"><div class="kuyu">${i === s ? `<div class="asansor">${kahraman()}</div>` : `<span class="sayi">${i + 1}</span>`}</div>
    <div class="yazi"><h2>${o.ad}</h2><p>${o.boss}: "${b ? o.son : o.laf}"</p><div class="bilgi">${yildizlar(K.yildiz[o.k] || 0)}<span>${o.soru.length ? `${n}/${o.soru.length} kart` : "Bütün odalardan karışık"}</span></div>
    <button data-kat="${i}" ${a ? "" : "disabled"}>${a ? (b ? "Tekrar dövüş" : "Dövüş") : "Önce üstteki boss'u yen"}</button></div><div class="boss">${BOSS[o.k]()}</div></section>`; }).join("")}
  <footer class="dip"><p><strong>Sonsuz mülakat:</strong> 3 can, bütün konular karışık, süre gittikçe kısalır. Rekorun: ${K.rekor}.</p><button class="ana" data-is="sonsuz">Sonsuz modu başlat</button></footer>`;
}

/* ---------- savaş ---------- */
let B = null;
/* Mülakat provası: adayların anlattığı gerçek süreç. Üç aşama, her soru bir kez. */
const ASAMA = ["Core Java testi", "Live coding", "Teknik mülakat"];
const KLASIK = ["jvm12", "jvm13", "thread13", "modern13", "modern14", "spring7", "spring12", "spring15", "veri0", "veri1", "veri4", "oop16", "oop17"];
const provaSira = () => { const al = (l, n) => kar(l).slice(0, n), oda = k => ODALAR.find(o => o.k === k).soru, h = [
  al(ODALAR.slice(0, 5).flatMap(o => o.soru).filter(q => q.t !== "order"), 6),
  [...al(oda("canli").filter(q => q.kod), 2), ...al(oda("canli").filter(q => !q.kod), 3)],
  [...al(oda("sistem"), 5), ...al(KLASIK.map(id => HEPSI[id]), 3)]];
  return h.flatMap((l, i) => l.map(q => ({ q, i }))); };
const cokCan = () => B.mod === "zombi" || B.mod === "prova" ? 5 : 3;
const siraKur = o => {
  const t = q => K.zombi[q.id] ? 0 : K.kart[q.id] ? 2 : 1;
  const l = kar(o.soru).sort((a, b) => t(a) - t(b)), ozel = ["sort", "order"].map(x => l.find(q => q.t === x)), d = l.filter(q => !ozel.includes(q));
  d.splice(2, 0, ozel[0]); d.splice(5, 0, ozel[1]);
  d.splice(4, 0, ...kar(Object.keys(K.zombi)).map(id => HEPSI[id]).filter(q => q && q.oda !== o).slice(0, 2));
  return d;
};
const karisik = () => { const h = kar(Object.values(HEPSI)); return h.sort((a, b) => !!K.zombi[b.id] - !!K.zombi[a.id]); };
function basla(mod, i = 0) {
  const o = mod === "kat" ? KAT[i] : mod === "zombi" ? { ...ODALAR[0], renk: "#3f6b45", laf: "Yanlış bildiklerin... mezardan döndü!", son: "Bu sefer... gerçekten öldük.", boss: "Zombi sürüsü" } : { ...FINAL, laf: mod === "prova" ? "Üç aşama, beş can. Hazırsan başlıyoruz." : "Bakalım kaç soru dayanacaksın.", son: "Teklifimizi e-postayla yolluyoruz." };
  const prova = mod === "prova" ? provaSira() : null;
  const sira = prova ? prova.map(x => x.q) : mod === "zombi" ? kar(Object.keys(K.zombi)).map(id => HEPSI[id]).filter(Boolean) : mod === "sonsuz" ? kar(Object.values(HEPSI)) : o.k === "final" ? karisik() : siraKur(o);
  const hp = prova || mod === "zombi" ? sira.length * 10 : o.k === "final" ? 260 : 150;
  B = { mod, o, i, sira, hp, max: hp, can: prova || mod === "zombi" ? 5 : 3, asama: prova && new Map(prova.map(x => [x.q, x.i])), kombo: 0, enKombo: 0, skor: 0, kayip: 0, hata: [], t0: K.xp };
  $("#ev").hidden = true; document.body.style.overflow = "hidden";
  const e = $("#savas"); e.hidden = false; e.style.setProperty("--r", o.renk);
  e.innerHTML = `<div class="sahne"><div class="kemer"></div><div class="zemin"></div><div class="gost"><button data-is="kac">Kaç</button><div class="canlar"></div><div class="hp"></div></div>
  <div class="kombo"></div><div class="ben">${kahraman()}</div><div class="laf">${o.laf}</div><div class="o canli">${BOSS[o.k]()}</div></div><div class="sure"><i></i></div><div class="panel"><div id="alan"></div></div>`;
  durum(); sonraki();
}
function durum() {
  $(".canlar").innerHTML = Array.from({ length: cokCan() }, (_, i) => `<span class="${i < B.can ? "" : "bos"}">${fincan}</span>`).join("");
  $(".canlar").setAttribute("role", "img"); $(".canlar").setAttribute("aria-label", `${B.can} can`);
  $(".hp").innerHTML = B.mod === "sonsuz" ? `Skor ${B.skor}` : `${B.o.boss}<div><i style="width:${Math.max(0, B.hp) / B.max * 100}%"></i></div>`;
  $(".kombo").textContent = B.kombo > 1 ? `Kombo x${B.kombo}` : "";
}
const laf = s => { $(".laf").textContent = s; };
const oynat = (el, k, o) => { if (!azHareket) el?.animate(k, o); };
function vur(d) {
  oynat($(".ben"), [{ transform: "none" }, { transform: "translateX(60px) rotate(12deg)" }, { transform: "none" }], 320);
  oynat($(".o"), [{ transform: "none" }, { transform: "translateX(26px) rotate(9deg)", filter: "brightness(1.8)" }, { transform: "translateX(-8px)" }, { transform: "none" }], { duration: 420, delay: 140 });
  ucan(`-${d}`, "right:16%;bottom:52%");
}
function yara() {
  oynat($(".o"), [{ transform: "none" }, { transform: "translateX(-80px) scale(1.12)" }, { transform: "none" }], 380);
  oynat($(".sahne"), [0, -9, 8, -5, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 340, delay: 120 });
  ucan("-1 can", "left:9%;bottom:52%");
}
function ucan(s, st) { const x = document.createElement("div"); x.className = "ucan"; x.style.cssText = st; x.textContent = s; $(".sahne").append(x); oynat(x, [{ transform: "none", opacity: 1 }, { transform: "translateY(-46px)", opacity: 0 }], { duration: 950, fill: "forwards" }); setTimeout(() => x.remove(), 950); }

let saat = 0;
const dur = () => { cancelAnimationFrame(saat); saat = 0; };
function sureBaslat(sn) {
  dur(); const i = $(".sure i"); i.className = ""; i.style.transform = "scaleX(1)"; if (K.sakin) return;
  const b = B; let kalan = sn * 1000, once = performance.now();
  const f = t => { if (B !== b || b.bitti) return; if (!b.don && !document.hidden) kalan -= Math.max(0, Math.min(t - once, 250)); once = t; const o = Math.max(0, kalan / sn / 1000);
    i.style.transform = `scaleX(${o})`; i.classList.toggle("az", o < .25); if (kalan <= 0) return bitir(false, "Süre doldu!"); saat = requestAnimationFrame(f); };
  saat = requestAnimationFrame(f);
}
const TUR = { bug: "Hata avı: suçlu satıra dokun", sort: "Yağmur: düşeni doğru kovaya at", order: "Sıraya diz: ilk adımdan başla", kod: "Live coding: ilk satırdan başlayıp kodu kur" };
function sonraki() {
  if (!B.sira.length) { if (B.mod === "zombi" || B.mod === "prova") return zafer(); B.sira = B.o.soru.length ? siraKur(B.o) : kar(Object.values(HEPSI)); }
  const q = B.q = B.sira.shift(); B.bitti = false; B.don = false;
  const hiz = B.mod === "sonsuz" ? Math.max(.5, 1 - B.skor * .02) : 1;
  const as = B.asama?.get(q); if (as > (B.as ?? 0)) { laf(["", "Testi geçtin. Şimdi kamerayı aç, kod yazacağız.", "Son aşama: ekiple teknik mülakat."][as]); SES.zafer(); } if (B.asama) B.as = as;
  const alan = $("#alan"); $(".panel").scrollTop = 0;
  alan.innerHTML = `<p class="tur">${B.asama ? `Aşama ${as + 1}/3, ${ASAMA[as]}. ` : ""}${K.zombi[q.id] ? "Zombi soru, geri döndü! " : ""}${TUR[q.kod ? "kod" : q.t] || (q.oda !== B.o ? q.oda.ad : "")}</p><h2 class="soru" tabindex="-1">${metin(q.q)}</h2><div id="oyun"></div><div class="guc">
  <button data-guc="kahve" title="Bir can kazandırır">Kahve iç, +1 can (60)</button>${q.t ? "" : `<button data-guc="yari" title="İki yanlış şıkkı siler">Yarıla (30)</button>`}${K.sakin || q.t === "sort" || q.t === "order" ? "" : `<button data-guc="don" title="Bu soruda süreyi durdurur">Süreyi dondur (20)</button>`}<span>Çekirdek: <strong id="para"></strong></span></div><div id="cevap" aria-live="polite"></div>`;
  gucler(); $(".soru").focus({ preventScroll: true });
  const y = $("#oyun");
  if (!q.t) { const s = kar(q.a); y.innerHTML = kod(q.c) + `<div class="siklar">${s.map((x, i) => `<button data-sik="${q.a.indexOf(x)}"><b>${i + 1}</b><span>${metin(x)}</span></button>`).join("")}</div>`; sureBaslat((q.c ? 50 : 32) * hiz); }
  else if (q.t === "bug") { y.innerHTML = `<pre>${q.c.split("\n").map((l, i) => `<button class="s" data-satir="${i}">${boya(l)}</button>`).join("")}</pre>`; sureBaslat(55 * hiz); }
  else { dur(); $(".sure i").style.transform = "scaleX(1)"; $(".sure i").className = ""; q.t === "sort" ? yagmur(q, y, hiz) : sirala(q, y); }
}
function gucler() { $("#para").textContent = K.para; for (const [g, f] of [["kahve", 60], ["yari", 30], ["don", 20]]) { const b = $(`[data-guc=${g}]`); if (b) b.disabled = B.bitti || b.dataset.ok || K.para < f || (g === "kahve" && B.can >= cokCan()); } }
function guc(g) {
  if (B.bitti) return; K.para -= { kahve: 60, yari: 30, don: 20 }[g]; SES.tik();
  if (g === "kahve") { B.can++; durum(); }
  if (g === "don") { B.don = true; $("[data-guc=don]").dataset.ok = 1; }
  if (g === "yari") { kar(document.querySelectorAll('[data-sik]:not([data-sik="0"])')).slice(0, 2).forEach(b => { b.classList.add("yok"); b.disabled = true; }); $("[data-guc=yari]").dataset.ok = 1; }
  kaydet(); gucler();
}
function yagmur(q, y, hiz) {
  const b = B, l = kar(q.i); let n = 0, dogru = 0, yanlis = 0, kilit = false, raf = 0;
  y.innerHTML = `<div class="yagmur"><div class="damla"></div></div><div class="kovalar">${q.b.map((k, i) => `<button data-kova="${i}">${i + 1}. ${k}</button>`).join("")}</div>`;
  const d = $(".damla", y), alan = $(".yagmur", y), sabit = K.sakin || azHareket;
  const yeni = () => { if (B !== b) return; if (n >= l.length) return bitir(yanlis <= 2, `${dogru}/${l.length} doğru kovada`, dogru * 2);
    kilit = false; d.className = "damla"; d.textContent = l[n][0]; y.querySelectorAll("button").forEach(x => x.classList.remove("dogru"));
    const sn = Math.max(4, 7.5 - n * .3) * hiz * 1000; let g = 0, o = performance.now(); d.style.top = "8px"; cancelAnimationFrame(raf); if (sabit) return;
    const f = t => { if (B !== b || kilit) return; if (!document.hidden) g += Math.max(0, Math.min(t - o, 250)); o = t; const p = g / sn; d.style.top = 8 + p * (alan.clientHeight - d.offsetHeight - 8) + "px"; if (p >= 1) return at(-1); raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f); };
  const at = k => { if (kilit || B !== b) return; kilit = true; const ok = k === l[n][1]; ok ? (dogru++, SES.dogru(dogru)) : (yanlis++, SES.yanlis());
    d.classList.add(ok ? "dogru" : "yanlis"); if (!ok) d.textContent += ` → ${q.b[l[n][1]]}`; $(`[data-kova="${l[n][1]}"]`, y).classList.add("dogru"); n++; setTimeout(yeni, ok ? 320 : 1300); };
  B.at = at; yeni();
}
function sirala(q, y) {
  let n = 0, yanlis = 0, karma; const b = B; do karma = kar(q.s); while (karma.every((s, i) => s === q.s[i]));
  y.innerHTML = `<div class="adimlar">${karma.map(s => `<button class="adim${q.kod ? " k" : ""}" data-adim="${q.s.indexOf(s)}"><b></b><span>${metin(s)}</span></button>`).join("")}</div>`;
  B.adim = e => { if (b.bitti) return; if (+e.dataset.adim === n) { e.classList.add("dogru"); e.disabled = true; $("b", e).textContent = ++n; SES.dogru(n); if (n === q.s.length) bitir(yanlis <= 2, yanlis ? `${yanlis} yanlış dokunuş` : "Kusursuz sıra", 18 - yanlis * 3); }
    else { yanlis++; SES.yanlis(); e.classList.add("yanlis"); setTimeout(() => e.classList.remove("yanlis"), 450); if (yanlis > 2) bitir(false, "Üç yanlış dokunuş"); } };
}
const OV = ["Tam isabet!", "Boss sendeledi!", "Bunu mülakatta da böyle söyle!", "Temiz vuruş!", "Kahve gibi sert!"], YUH = ["Ah, bu acıttı!", "Boss sana güldü!", "Tuzağa düştün!"];
function bitir(ok, not = "", hasar) {
  if (B.bitti) return; B.bitti = true; dur(); const q = B.q, y = $("#oyun");
  y.querySelectorAll("button").forEach(b => b.disabled = true);
  if (!q.t) $('[data-sik="0"]').classList.add("dogru");
  if (q.t === "bug") $(`[data-satir="${q.n}"]`).classList.add("dogru");
  if (q.t === "order" && !ok) q.s.forEach((s, i) => { const e = $(`[data-adim="${i}"]`); $("b", e).textContent = i + 1; $(".adimlar").append(e); });
  let ek = "";
  if (ok) {
    B.kombo++; B.enKombo = Math.max(B.enKombo, B.kombo); B.skor++;
    const d = B.mod === "zombi" || B.mod === "prova" ? 10 : Math.round((hasar ?? (q.t === "bug" ? 16 : 11)) + Math.min(B.kombo - 1, 5) * 1.5), p = 8 + Math.min(B.kombo, 6) * 2;
    B.hp -= d; K.para += p; K.xp += 10 + B.kombo; ek = `+${p} çekirdek`;
    if (K.zombi[q.id]) { delete K.zombi[q.id]; ek += ", zombi öldü"; }
    if (!K.kart[q.id]) { K.kart[q.id] = 1; ek += ", yeni kart destede"; }
    vur(d); SES.dogru(B.kombo); if (B.kombo % 3 === 0) laf("Dur, yavaş! Kim öğretti sana bunları?");
  } else {
    B.kombo = 0; B.can--; B.kayip++; K.zombi[q.id] = 1; if (!B.hata.includes(q)) B.hata.push(q); if (B.mod === "prova") B.hp -= 10; else if (B.mod !== "sonsuz") B.sira.splice(3, 0, q); if (B.mod === "zombi" && B.sira.indexOf(q) < 0) B.sira.push(q);
    yara(); SES.yanlis(); laf(kar(["Sizi arayacağız... ya da aramayacağız.", "CV'nde Java yazıyordu, değil mi?", "Bu soruyu yine soracağım!"])[0]);
  }
  kaydet(); durum(); gucler();
  $("#cevap").innerHTML = `<div class="sonuc ${ok ? "" : "kotu"}"><div><h3>${kar(ok ? OV : YUH)[0]}</h3><p>${not ? `<strong>${kac(not)}.</strong> ` : ""}${metin(q.e)}</p>${ek ? `<p><strong>${ek}</strong></p>` : ""}</div><button class="ana" data-is="devam">Devam</button></div>`;
  const dv = $("[data-is=devam]"); $(".guc").hidden = true; dv.focus({ preventScroll: true }); $(".panel").scrollTop = 1e5;
}
function devam() { if (!B?.bitti || B.kapandi) return; if (B.can <= 0) return yenilgi(); if (B.mod !== "sonsuz" && B.hp <= 0) return zafer(); sonraki(); }
const hataListe = () => B.hata.length ? `<h3>Seni vuran sorular</h3><ul class="hatalar">${B.hata.map(q => `<li><strong>${metin(q.q)}</strong>${q.a ? `<br>Doğrusu: ${metin(q.a[0])}` : ""}<br>${metin(q.e)}</li>`).join("")}</ul>` : "";
function zafer() {
  B.kapandi = true; dur(); SES.zafer(); laf(B.o.son); const e = $(".o"); e.classList.remove("canli"); e.style.cssText = "transform:rotate(82deg) translateX(12%);opacity:.75;transition:transform .7s";
  const y = B.kayip === 0 ? 3 : B.kayip === 1 ? 2 : 1, oda = B.mod === "kat"; let bonus = 0;
  if (oda) { bonus = y * 20; K.para += bonus; K.xp += 50; K.yildiz[B.o.k] = Math.max(y, K.yildiz[B.o.k] || 0); kaydet(); }
  const s = B.i + 1 < KAT.length, kalan = B.o.soru?.filter(q => !K.kart[q.id]).length;
  $("#alan").innerHTML = `<div class="son"><h2>${B.o.k === "final" && oda ? "İşe alındın!" : B.mod === "prova" ? "Teklif geldi!" : `${B.o.boss} yenildi!`}</h2>${oda ? yildizlar(y) : ""}<p>+${K.xp - B.t0} XP, en uzun kombo ${B.enKombo}${bonus ? `, +${bonus} çekirdek` : ""}. ${oda && kalan ? `Bu odada toplanmamış ${kalan} kart kaldı.` : ""}</p>
  <div class="dizi">${oda && s ? `<button class="ana" data-kat="${B.i + 1}">Aşağı in: ${KAT[B.i + 1].boss}</button>` : ""}${oda ? `<button data-kat="${B.i}">Tekrar dövüş</button>` : ""}${B.mod === "prova" ? `<button class="ana" data-is="prova">Yeni prova</button>` : ""}<button data-is="ev">Haritaya dön</button></div>${hataListe()}</div>`;
  $(".son button").focus({ preventScroll: true }); $(".panel").scrollTop = 0;
}
function yenilgi() {
  B.kapandi = true; dur(); SES.olum(); const sz = B.mod === "sonsuz", yeni = sz && B.skor > K.rekor; if (yeni) { K.rekor = B.skor; kaydet(); }
  laf("Kahven soğudu."); $(".ben").style.cssText = "transform:rotate(-85deg);transition:transform .6s";
  $("#alan").innerHTML = `<div class="son"><h2>${sz ? `${B.skor} soru dayandın` : "Kahven döküldü"}</h2><p>${sz ? (yeni ? "Yeni rekor!" : `Rekorun: ${K.rekor}.`) : B.mod === "prova" ? `${B.as + 1}. aşamada, ${ASAMA[B.as]} sırasında elendin.` : `${B.o.boss} %${Math.max(1, Math.round(B.hp / B.max * 100))} canla kurtuldu.`} Yanlışların zombi oldu, aynı sorular geri gelecek. Topladığın kartlar ve XP sende kaldı.</p>
  <div class="dizi"><button class="ana" data-is="${B.mod === "kat" ? "" : B.mod}" ${B.mod === "kat" ? `data-kat="${B.i}"` : ""}>Rövanş</button><button data-is="ev">Haritaya dön</button></div>${hataListe()}</div>`;
  $(".son button").focus({ preventScroll: true }); $(".panel").scrollTop = 0;
}

/* ---------- pencereler ---------- */
const P = $("#pencere");
const pencere = (b, h) => { P.innerHTML = `<div class="dbas"><h2>${b}</h2><button data-is="kapat">Kapat</button></div><div class="dic">${h}</div>`; if (!P.open) P.showModal(); P.scrollTop = 0; };
const deste = () => pencere("Kart desten", `<p>Doğru bildiğin her soru karta dönüşür. Mülakattan önce soruyu oku, sesli cevapla, sonra kartı aç.</p>` + ODALAR.map(o => { const v = o.soru.filter(q => K.kart[q.id]), n = o.soru.length - v.length;
  return `<h3>${o.ad} (${v.length}/${o.soru.length})</h3>${v.map(q => `<details><summary>${metin(q.q)}</summary>${kod(q.c)}<p>${q.a ? `<strong>${metin(q.a[0])}.</strong> ` : ""}${q.s ? q.kod ? kod(q.s.join("\n")) : q.s.map((s, i) => `${i + 1}. ${metin(s)}`).join("<br>") + "<br>" : ""}${q.i ? q.b.map((k, j) => `<strong>${kac(k)}:</strong> ${q.i.filter(x => x[1] === j).map(x => kac(x[0])).join(", ")}`).join("<br>") + "<br>" : ""}${metin(q.e)}</p></details>`).join("")}${n ? `<p class="kapali">${n} kart hâlâ ${o.boss} tarafından saklanıyor.</p>` : ""}`; }).join(""));
const ayar = () => pencere("Ayarlar", `${[["sakin", "Sakin mod: süre ve düşme yok"], ["sessiz", "Sesi kapat"], ["acik", "Bütün odaları aç (mülakatım yakın)"]].map(([k, t]) => `<label><input type="checkbox" id="a-${k}" data-ayar="${k}" ${K[k] ? "checked" : ""}>${t}</label>`).join("")}
<p>Klavye: 1-4 ile cevapla, Enter ile devam et. İlerlemen bu tarayıcıda saklanır.</p><div><button data-is="sil">İlerlemeyi sıfırla</button></div>`);
const ISLER = { deste, ayar, devam, ev: () => { B = null; dur(); ev(); }, kac: () => { B = null; dur(); ev(); }, kapat: () => P.close(), sonsuz: () => basla("sonsuz"), prova: () => basla("prova"), zombi: () => Object.keys(K.zombi).length ? basla("zombi") : ev(),
  sil: () => pencere("Emin misin?", `<p>Kartların, yıldızların ve XP'n silinecek. Geri alınamaz.</p><div class="dizi"><button data-is="silevet">Evet, sıfırla</button><button data-is="ayar">Vazgeç</button></div>`),
  silevet: () => { K = { ...K, xp: 0, para: 60, yildiz: {}, kart: {}, zombi: {}, rekor: 0 }; kaydet(); P.close(); ev(); } };
addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset;
  if (d.kat) basla("kat", +d.kat); else if (d.is) ISLER[d.is](); else if (d.guc) guc(d.guc);
  else if (d.sik) { const ok = d.sik === "0"; if (!ok) b.classList.add("yanlis"); bitir(ok); }
  else if (d.satir) { const ok = +d.satir === B.q.n; if (!ok) b.classList.add("yanlis"); bitir(ok); }
  else if (d.kova) B.at(+d.kova); else if (d.adim) B.adim(b);
});
addEventListener("change", e => { const k = e.target.dataset.ayar; if (k) { K[k] = e.target.checked; kaydet(); if (!B) ev(); } });
addEventListener("keydown", e => { if (!B || P.open || !/^[1-7]$/.test(e.key) || e.ctrlKey || e.metaKey || e.altKey) return; const l = document.querySelectorAll("#oyun [data-sik],#oyun [data-kova],#oyun [data-adim]"), b = l[e.key - 1]; if (b && !b.disabled) b.click(); });
ev();
}
