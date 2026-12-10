# LernWerk BW · Interaktiver Klausur-Trainer (G9 Gymnasium Baden-Württemberg)

Eine interaktive, kleinschrittige Lern-App für das G9 Gymnasium Baden-Württemberg (J1) — gebaut für effektives Lernen jenseits von trockenem Auswendiglernen, mobil optimiert für unterwegs im Bus und offline-fähig als PWA.

## Features
- **Einfache Sprache („Bus-Modus“)**: Per Klick umschaltbar auf kurze, verständliche Sätze mit moderner Klartext-Übersetzung bei historischen Quellen.
- **Schwächen-Training & Fehler-Wiederholung**: Falsch beantwortete Sprint-Fragen können direkt nach der Runde wiederholt oder gezielt als offene Fehler nachgeübt werden.
- **Offline-PWA**: Service Worker (`sw.js`) & Web App Manifest (`manifest.webmanifest`) — einmal geöffnet, funktioniert die App auch im Funkloch.
- **Getrennte Fach-Fortschritte & lokale Lern-Serie**: Pro Fach eigene Fortschritte, Sprint-Bestwerte und eine lokal berechnete Lern-Serie.

## Enthaltene Fächer

### 1. Geschichte (J1 Basisfach · J1.1 & J1.2)
- **Quellen-Detektiv (`Analysieren`)**: 5 Quellen (u. a. *„Die Verbrüderung“*, *Kommunistisches Manifest*, Rosa Luxemburg *„Die Nationalversammlung“*) mit klickbaren Belegstellen & Worterklärungen.
- **Argument-Arena & Statistik-Labor (`Erörtern` & `Vergleichen`)**: 5 Erörterungen (inkl. Reichsgründung 1871), M1-Bevölkerungsstatistik (England vs. Deutschland 1700–1850) und alle 7 Weimarer Parteien.
- **Fehler-Radar**: 15 echte Rotstift- und Methoden-Fallen.
- **Daten-Sprint & Zeitstrahl**: 40 Fragen (Lernzettel J1.1, echte Klausuren & Prognosen) inkl. Bus-Runde (8 Fragen) + 12er-Zeitstrahl.
- **Schreib-Tipps**: Checklisten, Satzbausteine & Sprachmittel-Box.

### 2. Sport Theorie (Teil 1 · 5 Handouts)
- **Sortier-Labor (`Zuordnen`)**: 4 Klassifikations-Spiele (*Sport / Spiel / Bewegung / Alltag*, *4 Struktur-Bereiche*, *Intrinsisch vs. Extrinsisch*, *5 Themenfelder der Sportwissenschaft*).
- **Erörterungs-Arena**: Digitalisierung & Social Media im Jugendsport sowie *Sport als Spiegelbild der Gesellschaft*.
- **Fehler-Radar (Sport)**: 8 typische Klausur-Fallen (inkl. SINUS-Jugendstudie).
- **Theorie-Sprint**: 22 Fragen aus allen 5 Handouts (mit ausgewogenen & gemischten Antwortoptionen).
- **Schreib-Tipps (Sport)**: Checklisten & Satzbausteine für *Definieren*, *Strukturieren*, *Erörtern* und *Studien-Auswertung*.

## Architektur
- `js/app.js`: Hash-Routing (`#<subject>/<tab>`), dynamische Tab-Badges und Lazy Loading der Fachmodule.
- `js/state.js`: `localStorage`-Persistenz (`lernwerk_bw_state_v1`), lokale Kalender-Serie, Sprint-Meisterschaft & Schwächen-Liste.
- `js/components/`: Wiederverwendbare Lern-Engines (`radarEngine.js`, `arenaEngine.js`, `sprintEngine.js`, `guideEngine.js`).
- `js/utils/`: Zufalls-Mischung (`shuffle.js`) und Fokus-Erhalt (`focus.js`).
- `js/data/`: Modulare Fachdaten (`geschichte.js`, `sport.js`, `registry.js`).
- `js/modules/`: Fachspezifische Adapter und Views (`geschichte.js`, `sport.js`).
