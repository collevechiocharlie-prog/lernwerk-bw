# LernWerk BW · Interaktiver Klausur-Trainer (G9 Gymnasium Baden-Württemberg)

Eine interaktive, kleinschrittige Lern-App für das G9 Gymnasium Baden-Württemberg (J1) — gebaut für effektives Lernen jenseits von trockenem Auswendiglernen, mobil optimiert für unterwegs im Bus und offline-fähig als PWA im **Liquid Glass Dark HUD**-Design.

## Features
- **Einfache Sprache („Bus-Modus“)**: Per Klick umschaltbar auf kurze, verständliche Sätze mit moderner Klartext-Übersetzung bei historischen Quellen.
- **10-Level XP- & Rang-System**: Klickbares HUD-Rangmenü mit Fortschrittsbalken, Überblick über XP-Quellen und 10 Leveln bis *Abitur-Meister*.
- **Schwächen-Training & Fehler-Wiederholung**: Falsch beantwortete Sprint-Fragen können direkt nach der Runde wiederholt oder gezielt als offene Fehler nachgeübt werden.
- **Offline-PWA**: Service Worker (`sw.js`) & Web App Manifest (`manifest.webmanifest`) — einmal geöffnet, funktioniert die App auch im Funkloch.
- **Teil- & Klausur-Filter + lokale Lern-Serie**: Pro Fach eigene Fortschritte, Sprint-Bestwerte und eine lokal berechnete Lern-Serie.

## Enthaltene Fächer

### 1. Geschichte (J1 Basisfach · J1.1 & J1.2)
- **Quellen-Detektiv (`Analysieren`)**: 5 Quellen (u. a. *„Die Verbrüderung“*, *Kommunistisches Manifest*, Rosa Luxemburg *„Die Nationalversammlung“*) mit klickbaren Belegstellen & Worterklärungen.
- **Argument-Arena & Statistik-Labor (`Erörtern` & `Vergleichen`)**: 5 Erörterungen (inkl. Reichsgründung 1871), M1-Bevölkerungsstatistik (England vs. Deutschland 1700–1850) und alle 7 Weimarer Parteien.
- **Fehler-Radar**: 15 echte Rotstift- und Methoden-Fallen.
- **Daten-Sprint & Zeitstrahl**: 40 Fragen (Lernzettel J1.1, echte Klausuren & Prognosen) inkl. Bus-Runde (8 Fragen) + 12er-Zeitstrahl.
- **Schreib-Tipps**: Checklisten, Satzbausteine & Sprachmittel-Box.

### 2. Sport Theorie (Teil 1 & 2 · 10 Handouts)
- **Teil 1 (5 Handouts)**: *Was ist Sport?*, *Bewegung/Spiel/Sport*, *Struktur des Sports*, *Spiegelbild der Gesellschaft*, *Jugend & Sport (inkl. SINUS-Jugendstudie 2020)*.
- **Teil 2 (5 Handouts)**: *Aktiver & passiver Bewegungsapparat (inkl. Antagonismus)*, *Arbeitsweisen/Kontraktionsformen & Faszien (inkl. DVZ)*, *Atmung & Herz-Kreislaufsystem*, *Sportverletzungen (Kontusion, Distorsion, Luxation, Fraktur, Distension/Ruptur)*, *Prävention & Kopfbälle beim Fußball (UEFA/DFB)*.
- **Sortier-Labor (`Zuordnen`)**: 11 Klassifikations- und Falldiagnose-Spiele über beide Teile.
- **Erörterungs-Arena**: 7 Erörterungsthemen (u. a. Digitalisierung, Verein vs. Studio, Schulsport, Kopfbälle im Jugendfußball, Faszienrolle & Prävention).
- **Fehler-Radar (Sport)**: 23 typische Klausur-Fallen über Teil 1 & Teil 2.
- **Theorie-Sprint**: 66 Fragen mit Filtern für Teil 1, Bewegungsapparat/Muskeln, Atmung/Kreislauf & Verletzungen/Prävention (ausgewogene & gemischte Antwortoptionen).
- **Schreib-Tipps (Sport)**: 6 Checklisten & Satzbausteine (*Definieren*, *Strukturieren*, *Erörtern*, *Studien-Auswertung*, *Bewegungsanalyse*, *Fallanalyse Verletzung/Prävention*).

## Architektur
- `js/app.js`: Hash-Routing (`#<subject>/<tab>`), dynamische Tab-Badges, Rank-Modal und Lazy Loading der Fachmodule.
- `js/state.js`: `localStorage`-Persistenz (`lernwerk_bw_state_v1`), 10-Level-Rangsystem, lokale Kalender-Serie, Sprint-Meisterschaft & Schwächen-Liste.
- `js/components/`: Wiederverwendbare Lern-Engines (`radarEngine.js`, `arenaEngine.js`, `sprintEngine.js`, `guideEngine.js`).
- `js/utils/`: Zufalls-Mischung (`shuffle.js`) und Fokus-Erhalt (`focus.js`).
- `js/data/`: Modulare Fachdaten (`geschichte.js`, `sport.js`, `registry.js`).
- `js/modules/`: Fachspezifische Adapter und Views (`geschichte.js`, `sport.js`).
