// Startseite: der Hinweis auf die Kita-Anmeldung und das Intro zur Begrüßung.
//
// Hinweis: Die Karte im Startbild (.anmelde-karte) trägt den Zeitraum in data-start und data-ende.
// Vorher zählt sie die Tage bis zum Start, währenddessen bis zum Schluss, danach verschwindet sie.
//
// Intro: Auf Papier malen sechs Wachsmalstifte einen Regenbogen, das Logo wird gezeichnet,
// ein Kalenderblatt fällt unter den Bogen, darunter „Die Kita-Anmeldung kommt!“. Zum Schluss fliegt
// das Logo in die Kopfzeile und das Kalenderblatt in die Karte im Startbild, dann baut sich die Seite auf.
// Ohne Anmeldezeit (nach data-ende) heißt es nur „Schön, dass ihr da seid!“.
// Ob es läuft, entscheidet das kleine Skript im Kopf von index.html (Klasse intro-an).
// Antippen, eine Taste oder „Überspringen“ beendet es sofort.
// Es kommt beim Öffnen und bei jedem Neuladen. Zum Ausprobieren: ?intro=an, ?intro=aus, ?heute=2027-01-10
(function () {
  'use strict';

  var d = document, w = window, html = d.documentElement;
  var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

  function tag(iso) { var t = String(iso).split('-'); return new Date(+t[0], +t[1] - 1, +t[2]); }
  function datum(x) { return x.getDate() + '. ' + MONATE[x.getMonth()]; }
  var testHeute = (/[?&]heute=(\d{4}-\d{2}-\d{2})/.exec(location.search) || [])[1];
  var heute = testHeute ? tag(testHeute) : (function () { var x = new Date(); x.setHours(0, 0, 0, 0); return x; })();

  // ── Hinweis auf die Anmeldung ──
  var karte = d.querySelector('.anmelde-karte');
  var lage = 'keine', start = null, ende = null;
  if (karte) {
    start = tag(karte.getAttribute('data-start'));
    ende = tag(karte.getAttribute('data-ende'));
    var bisStart = Math.round((start - heute) / 864e5);
    var bisEnde = Math.round((ende - heute) / 864e5);
    lage = bisStart > 0 ? 'vorher' : bisEnde >= 0 ? 'offen' : 'vorbei';
    var setze = function (sel, text) { var e = karte.querySelector(sel); if (e) e.textContent = text; };
    if (lage === 'vorbei') {
      karte.hidden = true;
    } else if (lage === 'vorher') {
      var lg = karte.querySelector('.ak-lage span');
      // „bis zum Start“ fällt auf dem Handy weg (.ak-lang), damit es in eine Zeile passt
      if (lg) lg.innerHTML = bisStart === 1 ? 'Morgen geht’s los' : 'Noch ' + bisStart + ' Tage<span class="ak-lang"> bis zum Start</span>';
    } else {
      karte.classList.add('offen');
      setze('.ak-titel', 'Die Anmeldung läuft.');
      setze('.ak-unter', 'Unser Guide geht das Formular der Stadt Schritt für Schritt mit euch durch.');
      var lo = karte.querySelector('.ak-lage span');
      if (lo) lo.innerHTML = bisEnde > 1 ? 'Noch ' + bisEnde + ' Tage Zeit<span class="ak-lang">, bis ' + datum(ende) + '</span>' : bisEnde === 1 ? 'Morgen ist der letzte Tag' : 'Heute ist der letzte Tag!';
    }
  }

  // ── Intro ──
  // Ältere Browser ohne Web-Animationen bekommen die Seite einfach ohne Intro
  if (!html.classList.contains('intro-an') || !d.querySelector('.held') || !Element.prototype.animate || !w.Promise) { html.classList.remove('intro-an'); return; }

  var FARBEN = ['rot', 'orange', 'gelb', 'gruen', 'hellblau', 'blau'];
  var mitBlatt = (lage === 'vorher' || lage === 'offen') && !karte.hidden;
  var TEXT = {
    vorher: { worte: ['Die', 'Kita-Anmeldung', 'kommt!'], rot: 1, unter: 'Unser Guide ist ab ' + (start ? datum(start) : '') + ' für euch da.' },
    offen: { worte: ['Die', 'Kita-Anmeldung', 'läuft!'], rot: 1, unter: 'Bis ' + (ende ? datum(ende) : '') + '. Unser Guide hilft euch dabei.' }
  }[lage] || { worte: ['Schön,', 'dass', 'ihr', 'da', 'seid!'], rot: 3, unter: '' };

  var laeufe = [], vorbei = false, raus = false;
  function an(el, frames, opt) { var a = el.animate(frames, opt); laeufe.push(a); return a; }
  function warte(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  var WEICH = 'cubic-bezier(.22, 1, .36, 1)', FEDER = 'cubic-bezier(.34, 1.56, .64, 1)', FLUG = 'cubic-bezier(.65, 0, .3, 1)';
  var NS = 'http://www.w3.org/2000/svg';

  // Beim Neuladen ganz nach oben (die Seite scrollt sonst weich, daher „instant“); einen Abschnitt (#…) gibt’s nach dem Intro
  function nachOben() { if (!w.scrollY) return; try { w.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (e) { w.scrollTo(0, 0); } }
  function zumAbschnitt() {
    var id = location.hash.slice(1), z = null;
    try { z = id && d.getElementById(decodeURIComponent(id)); } catch (e) { /* kaputter Anker */ }
    if (z) z.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) { /* egal */ }
  nachOben();

  // Ein Regenbogen wie mit Wachsmalstift: leicht zittrige Halbkreise, darauf ein heller Wachsglanz
  function bogen(r, zitter) {
    var p = [], n = 64;
    for (var i = 0; i <= n; i++) {
      var a = Math.PI - Math.PI * i / n;
      var rr = r + Math.sin(i * 1.7 + r) * zitter + Math.sin(i * .45 + r * .3) * zitter * 1.4;
      p.push((100 + Math.cos(a) * rr).toFixed(2) + ' ' + (101 - Math.sin(a) * rr).toFixed(2));
    }
    return 'M' + p.join('L');
  }

  var ov = d.createElement('div');
  ov.id = 'intro';
  ov.setAttribute('aria-hidden', 'true');
  var svg = '<svg class="in-bogen" viewBox="0 0 200 104">';
  FARBEN.forEach(function (f, i) {
    var r = 92 - i * 9.6;
    svg += '<path class="in-wachs" d="' + bogen(r, .5) + '" stroke="var(--' + f + ')" stroke-width="9.2" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1" opacity="0"/>' +
           '<path class="in-glanz" d="' + bogen(r + 1.6, .4) + '" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1" opacity="0"/>';
  });
  svg += '</svg>';
  var blatt = mitBlatt ? karte.querySelector('.ak-blatt').cloneNode(true) : null;
  var titel = '<p class="in-titel">' + TEXT.worte.map(function (wort, i) {
    var innen = '<span class="wort"><span>' + wort + '</span></span>';
    if (i === TEXT.rot) innen = '<span class="in-rot">' + innen + '<svg class="kritzel" viewBox="0 0 300 20" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M4 13 C 50 5, 95 17, 150 10 S 245 4, 296 12"/></svg></span>';
    return innen;
  }).join(' ') + '</p>';
  ov.innerHTML = '<img class="in-logo" src="bilder/logo.png" alt="" width="1024" height="200">' +
    '<div class="in-mitte"><div class="in-bogen-feld">' + svg + '</div>' + titel +
    (TEXT.unter ? '<p class="in-unter">' + TEXT.unter + '</p>' : '') + '</div>' +
    '<button type="button" class="in-weiter" tabindex="-1">Überspringen</button>';
  if (blatt) {
    blatt.classList.add('in-blatt');
    blatt.style.visibility = 'visible';
    blatt.style.rotate = 'none';          // die Drehung steckt in der Bewegung
    ov.querySelector('.in-bogen-feld').appendChild(blatt);
  }
  d.body.appendChild(ov);
  html.classList.add('intro-laeuft', 'intro-war', 'intro-logo', 'intro-kopf');
  if (blatt) html.classList.add('intro-blatt');
  html.classList.remove('intro-an');

  var $ = function (s) { return ov.querySelector(s); };
  var logo = $('.in-logo'), feld = $('.in-bogen-feld'), bogenSvg = $('.in-bogen');
  var wachs = [].slice.call(ov.querySelectorAll('.in-wachs')), glanz = [].slice.call(ov.querySelectorAll('.in-glanz'));
  var worte = [].slice.call(ov.querySelectorAll('.in-titel .wort > span'));
  var kritzel = $('.in-titel .kritzel path'), unter = $('.in-unter');

  // Größe des Kalenderblatts: gut ein Drittel der Bogenbreite
  function blattGroesse() { if (blatt) blatt.style.fontSize = (feld.offsetWidth * .4 / 8.4).toFixed(2) + 'px'; }
  blattGroesse();
  w.addEventListener('resize', blattGroesse);

  // ── Ablauf ──
  function lauf() {
    // Logo: wird von links nach rechts gezeichnet
    an(logo, [{ clipPath: 'inset(0 100% 0 0)', transform: 'translateY(8px)' }, { clipPath: 'inset(0 0% 0 0)', transform: 'none' }],
      { duration: 900, delay: 150, easing: WEICH, fill: 'both' });
    // Regenbogen: ein Stift nach dem anderen
    wachs.forEach(function (p, i) {
      var opt = { duration: 760, delay: 250 + i * 120, easing: 'cubic-bezier(.45, .05, .25, 1)', fill: 'both' };
      an(p, [{ strokeDashoffset: 1.06, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], opt);
      an(glanz[i], [{ strokeDashoffset: 1.06, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], { duration: 760, delay: opt.delay + 90, easing: opt.easing, fill: 'both' });
    });
    var t = 250 + 5 * 120 + 500;   // Bogen fertig
    if (blatt) {
      // Kalenderblatt fällt unter den Bogen und federt nach
      an(blatt, [
        { transform: 'translateY(-130%) rotate(-14deg) scale(.7)', opacity: 0 },
        { transform: 'translateY(4%) rotate(5deg) scale(1.02)', opacity: 1, offset: .62 },
        { transform: 'translateY(0) rotate(4deg) scale(1)', opacity: 1 }
      ], { duration: 820, delay: t - 250, easing: WEICH, fill: 'both' });
      var kr = blatt.querySelector('.ak-kringel path');
      if (kr) { kr.style.animation = 'none'; an(kr, [{ strokeDashoffset: 100 }, { strokeDashoffset: 0 }], { duration: 900, delay: t + 380, easing: WEICH, fill: 'both' }); }
    }
    var tt = blatt ? t + 150 : t - 150;
    worte.forEach(function (s, i) {
      an(s, [{ transform: 'translateY(130%)' }, { transform: 'none' }], { duration: 850, delay: tt + i * 80, easing: WEICH, fill: 'both' });
    });
    if (kritzel) an(kritzel, [{ strokeDashoffset: 700, opacity: .9 }, { strokeDashoffset: 0, opacity: .9 }], { duration: 900, delay: tt + 420, easing: WEICH, fill: 'both' });
    if (unter) an(unter, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: tt + 650, easing: WEICH, fill: 'both' });
    var ende = blatt ? tt + 2250 : tt + 1500;
    return warte(ende);
  }

  // Fliegt ein Element genau auf ein Ziel der Seite (Mitte auf Mitte, gleiche Breite, gleiche Drehung)
  function drehung(el) { var r = getComputedStyle(el).rotate; return r && r !== 'none' ? parseFloat(r) : 0; }
  function fliegen(el, ziel, zielDrehung, startDrehung, dauer, verzug) {
    var a = el.getBoundingClientRect(), b = ziel.getBoundingClientRect();
    if (!b.width || b.bottom < 0 || b.top > w.innerHeight) return null;
    var dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = (b.top + b.height / 2) - (a.top + a.height / 2);
    var s = ziel.offsetWidth / el.offsetWidth;
    return an(el, [
      { transform: 'translate(0, 0) rotate(' + startDrehung + 'deg) scale(1)' },
      { transform: 'translate(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px) rotate(' + zielDrehung + 'deg) scale(' + s.toFixed(4) + ')' }
    ], { duration: dauer, delay: verzug || 0, easing: FLUG, fill: 'forwards' });
  }

  function schluss(schnell) {
    if (raus) return;
    raus = true;
    try { abflug(schnell); } catch (e) { aufraeumen(); }
  }
  function aufraeumen() {
    if (ov.parentNode) { ov.remove(); zumAbschnitt(); }
    html.classList.remove('intro-laeuft', 'intro-logo', 'intro-blatt', 'intro-kopf', 'intro-kopf-rein');
    vorbei = true;
  }
  function abflug(schnell) {
    nachOben();   // falls der Browser inzwischen zum Abschnitt gesprungen ist
    var f = schnell ? .55 : 1;
    // laufende Bewegungen an ihr Ende setzen, dann von dort aus weiter
    laeufe.forEach(function (a) { try { a.finish(); } catch (e) { /* schon fertig */ } });
    laeufe = [];
    w.removeEventListener('resize', blattGroesse);

    // Logo in die Kopfzeile: Ziel ist das Logo-Bild, Ausschnitt-Animation vorher beenden
    var kopfLogo = d.querySelector('.marke img');
    var lr = logo.getBoundingClientRect();
    logo.style.translate = 'none';
    logo.style.left = lr.left + 'px';
    var flugLogo = kopfLogo ? fliegen(logo, kopfLogo, 0, 0, 820 * f, 0) : null;
    if (!flugLogo) an(logo, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 * f, fill: 'forwards' });

    // Kalenderblatt in die Karte
    var flugBlatt = null;
    if (blatt) {
      var zielBlatt = karte.querySelector('.ak-blatt');
      // aus dem Bogenfeld lösen, damit es frei über die Seite fliegen kann: Mitte bleibt, wo sie ist
      var br = blatt.getBoundingClientRect();
      var mx = br.left + br.width / 2, my = br.top + br.height / 2;
      blatt.getAnimations().forEach(function (a) { if (a.effect && a.effect.target === blatt) a.cancel(); });
      Object.assign(blatt.style, { position: 'fixed', left: '0px', top: '0px', bottom: 'auto', translate: 'none', transform: 'rotate(4deg)', opacity: '1' });
      ov.appendChild(blatt);
      var nb = blatt.getBoundingClientRect();
      blatt.style.left = (mx - (nb.left + nb.width / 2)).toFixed(1) + 'px';
      blatt.style.top = (my - (nb.top + nb.height / 2)).toFixed(1) + 'px';
      flugBlatt = fliegen(blatt, zielBlatt, drehung(karte) + drehung(zielBlatt), 4, 900 * f, 60 * f);
      if (!flugBlatt) an(blatt, [{ opacity: 1 }, { opacity: 0, transform: 'rotate(4deg) scale(.6)' }], { duration: 350 * f, fill: 'forwards' });
    }

    // Regenbogen weitet sich und verblasst, Text geht nach oben weg, das Papier wird durchsichtig
    an(bogenSvg, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.35)', opacity: 0 }], { duration: 480 * f, easing: 'cubic-bezier(.4, 0, .7, .2)', fill: 'forwards' });
    [$('.in-titel'), unter, $('.in-weiter')].forEach(function (e, i) {
      if (e) an(e, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-16px)' }], { duration: 380 * f, delay: i * 50 * f, easing: 'ease-in', fill: 'forwards' });
    });
    an(ov, [{ backgroundColor: 'rgba(255, 252, 246, 1)' }, { backgroundColor: 'rgba(255, 252, 246, 0)' }], { duration: 520 * f, delay: 260 * f, easing: 'ease-out', fill: 'forwards' });
    ov.style.pointerEvents = 'none';

    // Die Seite darunter fängt an, sich aufzubauen, während Logo und Blatt noch fliegen
    setTimeout(function () {
      html.classList.remove('intro-laeuft', 'intro-kopf');
      html.classList.add('intro-kopf-rein');
    }, 380 * f);
    setTimeout(function () {
      html.classList.remove('intro-logo');
      if (flugLogo) logo.style.visibility = 'hidden';
    }, 840 * f);
    setTimeout(function () {
      html.classList.remove('intro-blatt');
      if (blatt) blatt.style.visibility = 'hidden';
      if (flugBlatt && karte) karte.animate([{ scale: 1 }, { scale: 1.04 }, { scale: 1 }], { duration: 420, easing: 'ease-out' });
    }, 980 * f);
    setTimeout(function () {
      ov.remove();
      html.classList.remove('intro-kopf-rein');
      zumAbschnitt();
      try { history.scrollRestoration = 'auto'; } catch (e) { /* egal */ }
      vorbei = true;
    }, 1400 * f);
  }

  function ueberspringen(e) {
    if (raus) return;
    if (e && e.type === 'keydown' && (e.key === 'Tab' || e.key === 'Shift')) return;
    schluss(true);
  }
  ov.addEventListener('click', ueberspringen);
  d.addEventListener('keydown', function k(e) { ueberspringen(e); if (raus) d.removeEventListener('keydown', k); });

  // Erst loslegen, wenn das Logo da ist (sonst zeichnet sich ein leeres Bild), höchstens 1 s warten
  var los = false;
  function starten() {
    if (los) return;
    los = true;
    Promise.resolve().then(lauf).then(function () { schluss(false); }).catch(function () { schluss(true); });
  }
  if (logo.complete && logo.naturalWidth) starten();
  else { logo.addEventListener('load', starten); logo.addEventListener('error', starten); setTimeout(starten, 1000); }

  // Notbremse: Was auch passiert, nach 9 s ist die Seite frei
  setTimeout(function () {
    if (vorbei) return;
    if (!raus) schluss(true);
    setTimeout(aufraeumen, 1200);
  }, 9000);
})();
