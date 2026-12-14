/* =========================================================
   BAGAGE — GEDEELDE CODE VOOR ALLE EIGEN PAGINA'S IN REVIDD
   Elke pagina laadt dit bestand met één regel onderaan:
   <script src="https://ADRES/bagage-site.js"></script>
   Een wijziging hier geldt meteen voor alle pagina's.
   Inhoud: 1. kader op maat (hoogte, scrollen, kop)  2. site-fix (logo, menu, zoeken, navigatie)
   Versie: 2026-12-14g (gsm: geen blokkerende touchmove meer, vlot scrollen meteen na het laden), 2026-12-14f (haperen bovenaan: aanraking in het kader stopt Revidds 'terug naar boven'), 2026-12-14e (kader meteen op de hoogte van het vorige bezoek: geen haperen bij meteen scrollen na het laden), 2026-12-14d (vlotter scrollen meteen na een paginawissel: minder meten per scrollbeweging), 2026-12-14c (van een lichte pagina naar een donkere: volledig laden, geen donker menu-icoontje meer), 2026-12-14b (menulade op lichte pagina's weer zwart), 2026-12-14 (snelle paginawissel: links tussen eigen pagina's laden niet meer de hele site opnieuw), 2026-12-11b (alles gratis: prijslabels op Home en catalogus worden "Gratis"), 2026-12-11 (Prijzen & FAQ wordt Gratis kijken & FAQ, /pages/gratis-kijken-faq), 2026-12-07d (hero: geen flits van de oude metaregel, meer regelafstand titel), 2026-12-07c (geen flits van een tweede prijsvak in de hero), 2026-12-07b (kaartfoto's 1 % groter tegen randjes in de bronfoto), 2026-12-07 (onderlijn titels ook op de laatste regel zichtbaar), 2026-12-06e (geen zwarte flits bij wissel naar lichte pagina's), 2026-12-06d (shorts op gsm: streamlink en eerste seconden vooraf ophalen), 2026-12-06c (gsm: shorts als laag over de startpagina, terug zonder herladen), 2026-12-06b (gsm: geen zijwaarts vegen, vraag om rechtop te draaien), 2026-12-06 (Home: link Onze prijzen onder Over Bagage), 2026-12-05i (één systeem voor labels en blokken: soort/thema/kader/partner), 2026-12-05h (startpaginamenu alleen op Home: voorkomt Revidd-foutpagina op breed scherm), 2026-12-05g (één oranje: geen donker oranje/rood meer, labels grijs met oranje streepje), 2026-12-05f (Home: inhoud bij Reeksen & dossiers, uitleg bij Shorts), 2026-12-05e (startpaginamenu: aanwijzen/actief en lade zoals Revidd; catalogus zonder thema's; prijs dicht onder titel), 2026-12-05d (één menu: startpagina in Revidd-opmaak, thema dicht onder de titel), 2026-12-05c (titels tot 3 regels, footerlogo, oranje Inloggen, Nederlandse labels voor schermlezers), 2026-12-05b (thema's op kaarten als rustig grijs label i.p.v. gele balk), 2026-12-05 (menu op de startpagina voor gasten, Inloggen → /nl/signin), 2026-12-04d (footer: geen onzichtbare dubbele links meer), 2026-12-04c (Kijklijst verborgen voor gasten), 2026-12-04b (Kijklijst: gast → Inloggen), 2026-12-04 (terugknop tussen eigen pagina's toont weer de juiste pagina; geen terugsprong naar een oude bewaarde plek), 2026-12-02e (terugkeer: geen gespring meer tussen bewaarde plek en bovenaan), 2026-12-02d (titel van een reeks van buitenaf → reekspagina), 2026-12-02c (test: gratis kijken zonder account, Neruda), 2026-12-02b (nieuwsbrief: onthouden + neutrale melding), 2026-12-02 (Inschrijven-links naar Ghost vervangen door e-mailveld), 2026-11-26d (nieuwsbrief zonder uitleg-regel), 2026-11-26c (nieuwsbriefblok compacter), 2026-11-26b (link naar volledige versie op korte versies), 2026-11-26 (tab Korte versies via tag KORT: <id>), 2026-11-25j (?tab= opnieuw kiezen na laden), 2026-11-25i (tab Gerelateerd niet meer per ongeluk verborgen), 2026-11-25h (?tab=duiding opent de tab Duiding), 2026-11-25g (inhoudsiconen rechts van leeftijd), 2026-11-25f (Sign in/Sign up vertaald), 2026-11-25e (nieuwsbrief: e-mail ingevuld als je ingelogd bent), 2026-11-25d (nieuwsbrief in banner onder Delen vanaf 768 px), 2026-11-25c (nieuwsbrief-uitnodiging onder Huren), 2026-11-25b (prijs bij Huren, Duiding verbergen, vertalingen, promotiecode uit link, kop weg bij scrollen), 2026-11-25 (startpagina = /nl), 2026-11-22f (beelden vol op gsm, home gsm: keuzes en reeksen vegen, uitklapmenu overal licht, vegen op iPad liggend, startpagina = /nl/pages/home, eigen onderbalk weg, shorts sneller opwarmen, zwart scherm bij openen shorts)
   ========================================================= */
/* =========================================================
   SLOGAN (november 2026): "Blijf lezen. Blijf kijken. Blijf vragen."
   Zet de oude slogan "Blijf kijken. Blijf vragen." op alle geplakte pagina's om,
   zodat niet elke pagina opnieuw geplakt moet worden.
   ========================================================= */
(() => {
  const OUD = 'Blijf kijken. Blijf vragen.';
  const NIEUW = ['Blijf lezen.', 'Blijf kijken.', 'Blijf vragen.'];
  const run = () => {
    document.querySelectorAll('h1,h2,h3,h4,p,div,span').forEach((el) => {
      if (el.children.length > 3) return;
      if (el.textContent.replace(/\s+/g, '') !== OUD.replace(/\s+/g, '')) return;
      el.innerHTML = el.querySelector('br') ? NIEUW.join('<br>') : NIEUW.join(' ');
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

/* =========================================================
   NIEUWSBRIEF (december 2026): de knop "Inschrijven" op geplakte pagina's
   (Home, Reeksen & dossiers, Over ons, Prijzen & FAQ ...) linkte naar de
   Ghost-site. Hier wordt die link vervangen door een e-mailveld + knop:
   de bezoeker schrijft zich in zonder Bagage te verlaten en krijgt de
   bevestigingsmail van Ghost (label "bron: <pagina>").
   Werkt de inschrijving niet, dan opent het inschrijfvenster van Ghost.
   ========================================================= */
(() => {
  const MEMBERS = 'https://bagage.ghost.io/members/api/';
  const SIGNUP = 'https://bagage.ghost.io/#/portal/signup';
  const isSignupLink = a => /^https:\/\/bagage\.ghost\.io\/?(#\/portal(\/signup)?)?$/.test(a.getAttribute('href') || '') && /inschrijven/i.test(a.textContent);
  const bron = () => {
    let p = '';
    try { p = top.location.pathname; } catch (e) { p = location.pathname; }
    const m = p.match(/\/pages\/([^/?#]+)/);
    return 'bron: ' + (m ? m[1] : 'home');
  };
  /* dezelfde sleutel als het nieuwsbriefblok op de detailpagina's: wie zich daar of hier inschreef, ziet geen formulier meer */
  const KEY = 'bagageNieuwsbrief';
  const opslag = () => { try { return top.localStorage; } catch (e) { try { return localStorage; } catch (err) { return null; } } };
  const isIngeschreven = () => { try { const s = opslag(); return !!s && s.getItem(KEY) === '1'; } catch (e) { return false; } };
  const onthoud = () => { try { const s = opslag(); if (s) s.setItem(KEY, '1'); } catch (e) { /* geen opslag */ } };
  const ingeschrevenBlok = () => {
    const p = document.createElement('p');
    p.className = 'bagage-nb-klaar';
    p.innerHTML = 'Je bent ingeschreven op onze nieuwsbrief. <a target="_blank" rel="noopener">Lees de Bagage-krant <span aria-hidden="true">→</span></a>';
    p.querySelector('a').href = 'https://bagage.ghost.io/';
    return p;
  };
  const css = () => {
    if (document.getElementById('bagage-nb-inline-css')) return;
    const s = document.createElement('style');
    s.id = 'bagage-nb-inline-css';
    s.textContent = '.bagage-nb-inline{display:flex;gap:8px;flex-wrap:wrap;margin:0}' +
      '.bagage-nb-inline input{flex:1 1 220px;min-width:0;min-height:46px;padding:12px 14px;border:1px solid #b9b4aa;border-radius:0;background:#fff;color:#111;font:400 15px/1.4 Arial,Helvetica,sans-serif}' +
      '.bagage-nb-inline input:focus{outline:2px solid #ef6a28;outline-offset:1px}' +
      '.bagage-nb-inline button{border:0;cursor:pointer}.bagage-nb-inline button[disabled]{opacity:.6;cursor:default}' +
      '.bagage-nb-status{margin:12px 0 0 !important;font-size:14px !important}.bagage-nb-status.is-ok{color:#1d6b3a !important}.bagage-nb-status.is-err{color:#1a1a18 !important;font-weight:700}' +
      '.bagage-nb-klaar{margin:0 !important;font-size:15px;line-height:1.5}.bagage-nb-klaar a{display:inline-block;margin-left:4px;padding-bottom:2px;border-bottom:2px solid #ef6a28;font-weight:700;color:inherit;text-decoration:none}.bagage-nb-klaar a:hover{color:#1a1a18}';
    document.head.appendChild(s);
  };
  const vervang = a => {
    css();
    if (isIngeschreven()) { a.replaceWith(ingeschrevenBlok()); return; }
    const form = document.createElement('form');
    form.className = 'bagage-nb-inline';
    form.noValidate = true;
    form.innerHTML = '<input type="email" name="email" autocomplete="email" placeholder="Je e-mailadres" aria-label="Je e-mailadres" required><button type="submit"></button>';
    const btn = form.querySelector('button');
    btn.className = a.className;
    btn.innerHTML = a.innerHTML;
    const status = document.createElement('p');
    status.className = 'bagage-nb-status';
    status.hidden = true;
    const say = (t, c) => { status.textContent = t; status.className = 'bagage-nb-status ' + (c || ''); status.hidden = false; };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say('Vul een geldig e-mailadres in.', 'is-err'); form.email.focus(); return; }
      btn.disabled = true; say('Even geduld…');
      try {
        const token = await fetch(MEMBERS + 'integrity-token/').then(r => r.ok ? r.text() : '');
        const r = await fetch(MEMBERS + 'send-magic-link/', { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ email, emailType:'signup', integrityToken:token, labels:[bron()], newsletters:[{ name:'Bagage' }] }) });
        if (!r.ok) throw new Error('Ghost ' + r.status);
        onthoud();
        form.remove();
        /* neutraal: Ghost stuurt een bevestigingslink (nieuw) of een aanmeldlink (al ingeschreven) */
        say('Check je mail: je krijgt een link om je inschrijving te bevestigen of om aan te melden.', 'is-ok');
      } catch (err) {
        console.warn('Nieuwsbrief', err);
        say('Dat lukte niet. Probeer het opnieuw, of schrijf je in via bagage.ghost.io.', 'is-err');
        window.open(SIGNUP, '_blank', 'noopener');
      } finally { btn.disabled = false; }
    });
    a.replaceWith(form);
    form.after(status);
  };
  const run = () => document.querySelectorAll('a[href^="https://bagage.ghost.io"]').forEach(a => { if (isSignupLink(a)) vervang(a); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 1500);
})();

/* =========================================================
   KADER OP MAAT (Revidd, sinds oktober 2026)
   Revidd laadt deze pagina in een iframe met een vaste hoogte en
   eigen opvulling, en de Revidd-pagina scrolt in een eigen blok.
   Chrome geeft scrollen boven het kader niet door aan dat blok.
   Dit script:
   - maakt het kader even hoog als de inhoud en haalt de extra marges weg
   - stuurt muiswiel, trackpad en toetsen (pijlen, spatie, Page Up/Down,
     Home/End) door naar de Revidd-pagina
   - laat ankerlinks en 'scroll naar' (scrollIntoView) de Revidd-pagina
     scrollen, met de sectie net onder de Revidd-kop
   - maakt de kop donker zodra er gescrold is
   ========================================================= */
(() => {
  const frame = window.frameElement;
  if (!frame) return;
  /* Schermvullende pagina's (Shorts) regelen hun kader zelf */
  if (document.getElementById('bagage-shorts') || document.querySelector('[data-bagage-eigen-kader]')) return;
  const host = window.parent;
  const hdoc = host.document;

  /* Marges en maximale breedte van Revidd rond het kader weg (hun klassen gebruiken !important).
     Revidd zet het kader in een blok van max. 1280 px breed (max-w-screen-lg mx-auto) en bouwt dat blok
     soms opnieuw op; daarom bij elke wijziging opnieuw volle breedte zetten. */
  document.body.style.setProperty('padding', '0', 'important');
  const FULL = { 'padding-left':'0', 'padding-right':'0', 'max-width':'none', 'width':'100%', 'margin-left':'0', 'margin-right':'0', 'padding-top':'0' };
  let wrapMo = null, wrapEl = null;
  const fullWidth = () => {
    const wrap = frame.parentElement;
    if (!wrap) return;
    Object.entries(FULL).forEach(([k, v]) => {
      if (wrap.style.getPropertyValue(k) !== v || wrap.style.getPropertyPriority(k) !== 'important') wrap.style.setProperty(k, v, 'important');
    });
    if (wrap !== wrapEl) {
      if (wrapMo) wrapMo.disconnect();
      wrapEl = wrap;
      wrapMo = new MutationObserver(fullWidth);
      wrapMo.observe(wrap, { attributes: true, attributeFilter: ['style', 'class'] });
    }
  };
  fullWidth();

  /* Hoogte van het kader = hoogte van de inhoud.
     html/body krijgen hun natuurlijke hoogte, zodat we kunnen meten zonder het kader
     eerst in te klappen (dat liet de Revidd-pagina verspringen). */
  ['html', 'body'].forEach(sel => {
    const el = document.querySelector(sel);
    el.style.setProperty('height', 'auto', 'important');
    el.style.setProperty('min-height', '0', 'important');
    el.style.setProperty('overflow', 'hidden', 'important');
  });
  document.body.style.setProperty('margin', '0', 'important');
  /* MEETEEN DE JUISTE HOOGTE (december 2026). Het kader begint één scherm hoog en groeit pas in stappen tot de echte
     hoogte terwijl de pagina opbouwt. Scrollde je op de gsm meteen na het laden, dan botste je op dat tijdelijke einde
     of stopte de veegbeweging bij elke hoogtewijziging (haperen bovenaan). Daarom onthouden we de hoogte van het vorige
     bezoek (per pagina en schermbreedte) en houden we het kader de eerste 4 s minstens zo hoog. */
  const HKEY = 'bagageKaderH:' + host.location.pathname.replace(/\/+$/, '') + ':' + Math.round(host.innerWidth / 20) * 20;
  const hStore = (() => { try { return host.localStorage; } catch (e) { return null; } })();
  let vorigeH = 0;
  try { vorigeH = +(hStore && hStore.getItem(HKEY)) || 0; } catch (e) { /* geen opslag */ }
  if (vorigeH > 0 && !window.__bagageMinH) {
    window.__bagageMinH = vorigeH;
    setTimeout(() => { if (window.__bagageMinH === vorigeH) { window.__bagageMinH = 0; queueFit(); } }, 4000);
  }
  const bewaarH = () => {
    const h = Math.ceil(document.body.getBoundingClientRect().height);
    try { if (h > 200 && hStore) hStore.setItem(HKEY, String(h)); } catch (e) { /* geen opslag */ }
  };
  let fitFrame = 0;
  const fit = () => {
    if (!frame.isConnected) return;
    fullWidth();
    const h = Math.max(Math.ceil(document.body.getBoundingClientRect().height), window.__bagageMinH || 0);
    if (!h) return;
    const px = h + 'px';
    if (frame.style.height !== px) frame.style.setProperty('height', px, 'important');
    if (frame.style.minHeight !== px) frame.style.setProperty('min-height', px, 'important');
    if (frame.style.maxHeight !== px) frame.style.setProperty('max-height', px, 'important');
  };
  const queueFit = () => { cancelAnimationFrame(fitFrame); fitFrame = requestAnimationFrame(fit); };
  const ro = new ResizeObserver(queueFit);
  ro.observe(document.body);
  ro.observe(frame);                            // breedte van het kader verandert (Revidd bouwt de pagina op)
  /* Revidd zet na het wisselen van pagina soms zelf een hoogte op het kader: meteen corrigeren */
  const mo = new MutationObserver(queueFit);
  mo.observe(frame, { attributes: true, attributeFilter: ['style', 'height', 'class'] });
  window.addEventListener('load', queueFit);
  host.addEventListener('resize', queueFit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueFit);
  document.querySelectorAll('img').forEach(img => { if (!img.complete) img.addEventListener('load', queueFit, { once: true }); });
  [100, 500, 1500, 3000, 6000].forEach(t => setTimeout(queueFit, t));
  [4500, 8000].forEach(t => setTimeout(bewaarH, t));
  window.addEventListener('pagehide', bewaarH);
  window.addEventListener('pagehide', () => {
    ro.disconnect();
    if (wrapMo) wrapMo.disconnect();
    mo.disconnect();
    host.removeEventListener('resize', queueFit);
  });
  fit();

  /* Het blok waarin de Revidd-pagina scrolt (of het venster zelf).
     Revidd zet dat blok soms op overflow:hidden; via het script scrollt het dan toch. */
  /* Zoeken kost veel (stijl en hoogte van elk bovenliggend blok) en dwingt de browser tijdens het opbouwen van de
     pagina telkens alles opnieuw te berekenen: bij scrollen in de eerste seconde gaf dat schokken. Daarom onthouden
     we het resultaat en zoeken we hooguit om de 400 ms opnieuw (december 2026). */
  let scCache, scTijd = -1e9;
  const zoekScroller = () => {
    for (let el = frame.parentElement; el && el !== hdoc.body; el = el.parentElement) {
      const oy = host.getComputedStyle(el).overflowY;
      if (oy !== 'visible' && oy !== 'clip' && el.scrollHeight > el.clientHeight + 1) return el;
    }
    return null;
  };
  const scroller = () => {
    const nu = performance.now();
    if (nu - scTijd > 400 || (scCache && !scCache.isConnected)) { scCache = zoekScroller(); scTijd = nu; }
    return scCache;
  };
  const target = () => scroller() || hdoc.scrollingElement || hdoc.documentElement;
  const scrollPos = () => target().scrollTop;
  const viewHeight = () => { const s = scroller(); return s ? s.clientHeight : host.innerHeight; };
  let kopCache = null;
  const header = () => {
    if (kopCache && kopCache.isConnected) return kopCache;
    const logo = hdoc.querySelector('img[alt="NavLogo"]');
    kopCache = logo && logo.closest('.fixed');
    return kopCache;
  };
  const headerBottom = () => { const h = header(); return h ? Math.max(0, h.getBoundingClientRect().bottom) : 0; };
  window.bagageHeaderBottom = headerBottom;
  window.bagageTopOnPage = el => el.getBoundingClientRect().top + frame.getBoundingClientRect().top;

  /* Scrolt een element in het kader zelf (bv. de lezer van Achtergrond)? Dan niet doorsturen. */
  const ownScroller = (node, dy) => {
    for (let el = node && node.nodeType === 1 ? node : node && node.parentElement;
         el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      const oy = getComputedStyle(el).overflowY;
      if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 1) {
        const atTop = el.scrollTop <= 0, atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
        if (dy === 0 || (dy < 0 && !atTop) || (dy > 0 && !atEnd)) return el;
        if (getComputedStyle(el).overscrollBehaviorY === 'contain') return el;
      }
    }
    return null;
  };

  /* Muiswiel en trackpad: verticaal scrollen gaat naar de Revidd-pagina.
     Horizontaal (bv. vegen door een posterrij) blijft in het kader. */
  document.addEventListener('wheel', e => {
    if (e.ctrlKey) return;                      // knijpen om te zoomen
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    if (ownScroller(e.target, e.deltaY)) return;
    const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? viewHeight() : 1;
    e.preventDefault();
    target().scrollTop += e.deltaY * unit;
  }, { passive: false });

  /* Aanraken (iPad liggend, tablets, computers met aanraakscherm): in de computerweergave scrolt Revidd
     in een eigen blok en Safari geeft vegen boven het kader daar niet aan door. Dan schuiven we zelf,
     met uitlopen na het loslaten. Scrolt het venster zelf (gsm, iPad staand), dan blijft alles zoals het was. */
  let tY = 0, tX = 0, tDir = '', tEl = null, tLast = 0, tVel = 0, tAnim = 0;
  const stopGlide = () => { if (tAnim) cancelAnimationFrame(tAnim); tAnim = 0; };
  document.addEventListener('touchstart', e => {
    stopGlide();
    if (e.touches.length !== 1) { tEl = null; return; }
    tEl = scroller();                                   // null = het venster scrolt zelf: niets doen
    tY = e.touches[0].clientY; tX = e.touches[0].clientX; tDir = ''; tVel = 0; tLast = e.timeStamp;
  }, { passive: true });
  const onTouchMove = e => {
    if (!tEl || e.touches.length !== 1) return;
    const y = e.touches[0].clientY, x = e.touches[0].clientX;
    const dy = tY - y, dx = tX - x;
    if (!tDir) {
      if (Math.abs(dy) < 4 && Math.abs(dx) < 4) return;
      tDir = Math.abs(dy) > Math.abs(dx) ? 'v' : 'h';   // horizontaal (posterrijen) blijft gewoon
      if (tDir === 'v' && ownScroller(e.target, dy)) tDir = 'eigen';
    }
    if (tDir !== 'v') return;
    e.preventDefault();
    tEl.scrollTop += dy;
    const dt = Math.max(1, e.timeStamp - tLast);
    tVel = 0.8 * (dy / dt) + 0.2 * tVel;                // px per ms
    tY = y; tX = x; tLast = e.timeStamp;
  };
  /* HAPEREN OP DE GSM (december 2026): een touchmove-luisteraar die mag tegenhouden (passive: false) laat Safari bij
     elke vingerbeweging wachten tot de pagina klaar is met rekenen. In de eerste seconde, terwijl de pagina opbouwt,
     haperde het scrollen daardoor. Daarom staat hij alleen aan als Revidd echt in een eigen blok scrolt (computer-
     weergave op iPad of aanraakscherm); op de gsm scrolt het venster zelf en blijft hij uit. */
  let tmAan = false;
  const zetTouchMove = () => {
    const nodig = !!scroller();
    if (nodig === tmAan) return;
    tmAan = nodig;
    if (nodig) document.addEventListener('touchmove', onTouchMove, { passive: false });
    else document.removeEventListener('touchmove', onTouchMove, { passive: false });
  };
  setTimeout(zetTouchMove, 0);
  window.addEventListener('load', zetTouchMove);
  host.addEventListener('resize', zetTouchMove);
  [1600, 3000].forEach(t => setTimeout(zetTouchMove, t));
  window.addEventListener('pagehide', () => host.removeEventListener('resize', zetTouchMove));
  document.addEventListener('touchend', e => {
    if (!tEl || tDir !== 'v') return;
    if (e.timeStamp - tLast > 100) tVel = 0;            // eerst stilgehouden: geen uitloop
    const el = tEl;
    let v = tVel, prev = performance.now();
    const step = now => {
      const dt = now - prev; prev = now;
      el.scrollTop += v * dt;
      v *= Math.pow(0.95, dt / 16);
      tAnim = Math.abs(v) > 0.02 ? requestAnimationFrame(step) : 0;
    };
    if (Math.abs(v) > 0.05) tAnim = requestAnimationFrame(step);
  }, { passive: true });
  document.addEventListener('touchcancel', () => { tEl = null; }, { passive: true });

  /* Toetsenbord, zolang de focus in het kader staat */
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target;
    if (t.closest && t.closest('input, textarea, select, [contenteditable]')) return;
    const page = viewHeight() - headerBottom() - 40;
    const steps = {
      ArrowDown: 40, ArrowUp: -40, PageDown: page, PageUp: -page,
      ' ': e.shiftKey ? -page : page
    };
    if (e.key === ' ' && t.closest && t.closest('button, a')) return;
    if (ownScroller(t, 0) || document.querySelector('[aria-modal="true"]:not([hidden])')) return;
    const s = target();
    if (e.key === 'Home') { e.preventDefault(); s.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (e.key === 'End') { e.preventDefault(); s.scrollTo({ top: s.scrollHeight, behavior: 'smooth' }); return; }
    if (!(e.key in steps)) return;
    e.preventDefault();
    s.scrollBy({ top: steps[e.key], behavior: 'smooth' });
  });

  /* scrollIntoView binnen het kader: de Revidd-pagina naar de plek scrollen */
  Element.prototype.scrollIntoView = function (opt) {
    const smooth = !(opt && typeof opt === 'object' && opt.behavior === 'auto') &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = this;
    const dest = () => Math.max(0, scrollPos() + window.bagageTopOnPage(el) - headerBottom() - 16);
    const s = target();
    s.scrollTo({ top: dest(), behavior: smooth ? 'smooth' : 'auto' });
    /* Zacht scrollen wordt soms afgebroken: door Revidd (na het wisselen van pagina) of doordat het kader
       intussen korter wordt (bv. na 'Alles bekijken' onderaan de catalogus). Dan bleef je onder de inhoud
       op een zwart vlak staan. Daarom nadien controleren en zo nodig meteen naar de juiste plek springen. */
    const check = () => { const t = dest(); if (Math.abs(target().scrollTop - t) > 4) target().scrollTop = t; };
    (smooth ? [650, 1300] : [120, 600]).forEach(ms => setTimeout(check, ms));
  };

  /* Vensters over de pagina (bv. de lezer van Achtergrond) staan 'fixed' in het kader.
     Het kader is nu zo hoog als de hele pagina, dus we zetten ze op het zichtbare stuk. */
  const placeDialogs = () => {
    document.querySelectorAll('[role="dialog"]').forEach(d => {
      if (d.hidden || getComputedStyle(d).position !== 'fixed') return;
      const top = Math.max(0, headerBottom() - frame.getBoundingClientRect().top);
      d.style.setProperty('top', top + 'px', 'important');
      d.style.setProperty('bottom', 'auto', 'important');
      d.style.setProperty('height', Math.max(200, host.innerHeight - headerBottom()) + 'px', 'important');
    });
  };
  new MutationObserver(placeDialogs).observe(document.body,
    { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden'] });
  host.addEventListener('resize', placeDialogs);

  /* Kop donker zodra er gescrold is (de stijl hiervoor zet elke pagina zelf) */
  const solid = () => {
    placeDialogs();
    const h = header();
    if (!h) return;
    h.classList.add('bagage-head');
    h.classList.toggle('bagage-head-solid', scrollPos() > 10);
  };
  let bound = null, solidRaf = 0;
  const solidOpBeeld = () => { if (!solidRaf) solidRaf = requestAnimationFrame(() => { solidRaf = 0; solid(); }); };
  const bind = () => {
    const s = scroller() || host;
    if (s === bound) return;
    if (bound) bound.removeEventListener('scroll', solidOpBeeld);
    s.addEventListener('scroll', solidOpBeeld, { passive: true });
    bound = s;
    solid();
  };
  bind();
  window.addEventListener('load', bind);
  setTimeout(bind, 1600);
  setTimeout(bind, 3000);
  window.addEventListener('pagehide', () => { if (bound) bound.removeEventListener('scroll', solidOpBeeld); });

  /* Terugkeer naar dezelfde plek (bv. het Shorts-blok op de startpagina na de terugpijl op de Shorts-pagina).
     Bij een klik op een link of short bewaren we de scrollpositie; de startpagina leest die bij terugkeer
     (window.__bagageRestoreY) en wij houden ze nog even vast tot de pagina volledig opgebouwd is. */
  const POS_KEY = 'bagageHomeScroll', BACK_KEY = 'bagageShortBack';
  const store = (() => { try { return host.sessionStorage; } catch (e) { return null; } })();
  try {
    if (!hdoc.getElementById('bagage-back-watch')) {
      const sc = hdoc.createElement('script');
      sc.id = 'bagage-back-watch';
      sc.textContent = "window.addEventListener('popstate',function(){try{sessionStorage.setItem('" + BACK_KEY + "',String(Date.now()))}catch(e){}});";
      hdoc.head.appendChild(sc);
    }
  } catch (e) {}
  const savePos = () => {
    try { store && store.setItem(POS_KEY, JSON.stringify({ y: Math.round(scrollPos()), h: Math.round(frame.getBoundingClientRect().height), t: Date.now(), path: host.location.pathname })); } catch (e) {}
  };
  document.addEventListener('click', e => {
    if (e.target.closest && e.target.closest('a[href], .short, [role="link"]')) savePos();
  }, true);
  /* Gsm (vooral iPhone): bij terugkeer naar de startpagina werden de shortskaarten soms half getekend
     (foto kleiner bovenaan, zwart vlak eronder). Het kader verandert dan nog van hoogte en scrollpositie
     terwijl de beelden laden. Daarom de beelden opnieuw laten tekenen zodra ze geladen zijn en nadat
     de pagina op haar plek staat. */
  const repaintMedia = () => requestAnimationFrame(() => {
    document.querySelectorAll('.short img, .short video').forEach(m => { m.style.display = 'none'; void m.offsetHeight; m.style.display = ''; });
  });
  window.__bagageRepaintMedia = repaintMedia;
  /* geladen beelden van shortskaarten (load-events borrelen niet op, wel te vangen in de capture-fase) */
  document.addEventListener('load', e => { if (e.target.matches && e.target.matches('.short img')) repaintMedia(); }, true);
  [400, 1200, 3200, 4500].forEach(t => setTimeout(() => { if (document.querySelector('.short')) repaintMedia(); }, t));
  const onShow = () => { if (frame.isConnected && document.querySelector('.short')) repaintMedia(); };
  host.addEventListener('pageshow', onShow);
  window.addEventListener('pagehide', () => host.removeEventListener('pageshow', onShow));
  (() => {
    const y = window.__bagageRestoreY;
    if (!y) return;
    let userMoved = false;
    const release = () => { window.__bagageMinH = 0; if (window.__bagageRelease) window.__bagageRelease(); queueFit(); setTimeout(repaintMedia, 120); };
    const stop = () => { userMoved = true; release(); };
    ['wheel', 'touchstart', 'keydown'].forEach(ev => { document.addEventListener(ev, stop, { once: true, passive: true }); host.addEventListener(ev, stop, { once: true, passive: true }); });
    const t0 = Date.now();
    const tick = () => {
      if (userMoved || !frame.isConnected) return;
      const s = target();
      if (s.scrollHeight - s.clientHeight >= y - 5 && Math.abs(s.scrollTop - y) > 4) s.scrollTop = y;
      if (Date.now() - t0 < 3000) setTimeout(tick, 50); else release();
    };
    tick();
  })();
})();
/* Bagage site-fix (bron: bron/home_met_commentaar.html) */
(() => {
let top;
try { top = window.parent && window.parent !== window ? window.parent : window; top.document; } catch { return; }
const doc = top.document;
function topFix() {
if (window.__bagageSiteFix) return;
window.__bagageSiteFix = 1;
const st = document.createElement('style');
st.id = 'bagage-site-fix';
const bar = 'div.fixed.bottom-0.left-0.w-full.shadow-md';
st.textContent =
'.MuiDrawer-paper div.cursor-pointer:has(> p.rd-menu__item:empty){display:none!important}' +
bar + '{padding-bottom:calc(6px + env(safe-area-inset-bottom,0px))!important;background:rgba(9,12,13,.97)!important;color:#f4f1e9!important}' +
bar + ' img{filter:brightness(0) invert(1) drop-shadow(0 0 0 #fff) drop-shadow(0 0 0 #fff) drop-shadow(0 0 0 #fff)!important;opacity:1!important}' +
bar + ' span{color:#f4f1e9!important}' +
'div.max-w-screen-lg:has(> iframe.w-full.block){padding-left:0!important;padding-right:0!important;max-width:none!important;width:100%!important;margin-left:0!important;margin-right:0!important}' +
'div.pt-80.max-w-screen-lg:has(> iframe.w-full.block){padding-top:0!important}' +
'div.max-w-screen-lg > iframe.w-full.block{min-height:calc(100vh - 60px)}' +
'html.bagage-search-light body,html.bagage-search-light .bg-bodyBg:not(.MuiDrawer-root *):not(.MuiModal-root *){background:#f7f4ee!important}' +
'html.bagage-search-light .page-transition,html.bagage-search-light .page-transition .text-mainText{color:#1a1a18!important}' +
'html.bagage-search-light .page-transition .border-mainText{border-color:#1a1a18!important}' +
'html.bagage-search-light div.fixed:has(img[alt=\"NavLogo\"]){background-color:#f7f4ee!important;background-image:none!important;border-bottom:1px solid #ddd6c8}' +
'html.bagage-search-light div.fixed:has(img[alt=\"NavLogo\"]) [class]{color:#1a1a18!important;border-color:rgba(26,26,24,.55)!important}' +
'html.bagage-search-light div.fixed:has(img[alt=\"NavLogo\"]) div.bg-headerBg{background-color:#f7f4ee!important}' +
'html.bagage-search-light div.fixed:has(img[alt=\"NavLogo\"]) input::placeholder{color:#55534f!important}' +
'html.bagage-search-light div.fixed:has(img[alt=\"NavLogo\"]) img,html.bagage-search-light div.fixed:has(img[alt=\"NavLogo\"]) svg{filter:invert(1)}' +
'html.bagage-search-light div.fixed:has(img[alt=\"NavLogo\"]) .MuiIconButton-root svg{filter:none!important;color:#1a1a18!important;fill:#1a1a18!important}' +
'html.bagage-search-light footer,html.bagage-search-light footer *{background:#f7f4ee!important;color:#55534f!important;border-color:#ddd6c8!important}' +
'html.bagage-search-light footer img,html.bagage-search-light footer svg{filter:invert(1)}' +
'html.bagage-search-light #bagage-page-hits{color:#1a1a18!important}' +
'html.bagage-search-light #bagage-page-hits a{color:#1a1a18!important;background:#fff!important;border-color:#ddd6c8!important;border-left-color:#ef6a28!important}' +
/* Ondertitels in de Revidd-speler (Video.js): geen achtergrond, alleen lichte schaduw */
'.video-js .vjs-text-track-display .vjs-text-track-cue>div{background:transparent!important;background-color:transparent!important;color:#fff!important;text-shadow:0 1px 2px rgba(0,0,0,.9),0 0 3px rgba(0,0,0,.7)}' +
/* Duiding (Ghost-artikel bij een titel): sluitknop in Bagage-oranje, tab 'Nieuwsbrief' heet 'Duiding' */
'button[aria-label="Close article"]{background:#ef6a28!important;color:#fff!important}' +
/* Onderbalk van Revidd op gsm (Home, Zoeken, Profiel) weg: overbodig en leidde naar de oude startpagina */
'div.fixed.bottom-0.left-0.w-full.shadow-md:has(img[alt="Home"]),#bagage-bottombar{display:none!important}' +
/* Vergrootglas rechtsboven op gsm alleen op Catalogus, Reeksen & dossiers en Zoeken  */
'@media(max-width:820px){html.bagage-geen-zoek div.fixed:has(img[alt="NavLogo"]) *:has(> img[alt="searchIcon"]),html.bagage-geen-zoek div.fixed:has(img[alt="NavLogo"]) img[alt="searchIcon"]{visibility:hidden!important;pointer-events:none!important}}' +
'[data-bagage-duiding]{font-size:0!important}[data-bagage-duiding]::after{content:"Duiding";font-size:16px}[data-bagage-lees]{font-size:0!important}[data-bagage-lees]::after{content:"Lees meer →";font-size:11px}' +
'[data-bagage-foot=privacy],[data-bagage-foot=voorwaarden]{font-size:0!important}[data-bagage-foot=privacy]::after{content:"Privacybeleid";font-size:14px}[data-bagage-foot=voorwaarden]::after{content:"Gebruiksvoorwaarden";font-size:14px}[data-bagage-foot=weg]{display:none!important}' +
'footer:has([data-bagage-footlinks]) a:has([data-bagage-foot]),footer:has([data-bagage-footlinks]) a[data-bagage-foot]{display:none!important}' +
/* Uitklapmenu onder het rasterpictogram (overige menu-items, naast Kijklijst): op elke pagina een bleke
   achtergrond met donkere tekst en oranje bij hover. Stond eerder alleen in de code van Prijzen & FAQ,
   daarom was het menu op andere pagina's soms zwart met onleesbare items. */
'div.fixed:has(img[alt="NavLogo"]) [class*="absolute"]:has(a,p,li),.MuiPopover-paper,.MuiMenu-paper,.MuiMenu-list{background-color:#f7f4ee!important;background-image:none!important;border:1px solid #ddd6c8!important;box-shadow:0 8px 24px rgba(26,26,24,.12)!important}' +
'div.fixed:has(img[alt="NavLogo"]) [class*="absolute"]:has(a,p,li) *,.MuiPopover-paper *,.MuiMenu-paper *{background-color:transparent!important;color:#1a1a18!important}' +
'div.fixed:has(img[alt="NavLogo"]) [class*="absolute"]:has(a,p,li) a:hover,div.fixed:has(img[alt="NavLogo"]) [class*="absolute"]:has(a,p,li) [class*="cursor-pointer"]:hover,.MuiMenuItem-root:hover{background-color:#ef6a28!important;color:#111!important}' +
/* Shorts-pagina: meteen zwart scherm over de Revidd-kop en de vorige pagina, tot het schermvullende shortskader er staat */
'html.bagage-shorts-open:not(:has(iframe[style*="2147483000"])) body::after{content:"";position:fixed;inset:0;background:#000;z-index:2147482999}' +
'html.bagage-shorts-open div.fixed:has(img[alt="NavLogo"]){visibility:hidden!important}' +
'[data-bagage-footlinks]{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 20px;margin:14px 0 10px;font-size:13px}[data-bagage-footlinks] a{color:inherit;text-decoration:none}[data-bagage-footlinks] a:hover{color:inherit!important;text-decoration:underline;text-decoration-color:#ef6a28;text-decoration-thickness:2px;text-underline-offset:.22em}';
document.head.append(st);
const lang = () => (location.pathname.split('/')[1] || 'nl').replace(/^en$/, 'nl');
/* Startpagina = /nl (Revidd, 25/11/2026: logo's linken naar /nl, /nl/home stuurt door naar /nl).
   Oude adressen /nl/home en /nl/pages/home gaan naar /nl. */
const homeUrl = () => '/' + lang();
const isOldHome = p => /^\/(en|nl)\/(home|pages\/home)\/?$/.test(p);
window.__bagageGo = (url, replace) => {
try { const r = window.next && window.next.router; const f = r && (replace ? r.replace : r.push); if (typeof f === 'function') { f.call(r, url); window.__bagageSpa = 1; return true; } } catch (e) {}
return false;
};
const goHome = replace => { if (!window.__bagageGo(homeUrl(), replace)) { if (replace) location.replace(homeUrl()); else location.href = homeUrl(); } };
/* SHORTS ALS LAAG OP DE STARTPAGINA (gsm, december 2026). Vroeger opende een short de Shorts-pagina: de startpagina
   werd verlaten en bij terugkeer opnieuw opgebouwd (zwart scherm, verspringen). Nu legt een tik op een short (of op
   "Alle shorts bekijken") de Shorts-pagina als schermvullende laag over de startpagina, die eronder blijft staan.
   Sluiten (kruis, terugpijl, terugveeg van de gsm) haalt de laag weg: je staat meteen terug op dezelfde plek.
   De laag gebruikt templates/shorts.html uit deze repo (zelfde code als de Revidd-pagina /nl/pages/shorts). */
const SHORTS_SRC = 'https://markmommaerts.github.io/bagage-site/templates/shorts.html';
let shortsHtml = null;
const haalShorts = () => shortsHtml || (shortsHtml = fetch(SHORTS_SRC, { cache: 'no-cache' }).then(r => r.ok ? r.text() : Promise.reject(new Error(r.status))).catch(err => { shortsHtml = null; throw err; }));
let laag = null;
const sluitLaag = () => {
if (!laag) return;
laag.remove(); laag = null;
document.documentElement.classList.remove('bagage-shorts-open');
document.documentElement.style.removeProperty('overflow'); document.body.style.removeProperty('overflow');
};
const openLaag = url => {
let u;
try { u = new URL(url, location.href); } catch (e) { return false; }
if (laag || !/\/pages\/shorts\/?$/.test(u.pathname) || !/^\/[a-z]{2}\/?$/.test(location.pathname) || innerWidth > 820) return false;
laag = document.createElement('iframe');
laag.id = 'bagage-shorts-laag';
laag.title = 'Shorts';
laag.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
laag.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;border:0;margin:0;z-index:2147483000;background:#000';
document.body.append(laag);
document.documentElement.classList.add('bagage-shorts-open');
/* een stap in de geschiedenis, zodat terugvegen de laag sluit (en niet de startpagina verlaat) */
history.pushState({ bagageShortsLaag: 1 }, '');
const s = u.searchParams.get('s');
/* de Shorts-pagina begint bij de short die in bagageShortsCurrent staat (zonder ?s=: bij de eerste) */
try { if (s) sessionStorage.setItem('bagageShortsCurrent', s); else sessionStorage.removeItem('bagageShortsCurrent'); } catch (e) { /* geen opslag */ }
haalShorts().then(html => {
if (!laag) return;
laag.srcdoc = '<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body style="margin:0;background:#000">' + html + '</body></html>';
}).catch(() => { sluitLaag(); location.href = u.href; });
return true;
};
/* terug (kruis van de Shorts-pagina roept history.back() aan, of de terugveeg van de gsm): laag weg, Revidd merkt niets */
addEventListener('popstate', e => { if (laag) { e.stopImmediatePropagation(); sluitLaag(); } }, true);
window.__bagageSluitShorts = () => { if (laag) history.back(); };
{
const goOrig = window.__bagageGo;
window.__bagageGo = (url, replace) => (!replace && openLaag(url)) || goOrig(url, replace);
}
/* Shorts sneller starten: verbindingen met Revidd en het videonetwerk alvast openen en hls.js (Android, desktop)
   in de cache zetten zodra een link naar de Shorts-pagina in beeld komt of aangeraakt wordt. */
/* De eerste keer start een short trager: het videonetwerk heeft hem dan nog niet dichtbij klaarstaan, en elke short
   vraagt eerst twee keer iets aan Revidd. Daarom op de startpagina (gsm) meteen de streamlink en de eerste seconden
   (beste kwaliteit) van de eerste shorts ophalen. De Shorts-laag neemt de streamlinks over via __bagageShortsVooraf
   (zelfde manier als vanaf een reekspagina) en speelt de eerste seconden uit de cache. */
const warmShortsVooraf = html => {
if (window.__bagageVoorafWarm || innerWidth > 820 || !/^\/[a-z]{2}\/?$/.test(location.pathname)) return;
window.__bagageVoorafWarm = 1;
const uids = [...new Set([...String(html).matchAll(/uid:'(\d+)'/g)].map(m => m[1]))].slice(0, 5);
const vooraf = window.__bagageShortsVooraf = window.__bagageShortsVooraf || {};
uids.reduce((keten, uid) => keten.then(() => {
let x = vooraf[uid];
if (!x || Date.now() - (x.tijd || 0) > 25 * 60 * 1000) {
const info = fetch('https://api.revidd.com/media/v1/org/public/video/' + encodeURIComponent(uid)).then(r => { if (!r.ok) throw new Error('info'); return r.json(); });
x = vooraf[uid] = { info, tijd: Date.now() };
x.info.catch(() => {});
}
if (!x.url) { x.url = x.info.then(j => fetch(j.deliveryUrl)).then(r => r.text()).then(t => JSON.parse(atob(t)).url); x.url.catch(() => { delete x.url; }); }
return x.url.then(url => fetch(url).then(r => r.text()).then(master => {
const basis = url.replace(/[^/]*$/, '').replace(/\?.*$/, '');
let best = null, bw = -1;
master.replace(/#EXT-X-STREAM-INF:([^\n]*)\n([^\n#]+)/g, (m, attr, uri) => { const b = +((/BANDWIDTH=(\d+)/.exec(attr) || [])[1] || 0); if (b > bw) { bw = b; best = uri.trim(); } return m; });
const audio = (/TYPE=AUDIO[^\n]*URI="([^"]+)"/.exec(master) || [])[1];
const vooraan = lijst => Promise.all(lijst.filter(Boolean).map(pl => fetch(basis + pl).then(r => r.text()).then(t => {
const map = (/#EXT-X-MAP:URI="([^"]+)"/.exec(t) || [])[1];
const eerste = (t.match(/^[^#\s][^\n]*$/m) || [])[0];
const dir = (basis + pl).replace(/[^/]*$/, '');
return Promise.all([map, eerste].filter(Boolean).map(f => fetch(dir + f.trim()).then(r => r.arrayBuffer())));
})));
return vooraan([best, audio]);
}));
}).catch(() => {}), Promise.resolve());
};
window.__bagageWarmShorts = () => {
if (window.__bagageWarm) return; window.__bagageWarm = 1;
try { haalShorts().then(html => warmShortsVooraf(html)).catch(() => {}); } catch (e) { /* later */ }
const add = (rel, href, as) => { const l = document.createElement('link'); l.rel = rel; l.href = href; if (as) l.as = as; if (rel === 'preconnect') l.crossOrigin = 'anonymous'; document.head.append(l); };
['https://api.revidd.com', 'https://bagage.api1.revidd.video', 'https://1612954996.rsc.cdn77.org', 'https://1577787583.rsc.cdn77.org'].forEach(h => add('preconnect', h));
const v = document.createElement('video');
if (!v.canPlayType('application/vnd.apple.mpegurl')) add('prefetch', 'https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.15/hls.min.js', 'script');
};
let shortsTimer = 0;
const shortsMode = path => {
const on = /^\/[a-z]{2}\/pages\/shorts\/?$/.test(path);
document.documentElement.classList.toggle('bagage-shorts-open', on);
clearTimeout(shortsTimer);
/* vangnet: lukt het kader niet, na 8 s het zwarte scherm weg */
if (on) shortsTimer = setTimeout(() => { if (!document.querySelector('iframe[style*="2147483000"]')) document.documentElement.classList.remove('bagage-shorts-open'); }, 8000);
};
let homeBusy = 0;
const fixOldHome = () => { if (!isOldHome(location.pathname) || homeBusy) return; homeBusy = 1; setTimeout(() => { homeBusy = 0; }, 1500); goHome(true); };
fixOldHome();
document.addEventListener('click', e => {
const t = e.target;
if (!t.closest) return;
const home = t.closest(bar + ' button');
if (home && home.querySelector('img[alt="Home"]')) {
e.preventDefault(); e.stopPropagation();
goHome();
return;
}
const logoBox = t.closest('a, [class*="cursor-pointer"]');
if ((t.matches && t.matches('img[alt="NavLogo"]')) || (logoBox && logoBox.querySelector('img[alt="NavLogo"]'))) {
e.preventDefault(); e.stopImmediatePropagation();
goHome();
return;
}
const back = t.closest('button');
if (back && back.querySelector(':scope > img[alt="back"]') && window.__bagageSpa && history.length > 1) {
e.preventDefault(); e.stopPropagation(); history.back();
}
}, true);
/* Waar kwam de bezoeker vandaan? Reekspagina's tonen daarmee een terugknop naar die pagina
   (bv. "← Terug naar de catalogus") in plaats van altijd "Alle reeksen & dossiers". */
const VAN_KEY = 'bagageVan';
const zetVan = (van, naar) => { try { sessionStorage.setItem(VAN_KEY, JSON.stringify({ van, naar, t: Date.now() })); } catch (e) {} };
addEventListener('popstate', () => zetVan('?', location.pathname));
/* Terugknop tussen twee eigen pagina's (bv. Reeksen & dossiers → terug naar Catalogus) toonde de vorige pagina verder:
   Revidd zet /pages/x via router.replace(…, {shallow: true}) om naar /nl/pages/x, en bij terugkeren laadt Next.js
   een "shallow" geschiedenisstap niet opnieuw. Daarom die vlag weghalen voor eigen pagina's (december 2026). */
const unShallow = s => (s && s.__N && s.options && s.options.shallow && /\/pages\//.test(s.as || '')) ? { ...s, options: { ...s.options, shallow: false } } : s;
try { const s0 = unShallow(history.state); if (s0 !== history.state) history.replaceState(s0, '', location.href); } catch (e) {}
['pushState', 'replaceState'].forEach(k => {
const orig = history[k];
history[k] = function (s, t, url) {
try { const s2 = unShallow(s); if (s2 !== s) { arguments[0] = s2; s = s2; } } catch (e) {}
try { if (url && isOldHome(new URL(url, location.href).pathname)) { const r = orig.apply(this, arguments); setTimeout(fixOldHome, 0); return r; } } catch (e) {}
try { if (url) shortsMode(new URL(url, location.href).pathname); } catch (e) {}
try { if (url && k === 'pushState') { const naar = new URL(url, location.href).pathname; if (naar !== location.pathname) zetVan(location.pathname + location.search, naar); } } catch (e) {}
/* Bewaarde scrollpositie hoort alleen bij de stap waarop op een link in de pagina geklikt werd. Verlaat je die pagina
   anders (menu, logo, zoeken), dan vervalt ze; anders sprong een latere terugkeer naar een oude plek (december 2026). */
try { if (url && k === 'pushState') { const sp = JSON.parse(sessionStorage.getItem('bagageHomeScroll') || 'null'); if (sp && sp.path === location.pathname && Date.now() - sp.t > 10000) sessionStorage.removeItem('bagageHomeScroll'); } } catch (e) {}
return orig.apply(this, arguments);
};
});
const PAGES = [
['Welkom', '', 'De startpagina van Bagage, met nieuwe titels en shorts', 'welkom home start startpagina begin bagage nieuw nieuwe'],
['Catalogus', '/pages/catalogus', 'Alle documentaires en reeksen, per thema', 'catalogus aanbod overzicht alle documentaires documentaire reeksen reeks films film thema themas kunst cultuur geschiedenis natuur filosofie religie mens samenleving bestemmingen reizen reis'],
['Reeksen & dossiers', '/pages/partnerkeuze', 'Reeksen, dossiers en documentaires rond één onderwerp, met partners en eigen selecties', 'reeksen reeks dossiers dossier partner partners partnerkeuze museum musea organisatie organisaties selectie verdieping'],
['Gratis kijken & FAQ', '/pages/gratis-kijken-faq', 'Gratis kijken, toegang en veelgestelde vragen', 'gratis kijken prijs prijzen kost kosten betalen abonnement faq vragen vraag veelgestelde hulp help account inloggen registreren registratie'],
['Over ons', '/pages/over-ons', 'Wie Bagage maakt en waarom', 'over ons wie team contact missie verhaal makers'],
['GoodPlanet', '/pages/goodplanet', 'Documentaires in samenwerking met GoodPlanet', 'goodplanet good planet klimaat aarde planeet milieu duurzaam duurzaamheid'],
['Apocalyps', '/pages/apocalyps-wo1', 'Apocalyps: de Eerste Wereldoorlog', 'apocalyps apocalypse wereldoorlog oorlog wo1 wo i 1914 1918 eerste'],
['Shorts', '/pages/shorts', 'Korte fragmenten uit onze documentaires', 'shorts short kort korte fragment fragmenten clip clips']
];
const norm = x => x.toLocaleLowerCase('nl').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]+/g, ' ');
let lastHits = '';
const searchHits = () => {
const old = document.getElementById('bagage-page-hits');
const onSearch = /^\/[a-z]{2}\/search\/?$/.test(location.pathname);
document.documentElement.classList.toggle('bagage-search-light', onSearch);
if (!onSearch) { if (old) old.remove(); lastHits = ''; return; }
const term = norm(new URLSearchParams(location.search).get('term') || '').trim();
const words = term.split(/\s+/).filter(w => w.length >= 2);
const hits = words.length ? PAGES.filter(([title, , , keys]) => {
const k = norm(title + ' ' + keys).split(/\s+/);
return words.some(w => k.some(x => x.startsWith(w) || (w.length >= 4 && w.startsWith(x) && x.length >= 4)));
}) : [];
const sig = location.search + '|' + hits.length;
const grid = document.querySelector('.page-transition .search-results-grid');
const head = document.querySelector('.page-transition div.mt-20.mb-20');
const anchor = grid || (head && head.nextSibling);
if (old && sig === lastHits && old.isConnected && (!anchor || old.nextSibling === anchor || old.previousSibling === head)) return;
if (old) old.remove();
lastHits = sig;
if (!hits.length || !(grid || head)) return;
const box = document.createElement('div');
box.id = 'bagage-page-hits';
box.style.cssText = 'color:#f4f1e9;margin:4px 0 26px;display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))';
const lab = document.createElement('div');
lab.textContent = 'Pagina\u2019s op Bagage';
lab.style.cssText = 'grid-column:1/-1;font-size:12px;letter-spacing:.14em;text-transform:uppercase;opacity:.7';
box.append(lab);
const lang = (location.pathname.split('/')[1] || 'nl');
hits.forEach(([title, path, desc]) => {
const a = document.createElement('a');
const href = '/' + lang + path;
a.href = href;
a.style.cssText = 'display:block;padding:14px 16px;border:1px solid rgba(255,255,255,.18);border-left:3px solid #ef6a28;border-radius:6px;color:#f4f1e9;text-decoration:none;background:rgba(255,255,255,.04)';
a.innerHTML = '<b style="display:block;font-size:16px;margin-bottom:4px"></b><span style="font-size:13px;opacity:.75"></span>';
a.querySelector('b').textContent = title;
a.querySelector('span').textContent = desc;
a.addEventListener('click', ev => { ev.preventDefault(); if (!window.__bagageGo(href)) location.href = href; });
box.append(a);
});
if (grid) grid.parentNode.insertBefore(box, grid); else head.parentNode.insertBefore(box, head.nextSibling);
};
/* =========================================================
   EXTRA'S (25/11/2026) — zelf opgelost i.p.v. te wachten op Revidd
   - prijs naast de knop "Huren" op detailpagina's (uit het prijsveld in Revidd)
   - tab Duiding verborgen als er bij die titel geen artikel is (Ghost)
   - Engelse teksten vertaald of verborgen; knop "Subscribe" weg (Bagage heeft geen abonnementen)
   - huurpagina: "EUR 11.99" wordt "11,99 €"
   - promotiecode uit een link (?code=XXXX) vooraf ingevuld bij "Kortingscode toepassen"
   - kop verdwijnt bij naar beneden scrollen en komt terug bij naar boven scrollen
   ========================================================= */
const exStyle = document.createElement('style');
exStyle.id = 'bagage-extras';
exStyle.textContent =
'button[data-bagage-prijs]::after{content:" · " attr(data-bagage-prijs);text-transform:none;white-space:nowrap;font-weight:inherit}' +
'[data-bagage-weg]{display:none!important}' +
'[data-bagage-tekst]{font-size:0!important}[data-bagage-tekst]::after{content:attr(data-bagage-tekst);font-size:var(--bagage-fs,16px);display:inline-block;line-height:1.45}' +
'div.mr-10:has(> span:first-child > img[title]){align-items:center}div.mr-10 > span:first-child:has(> img[title]){order:9;margin-left:8px}div.mr-10 > span:first-child:has(> img[title]) + b{display:none}' +
'#bagage-kort-panel{display:none;margin:16px 20px}html.bagage-kort-open #bagage-kort-panel{display:grid}html.bagage-kort-open div:has(> .rd-tabs) ~ div:not(#bagage-kort-panel){display:none!important}' +
'html.bagage-kort-open .rd-tabs button[value]{color:var(--bk-off)!important;font-weight:400!important}#bagage-kort-tab.aan{color:var(--bk-on)!important;font-weight:600!important}html.bagage-kort-open .rd-tabs > div.absolute{left:var(--bk-left)!important;width:var(--bk-w)!important}' +
'#bagage-kort-panel{grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:20px}#bagage-kort-panel a{display:block;color:inherit;text-decoration:none}#bagage-kort-panel img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#1a1d22}#bagage-kort-panel b{display:block;margin-top:10px;font:600 15px/1.35 "Open Sans",Arial,sans-serif}#bagage-kort-panel small{display:block;margin-top:4px;opacity:.65;font-size:12px}' +
'@media(min-width:768px){#bagage-kort-panel{margin:20px 60px}}' +
'#bagage-vol{display:inline-block;margin-top:2px;color:#ef6a28;text-shadow:0 1px 3px rgba(0,0,0,.9);font:600 14px/1.4 "Open Sans",Arial,sans-serif;text-decoration:none}#bagage-vol:hover{text-decoration:underline}' +
'#bagage-nb{box-sizing:border-box;max-width:460px;margin:20px 20px 4px;padding:9px 12px;border:1px solid rgba(244,241,233,.16);background:rgba(9,12,13,.45);color:#f4f1e9;font:13px/1.35 Arial,Helvetica,sans-serif}' +
'#bagage-nb p{margin:0 0 6px}#bagage-nb form{display:flex;gap:6px;flex-wrap:wrap}' +
'#bagage-nb input{flex:1 1 180px;min-width:0;height:32px;padding:0 10px;border:1px solid rgba(244,241,233,.4);background:transparent;color:#f4f1e9;font:inherit}' +
'#bagage-nb input::placeholder{color:rgba(244,241,233,.6)}#bagage-nb button{height:32px;padding:0 12px;border:0;background:#ef6a28;color:#111;font:700 13px Arial,Helvetica,sans-serif;cursor:pointer}' +
'@media(min-width:768px){#bagage-nb{margin-left:60px}}#bagage-nb.in-banner{margin:6px 0 0;max-width:100%}#bagage-nb button:disabled{opacity:.6}#bagage-nb small:empty{display:none}#bagage-nb small{display:block;margin-top:4px;color:rgba(244,241,233,.6);font-size:11px}#bagage-nb .nb-ok{color:#ef6a28}#bagage-nb .nb-err{color:#f4844c}' +
'div.fixed:has(img[alt="NavLogo"]){transition:transform .3s ease}' +
'div.fixed.bagage-kop-weg:has(img[alt="NavLogo"]){transform:translateY(-100%)!important}' +
/* Eén oranje (december 2026): Revidds eigen kleuren (#C85A0F) op hetzelfde oranje als de eigen pagina's, met donkere knoptekst */
'html{--color-primary:#ef6a28!important;--color-primaryBtn:#ef6a28!important;--color-separator:#ef6a28!important;--color-outlineBtn:#ef6a28!important;--color-borderOutlineBtn:#ef6a28!important;--color-outlineBtnText:#ef6a28!important;--color-warningText:#ef6a28!important;--color-menuIemBgHover:#ef6a28!important;--color-menuItemTextHover:#111111!important;--color-primaryBtnText:#111111!important}' +
/* Inloggen in de kop: zelfde oranje (#ef6a28), donkere tekst en rechte hoeken als Inschrijven / Meer informatie */
'div.fixed:has(img[alt="NavLogo"]) .rd-btn__primary{background:#ef6a28!important;border-color:#ef6a28!important;color:#111!important;border-radius:0!important;font-weight:700!important;transition:background-color .2s ease}' +
'div.fixed:has(img[alt="NavLogo"]) .rd-btn__primary:hover{background:#f4844c!important}';
document.head.append(exStyle);
const API = 'https://bagage.api1.revidd.video/partner/v1/content/fetch';
const API_KEY = '4649e3177994e74974747df6ae98c9868791c5bcfc673faa';
const GHOST = 'https://bagage.ghost.io/ghost/api/content/posts/?key=ba7d6876786ccada3ce5ee5da1&limit=1&fields=id&filter=tag:';
const euroNl = n => Number(n).toFixed(2).replace('.', ',') + ' €';
const duurNl = d => {
const m = /^(\d+)_(DAYS|WEEKS|MONTHS|YEARS)$/.exec(d || ''); if (!m) return '';
const n = +m[1], w = { DAYS:['dag','dagen'], WEEKS:['week','weken'], MONTHS:['maand','maanden'], YEARS:['jaar','jaar'] }[m[2]];
return n + ' ' + w[n === 1 ? 0 : 1];
};
let prijzen = null, prijzenBezig = null, kortMap = {}, langMap = {};
const laadPrijzen = () => {
if (prijzen) return Promise.resolve(prijzen);
if (prijzenBezig) return prijzenBezig;
try { const c = JSON.parse(sessionStorage.getItem('bagagePrijzen3') || 'null'); if (c && Date.now() - c.t < 10 * 60 * 1000) { prijzen = c.p; kortMap = c.k || {}; langMap = c.l || {}; return Promise.resolve(prijzen); } } catch (e) { /* geen opslag */ }
prijzenBezig = (async () => {
const p = {}, k = {}, alle = {}; let skip = 0;
for (;;) {
const r = await fetch(API, { method:'POST', headers:{ 'api-key':API_KEY, 'Content-Type':'application/json' }, body:JSON.stringify({ limit:100, skip }) });
if (!r.ok) break;
const j = await r.json();
(j.data || []).forEach(i => {
const t = (i.tvod || []).filter(x => x && Number(x.price) > 0).sort((a, b) => Number(b.price) - Number(a.price))[0];
if (t) p[i.id] = euroNl(t.price) + (duurNl(t.duration) ? ' · ' + duurNl(t.duration) : '');
alle[i.id] = { titel:i.title || '', url:'/' + lang() + '/' + (String(i.seoSlug || '').replace(/^\/+/, '') || ((/episode/i.test(i.queryName || '') ? 'episodes/' : /season/i.test(i.queryName || '') ? 'seasons/' : 'movies/') + 'titel')) + '-' + i.id };
/* korte versies: tag KORT: <Content ID van de lange versie> */
(i.tags || []).forEach(tg => {
const m = /^KORT\s*[:\-–]\s*([0-9a-f]{24})$/i.exec(String((tg && tg.name) || tg).trim());
if (!m) return;
const c = (i.coverimage || [])[0] || {};
const pad = String(i.seoSlug || '').replace(/^\/+/, '') || ((/episode/i.test(i.queryName || '') ? 'episodes/' : 'movies/') + 'titel');
(k[m[1]] = k[m[1]] || []).push({ id:i.id, titel:i.title || '', beeld:c.coverUrl ? 'https://' + (c.cdnDomainName || '1577787583.rsc.cdn77.org') + '/' + c.coverUrl + '?width=600' : '', url:'/' + lang() + '/' + pad + '-' + i.id, duur:(((i.actualmedia || [])[0] || {}).duration) || 0 });
});
});
skip += 100;
if (!j.data || !j.data.length || skip >= j.count) break;
}
prijzen = p; kortMap = k;
/* omgekeerd: korte versie → haar volledige versie */
const l = {}; Object.keys(k).forEach(lid => { if (alle[lid]) k[lid].forEach(v => { l[v.id] = alle[lid]; }); }); langMap = l;
try { sessionStorage.setItem('bagagePrijzen3', JSON.stringify({ t:Date.now(), p, k, l:langMap })); } catch (e) { /* geen opslag */ }
return p;
})().catch(() => { prijzen = {}; return prijzen; });
return prijzenBezig;
};
const pageId = () => { const m = /\/(movies|seasons|episodes)\/[^/?#]*?([0-9a-f]{24})\/?$/.exec(location.pathname); return m ? m[2] : ''; };
const duidingTel = {};
const vervang = (el, txt) => {
if (el.getAttribute('data-bagage-tekst') === txt) return;
el.style.setProperty('--bagage-fs', getComputedStyle(el).fontSize);
el.setAttribute('data-bagage-tekst', txt);
/* schermlezers en de toegankelijkheidslaag lazen nog de Engelse tekst (bv. "Sign in"): label op de knop of link */
const k = el.closest('button, a, [role="button"]');
if (k && k.getAttribute('aria-label') !== txt) k.setAttribute('aria-label', txt);
};
const weg = (el, aan) => { if (aan !== el.hasAttribute('data-bagage-weg')) el.toggleAttribute('data-bagage-weg', aan); };
/* promotiecode uit de link onthouden */
try { const c = new URLSearchParams(location.search).get('code'); if (c) sessionStorage.setItem('bagageCode', c.trim()); } catch (e) { /* geen opslag */ }
let codeKlik = 0, codeOpen = '', tabOpen = '';
const TITELS = [[/^sign in\b/i, 'Inloggen'], [/^sign up\b/i, 'Account aanmaken'], [/^search\b/i, 'Zoeken'], [/^subscriptions\b/i, 'Abonnementen']];
const extras = () => {
const id = pageId();
/* prijs naast Huren */
if (id) {
if (!prijzen) laadPrijzen().then(() => labels());
const p = prijzen && prijzen[id];
document.querySelectorAll('button').forEach(b => {
if (!/^huren$/i.test(b.textContent.trim())) return;
if (p && b.getAttribute('data-bagage-prijs') !== p) b.setAttribute('data-bagage-prijs', p);
if (!p && b.hasAttribute('data-bagage-prijs')) b.removeAttribute('data-bagage-prijs');
});
}
/* Duiding verbergen zonder artikel */
const dk = [...document.querySelectorAll('button[value]')].find(b => b.hasAttribute('data-bagage-duiding') || /^(duiding|nieuwsbrief)$/i.test(b.textContent.trim()));
if (dk) {
if (id && !(id in duidingTel)) {
duidingTel[id] = null;
fetch(GHOST + encodeURIComponent(id)).then(r => r.json()).then(j => { duidingTel[id] = (j.posts || []).length; labels(); }).catch(() => { duidingTel[id] = 1; });
}
weg(dk, !!id && duidingTel[id] === 0);
}
/* Revidd hergebruikt tabknoppen: een andere tab die vroeger Duiding was, niet verborgen laten */
document.querySelectorAll('button[value][data-bagage-weg]').forEach(b => { if (b !== dk && !/^subscribe$/i.test(b.textContent.trim())) weg(b, false); });
/* teksten */
document.querySelectorAll('p, span, div, h1, h2, h3, h4, a, button, label').forEach(el => {
if (el.childElementCount && [...el.children].some(c => c.tagName !== 'BR')) return;
const t = el.textContent.trim();
if (!t || t.length > 200) return;
if (/^dutch$/i.test(t)) vervang(el, 'Nederlands');
else if (/^sign in$/i.test(t)) vervang(el, 'Inloggen');
else if (/^sign up$/i.test(t)) vervang(el, 'Account aanmaken');
else if (/^no newsletter posts yet\.?$/i.test(t)) vervang(el, 'Nog geen duiding bij deze titel.');
else if (/^you may get access to/i.test(t)) weg(el, true);
else if (/^je hebt geen actief abonnementspakket/i.test(t) || /^krijg toegang en begin met kijken door een abonnement/i.test(t)) weg(el, true);
else if (/^geen abonnementen beschikbaar in jouw land$/i.test(t)) vervang(el, 'Bagage werkt zonder abonnement: je huurt per titel. Heb je een promotiecode van een partner? Vul ze in bij het huren, via "Kortingscode toepassen".');
else {
const m = /^EUR\s*(\d+)[.,](\d{2})$/i.exec(t);
if (m) vervang(el, m[1] + ',' + m[2] + ' €');
}
});
/* knop Subscribe weg (kop en detailpagina's) */
document.querySelectorAll('button, a').forEach(b => { if (/^subscribe$/i.test(b.textContent.trim())) weg(b, true); });
/* paginatitels */
TITELS.forEach(([re, nl]) => { if (re.test(document.title)) document.title = document.title.replace(re, nl); });
nbUitnodiging();
/* deep link naar een tab: ?tab=duiding (of een andere tabnaam) opent die tab op de detailpagina, één keer per link */
try {
const tabNaam = new URLSearchParams(location.search).get('tab');
const tabKey = location.pathname + '|' + tabNaam;
if (tabNaam && pageId() && tabOpen !== tabKey) {
const tab = [...document.querySelectorAll('button')].find(b => b.textContent.trim().toLowerCase() === tabNaam.toLowerCase() && b.offsetParent && !b.hasAttribute('data-bagage-weg'));
if (tab) {
tabOpen = tabKey;
/* Revidd voegt tabs soms later toe en hergebruikt de knoppen: na een korte pauze opnieuw de juiste tab zoeken en aanklikken */
const kies = () => { const t = [...document.querySelectorAll('button')].find(b => b.textContent.trim().toLowerCase() === tabNaam.toLowerCase() && b.offsetParent && !b.hasAttribute('data-bagage-weg')); if (t && location.pathname + '|' + new URLSearchParams(location.search).get('tab') === tabKey) { t.click(); return t; } };
kies(); setTimeout(kies, 1200);
setTimeout(() => { const t = kies(); if (t) try { t.scrollIntoView({ block:'center' }); } catch (e) { /* oud */ } }, 2500);
}
}
} catch (e) { /* geen tab */ }
/* eigen tab 'Korte versies' (na Details, Gerelateerd, Duiding) */
try { korteTab(); } catch (e) { /* geen korte versies */ }
/* op een korte versie: link naar de volledige versie */
try {
const lang_ = langMap[pageId()];
let vl = document.getElementById('bagage-vol');
if (vl && (!lang_ || vl.dataset.pad !== location.pathname)) { vl.remove(); vl = null; }
const huur = [...document.querySelectorAll('button')].find(b => /^(huren|nu kijken)$/i.test(b.textContent.trim()) && b.offsetParent);
const kol = huur && huur.closest('div.max-w-md');
if (lang_ && kol) {
if (!vl) {
vl = document.createElement('a'); vl.id = 'bagage-vol'; vl.dataset.pad = location.pathname; vl.href = lang_.url;
vl.textContent = 'Bekijk de volledige versie: ' + lang_.titel + ' →';
vl.addEventListener('click', ev => { ev.preventDefault(); if (!window.__bagageGo || !window.__bagageGo(lang_.url)) location.href = lang_.url; });
}
const nb = document.getElementById('bagage-nb');
if (nb && nb.parentNode === kol) { if (vl.nextElementSibling !== nb) kol.insertBefore(vl, nb); }
else if (vl.parentNode !== kol || vl.nextElementSibling) kol.appendChild(vl);
}
} catch (e) { /* geen volledige versie */ }
/* promotiecode invullen op de huurpagina */
let code = ''; try { code = sessionStorage.getItem('bagageCode') || ''; } catch (e) { /* geen opslag */ }
if (code && /^\/[a-z]{2}\/tvod\//.test(location.pathname)) {
const inp = [...document.querySelectorAll('input')].find(i => i.offsetParent && /code|kortings|coupon|promo/i.test((i.placeholder || '') + ' ' + (i.name || '') + ' ' + (i.id || '')));
if (inp) {
if (!inp.value && !inp.hasAttribute('data-bagage-code')) { inp.setAttribute('data-bagage-code', ''); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(inp, code); inp.dispatchEvent(new Event('input', { bubbles:true })); }
} else if (Date.now() - codeKlik > 3000 && codeOpen !== location.pathname + '|' + code) {
/* het codevenster één keer per huurpagina openen; sluit de kijker het, dan blijft het dicht */
const link = [...document.querySelectorAll('*')].find(e => !e.childElementCount && /^kortingscode toepassen/i.test(e.textContent.trim()));
if (link) { codeKlik = Date.now(); codeOpen = location.pathname + '|' + code; (link.closest('button,a,[class*="cursor-pointer"]') || link).click(); }
}
}
};
/* tab 'Korte versies': korte versies van deze lange documentaire of aflevering (tag KORT: <id> op de korte versie) */
let kortPad = '';
const korteTab = () => {
const html = document.documentElement;
const id = pageId(), lijst = (id && kortMap[id]) || [];
const balk = document.querySelector('.rd-tabs > div:first-child');
let knop = document.getElementById('bagage-kort-tab'), paneel = document.getElementById('bagage-kort-panel');
if (kortPad !== location.pathname) { kortPad = location.pathname; html.classList.remove('bagage-kort-open'); if (knop) knop.remove(); if (paneel) paneel.remove(); knop = paneel = null; }
if (!lijst.length || !balk) return;
const wrap = balk.closest('.rd-tabs').parentElement;
const echt = [...balk.querySelectorAll('button[value]')];
if (!echt.length) return;
if (!knop) {
const uit = echt.find(b => !/text-primary/.test(b.className)) || echt[0];
knop = document.createElement('button');
knop.type = 'button'; knop.id = 'bagage-kort-tab'; knop.textContent = 'Korte versies';
knop.className = uit.className.replace(/\btext-primary\b/g, 'text-borderLight').replace(/\bfont-semibold\b/g, '');
knop.addEventListener('click', () => {
const aan = echt.find(b => /text-primary/.test(b.className)) || echt[0], af = echt.find(b => !/text-primary/.test(b.className)) || echt[0];
html.style.setProperty('--bk-on', getComputedStyle(aan).color);
html.style.setProperty('--bk-off', getComputedStyle(af).color);
html.style.setProperty('--bk-left', knop.offsetLeft + 'px');
html.style.setProperty('--bk-w', knop.offsetWidth + 'px');
html.classList.add('bagage-kort-open'); knop.classList.add('aan');
});
balk.addEventListener('click', ev => { if (ev.target.closest('button[value]')) { html.classList.remove('bagage-kort-open'); knop.classList.remove('aan'); } }, true);
}
if (knop.parentNode !== balk || knop.nextElementSibling) balk.appendChild(knop);
if (!paneel) {
paneel = document.createElement('div');
paneel.id = 'bagage-kort-panel';
lijst.forEach(v => {
const a = document.createElement('a');
a.href = v.url;
const min = v.duur ? Math.max(1, Math.round(v.duur / 60)) + ' min' : '';
a.innerHTML = (v.beeld ? '<img loading="lazy" alt="">' : '') + '<b></b>' + (min ? '<small></small>' : '');
if (v.beeld) a.querySelector('img').src = v.beeld;
a.querySelector('b').textContent = v.titel;
if (min) a.querySelector('small').textContent = min;
a.addEventListener('click', ev => { ev.preventDefault(); if (!window.__bagageGo || !window.__bagageGo(v.url)) location.href = v.url; });
paneel.appendChild(a);
});
}
if (paneel.previousElementSibling !== wrap) wrap.after(paneel);
};
/* nieuwsbrief-uitnodiging onder de knop Huren / Nu kijken op detailpagina's (inschrijving in Ghost, met bevestigingsmail) */
const GHOST_MEMBERS = 'https://bagage.ghost.io/members/api/';
const nbUitnodiging = () => {
if (!pageId()) return;
let klaar = false; try { klaar = localStorage.getItem('bagageNieuwsbrief') === '1'; } catch (e) { /* geen opslag */ }
if (klaar) return;
const knop = [...document.querySelectorAll('button')].find(b => /^(huren|nu kijken)$/i.test(b.textContent.trim()) && b.offsetParent);
if (!knop) return;
/* vanaf 768 px: in de bannerlaag, net onder Delen (daar is plaats); smaller: onder de banner (de laag heeft daar een vaste hoogte) */
const kolom = window.innerWidth >= 768 && knop.closest('div.max-w-md');
const rij = knop.closest('div.relative.w-full') || (knop.parentElement && knop.parentElement.parentElement);
if (!kolom && (!rij || !rij.parentNode)) return;
const plaats = b => { if (kolom) { b.classList.add('in-banner'); kolom.appendChild(b); } else { b.classList.remove('in-banner'); rij.parentNode.insertBefore(b, rij.nextSibling); } };
const al = document.getElementById('bagage-nb');
if (al) { if (kolom ? al.parentNode !== kolom || al.nextElementSibling : al.previousElementSibling !== rij) plaats(al); return; }
const box = document.createElement('div');
box.id = 'bagage-nb';
box.innerHTML = '<p>Ontvang onze wekelijkse nieuwsbrief en blijf op de hoogte van nieuwe documentaires en artikels.</p>' +
'<form novalidate><input type="email" name="email" autocomplete="email" placeholder="Je e-mailadres" aria-label="Je e-mailadres" required><button type="submit">Inschrijven</button></form>' +
'<small></small>';
plaats(box);
const form = box.querySelector('form'), info = box.querySelector('small');
/* ingelogd: e-mailadres van het Bagage-account alvast invullen (de lezer bevestigt nog zelf via de mail van Ghost) */
try { const m = JSON.stringify((window.__NEXT_DATA__ || {}).props || {}).match(/"me":\{[^{}]*?"email":"([^"@\s]+@[^"\s]+)"/); if (m) form.email.value = m[1]; } catch (e) { /* geen account */ }
const say = (t, c) => { info.textContent = t; info.className = c || ''; };
form.addEventListener('submit', async e => {
e.preventDefault();
const email = form.email.value.trim();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say('Vul een geldig e-mailadres in.', 'nb-err'); form.email.focus(); return; }
const btn = form.querySelector('button'); btn.disabled = true; say('Even geduld…');
try {
const token = await fetch(GHOST_MEMBERS + 'integrity-token/').then(r => r.ok ? r.text() : '');
const r = await fetch(GHOST_MEMBERS + 'send-magic-link/', { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ email, emailType:'signup', integrityToken:token, labels:['bron: bagage-site'], newsletters:[{ name:'Bagage' }] }) });
if (!r.ok) throw new Error('Ghost ' + r.status);
form.remove();
say('Check je mail: je krijgt een link om je inschrijving te bevestigen of om aan te melden.', 'nb-ok');
try { localStorage.setItem('bagageNieuwsbrief', '1'); } catch (err) { /* geen opslag */ }
} catch (err) {
say('Dat lukte niet. Probeer het opnieuw, of schrijf je in via bagage.ghost.io.', 'nb-err');
} finally { btn.disabled = false; }
});
};
/* kop verbergen bij naar beneden scrollen */
/* hooguit één keer per beeld en met de kop onthouden: minder rekenwerk tijdens het scrollen (december 2026) */
let kopY = 0, kopSc = null, kopRaf = 0, kopEl = null;
const kopStap = () => {
kopRaf = 0;
const sc = kopSc;
if (!sc) return;
if (!kopEl || !kopEl.isConnected) { const logo = document.querySelector('img[alt="NavLogo"]'); kopEl = logo && logo.closest('.fixed'); }
const head = kopEl;
if (!head) return;
const y = sc.scrollTop;
if (y < 80 || y < kopY - 6) { head.classList.remove('bagage-kop-weg'); kopY = y; }
else if (y > kopY + 6) { head.classList.add('bagage-kop-weg'); kopY = y; }
};
document.addEventListener('scroll', e => {
const sc = e.target === document ? document.scrollingElement : e.target;
if (!sc || !(sc === document.scrollingElement || sc.id === 'main-layout-scroll')) return;
kopSc = sc;
if (!kopRaf) kopRaf = requestAnimationFrame(kopStap);
}, { capture:true, passive:true });
let shTimer = 0, lbTimer = 0;
const labels = () => {
if (document.documentElement.classList.contains('bagage-shorts-open') !== /^\/[a-z]{2}\/pages\/shorts\/?$/.test(location.pathname)) shortsMode(location.pathname);
document.documentElement.classList.toggle('bagage-geen-zoek', !/^\/[a-z]{2}\/(pages\/(catalogus|partnerkeuze)|search)\/?$/.test(location.pathname));
if (isOldHome(location.pathname)) { fixOldHome(); return; }
/* Revidd hergebruikt de tabknoppen: bij elke wijziging opnieuw kijken welke knop 'Nieuwsbrief' is */
document.querySelectorAll('button[value]').forEach(b => {
const on = /^nieuwsbrief$/i.test(b.textContent.trim());
if (on !== b.hasAttribute('data-bagage-duiding')) b.toggleAttribute('data-bagage-duiding', on);
});
/* Footer van Revidd: Nederlandse benamingen, kopje 'Informatie' weg */
document.querySelectorAll('footer *').forEach(el => {
if (el.childElementCount) return;
const t = el.textContent.trim();
const nl = /^privacy policy$/i.test(t) ? 'privacy' : /^terms of use$/i.test(t) ? 'voorwaarden' : /^(information|informatie)$/i.test(t) ? 'weg' : '';
if (nl && el.getAttribute('data-bagage-foot') !== nl) el.setAttribute('data-bagage-foot', nl);
});
/* Privacybeleid en Gebruiksvoorwaarden onder het logo, net boven de ©-regel */
document.querySelectorAll('footer').forEach(f => {
const copy = [...f.querySelectorAll('*')].find(el => !el.childElementCount && /^©/.test(el.textContent.trim()));
/* staan Revidds eigen links al in het Nederlands zichtbaar (bv. Inloggen), dan niet dubbel: anders onzichtbare
   zwarte links op de donkere footer die pas rood oplichten bij aanwijzen (december 2026) */
if ([...f.querySelectorAll('a[href*="privacy-policy"]')].some(a => !a.closest('[data-bagage-footlinks]') && !a.querySelector('[data-bagage-foot]') && !a.hasAttribute('data-bagage-foot'))) {
f.querySelectorAll('[data-bagage-footlinks]').forEach(n => n.remove());
return;
}
if (!copy || (copy.previousElementSibling && copy.previousElementSibling.hasAttribute('data-bagage-footlinks'))) return;
f.querySelectorAll('[data-bagage-footlinks]').forEach(n => n.remove());
const href = k => { const a = f.querySelector('[data-bagage-foot=' + k + ']'); const l = a && a.closest('a'); return l ? l.href : '/' + (k === 'privacy' ? 'privacy-policy' : 'terms-of-use'); };
const nav = document.createElement('div');
nav.setAttribute('data-bagage-footlinks', '');
nav.style.color = getComputedStyle(copy).color;
nav.innerHTML = '<a href="' + href('privacy') + '">Privacybeleid</a><a href="' + href('voorwaarden') + '">Gebruiksvoorwaarden</a>';
copy.parentNode.insertBefore(nav, copy);
});
document.querySelectorAll('span[style]').forEach(sp => {
const on = !sp.childElementCount && /^read more\s*→?$/i.test(sp.textContent.trim());
if (on !== sp.hasAttribute('data-bagage-lees')) sp.toggleAttribute('data-bagage-lees', on);
});
try { extras(); } catch (e) { /* extra's mogen de rest nooit blokkeren */ }
};
new MutationObserver(() => {
if (!shTimer) shTimer = setTimeout(() => { shTimer = 0; searchHits(); }, 120);
if (!lbTimer) lbTimer = setTimeout(() => { lbTimer = 0; labels(); }, 100);
document.querySelectorAll('.MuiDrawer-paper p.rd-menu__item').forEach(p => {
if (!p.textContent.trim() && !p.querySelector('img,svg')) (p.closest('div.cursor-pointer') || p).style.setProperty('display', 'none', 'important');
});
}).observe(document.body, { childList: true, subtree: true, characterData: true });
/* KIJKLIJST VOOR GASTEN (december 2026): Revidd toont "Kijklijst" in het menu ook aan wie niet ingelogd is
   (een gast krijgt een anonieme sessie) en opent dan een lege lijst. Voor gasten verbergen we het menu-item
   (bovenbalk en uitklapmenu); wie het adres toch rechtstreeks opent, gaat naar Inloggen en daarna naar zijn kijklijst. */
(() => {
let startAnoniem = false;
try { const nd = JSON.parse(document.getElementById('__NEXT_DATA__').textContent); startAnoniem = (((nd.props || {}).initialState || {}).auth || {}).provider === 'anonymous'; } catch (e) {}
const inlogLink = () => [...document.querySelectorAll('a[href*="/signin"]')].some(a => !a.closest('#bagage-gast'));
/* bovenbalk of uitklapmenu in beeld: dan zegt de Inloggen-link het zeker; anders (gsm, menu dicht) de toestand bij het laden */
const isGast = () => inlogLink() || (!document.querySelector('.MuiDrawer-paper, div.bg-nav a[href*="/pages/"]') && startAnoniem);
const WL = /^(kijklijst|watchlist)$/i;
const css = document.createElement('style');
css.textContent = 'html[data-bagage-gast] a[href$="/list/watchlist"]{display:none!important}';
document.head.append(css);
const verberg = () => {
const g = isGast();
if (g !== document.documentElement.hasAttribute('data-bagage-gast')) document.documentElement.toggleAttribute('data-bagage-gast', g);
document.querySelectorAll('.MuiDrawer-paper .rd-menu__item span').forEach(sp => {
if (!WL.test(sp.textContent.trim())) return;
const li = sp.closest('li') || sp.closest('.rd-menu__item');
if (g) li.style.setProperty('display', 'none', 'important'); else li.style.removeProperty('display');
});
};
let tm = 0;
new MutationObserver(() => { if (!tm) tm = setTimeout(() => { tm = 0; verberg(); }, 60); }).observe(document.body, { childList: true, subtree: true });
verberg();
const taal = () => { const t = location.pathname.split('/')[1] || ''; return /^[a-z]{2}$/.test(t) ? t : 'nl'; };
let bezig = 0;
const check = () => {
if (bezig || !/\/list\/watchlist\/?$/.test(location.pathname)) return;
let n = 0;
const kijk = () => {
if (!/\/list\/watchlist\/?$/.test(location.pathname)) { bezig = 0; return; }
if (isGast()) {
bezig = 0;
const url = '/' + taal() + '/signin?authRedirect=' + encodeURIComponent('/' + taal() + '/list/watchlist');
if (!window.__bagageGo(url, true)) location.replace(url);
return;
}
if (++n < 20) setTimeout(kijk, 150); else bezig = 0;
};
bezig = 1; kijk();
};
check();
addEventListener('popstate', () => setTimeout(check, 0));
['pushState', 'replaceState'].forEach(k => { const o = history[k]; history[k] = function () { const r = o.apply(this, arguments); setTimeout(check, 0); return r; }; });
})();
/* MENU OP DE STARTPAGINA (december 2026): Revidd toont aan gasten op de startpagina een kale kop (logo + Inloggen),
   zonder menu en zonder link naar Catalogus of Prijzen & FAQ. Op andere pagina's staat het hamburgermenu wel.
   Ontbreekt Revidds menu in de kop, dan zetten we er een eigen menu in, met dezelfde items en opmaak als Revidds menu
   op de andere pagina's: vanaf 1025 px rechts naast Inloggen, smaller een hamburgerknop met uitklappaneel.
   Zodra Revidd zelf een menu toont (hamburger of menu-items), verdwijnt het onze: altijd maar één menu. De knop Inloggen opent de Nederlandstalige aanmeldpagina. */
(() => {
const ITEMS = [['Welkom', ''], ['Catalogus', '/pages/catalogus'], ['Reeksen & dossiers', '/pages/partnerkeuze'], ['Gratis kijken & FAQ', '/pages/gratis-kijken-faq'], ['Over ons', '/pages/over-ons']];
const css = document.createElement('style');
css.id = 'bagage-gastmenu-css';
css.textContent =
/* zelfde opmaak en gedrag als Revidds eigen menu op de andere pagina's: Open Sans 14 px in hoofdletters; bij aanwijzen
   een dunne lijn die van links inschuift, actieve pagina halfvet met een lijn van 2 px; smaller dan 1025 px een zwarte
   lade van links (320 px) met sluitkruis, de menu-items en daaronder Inloggen */
'#bagage-gastmenu{display:flex;align-items:center;margin-left:auto;font-family:"Open Sans",Arial,sans-serif}' +
'#bagage-gastmenu~a.ml-auto{margin-left:32px!important}' +
'#bagage-gastmenu .gm-links{display:flex;align-items:center;gap:24px}' +
'#bagage-gastmenu .gm-links a{position:relative;display:inline-block;padding:3px 0;color:var(--color-mainText,#fff);font-size:14px;font-weight:400;line-height:1.5;text-transform:uppercase;text-decoration:none;white-space:nowrap}' +
'#bagage-gastmenu .gm-links a::before{content:"";position:absolute;left:0;bottom:0;width:100%;height:1px;background:var(--color-mainText,#fff);transform:scaleX(0);transform-origin:right bottom;transition:transform .25s ease-out}' +
'#bagage-gastmenu .gm-links a:hover::before,#bagage-gastmenu .gm-links a:focus-visible::before{transform:scaleX(1);transform-origin:left bottom}#bagage-gastmenu .gm-links a:focus-visible{outline:none}' +
'#bagage-gastmenu .gm-links a[aria-current]{font-weight:600}#bagage-gastmenu .gm-links a[aria-current]::after{content:"";position:absolute;left:0;bottom:0;width:100%;height:2px;background:var(--color-mainText,#fff)}' +
'#bagage-gastmenu .gm-knop{display:none;width:48px;height:48px;margin:0 8px 0 -10px;padding:8px;border:0;background:none;color:var(--color-mainText,#fff);cursor:pointer}' +
'#bagage-gastmenu svg{display:block;width:32px;height:32px;fill:currentColor}' +
'#bagage-gastmenu .gm-scherm,#bagage-gastmenu .gm-lade{display:none}' +
'@media(max-width:1024px){#bagage-gastmenu{order:-1;margin-left:0}#bagage-gastmenu~a.ml-auto{margin-left:auto!important}#bagage-gastmenu .gm-links{display:none}#bagage-gastmenu .gm-knop{display:block}' +
'#bagage-gastmenu .gm-scherm{display:block;position:fixed;inset:0;z-index:1300;background:rgba(0,0,0,.5);opacity:0;visibility:hidden;transition:opacity .225s ease,visibility 0s linear .225s}' +
'#bagage-gastmenu .gm-lade{display:block;position:fixed;left:0;top:0;bottom:0;z-index:1301;width:320px;max-width:85vw;overflow-y:auto;background:#000;color:#fff;transform:translateX(-100%);transition:transform .225s cubic-bezier(0,0,.2,1)}' +
'#bagage-gastmenu.open .gm-scherm{opacity:1;visibility:visible;transition:opacity .225s ease}#bagage-gastmenu.open .gm-lade{transform:none}' +
'#bagage-gastmenu .gm-sluit{display:block;margin:12px 12px 12px auto;padding:0;border:0;background:none;color:#fff;cursor:pointer}' +
'#bagage-gastmenu .gm-lade nav a,#bagage-gastmenu .gm-lade .gm-items a{display:block;padding:7px 16px;color:#fff;font-size:14px;font-weight:600;line-height:19px;text-transform:uppercase;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
'#bagage-gastmenu .gm-lade .gm-items{padding-bottom:16px;border-bottom:2px solid #444}' +
'#bagage-gastmenu .gm-lade .gm-inlog{display:block;padding:16px;color:#fff;font-size:14px;font-weight:600;text-decoration:none}' +
'#bagage-gastmenu .gm-lade a:hover,#bagage-gastmenu .gm-lade a:focus-visible{opacity:.75;outline:none}}';
document.head.append(css);
const taal = () => { const t = location.pathname.split('/')[1] || ''; return /^[a-z]{2}$/.test(t) && t !== 'en' ? t : 'nl'; };
const sluit = m => { m.classList.remove('open'); const k = m.querySelector('.gm-knop'); if (k) k.setAttribute('aria-expanded', 'false'); };
const maak = () => {
const m = document.createElement('nav');
m.id = 'bagage-gastmenu';
m.setAttribute('aria-label', 'Hoofdmenu');
const links = ITEMS.map(([t, p]) => '<a href="/' + taal() + p + '"></a>').join('');
m.innerHTML = '<button type="button" class="gm-knop" aria-label="Menu openen" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg></button>' +
'<div class="gm-links">' + links + '</div>' +
'<div class="gm-scherm"></div><div class="gm-lade" role="dialog" aria-label="Menu"><button type="button" class="gm-sluit" aria-label="Menu sluiten"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></button>' +
'<div class="gm-items">' + links + '</div><a class="gm-inlog" href="/' + taal() + '/signin">Inloggen</a></div>';
m.querySelectorAll('.gm-links a, .gm-items a').forEach((a, i) => { a.textContent = ITEMS[i % ITEMS.length][0]; if (!ITEMS[i % ITEMS.length][1]) a.setAttribute('aria-current', 'page'); });
const knop = m.querySelector('.gm-knop');
knop.addEventListener('click', e => {
e.stopPropagation();
const open = !m.classList.contains('open');
m.classList.toggle('open', open);
knop.setAttribute('aria-expanded', String(open));
});
m.addEventListener('click', e => {
const a = e.target.closest && e.target.closest('a[href]');
if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
e.preventDefault();
sluit(m);
const url = a.getAttribute('href');
if (!(window.__bagageGo && window.__bagageGo(url))) location.href = url;
});
m.querySelector('.gm-sluit').addEventListener('click', e => { e.stopPropagation(); sluit(m); });
m.querySelector('.gm-scherm').addEventListener('click', e => { e.stopPropagation(); sluit(m); });
return m;
};
document.addEventListener('click', e => { const m = document.getElementById('bagage-gastmenu'); if (m && !m.contains(e.target)) sluit(m); });
/* Revidds link volgt bij klikken zijn eigen (Engelse) adres: zelf naar de aangepaste aanmeldpagina gaan */
document.addEventListener('click', e => {
const a = e.target.closest && e.target.closest('div.fixed a[href*="/signin"]');
if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
const url = a.getAttribute('href').replace(/^\/en\//, '/' + taal() + '/');
e.preventDefault(); e.stopPropagation();
if (!(window.__bagageGo && window.__bagageGo(url))) location.href = url;
}, true);
document.addEventListener('keydown', e => { const m = document.getElementById('bagage-gastmenu'); if (m && e.key === 'Escape') sluit(m); });
document.addEventListener('scroll', e => { const m = document.getElementById('bagage-gastmenu'); if (m && m.classList.contains('open') && !(e.target instanceof Node && m.contains(e.target))) sluit(m); }, { capture:true, passive:true });
/* Alleen op de startpagina. Op andere pagina's meet Revidd bij het laden de breedte van zijn menubalk; staat ons menu
   dan (nog) in de kop, dan meet Revidd te smal en loopt zijn code vast ("An unexpected error has occurred"). */
const opHome = () => { const p = location.pathname.replace(/\/+$/, ''); return p === '' || /^\/[a-z]{2}$/.test(p) || /\/pages\/home$/.test(p); };
const zet = () => {
const logo = document.querySelector('img[alt="NavLogo"]');
const kop = logo && logo.closest('.fixed');
const oud = document.getElementById('bagage-gastmenu');
if (!opHome()) { if (oud) oud.remove(); return; }
if (!kop) return;
/* Inloggen in de kop: Nederlandstalige aanmeldpagina i.p.v. /en/signin */
kop.querySelectorAll('a[href*="/signin"]').forEach(a => {
const h = a.getAttribute('href') || '';
if (/^\/en\/signin/.test(h)) a.setAttribute('href', h.replace(/^\/en\//, '/' + taal() + '/'));
});
/* Revidds eigen menu: hamburgerknop (smal) of menu-items in de kop (vanaf 1025 px), op elke pagina behalve de startpagina voor gasten */
const heeftMenu = kop.querySelector('button[aria-label="open drawer"], .navItem, a[href*="/pages/"]:not(#bagage-gastmenu a)');
if (heeftMenu || document.documentElement.classList.contains('bagage-shorts-open')) { if (oud) oud.remove(); return; }
const logoBlok = logo.closest('[role="button"]') || logo.parentElement;
const rij = logoBlok && logoBlok.parentElement;
if (!rij) return;
if (oud && oud.parentElement === rij && oud.previousElementSibling === logoBlok) return;
const m = oud || maak();
rij.insertBefore(m, logoBlok.nextSibling);
};
let gt = 0;
new MutationObserver(() => { if (!gt) gt = setTimeout(() => { gt = 0; zet(); }, 80); }).observe(document.body, { childList: true, subtree: true });
/* bij elke paginawissel meteen (niet pas na 80 ms) beslissen, zodat ons menu weg is voor Revidd zijn menubalk meet */
['pushState', 'replaceState'].forEach(k => { const o = history[k]; history[k] = function () { const r = o.apply(this, arguments); zet(); return r; }; });
addEventListener('popstate', zet);
zet();
})();
/* GSM LIGGEND (december 2026): gedraaid werkte het scrollen moeizaam tot niet. Op een gsm in liggende stand vragen we
   rustig om het toestel rechtop te houden. Video's die schermvullend spelen (Revidd-speler, volledig scherm) blijven
   liggend gewoon werken: daar staat het bericht niet. */
(() => {
if (document.getElementById('bagage-draai')) return;
const d = document.createElement('div');
d.id = 'bagage-draai';
d.setAttribute('role', 'alert');
d.innerHTML = '<div><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="15" y="6" width="18" height="32" rx="3" fill="none" stroke="#f4f1e9" stroke-width="2"/><path d="M38 30a14 14 0 0 1-12 12" fill="none" stroke="#ef6a28" stroke-width="2"/><path d="M26 38l0 4.5 4 .5" fill="none" stroke="#ef6a28" stroke-width="2"/></svg><p>Draai je toestel rechtop</p><span>Bagage is gemaakt om verticaal te gebruiken op je gsm.</span></div>';
const c = document.createElement('style');
c.textContent = '#bagage-draai{display:none}' +
'@media (orientation:landscape) and (max-height:500px) and (pointer:coarse){html:not(:has(video[src],video source)):not(.bagage-video-vol) #bagage-draai{display:flex;position:fixed;inset:0;z-index:2147483600;align-items:center;justify-content:center;background:#090c0d;color:#f4f1e9;text-align:center;font-family:Arial,Helvetica,sans-serif}' +
'html:not(:has(video[src],video source)):not(.bagage-video-vol) body{overflow:hidden!important}}' +
'#bagage-draai svg{display:block;width:56px;height:56px;margin:0 auto 14px}#bagage-draai p{margin:0 0 6px;font-family:Georgia,serif;font-size:24px}#bagage-draai span{font-size:14px;color:#c8c6c0}';
document.head.append(c);
const zet = () => { if (document.body && !d.isConnected) document.body.append(d); };
zet();
document.addEventListener('DOMContentLoaded', zet);
new MutationObserver(zet).observe(document.documentElement, { childList: true });
/* volledig scherm (bv. een video): geen bericht */
document.addEventListener('fullscreenchange', () => document.documentElement.classList.toggle('bagage-video-vol', !!document.fullscreenElement));
document.addEventListener('webkitfullscreenchange', () => document.documentElement.classList.toggle('bagage-video-vol', !!document.webkitFullscreenElement));
})();
/* GEEN ZWARTE FLITS BIJ PAGINAWISSELS (december 2026): tussen twee pagina's toont Revidd zijn zwarte achtergrond tot de
   nieuwe pagina geladen is (tot ± 1 s). Gaat de kijker naar een pagina die bovenaan licht is, dan zetten we die
   achtergrond meteen bij de wissel op crème; naar donkere pagina's (startpagina, Over ons, reekspagina's, Shorts) blijft
   ze zwart, zodat de overgang telkens aansluit bij wat er komt.
   De menulade (MUI-lade/-venster) blijft buiten deze regel: anders werd ze op lichte pagina's crème met zwarte blokken
   en een onzichtbaar sluitkruis (december 2026). */
(() => {
const LICHT = /^\/[a-z]{2}\/(pages\/(catalogus|partnerkeuze|prijzen-faq|gratis-kijken-faq)|search)\/?$/;
const st = document.createElement('style');
st.textContent = 'html.bagage-licht-laden,html.bagage-licht-laden body,html.bagage-licht-laden .bg-bodyBg:not(.MuiDrawer-root *):not(.MuiModal-root *),html.bagage-licht-laden #__next{background-color:#f7f4ee!important}';
document.head.append(st);
const zet = url => {
let p = location.pathname;
try { if (url) p = new URL(url, location.href).pathname; } catch (e) { /* huidig adres */ }
document.documentElement.classList.toggle('bagage-licht-laden', LICHT.test(p));
};
['pushState', 'replaceState'].forEach(k => { const o = history[k]; history[k] = function (st2, t, url) { zet(url); return o.apply(this, arguments); }; });
addEventListener('popstate', () => zet());
zet();
/* VAN EEN LICHTE PAGINA WEG = VOLLEDIG LADEN (december 2026). De lichte pagina's zetten hun eigen opmaak in de kop van
   de site (bv. donkere icoontjes). Bij een snelle wissel (zonder herladen) bleef die hangen: op Over ons of Profielen
   beheren stond het menu-icoontje dan donker op de zwarte kop. Gaat de kijker van een lichte pagina naar een andere
   (niet-lichte) pagina, dan laden we die volledig, zoals vroeger. Alle andere wissels blijven snel. */
let vorig = location.pathname;
const pad = url => { try { return new URL(url, location.href).pathname; } catch (e) { return ''; } };
const hard = naar => LICHT.test(vorig) && naar && naar !== vorig && !LICHT.test(naar);
{
const o = history.pushState;
history.pushState = function (st2, t, url) {
const naar = url ? pad(url) : '';
if (hard(naar)) { location.assign(new URL(url, location.href).href); return; }
const r = o.apply(this, arguments);
vorig = location.pathname;
return r;
};
const o2 = history.replaceState;
history.replaceState = function () { const r = o2.apply(this, arguments); vorig = location.pathname; return r; };
}
addEventListener('popstate', () => { const naar = location.pathname; if (hard(naar)) { location.reload(); return; } vorig = naar; });
})();
/* VROEG IN HET KADER (december 2026): enkele regels moeten al gelden vóór bagage-site.js in de pagina geladen is,
   anders zie je even de oude opmaak (bv. in de hero van Home de oude metaregel met geel label en los prijsvak).
   Het bovenste venster zet ze in elk nieuw kader zodra dat begint op te bouwen. De metaregel blijft hooguit 1,5 s
   verborgen tot ze omgezet is (valt het omzetten uit, dan verschijnt ze toch). Ook: meer ruimte tussen de regels van
   de hero-titel (de W raakte de p). */
(() => {
const VROEG = '#bagage-landing .hero .meta:not(.bg-meta){visibility:hidden;animation:bagageVroegToon 0s linear 1.5s forwards}' +
'@keyframes bagageVroegToon{to{visibility:visible}}' +
'#bagage-landing .hero-title{line-height:1.04!important}';
/* kader van een eigen pagina meteen op de hoogte van het vorige bezoek (zie MEETEEN DE JUISTE HOOGTE) */
const voorlopig = f => {
if (f.dataset.bagageVoorlopig || !f.matches('div.max-w-screen-lg > iframe.w-full.block')) return;
f.dataset.bagageVoorlopig = '1';
let h = 0;
try { h = +localStorage.getItem('bagageKaderH:' + location.pathname.replace(/\/+$/, '') + ':' + Math.round(innerWidth / 20) * 20) || 0; } catch (e) { /* geen opslag */ }
if (h > 0) f.style.setProperty('min-height', h + 'px', 'important');
};
/* aanraking in een nieuw kader ook aan dit venster melden (zie HAPEREN BOVENAAN BIJ METEEN SCROLLEN) */
const meldAan = f => {
const d = f.contentDocument;
if (!d || d.__bagageMeld) return;
d.__bagageMeld = 1;
const t0 = Date.now();
const meld = () => { if (Date.now() - t0 < 6000) dispatchEvent(new WheelEvent('wheel', { deltaX: 0, deltaY: 0 })); };
['touchstart', 'pointerdown', 'wheel', 'keydown'].forEach(ev => d.addEventListener(ev, meld, { capture: true, passive: true }));
};
const zet = () => {
document.querySelectorAll('iframe').forEach(f => {
try { voorlopig(f); } catch (e) { /* oud */ }
try { meldAan(f); } catch (e) { /* ander domein */ }
try {
const d = f.contentDocument;
if (!d || !d.documentElement || d.getElementById('bagage-vroeg')) return;
const s = d.createElement('style');
s.id = 'bagage-vroeg';
s.textContent = VROEG;
(d.head || d.documentElement).append(s);
} catch (e) { /* ander domein */ }
});
};
let tot = 0;
const loop = () => { zet(); if (performance.now() < tot) requestAnimationFrame(loop); };
const start = () => { const bezig = performance.now() < tot; tot = performance.now() + 4000; if (!bezig) requestAnimationFrame(loop); };
new MutationObserver(ms => { if (ms.some(m => [...m.addedNodes].some(n => n.nodeType === 1 && (n.tagName === 'IFRAME' || (n.querySelector && n.querySelector('iframe')))))) start(); }).observe(document.documentElement, { childList: true, subtree: true });
['pushState', 'replaceState'].forEach(k => { const o = history[k]; history[k] = function () { const r = o.apply(this, arguments); start(); return r; }; });
addEventListener('popstate', start);
start();
})();
const restoreGuard = () => {
let saved = null;
try { saved = JSON.parse(sessionStorage.getItem('bagageHomeScroll') || 'null'); } catch (e) {}
if (!saved || !saved.y || saved.path !== location.pathname || Date.now() - saved.t > 30 * 60 * 1000) return;
const y = saved.y, minY = y - 40;
const hold = document.createElement('style');
hold.textContent = 'div.max-w-screen-lg > iframe.w-full.block{min-height:' + Math.max(saved.h || 0, y + innerHeight) + 'px!important}';
document.head.append(hold);
const desc = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollTop');
const ps = document.querySelector('.bg-bodyBg');
const els = [document.documentElement, document.body, ps].filter(Boolean);
els.forEach(el => Object.defineProperty(el, 'scrollTop', { configurable: true,
get() { return desc.get.call(this); },
set(v) { if (+v < minY) return; desc.set.call(this, v); } }));
const wTo = window.scrollTo, wS = window.scroll;
const tTop = (a, b) => (a && typeof a === 'object') ? a.top : b;
window.scrollTo = function (a, b) { const t = tTop(a, b); if (t !== undefined && +t < minY) return; return wTo.apply(this, arguments); };
window.scroll = function (a, b) { const t = tTop(a, b); if (t !== undefined && +t < minY) return; return wS.apply(this, arguments); };
/* Revidd roept bij terugkeer herhaaldelijk .bg-bodyBg.scrollTo(0) aan: ook dat tegenhouden, anders duwen wij en
   Revidd om beurt (pagina springt ± 2 s op en neer tussen de bewaarde plek en bovenaan, december 2026) */
const eTo = Element.prototype.scrollTo, eS = Element.prototype.scroll;
els.forEach(el => {
el.scrollTo = function (a, b) { const t = tTop(a, b); if (t !== undefined && +t < minY) return; return eTo.apply(this, arguments); };
el.scroll = function (a, b) { const t = tTop(a, b); if (t !== undefined && +t < minY) return; return eS.apply(this, arguments); };
});
let done = false;
const release = () => {
if (done) return; done = true;
els.forEach(el => { delete el.scrollTop; delete el.scrollTo; delete el.scroll; });
window.scrollTo = wTo; window.scroll = wS;
hold.remove();
};
['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(ev => addEventListener(ev, release, { once: true, passive: true, capture: true }));
setTimeout(release, 3000);
const box = () => (ps && ps.isConnected && getComputedStyle(ps).overflowY !== 'visible' && ps.scrollHeight > ps.clientHeight + 1) ? ps : document.scrollingElement;
const tick = () => {
if (done) return;
const b = box();
if (Math.abs(desc.get.call(b) - y) > 4 && b.scrollHeight - b.clientHeight >= y - 5) desc.set.call(b, y);
requestAnimationFrame(tick);
};
tick();
};
addEventListener('popstate', restoreGuard);
/* =========================================================
   BINNENKOMEN VAN BUITENAF OP EEN TITEL VAN EEN REEKS/DOSSIER (december 2026)
   Een link van buiten de site (nieuwsbrief, Ghost, gedeelde link) naar een titel die in reeksen.js
   (veld ids) bij een reeks- of partnerpagina hoort, opent die pagina in plaats van de Revidd-videopagina.
   Alleen bij binnenkomen van buitenaf: klikken binnen de site (bv. Huren of een aflevering op de
   reekspagina) en terugkomen van Stripe blijven ongewijzigd. Toch de videopagina nodig? Zet ?direct achter het adres.
   ========================================================= */
(() => {
  const id = pageId();
  if (!id || /[?&]direct\b/.test(location.search)) return;
  let van = '';
  try { van = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) { van = ''; }
  if (van === location.hostname || /(^|\.)stripe\.com$/.test(van)) return;
  const zoek = () => {
    const r = (window.BAGAGE_REEKSEN || []).find(x => x && x.href && (x.ids || []).indexOf(id) >= 0);
    if (!r) return;
    let doel;
    try { doel = new URL(r.href, location.origin); } catch (e) { return; }
    if (doel.origin !== location.origin || doel.pathname === location.pathname) return;
    const taal = (location.pathname.split('/')[1] || '').match(/^[a-z]{2}$/) ? location.pathname.split('/')[1] : 'nl';
    const pad = doel.pathname.replace(/^\/[a-z]{2}\//, '/' + (taal === 'en' ? 'nl' : taal) + '/') + doel.search + doel.hash;
    if (!window.__bagageGo(pad, true)) location.replace(pad);
  };
  if (window.BAGAGE_REEKSEN) { zoek(); return; }
  const s = document.createElement('script');
  s.src = 'https://markmommaerts.github.io/bagage-site/reeksen.js';
  s.onload = zoek;
  document.head.appendChild(s);
})();
/* =========================================================
   GRATIS KIJKEN ZONDER ACCOUNT (test, december 2026)
   Revidd stuurt een gast bij "Nu kijken" altijd naar het aanmeldscherm, ook bij gratis titels.
   Voor de titels in GAST_TITELS speelt een gast (Revidd-account "anonymous") de film hier af in de
   ingesloten Revidd-speler, bovenop de videopagina; daaronder een uitnodiging om een gratis account
   te maken (kijklijst, verder kijken, duiding). Aangemelde kijkers en betaalde titels: niets verandert.
   Voorwaarde: het mediabestand staat op Public (Private speelt niet in de ingesloten speler).
   Later: GAST_TITELS = null → geldt voor alle gratis titels.
   ========================================================= */
const GAST_TITELS = ['6ac8b035fd825c855b9e00be']; /* Chili door de ogen van Pablo Neruda */
const gastInfo = { pad:'', klaar:null };
const leesPagina = async () => {
  const pad = location.pathname, id = pageId();
  if (!id || (GAST_TITELS && GAST_TITELS.indexOf(id) < 0)) { gastInfo.pad = pad; gastInfo.klaar = null; return; }
  if (gastInfo.pad === pad && gastInfo.klaar) return;
  gastInfo.pad = pad; gastInfo.klaar = null;
  try {
    const html = await (await fetch(pad, { credentials:'include', cache:'no-store' })).text();
    const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
    const st = m && JSON.parse(m[1]).props.initialState;
    const me = st && st.auth && st.auth.me;
    let c = null;
    const zoek = o => { if (c || !o || typeof o !== 'object') return; if (o.id === id && Array.isArray(o.actualmedia)) { c = o; return; } for (const k in o) zoek(o[k]); };
    zoek(st && st.contentTypes);
    const media = c && c.actualmedia && c.actualmedia[0];
    if (location.pathname !== pad) return;
    gastInfo.klaar = {
      gast: !me || me.provider === 'anonymous',
      gratis: !!(c && c.isFree && !(c.tvod || []).length),
      mid: media && media.id,
      titel: c && c.title || ''
    };
  } catch (e) { /* geen gegevens: Revidd doet zijn gewone werk */ }
};
const gastCss = () => {
  if (document.getElementById('bagage-gast-css')) return;
  const s = document.createElement('style');
  s.id = 'bagage-gast-css';
  s.textContent = '#bagage-gast{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:56px 20px 28px;background:#090c0d;color:#f4f1e9;font-family:Arial,Helvetica,sans-serif;overflow-y:auto}' +
    '#bagage-gast .bg-sluit{position:absolute;top:14px;right:16px;width:44px;height:44px;border:1px solid rgba(244,241,233,.45);border-radius:50%;background:rgba(0,0,0,.4);color:#f4f1e9;font-size:22px;line-height:1;cursor:pointer}' +
    '#bagage-gast .bg-sluit:hover{border-color:#ef6a28}' +
    '#bagage-gast .bg-speler{width:min(1200px,100%,calc((100vh - 260px) * 16 / 9));aspect-ratio:16/9;background:#000;flex:none}' +
    '#bagage-gast iframe{display:block;width:100%;height:100%;border:0}' +
    '#bagage-gast .bg-uitnodiging{width:min(1200px,100%);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 28px;padding-top:18px;border-top:1px solid rgba(244,241,233,.18)}' +
    '#bagage-gast .bg-uitnodiging p{margin:0;max-width:640px;font-size:15px;line-height:1.55;color:#d8d5ce}' +
    '#bagage-gast .bg-uitnodiging b{display:block;margin-bottom:4px;font-family:Georgia,"Times New Roman",serif;font-size:20px;font-weight:400;color:#f4f1e9}' +
    '#bagage-gast .bg-knoppen{display:flex;flex-wrap:wrap;align-items:center;gap:16px}' +
    '#bagage-gast .bg-account{display:inline-flex;align-items:center;min-height:46px;padding:13px 20px;background:#ef6a28;color:#111;font-size:14px;font-weight:700;text-decoration:none}' +
    '#bagage-gast .bg-account:hover{background:#f4844c}' +
    '#bagage-gast .bg-aanmelden{color:#f4f1e9;font-size:13px;text-decoration:none;border-bottom:1px solid rgba(244,241,233,.5);padding-bottom:2px}' +
    '#bagage-gast .bg-aanmelden:hover{border-color:#ef6a28}' +
    '@media(max-width:600px){#bagage-gast{justify-content:flex-start;padding-top:64px}#bagage-gast .bg-uitnodiging b{font-size:18px}}';
  document.head.appendChild(s);
};
const gastSpeler = info => {
  gastCss();
  document.getElementById('bagage-gast')?.remove();
  const terug = encodeURIComponent(location.pathname);
  const taal = (location.pathname.split('/')[1] || 'nl').match(/^[a-z]{2}$/) ? location.pathname.split('/')[1] : 'nl';
  const box = document.createElement('div');
  box.id = 'bagage-gast';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', info.titel || 'Documentaire');
  box.innerHTML = '<button type="button" class="bg-sluit" aria-label="Sluiten">×</button>' +
    '<div class="bg-speler"><iframe allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe></div>' +
    '<div class="bg-uitnodiging"><p><b>Kijk verder met een gratis account</b>Maak een gratis account om je kijklijst bij te houden en verder te kijken waar je stopte. ' +
    'Met een account lees je bij elke documentaire ook de duiding: achtergrond, context en tips om verder te ontdekken.</p>' +
    '<div class="bg-knoppen"><a class="bg-account">Gratis account aanmaken →</a><a class="bg-aanmelden">Ik heb al een account</a></div></div>';
  box.querySelector('iframe').src = 'https://embed.revidd.com/iframe/index.html?mid=' + encodeURIComponent(info.mid) + '&platform=OTT';
  box.querySelector('.bg-account').href = '/' + taal + '/signup?authRedirect=' + terug;
  box.querySelector('.bg-aanmelden').href = '/' + taal + '/signin?authRedirect=' + terug;
  const sluit = () => { box.remove(); document.removeEventListener('keydown', esc, true); };
  const esc = e => { if (e.key === 'Escape') sluit(); };
  box.querySelector('.bg-sluit').addEventListener('click', sluit);
  document.addEventListener('keydown', esc, true);
  document.body.appendChild(box);
  box.querySelector('.bg-sluit').focus();
};
document.addEventListener('click', e => {
  const knop = e.target.closest && e.target.closest('button,a,[role="button"]');
  if (!knop || !/^nu kijken$/i.test((knop.textContent || '').trim())) return;
  const info = gastInfo.pad === location.pathname && gastInfo.klaar;
  if (!info || !info.gast || !info.gratis || !info.mid) return;
  e.preventDefault(); e.stopImmediatePropagation();
  gastSpeler(info);
}, true);
let gastPad = '';
setInterval(() => { if (location.pathname !== gastPad) { gastPad = location.pathname; document.getElementById('bagage-gast')?.remove(); leesPagina(); } }, 700);
}
if (!doc.getElementById('bagage-site-fix-js')) {
const sc = doc.createElement('script');
sc.id = 'bagage-site-fix-js';
sc.textContent = '(' + topFix.toString() + ')()';
doc.head.append(sc);
}
if (top === window) return;
/* Revidd zet in elk kader op gsm (< 600 px) img{height:auto!important}. Beelden die hun kader moeten vullen
   (posters, reekskaarten, shorts, afleveringen, vierkante contextkaarten) werden daardoor te laag getekend:
   een lege strook eronder of een onvolledig beeld. Hier zetten we die terug op de volle hoogte. */
if (!document.getElementById('bagage-img-vol')) {
const iv = document.createElement('style');
iv.id = 'bagage-img-vol';
iv.textContent = '@media (max-width:599px){' +
'#bagage-landing .poster img,#bagage-landing .partner-visual img,#bagage-landing .short img,#bagage-landing .short video,' +
'.bagage-reeks .set-frame img,.bagage-reeks .shorts-pic img,.bagage-reeks .format-frame img,.bagage-reeks .pk-visual img,.bagage-reeks .bg-post-img img,' +
'.bagage-reeks .context-ribbon.is-poster .context-image img{height:100%!important}}';
document.head.append(iv);
}
/* Thema's op de kaarten (december 2026): de gele balk ("NATUUR · KUNST & CULTUUR") trok meer aandacht dan de titel.
   Nu een rustig grijs tekstlabel onder de titel, max. 2 regels, met vaste hoogte zodat de kaarten gelijk blijven.
   Geldt voor de startpagina (#bagage-landing) en de catalogus (.bagage-catalogus). */
if ((document.getElementById('bagage-landing') || document.querySelector('.bagage-catalogus')) && !document.getElementById('bagage-thema-label')) {
const tl = document.createElement('style');
tl.id = 'bagage-thema-label';
const T = '#bagage-landing .card .theme,.bagage-catalogus .card .theme';
tl.textContent = T + '{display:-webkit-box!important;-webkit-box-orient:vertical;-webkit-line-clamp:2;width:100%!important;height:calc(2 * 1.45em)!important;min-height:0!important;margin-top:8px!important;padding:0!important;overflow:hidden!important;background:none!important;color:#8a867e!important;font-size:10.5px!important;font-weight:400!important;letter-spacing:.08em!important;line-height:1.45!important;text-transform:uppercase}' +
'@media(max-width:820px){' + T + '{font-size:10px!important}}' +
/* titels tot 3 regels voluit; thema meteen onder de titel; prijs/Gratis meteen daaronder (geen witruimte meer) */
'#bagage-landing .card .title,.bagage-catalogus .card .title{-webkit-line-clamp:3!important;height:auto!important;min-height:0!important;line-height:1.15!important;margin-bottom:0!important}' +
'#bagage-landing .card .theme,.bagage-catalogus .card .theme{height:auto!important;max-height:calc(2 * 1.45em);margin-top:6px!important;margin-bottom:0!important}' +
'#bagage-landing .card:not(:has(.theme)) .title,.bagage-catalogus .card:not(:has(.theme)) .title{margin-bottom:0!important}' +
'#bagage-landing .card .price,.bagage-catalogus .card .price{margin-top:10px!important}' +
/* catalogus: geen thema's onder de titels (die dienen alleen om titels achter de schermen bij een thema te zetten) */
'.bagage-catalogus .card .theme{display:none!important}';
document.head.append(tl);
}
/* Startpagina (december 2026): bij "Reeksen & dossiers" een korte inhoud onder elke kaart (veld tekst uit
   reeksen.js) en bij "Shorts" een zin die uitlegt wat de shorts zijn. Zonder deze info wist je op Home niet waarover het ging. */
if (document.getElementById('bagage-landing') && !document.getElementById('bagage-home-uitleg')) {
const hu = document.createElement('style');
hu.id = 'bagage-home-uitleg';
hu.textContent = '#bagage-landing .partner-card .partner-inhoud{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden;margin:10px 0 0;color:var(--ink-soft,#55534f);font-size:15px;line-height:1.5}' +
'#bagage-landing .manifest .bg-manifest-links{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px 40px;max-width:640px}' +
'#bagage-landing #shorts .head p.shorts-uitleg{max-width:560px;margin:12px 0 0;color:var(--ink-soft,#55534f);font-size:16px;line-height:1.5}';
document.head.append(hu);
const SHORTS_UITLEG = 'Een voorsmaakje van onze documentaires, in minder dan een minuut. Smaakt het naar meer? Bij elke short vind je de link naar de volledige documentaire.';
const vulAan = () => {
const L = Array.isArray(window.BAGAGE_REEKSEN) ? window.BAGAGE_REEKSEN : [];
const pad = u => { try { return new URL(u, location.href).pathname.replace(/\/+$/, ''); } catch (e) { return ''; } };
document.querySelectorAll('#bagage-landing .partner-card').forEach(a => {
if (a.querySelector('.partner-inhoud')) return;
const r = L.find(x => pad(x.href) === pad(a.href));
const txt = r && r.tekst;
if (!txt) return;
const p = document.createElement('p');
p.className = 'partner-inhoud';
p.textContent = txt;
a.append(p);
});
/* Welkom bij Bagage: onder "Over Bagage" ook "Gratis kijken" (zelfde stijl), zodat de uitleg over gratis kijken vanaf Home bereikbaar is.
   December 2026: een oude link "Onze prijzen" naar /pages/prijzen-faq in de geplakte Home-code wordt omgezet naar /pages/gratis-kijken-faq. */
const over = document.querySelector('#bagage-landing .manifest a.cta-line[href*="/pages/over-ons"]');
if (over) over.parentElement.querySelectorAll('a[href*="/pages/prijzen-faq"]').forEach(a => { a.href = a.href.replace('/pages/prijzen-faq', '/pages/gratis-kijken-faq'); a.innerHTML = 'Gratis kijken <span aria-hidden="true">→</span>'; });
if (over && !over.parentElement.querySelector('a[href*="/pages/gratis-kijken-faq"]')) {
const pr = document.createElement('a');
pr.className = 'cta-line bg-prijzen-link';
pr.href = new URL(over.getAttribute('href'), location.href).href.replace(/\/pages\/over-ons.*$/, '/pages/gratis-kijken-faq');
pr.target = over.target || '_top';
pr.innerHTML = 'Gratis kijken <span aria-hidden="true">→</span>';
over.after(pr);
}
/* beide links naast elkaar: Over Bagage links, Gratis kijken rechts (onder de tekst) */
if (over && !over.parentElement.classList.contains('bg-manifest-links')) {
const pr2 = over.parentElement.querySelector('a[href*="/pages/gratis-kijken-faq"]');
if (pr2) { const rij = document.createElement('div'); rij.className = 'bg-manifest-links'; over.before(rij); rij.append(over, pr2); }
}
const h = document.querySelector('#bagage-landing #shorts .head h2');
if (h && !h.parentElement.querySelector('.shorts-uitleg')) {
const p = document.createElement('p');
p.className = 'shorts-uitleg';
p.textContent = SHORTS_UITLEG;
h.after(p);
}
};
vulAan();
const hw = new MutationObserver(vulAan);
const lijst = document.querySelector('#bagage-landing .partner-row');
if (lijst) hw.observe(lijst, { childList: true });
setTimeout(vulAan, 1500);
}
/* EÉN ORANJE (december 2026): het donkere oranje (#b63712, "rood") verdwijnt van de eigen pagina's.
   Oranje (#ef6a28) blijft voor vlakken en lijnen; tekst op een lichte achtergrond is nooit oranje (te slecht leesbaar):
   - labels (bv. DOCUMENTAIRE, kickers boven titels): donkergrijs met een oranje streepje ervoor
   - links en knoppen in die kleur: donker met een oranje onderlijn
   - aanwijzen/actief: tekst blijft donker, met een oranje onderlijn (of alleen donker als er al een oranje lijn staat)
   - op een donkere achtergrond mag de tekst wel oranje zijn
   Werkt door de stijlregels van de pagina te lezen, dus ook voor pagina's die alleen in Revidd geplakt staan. */
(() => {
if (document.getElementById('bagage-een-oranje')) return;
const RX = /#b63712|rgb\(\s*182,\s*55,\s*18\s*\)|var\(--orange-dark\)|#c85a0f|rgb\(\s*200,\s*90,\s*15\s*\)/i;
const INK = '#1a1a18', GRIJS = '#55534f', OR = '#ef6a28';
const st = document.createElement('style');
st.id = 'bagage-een-oranje';
document.head.append(st);
const LIJN = 'text-decoration:underline!important;text-decoration-color:' + OR + '!important;text-decoration-thickness:2px!important;text-underline-offset:.22em!important';
const STREEP = '{content:"";display:inline-block;width:14px;height:2px;margin-right:8px;vertical-align:.3em;background:' + OR + '}';
const STAAT = /:hover|:focus-visible|:focus-within|:focus|:active/g;
const IS_STAAT = /:hover|:focus|:active/;
const lum = c => { const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(c || ''); if (!m || (m[4] !== undefined && +m[4] < .5)) return null; return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255; };
const achtergrond = el => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { if (lum(getComputedStyle(e).backgroundColor) !== null) return e; } return null; };
const donker = el => { const b = achtergrond(el); return !!b && lum(getComputedStyle(b).backgroundColor) < .35; };
const heeftOranjeLijn = el => { const cs = getComputedStyle(el); return ['Bottom', 'Top', 'Left'].some(z => cs['border' + z + 'Style'] !== 'none' && parseFloat(cs['border' + z + 'Width']) > 0 && /239,\s*106,\s*40/.test(cs['border' + z + 'Color'])); };
const zoekAlle = s => { try { return [...document.querySelectorAll(s.replace(STAAT, '').replace(/::?(before|after)\s*$/, ''))].slice(0, 60); } catch (e) { return []; } };
let laatste = '';
const bouw = () => {
const uit = [];
const walk = (regels, media) => {
[...regels].forEach(r => {
if (r.cssRules && !r.selectorText) { walk(r.cssRules, r.conditionText ? (media ? media + ' and ' : '') + r.conditionText : media); return; }
if (!r.style || !r.selectorText) return;
const out = [];
const oc = r.style.getPropertyValue('outline-color');
if (oc && RX.test(oc)) out.push(r.selectorText + '{outline-color:' + OR + '!important}');
const c = r.style.getPropertyValue('color');
if (c && RX.test(c)) {
r.selectorText.split(/,(?![^(]*\))/).map(s => s.trim()).filter(Boolean).forEach(s => {
if (/::?(before|after)\s*$/.test(s)) { out.push(s + '{color:' + GRIJS + '!important}'); return; }
/* elk element apart: ligt het op een donkere achtergrond, dan krijgt die achtergrond data-bg-donker en wordt de tekst daar oranje */
const alle = zoekAlle(s);
const licht = alle.filter(e => !donker(e));
alle.forEach(e => { if (donker(e)) { const b = achtergrond(e); if (b && !b.hasAttribute('data-bg-donker')) b.setAttribute('data-bg-donker', ''); } });
if (alle.length && !licht.length) { out.push(s + '{color:' + OR + '!important}'); return; }
if (alle.length > licht.length) out.push(s + ':is([data-bg-donker] *){color:' + OR + '!important;text-decoration:none!important}');
const el = licht[0] || null;
if (IS_STAAT.test(s) || /\.active\b|\[aria-(current|pressed|selected)/.test(s)) {
out.push(s + '{color:' + INK + '!important' + (el && heeftOranjeLijn(el) ? '' : ';' + LIJN) + '}');
return;
}
if (el && (el.tagName === 'A' || el.tagName === 'BUTTON')) { out.push(s + '{color:' + INK + '!important' + (heeftOranjeLijn(el) ? '' : ';' + LIJN) + '}'); return; }
if (el && el.parentElement && /^(P|LI|H\d)$/.test(el.parentElement.tagName) && (/^(STRONG|EM|B|I|SPAN|MARK)$/.test(el.tagName) || getComputedStyle(el).display === 'inline')) { out.push(s + '{color:' + INK + '!important}'); return; }
out.push(s + '{color:' + GRIJS + '!important}', s + '::before' + STREEP);
});
}
if (out.length) uit.push(media ? '@media ' + media + '{' + out.join('') + '}' : out.join(''));
});
};
[...document.styleSheets].forEach(sh => { if (sh.ownerNode === st) return; try { walk(sh.cssRules, ''); } catch (e) { /* andere bron */ } });
const txt = uit.join('\n');
if (txt !== laatste) { laatste = txt; st.textContent = txt; }
};
bouw();
let t = 0;
new MutationObserver(() => { clearTimeout(t); t = setTimeout(bouw, 400); }).observe(document.documentElement, { childList: true, subtree: true });
addEventListener('load', bouw);
setTimeout(bouw, 2500);
})();
/* EÉN SYSTEEM VOOR LABELS EN BLOKKEN (december 2026). Elke vorm heeft één betekenis, op elke pagina:
   - oranje vlak = iets dat je doet (knop)
   - grijze hoofdletters met oranje streepje = wat het is (soort + omvang), bv. — REEKS · 5 DELEN
   - grijze hoofdletters zonder streepje = waarover het gaat (thema's)
   - dunne kader = wat het kost of hoe lang je toegang hebt (prijs, kijktermijn, beschikbaarheid)
   - goud = alleen de partner
   Geel/grijs gevulde labels worden omgezet: op een beeld naar een soortlabel op een donkere band, elders naar een kader.
   De metaregels in de hero (Home) en bovenaan de reekspagina's worden in dezelfde volgorde gezet: soort, thema, kader. */
(() => {
if (document.getElementById('bagage-systeem')) return;
const THEMA = /\b(kunst|cultuur|geschiedenis|natuur|filosofie|religie|mens|samenleving|wetenschap|technologie|bestemmingen|biografie|ecologie|klimaat|reizen|muziek|architectuur)\b/i;
const st = document.createElement('style');
st.id = 'bagage-systeem';
const STREEP = 'content:"";display:inline-block;width:14px;height:2px;margin-right:8px;vertical-align:.3em;background:#ef6a28';
st.textContent =
/* soortlabel op een beeld (Reeksen & dossiers, Meer reeksen & dossiers) */
'.bg-beeldlabel{background:rgba(9,12,13,.78)!important;color:#f4f1e9!important;border:0!important;font-weight:700!important;letter-spacing:.12em!important;text-transform:uppercase!important}' +
'.bg-beeldlabel::before{' + STREEP + '}' +
/* kader op een lichte achtergrond (bv. kijktermijn op Prijzen & FAQ) */
'.bg-kader{display:inline-flex!important;align-items:center;padding:5px 10px!important;background:transparent!important;border:1px solid #9a968e!important;color:#1a1a18!important;font:400 12px/1.4 Arial,Helvetica,sans-serif!important;letter-spacing:.02em!important;text-transform:none!important;box-shadow:none!important}' +
'.bg-kader.op-donker{border-color:rgba(244,241,233,.45)!important;color:#f4f1e9!important}' +
/* metaregel: soort · details, thema op een eigen regel, prijs/toegang in een kader */
'.bg-meta{display:flex!important;flex-wrap:wrap;align-items:center;gap:10px 14px}' +
'.bg-meta .bm-soort{font:700 11px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#f4f1e9;text-shadow:0 1px 6px rgba(0,0,0,.55)}' +
'.bg-meta .bm-soort::before{' + STREEP + '}' +
'.bg-meta .bm-thema{font:400 11px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#c8c6c0;text-shadow:0 1px 6px rgba(0,0,0,.55)}' +
/* prijs die Home later nog toevoegt: meteen verborgen (wordt daarna in het kader samengevoegd), anders flitst er even een tweede prijsvak */
'.bg-meta>.price:not(.bm-kader){display:none!important}' +
'#bagage-landing .hero-title{line-height:1.04!important}' +
'.bg-meta .bm-kader{display:inline-flex;align-items:center;padding:5px 9px;border:1px solid rgba(244,241,233,.45);color:#f4f1e9;font:400 12px/1.4 Arial,Helvetica,sans-serif;background:none}' +
/* reekspagina: kaders weg, één regel soort · details, thema eronder */
'.bagage-reeks .meta-row.bg-meta{justify-content:center;gap:8px 0}' +
'.bagage-reeks .meta-row.bg-meta span{padding:0!important;border:0!important;background:none!important;color:#f4f1e9!important;font:700 11px/1.4 Arial,Helvetica,sans-serif!important;letter-spacing:.12em!important}' +
'.bagage-reeks .meta-row.bg-meta span.bm-detail::before{content:"·";margin:0 10px;color:#a8a397}' +
'.bagage-reeks .meta-row.bg-meta span.bm-soort::before{' + STREEP + '}' +
/* kaartfoto's 1 % groter: smalle randjes in de bronfoto (bv. een donkere lijn bovenaan bij Skane) vallen buiten beeld;
   bij aanwijzen zoomt de foto zoals voorheen 2 % verder in */
'#bagage-landing .card .poster,.bagage-catalogus .card .poster{overflow:hidden}' +
'#bagage-landing .card .poster img,.bagage-catalogus .card .poster img{transform:scale(1.01)}' +
'#bagage-landing .card .poster:hover img,.bagage-catalogus .card .poster:hover img{transform:scale(1.03)}' +
/* titels op kaarten: de oranje onderlijn bij aanwijzen viel bij de laatste (tweede/derde) regel buiten het afgesneden titelvak */
'#bagage-landing .card a.title,.bagage-catalogus .card a.title{padding-bottom:3px!important}' +
'#bagage-landing .card a.title:hover,.bagage-catalogus .card a.title:hover{text-underline-offset:.08em!important}' +
/* goud alleen voor de partner: aanwijzen op donker wordt oranje */
'#bagage-landing .manifest .cta-line:hover{color:#ef6a28!important}' +
'.bagage-reeks .meta-row.bg-meta span.bm-thema{flex-basis:100%;text-align:center;margin-top:4px;font-weight:400!important;letter-spacing:.1em!important;color:#c8c6c0!important}';
document.head.append(st);
const GOUD = /rgba?\(\s*232,\s*182,\s*84/;
const GRIJSVLAK = /rgba?\(\s*221,\s*214,\s*200/;
const lum = c => { const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(c || ''); if (!m || (m[4] !== undefined && +m[4] < .5)) return null; return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255; };
const opDonker = el => { for (let e = el.parentElement; e && e.nodeType === 1; e = e.parentElement) { const l = lum(getComputedStyle(e).backgroundColor); if (l !== null) return l < .35; } return false; };
const soortTekst = t => {
t = t.trim();
let m = /^(\d+)-delige reeks$/i.exec(t); if (m) return 'Reeks · ' + m[1] + ' delen';
if (/^1 documentaire$/i.test(t)) return 'Documentaire';
m = /^(\d+) documentaires$/i.exec(t); if (m) return 'Dossier · ' + m[1] + ' documentaires';
return t;
};
const heroMeta = () => {
/* prijs die Home later nog toevoegt (uit Revidd opgehaald): in hetzelfde kader zetten */
document.querySelectorAll('#bagage-landing .hero .meta.bg-meta > .price:not(.bm-kader)').forEach(p => {
const m = p.parentElement;
let k = m.querySelector('.bm-kader');
const pr = p.textContent.trim();
if (!k) { k = document.createElement('span'); k.className = 'bm-kader'; k.textContent = pr; m.append(k); }
else if (pr && k.textContent.indexOf(pr) !== 0) k.textContent = pr + (k.textContent ? ' · ' + k.textContent : '');
p.remove();
});
document.querySelectorAll('#bagage-landing .hero .meta:not(.bg-meta)').forEach(m => {
const kids = [...m.children];
const thema = kids.find(k => k.classList.contains('tag'));
const prijs = kids.find(k => k.classList.contains('price'));
const besch = kids.find(k => /^beschikbaar/i.test(k.textContent.trim()));
const soort = kids.find(k => k !== thema && k !== prijs && k !== besch && k.getAttribute('aria-hidden') !== 'true' && k.textContent.trim());
const nieuw = [];
if (soort) { const s = document.createElement('span'); s.className = 'bm-soort'; s.textContent = soortTekst(soort.textContent); nieuw.push(s); }
if (thema) { const s = document.createElement('span'); s.className = 'bm-thema'; s.textContent = thema.textContent.trim(); nieuw.push(s); }
if (prijs || besch) {
const s = document.createElement('span'); s.className = 'bm-kader';
const b = besch ? besch.textContent.trim() : '';
s.textContent = [prijs ? prijs.textContent.trim() : '', b ? b.charAt(0).toLowerCase() + b.slice(1) : ''].filter(Boolean).join(' · ');
nieuw.push(s);
}
if (!nieuw.length) return;
m.replaceChildren(...nieuw);
m.classList.add('bg-meta');
});
};
const reeksMeta = () => {
document.querySelectorAll('.bagage-reeks .meta-row:not(.bg-meta)').forEach(m => {
const spans = [...m.querySelectorAll(':scope > span')];
if (!spans.length) return;
spans.forEach((s, i) => {
const t = s.textContent.trim();
if (i > 0 && THEMA.test(t) && !/versie|min|hd|\d/i.test(t)) s.classList.add('bm-thema');
else if (i === 0) s.classList.add('bm-soort');
else s.classList.add('bm-detail');
});
/* thema achteraan, op een eigen regel */
spans.filter(s => s.classList.contains('bm-thema')).forEach(s => m.append(s));
m.classList.add('bg-meta');
});
};
const vlakken = () => {
document.querySelectorAll('body *:not(.bg-kader):not(.bg-beeldlabel)').forEach(e => {
if (e.closest('.bg-meta')) return;
const t = e.textContent.trim();
if (!t || t.length > 45 || e.children.length) return;
const bg = getComputedStyle(e).backgroundColor;
if (!GOUD.test(bg) && !GRIJSVLAK.test(bg)) return;
if (/^(BUTTON|A|INPUT|SELECT)$/.test(e.tagName) || e.closest('button, [role="button"]')) return;
if (e.closest('.partner-visual, .poster, .pk-visual, [class*="visual"], [class*="poster"]') || /pk-type|partner-type/.test(e.className)) { e.classList.add('bg-beeldlabel'); return; }
e.classList.add('bg-kader');
if (opDonker(e)) e.classList.add('op-donker');
});
};
const alles = () => { try { heroMeta(); reeksMeta(); vlakken(); } catch (err) { /* niets */ } };
alles();
let t = 0;
new MutationObserver(() => { clearTimeout(t); t = setTimeout(alles, 300); }).observe(document.documentElement, { childList: true, subtree: true });
addEventListener('load', alles);
})();
/* Logo in de eigen footer (december 2026): groter en in de inktkleur van de site i.p.v. blauwgrijs */
if (!document.getElementById('bagage-footlogo')) {
const fl = document.createElement('style');
fl.id = 'bagage-footlogo';
fl.textContent = '.site-footer .foot-brand img,.site-footer img.foot-logo{filter:brightness(0)!important;opacity:.85;max-height:none!important;height:72px!important;width:auto!important}';
document.head.append(fl);
}
/* Gsm (december 2026): geen zijwaarts vegen meer. Zijwaarts scrollen werkte eerder remmend: op gsm scrol je alleen naar beneden.
   - Onze keuzes van de maand: raster van 2 kolommen
   - Reeksen & dossiers: kaarten onder elkaar
   - Shorts: de eerste 4 in 2 kolommen, met eronder "Alle shorts bekijken" (opent de schermvullende Shorts-pagina)
   - Catalogus: per thema de eerste 4 titels in 2 kolommen; "Alles bekijken (n)" toont de rest */
if ((document.getElementById('bagage-landing') || document.querySelector('.bagage-catalogus')) && !document.getElementById('bagage-home-vegen')) {
const hs = document.createElement('style');
hs.id = 'bagage-home-vegen';
hs.textContent = '#bagage-landing .partner-visual img{position:absolute;inset:0}' +
'#bagage-landing #shorts .bg-alle-shorts{display:none;margin-top:26px;align-items:center;gap:8px;padding-bottom:4px;border-bottom:2px solid #ef6a28;color:var(--ink,#1a1a18);font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;text-decoration:none}' +
'@media(max-width:820px){' +
'#bagage-landing #selectie .posters{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-flow:row!important;overflow:visible!important;gap:36px 14px!important;margin-right:0!important;padding-right:0!important}' +
'#bagage-landing .partner-row{grid-template-columns:1fr!important;grid-auto-flow:row!important;overflow:visible!important;gap:40px!important;margin-right:0!important;padding-right:0!important}' +
'#bagage-landing .shorts-track{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-flow:row!important;grid-auto-columns:auto!important;overflow:visible!important;gap:14px!important;scroll-snap-type:none!important}' +
'#bagage-landing .shorts-track>.short:nth-child(n+5){display:none!important}' +
'#bagage-landing #shorts .shorts-nav{display:none!important}' +
'#bagage-landing #shorts .bg-alle-shorts{display:inline-flex}' +
'#bagage-landing #selectie .mobile-desc{display:none!important}' +
'.bagage-catalogus .row-track{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-flow:row!important;grid-auto-columns:auto!important;overflow:visible!important;gap:36px 14px!important;scroll-snap-type:none!important}' +
'.bagage-catalogus .row-track>.card:nth-child(n+5){display:none!important}' +
'.bagage-catalogus .row-nav{display:none!important}' +
'}' +
'';
document.head.append(hs);
const alleShorts = () => {
const tr = document.querySelector('#bagage-landing .shorts-track');
if (!tr || tr.parentElement.querySelector('.bg-alle-shorts')) return;
const a = document.createElement('a');
a.className = 'bg-alle-shorts';
a.href = '/' + ((top.location.pathname.split('/')[1] || '').match(/^[a-z]{2}$/) ? top.location.pathname.split('/')[1] : 'nl') + '/pages/shorts';
a.target = '_top';
a.innerHTML = 'Alle shorts bekijken <span aria-hidden="true">→</span>';
tr.after(a);
};
alleShorts();
setTimeout(alleShorts, 2000);
}
/* Shorts opwarmen (zie __bagageWarmShorts) */
const isShortsLink = a => a && /\/pages\/shorts(\/|\?|$)/.test(a.getAttribute('href') || '');
const warm = () => { try { top.__bagageWarmShorts && top.__bagageWarmShorts(); } catch (err) { /* geen toegang */ } };
['pointerdown', 'touchstart', 'mouseover'].forEach(ev => document.addEventListener(ev, e => { if (isShortsLink(e.target.closest && e.target.closest('a[href]'))) warm(); }, { passive: true, capture: true }));
setTimeout(() => { if ([...document.querySelectorAll('a[href]')].some(isShortsLink) || document.querySelector('.short')) warm(); }, 1500);
document.addEventListener('click', e => {
if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
const a = e.target.closest && e.target.closest('a[href]');
if (!a || a.hasAttribute('download') || /^#/.test(a.getAttribute('href'))) return;
const tg = a.getAttribute('target');
if (tg && !/^_(top|self|parent)$/.test(tg)) return;
let u;
try { u = new URL(a.href, top.location.href); } catch (err) { return; }
if (u.origin !== top.location.origin) return;
/* Links zonder taal (bv. /episodes/...) lieten de hele site opnieuw laden en daarna nog eens omleiden naar /nl/...:
   taal ervoor zetten, zodat ook die links binnen de site openen (sneller) */
if (/^\/(episodes|movies|series|shows|pages|search)(\/|$)/.test(u.pathname)) u.pathname = '/' + ((top.location.pathname.split('/')[1] || '').match(/^[a-z]{2}$/) ? top.location.pathname.split('/')[1] : 'nl') + u.pathname;
if (!/^\/[a-z]{2}(\/|$)/.test(u.pathname)) return;
if (u.pathname === top.location.pathname) return;
if (top.__bagageGo && top.__bagageGo(u.pathname + u.search + u.hash)) e.preventDefault();
});
})();
/* =========================================================
   ALLES GRATIS (december 2026): alle titels op Bagage zijn gratis, na een gratis registratie.
   Op Home (#bagage-landing) en in de catalogus (.bagage-catalogus) wordt elk prijslabel op de kaarten
   ("11,99 € · 3 credits", "3,99 € · 1 credit") vervangen door "Gratis"; in het kader van de hero
   blijft alleen "Gratis" (plus bv. "beschikbaar tot …"). Zo hoeft de geplakte code in Revidd niet te veranderen.
   Terug naar verhuur: ALLES_GRATIS = false. (De partnerpagina's hebben dezelfde schakelaar in reekspagina.js.)
   ========================================================= */
(() => {
const ALLES_GRATIS = true;
if (!ALLES_GRATIS) return;
const BETAALD = /€|credit|EUR\s*\d/i;
const zet = () => {
document.querySelectorAll('#bagage-landing .price, .bagage-catalogus .price').forEach(p => {
if (p.classList.contains('bm-kader')) return;
if (BETAALD.test(p.textContent)) p.textContent = 'Gratis';
});
document.querySelectorAll('#bagage-landing .bm-kader').forEach(k => {
const t = k.textContent;
if (!BETAALD.test(t)) return;
const rest = t.split(' · ').map(x => x.trim()).filter(x => x && !BETAALD.test(x) && !/^\d+\s*(maand|maanden|dag|dagen|week|weken|jaar)$/i.test(x));
k.textContent = ['Gratis', ...rest].join(' · ');
});
};
let wacht = false;
const plan = () => { if (wacht) return; wacht = true; requestAnimationFrame(() => { wacht = false; zet(); }); };
zet();
if (document.body) new MutationObserver(plan).observe(document.body, { childList: true, subtree: true, characterData: true });
})();
/* =========================================================
   HAPEREN BOVENAAN BIJ METEEN SCROLLEN (december 2026)
   Revidd zet na het laden van een pagina 1,5 s lang elke 80 ms de pagina terug naar boven, tenzij het bovenste venster
   een aanraking, muiswiel, klik of toets ziet. Op onze eigen pagina's raak je het kader aan; dat ziet het bovenste
   venster niet, dus Revidd bleef de pagina terugtrekken terwijl je al scrolde. Daarom geven we de eerste seconden een
   onschuldig signaal (muiswiel zonder beweging) door aan het bovenste venster: Revidd stopt dan meteen.
   ========================================================= */
(() => {
  let top;
  try { top = window.top; if (top === window || !top.document) return; } catch (e) { return; }
  const t0 = Date.now();
  const meld = () => {
    if (Date.now() - t0 > 6000) return;
    try { top.dispatchEvent(new top.WheelEvent('wheel', { deltaX: 0, deltaY: 0 })); } catch (e) { /* oud */ }
  };
  ['touchstart', 'pointerdown', 'wheel'].forEach(ev => document.addEventListener(ev, meld, { capture: true, passive: true }));
  document.addEventListener('keydown', meld, true);
})();
/* =========================================================
   SNELLE PAGINAWISSEL (december 2026)
   Links in de eigen pagina's (target="_top", bv. "Alle reeksen & dossiers", reekskaarten, Catalogus) lieten de
   browser de héle Revidd-site opnieuw laden: kop, scripts en lettertypes opnieuw, wit/zwart scherm, verspringen.
   Revidd is één app (Next.js) die zelf snel van pagina kan wisselen, zoals bij het menu. Daarom sturen we een klik
   op een link naar een Bagage-pagina door naar die snelle wissel (__bagageGo in het bovenste venster).
   Niet bij: Ctrl/Cmd/Shift/middelste klik, nieuw tabblad (_blank), downloads, ankers op dezelfde pagina,
   andere sites, of als een ander script de klik al afhandelde. Lukt de snelle wissel niet, dan gewoon de oude manier.
   ========================================================= */
(() => {
  let top;
  try { top = window.top; if (top === window || !top.document) return; } catch (e) { return; }
  if (window.__bagageSnelleLinks) return;
  window.__bagageSnelleLinks = 1;
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.hasAttribute('download')) return;
    const base = document.querySelector('base[target]');
    const tg = (a.getAttribute('target') || (base && base.getAttribute('target')) || '').toLowerCase();
    if (tg && tg !== '_top' && tg !== '_parent' && tg !== '_self') return;
    const href = a.getAttribute('href') || '';
    if (href.charAt(0) === '#' || /^(mailto|tel|javascript):/i.test(href)) return;
    let u;
    try { u = new URL(href, top.location.href); } catch (err) { return; }
    const tl = top.location;
    if (u.origin !== tl.origin || !/^\/[a-z]{2}(\/|$)/.test(u.pathname)) return;
    if (u.pathname === tl.pathname && u.search === tl.search) return;
    if (typeof top.__bagageGo !== 'function') return;
    try { if (top.__bagageGo(u.pathname + u.search + u.hash)) e.preventDefault(); } catch (err) { /* oude manier */ }
  });
})();
