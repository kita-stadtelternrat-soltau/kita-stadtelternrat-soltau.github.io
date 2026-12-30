# Webseite Kita-Stadtelternrat Soltau

Reines HTML, CSS und JavaScript. Kein Baukasten, kein Bauschritt, keine
fremden Dienste: Schriften und Bilder liegen hier im Ordner, es gibt keine
Cookies und kein Tracking.

```
index.html                    Startseite (alle Bereiche auf einer Seite)
neuigkeiten/index.html        Alle Beiträge, nach Jahren
neuigkeiten/*.html            die Beiträge
anmeldung/                    Anmelde-Guide zum Durchklicken (texte.js, sprachen/*.js)
impressum.html, datenschutz.html
404.html                      Fehlerseite, leitet alte Wix-Adressen weiter
css/stil.css                  Aussehen und Bewegung
js/bewegung.js                was sich beim Scrollen und mit der Maus bewegt
schriften/, bilder/
.nojekyll                     sagt GitHub, dass es die Dateien so lassen soll
robots.txt, sitemap.xml        für Suchmaschinen
termine.json                  eigene Termine (Vollversammlung), der Sozialausschuss kommt von allein
.github/                      der tägliche Abgleich der Termine mit der Stadt
CNAME                         die Domain, unter der GitHub die Seite zeigt
```

Lokal ansehen:

```bash
python -m http.server 4320 --directory webseite
```

Dann <http://localhost:4320> öffnen.

---

## Der Umzug von Wix, Schritt für Schritt

Stand Oktober 2026: Die Seite liegt bei Wix, die Domain auch (die Nameserver
sind `ns4.wixdns.net` und `ns5.wixdns.net`). E-Mail läuft über Gmail und hat
mit der Domain nichts zu tun, es gibt keine Mail-Einträge auf der Domain.

### 1 · In Wix nachsehen und sichern (sofort)

- **Abos → Premium-Paket:** Welches Paket, bis wann bezahlt? Die
  *automatische Verlängerung ausschalten*, damit nicht noch ein Jahr abgebucht wird.
- **Domains:** Bis wann läuft die Domain, und an welche E-Mail-Adresse gehen
  die Mails zur Domain? Dorthin kommt später der Code für den Umzug.
  **Die Verlängerung der Domain anlassen**, bis der Umzug durch ist: Eine .de-Domain
  hat bei Wix keine Nachfrist. Läuft sie ab, ist sie weg.
- **Daten sichern und dann löschen:** die Gästeliste der Veranstaltung
  „Vollversammlung 2026“ und die Nachrichten aus dem Kontaktformular, falls ihr
  davon noch etwas braucht. Danach bei Wix löschen.

### 2 · Die neue Seite auf GitHub (vor dem Domain-Umzug)

GitHub Pages ist kostenlos. Alles im Repository ist **öffentlich sichtbar**.
Darum nur den Inhalt dieses Ordners `webseite` hochladen, nie den ganzen Ordner
`elternrat`: Da liegen Anwesenheitslisten und Namen drin.

1. **Ein GitHub-Konto für den Stadtelternrat anlegen**, mit
   kita.ster.soltau@gmail.com und Zwei-Faktor-Anmeldung. Nicht mit einem privaten
   Konto, damit die Seite nicht an einer Person hängt.
2. **Neues öffentliches Repository** mit dem Namen `kita-stadtelternrat-soltau.github.io`
   (vorne steht der Name des Kontos). Mit genau diesem Namen liegt die Seite
   gleich ganz oben in der Adresse, und alle Pfade stimmen.
3. **Den Inhalt dieses Ordners hochladen**: im Repository auf *Add file →
   Upload files*, alle Dateien und Ordner hineinziehen, *Commit changes*.
4. **Settings → Pages**: *Deploy from a branch*, Branch `main`, Ordner `/ (root)`.
   Nach ein, zwei Minuten läuft die Seite unter `https://kita-stadtelternrat-soltau.github.io`.

### 3 · Die Domain zu einem neuen Anbieter umziehen

GitHub verkauft keine Domains. Die Domain liegt bei einem Domainanbieter,
GitHub zeigt nur die Seite an.

1. **Anbieter wählen.** Stand 30.12.2026 kostet der Umzug einer .de-Domain bei INWX
   4,65 € (Verlängerung danach 4,65 € im Jahr), bei netcup 5,04 € im Jahr. Bei Strato,
   IONOS oder OVH sind es nach dem ersten Jahr 12 bis 16 Euro.
   Ein Webhosting-Paket braucht ihr nicht, nur die Domain mit DNS-Verwaltung.
   Inhaber und Rechnung vorher mit der Stadt klären.
2. **Bei Wix den Code holen:** *Domains → Domain-Aktionen (⋯) → Von Wix
   wegtransferieren → Domain transferieren*. Wix schickt den Code an die
   Kontakt-Adresse der Domain.
3. **Beim neuen Anbieter den Umzug bestellen** und den Code eingeben. Bei .de
   geht das meist in Stunden, Wix nennt bis zu 7 Tage. Ab dann zeigt die Domain
   nicht mehr auf die Wix-Seite.

### 4 · Die Domain mit GitHub verbinden

GitHub empfiehlt diese Reihenfolge, damit niemand anderes die Domain für seine
Seite benutzen kann:

1. **Domain bestätigen:** Im Konto unter *Settings → Pages → Add a domain*
   eintragen. GitHub nennt einen TXT-Eintrag, den beim neuen Anbieter setzen,
   dann *Verify*.
2. **Im Repository unter Settings → Pages → Custom domain**
   `kita-stadtelternrat-soltau.de` eintragen.
3. **Beim neuen Anbieter die DNS-Einträge setzen** (keine Einträge mit `*`):

   | Typ | Name | Wert |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | AAAA | @ | 2606:50c0:8000::153 |
   | AAAA | @ | 2606:50c0:8001::153 |
   | AAAA | @ | 2606:50c0:8002::153 |
   | AAAA | @ | 2606:50c0:8003::153 |
   | CNAME | www | kita-stadtelternrat-soltau.github.io |

4. **Enforce HTTPS** anhaken, sobald GitHub es anbietet. Das Zertifikat ist
   kostenlos und kommt von allein, das kann ein paar Stunden dauern.
5. **`robots.txt` löschen**, damit Google die Seite unter der Domain findet.

### 5 · Wix auslaufen lassen

Erst wenn die Seite unter der Domain läuft. Das Wix-Konto selbst nicht vor dem
Umzug der Domain löschen.

---

## Alte Adressen

Links auf die alte Seite (`/ueber-uns`, `/kontakt`, `/team-2-1`, die beiden
Beiträge unter `/post/…`) landen auf der Fehlerseite. Die leitet sofort an die
passende Stelle weiter. Die Liste steht oben in `404.html`.

## Noch offen

- **Datenschutzerklärung** ist neu geschrieben, passend zu GitHub Pages. Bitte
  von jemandem prüfen lassen, der sich damit auskennt.
- **Kontaktformular** gibt es nicht mehr, nur E-Mail und Telefon. Ein
  Formular ginge über einen fremden Dienst, der dann in den Datenschutz müsste.
- **Neue Beiträge**: Im Moment eine Beitragsseite kopieren und den Text
  tauschen. Dazu oben auf `neuigkeiten/index.html` einen Eintrag und auf der
  Startseite eine Karte, dort stehen immer die drei neuesten. Das lässt sich so umbauen,
  dass ein neuer Beitrag eine einfache Textdatei ist, die man direkt auf
  GitHub schreibt, auch vom Handy.
- **Termine** („Als Nächstes“ auf der Startseite) pflegen sich selbst. Jeden
  Morgen um etwa 5 Uhr schaut GitHub im Ratsinformationssystem der Stadt nach
  dem nächsten Sozialausschuss (`.github/workflows/termine.yml`, Skript in
  `.github/scripts/termine.py`) und schreibt den Abschnitt in `index.html` neu.
  Eigene Termine wie die Vollversammlung kommen in `termine.json` unter
  `"termine"`, so wie im Beispiel dort. Das geht auch direkt auf GitHub, danach
  läuft der Abgleich sofort. Gezeigt werden alle kommenden eigenen Termine und
  der nächste Sozialausschuss. Ist ein Termin vorbei, verschwindet er am Tag
  danach von allein. Steht gar nichts an, erscheint ein Hinweis mit Link zur
  Stadt. Klappt der Abgleich nicht, etwa weil die Stadt ihre Seite umbaut,
  schickt GitHub eine Mail an das StER-Konto.
- **Intro und Anmelde-Karte auf der Startseite** (`js/start.js`): Beim Öffnen
  der Startseite malen die Stifte einen Regenbogen, darunter erscheint die
  Ankündigung, dann fliegen Logo und Kalenderblatt an ihren Platz (gut 4 s,
  Antippen überspringt). Es kommt beim Öffnen und bei jedem Neuladen, nicht
  bei „Bewegung reduzieren“, beim Sprung von außen zu einem Abschnitt (#…) und
  beim Klick von einer Unterseite zurück. Testen mit
  `?intro=an` oder `?intro=aus`, ein anderer Tag mit `?heute=2027-01-10`. Die
  Karte im Startbild trägt den Zeitraum in `data-start` und `data-ende`: vorher
  zählt sie bis zum Start, währenddessen bis zum Schluss, danach verschwindet
  sie, und das Intro sagt nur noch „Schön, dass ihr da seid!“. Für 2028 die
  beiden Daten und die Jahreszahlen in der Karte tauschen.
- **Anmelde-Guide** (`anmeldung/`): Alle deutschen Texte, Daten und Links
  stehen in `anmeldung/texte.js`, ganz oben der Zeitraum (`start`, `ende`).
  Für 2028 dort die Daten und die Jahreszahlen tauschen, dann in
  `anmeldung/sprachen/*.js` dasselbe. Die Übersetzungen enthalten nur Text,
  Farben, Bilder und Links nehmen sie aus der deutschen Fassung. Eine neue
  Sprache: eine Datei in `sprachen/` anlegen und oben in `texte.js` bei
  `sprachen` eintragen. Zum Testen eines anderen Tages `?heute=2027-01-10` an
  die Adresse hängen. Die Formularbilder sind nachgebaut, solange es kein
  echtes Formular zum Abfotografieren gibt.
  Bis zum Start (`start`) zeigt die Seite nur eine Ankündigung (nur Deutsch) mit Vorschau,
  ab dem Starttag um Mitternacht von selbst den ganzen Guide. Vorher ansehen:
  `?vorschau` an die Adresse hängen.
- **Kita-Liste** (Abschnitt `kitas`): Telefon und E-Mail so, wie die Stadt sie
  auf soltau.de zeigt. Ändert sich etwas, in `bau/webseite-probe/kitas.py`
  eintragen und `python kitas.py` laufen lassen. Bei der Luther-Kita nennt die
  Stadt dieselbe E-Mail-Adresse wie bei St. Johannis.
