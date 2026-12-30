"""Schreibt den Abschnitt „Als Nächstes“ in index.html neu.

Holt die Sitzungen des Sozialausschusses aus dem Ratsinformationssystem der
Stadt Soltau und nimmt die eigenen Termine aus termine.json dazu (zum Beispiel
die Vollversammlung). Gezeigt werden alle kommenden eigenen Termine und der
nächste Sozialausschuss, nach Datum sortiert.

Läuft jeden Morgen bei GitHub (.github/workflows/termine.yml), geht aber auch
lokal:  python .github/scripts/termine.py
"""
import datetime as dt
import html
import json
import pathlib
import re
import sys
import urllib.request

WURZEL = pathlib.Path(__file__).resolve().parents[2]
SEITE = WURZEL / 'index.html'
EIGENE = WURZEL / 'termine.json'
GEPRUEFT = WURZEL / '.github' / 'termine-geprueft.txt'
QUELLE = 'https://ris.stadt-soltau.de/bi/si0041.asp?__kgrnr=4'
ANFANG, ENDE = '<!-- TERMINE: ANFANG -->', '<!-- TERMINE: ENDE -->'

MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli',
          'August', 'September', 'Oktober', 'November', 'Dezember']
TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag']


def heute():
    try:
        from zoneinfo import ZoneInfo
        return dt.datetime.now(ZoneInfo('Europe/Berlin')).date()
    except Exception:
        return dt.date.today()


def text(s):
    return ' '.join(html.unescape(re.sub(r'<[^>]+>', ' ', s)).split())


def sitzungen_der_stadt():
    anfrage = urllib.request.Request(QUELLE, headers={'User-Agent': 'Kita-Stadtelternrat Soltau, Terminabgleich'})
    with urllib.request.urlopen(anfrage, timeout=30) as antwort:
        seite = antwort.read().decode('utf-8', 'replace')
    gefunden = []
    for zeile in re.findall(r'<tr class="smc-t-r-l">(.*?)</tr>', seite, re.S):
        datum = re.search(r'(\d{2})\.(\d{2})\.(\d{4})</a>', zeile)
        titel = re.search(r'class="smc-el-h[^"]*">(.*?)</div>', zeile, re.S)
        if not datum or not titel:
            continue
        angaben = [text(li) for li in re.findall(r'<li class="list-inline-item">(.*?)</li>', zeile, re.S)]
        uhrzeit = next((a for a in angaben if re.match(r'\d{1,2}:\d{2}', a)), '')
        uhrzeit = re.match(r'\d{1,2}:\d{2}', uhrzeit).group(0) if uhrzeit else ''
        ort = next((a for a in angaben if not re.match(r'\d{1,2}:\d{2}', a)), '')
        ort = re.sub(r'^Soltau,\s*', '', ort)
        ort = re.sub(r',\s*29614 Soltau$', '', ort)
        gefunden.append({
            'datum': dt.date(int(datum[3]), int(datum[2]), int(datum[1])),
            'titel': text(titel[1]), 'uhrzeit': uhrzeit, 'ort': ort,
        })
    if not gefunden:
        raise SystemExit('Auf der Seite der Stadt keine Sitzungen gefunden. Hat sich die Seite geändert? ' + QUELLE)
    return gefunden


def karte(t):
    d = t['datum']
    wann = f"{TAGE[d.weekday()]}, {d.day}. {MONATE[d.month - 1]} {d.year}"
    if t.get('uhrzeit'):
        wann += f", {t['uhrzeit']} Uhr"
    if t.get('ort'):
        wann += f" · {t['ort']}"
    return (
        f'      <article class="termin zeigen">\n'
        f'        <div class="kalender" aria-hidden="true"><small>{MONATE[d.month - 1]}</small><b>{d.day}</b><span>{TAGE[d.weekday()]}</span></div>\n'
        f'        <div>\n'
        f'          <h3>{html.escape(t["titel"])}</h3>\n'
        f'          <p class="termin-wann">{html.escape(wann)}</p>\n'
        f'          <p>{t["text"]}</p>\n'
        f'        </div>\n'
        f'        <div class="countdown" data-termin="{d.isoformat()}"><b>&nbsp;</b><span></span></div>\n'
        f'      </article>\n'
    )


def main():
    tag = heute()
    termine = []

    eigene = json.loads(EIGENE.read_text(encoding='utf-8')) if EIGENE.exists() else {}
    for t in eigene.get('termine', []):
        datum = dt.date.fromisoformat(t['datum'])
        if datum >= tag:
            termine.append({**t, 'datum': datum})

    sozial = sorted((s for s in sitzungen_der_stadt()
                     if s['titel'].startswith('Sozialausschuss') and s['datum'] >= tag), key=lambda s: s['datum'])
    if sozial:
        s = sozial[0]
        termine.append({
            **s, 'titel': 'Sozialausschuss der Stadt Soltau',
            'text': 'Wir sind als Stadtelternrat dabei. Was sollen wir dort ansprechen? <a href="#kontakt">Schreibt uns.</a> '
                    f'Tagesordnung und Unterlagen stellt die Stadt <a href="{QUELLE}">im Ratsinformationssystem</a> ein.',
        })

    termine.sort(key=lambda t: t['datum'])
    leer = ('      <p class="termin-leer"{versteckt}>Gerade steht kein Termin fest. Die Sitzungen des Sozialausschusses '
            f'findet ihr <a href="{QUELLE}">bei der Stadt</a>, alles Neue von uns unter <a href="neuigkeiten/">Neuigkeiten</a>.</p>\n')
    block = ''.join(karte(t) for t in termine) + leer.format(versteckt=' hidden' if termine else '')

    seite = SEITE.read_text(encoding='utf-8')
    a, e = seite.index(ANFANG) + len(ANFANG), seite.index(ENDE)
    neu = seite[:a] + '\n' + block + '      ' + seite[e:]
    if neu != seite:
        SEITE.write_text(neu, encoding='utf-8', newline='\n')
        print('index.html neu geschrieben:', ', '.join(f"{t['datum']} {t['titel']}" for t in termine) or 'kein Termin')
    else:
        print('Termine unverändert:', ', '.join(f"{t['datum']} {t['titel']}" for t in termine) or 'kein Termin')

    # Einmal im Monat ändert sich diese Datei. So bleibt die tägliche Abfrage bei GitHub eingeschaltet.
    GEPRUEFT.write_text(f'Termine zuletzt mit der Stadt abgeglichen im {MONATE[tag.month - 1]} {tag.year}.\n', encoding='utf-8', newline='\n')


if __name__ == '__main__':
    sys.exit(main())
