# Imperator – Die römischen Kaiser

Lern-App (Web-App/PWA) zu den römischen Kaisern von **Augustus (27 v. Chr.) bis zum Ende Westroms 476** – 90 Kaiser, ab der Reichsteilung 395 West und Ost. Gleicher Aufbau wie die Schwester-Apps „POTUS Study Guide“ und „Staatsspitze“: reines HTML/CSS/JavaScript, keine Frameworks, keine externen Ressourcen, funktioniert offline.

## Dateien (alle flach im Hauptordner)

| Datei | Inhalt |
|---|---|
| `index.html` | Grundgerüst, Intro-Animation, Kopfzeile |
| `style.css` | Design (römischer Stil × Neobrutalismus, nur hell) |
| `app.js` | gesamte App-Logik |
| `data.js` | alle Kaiser, Epochen, Dynastien, Ereignisse, Kurioses |
| `sw.js` | Service Worker (offline, network-first) |
| `manifest.webmanifest` | PWA-Manifest |
| `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | App-Icons |
| `splash.png` | Startbild |
| `README.md` | diese Anleitung |

## Auf dem iPhone einrichten (Schritt für Schritt)

### 1. Repository anlegen
1. In Safari **github.com** öffnen und anmelden (oder kostenlos registrieren).
2. Oben rechts auf **+** → **New repository** tippen.
3. Name eingeben, z. B. `imperator`.
4. **Public** auswählen (GitHub Pages ist bei kostenlosen Konten nur für öffentliche Repos verfügbar).
5. Haken bei **Add a README file** setzen und **Create repository** tippen.

### 2. Dateien vom iPhone hochladen
1. Die ZIP-Datei in der **Dateien**-App antippen – sie wird automatisch entpackt.
2. Im Repository auf **Add file** → **Upload files** tippen (ggf. „Desktop-Website anfordern“ im Safari-Menü „Aa“ aktivieren, falls der Knopf fehlt).
3. **Choose your files** → **Durchsuchen** → in den entpackten Ordner wechseln, oben rechts **Auswählen** → **Alle auswählen** → **Öffnen**.
4. Warten, bis alle Dateien in der Liste stehen, dann unten **Commit changes** tippen.
5. Wichtig: Alle Dateien müssen direkt im Hauptordner des Repos liegen (nicht in einem Unterordner). Die mitgelieferte `README.md` ersetzt dabei die automatisch angelegte.

### 3. GitHub Pages aktivieren
1. Im Repository auf **Settings** (Zahnrad) tippen.
2. Links bzw. im Menü **Pages** wählen.
3. Unter **Build and deployment** → **Source**: **Deploy from a branch**.
4. **Branch**: `main`, Ordner `/ (root)` → **Save**.
5. Ein bis zwei Minuten warten und die Seite neu laden. Oben erscheint die Adresse, z. B. `https://DEINNAME.github.io/imperator/`.

### 4. Zum Home-Bildschirm hinzufügen
1. Die Adresse **in Safari** öffnen (nicht in einer anderen App).
2. Unten auf das **Teilen-Symbol** (Quadrat mit Pfeil) tippen.
3. **Zum Home-Bildschirm** wählen und **Hinzufügen** tippen.
4. Die App startet nun im Vollbild mit eigenem Icon und funktioniert auch offline.

## Updates einspielen
1. Geänderte Dateien wie oben über **Add file → Upload files** hochladen (gleichnamige Dateien werden ersetzt).
2. **Wichtig:** In `sw.js` die Zeile `const CACHE_VERSION = 'imperator-v1';` bei jedem Update hochzählen (`v2`, `v3`, …). Bei den gelieferten Updates ist das schon erledigt.
3. Die App auf dem iPhone ein- bis zweimal öffnen und schließen – dann ist die neue Version aktiv.

## Fortschritt sichern
Der Lernstand wird im Browser-Speicher (localStorage) des iPhones gespeichert. Über **Start → Backup** lässt sich ein Code kopieren (z. B. in die Notizen) und später oder auf einem neuen Gerät wiederherstellen. Wird die App vom Home-Bildschirm gelöscht, ist der Lernstand ohne Backup weg.

## Inhalt & Zählweise
- **Nummeriert** sind alle allgemein anerkannten Augusti – auch Mitkaiser (z. B. Lucius Verus, Geta), die Tetrarchen und die Kaiser der Jahre 193 und 238. Maxentius ist als Grenzfall mitgezählt.
- **Nur im Steckbrief** stehen Usurpatoren und Gegenkaiser, etwa Pescennius Niger, Postumus (Gallisches Sonderreich), Carausius, Magnentius, Vetranio, Magnus Maximus, Konstantin III. und Basiliskos.
- **Reihenfolge** nach Epochen und Dynastien wie in gängigen Kaiserlisten; ab 395 zuerst die Westkaiser bis Romulus Augustulus (Nr. 87), danach Ostrom bis Zenon (Nr. 88–90).
- **Regierungszeit** = selbstständige Herrschaft; eine frühere Erhebung zum Mitkaiser (z. B. Commodus 177, Arcadius 383) steht unter „Mitkaiser“.
- **Epochen:** Julisch-claudisch · Vierkaiserjahr · Flavier · Adoptivkaiser & Antonine · Severer (mit 193) · Soldatenkaiser · Tetrarchie · Konstantinische Dynastie · Valentinianer & Theodosianer · Letzte Westkaiser & Ostrom.
- Bei vielen Kaisern des 3. Jahrhunderts sind die genauen Daten unsicher; die App zeigt deshalb nur Jahreszahlen.

## Funktionen
- **Start:** Gesamtfortschritt, Gemeistert / Quiz-Quote / Tage-Serie, Kaiser des Tages, Fortschritts-Raster, 12 Orden (Bronze/Silber/Gold), Backup, Zurücksetzen
- **Karteikarten:** Nr. → Name oder Name → Nr., Leitner-System (Level 0–5)
- **Quiz:** 10 Fragen, frei kombinierbare Themen (Nummer → Name, Name → Nummer, Fakten, Nachfolger, Jahreszahlen, Dynastien, Todesart)
- **Training:** Ordnen (4/5/7 Namen) und Marathon (Durchlauf mit Stoppuhr oder Kette)
- **Lexikon:** Liste mit Suche, Zeitstrahl mit Ereignissen, Statistik
- **Fehleranalyse:** häufigste Fehler und Verwechslungen, Fehlerquoten, Quiz nur mit Fehlern, Einzeltraining
- In allen Lernmodi mehrere Epochen gleichzeitig wählbar, plus Filter „Schwächen“
