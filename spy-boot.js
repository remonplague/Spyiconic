/* Spyiconic - avvio (spyiconicprove.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Si carica per primo dal riquadro "in cima": prepara i dati salvati, il tema e l'ingresso riservato
   (il camerino 7 del Seraph Mall: la tenda si apre e dietro c'e' l'ascensore per The Halo). */
(function () {
  /* I dati salvati nel browser prendono il prefisso "spy:", cosi' non si mescolano con quelli
     di altri forum sulle pagine condivise di msg.forumfree.it */
  try {
    var P = /^(wg|al|olf)[-_]/, S = Storage.prototype;
    ['getItem', 'setItem', 'removeItem'].forEach(function (m) {
      var o = S[m];
      S[m] = function (k) {
        var a = [].slice.call(arguments);
        if (typeof k === 'string' && P.test(k)) a[0] = 'spy:' + k;
        return o.apply(this, a);
      };
    });
  } catch (e) {}
  var H = document.documentElement;
  /* segnale per la base di emergenza in "Colori e stili": la grafica completa e' arrivata */
  H.classList.add('olf-skin', 'spy-skin');
  /* tema: Copertura (predefinito, chiaro) o Missione (scuro); il menu e' il telefono a conchiglia in basso a destra */
  H.classList.add('spy-ph');
  /* dentro le app del telefono (Linea aperta, Messaggi) le pagine si vestono da schermo di cellulare */
  try { if (window.self !== window.top && /^spy-phone/.test(window.name)) H.classList.add('spy-in-phone'); } catch (e) {}
  try { if (localStorage.getItem('wg-theme') !== 'dark') H.classList.add('wg-light'); } catch (e) { H.classList.add('wg-light'); }
  /* ingresso riservato: chi non ha un account vede solo il camerino */
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add('al-locked');
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = document.createElement('style');
  var fold = 'repeating-linear-gradient(90deg,#5c0b33 0,#8e1550 9px,#c42a74 17px,#e04d8f 21px,#b01f63 27px,#6d0e3c 36px)';
  css.textContent =
    '#al-gate{display:none}' +
    'html.al-locked body>*:not(#al-gate){display:none!important}' +
    'html.al-locked body{overflow:hidden!important;padding:0!important;background:#0d0912!important}' +
    'html.al-locked body::before,html.al-locked body::after{content:none!important}' +
    'html.al-locked #al-gate{display:block;position:fixed;inset:0;z-index:9;overflow:hidden;background:#0d0912;font-family:Manrope,"Segoe UI",sans-serif;color:#fff4fb}' +
    /* il Seraph Mall di notte, sfocato dietro il camerino */
    '#al-gate .sg-mall{position:absolute;inset:-20px;background:url("https://images.unsplash.com/photo-1765867816130-3e377e871e5f?w=1800&q=60&auto=format&fit=crop") center/cover no-repeat;filter:blur(7px) saturate(1.2) brightness(.42) hue-rotate(-18deg)}' +
    '#al-gate .sg-mall::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 60% 55% at 50% 45%,rgba(255,79,163,.22),transparent 70%),linear-gradient(180deg,rgba(13,9,18,.2),rgba(13,9,18,.85)),repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px)}' +
    /* il camerino: binario cromato, tenda di velluto, insegna */
    '#al-gate .sg-room{position:absolute;left:50%;top:52%;width:min(500px,92vw);height:min(640px,84vh);transform:translate(-50%,-50%);border-radius:14px 14px 4px 4px;background:linear-gradient(180deg,#1a1022,#0f0a15);box-shadow:0 0 0 1px rgba(255,255,255,.14),0 0 0 6px rgba(20,12,26,.9),0 0 0 7px rgba(255,79,163,.35),0 40px 120px rgba(0,0,0,.7),0 0 90px rgba(255,79,163,.18);overflow:hidden}' +
    '#al-gate .sg-sign{position:absolute;left:50%;top:calc(52% - min(320px,42vh) - 42px);transform:translateX(-50%);z-index:5;padding:8px 18px 7px;border-radius:999px;border:1px solid rgba(255,184,222,.6);background:rgba(20,8,18,.75);font:700 10px/1 "Space Mono",monospace;letter-spacing:.28em;text-transform:uppercase;color:#ffd6ec;white-space:nowrap;box-shadow:0 0 18px rgba(255,79,163,.45),inset 0 0 12px rgba(255,79,163,.25)}' +
    '#al-gate .sg-sign b{color:#ff4fa3;text-shadow:0 0 8px #ff4fa3}' +
    '#al-gate.is-open .sg-sign b::before{content:"LIBERO";color:#9cffd9;text-shadow:0 0 8px #43f0b4}' +
    '#al-gate.is-open .sg-sign b span{display:none}' +
    '#al-gate .sg-rail{position:absolute;left:0;right:0;top:0;z-index:4;height:14px;background:linear-gradient(180deg,#fff,#cfc3e3 30%,#7b6c95 55%,#efe8fa 75%,#a596bf);box-shadow:0 3px 8px rgba(0,0,0,.5)}' +
    '#al-gate .sg-cur{position:absolute;top:10px;bottom:0;z-index:3;width:51%;background:' + fold + ';box-shadow:inset 0 -60px 80px rgba(0,0,0,.45),inset 0 30px 40px rgba(0,0,0,.35);transition:transform 1.3s cubic-bezier(.7,.02,.2,1),filter 1.3s}' +
    '#al-gate .sg-cur::before{content:"";position:absolute;left:0;right:0;top:0;height:10px;background:radial-gradient(circle at 9px 5px,#f2ebfa 0 3px,#8b7aa6 4px,transparent 5px) 0 0/18px 10px}' +
    '#al-gate .sg-cur::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,255,255,.07),transparent 30%,rgba(0,0,0,.25));pointer-events:none}' +
    '#al-gate .sg-cur.l{left:0;transform-origin:0 0}' +
    '#al-gate .sg-cur.r{right:0;transform-origin:100% 0}' +
    '#al-gate.is-open .sg-cur.l{transform:scaleX(.16) skewY(1.5deg);filter:brightness(.8)}' +
    '#al-gate.is-open .sg-cur.r{transform:scaleX(.16) skewY(-1.5deg);filter:brightness(.8)}' +
    /* dietro la tenda: lo specchio diventa il terminale di ANGEL */
    '#al-gate .sg-box{position:absolute;inset:14px 0 0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 34px;text-align:center;background:radial-gradient(ellipse 80% 50% at 50% 0,rgba(255,79,163,.16),transparent 70%),linear-gradient(180deg,#140c1b,#0b0710);opacity:.0;transition:opacity .9s ease .6s}' +
    '#al-gate.is-open .sg-box{opacity:1}' +
    '#al-gate .sg-box::before{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:linear-gradient(90deg,transparent,#ff4fa3,transparent);box-shadow:0 0 14px #ff4fa3;animation:sg-scan 3.6s linear infinite;opacity:.8}' +
    '@keyframes sg-scan{0%{top:0}100%{top:100%}}' +
    '#al-gate .sg-k{margin:0 0 14px;font:700 10px/1.4 "Space Mono",monospace;letter-spacing:.32em;text-transform:uppercase;color:#ff9ccc}' +
    '#al-gate .sg-wing{width:76px;height:48px;margin:0 auto 10px;fill:none;stroke:#ffd0e8;stroke-width:1.4;filter:drop-shadow(0 0 8px rgba(255,79,163,.8))}' +
    '#al-gate h1{margin:0;font:900 clamp(40px,9vw,60px)/.95 Unbounded,"Arial Black",sans-serif;letter-spacing:-.02em;transform:skewX(-8deg);background:linear-gradient(180deg,#fff 0%,#f3e9ff 35%,#a593c4 50%,#fff 56%,#ffc4e1 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 0 #7a1446) drop-shadow(0 0 22px rgba(255,79,163,.55))}' +
    '#al-gate .sg-s{margin:14px 0 0;font:italic 400 19px/1.3 "Bodoni Moda",Didot,Georgia,serif;color:#ffd6ec}' +
    '#al-gate p.sg-t{margin:18px auto 24px;max-width:360px;font:400 14.5px/1.6 Manrope,"Segoe UI",sans-serif;color:rgba(255,244,251,.82)}' +
    '#al-gate .sg-act{display:flex;gap:10px;justify-content:center;width:100%}' +
    '#al-gate a.sg-btn{flex:1;max-width:180px;display:inline-block;padding:14px 16px 13px;font:700 11px/1 "Space Mono",monospace;letter-spacing:.2em;text-transform:uppercase;text-decoration:none;border:1px solid rgba(255,184,222,.55);border-radius:999px;color:#fff4fb;background:rgba(255,79,163,.08);transition:box-shadow .25s,transform .25s}' +
    '#al-gate a.sg-btn.is-main{background:linear-gradient(180deg,#ffb3d6,#ff4fa3 45%,#d1206f 55%,#ff7cbc);border-color:#ffd0e8;color:#2a0616;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 6px 20px rgba(255,79,163,.4)}' +
    '#al-gate a.sg-btn:hover{transform:translateY(-1px);box-shadow:0 0 0 3px rgba(255,79,163,.2),0 0 26px rgba(255,79,163,.45)}' +
    '#al-gate small.sg-f{display:block;margin-top:24px;font:400 10px/1.6 "Space Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,244,251,.5)}' +
    '#al-gate .sg-tap{position:absolute;z-index:6;left:50%;bottom:4vh;transform:translateX(-50%);font:italic 400 15px/1 "Bodoni Moda",Georgia,serif;color:rgba(255,214,236,.7);white-space:nowrap;transition:opacity .6s}' +
    '#al-gate.is-open .sg-tap{opacity:0}' +
    '@media (max-width:560px){#al-gate .sg-box{padding:30px 20px}#al-gate .sg-act{flex-direction:column;align-items:center}#al-gate a.sg-btn{width:100%}}' +
    '@media (prefers-reduced-motion:reduce){#al-gate .sg-cur{transition:none}#al-gate .sg-box::before{animation:none}}';
  document.head.appendChild(css);
  var g = document.createElement('div');
  g.id = 'al-gate';
  g.innerHTML = '<div class="sg-mall"></div>' +
    '<div class="sg-sign">Camerino 7 &middot; <b><span>occupato</span></b></div>' +
    '<div class="sg-room"><span class="sg-rail"></span>' +
    '<div class="sg-box"><p class="sg-k">Identificazione richiesta</p>' +
    '<svg class="sg-wing" viewBox="0 0 64 40" aria-hidden="true"><ellipse cx="32" cy="6" rx="10" ry="3"/><path d="M30 30C22 30 9 26 2 11c7 4 13 5 18 5-4-2-7-5-9-9 6 4 12 6 19 7zM34 30c8 0 21-4 28-19-7 4-13 5-18 5 4-2 7-5 9-9-6 4-12 6-19 7zM24 17l8 18 8-18"/></svg>' +
    '<h1>Spyiconic</h1><p class="sg-s">Belle. Brillanti. Sotto copertura.</p>' +
    '<p class="sg-t">Sotto il Seraph Mall c&rsquo;&egrave; un ascensore che scende pi&ugrave; in basso del previsto. Per prenderlo basta un account ForumFree: accedi, oppure registrati, e rispondi alla chiamata di ANGEL.</p>' +
    '<div class="sg-act"><a class="sg-btn is-main" href="/?act=Login">Accedi</a>' +
    '<a class="sg-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1088606">Registrati</a></div>' +
    '<small class="sg-f">gdr play by forum &middot; spy-fi Y2K &middot; Velvet City</small></div>' +
    '<span class="sg-cur l"></span><span class="sg-cur r"></span></div>' +
    '<p class="sg-tap">il camerino 7 non &egrave; mai davvero occupato&hellip;</p>';
  b.appendChild(g);
  function open() { g.classList.add('is-open'); }
  if (RM) open(); else setTimeout(open, 900);
  g.addEventListener('click', open);
})();
