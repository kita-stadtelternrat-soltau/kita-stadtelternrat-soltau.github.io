/* Kita-Anmeldung zum Durchklicken.
   Ohne Bibliotheken und ohne Cookies. Es wird nichts gespeichert und nichts verschickt:
   Die Sprache steht nur in der Adresse (?sprache=tr), damit man den Link genau so weitergeben kann.
   Zum Ausprobieren eines anderen Tages: ?heute=2027-01-12
   Bis zum Start der Anmeldung (A.start) steht nur eine Ankündigung da, nur auf Deutsch.
   Den Guide trotzdem ansehen: ?vorschau */
(function () {
  'use strict';

  var A = window.ANMELDUNG;
  var wurzel = document.getElementById('guide');
  if (!A || !wurzel) return;

  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var codes = A.sprachen.map(function (s) { return s.code; });
  var such = new URLSearchParams(location.search);
  var testHeute = /^\d{4}-\d{2}-\d{2}$/.test(such.get('heute') || '') ? such.get('heute') : null;
  var vorschau = such.has('vorschau');

  var sprache = 'de', T = A.texte.de;
  var aktuell = 0, alleZeigen = false, konfettiGezeigt = false;
  var haken = {};
  var schritte = [], segmente = [];
  var leiste, zaehler, modusKnopf, knopfZurueck, knopfWeiter;
  var beobachter = null, vorschauBild = null;
  var ABBRUCH = {};

  // ── Symbole ──
  var STRICH = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  var SVG = {
    vor: '<svg class="g-pfeil g-pfeil-vor" viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    zurueck: '<svg class="g-pfeil g-pfeil-zurueck" viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2.4"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    extern: '<svg class="symbol" viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2.2"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    teilen: '<svg class="symbol" viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2.2"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',
    nochmal: '<svg class="symbol" viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2.4"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v4h4"/></svg>',
    welt: '<svg viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.8 5.7 3.8 9s-1.2 6.3-3.8 9c-2.6-2.7-3.8-5.7-3.8-9S9.4 5.7 12 3z"/></svg>',
    warnung: '<svg viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2.2"><path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.5v.01"/></svg>',
    tipp: '<svg viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2.2"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/></svg>',
    haken: '<svg viewBox="0 0 24 24" ' + STRICH + ' stroke-width="3"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    runter: '<svg viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2.4"><path d="M6 9l6 6 6-6"/></svg>',
    hinunter: '<svg class="g-pfeil" viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2.4"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
    auge: '<svg viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2.4"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>',
    mail: '<svg class="symbol" viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2.2"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3.5 7l8.5 6.5L20.5 7"/></svg>',
    whatsapp: '<svg class="symbol" viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2"><path d="M3.5 20.5l1.4-4.1A8.6 8.6 0 1 1 8.1 19.3z"/><path d="M9.2 8.3c.3 3.2 3.3 6.2 6.5 6.5l.9-1.5-2.1-1.1-.9.9c-1.1-.5-2.2-1.6-2.7-2.7l.9-.9-1.1-2.1z"/></svg>',
    telefon: '<svg class="symbol" viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2.2"><path d="M5 4h3.5l1.8 4.6-2.3 1.4a11 11 0 0 0 6 6l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4z"/></svg>',
    zeiger: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 2.5l16.5 8.8-7.1 1.8-3.5 6.9z" fill="#241F2E" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    kringel: '<svg viewBox="0 0 300 130" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M168 10C88 4 14 26 10 66s70 58 150 56 132-26 130-62S232 2 120 16"/></svg>'
  };
  // Zur Checkliste: Bescheinigung, Kind, Kita, Uhrzeit, Geschwister, Kontakt
  var LISTE_SVG = [
    '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 21c1.4-4 4.2-6 7.5-6s6.1 2 7.5 6"/>',
    '<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5M10 20v-5h4v5"/>',
    '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    '<circle cx="9" cy="8.5" r="3"/><circle cx="16.8" cy="10" r="2.4"/><path d="M3.5 20c.8-3.5 3-5.5 5.5-5.5s4.7 2 5.5 5.5M14.5 15.3c2.6-.7 5 .9 6 4.7"/>',
    '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3.5 7l8.5 6.5L20.5 7"/>'
  ].map(function (p) { return '<svg viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2">' + p + '</svg>'; });
  var ZEIT_SVG = [
    '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4M9.5 15l2 2 3.5-3.5"/>',
    '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3.5 7l8.5 6.5L20.5 7"/>',
    '<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5M10 20v-5h4v5"/>'
  ].map(function (p) { return '<svg viewBox="0 0 24 24" ' + STRICH + ' stroke-width="2.2">' + p + '</svg>'; });
  var BLATT = '<path class="g-papier" d="M32 8h30l14 14v52H32z"/><path d="M62 8v14h14"/>';
  var ZETTEL_SVG = [
    BLATT + '<path class="g-zeilen" d="M40 32h26M40 42h26M40 52h16"/><g class="g-hoppel"><circle class="g-akzent-voll" cx="91" cy="58" r="15"/><path d="M91 50v15M85 59.5l6 6 6-6" stroke="#fff"/></g>',
    BLATT + '<path class="g-zeilen" d="M40 30h26M40 39h26"/><path class="g-unterschrift" pathLength="100" d="M40 60c3-9 7-11 8-4s3 7 6-1 5-7 6 0 4 5 10-2"/><path d="M38 66h32" class="g-zeilen"/>',
    '<rect class="g-papier" x="38" y="4" width="44" height="76" rx="9"/><path d="M55 10h10"/><rect x="46" y="20" width="28" height="36" rx="2"/><path class="g-zeilen" d="M51 30h18M51 37h18M51 44h11"/><circle cx="60" cy="68" r="4"/><circle class="g-blitz" cx="60" cy="38" r="34" fill="#fff" stroke="none"/>',
    '<path d="M26 50v20h68V50"/><g class="g-hoch"><path class="g-akzent" d="M60 58V16M47 29l13-13 13 13"/></g><rect class="g-spur" x="26" y="76" width="68" height="5" rx="2.5" stroke="none"/><rect class="g-lauf" x="26" y="76" width="68" height="5" rx="2.5" stroke="none"/>'
  ].map(function (p) { return '<svg viewBox="0 0 120 84" ' + STRICH + ' stroke-width="3">' + p + '</svg>'; });

  // ── Helfer ──
  function el(tag, attr, kinder) {
    var e = document.createElement(tag);
    if (attr) Object.keys(attr).forEach(function (k) {
      var v = attr[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'html') e.innerHTML = v;
      else if (k === 'text') e.textContent = v;
      else if (k === 'class') e.className = v;
      else e.setAttribute(k, v === true ? '' : v);
    });
    (kinder || []).forEach(function (c) {
      if (c === null || c === undefined || c === '') return;
      e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return e;
  }
  function f(text, werte) { return text.replace(/\{(\w+)\}/g, function (_, k) { return werte[k]; }); }
  function tag(iso) { var t = iso.split('-'); return new Date(+t[0], +t[1] - 1, +t[2]); }
  function heute() { if (testHeute) return tag(testHeute); var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function istRtl() { return A.sprachen.some(function (s) { return s.code === sprache && s.rtl; }); }
  // Zurücksetzen ohne Übergänge, sonst liefe alles sichtbar rückwärts
  function sofort(k, tun) { k.classList.add('g-sofort'); tun(); void k.offsetWidth; k.classList.remove('g-sofort'); }

  function lage() {
    var h = heute();
    var bisStart = Math.round((tag(A.start) - h) / 864e5);
    var bisEnde = Math.round((tag(A.ende) - h) / 864e5);
    if (bisStart > 1) return { art: 'vorher', text: f(T.status.vorher, { n: bisStart }) };
    if (bisStart === 1) return { art: 'vorher', text: T.status.morgen };
    if (bisEnde > 1) return { art: 'offen', text: f(T.status.offen, { n: bisEnde }) };
    if (bisEnde === 1) return { art: 'offen', text: T.status.offen1 };
    if (bisEnde === 0) return { art: 'offen', text: T.status.letzter };
    return { art: 'vorbei', text: T.status.vorbei };
  }
  function warten() { return !vorschau && lage().art === 'vorher'; }

  // ── Sprachen ──
  // Die Übersetzungen enthalten nur Text. Farben, Bilder und Links kommen aus der deutschen Fassung.
  function ergaenzen(L) {
    if (L.ergaenzt) return;
    L.ergaenzt = true;
    A.texte.de.schritte.forEach(function (d, i) {
      var s = L.schritte[i];
      if (!s) { L.schritte[i] = d; return; }
      ['id', 'farbe', 'bild', 'kontakt'].forEach(function (k) { if (s[k] === undefined && d[k] !== undefined) s[k] = d[k]; });
      if (d.link) s.link = { text: (s.link && s.link.text) || d.link.text, href: d.link.href };
      if (d.punkte && s.punkte) s.punkte.forEach(function (p, j) { if (d.punkte[j] && d.punkte[j].link) p.link = d.punkte[j].link; });
    });
  }
  function laden(code, ok, fehler) {
    if (A.texte[code]) { ergaenzen(A.texte[code]); ok(); return; }
    var s = document.createElement('script');
    s.src = 'sprachen/' + code + '.js';
    s.onload = function () { if (A.texte[code]) { ergaenzen(A.texte[code]); ok(); } else if (fehler) fehler(); };
    s.onerror = function () { if (fehler) fehler(); };
    document.head.appendChild(s);
  }
  function wechseln(code) {
    if (code === sprache) return;
    laden(code, function () {
      var y = window.scrollY;
      sprache = code;
      T = A.texte[code];
      bauen();
      window.scrollTo(0, y);
      adresseSetzen();
      var b = wurzel.querySelector('.g-sprachen button[lang="' + code + '"]');
      if (b) b.focus({ preventScroll: true });
    });
  }
  // Spricht der Browser eine unserer Sprachen, bieten wir sie an, statt einfach umzuschalten
  function anbieten() {
    if (sprache !== 'de' || warten()) return;
    var liste = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    var code = null;
    for (var x = 0; x < liste.length; x++) {
      var c = String(liste[x]).slice(0, 2).toLowerCase();
      if (c === 'de') return;
      if (codes.indexOf(c) !== -1) { code = c; break; }
    }
    if (!code) return;
    laden(code, function () {
      if (sprache !== 'de') return;
      var L = A.texte[code];
      var S = A.sprachen.filter(function (s) { return s.code === code; })[0];
      var b = el('button', { type: 'button', class: 'g-angebot', lang: code, dir: S.rtl ? 'rtl' : 'ltr' }, [
        el('span', { text: L.angebot }), el('b', { html: '<span>' + S.name + '</span>' + SVG.vor })
      ]);
      b.addEventListener('click', function () { wechseln(code); });
      var sp = wurzel.querySelector('.g-sprachen');
      if (sp) sp.parentNode.insertBefore(b, sp.nextSibling);
    });
  }

  function adresseSetzen() {
    var q = [];
    if (sprache !== 'de') q.push('sprache=' + sprache);
    if (testHeute) q.push('heute=' + testHeute);
    if (vorschau) q.push('vorschau');
    var url = location.pathname + (q.length ? '?' + q.join('&') : '') + (aktuell > 0 ? '#schritt-' + (aktuell + 1) : '');
    try { history.replaceState(null, '', url); } catch (e) { /* file:// erlaubt das nicht immer */ }
  }

  // ── Aufbau ──
  function bauen() {
    schritte.forEach(stoppen);
    if (vorschauBild) { stoppen(vorschauBild); vorschauBild = null; }
    if (beobachter) { beobachter.disconnect(); beobachter = null; }
    wurzel.textContent = '';
    wurzel.setAttribute('lang', sprache);
    wurzel.setAttribute('dir', istRtl() ? 'rtl' : 'ltr');
    document.title = T.seitentitel + ' · Kita-Stadtelternrat Soltau';
    schritte = [];
    segmente = [];
    wurzel.appendChild(bauKopf());
    if (warten()) {
      wurzel.appendChild(bauWarten());
      wurzel.appendChild(bauHinweis());
      return;
    }
    wurzel.appendChild(bauFuehrung());
    wurzel.appendChild(bauHinweis());
    modusSetzen();
  }

  function formularKnopf(l, voll) {
    var text = l.art === 'offen' ? T.knopf.formular : l.art === 'vorher' ? T.knopf.formularBald : T.knopf.stadt;
    return el('a', { class: 'knopf' + (voll ? ' knopf-voll' : ''), href: A.formular, target: '_blank', rel: 'noopener', html: '<span>' + text + '</span>' + SVG.extern });
  }
  function teilenKnopf() {
    var b = el('button', { type: 'button', class: 'knopf', html: SVG.teilen + '<span>' + T.knopf.teilen + '</span>' });
    b.addEventListener('click', function () {
      var url = location.href.split('#')[0];
      if (navigator.share) { navigator.share({ title: T.seitentitel, url: url }).catch(function () {}); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          var span = b.querySelector('span');
          span.textContent = T.knopf.kopiert;
          setTimeout(function () { span.textContent = T.knopf.teilen; }, 2200);
        });
      }
    });
    return b;
  }

  function bauKopf() {
    var l = lage();
    var held = el('section', { class: 'g-held g-' + l.art });
    var raster = el('div', { class: 'huelle g-held-raster' });
    var text = el('div', { class: 'g-held-text' });

    if (!warten()) {
      var sp = el('div', { class: 'g-sprachen', role: 'group', 'aria-label': T.sprache }, [el('span', { class: 'g-welt', html: SVG.welt })]);
      A.sprachen.forEach(function (s) {
        var b = el('button', { type: 'button', lang: s.code, dir: s.rtl ? 'rtl' : 'ltr', 'aria-pressed': s.code === sprache ? 'true' : 'false', text: s.name });
        b.addEventListener('click', function () { wechseln(s.code); });
        sp.appendChild(b);
      });
      text.appendChild(sp);
      if (T.hinweisUebersetzung) text.appendChild(el('p', { class: 'g-uebersetzt', text: T.hinweisUebersetzung }));
    }

    text.appendChild(el('p', { class: 'dachzeile einblenden', style: '--d:.05s' }, [el('i'), T.dach]));
    var W = warten() ? T.warten : null;
    var h1 = el('h1', { class: 'g-titel' });
    (W ? W.titel : T.titel).split(' ').forEach(function (w, i) {
      if (i) h1.appendChild(document.createTextNode(' '));
      h1.appendChild(el('span', { class: 'wort' }, [el('span', { style: '--i:' + i, text: w })]));
    });
    text.appendChild(h1);
    text.appendChild(el('p', { class: 'g-unter einblenden', style: '--d:.45s', html: W ? W.unter : T.unter }));

    if (W) {
      var hin = el('a', { class: 'knopf knopf-voll', href: '#g-jetzt', html: '<span>' + W.knopf + '</span>' + SVG.hinunter });
      hin.addEventListener('click', function (e) {
        var ziel = document.getElementById('g-jetzt');
        if (!ziel) return;
        e.preventDefault();
        ziel.scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth', block: 'start' });
      });
      text.appendChild(el('div', { class: 'knoepfe einblenden', style: '--d:.6s' }, [hin, teilenKnopf()]));
    } else {
      var los = el('button', { type: 'button', class: 'knopf knopf-voll', html: '<span>' + T.knopf.start + '</span>' + SVG.vor });
      los.addEventListener('click', function () { zeigen(0, 1, true); hinscrollen(); });
      text.appendChild(el('div', { class: 'knoepfe einblenden', style: '--d:.6s' }, [los, formularKnopf(l)]));
      text.appendChild(el('p', { class: 'g-offen-lassen einblenden', style: '--d:.7s', text: T.offenLassen }));
    }
    raster.appendChild(text);

    raster.appendChild(el('div', { class: 'g-blatt-buehne' }, [
      el('i', { class: 'g-blatt-hinten', 'aria-hidden': 'true' }),
      el('i', { class: 'g-blatt-hinten zwei', 'aria-hidden': 'true' }),
      el('div', { class: 'g-blatt' }, [
        el('div', { class: 'g-blatt-kopf' }, [el('i', { 'aria-hidden': 'true' }), el('i', { 'aria-hidden': 'true' }), el('span', { text: T.bild.monat })]),
        el('div', { class: 'g-blatt-zahl' }, [el('b', { dir: 'ltr', text: T.bild.spanne }), el('span', { class: 'g-kringel', html: SVG.kringel })]),
        el('p', { class: 'g-lage' }, [el('i', { 'aria-hidden': 'true' }), el('span', { text: l.text })])
      ])
    ]));
    held.appendChild(raster);
    return held;
  }

  // ── Ankündigung bis zum Start ──
  var JETZT_SVG = [LISTE_SVG[0], LISTE_SVG[2], ZEIT_SVG[0]];
  function bauWarten() {
    var W = T.warten;
    var teil = el('div', { class: 'g-warten' });

    // Ein Blick hinein: die neun Schritte und das Formular, das sich von selbst ausfüllt
    var a = el('article', { class: 'g-schritt g-vorschau', style: '--c: var(--gruen)', 'aria-labelledby': 'g-h-vorschau' });
    a.appendChild(el('div', { class: 'g-kopfteil' }, [
      el('p', { class: 'dachzeile g-stufe', style: '--n:0' }, [el('i', { html: SVG.auge }), W.vorschauDach]),
      el('h2', { id: 'g-h-vorschau', class: 'g-stufe', style: '--n:1', text: W.vorschauTitel }),
      el('p', { class: 'g-intro g-stufe', style: '--n:2', text: W.vorschauText })
    ]));
    var ol = el('ol', { class: 'g-teaser' });
    T.schritte.forEach(function (s, i) {
      ol.appendChild(el('li', { class: 'g-stufe', style: '--c: var(--' + s.farbe + '); --n:' + (i + 3) + '; --k:' + i }, [
        el('b', { 'aria-hidden': 'true', text: String(i + 1) }), el('span', { text: s.titel })
      ]));
    });
    a.appendChild(el('div', { class: 'g-inhalt' }, [ol]));
    var buehne = el('div', { class: 'g-buehne g-buehne-formEltern', 'aria-hidden': 'true', dir: 'ltr', lang: 'de' });
    a.bild = BILDER.formEltern(a, T.schritte[3]);
    buehne.appendChild(a.bild.k);
    a.appendChild(el('div', { class: 'g-bild' }, [buehne, el('p', { class: 'g-bild-hinweis', text: T.beispielHinweis })]));
    teil.appendChild(el('section', { class: 'huelle g-vorschau-teil', 'aria-label': W.vorschauTitel }, [a]));
    vorschauBild = a;

    // Was ihr jetzt schon tun könnt
    var jetzt = el('section', { class: 'huelle g-jetzt', id: 'g-jetzt', 'aria-labelledby': 'g-h-jetzt' });
    jetzt.appendChild(el('p', { class: 'dachzeile' }, [el('i'), W.jetztDach]));
    jetzt.appendChild(el('h2', { id: 'g-h-jetzt', class: 'g-jetzt-titel', text: W.jetztTitel }));
    var farben = ['gelb', 'gruen', 'rot'];
    var links = [
      { href: A.bescheinigung, text: T.vorlageLink, extern: true },
      { href: '../#kitas', text: W.kitasLink || T.schritte[1].link.text }
    ];
    var raster = el('div', { class: 'g-jetzt-raster' });
    W.jetzt.forEach(function (p, i) {
      var L = links[i];
      raster.appendChild(el('article', { class: 'g-jetzt-karte', style: '--c: var(--' + farben[i] + '); --n:' + i }, [
        el('span', { class: 'g-jetzt-symbol', html: JETZT_SVG[i] }),
        el('h3', { text: p.t }),
        el('p', { text: p.d }),
        L ? el('a', L.extern ? { class: 'g-link', href: L.href, target: '_blank', rel: 'noopener', html: '<span>' + L.text + '</span>' + SVG.vor }
                             : { class: 'g-link', href: L.href, html: '<span>' + L.text + '</span>' + SVG.vor }) : null
      ]));
    });
    jetzt.appendChild(raster);

    var K = T.kontakt;
    jetzt.appendChild(el('div', { class: 'g-kontakt g-jetzt-kontakt' }, [
      el('h3', { text: W.fragen }),
      el('div', { class: 'knoepfe' }, [
        el('a', { class: 'knopf knopf-voll', href: 'mailto:kita.ster.soltau@gmail.com', html: SVG.mail + '<span>' + K.mail + '</span>' }),
        el('a', { class: 'knopf', href: 'https://wa.me/491743477056', html: SVG.whatsapp + '<span>' + K.whatsapp + '</span>' }),
        el('a', { class: 'knopf', href: 'tel:+491743477056', 'aria-label': K.telefon + ': 0174 3477056', html: SVG.telefon + '<span dir="ltr">0174 3477056</span>' })
      ])
    ]));
    teil.appendChild(jetzt);

    // Einblenden, wenn es ins Bild kommt. Das Formular läuft in Schleife, solange es zu sehen ist.
    var karten = [].slice.call(raster.children);
    if (!('IntersectionObserver' in window)) {
      karten.forEach(function (k) { k.classList.add('da'); });
      a.classList.add('rein-vor');
      a.bild.endstand();
      return teil;
    }
    beobachter = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        var z = e.target;
        if (z === buehne) {
          if (e.isIntersecting && !a.laeuft) { a.laeuft = true; starten(a, true); }
          else if (!e.isIntersecting && a.laeuft) { a.laeuft = false; stoppen(a); }
        } else if (e.isIntersecting) {
          z.classList.add(z === a ? 'rein-vor' : 'da');
          beobachter.unobserve(z);
        }
      });
    }, { threshold: 0.15 });
    beobachter.observe(a);
    beobachter.observe(buehne);
    karten.forEach(function (k) { beobachter.observe(k); });
    return teil;
  }

  function bauFuehrung() {
    var n = T.schritte.length;
    var teil = el('section', { class: 'g-fuehrung huelle', 'aria-label': T.dach });
    leiste = el('div', { class: 'g-leiste' });
    var seg = el('div', { class: 'g-segmente' });
    T.schritte.forEach(function (s, i) {
      var b = el('button', { type: 'button', style: '--c: var(--' + s.farbe + ')', 'aria-label': f(T.schrittVon, { i: i + 1, n: n }) + ': ' + s.titel }, [el('i')]);
      b.addEventListener('click', function () {
        if (alleZeigen) { schritte[i].scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth', block: 'start' }); return; }
        zeigen(i, i >= aktuell ? 1 : -1, true);
        hinscrollen();
      });
      seg.appendChild(b);
      segmente.push(b);
    });
    zaehler = el('span', { class: 'g-zaehler', 'aria-live': 'polite' });
    modusKnopf = el('button', { type: 'button', class: 'g-modus' });
    modusKnopf.addEventListener('click', function () { alleZeigen = !alleZeigen; modusSetzen(); });
    leiste.appendChild(seg);
    leiste.appendChild(el('div', { class: 'g-leiste-unten' }, [zaehler, modusKnopf]));
    teil.appendChild(leiste);

    var liste = el('div', { class: 'g-schritte' });
    T.schritte.forEach(function (s, i) {
      var a = bauSchritt(s, i);
      liste.appendChild(a);
      schritte.push(a);
    });
    teil.appendChild(liste);

    // Wischen auf dem Handy
    var sx = null, sy = 0;
    liste.addEventListener('touchstart', function (e) {
      if (alleZeigen || e.touches.length !== 1) { sx = null; return; }
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });
    liste.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      sx = null;
      if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
      if ((dx < 0) !== istRtl()) weiter(true); else zurueck();
    }, { passive: true });

    knopfZurueck = el('button', { type: 'button', class: 'knopf', html: SVG.zurueck + '<span>' + T.knopf.zurueck + '</span>' });
    knopfWeiter = el('button', { type: 'button', class: 'knopf knopf-voll' });
    knopfZurueck.addEventListener('click', zurueck);
    knopfWeiter.addEventListener('click', function () { weiter(false); });
    teil.appendChild(el('div', { class: 'g-nav' }, [knopfZurueck, knopfWeiter]));
    return teil;
  }

  function bauSchritt(s, i) {
    var a = el('article', { class: 'g-schritt', id: 'schritt-' + (i + 1), style: '--c: var(--' + s.farbe + ')', 'aria-labelledby': 'g-h-' + i });
    var kopf = el('div', { class: 'g-kopfteil' });
    kopf.appendChild(el('p', { class: 'dachzeile g-stufe', style: '--n:0' }, [el('i', { text: String(i + 1) }), s.dach]));
    kopf.appendChild(el('h2', { id: 'g-h-' + i, tabindex: '-1', class: 'g-stufe', style: '--n:1', text: s.titel }));
    if (s.text) kopf.appendChild(el('p', { class: 'g-intro g-stufe', style: '--n:2', html: s.text }));
    a.appendChild(kopf);

    var inhalt = el('div', { class: 'g-inhalt' });
    var nr = 3;
    if (s.punkte) {
      var ol = el('ol', { class: 'g-punkte' });
      s.punkte.forEach(function (p, j) {
        var d = p.d;
        if (p.link === 'bescheinigung') d += ' <a href="' + A.bescheinigung + '" target="_blank" rel="noopener">' + T.vorlageLink + '</a>';
        ol.appendChild(el('li', { class: 'g-punkt g-stufe', style: '--n:' + (nr++), 'data-nr': String(j + 1) }, [
          el('b', { class: 'g-nr', 'aria-hidden': 'true', text: String(j + 1) }),
          el('div', null, [el('h3', { html: p.t }), el('p', { html: d })])
        ]));
      });
      inhalt.appendChild(ol);
    }
    if (s.liste) {
      var ul = el('ul', { class: 'g-liste g-stufe', style: '--n:' + (nr++) });
      s.liste.forEach(function (t, j) {
        var id = 'g-haken-' + j;
        var cb = el('input', { type: 'checkbox', id: id });
        cb.checked = !!haken[j];
        cb.addEventListener('change', function () { haken[j] = cb.checked; if (a.liste) a.liste(true); });
        ul.appendChild(el('li', null, [cb, el('label', { for: id, html: t })]));
      });
      inhalt.appendChild(ul);
      if (s.listeFertig) inhalt.appendChild(el('p', { class: 'g-liste-fertig', 'aria-live': 'polite' }));
    }
    if (s.warnung) inhalt.appendChild(el('p', { class: 'g-warnung g-stufe', style: '--n:' + (nr++), html: SVG.warnung + '<span>' + s.warnung + '</span>' }));
    if (s.tipp) inhalt.appendChild(el('p', { class: 'g-tipp g-stufe', style: '--n:' + (nr++), html: SVG.tipp + '<span>' + s.tipp + '</span>' }));
    if (s.link) inhalt.appendChild(el('p', { class: 'g-stufe', style: '--n:' + (nr++) }, [el('a', { class: 'g-link', href: s.link.href, html: '<span>' + s.link.text + '</span>' + SVG.vor })]));
    if (s.kontakt) {
      var K = T.kontakt;
      inhalt.appendChild(el('div', { class: 'g-kontakt g-stufe', style: '--n:' + (nr++) }, [
        el('h3', { text: K.titel }),
        el('div', { class: 'knoepfe' }, [
          el('a', { class: 'knopf knopf-voll', href: 'mailto:kita.ster.soltau@gmail.com', html: SVG.mail + '<span>' + K.mail + '</span>' }),
          el('a', { class: 'knopf', href: 'https://wa.me/491743477056', html: SVG.whatsapp + '<span>' + K.whatsapp + '</span>' }),
          el('a', { class: 'knopf', href: 'tel:+491743477056', 'aria-label': K.telefon + ': 0174 3477056', html: SVG.telefon + '<span dir="ltr">0174 3477056</span>' })
        ])
      ]));
      inhalt.appendChild(el('div', { class: 'g-schluss g-stufe', style: '--n:' + (nr++) }, [
        el('p', { class: 'g-fertig', text: T.fertig }),
        el('p', { class: 'g-gruss', text: T.gruss }),
        el('div', { class: 'knoepfe' }, [formularKnopf(lage(), false), teilenKnopf()])
      ]));
    }
    a.appendChild(inhalt);

    var formular = /^form/.test(s.bild);
    var bildTeil = el('div', { class: 'g-bild' });
    var buehne = el('div', { class: 'g-buehne g-buehne-' + s.bild, 'aria-hidden': 'true' });
    if (formular) { buehne.setAttribute('dir', 'ltr'); buehne.setAttribute('lang', 'de'); }
    a.bild = BILDER[s.bild](a, s);
    buehne.appendChild(a.bild.k);
    bildTeil.appendChild(buehne);
    if (a.bild.spiel && !ruhig) {
      var noch = el('button', { type: 'button', class: 'g-nochmal', 'aria-label': T.knopf.nochmal, title: T.knopf.nochmal, html: SVG.nochmal });
      noch.addEventListener('click', function () { starten(a); });
      bildTeil.appendChild(noch);
    }
    if (formular) bildTeil.appendChild(el('p', { class: 'g-bild-hinweis', text: T.beispielHinweis }));
    a.appendChild(bildTeil);
    return a;
  }

  function bauHinweis() {
    var h = el('section', { class: 'huelle g-fusshinweis' });
    h.appendChild(el('p', { text: T.hinweisStadt }));
    if (T.hinweisUebersetzung) h.appendChild(el('p', { text: T.hinweisUebersetzung }));
    return h;
  }

  // ── Blättern ──
  function zeigen(i, richtung, fokus) {
    var n = T.schritte.length;
    i = Math.max(0, Math.min(n - 1, i));
    aktuell = i;
    segmente.forEach(function (b, j) {
      b.classList.toggle('fertig', j < i);
      b.classList.toggle('jetzt', j === i);
      if (j === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    zaehler.textContent = f(T.schrittVon, { i: i + 1, n: n });
    knopfZurueck.disabled = i === 0;
    knopfWeiter.innerHTML = i === n - 1 ? SVG.nochmal + '<span>' + T.knopf.vonVorn + '</span>' : '<span>' + T.knopf.weiter + '</span>' + SVG.vor;
    adresseSetzen();
    if (alleZeigen) return;
    schritte.forEach(function (a, j) {
      if (j === i) {
        a.hidden = false;
        a.classList.remove('rein-vor', 'rein-zurueck');
        if (richtung) { void a.offsetWidth; a.classList.add(richtung < 0 ? 'rein-zurueck' : 'rein-vor'); }
        starten(a);
        if (fokus) a.querySelector('h2').focus({ preventScroll: true });
      } else if (!a.hidden) {
        stoppen(a);
        a.hidden = true;
      }
    });
  }
  function weiter(taste) {
    var n = T.schritte.length;
    if (aktuell < n - 1) zeigen(aktuell + 1, 1, true);
    else if (!taste) zeigen(0, -1, true);
    else return;
    hinscrollen();
  }
  function zurueck() {
    if (aktuell === 0) return;
    zeigen(aktuell - 1, -1, true);
    hinscrollen();
  }
  function hinscrollen() {
    var oben = leiste.getBoundingClientRect().top;
    if (oben < 60 || oben > window.innerHeight * 0.55) leiste.scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth', block: 'start' });
  }

  function modusSetzen() {
    wurzel.classList.toggle('g-alle', alleZeigen);
    modusKnopf.textContent = alleZeigen ? T.knopf.einzeln : T.knopf.alle;
    if (beobachter) { beobachter.disconnect(); beobachter = null; }
    if (!alleZeigen) { zeigen(aktuell, 0); return; }
    schritte.forEach(function (a) {
      stoppen(a);
      a.hidden = false;
      a.gespielt = false;
      a.classList.remove('rein-vor', 'rein-zurueck');
    });
    if (!('IntersectionObserver' in window)) { schritte.forEach(function (a) { a.bild.endstand(); }); return; }
    beobachter = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        var a = e.target.closest('.g-schritt');
        if (e.isIntersecting && !a.gespielt) { a.gespielt = true; starten(a); }
        else if (!e.isIntersecting && a.bild.endlos) { stoppen(a); a.gespielt = false; }
      });
    }, { threshold: 0.35 });
    schritte.forEach(function (a) { beobachter.observe(a.querySelector('.g-buehne')); });
  }

  // ── Bilder abspielen ──
  function bild(k, spiel, endstand, zurueck, endlos) {
    return { k: k, spiel: spiel, endstand: endstand, zurueck: zurueck, endlos: !!endlos, lauf: 0 };
  }
  function starten(a, wieder) {
    var b = a.bild;
    var lauf = ++b.lauf;
    punktAn(a, 0);
    b.zurueck();
    if (ruhig || !b.spiel) { b.endstand(); return; }
    var warte = function (ms) {
      return new Promise(function (ok, nein) {
        setTimeout(function () { if (b.lauf === lauf) ok(); else nein(ABBRUCH); }, ms);
      });
    };
    b.spiel(warte).then(function () {
      if (wieder) return warte(3200).then(function () { starten(a, true); });
    }).catch(function (e) { if (e !== ABBRUCH) throw e; });
  }
  function stoppen(a) { if (a.bild) a.bild.lauf++; }
  function punktAn(a, nr) {
    a.querySelectorAll('.g-punkt').forEach(function (li) { li.classList.toggle('hell', +li.getAttribute('data-nr') === nr); });
  }

  function bildKalender(a) {
    var B = T.bild;
    var start = tag(A.start), ende = tag(A.ende), h = heute();
    var k = el('div', { class: 'g-kal' });
    k.appendChild(el('div', { class: 'g-kal-kopf' }, [el('b', { text: B.monat })]));
    var raster = el('div', { class: 'g-kal-raster' });
    B.tage.forEach(function (t) { raster.appendChild(el('span', { class: 'g-kal-wt', text: t })); });
    var leer = (new Date(start.getFullYear(), start.getMonth(), 1).getDay() + 6) % 7;
    for (var x = 0; x < leer; x++) raster.appendChild(el('span'));
    var tage = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
    for (var d = 1; d <= tage; d++) {
      var datum = new Date(start.getFullYear(), start.getMonth(), d);
      var drin = datum >= start && datum <= ende;
      var klasse = 'g-kal-tag' + (drin ? ' drin' : '') + (+datum === +start ? ' anfang' : '') + (+datum === +ende ? ' schluss' : '') + (+datum === +h ? ' heute' : '');
      raster.appendChild(el('span', { class: klasse, style: '--n:' + d + (drin ? ';--m:' + (d - start.getDate()) : '') }, [el('b', { text: String(d) })]));
    }
    k.appendChild(raster);
    k.appendChild(el('div', { class: 'g-kal-legende' }, [
      el('span', { class: 'anfang' }, [el('i'), B.kalenderStart]),
      el('span', { class: 'schluss' }, [el('i'), B.kalenderFrist])
    ]));
    return bild(k, async function (warte) {
      await warte(80);
      k.classList.add('los');
      await warte(900); punktAn(a, 1);
      await warte(1800); punktAn(a, 2);
      await warte(1800); punktAn(a, 3);
      await warte(2600); punktAn(a, 0);
    }, function () { k.classList.add('los'); }, function () { sofort(k, function () { k.classList.remove('los'); }); });
  }

  function bildListe(a, s) {
    var n = s.liste.length;
    var k = el('div', { class: 'g-orbit' });
    var ring = el('div', { class: 'g-ring', html: '<svg viewBox="0 0 120 120"><circle class="g-ring-grund" cx="60" cy="60" r="50"/><circle class="g-ring-voll" cx="60" cy="60" r="50" pathLength="100"/></svg>' });
    var zahl = el('b', { class: 'g-ring-zahl', dir: 'ltr' });
    var mitte = el('div', { class: 'g-ring-mitte' }, [zahl, el('span', { class: 'g-ring-haken', html: SVG.haken })]);
    ring.appendChild(mitte);
    k.appendChild(ring);
    var symbole = s.liste.map(function (_, j) {
      var w = (-90 + j * 360 / n) * Math.PI / 180;
      var sym = el('i', { class: 'g-sym', style: 'left:' + (50 + Math.cos(w) * 42).toFixed(2) + '%;top:' + (50 + Math.sin(w) * 42).toFixed(2) + '%;--n:' + j, html: LISTE_SVG[j % LISTE_SVG.length] });
      k.appendChild(sym);
      return sym;
    });
    var kreis = ring.querySelector('.g-ring-voll');
    var warVoll = false;
    a.liste = function (echt) {
      var x = 0;
      symbole.forEach(function (sym, j) { var an = !!haken[j]; sym.classList.toggle('an', an); if (an) x++; });
      kreis.style.strokeDashoffset = String(100 - x / n * 100);
      zahl.textContent = x + '/' + n;
      var voll = x === n;
      k.classList.toggle('voll', voll);
      var meldung = a.querySelector('.g-liste-fertig');
      if (meldung) meldung.textContent = voll ? s.listeFertig : '';
      if (voll && echt && !warVoll) konfetti(ring);
      warVoll = voll;
    };
    a.liste(false);
    return bild(k, async function (warte) { await warte(60); k.classList.add('los'); },
      function () { k.classList.add('los'); },
      function () { sofort(k, function () { k.classList.remove('los'); }); });
  }

  function bildZettel(a) {
    var k = el('div', { class: 'g-zettel' });
    var kacheln = T.bild.zettel.map(function (t, j) {
      var kk = el('div', { class: 'g-kachel g-kachel-' + (j + 1) }, [
        el('div', { class: 'g-kachel-bild', html: ZETTEL_SVG[j] }),
        el('p', null, [el('b', { text: String(j + 1) }), el('span', { text: t })]),
        el('span', { class: 'g-kachel-ok', html: SVG.haken })
      ]);
      k.appendChild(kk);
      return kk;
    });
    function setze(j) {
      kacheln.forEach(function (kk, m) { kk.classList.toggle('an', m === j); kk.classList.toggle('erledigt', m < j || j === 4); });
      punktAn(a, j + 1);
    }
    return bild(k, async function (warte) {
      await warte(350);
      for (;;) {
        for (var j = 0; j < 4; j++) { setze(j); await warte(2300); }
        setze(4); await warte(1800);
      }
    }, function () { kacheln.forEach(function (kk) { kk.classList.add('erledigt'); }); },
      function () { sofort(k, function () { kacheln.forEach(function (kk) { kk.classList.remove('an', 'erledigt'); }); }); }, true);
  }

  function bildZeit(a) {
    var k = el('div', { class: 'g-zeit' });
    var ol = el('ol');
    T.bild.zeit.forEach(function (z, j) {
      ol.appendChild(el('li', { style: '--n:' + j }, [
        el('i', { class: 'g-zeit-punkt', html: ZEIT_SVG[j] }),
        el('div', null, [el('b', { text: z.d }), el('span', { text: z.t })])
      ]));
    });
    k.appendChild(el('span', { class: 'g-zeit-linie' }));
    k.appendChild(ol);
    var punkte = [].slice.call(ol.children);
    return bild(k, async function (warte) {
      await warte(80);
      k.classList.add('los');
      for (var j = 0; j < punkte.length; j++) {
        await warte(j ? 900 : 450);
        punkte[j].classList.add('an');
        if (j < 2) punktAn(a, j + 1);
      }
      await warte(500);
      if (!konfettiGezeigt) { konfettiGezeigt = true; konfetti(punkte[punkte.length - 1]); }
      await warte(1400); punktAn(a, 3);
      await warte(1800); punktAn(a, 4);
      await warte(2400); punktAn(a, 0);
    }, function () { k.classList.add('los'); punkte.forEach(function (p) { p.classList.add('an'); }); },
      function () { sofort(k, function () { k.classList.remove('los'); punkte.forEach(function (p) { p.classList.remove('an'); }); }); });
  }

  // ── Nachgebautes Formular: ein Zeiger füllt Feld für Feld aus ──
  function bildFormular(a, teil, titel, felder, letzterPunkt) {
    var k = el('div', { class: 'g-fenster' });
    k.appendChild(el('div', { class: 'g-fenster-kopf' }, [el('i'), el('i'), el('i'), el('span', { class: 'g-beispiel', lang: sprache, dir: 'auto', text: T.beispiel })]));
    var innen = el('div', { class: 'g-fenster-innen' });
    innen.appendChild(el('div', { class: 'g-teil' }, [el('b', { text: teil }), el('span', { text: titel })]));
    felder.forEach(function (fd, x) {
      fd.k = feldBauen(fd, x >= felder.length - 2 && x > 1);
      innen.appendChild(fd.k);
    });
    k.appendChild(innen);
    var zeiger = el('div', { class: 'g-zeiger', html: SVG.zeiger });
    k.appendChild(zeiger);
    if (felder.some(function (fd) { return fd.art === 'knopf'; })) {
      k.appendChild(el('div', { class: 'g-erfolg' }, [el('span', { html: SVG.haken }), el('b', { text: 'Gesendet' })]));
    }

    function hin(e) {
      var r = e.getBoundingClientRect(), fr = k.getBoundingClientRect();
      var x = r.left - fr.left + Math.min(r.width / 2, 46), y = r.top - fr.top + r.height * 0.62;
      zeiger.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
    }
    function klick() { zeiger.classList.remove('klick'); void zeiger.offsetWidth; zeiger.classList.add('klick'); }
    function notiz(fd) {
      var n = fd.k.querySelector('.g-notiz');
      if (n) n.classList.add('da');
      if (fd.nr) punktAn(a, fd.nr);
    }
    function setzeAuswahl(fd) {
      var t = fd.k.querySelector('.g-getippt'), o = fd.optionen[fd.wert];
      t.classList.remove('g-platzhalter');
      t.textContent = '';
      if (o === null) t.appendChild(el('i', { class: 'g-skelett', style: 'width:' + [64, 50, 72, 56][fd.wert % 4] + '%' }));
      else t.textContent = o;
    }
    function leeren(fd) {
      var e = fd.k;
      e.classList.remove('offen', 'fokus', 'auf', 'laedt', 'fertig', 'gedrueckt', 'bonus-da');
      e.querySelectorAll('.an, .da').forEach(function (x) { x.classList.remove('an', 'da'); });
      var t = e.querySelector('.g-getippt');
      if (t) { t.textContent = fd.art === 'auswahl' ? 'Bitte auswählen' : ''; t.classList.add('g-platzhalter'); }
    }
    function fuellen(fd) {
      var e = fd.k;
      e.classList.add('offen');
      var optionen = e.querySelectorAll('.g-option');
      if (fd.art === 'wahl') optionen[fd.wert].classList.add('an');
      if (fd.art === 'haken') fd.wert.forEach(function (w) { optionen[w].classList.add('an'); });
      if (fd.art === 'text') { var t = e.querySelector('.g-getippt'); t.textContent = fd.wert; t.classList.remove('g-platzhalter'); }
      if (fd.art === 'auswahl') setzeAuswahl(fd);
      if (fd.art === 'datei') e.classList.add('laedt', 'fertig');
      if (fd.bonus) e.classList.add('bonus-da');
      var n = e.querySelector('.g-notiz');
      if (n) n.classList.add('da');
    }
    function zurueck() {
      sofort(k, function () {
        felder.forEach(leeren);
        k.classList.remove('blitz', 'fertig');
        zeiger.classList.remove('da', 'klick');
      });
    }
    zurueck();

    async function spiel(warte) {
      zeiger.style.transform = 'translate(' + (k.clientWidth - 34) + 'px,' + (k.clientHeight - 24) + 'px)';
      await warte(400);
      zeiger.classList.add('da');
      for (var x = 0; x < felder.length; x++) {
        var fd = felder[x], e = fd.k, z;
        if (fd.verdeckt) { e.classList.add('offen'); await warte(320); }
        if (fd.art === 'gruppe') { notiz(fd); await warte(1000); continue; }
        if (fd.blitz) {
          notiz(fd);
          await warte(700);
          k.classList.remove('blitz'); void k.offsetWidth; k.classList.add('blitz');
          await warte(1000);
        }
        var optionen = e.querySelectorAll('.g-option');
        var ziele = fd.art === 'haken' ? fd.wert.map(function (w) { return optionen[w]; })
          : fd.art === 'wahl' ? [optionen[fd.wert]]
          : [e.querySelector('.g-datei-knopf, .g-senden, .g-eingabe')];
        for (z = 0; z < ziele.length; z++) {
          hin(ziele[z]);
          await warte(620);
          klick();
          if (fd.art === 'wahl' || fd.art === 'haken') ziele[z].classList.add('an');
          await warte(180);
        }
        if (fd.art === 'text') {
          e.classList.add('fokus');
          var t = e.querySelector('.g-getippt');
          t.textContent = '';
          t.classList.remove('g-platzhalter');
          for (z = 0; z < fd.wert.length; z++) { t.textContent += fd.wert[z]; await warte(45 + Math.random() * 50); }
          await warte(250);
          e.classList.remove('fokus');
        }
        if (fd.art === 'auswahl') {
          e.classList.add('auf');
          await warte(380);
          var opt = e.querySelectorAll('.g-klapp span')[fd.wert];
          hin(opt);
          await warte(520);
          opt.classList.add('an');
          klick();
          await warte(240);
          setzeAuswahl(fd);
          e.classList.remove('auf');
          if (fd.bonus) { await warte(350); e.classList.add('bonus-da'); }
        }
        if (fd.art === 'datei') { e.classList.add('laedt'); await warte(1050); e.classList.add('fertig'); }
        if (fd.art === 'knopf') {
          e.classList.add('gedrueckt');
          await warte(220);
          e.classList.remove('gedrueckt');
          await warte(260);
          zeiger.classList.remove('da');
          k.classList.add('fertig');
        }
        if (!fd.blitz) notiz(fd);
        await warte(480);
      }
      if (letzterPunkt) punktAn(a, letzterPunkt);
      await warte(1500);
      zeiger.classList.remove('da');
      await warte(2500);
      punktAn(a, 0);
    }
    return bild(k, spiel, function () { felder.forEach(fuellen); }, zurueck);
  }

  function feldBauen(fd, nachOben) {
    var e = el('div', { class: 'g-feld g-feld-' + fd.art + (fd.verdeckt ? ' verdeckt' : '') + (nachOben ? ' nach-oben' : '') });
    var notiz = fd.notiz ? el('span', { class: 'g-notiz', lang: sprache, dir: 'auto' }, [el('b', { text: String(fd.nr) }), el('span', { text: fd.notiz })]) : null;
    if (fd.art !== 'knopf') e.appendChild(el('div', { class: 'g-feld-kopf' }, [el('span', { class: fd.art === 'gruppe' ? 'g-gruppe-titel' : 'g-feld-label', text: fd.label }), notiz]));
    var wert;
    if (fd.art === 'wahl' || fd.art === 'haken') {
      wert = el('div', { class: 'g-wahl' }, fd.optionen.map(function (o) {
        return el('span', { class: 'g-option' + (fd.art === 'haken' ? ' g-kasten' : '') }, [el('i'), o]);
      }));
    } else if (fd.art === 'text') {
      wert = el('div', { class: 'g-eingabe' + (fd.gross ? ' g-gross' : '') }, [el('span', { class: 'g-getippt' }), el('i', { class: 'g-caret' })]);
    } else if (fd.art === 'auswahl') {
      wert = el('div', { class: 'g-auswahl' }, [
        el('div', { class: 'g-eingabe g-select' }, [el('span', { class: 'g-getippt' }), el('span', { class: 'g-chevron', html: SVG.runter })]),
        el('div', { class: 'g-klapp' }, fd.optionen.map(function (o, j) {
          return el('span', null, [o === null ? el('i', { class: 'g-skelett', style: 'width:' + [64, 50, 72, 56][j % 4] + '%' }) : o]);
        })),
        fd.bonus ? el('span', { class: 'g-bonus', text: '+ Bonus' }) : null
      ]);
    } else if (fd.art === 'datei') {
      wert = el('div', { class: 'g-datei' }, [
        el('span', { class: 'g-datei-knopf', text: 'Datei auswählen' }),
        el('span', { class: 'g-datei-name', html: SVG.haken + '<span>' + fd.datei + '</span>' }),
        el('i', { class: 'g-balken' })
      ]);
    } else if (fd.art === 'knopf') {
      wert = el('div', { class: 'g-knopf-zeile' }, [el('span', { class: 'g-senden', text: fd.label }), notiz]);
    } else {
      wert = el('div', { class: 'g-gruppe-zeilen' }, [el('i'), el('i'), el('i'), el('i')]);
    }
    e.appendChild(wert);
    return e;
  }

  var BILDER = {
    kalender: bildKalender,
    liste: bildListe,
    zettel: bildZettel,
    zeitstrahl: bildZeit,
    formEltern: function (a) {
      var B = T.bild.eltern;
      return bildFormular(a, 'A', 'Sorgeberechtigte', [
        { art: 'wahl', label: 'Familiensituation', optionen: ['Alleinerziehend', 'Zusammenlebend'], wert: 1, nr: 1, notiz: B.status },
        { art: 'wahl', label: 'Berufstätig, in Ausbildung oder Studium?', optionen: ['Ja', 'Nein'], wert: 0, nr: 2, notiz: B.job },
        { art: 'auswahl', label: 'Beschäftigungsumfang', optionen: ['geringfügig (bis 15 Std.)', 'halbtags (16–27 Std.)', 'ganztags (ab 28 Std.)'], wert: 2, nr: 3, notiz: B.umfang, verdeckt: true },
        { art: 'datei', label: 'Dokument hochladen', datei: 'Arbeitgeberbescheinigung.pdf', nr: 4, notiz: B.upload, verdeckt: true },
        { art: 'gruppe', label: '2. Sorgeberechtigte/r', nr: 5, notiz: B.zweiter, verdeckt: true }
      ]);
    },
    formKind: function (a) {
      var B = T.bild.kind;
      return bildFormular(a, 'B', 'Kinderdaten', [
        { art: 'text', label: 'Vorname des Kindes', wert: 'Baby', nr: 1, notiz: B.name },
        { art: 'text', label: 'Nachname', wert: 'Muster' },
        { art: 'haken', label: 'Impfungen (freiwillig)', optionen: ['Masern', 'Tetanus'], wert: [0, 1], nr: 2, notiz: B.masern },
        { art: 'text', label: 'Bisherige Einrichtung', wert: 'Kindertagespflege', nr: 3, notiz: B.vorher }
      ]);
    },
    formBetreuung: function (a) {
      var B = T.bild.betreuung;
      var kitas = [null, null, null, null];
      return bildFormular(a, 'C', 'Betreuungsdaten', [
        { art: 'text', label: 'Datum des Eintritts', wert: '01.08.2027', nr: 1, notiz: B.datum },
        { art: 'auswahl', label: 'Wunscheinrichtung', optionen: kitas, wert: 1, nr: 2, notiz: B.wahl },
        { art: 'auswahl', label: '2. Wahl', optionen: kitas, wert: 2, nr: 2 },
        { art: 'auswahl', label: '3. Wahl', optionen: kitas, wert: 0, nr: 2 },
        { art: 'auswahl', label: 'Betreuungszeit', optionen: ['8:00 bis 12:00 Uhr', '8:00 bis 14:00 Uhr', '8:00 bis 16:00 Uhr'], wert: 2, nr: 3, notiz: B.zeit }
      ], 4);
    },
    formGeschwister: function (a) {
      var B = T.bild.geschwister;
      return bildFormular(a, 'D', 'Geschwisterkinder', [
        { art: 'text', label: 'Vorname des Geschwisterkindes', wert: 'Mia' },
        { art: 'text', label: 'Geburtsdatum', wert: '03.02.2023' },
        { art: 'auswahl', label: 'Aktuelle Einrichtung', optionen: [null, null, null, null], wert: 2, nr: 1, notiz: B.kita, bonus: true }
      ]);
    },
    formAbsenden: function (a) {
      var B = T.bild.absenden;
      return bildFormular(a, 'E', 'Besonderheiten und Absenden', [
        { art: 'text', label: 'Förderbedarf / Allergien', wert: 'Erdnussallergie', nr: 1, notiz: B.besonders, gross: true },
        { art: 'haken', label: 'Datenschutz', optionen: ['Ich habe die Datenschutzhinweise gelesen.'], wert: [0], nr: 2 },
        { art: 'knopf', label: 'Senden', nr: 2, notiz: B.senden, blitz: true }
      ]);
    }
  };

  // ── Konfetti in den Farben der Wachsmalstifte ──
  function konfetti(ziel) {
    if (ruhig || !ziel || !ziel.animate) return;
    var r = ziel.getBoundingClientRect();
    var farben = ['--rot', '--orange', '--gelb', '--gruen', '--hellblau', '--blau'];
    var box = el('div', { class: 'g-konfetti', 'aria-hidden': 'true' });
    document.body.appendChild(box);
    var x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
    for (var i = 0; i < 54; i++) {
      var s = el('i', { style: 'left:' + x0 + 'px;top:' + y0 + 'px;background:var(' + farben[i % 6] + ');' + (i % 3 ? '' : 'border-radius:50%;') });
      box.appendChild(s);
      var w = Math.random() * Math.PI * 2, v = 90 + Math.random() * 200;
      var dx = Math.cos(w) * v, dy = Math.sin(w) * v - 140;
      s.animate([
        { transform: 'translate(-50%,-50%) rotate(0deg) scale(.6)', opacity: 1 },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(' + (Math.random() * 540 - 270) + 'deg) scale(1)', opacity: 1, offset: 0.45 },
        { transform: 'translate(' + (dx * 1.25) + 'px,' + (dy + 340) + 'px) rotate(' + (Math.random() * 900) + 'deg) scale(.9)', opacity: 0 }
      ], { duration: 1500 + Math.random() * 800, easing: 'cubic-bezier(.2,.7,.35,1)', fill: 'forwards' });
    }
    setTimeout(function () { box.remove(); }, 2600);
  }

  // Pfeiltasten blättern, solange die Schritte im Bild sind
  document.addEventListener('keydown', function (e) {
    if (alleZeigen || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var akt = document.activeElement;
    if (akt && /^(INPUT|TEXTAREA|SELECT)$/.test(akt.tagName) && akt.type !== 'checkbox') return;
    var teil = wurzel.querySelector('.g-fuehrung');
    if (!teil) return;
    var r = teil.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    var vor = (e.key === 'ArrowRight') !== istRtl();
    if (vor) weiter(true); else zurueck();
  });

  // ── Los ──
  var wunsch = such.get('sprache');
  var m = /^#schritt-(\d+)$/.exec(location.hash);
  if (m) aktuell = Math.max(0, Math.min(T.schritte.length - 1, +m[1] - 1));
  function los() {
    bauen();
    if (m && leiste && wurzel.contains(leiste)) setTimeout(function () { leiste.scrollIntoView({ block: 'start' }); }, 60);
    anbieten();
  }
  // Die Ankündigung gibt es nur auf Deutsch
  if (wunsch && wunsch !== 'de' && codes.indexOf(wunsch) !== -1 && !warten()) {
    laden(wunsch, function () { sprache = wunsch; T = A.texte[wunsch]; los(); }, los);
  } else {
    los();
  }
})();
