# survival-quiz – Arbeitsanleitung für Claude

Quiz-Videos „Was würdest du tun?“ für TikTok / Instagram / YouTube Shorts.
Gebaut mit Remotion (React → Video) und @remotion/three (3D).

## Arbeitsregeln (vom Projektinhaber festgelegt – immer einhalten)

1. **Immer auf Deutsch, in einfachen Worten.** Der Inhaber kann nicht programmieren.
   Fachbegriffe vermeiden oder kurz erklären.
2. **Vor JEDER Installation fragen** (npm-Pakete, Programme, Skills, Downloads) und
   kurz sagen, wofür sie gebraucht wird.
3. **Nach jedem abgeschlossenen Schritt: Commit und Push** auf den Arbeits-Branch.
   Die Cloud-Umgebung wird gelöscht – was nicht gepusht ist, ist weg.
4. **`.env` niemals hochladen.** `.gitignore` enthält `.env`, `node_modules` und Render-Ausgaben.
5. **ElevenLabs-Audios zwischenspeichern und im Repository sichern** (Ordner `audio-cache/`).
   Dateiname = Hash aus Text + Stimme + Modell + Einstellungen. Existiert die Datei schon,
   wird NICHT neu bei ElevenLabs angefragt. So wird nie etwas doppelt bezahlt.
6. **Reihenfolge immer:** 1. Standbilder → 2. Stimme → 3. Video. **Seit dem Herrenloser-Koffer-Video gilt
   der Durchlauf-Modus als Standard (siehe unten) – keine Zwischenfreigaben mehr.** Seit dem Kreuzotter-Video (vom Inhaber so entschieden):
   Das Video wird nur EINMAL in voller Qualität gerendert; die Vorschau (halbe Größe) wird daraus
   per ffmpeg verkleinert. Freigabe der Vorschau = Video ist fertig zum Hochladen.
   Gibt es Änderungswünsche, wird nach der Änderung neu gerendert.
7. **Fachliche Texte in `/scenarios` nie ohne Erlaubnis ändern** – auch nicht kürzen,
   umformulieren oder Satzzeichen „verbessern“. Sie sind fachlich geprüft.
8. **Mindestlänge 61 Sekunden prüfen.** Ist ein Video kürzer: NICHT rendern, sondern
   dem Inhaber Bescheid geben.
9. **Sichere Bereiche einhalten** (siehe unten).
10. Arbeiten in **Phasen**; nach jeder Phase Commit + Push und kurz berichten (angehalten wird nur bei echten Problemen, siehe Durchlauf-Modus).
11. **Vorhandene Bausteine (Bühnen, Figuren, Objekte, Bewegungen, Kleidung) dürfen und sollen wiederverwendet
    werden, aber nur, wenn sie wirklich zur Szene passen. Wenn etwas Neues besser aussieht oder besser passt,
    wird es neu gebaut – keine Scheu vor Neuerstellung. Neue Bausteine werden immer wiederverwendbar in den
    Baukasten aufgenommen.** Die Liste unter „Vorhandene Bausteine“ wird bei jedem neuen Baustein aktualisiert.
12. **Offene Videos zuerst:** Ist bei Beginn einer Sitzung ein früheres Szenario noch nicht fertig (kein finales Video
    in `review/final/`), wird es zuerst im Durchlauf-Modus fertiggestellt, danach geht es mit dem neuen Video weiter.
    Nicht anhalten, nur kurz Bescheid sagen.
13. **KI-Hinweis:** Jede Videobeschreibung (`publishing.description`) endet nach den Hashtags mit einer Leerzeile und
    genau diesem Satz: `Hinweis: Das gesamte Video ist KI-generiert.` (auch in `review/final/<id>-texte.txt`).
    Steht der Satz nicht in der vom Inhaber gelieferten Beschreibung, wird er ergänzt. Ein vom Inhaber vorgegebener Zusatz in derselben
    Zeile ist erlaubt (z. B. T-Rex-Stau: „… KI-generiert. Nicht mit Epic Games verbunden.“; die Prüfung erlaubt das).

## Durchlauf-Modus (STANDARD für jedes Video – vom Inhaber so festgelegt)

Der Durchlauf-Modus gilt ab jetzt für **jedes** Video, auch wenn er im Prompt nicht erwähnt wird
(„sofort rendern“: Bausteine bauen, Standbilder selbst prüfen, Stimme erzeugen, finales Video rendern, pushen):

- Alle Schritte (Bausteine → Standbilder → Stimme → finales Video) werden **ohne Zwischenfreigabe in einem Rutsch** erledigt.
  Commit + Push nach jedem Schritt (Regel 3) gilt weiterhin.
- Die **Standbilder werden trotzdem gerendert**, aber Claude prüft sie selbst:
  sichere Bereiche eingehalten, alles gut lesbar, alle Texte exakt aus der Szenario-Datei, nichts Verstörendes zu sehen.
- Claude **hält NUR an und fragt**, wenn:
  - bei der Selbstprüfung etwas nicht stimmt,
  - das Video kürzer als 61 Sekunden wäre,
  - bei der Stimme ein Fehler auftritt oder die ElevenLabs-Credits knapp werden,
  - etwas an den fachlichen Texten geändert werden müsste,
  - sonst ein Fehler auftritt, der sich nicht selbst beheben lässt.
- Zwischengespeicherte Audios (`audio-cache/`) werden wie immer wiederverwendet.
- Am Ende: fertiges Video + Standbilder zeigen und zusammenfassen, was wiederverwendet und was neu gebaut wurde.
- Nur wenn der Inhaber im Prompt ausdrücklich Freigaben verlangt, wird nach den einzelnen Schritten angehalten.

## Positionsplan (Reihenfolge der richtigen Antwort)

Die richtige Antwort soll nicht immer an derselben Stelle stehen (vom Inhaber gewünscht).
**Spezial-Videos werden hier NICHT gezählt** (sie haben keine richtige Antwort).
- magnetfischen-granate → 2. Push
- herrenloser-koffer → 3.
- pistole-wald → 1. Push
- geldkoffer-million → 2. Push
- bahnsteigkante-sog → 1. Push
- spritze-spielplatz → 3. Push
- (spezial-wecker, spezial-nachbars-rasen, spezial-mitbewohner-joghurt, spezial-paket-nachbar, spezial-bahn-verspaetung, spezial-monstertruck, spezial-spuele, spezial-haus-weg, spezial-chef, spezial-trex-stau, spezial-waschmaschine, spezial-pirat-token, spezial-tauben, spezial-goldfisch-auto, spezial-taube-angekackt, spezial-schwarzes-loch, spezial-tuer-druecken, spezial-usb-kabel, spezial-cookies, spezial-muell-fluessigkeit, spezial-handy-gesicht, spezial-legostein, spezial-nachbar-brennt: Spezial, keine richtige Antwort – nicht gezählt)

## Das Format (Ablauf eines Videos)

Hochformat **1080 × 1920, 30 fps**. Pro Video EINE gefährliche Situation, drei Optionen,
genau eine richtig.

| # | Abschnitt | Richtwert |
|---|-----------|-----------|
| 1 | Situation (direkter Einstieg) | 5–8 s |
| 2 | Drei Optionen erscheinen nacheinander, werden vorgelesen | ca. 10 s |
| 3 | Countdown 5 s, Text „Schreib 1, 2 oder 3 in die Kommentare“ | 5 s |
| 4 | „Richtig ist Nummer X“ – richtige Karte wird grün | kurz |
| 5 | Erste falsche Option groß: was passiert, warum gefährlich | ca. 11 s |
| 6 | Zweite falsche Option, gleich aufgebaut | ca. 11 s |
| 7 | Richtige Option: warum + konkrete Schritte, Quellenzeile eingeblendet | ca. 12 s |
| 8 | Outro | 3–4 s |

- Gesamtlänge **mindestens 61 s**.

### Sonderformat „Spezial“ (vom Inhaber eingeführt, `"format": "spezial"`)

Zweites Format neben dem Quiz – nur zum Spaß. **Keine richtige Antwort, keine Auflösung, keine Quellenzeile.**

| # | Abschnitt | Inhalt |
|---|-----------|--------|
| 1 | Situation | wie beim Quiz (Untertitel, optional `hook`) |
| 2–4 | Antwort A, B, C (`answer`) | je ein Abschnitt: Karte mit Buchstabe oben (`AnswerHeader`), Kartentext wird vorgelesen (`options[n].speech`), danach die **kleine Szene** mit eigenem Sprechtext (`options[n].explanation`) und eigener Choreografie (`options[n].choreography`) |
| 5 | Abstimmung (`vote`) | alle drei Karten nebeneinander (`VoteCards`), Countdown-Ring 5 s, großes Schild `countdown.screen` (z. B. „Stimm ab!“), Ansage `countdown.speech`; Kamera/Figuren aus `shots.countdown` |
| 6 | Outro | Kommentar-Symbol + `outro.screen`, darunter die drei Antworten (kompakt), Untertitel `outro.speech` |

- Oben links steht das ganze Video über das Abzeichen **„SPEZIAL“** im Warnschild-Stil (`SpezialBadge`, Warndreieck mit
  Grinsegesicht) statt des Kategorie-Abzeichens. Kategorie in der Datei: `spezial`.
- Länge **61–66 s** – siehe „Dauerhafte Spezial-Regeln“ unten (Regel 1; `npm run check` prüft die 61 s).
- Szenario-Datei: `correctOption`, `reveal`, `sourceLine` **weglassen** (die Prüfung meldet sonst einen Fehler), `sources` optional.
  `shots` braucht nur `situation`, `countdown` (= Abstimmung) und `outro`. Sprach-Clips: situation, option1–3, explain1–3,
  countdown, outro (kein reveal).
- Kein Rot/Grün, kein Richtig-/Falsch-Ton; beim Erscheinen jeder Antwort ein „Pop“, bei der Abstimmung Ticks + Spannung.
- Spezial-Videos werden im Positionsplan nicht gezählt.
- Darstellung immer comichaft und harmlos.
- Outro-Zusatz (optional): `outro.extra` = gelbe Zusatzzeile unter den Antworten (z. B. „Was soll der Dummy als Nächstes erleben?“),
  erscheint, wenn der Satz `outro.extraCue` gesprochen wird. Vom Inhaber gewünscht: am Ende offen lassen + fragen, was der Dummy als Nächstes erleben soll.
- **DAUERHAFTE REGEL (vom Inhaber): Das fertige Video zu `scenarios/spezial-mitbewohner-joghurt.json` ist die Vorlage für ALLE
  Spezial-Videos.** Bei jedem neuen Spezial-Video dessen Schema übernehmen: Aufbau, Reihenfolge, Tempo, Länge der einzelnen Szenen,
  Kameraführung, Übergänge, Abstimmungs-Teil und Outro. **Vor dem Bau eines neuen Spezial-Videos die Szenario-Datei und den Code
  (`scripts/mitbewohner-joghurt-choreo.py`) dieses Videos ansehen.** Konkret: Situation mit 3–4 harten Schnitten; jede Antwort =
  Karte (eine ruhige Einstellung, während der Kartentext gesprochen wird) + Szene mit einem harten Schnitt pro Satz/Pointe und langsamem
  Heranfahren (dolly ca. 0,92–0,95); `sharpCuts: true`; Abstimmung: alle Figuren stehen, Kamera tief und ruhig, Karten darüber;
  Outro: ruhige Einstellung mit den Figuren unter dem Outro-Feld. Kameras mit `fitcam_fast.fit` eingepasst (Bildbereich ANS/SIT wie im
  Joghurt-Skript). Vorlage für ein neues Skript: `scripts/spezial-bahn-verspaetung-choreo.py` (gleiches Schema, Helfer `shot()`).
  Liefert der Inhaber Texte ausdrücklich „Buchstabe für Buchstabe“, gelten sie wortgenau – auch wenn sie länger sind als das Schema
  (z. B. Outro mit „Eine richtige Antwort gibt es diesmal nicht …“ bei der Bahn-Verspätung).
- **Schema für Spezial-Videos (vom Inhaber als Vorlage freigegeben, Vorbild: spezial-mitbewohner-joghurt, 66 s):**
  - Länge 61–66 s (Spezial-Regel 1), Texte knapp halten: Situation 1–3 kurze Sätze, Kartentext-Ansage ein Satz,
    jede Szene ca. 3–6 kurze Sätze (Pointe zuerst, keine Füllwörter, keine Wiederholung der Karte in der Szene).
  - Abstimmung: nur „Also, was machst du?“ mit Countdown + Schild „Stimm ab!“ (Spezial-Regel 3).
  - Danach kein „Eine richtige Antwort gibt es diesmal nicht“. Outro = Spezial-Regel 3 (A, B oder C in die Kommentare + markieren + folgen).
  - Ist ein gelieferter Text deutlich zu lang für dieses Schema: dem Inhaber eine gekürzte Fassung vorschlagen (Regel 7 gilt weiter).
- **Flüssiger Übergang (vom Inhaber gewünscht):** Der Szenentext (`explanation`) darf die vorgelesene Antwort NICHT wiederholen,
  sondern setzt direkt danach ein (z. B. Antwort „Du legst … und wartest“ → Szene „Dann setzt du dich … und wartest.“).
- ~~Ende ohne Doppelung / Outro mit „Freund markieren“~~ – für Spezial-Videos ersetzt durch Spezial-Regel 3 (unten). Für neue
  Quiz-Videos gilt weiter sinngemäß: Countdown fordert zum Kommentieren auf → Outro nicht noch einmal.

#### Dauerhafte Spezial-Regeln (vom Inhaber festgelegt – gelten für ALLE Spezial-Videos, ersetzen alle älteren/ähnlichen Angaben oben)

1. **Länge:** Spezial-Videos sind **mindestens 61 und höchstens 66 Sekunden** lang. Ist ein Video zu kurz, wird es zuerst
   **visuell verlängert** (Kamerafahrten, Reaktionen; technisch `options[n].sceneExtra`, längere Einstellungen). Reicht das nicht,
   bleibt das **letzte Bild des Outros zwei bis drei Sekunden länger stehen** (`outroMin`). Ist es zu lang, werden **Pausen und
   Kamerafahrten gekürzt** (z. B. `sceneExtra` 0, kürzere Pausen zwischen den Clips, kürzere Karten-/Abstimmungs-/Outro-Einstellungen).
   **Texte werden nie geändert.**
2. **Keine Dopplungen:** Die gesprochene Antwort ist kurz. Die Szene danach erzählt, was passiert, und **wiederholt die Antwort nicht**
   (gilt für Text UND Bild).
3. **Abstimmung und Outro:** Die Aufforderung, **A, B oder C in die Kommentare zu schreiben, kommt im ganzen Video nur EINMAL, nämlich
   im Outro.** Der Abstimmungs-Teil davor fragt nur **„Also, was machst du?“** mit Countdown. Im Outro wird zusätzlich gesagt, dass man
   **jemanden markieren** soll, dem das auch immer passiert, und **dem Kanal folgen** soll
   (z. B. „Schreib A, B oder C in die Kommentare, markier jemanden, dem das auch immer passiert, und folg gerne für mehr.“).
4. **Marken:** Markennamen dürfen im gesprochenen Text vorkommen, wenn der Inhaber das vorgibt. **Logos, echte Spielgrafiken, echte
   Produktdesigns und Figuren, die echten Personen ähneln, werden nie gezeigt** (Selbstprüfung bei den Standbildern).
5. **Video-Ideen (neu, vom Inhaber seit dem Tauben-Video):** Am Ende jedes Videos wird nach dem Outro-Satz zusätzlich
   **gesprochen**: „Neue Video-Ideen? Ab in die Kommentare!“ (direkt angehängt an `outro.speech`, z. B. „Schreib A, B oder C in die
   Kommentare, markier jemanden, dem das auch immer passiert, und folg gerne für mehr. Neue Video-Ideen? Ab in die Kommentare!“).
   Gleichzeitig erscheint derselbe Satz als gelbe Zusatzzeile (`outro.extra`, `extraCue` „Neue Video-Ideen“). Ausdrücklicher Wunsch
   des Inhabers – das zweite „in die Kommentare“ in diesem angehängten Satz ist erlaubt (Ausnahme zu Regel 3). Fehlt der Satz im
   gelieferten Outro-Text, wird er angehängt (Rest des Textes bleibt Buchstabe für Buchstabe) und im Bericht erwähnt.

- Abschnittslängen richten sich (sobald es Sprachaufnahmen gibt) automatisch nach der
  Länge der Audios. Bis dahin wird die Sprechdauer aus der Textlänge geschätzt
  (gemessen an der Pilot-Stimme: ca. 0,84 s + 0,059 s pro Zeichen).

## Look

- **UI-Stil „Warnschild“:** dunkles Anthrazit, Signalgelb als Akzent, Grün = richtig,
  Rot = falsch, weiße Schrift.
- **Schrift:** Barlow Condensed, lokal über `@fontsource/barlow-condensed`
  (nie über Google-Server laden).
- Drei große Antwortkarten mit Nummernkreis, Countdown-Ring, Kategorie-Symbol, Untertitel.
- **Hintergrund:** echte 3D-Szenen (@remotion/three), stilisierter hochwertiger Low-Poly-Look,
  schönes Licht, Kamerafahrten. Kein Fotorealismus.
- **Hauptfigur:** stilisierter Crashtest-Dummy aus einfachen Körperformen, ohne Gesicht,
  gelb mit schwarz-gelben Kreismarkierungen. Er spielt jede Option vor.
- Fertige 3D-Modelle von außen nur nach Rückfrage (Quelle + Lizenz nennen, z. B. CC0).

## Sichere Bereiche (1080 × 1920)

Dort darf nichts Wichtiges stehen (wird von App-Bedienelementen verdeckt):
- obere **160 px**
- untere **480 px**
- in der unteren Bildhälfte (ab y = 960) die rechten **140 px**

Es gibt eine Hilfsansicht, die diese Bereiche einblendet (Prop `showSafeZones`).

## Vorhandene Bausteine (Baukasten, wiederverwendbar)

> Regel (vom Inhaber): Vorhandene Bausteine (Bühnen, Figuren, Objekte, Bewegungen, Kleidung) dürfen und sollen
> wiederverwendet werden, aber nur, wenn sie wirklich zur Szene passen. Wenn etwas Neues besser aussieht oder
> besser passt, wird es neu gebaut – keine Scheu vor Neuerstellung. Neue Bausteine werden immer wiederverwendbar
> in den Baukasten aufgenommen. **Diese Liste immer aktuell halten.**

- **Bühnen:** Wald mit Weg (`wald`), sonnige Waldlichtung am Waldrand (`waldlichtung`, Variante des Waldes),
  Seeufer mit Uferweg, Böschung, bewegtem See + automatischer Unterwasser-Ansicht (`seeufer`),
  Meeresstrand an Nord-/Ostsee mit flachem, klarem Wasser, Spülsaum-Schaum, Dünen mit Strandhafer, Dünenzaun,
  Buhnen, Sonnenschirm (`meeresstrand`, Wellen wie beim Seeufer; Dummy dort automatisch barfuß),
  Hausgarten mit Rasen, umgegrabenem Gemüsebeet (dunkle Erde, Grabstelle), Holzzaun, Gartenhaus, Nachbarhaus,
  eigenem Wohnhaus, Apfelbaum (`garten`, freundliches Tageslicht, Atmo = Vogelgezwitscher vom Wald),
  Steinburg im Winter mit Torhaus, Rundtürmen, Burggraben (dunkles, kaltes Wasser, Eisschollen), kahlen Bäumen,
  Raureif, leichtem Schneefall, kaltem bläulichem Licht (`burg`, Atmo = `winter-atmo`),
  kleiner Friedhof bei Nacht mit Vollmond, Sternen, Bodennebel, Grabsteinen/Kreuzen, Grablichtern, Laternen,
  Eisenzaun, Kapelle, kahlen Bäumen, „Zombie-Grab“ (`friedhof`, leicht gruselig, aber freundlich, Atmo = `nacht-atmo`),
  helles gefliestes Badezimmer mit Spiegel, Badewanne, Erste-Hilfe-Schrank, Verbandskasten (`badezimmer`),
  gemütliches Wohnzimmer mit Sofa, Teppich, Couchtisch, Stehlampe, Regal (`wohnzimmer`, Atmo = `uhr-ticken`),
  helle Arztpraxis mit Schreibtisch, Laptop, zwei Stühlen, Liege, Sehtafel, Fenster (`arztpraxis`),
  gemütliches Wohnzimmer an Weihnachten am Abend mit Sofa, Teppich, Beistelltisch mit Plätzchen, Stehlampe, Regal,
  Fenster mit Schnee/Nachthimmel/Nachbarhäusern draußen, Fensterstern, Girlande, Zimmertür zum Flur (`weihnachtszimmer`,
  Atmo = `feuer-knistern`), Wohnungsflur mit Zimmertür, Wohnungstür, Garderobe, Läufer (`flur`),
  Mehrfamilienhaus von außen bei Nacht im Schnee mit Haustür, Vordach, Weg, Gehweg, Straße, Straßenlaternen,
  verschneiten Tannen, Schneefall (`hauseingang`, Atmo = `winter-atmo`),
  helle Küche mit Küchenzeile (Kühlschrank, Spüle, Kochfeld, Oberschränke, Fliesenspiegel), rotem Toaster, Kabel zur gut
  sichtbaren Doppel-Steckdose, Besen mit Holzstiel in der Ecke, Wanduhr, Fenster (`kueche`, `src/stage/Kitchen.tsx`, Atmo = `uhr-ticken`),
  Hausflur ohne Weihnachtsdeko (`hausflur`, sonst wie `flur`; Platz für den Sicherungskasten rechts neben der Wohnungstür),
  Boxring mitten in der roten australischen Steppe bei Sonnenuntergang (`outback`, `src/stage/Outback.tsx`: Ring mit Seilen + Eckpolstern,
  Ringboden 0,5 m hoch, Hocker in der roten Ecke, Grasbüschel rund um den Ring, Eukalyptusbäume, Tafelberge, tiefstehende Sonne,
  Klapptisch neben dem Ring, freie Zahnstelle im Gras; Atmo = `outback-atmo`),
  kleine Zahnarztpraxis mit Behandlungsstuhl (türkis, Lehne nach hinten), Behandlungslampe am Schwenkarm, Instrumentenablage,
  Schrank mit Waschbecken, Zahn-Poster (`zahnarztpraxis`, `src/stage/Dental.tsx`),
  Wohnküche = Küche + Spülmaschine (Edelstahl, rechts in der Küchenzeile) + Küchentisch (Mitte x −0.2, z 0.55, Platte 0,76 m) + roter
  Stuhl (`wohnkueche`, `src/stage/Kitchen.tsx`, Atmo = `uhr-ticken`),
  kleines gemütliches Schlafzimmer am Abend (`schlafzimmer`, `src/stage/Bedroom.tsx`, Atmo = `uhr-ticken`: Bett an der Rückwand rechts, Nachttisch
  mit Lampe, Schreibtisch unter dem Fenster links (Abendhimmel + Mond), Leseecke vorn links mit Stuhl + rundem Beistelltisch, Tür rechts, Teppich,
  Poster, Pflanze), Aufzugkabine mit Stahlwänden, Spiegel, Handlauf, Tastenfeld, Stockwerk-Anzeige + zwei Mitfahrenden (`aufzug`, Atmo =
  `aufzug-summen`), volle U-/S-Bahn mit Sitzbänken, gelben Stangen, Haltegriffen, Tunnel-Lichtern, vielen Fahrgästen (`bahn`, Atmo = `bahn-atmo`),
  alte Kaimauer an einem Kanal in der Stadt (`kanal`, `src/stage/Canal.tsx`, Atmo = `see-atmo`): Uferweg mit Kopfsteinpflaster, Randsteine, Quader-
  Mauer, bewegtes Wasser 1,3 m unter dem Weg, gegenüber zweite Mauer mit Geländer + Häuserzeile, Steinbogenbrücke links, Bäume, Laternen, Poller.
  Bahnhof (`bahnhof`, `src/stage/Station.tsx`, Atmo = `bahnhof-atmo`): Bahnsteig (Gleis 3) mit Bahnsteigkante, weißer Sicherheitslinie,
  Blindenleitstreifen, Gleisen mit Schotter/Schwellen, gegenüberliegendem Bahnsteig, Bänken, Fahrkartenautomat, hängender Anzeigetafel
  (erfundene Ziele, kein Logo), Stahlstützen, Glas-Hallendach mit Stahlbögen; dahinter Bahnhofshalle mit Fundbüro-Schalter (Schild „FUNDBÜRO“),
  Kiosk, Info, Ausgang, Bahnhofsuhr, Hängelampen. Variante `bahnhof-voll` = volle Halle mit vielen gehenden/wartenden Reisenden (freier Gang
  zum Fundbüro x −1 … 6.5). Wiederverwendbar (z. B. Handy im Gleis: Gleisbett y −0,76, Figuren dort y relativ zum Gleisbett).
  Herbstwald (`waldherbst`, `src/stage/AutumnForest.tsx`, Atmo = `wald-atmo`): Wald mit Weg wie `wald`, Laubbäume orange/rot/gelb, viel Laub
  auf dem Weg (Baustein `LeafLitter`), Laubhaufen an der Fundstelle `PISTOL_SPOT` (0.35, −1.2), kleine baumfreie Lichtung rechts vom Weg
  (x 1.4 … 14, z −7 … 9) für Kameras, Sonne von rechts. Waldrand an einer Straße (`waldstrasse`, gleiche Datei): Waldweg endet bei z 4.6 am
  Gehweg (z 5 … 7), Straße mit Mittellinie (z 7 … 13), gegenüber Gehweg, Hecken, vier Häuser (ab z 18), Straßenlaternen; Boden flach.
  Wald-Baukasten (`makeForestStage`) kann jetzt: eigene Bodenhöhe (`ground`), Weg nur in einem Bereich (`pathRange`), Deko-Sperrzonen (`decoAllowed`).
  Bahnsteig mit Oberleitung (`bahnsteig`, gleiche Datei, Atmo = `bahnhof-atmo`): wie `bahnhof`, dazu deutlich sichtbare weiße Linie (0,25 m, hell),
  Oberleitung über Gleis 3 + 2 (Bauteil `Catenary`: Masten zwischen den Gleisen bei z −4.12, x −54/−30/−6/18/42, Fahrdraht Welt-y 4.55) und
  schlanker Mast mit Lautsprecher-Trichter + Lampe (Bauteil `SpeakerMast`, Fuß (−2.6, 2.7), Trichter ca. (−2.45, 3.55, 2.42)).
  Reisende als Bühnen-Bauteil mit Gehbewegung + optionalem Rollkoffer: `Passenger` in `src/stage/Station.tsx`.
  Stadtpark in der Abenddämmerung (`park`, `src/stage/Park.tsx`, Atmo = `outback-atmo` = Grillen + Abendwind): Kiesweg entlang x (z −1 … 1),
  Parkbank (0, −1.65) Blick +z (Bauteil `ParkBench`), Platz „neben der Bank“ `PARK.beside` (1.3, −1.55), Laternen an (Bauteil `ParkLantern`) bei z −1.45
  (x −3.4, 4.2), Mülleimer, Bäume, Büsche, Häuser mit erleuchteten Fenstern, Abendrot; vorn (|x| < 11, z < 24) frei für Kameras.
  Polizeiwache (`polizeiwache`, `src/stage/PoliceStation.tsx`, Atmo = `uhr-ticken`): Wachraum W 6.4 × D 5.4, Tresen (Bauteil `ServiceCounter`) x −2.2 … 2.2,
  Platte 1,05 m, Vorderkante z −0.45; Tafel „POLIZEI“ (ohne Logo), Pinnwand, Uhr, Aktenschrank, Schreibtisch mit Bildschirm, Klingel, Schild „ANMELDUNG“,
  Fenster mit Abendhimmel, Tür rechts (Eingang ca. (2.75, 0.75)), Wartestühle, Pflanze. Besucher vor dem Tresen z ≈ −0.15 (face 0), Beamter dahinter (0.1, −1.68, face 180).
  Spielplatz an einem sonnigen Tag (`spielplatz`, `src/stage/Playground.tsx`, Atmo = `wald-atmo`): Sandkasten mit Holzrand (Sand x −1.6 … 1.6,
  z −2.0 … 0.7, 3 cm hoch, Sandspielzeug hinten links), Rutsche (Plattform (−3.8, −3.6)), Doppelschaukel (Sitze `PLAYGROUND.swings` (2.85 / 3.95, −3.4),
  Sitzhöhe 0,42; linker Sitz schwingt leicht, rechter hängt still für ein Kind), Bank (−3.4, 1.0, Blick +x), Mülleimer (2.6, 1.7), Büsche innen am Zaun,
  Zaun x ±7.5 / z −7 … 5.5 mit Eingang rechts (z 0.6 … 2.0), Schild am Eingang (`PlaygroundSign`, (7.3, 2.6), Tafel zeigt nach −x, „SPIELPLATZ“ +
  Telefon-Symbol ohne echte Nummer), Fallschutzmatten, Häuser in der Ferne (Tag). Vorn (z > 2.5, |x| < 6) frei für Kameras.
  Schlafzimmer am Morgen (`schlafzimmer-morgen`, `src/stage/Bedroom.tsx`): wie `schlafzimmer`, aber helles Morgenlicht, Fenster offen (ohne Mittelsteg,
  Flügel nach innen), draußen Rasen, Zaun, Nachbarhaus, Baum, Sonne (flache Kulisse). Bett: Kissen rechts (x ≈ 1.47), Dummy im Bett Hüfte (0.8, −1.425), face 270.
  Nachbarrasen (`nachbarrasen`, `src/stage/Garden.tsx`): Garten wie `garten`, dazu hinter dem Zaun der perfekte, leuchtend grüne Mährasen des Nachbarn
  (`NEIGHBOR_LAWN` x −9 … 10, z −12.4 … −7.15), Blumenbeet vor dem Nachbarhaus, Buchskugeln. Kamera z. B. hoch über dem eigenen Rasen über den Zaun.
  Große Wohnküche / Altbau-Loft (`kueche-gross`, `src/stage/Kitchen.tsx`, `KG`, Atmo `uhr-ticken`, Spezial Schwarzes Loch): W 10, D 8 (Rückwand z −4), H 5,2,
  Holzbalken, Hängelampe; Küchenzeile LINKS an der Rückwand (x −4.2 … −0.6, Platte 0,9) mit Kühlschrank (x −4.55), Spüle `KG.sink` (−3.4), Kochfeld (−1.5),
  Toaster, Oberschränke; freie Plätze auf der Platte `KG.pile` (−2.5, y 0.92, −3.7) und `KG.cups` (−0.95, y 0.92, −3.7). Rückwand RECHTS ist ein Objekt
  (`kuechenwand` bei (2.4, −4.0), face 180, durchbrechbar, Öffnung x 0.05 … 4.75, 4,9 m hoch) – dahinter Rasen, Hecken, Bäume, Häuser (Fahrzeuge warten
  bei x 2.4, z −5 … −35). Boden + Decke laufen nach vorn/seitlich weiter (Kameras dürfen weit vorn und außerhalb der Seitenwände stehen, Kamera-Höhe
  unter 5,2 halten, sonst sieht man über die Decke). Raummitte frei (Schwarzes Loch im Video bei (1.3, 2.4, 1.0)). `Room` (Rooms.tsx) kann jetzt
  `backX` = Rückwand nur zwischen zwei x-Werten.
  Eingangshalle / Foyer (`eingangshalle`, `src/stage/Foyer.tsx`, `FOYER`, Atmo `treppenhaus-atmo`, Spezial Tür drücken): W 10 × D 6 (Rückwand z −3), H 3,4,
  Schachbrett-Fliesen, Holzsockel, Wandlampen; Türöffnung mitten in der Rückwand (x −0.5 … 0.5, 2,2 m hoch) für das Objekt `druecktuer` bei (0, −3), face 180;
  dahinter sonniger Hof (Rasen, Hecken) – bei offener/gesprengter Tür sichtbar. Zwei Säulen 0,5 × 0,5 bei (±2.3, −0.4); sicherer Deckungsplatz hinter der
  linken Säule `FOYER.cover` (−2.75, 0.15) (Säule liegt auf der Linie Tür → Deckung, 4,2 m Abstand). Pflanzen bei x ±2.9 (neben der Tür) + ±4.4 vorn, Bank links.
  Rechts neben der Tür bis x 1.75 frei (Schiebetür). Seitenwände + Sockel von außen unsichtbar → Kameras dürfen außerhalb stehen.
  Chef-Büro (`buero`, `src/stage/Office.tsx`, Atmo `uhr-ticken`): W 4.4, D 4.4, Chef-Schreibtisch mit Bildschirm/Tischtelefon/Akten, Chefsessel, Aktenregal,
  Fenster mit Hochhäusern; Platz für den Wandkalender `OFFICE.calendar` (1.15, 1.45, −2.19), Chef davor (1.36, −1.72) face 0.
  Homeoffice mit offener Gartentür (`homeoffice-cookies`, `src/stage/Rooms.tsx`, `COOKIE_DOOR`, Atmo `uhr-ticken`, Spezial Cookies): wie `homeoffice-usb`
  (Schreibtisch am offenen Fenster, Dummy sitzend (−1.5, −0.4) face 270), dazu eine OFFENE TÜR in derselben Wand (x −2.5) vor dem Fenster: Mitte z 1.45,
  0,9 m breit, 2,05 m hoch, Türblatt (blaugrau) außen an der Hauswand aufgeklappt, Trittsteine führen in den Garten. Variante `homeoffice-cookies-aussen`
  (Atmo `wald-atmo`) = Hauswand von außen mit Fenster + Tür (Laibung, Rahmen, Stufe), Blumenbeet nach hinten (z ≥ 2.4) verschoben – Platz vor der Tür frei
  (Schlange der Agenten bei x −3.15 … −4.55, Tauziehen bei (−4.6, 2.1)). Room-Fenster kann jetzt `door` = zusätzliche Türöffnung in der Fensterwand.
  Schlafzimmer am Abend mit offenem Fenster (`schlafzimmer-nacht`, `src/stage/Bedroom.tsx`, Atmo `nacht-atmo`, Spezial Handy im Gesicht): wie `schlafzimmer`,
  aber großes OFFENES Fenster links (Mitte z −0.4, 1,2 m breit, Unterkante 0,9, Oberkante 2,2 m, ohne Flügel) mit echter 3D-Nachtkulisse draußen (`NightView`:
  Rasen ab x −1.9, Zaun x −6.5, Hecke x −10, Bäume, niedrige Häuserzeile x ≈ −24 mit hellen Fenstern, Hügel, Mond, Sterne) → Dinge können sichtbar durchs Fenster
  hinaus in den Nachthimmel fliegen; ohne Deckenleuchte (Kameras von oben sehen keine Lampenscheibe). Bett OHNE eingebaute Decke/Kissen/Kuscheltier → Objekte
  `bettdecke` + `kissen` in jeder Einstellung setzen (Kissen (1.47, y 0.45, −1.425), Matratze oben y 0,45). Dummy im Bett wie Wecker: Hüfte (0.8, −1.425), face 270.
  Kameras: Bett steht an der rechten Wand → Kamera NICHT rechts außerhalb (x > 1,8) stellen, sonst verdeckt das Türblatt das Bild (az ≤ ca. 10 bei Bett-Einstellungen).
  Room-Fenster kann jetzt `sash` (Flügel auch bei `outside`).
  Wohnzimmer für Spezial Legostein (`wohnzimmer-lego`, `src/stage/TrashLiving.tsx`, Atmo `uhr-ticken`, Dummy BARFUSS): `wohnzimmer-gross` (WZG, W 11, D 9, H 3,8)
  mit fest eingebauter Haustür-Wand (Tür zu, innen Garderobe = Flur-Ecke) + Möbeln (`LIVING_BIG`: Sofa an der linken Wand (−4.55, 0.4) Blick +x, Sitz 0,46 m,
  Armlehnen bei z −0.6 / 1.4 (Oberkante 0,66 m, x −5.05 … −4.15), Couchtisch (−2.75, 0.45), Teppich, Stuhl, Lampe, Pflanze, Fernseher rechts (4.85, 0.2), Board x ≥ 4.62).
  Kein Objekt `haustuerwand`/`wohnmoebel` nötig. Absperrband im Video bei (0, 0.5) mit `size` 1.9 (x −3.3 … 3.3, z −2.8 … 3.8).
  Kamera-Trick: Wände sind von außen unsichtbar → Kamera darf hinter die linke Schlafzimmerwand (x < −1.8, aber z außerhalb des Fensters).
  Müll-Straße (`muellstrasse`, `src/stage/Settlement.tsx`, `MUELL`, Atmo `wald-atmo`, Spezial Müll-Flüssigkeit): wie `siedlung`, das Haus des Dummys ist das
  Objekt `haus` bei (0, −12.5), face 180 (Tür (0, −9), Gartenweg x 0 bis zum Gehweg, Zaun z −5.45), GEGENÜBER fest das moderne Nachbarhaus mit heller Fassade
  (Bauteil `NeighborHouse`, Mitte (0, 12), Fassade z 8,5, Haustür bei x −0.25, Fenster unten x ±2.4, oben y 3,8–5,1) + zwei Einfamilienhäuser bei x ±12,
  niedrige Hecke z 5.75, Blumen vor der Fassade. Kameras: nicht hinter die Hecke (z > 5.3) und nicht in die Hecken zwischen den Grundstücken (x ±6/±18) –
  das Choreo-Skript prüft das (`check_cams`). Gute Totale „Flug zum Nachbarhaus“: hoch hinter dem Dummy aus seinem Vorgarten (−0.6, 6.5, −8.6) Blick (0.6, 1, 1), fov 62.
  Großes Wohnzimmer (`wohnzimmer-gross`, `src/stage/TrashLiving.tsx`, `WZG`, Atmo `uhr-ticken`): W 11, D 9 (Rückwand z −4,5), H 3,8, Dielen, Tapete, Fenster links;
  Rückwand rechts ist das Objekt `haustuerwand` bei (1.65, −4.5), face 180 (durchbrechbar, Öffnung x −0.05 … 3.35, 3,3 m hoch); draußen Einfahrt x 1.65, Straße,
  Häuser gegenüber. Möbel = Objekt `wohnmoebel` bei (0, 0), face 180. Müllwagen fährt bei x 1.65 nach +z bis WZG.truckStop (1.65, 0.5), Greifer packt bei WZG.bag (−0.95, 0.8).
  Kamera unter der Decke halten (y < 3,6), Seitenwände von außen unsichtbar.
  Feuerwehr-Übungsplatz (`uebungsplatz`, `src/stage/FireDrill.tsx`, `UEBUNG`, Atmo `wald-atmo`, Spezial Nachbar brennt): heller Betonplatz, rote Laufbahn
  entlang x bei z UEBUNG.runZ (1.6), Pylonen-Slalom z 0 (x −8 … 8), Reifen-Hindernis (−11, −3), Backstein-Übungsturm (−7, −9) mit Leiter, Gerätehaus mit drei
  roten Rolltoren (7, −11, Front z −7.5), Hydrant, Bank, Maschendrahtzaun, ohne Logo/Wappen. Liegestütz-Platz UEBUNG.pushup (0, 3.2), Schlauch-Bahn z 5.0.
  Kameras vorn (z > 4); Kamera nicht hinter z −6.5 (Turm/Gerätehaus).
  Straße mit brennendem Nachbarhaus (Spezial Nachbar brennt): Bühne `siedlung` + Objekte `haus` (0) und `haus1` … `haus4` (±12, ±24) bei z −12.5, face 180,
  Feuer = Objekt `hausfeuer` an derselben Stelle (siehe Objekte unten).
  Einfamilienhaus (`haus`): neuer Wert `lid` 0 … 1 = Haustür geht nach außen auf, dahinter warmer dunkler Flur.
  Aus dem Park jetzt exportiert und wiederverwendbar: `TrashBin`, `FarHouses` (mit `day` = Tagesansicht).
  Zwei Gärten nebeneinander (`nachbargarten`, `src/stage/NeighborGarden.tsx`, Atmo = `wald-atmo`; Nacht-Variante `nachbargarten-nacht` mit Mond,
  Sternen, warmen Fensterlichtern + Gartenlampen, Atmo = `nacht-atmo`): Doppelhaus hinten (Hauswände zum Garten z −7.8), niedriger weißer Lattenzaun
  (0,7 m) bei x = 0 mit Lücke fürs Gartentor (z 3 … 4, Figur `gartentor`), links Garten des Dummys mit Hundehütte (−8.3, −5.6) + welken Büschen,
  rechts Garten des Nachbarn mit Blumenbeeten, Rosenbüschen, Kugel-Buchs, Haustür (x 3.4) mit Stufe, Klingel + Türlampe; Platz vor der Tür (3.4, −6.42),
  Nachbar auf der Stufe (3.4, −7.42, y 0.16). Offenes Fenster im Erdgeschoss des Nachbarhauses (Mitte x 7.9, Brüstung 0,93 m, mit Gardinen,
  dahinter 0,4 m tiefer dunkler Raum): Figur „schaut aus dem Fenster“ bei `NG.window.spot` (7.9, −8.02), face 180 (HouseBlock-Prop `openWin`).
  Die Rasenflächen sind Figuren (`rasen` bei (−5.2, 0.6), `rasen2` bei (5.2, 0.6)), Koordinaten in `NG`.
  WG-Küche (`wg-kueche`, Nacht-Variante `wg-kueche-nacht` mit Mond, dunklem Licht, Wanduhr auf 3 Uhr; `src/stage/Kitchen.tsx`, Plätze in `WG`,
  Atmo = `uhr-ticken`): Küche wie `kueche`, aber großer Kühlschrank als Objekt (`kuehlschrank` bei (−2.13, −1.94), face 180), Küchentisch (−0.2, 0.55,
  Platte 0,76) mit zwei Stühlen (links (−0.98, 0.55) Blick +x = face 90, rechts (0.58, 0.55) Blick −x = face 270), Schreibtisch hinten rechts (Platte 0,74)
  mit Stuhl (1.75, −1.3, face 0) + Laptop-Objekt (`laptop` bei (1.75, y 0.74, −1.88)), Wandregal (Brett 1,55 m) mit Ordnern Steuer/Miete/Strom/WG-Kasse und
  freiem Platz (2.25, y 1.565, −2.045), Putzplan an der Rückwand, Zimmertür des Mitbewohners rechts (`zimmertuer` bei (2.5, 0.75), face 270, dahinter dunkle
  Öffnung), Wandkalender rechts (`kalender` bei (2.485, y 1.45, −0.45), face 270). Kein Besen.
  Treppenhaus (`treppenhaus`, `src/stage/Stairwell.tsx`, Plätze in `TH`, Atmo = `treppenhaus-atmo`): Podest in einem Mehrfamilienhaus am Tag
  (x −1.4 … 1.4, Rückwand z −2.8 mit großem Treppenhausfenster + Fensterbank + Heizkörper, Blick auf Nachbarhaus/Baum, Decke 2.75 mit Leuchte),
  Ölsockel graugrün bis 1,1 m, Fliesenboden, zwei gegenüberliegende Wohnungstüren (Türblätter = Objekte): links Tür des Dummys (`treppentuer2` bei
  (−1.4, −1.43), face 90, Holz), rechts Tür des Nachbarn (`treppentuer` bei (1.4, −0.03), face 270, `side` 1 = gespiegelt → Spalt öffnet hinten
  Richtung Klingel); Fußmatten, Klingeln als Objekte (`klingel` bei (1.392, y 1.38, −1.18) face 270, `klingel2` bei (−1.392, y 1.38, −1.22) face 90),
  Treppe nach unten rechts (x 0.1 … 1.4) ab z 0.9 nach +z, 13 Stufen (unten z 4.54, y −2.34; `groundHeight` folgt der Treppe), Treppenauge mit Geländer,
  Pflanze, Schuhregal. Hinter den Türen kleine Räume (beim Nachbarn dunkel mit Paketbergen – sichtbar durch Spalt/Klappe).
  Kamera-Trick: Seitenwände von außen unsichtbar → Kamera hinter die linke Wand (x < −1.4, z > −1.25) bzw. rechte Wand (x > 1.4, z < −1.2 oder z > 0.1).
  Bahnsteig mit Verspätungs-Tafel (`bahnsteig-verspaetung`, `src/stage/Station.tsx`): wie `bahnsteig`, aber ohne die große Anzeigetafel – dafür das
  Objekt `anzeigetafel` frei platzierbar. Bahnstrecke auf dem Land am Morgen (`bahnstrecke`, `src/stage/Railway.tsx`, `RAILWAY`, Atmo `wald-atmo`): eingleisig
  entlang x bei z 0, Schienenoberkante y 0.3 (Fahrzeuge y 0.3, face 90 = nach +x), Schotterbett, Felder, Hecken, Bäume ab |z| > 7, Hügel, Strommasten,
  Weidezäune (z −6.2 / 14), Platz für das Signal bei (30, 2.6), vorn frei für Kameras. Landstraße (`landstrasse`, gleiche Datei, `LANDSTRASSE`): Straße entlang x
  bei z 0 (z −3.5 … 3.5, Mittellinie, Leitpfosten, Allee hinten), Wegweiser „Büro 12 km“, Bürogebäude mit Dachschild „BÜRO“ bei (74, −16), Parkplatz davor.
  Wohnzimmer mit Homeoffice (`wohnzimmer-homeoffice`, `src/stage/Rooms.tsx`, `HOMEOFFICE`): `wohnzimmer` + gemütlicher Holz-Schreibtisch am Fenster (linke Wand,
  Platte 0,74, x −2.5 … −1.9, z −1.05 … 0.25) mit Schreibtischlampe, rotem Stuhl (Dummy sitzend bei (−1.5, −0.4), face 270), runder Teppich; Laptop/Uhr/Tasse als Objekte.
  Monstertruck-Bühnen (`src/stage/Monstertruck.tsx`): Wohnstraße am Tag (`wohnstrasse`, `WOHNSTRASSE`, Atmo `wald-atmo`): Fahrbahn entlang x bei z 0
  (z −3.2 … 3.2), hinten Parkstreifen mit Buchten (z −3.2 … −5.6, Parkplatz des Dummy-Autos (0, −4.4), face 90), Bordstein, Gehweg z −5.6 … −8.2 (0,12 hoch,
  `groundHeight` = 0,12 → Figuren dort einfach mit y 0), Vorgärten + Hecken, Reihenhäuser in Pastell ab z −13, Laternen, Parkschild; vorn schmaler Gehweg
  z 3.2 … 5.4 + Wiese (Kamera frei). Museumshalle (`museum`, `MUSEUM`, Atmo `museum-atmo`): weiße Wände, heller Holzboden, Rückwand z −5 (x ±7), Seitenwände
  x ±7 von außen unsichtbar, Höhe 5,2; Platz fürs große Kunstwerk `MUSEUM.frame` (0, 2.75, −4.98) mit zwei Scheinwerfern an der Deckenschiene, Kordel-Absperrung
  (z −3.45, x −2.6 … 2.6), Fantasie-Bilder an den Seitenwänden, Skulptur auf Sockel, Bank. Acker am Stadtrand (`acker`, `ACKER`, Atmo `wald-atmo`): matschiger
  Acker mit Furchen, Matschpfützen, Hügeln (Bodenhöhe `ackerHeight`, gleiche Formel `acker_h` im Choreo-Skript; Fahrzeug-Neigung `tilt` daraus berechnen),
  Häuser + Hochhäuser im Hintergrund; Verfolgungsweg entlang +x bei z ≈ 0 (x −40 … 70), vorn flach.
  Siedlung (`siedlung`, `src/stage/Settlement.tsx`, `SIEDLUNG`, Atmo `wald-atmo`): Siedlungsstraße entlang x bei z 0 (Fahrbahn z −3 … 3), Gehwege z −3 … −5
  und 3 … 5 (vorn = sicherer Zuschauer-Platz der Nachbarn, Blick zu den Häusern face 0), Grundstücke je 12 m breit (Mitten x 0 = Dummy, ±12, ±24, ±36),
  Hecken dazwischen, weißer Vorgartenzaun mit Weg-Lücke, Briefkästen, Bäume, ferne Häuser. Die Häuser sind OBJEKTE (`haus1` … `haus6` bei (x, −12.5), face 180,
  Tür bei z −9) → plattdrückbar. Grundstück des Dummys leer (Erd-Rechteck 7 × 7 m), Fußmatte bei (0, −8.65), Gartenhaus-Objekt bei (−3.2, −20.5) face 180.
  Gartenhaus von innen (`gartenhaus-innen`, gleiche Datei, `SHED_HALL`, Atmo `museum-atmo`): riesige Holzhalle (x ±24, Rückwand z −34, Vorderwand z 8 mit der
  kleinen Tür 0,8 × 1,8 m bei x 0, Höhe 18), Dielen, Dachbalken, Hängelampen, winzig wirkende Gartengeräte/Regale; Mitte frei für das Haus (`haus` bei (0, −12)) auf
  Rasenstück. Kamera innen starten (z ≈ 7.5), Vorderwand ist fest. Für Totalen in der Halle Kamera von Hand setzen (fov ≈ 60), sonst landet fitcam hinter der Wand.
  Büro-Etage (`bueroetage`, `src/stage/OpenOffice.tsx`, `BUERO`, Atmo `buero-atmo`): helles Großraumbüro (Teppich, x −16 … 0) + gläsernes Chefbüro
  (Holzboden, x 0 … 6.4, z −6.2 … −1.0), Wände 5 m hoch ohne sichtbare Decke (großer Bagger passt hinein). Linke Chefbüro-Wand = OBJEKT `buerowand`
  bei (0, −3.6) face 90 (durchbrechbar), Vorderwand = Glas mit Tür x 1.0 … 1.86 (Türblatt = Objekt `glastuer` bei (1.86, −1.0) face 0, geht nach innen auf),
  Schild „CHEF“. Chef-Schreibtisch (3.9, −4.5) Platte 0,76, Chefsessel (3.9, −5.3) (Figur dort y 0.09, face 180), Besucher (3.9, −3.7) face 0, Regal + Pflanze
  hinten rechts. Großraumbüro: Schreibtisch-Inseln (`OfficeDesk`, Stuhl vorn) bei z 2.4 (x −4.2 = Platz des Dummys, Stuhl (−4.2, 3.05) face 0; −5.9, −10.2,
  −11.9) + bei z 4.6 (x −10.2/−11.9); Streifen z −5.8 … −1.8 vor der Chefbüro-Wand frei (Bagger-Weg z −3.7). Kaffee-Theke x −2.8 … −0.8, z 0.45 … 1.05
  mit Kaffeemaschine (`CoffeeMachine`, ohne Logo) bei (−1.0, 0.75); davor stehen (−1.0, 1.33) face 0 = Blick durchs Glas ins Chefbüro.
  Wände/Glas von außen unsichtbar bzw. durchsichtig → Kameras dürfen außen stehen. `ExecChair` (Chefsessel) aus Office.tsx jetzt exportiert.
  Autobahn mit Stau (`autobahn`, `src/stage/Highway.tsx`, `HIGHWAY`, Atmo `autobahn-atmo`): sonniger Nachmittag, Verkehr nach +x, drei Spuren z −3.75/0/3.75
  (Rand ±5.625), Standstreifen bis z 8.1, Außen-Leitplanke z 8.6, Mittelstreifen mit doppelter Leitplanke z −7.15, leere Gegenfahrbahn bis z −20.4,
  Schilderbrücke bei x −48 (erfundene Ziele „Kreidezeit 12 km“, „Dinotal 2 km“), Gebüsch am Rand (`HIGHWAY.bushes`, z ≈ 11.5, Raptoren-Verstecke),
  Wiese/Felder, Bäume vorn erst ab z 70 (Kameras auf der Wiese frei), Hügel. Weltraum (`weltraum`, gleiche Datei, Atmo `weltraum-atmo`): schwarzes All
  mit Sternen + Nebeln (folgen der Kamera). Busch-Bauteil `Bush` exportiert.
  Waschkeller (`waschkeller`, `src/stage/Laundry.tsx`, `WASCH`, Atmo `keller-atmo`): W 5.6, D 5.0 (Rückwand z −2.5), H 3.3, graue Bodenfliesen, halbhoch
  gefliest, Rohre, Glühbirne, Kellerfenster links oben, Regal mit Waschmittel-Kartons ohne Aufdruck + Weichspülern, Wäschekorb links (−1.75, −1.0), Badematte;
  Platz für die XXL-Waschmaschine (Objekt `waschmaschine`) bei (0.5, −1.45), face 180 → Front z −0.45, Glas z ≈ −0.36, Bullauge-Mitte y 1.25, Trommelboden y 0.43.
  Trommel innen (`trommel-innen`, gleiche Datei, `TROMMEL`, Atmo `trommel-atmo`): das Innere der Waschmaschine als riesige Höhle – Lochblech-Zylinder Radius 14
  (Achse entlang z, Boden steigt seitlich = groundHeight), Rückwand z −34 mit Nabe, vorn bei z 15 das riesige Bullauge (Kamera bei z ≈ 20 schaut durch den Ring
  hinein = „durch das Bullauge fahren“), Sockenberge (bunte Stoff-Hügel + viele einzelne Socken, instanziert), Sockenteppich auf dem Weg (x ±3, z −10 … 14),
  riesige verlorene Dinge (Knöpfe, Münzen ohne Motiv, Haargummis, Kassenzettel ohne Namen, Taschentuch-Fetzen, Löffel, leerer Joghurtbecher), kleiner freier
  Schatz-Hügel `TROMMEL.treasure` (0.4, −7.2) für die Lieblingssocke. Weg des Dummys entlang x ≈ 0 von z 9 nach −6.5; nahe Kameras vor ihm (kleineres z) schauen
  Richtung Bullauge.
  Gaming-Zimmer (`gamingzimmer`, `src/stage/Bedroom.tsx`, `GAMING`, Atmo `gaming-atmo`): Schlafzimmer am Abend (Bett, Fenster, Tür wie `schlafzimmer`), aber
  statt Schreibtisch/Leseecke/Nachttisch eine Gaming-Ecke an der Rückwand links: schwarzer Tisch x −1.75 … −0.45, z −1.9 … −1.25, Platte 0,75 m, vier schlanke
  Beine (darunter frei), RGB-Leisten (Tischkante, Mauspad, Rückwand, Decke; Farbwechsel), Headset, Maus, Dosen ohne Marke, Gaming-Stuhl (Lehne hinten +z) bei
  (−1.1, −0.95) → Dummy sitzt dort face 0, Laptop bei (−1.1, y 0.75, −1.38) face 180; Plakat „PIRAT-TOKEN“ (selbst gestaltete Münze) über dem Tisch bei
  (−1.1, 1.68, −1.885); Laptop-Stapel unter dem Tisch bei (−0.70, −1.45) face 90. Plakatrahmen + Wand-LEDs nur von vorn sichtbar → Kamera darf hinter die
  Rückwand (unter/neben dem Plakat durch auf das Gesicht des Dummys).
  Tauben-Straße (`taubenstrasse`, `src/stage/Settlement.tsx`, `TAUBEN`, Atmo `wald-atmo`): wie `siedlung`, aber mit dem Haus des Dummys (Objekt `haus`
  bei (0, −12.5), face 180, Vorderseite z −9; Wert `door` 1 = Fenster offen/dunkel), Holz-Strommasten auf dem vorderen Gehweg (x −20/−8/4/16, z 5.6) mit drei
  Leitungen (Höhe `wireY(x)`, ca. 6,2–6,5 m, durchhängend; Tauben-Reihe auf der mittleren Leitung x −6.9 … 3), großer Baum gegenüber (6.2, 9.2) mit drei
  waagerechten Ästen (y 3.1/3.9/4.7) → 15 Sitzplätze `TAUBEN.perches`, Blick zum Haus face 0.
  Für „Park“-Szenen dort: Parkbank als Objekt `parkbank` auf der Wiese vorn (im Taube-angekackt-Video bei (−1.6, 6.5), face 180; Lehne oben y 0,875
  bei z −0,23, Armlehnen y 0,68 bei x ±0,78), Tauben-Ladestation `ladestation` am Mast x 4 (face 90). Bahn der Tauben-Reihe dort x −4.5 … 3.3.
  Dachboden (`dachboden`, `src/stage/Attic.tsx`, `ATTIC`, Atmo `uhr-ticken`): gemütlicher Dachboden unter dem Satteldach (x ±2.6, Rückwand/Giebel z −2.2, First
  3,0 m, Kniestock 0,9 m), Holzdielen, Sparren, Lichterkette am First, rundes Giebelfenster (−0.55, 2.05), Holztür rechts (Mitte x 0.92) – Schilder an der Tür bei
  z −2.125 (face 180: `hausordnung` y 1.33, `putzplan` y 0.72), Nester (Holzkisten mit Stroh, Bauteil `NestBox`) in einer Reihe vor der Rückwand + Brett darüber
  (`ATTIC.nests`), Teppich, Futternapf. Kamera z. B. [0.6, 1.05, 3.4] Blick [−1.0, 0.5, −1.4] (fov 40) für die Nester.
  Goldfisch-Bühnen (`src/stage/Goldfish.tsx`): Supermarkt-Parkplatz am Tag (`parkplatz`, `PARKPLATZ`, Atmo `wald-atmo`): Fahrgasse entlang x bei z 0
  (z −3 … 3), Zufahrt von links (x < −22), Parkbuchten hinten (z −3 … −8) + vorn (z 3 … 8), neutraler Supermarkt (Front z −16.5) mit Schild „SUPERMARKT“
  (keine Marke), Einkaufswagen-Häuschen, Laternen, Pflanzinseln; vorn (z > 9) Grünstreifen, Bäume erst ab z 22 → Kamera frei; Platz fürs Futterhäufchen
  `PARKPLATZ.pile` (1.5, 0). Variante `parkplatz-ring`: Boxring aus dem Känguru-Video (`Ring` aus Outback.tsx jetzt exportiert) mitten auf dem Parkplatz
  (Mitte (0, 0), Boden 0,5 m, Ecken ±2,6), Auto parkt bei `PARKPLATZ.ringCar` (−9.3, −5.6). Kurvige Landstraße (`kurvenstrasse`, `KURVE`, Atmo `wald-atmo`):
  Mittellinie `kurveZ(x)` (Sinus A 7, Wellenlänge 64, ab x 18 gerade bei z 0; gleiche Formel `kurve_z` im Choreo-Skript), Fahrbahn ±3,2, Spur für +x bei
  +1,6 (Helfer `lane`/`lane_face`), Leitpfosten, Felder, Hügel, Bäume ≥ 9 m neben der Straße; am Ende rechts ein Parkplatz mit 6 Querbuchten
  (`KURVE.spots`, Mitten x 44 … 64, z 7.6; rückwärts eingeparkt = face 0). Aquarium von innen (`aquarium-innen`, `AQUA`, Atmo `aquarium-atmo`):
  riesiger Raum (x ±22, Rückwand z −30, Wasseroberfläche y 16), bunter Kies, riesige Plastikpflanzen, Taucherfigur (ca. 4 m) bei (5.2, −6.5),
  Luftblasen-Pumpe mit Blasensäule bei (−7.5, −8), Lichtstrahlen, Schwebeteilchen; Platz des Dummys `AQUA.home` (0, 0). `DayLight` + `useTreeGeos`
  aus Monstertruck.tsx jetzt exportiert.
  Stilisierte Mitmenschen ohne Gesicht als Bühnen-Bauteil: `Commuter` (Farben, Arm hoch zum Haltegriff) in `src/stage/Bedroom.tsx`.
  Weihnachts-Bühnen in `src/stage/Christmas.tsx` (Bausteine `HoleWall` = Wand mit Tür-/Fensteröffnungen, `Snowfall`, `SnowyPine`).
  Die drei Innenräume entstehen aus dem Raum-Baukasten in `src/stage/Rooms.tsx` (Möbel `Chair`, `Sofa` wiederverwendbar).
- **Dummy-Bewegungen:** stehen, gehen, rennen, klettern, langsam rückwärts/seitlich gehen, stolpern,
  beschwichtigen, winken, gebissen zusammenzucken, besorgt zur Wade schauen, zur Wade beugen (Aussaugen),
  Band ums Bein wickeln, hinsetzen, ruhig sitzen, sitzen + telefonieren,
  angeschnallt im Auto sitzen, Gurt lösen, Knopf am Fensterheber drücken, durchs Fenster klettern,
  an der Oberfläche schwimmen, gegen die Tür drücken, ruhig sitzen und warten,
  barfuß waten, auf etwas treten + zusammenzucken, auf einem Bein hüpfen, sitzen + Fuß halten, Eis auf den Fuß halten,
  Stachelreste mit Pinzette entfernen, Temperatur mit dem anderen Fuß testen, Fuß ins heiße Wasser stellen,
  im tiefen Wasser kaum noch über Wasser kommen,
  umgraben, auf etwas Hartes stoßen + erstarren, erstarrt stehen, hinknien + Erde wegschieben, Schweres anheben,
  Schweres tragen, Schweres ablegen, Schubkarre schieben, ganz langsam rückwärts weggehen, Stelle mit Warnstab
  markieren, andere warnen (winken + zeigen), stehend telefonieren,
  über eine Brücke gehen, abrutschen + ins Wasser fallen, nach Luft schnappen, hektisch kraulen, im Wasser an der Jacke
  zerren, auf dem Rücken treiben, ruhig in Rückenlage schwimmen, am Rand festhalten (+ um Hilfe winken),
  in den Arm gebissen zusammenzucken + Arm halten, Unterarm halten, Bissstelle anschauen, Pflaster aufkleben,
  auf Sofa/Stuhl sitzen, auf dem Sofa warten (Finger trommeln, Blick Uhr ↔ Arm), Arm unter fließendes Wasser halten,
  Desinfektionsspray sprühen, Kompresse auflegen + verbinden, sitzen + Impfpass zeigen, sitzen + nicken/erklären,
  entsetzt zurückweichen, mit dem Eimer rennen (oder stehen), kniend Geschenke hervorziehen, Tür zuziehen,
  telefonieren + mit links winken,
  zitternd festhängen (`stuck`), von hinten an den Armen packen (`grabarms`), mit nassem Handtuch schlagen (`towelswing`),
  Schalter im Sicherungskasten umlegen (`switchoff`), mit dem trockenen Besenstiel schieben (`broompush`),
  hinknien + telefonieren (`kneelcall`),
  Boxhaltung (`boxguard`), getroffen werden + taumeln (`hitstagger`), benommen mit Hand an der Wange (`dazed`),
  hinknien + Zahn im Gras suchen (`searchkneel`), Zahn vorsichtig an der Krone hochheben (`pickcrown`), Zahn halten (`holdtooth`),
  Zahn unter dem Wasserhahn abspülen (`rinsetooth`), Zahn ins Taschentuch wickeln (`wraptooth`), Zahn ablegen in Glas/Box/Milch
  (`placetooth`), halb liegend im Behandlungsstuhl (`dentalsit`),
  erschrocken auf den angebissenen Tab in der Hand starren (`tabstare`), Finger bis kurz vor den Mund – nur angedeutet (`fingermouth`),
  Glas Milch trinken (`drinkmilk`), ins Küchenpapier ausspucken (`spit`), Tab-Packung in den Oberschrank räumen + Tür zudrücken (`stowtabs`),
  mit dem Rücken an die Wand gedrückt, Hände flach an der Wand (`wallpress`), verkrampfen + Fäuste ballen + zittern (`clench`),
  hinsetzen auf Stuhl/Bett 0,45 m (`bedsitdown`, danach ruhig atmen), aufrecht sitzen + Bauchatmung 2 s ein / 4 s aus, Hände auf dem Bauch (`sitbreathe`),
  Wasser trinken + Coolpack in den Nacken über die Werte `sip` / `pack` (0 … 1, bei `sitbreathe`/`bedsitdown`), angespannt stehen (`uneasy`),
  in der Bahn am Haltegriff festhalten (`holdstrap`),
  Magnet an der Leine werfen (`magthrow`), Seil Hand über Hand hochziehen (`haul`), erschrocken erstarren mit Seil in der Hand (`startle`),
  langsam in die Hocke + Hängendes vorsichtig absetzen (`lowerset`), Granate festhalten + Magnet abziehen + aufstehen (`unhook`),
  Granate vor der Brust halten (`holdgren`), mit der Granate zum Werfen ausholen (`windup`), durchs Beifahrerfenster etwas auf den Sitz legen (`placeseat`),
  sich umschauen + Koffer bemerken (`lookaround`), zum Koffer beugen + an den Schnallen fummeln (`bendopen`), Koffergriff greifen + Teleskopgriff
  ausziehen (`grabcase`), Rollkoffer hinter sich herziehen (`rollcase`), auf etwas zeigen + mit jemandem rechts daneben reden (`pointtalk`),
  verlegen am Hinterkopf kratzen + Hand nach vorn (`sheepish`), etwas überreichen (`handover`), Absperrband abrollen beim Gehen (`tapewalk`),
  zuhören + nicken (`listen`) – alle auch für Kumpel, Bahnmitarbeiterin, Bundespolizist;
  erschrocken stehen bleiben + auf den Boden zeigen (`spotpoint`), hinknien + etwas aufheben + vor sich halten (`pickup`), in die rechte Jackentasche
  stecken (`pocket`), mit beiden Händen an etwas herumfummeln (`fiddle`), einen Schritt zurücktreten (`stepback`), Handy vor der Brust + tippen
  (`markphone`), Stopp-Hand heben (`stophand`) – auch für Polizist/Polizistin/Nachbar;
  vorhanden und wiederverwendet: langsam rückwärts weggehen (`retreat`), andere warnen (`warn`), telefonieren (`call`);
  Geldkoffer: kniend Koffer umkippen + aufklappen + erstarren (`opencase`), kniend umschauen (`kneellook`), Deckel zudrücken (`closecase`),
  Koffer greifen + unter den linken Arm klemmen (`tuckcase`), geduckt schleichen mit Koffer unterm Arm (`sneak`), Bündel aus dem Koffer in die Jacke
  stecken (`grabwads`, alle 1,5 s), mit Koffer in der Hand gehen/stehen (`carrycase`/`holdcase`, Koffer `hand` 1 + `drop` 0.4), Koffer auf den Tresen
  heben (`setcounter`), am Tresen Formular ausfüllen (`fillform`, Kugelschreiber automatisch), jubeln (`cheer`). Achtung: Auf der Wache face 0 (zum Tresen).
  Bahnsteig: außer Atem vorgebeugt, Hände auf den Knien (`pant`, mit `breath`/`heave`), Durchsage hören – aufrichten, Kopf nach links oben, Hand hinters Ohr,
  ab 2,2 s Blick das Gleis entlang (`perkup`), zügig rückwärts gehen mit Blick zum Gleis (`hurryback`, Weg über Zeitpunkte), sicher stehen und dem
  vorbeifahrenden Zug mit dem Kopf folgen (0,8–2,6 s links → rechts, `brace`), an der Kante stehen + leicht vorneigen, Blick nach links (`edgelean`),
  Handy quer mit beiden Händen vors Gesicht + filmen, mit Weg = Schlurf-Schritte (`filmphone`, Handy-Objekt `filmhandy` mit `hand` 1, `drop` −0.05).
  Spritze: im Sand etwas entdecken + stehen bleiben (`notice`), in die Hocke + mit spitzen Fingern greifen + weit von sich halten (`pinchpick`, Ziel 0,55 m vor ihm,
  Griff bei 0,9 s), damit gehen/stehen (`pinchcarry`), Kappe auf die Nadel stecken wollen – Nadel rutscht ab Richtung Finger (`recap`, ab 1,45 s; bei ca. 1,65 s
  einfrieren = vor der Berührung), Arme freundlich ausbreiten + Kinder wegschicken (`shoo`), Handy mit beiden Händen hoch + fotografieren (`photo`, Blitz bei 1 s);
  vorhanden und wiederverwendet: telefonieren (`call`), aufheben (`pickup`, für den Ast), Stelle markieren (`mark`, mit Ast `plant`), erklären (`pointtalk`).
  Wecker-Spezial (verschlafen): im Bett liegen/schlafen (`bedsleep`), hochschrecken + auf die Uhr starren, ab 0,9 s Hände an den Wangen (`bedwake`), aufrecht
  sitzen (`bedsit`), zurück ins Kissen fallen lassen (`bedflop`), halb liegend auf den Kalender auf dem Schoß schreiben (`bedwrite`, `LAP_CAL`: Kringel 0,3–1,4 s,
  Schrift 1,5–3,3 s), Partyhütchen aufsetzen (`bedhat` + Wert `partyhat` 0 → 1), Konfetti-Kanone hoch + Schuss bei 0,6 s (`bedconfetti`, Konfetti als Figur
  `konfetti`), gemütlich telefonieren (`bedcall`, Handy links), zufrieden auf den Kalender zeigen (`bedpoint`), im Bett winken (`bedwave`), Wecker über dem Kopf
  werfen (`throwclock`, Abwurf 0,62 s), zweimal mit dem Hammer schlagen (`hammer`, Treffer 0,6 + 1,6 s, Kopf 0,77 m vor / 0,25 m rechts / 0,74 m hoch),
  Hammer locker halten (`holdhammer`), gießen (`watering`), vom Gießen aufschauen (`lookup`). Chef: Handy am Ohr + Finger sucht auf dem Wandkalender
  (`calsearch`), „Hm?“ mit Hand in der Hüfte (`chefhm`, mit `brow`/`question`). Schlüsselwert `cut: true` = harter Schnitt ohne Überblendung.
  Kinder: auf der Schaukel sitzen + Beine baumeln (`swingsit`, y 0.15), im Sand buddeln (`sandplay`), dazu `run`, `wave`, `cheer`, `listen`, `stand`.
  Nachbars Rasen (Spezial): neidisch über den niedrigen Zaun schauen, Hände auf der Latte, Zehenspitzen + Seufzer (`envy`), übertrieben auf Zehenspitzen
  schleichen (`tiptoe`, mit Weg), vorgebeugt Rasen mit der Sprühdose ansprühen – Dose + grüner Nebel automatisch (`spraylawn`), über einen niedrigen Zaun
  steigen (`climbover`, 2,2 s, Weg über Zeitpunkte), geduckt mit dem Rasenmäher davonschleichen (`mowsneak`, Mäher `"attach": "dummy", x 0, y 0, z 0.88`,
  Mäher-Bewegung `push` = Räder drehen), Aktenkoffer rechts + mit links klingeln (`ringbell`, Klingel 0,42 m vor ihm auf 1,38 m), Brief in den Briefkasten
  werfen (`postletter`, Schlitz 0,5 m vor ihm auf 1,08 m), triumphierend Arme verschränken (`armscross`); Nachbar: kniend mit der Nagelschere schneiden
  (`snip`), gießen mit linker Hand in der Hüfte (`waterplants`), Klemmbrett mit beiden Händen halten (`holdboard`). Wiederverwendet: Vertrag unterschreiben =
  `fillform` (Klemmbrett 0,5 m vor ihm), Schweres vor dem Bauch tragen + gehen (`carrywalk`, Fliegerbombe `"attach": "dummy", x 0, y 0.95, z 0.4,
  face −90`, danach `lower` + Bombe frei liegend y 0.16, face = Dummy-face + 90), alle 1,6 s Laub mit beiden Armen schaufeln und über den Kopf
  nach vorn werfen (`leaftoss`, Abwurf ca. 1,0 s – Objekt `laubwurf` an gleicher Stelle/Richtung mit `show`), warten auf dem Gartenstuhl = `couchwait`
  (+ Shot-Feld `timer` als Zeitraffer-Uhr), verwirrt umschauen = `lookaround` + `question`, verdutzt am Kopf kratzen = `sheepish`, winken, gehen, `notice`.
  WG-Küche (Dummy UND Kumpel/Mitbewohner, Details in `wgPose` in Dummy.tsx): Kühlschrank öffnen + leeren Becher entdecken (`fridgeopen`, Dummy bei
  `WG_FRIDGE_STAND` (−1.55, −1.05) face 0, Tür-Wert `door` 0 → 1 genau von 0,4 bis 1,2 s nach Bewegungsbeginn, Becher ab 2,0 s links in der Hand), entsetzt
  erstarren (`aghast`), großen roten Knopf drücken (`pressbutton`, Knopf 0,5 m vor ihm, Treffer 0,72 s), Zettel schreiben (`writenote`, Tisch 0,42 m vor ihm) +
  auf den Becher kleben (`sticknote`, 0,5 s), am Laptop tippen (`typedesk`, sitzend), kniend Briefe unter der Tür durchschieben (`slideletter`, alle 1,0 s,
  Schub 0,6–1,0 s), Stempel kräftig aufdrücken (`stamp`, Treffer 0,58 s), Ordner ins Regal stellen (`shelve`, loslassen 1,35 s, dann Hände in die Hüften);
  verstohlen Joghurt löffeln (`spoon`), Becher mit Zettel lesen + erschrocken zurückzucken (`readnote`, 1,2 s), Becher ganz langsam abstellen (`putback`, 2,2 s),
  Briefe mit wachsendem Entsetzen öffnen (`openletters`, alle 1,8 s: Rechnung → 1. Mahnung → 2. Mahnung, Schrift zur Kamera), sitzend Münzen einzeln zählen
  (`countcoins`, alle 0,8 s), Joghurt von der Stirn wischen + probieren + Daumen hoch (`wipebrow`). Werte: `glasses` (Lesebrille), `splat` (Joghurt am Kopf),
  `teeth` 1 beim Kumpel = Grinsen.
  Paket beim Nachbarn (Spezial, Details in `paketPose` in Dummy.tsx): Dummy klingelt + wartet genervt mit verschränkten Armen + Fußtippen, alle 3,4 s
  erneut (`ringwait`, Klingel 0,42 m vor ihm, 0,3 m rechts, 1,38 m hoch), Zelt aufbauen (`pitchtent`, Packsack 0,45 m vor ihm, Arme hoch bei 1,2–2,0 s),
  auf dem Boden sitzen (`tentsit`, Knie hoch), im Topf rühren (`tentcook`, Topf 0,45 m vor ihm), zusammengesunken dösen (`tentslump`), kniend mit der
  kleinen Säge eine Katzenklappe aussägen (`sawflap`, Tür 0,6 m vor ihm, Schnitt 0,55–2,75 s = Tür-Wert `fill`, Klappe aufdrücken 2,85 s), durch die
  Klappe greifen + Paket links abstellen (`flapgrab`, alle 1,7 s, abgestellt bei 1,36 s), Brief öffnen + erstarren (`letterfreeze`, Zucken bei 1,6 s),
  Brief zur Kamera zeigen (`showletter`); Aufschrift des Briefs = Feld `text` der Figur. Paket-Nachbar: im Türspalt lugen (`doorpeek`), Kopf durch die
  Klappe + winken (`flappeek`, Kopf 0,8 m vor der Hüfte auf 0,38 m → Hüfte 0,79 m hinter der Klappe), Paket auf dem Arm + Brief überreichen
  (`parcelletter`), nur Paket halten (`holdparcel`). Paketbote (Stapel automatisch in den Händen): gehen/stehen (`carrystack`), Treppe hoch mit hohen
  Schritten (`stairsup`), übertrieben vorsichtig über etwas steigen (`stepover`, Höhe über "y"), klingeln mit Stapel links (`botering`), Paket mit
  rechts 0,5 m vor sich abstellen (`setparcel`, loslassen 1,0 s). Briefe unter der Tür durchschieben = vorhandenes `slideletter`.
  Bahn-Verspätung (Spezial, alle Figuren mit Dummy-Körper, Details in `bahnPose` in Dummy.tsx): genervt zur Anzeigetafel schauen + auf die Armbanduhr
  tippen (`watchtap`, Zyklus 3,2 s, Uhr automatisch), auf die Uhr schauen + Kopf schütteln (`watchlook`, Chef), Mütze aufsetzen stehend/sitzend (`capon`/`seatcapon`,
  Wert `lokcap` 0 → 1), in der Lok sitzen + Hupen-Schnur ziehen (`lokhorn`), ungeduldig aufs Lenkrad tippen (`wheeltap`), gemütlich sitzen + winken (`seatwave`,
  z. B. im Bagger), Hose hochziehen (`pullpants`, Wert `jogger` 0 → 1), Laptop aufklappen (`laptopopen`, Deckel 0,45 m vor ihm, Laptop-Wert `lid` 0 → 1 bei
  0,35–1,05 s), Kaffee trinken (`drinkcoffee`, Tasse automatisch), in die Videokonferenz winken (`deskwave`). In der Lok: `"attach": "lok", x 0, y 1.25, z −2.05,
  face 0`; im Bagger: `"attach": "bagger", x −0.85, y 2.6, z 0.55, face 0` (beide sitzend, Sitz 0,45 m).
  Monstertruck (Spezial, alle Figuren mit Dummy-Körper, Details in `truckPose` in Dummy.tsx): fassungslos vor dem platten Auto, Hände auf dem Kopf,
  Kopf schütteln (`carshock`), an einem riesigen Monstertruck hochklettern (`truckclimb`, Höhe über y der Zeitpunkte), triumphierend am Steuer, Faust pumpt
  (`seattriumph`), am Steuer lenken (`seatdrive`, auch Polizisten im Unimog), etwas Großes über dem Kopf an die Wand hängen (`hangframe`, Hände 0,32 m vor ihm
  auf 1,62 → 1,82 m, loslassen 1,1 s, dann Hände abklopfen), stolz mit Händen in den Hüften (`proud`), Hände schütteln (`handshake`, Hand 0,5 m vor ihm auf 1,02 m,
  Partner ca. 0,95 m gegenüber), telefonieren + mit links zur Straße zeigen (`callpoint`); Museumsbesucher mit Weinglas (automatisch): anerkennend nicken
  (`wineadmire`), staunen (`winegasp`), prosten + trinken (`winetoast`). Im Monstertruck: `"attach": "monstertruck", x 0, y 1.78, z 0.05, face 0`; im großen
  `monstertruck2`: `x 0, y 3.29, z 0.075` (= Sitz × 1,5 + 0,62); im Unimog (Fahrer links): `"attach": "unimog1", x 0.42, y 1.32, z 0.62, face 0`.
  Spüle (Spezial, Details in `spuelePose` in Dummy.tsx; Dummy 0,55 m vor der Spülenmitte, Blick zur Spüle = face 0, in `kueche` bei (−1.25, −1.43)):
  in die Spüle greifen + erstarren (`sinkreach`: Hand drin 0,9 s, Erstarren mit Zittern 1,15 s, ab 2,6 s glitschige Hand langsam herausheben + weit weghalten,
  Reste an den Fingern automatisch), ein Bissen mit spitzen Fingern (`pinchEat`, 2,0 s: greifen 0,75 s, ernst betrachten bis 1,35 s, essen 1,8 s; Art des
  Stücks über Dummy-Wert `mark` 0 Nudel / 1 Paprika / 2 grüner Klumpen; danach `chew` = ernst kauen, Hand in der Hüfte), Drehung + hoher Roundhouse-Kick
  in Zeitlupe (`roundhouse`: Drehung 0,6–2,4 s, Kick mit rechts zur rechten Seite 2,4–4,2 s, gestreckt ca. 3,1–3,7 s auf Kopfhöhe, Deckung ab ca. 5 s),
  in hohem Bogen ausspucken (`spitarc`: Spucken bei 0,55 s, Objekt `spuckbogen` gleiche Stelle/Richtung mit `show` ab dann; Mund abwischen ab 1,2 s),
  im Schutzanzug vorsichtig abspülen (`hazwash`: Teller links, Schwamm rechts in langsamen Kreisen).
  Haus weg (Spezial, Details in `hausPose` in Dummy.tsx): nach Hause kommen + erstarren, Arme halb gespreizt, ab 1,2 s Kopf sucht links/rechts (`homefreeze`),
  Fußmatte 0,45 m vor ihm hochheben + senkrecht vor die Brust, Schrift nach vorn (`liftmat`, Matte in den Händen ab 0,75 s → Matten-Objekt dann ausblenden),
  großen Baustein 0,55 m vor sich aufsetzen (`stacklow` Höhe 0,6 / Zyklus 0,65 s, `stackbrick` 1,0 / 0,9 s, `stackhigh` 2,05 / 0,9 s, `stackfast` Zeitraffer 0,42 s;
  Aufsetzen bei 62 % des Zyklus = Klick; Stein automatisch in den Händen, Farbe wechselt), Gartenhaus-Tür mit links aufziehen (`shedopen`, Griff 0,45 m vor ihm,
  0,27 m links → außerhalb des Türschwungs stehen), durch eine Tür hineinschauen (`peekin`), staunen mit OFFENEM MUND + Händen an den Wangen (`gape`, für alle
  Figuren mit Dummy-Körper; Pose-Feld `mouthO`), erleichtert Hände auf die Brust + ausatmen (`relief`). Wiederverwendet: `walk`, `proud`, `wave`, `truckclimb`,
  `seattriumph`, `seatdrive`, `stand`. Pose-Feld `yaw` = ganzer Körper dreht sich
  (für Drehungen innerhalb einer Bewegung). Wiederverwendet: `boxguard` (Deckung), `proud`, `tiptoe`, `sheepish`, `wave`.
  Chef-Spezial (alle Figuren mit Dummy-Körper, Details in `chefPose` in Dummy.tsx): im Bagger sitzend ausholen + werfen (`seatthrow`, Abwurf 0,7 s,
  Brief bis dahin in der Hand = item 'letter', Aufschrift über Feld `text`), Karte neben dem Kopf hochhalten (`holdcard`), Karte schwungvoll auf den Tisch
  knallen (`slapcard`, Treffer 0,75 s, Tisch 0,45 m vor ihm; Karte als Objekt mit `hand` 1 bis zum Treffer), mit ausgebreiteten Armen wirbeln (`spinswap`),
  sitzend ungeduldig auf den Tisch tippen + nach vorn zeigen (`desktap`), sitzend Stapel über den Tisch schieben (`pushstack`), nervös stehen + Stirn wischen
  (`sweatstand`, mit Wert `sweat`), Chef nervt mit Zeigefinger (`nagpoint`), sitzend Kopf in die Hand stützen + seufzen (`deskslump`), Tür mit links aufdrücken
  + Butler-Geste (`doorhold`), Boxhaltung + Geraden (`boxpunch`, mit `gloves` 1 – auch Chef), Kaffee an der Maschine (`pourcoffee`) + stehend trinken
  (`standcoffee`, Tasse automatisch). Wiederverwendet: `typedesk`, `chairsit`, `gape`, `watchlook`, `boxguard`, `seatdrive`, `wave`; Känguru `hop`/`guard`/`punch`/`victory`.
  Waschmaschine (Spezial, Details in `waschPose` in Dummy.tsx): in der Trommel sitzen + durchs Bullauge schauen, Hände am Glas (`drumpeek`, Glas 0,62 m vor ihm),
  kniend ans Glas klopfen + mit links rufen (`glassknock`, Klopfer 0,5 m vor ihm auf 1,05 m), kniend rechte Hand nach vorn-oben (`takehand`, 0,62 m vor ihm auf 0,85 m),
  herausgezogen werden Knien → Hocke → Stehen (`drumexit`, Weg + y über Zeitpunkte), mit hohen Knien durch Socken stapfen (`sockstomp`, Weg), etwas triumphierend
  über den Kopf halten + wippen (`sockraise`, Gegenstand mit `hand` 1), mit ausgestreckten Beinen zurücklehnen, Hände hinter dem Kopf (`drumlounge`).
  Stiefbruder (alle Dummy-Figuren): Waschmaschinen-Tür mit links aufziehen (`wmopen`, Griff 0,5 m vor ihm, 0,27 m links auf 1,25 m), in die Öffnung beugen + rechte Hand
  helfend hineinstrecken (`helphand`, 0,62 m vor ihm auf 1,28 m – trifft `takehand` des Dummys bei 1,2 m Abstand), zurückziehen (`pullback`). Wiederverwendet:
  `tentsit`, `gape`, `pickup`, `peekin`, `walk`, `relief`, `wave`.
  Pirat-Token (Spezial, Details in `gamePose` in Dummy.tsx, alle sitzend auf dem Gaming-Stuhl, Tastatur 0,43 m vor ihm auf 0,78 m): hektisch auf die Tastatur
  hämmern (`keyhammer`), wie gebannt auf den Bildschirm starren (`screenstare`), sich mit rechts den Dampf aus dem Gesicht wedeln (`fansteam`), Laptop mit beiden
  Händen 0,4 m nach links schieben (`pushaside`, 0,2–0,9 s), nach rechts unten beugen + Laptop vom Stapel holen + vor sich absetzen (`grablaptop`, Griff 0,85 s,
  oben 1,7 s, abgesetzt 2,0 s), Deckel aufklappen (`lidopen`, lid 0 → 1 bei 0,15–0,85 s), Deckel langsam zuklappen + zurücklehnen, Hände hinter den Kopf, Blick
  hoch zum Plakat (`closelean`, lid 1 → 0 bei 0,2–1,5 s, Lehnen 1,7–2,9 s), triumphierend beide Arme hochreißen (`seatcheer`).
  Tauben (Spezial, Details in `pigeonPose` in Dummy.tsx): genervt telefonieren in der Warteschleife – Hand in der Hüfte, Fuß tippt, Seufzer (`callwait`),
  telefonieren + nicken (`callnod`, auch Regierungs-Dummy), sitzend am Tisch verhandeln/gestikulieren (`seattalk`), sitzend stempeln (`seatstamp`, Treffer 0,58 s,
  Tisch 0,42 m vor ihm), sitzend die rechte Hand über den Tisch reichen + schütteln (`seatshake`, Hand ca. 0,55 m vor ihm auf 0,98 m). Wiederverwendet: `call`,
  `gape`, `lookaround`, `chairsit`, `pushstack`, `drinkcoffee`, `pressbutton`, `seatdrive`, `seattriumph`, `wave`, `stand`.
  Goldfisch (Spezial, Details in `fishPose` in Dummy.tsx): gehen + Fischfutter aus der Dose streuen (`scatter`, Weg über Zeitpunkte, Dose + Flocken
  automatisch), Boxhandschuhe anziehen (`gloveon`, Wert `gloves` 0 → 1 bei 0,6–1,4 s, Handschuhe zusammenklopfen 1,7 s, dann Deckung), in Boxhaltung
  tänzeln (`boxbounce`, Zyklus 0,7 s, kleine Finten), im Bagger verzweifelt Vollgas geben – vorgebeugt, Hebel pumpen (`seatfloor`, mit `sweat`).
  Wiederverwendet: `carshock` (fassungslos), `carrywalk` (Aquarium tragen), `drumlounge` (im Aquarium wohnen), `armscross`, `proud`, `lookaround`,
  `seatdrive`, `wave`, `stand`.
  Schwarzes Loch (Spezial, Details in `blackHolePose` in Dummy.tsx): Notizblock rechts vor der Brust halten + tief durchatmen (`notebreath`, Objekt
  `notizblock` mit `hand` 1, `drop` −0.06), Kopfsprung (`bhleap`: Hocke 0–0,35 s, ab 0,5 s gestreckt nach vorn gekippt; Weg + Höhe über Zeitpunkte, mit
  `shrink` ins Loch), entspannt auf dem Rücken schweben, Hände hinter dem Kopf (`floatrelax`, Höhe = y), Riesen-Last vom Tisch über den Kopf stemmen
  (`heavelift`: greift 0,45–0,55 m vor sich auf 0,95 m bis 0,5 s, oben bei 1,2 s; Last mit `"attach": "dummy"`: bei 0,5 s `x 0, y 0.92, z 0.5`, bei 1,2 s
  `x 0, y 2.04, z 0.1`), von über dem Kopf nach vorn werfen (`heavethrow`, Abwurf 0,45 s, Last dann bei `y 1.62, z 0.56`), Daumen hoch + Hand in der Hüfte (`thumbsup`).
  Dummy-Wert `goggles` 0 … 1 = Forscher-Schutzbrille rutscht von der Stirn auf die Augen. Wiederverwendet: `aghast`, `gape`, `stand`, `wave`.
  Taube angekackt (Spezial, Details in `kleckerPose` in Dummy.tsx): zusammenzucken + ungläubig auf den Klecks auf der linken Schulter schauen,
  rechter Zeigefinger zeigt darauf (`splatshock`), Arme seitlich ausbreiten, stolz (`wingpose`, Flügel über Wert `wings`), mit Flügeln fliegen/schweben –
  Höhe über y, Körper vorgeneigt, Arme ausgebreitet (`flyhover`; Kreisbahn im Skript), Schreibblock links + mit rechts die Rechnung schreiben
  (`padwrite`, both 'notepad', Zeilen 0,3–2,5 s), Riesen-Stecker packen (0,52 m vor ihm, 1,0 m hoch, bis 0,55 s) und 0,7–1,05 s kräftig 0,4 m herausziehen,
  ab 1,3 s nach oben schauen (`pullplug`). Wiederverwendet: `walk`, `holdcard` (Reverse-Karte), `handover`, `proud`, `armscross`, `lookup`, `sockstomp`
  (entschlossen stapfen), `stand`, `wave`.
  Tür drücken (Spezial, Details in `doorPose` in Dummy.tsx): verzweifelt mit beiden Händen an einer senkrechten Griffstange ziehen, 0,45 m vor ihm,
  in die Knie, alle 0,5 s rucken, zittern (`pulldoor`; dazu Tür-Wert `rumble` + `sweat`), Knallfrosch rechts halten und 0,5 m vor sich auf 1,12 m an die Tür
  drücken (`plantcracker`, angedrückt 0,55–0,85 s → Objekt `hand` 1 → 0), in Deckung hocken + Ohren zuhalten (`coverears`), mit dem Akkuschrauber über dem Kopf
  schrauben, links hält die Schiene (`drillrail`, Dummy-Werkzeug `tool: 'drill'`, z. B. auf dem Tritt y 0.42), Schiebetür locker mit rechts zur Seite schieben +
  mitschlurfen (`slidepush`, Weg über Zeitpunkte). Butler: vornehme Verbeugung (`bow`, unten 0,9–1,5 s – im Profil filmen, frontal wirkt sie schwach),
  kerzengerade stehen (`butlerstand`), Teppichrolle anschubsen + einladend zeigen (`carpetpush`). Helfer `fromTorso` (Punkt im Oberkörper-System → Boden-System).
  Wiederverwendet: `doorhold` (Tür mit links aufdrücken), `run`, `walk`, `carrycase` (Werkzeugkasten tragen), `armscross`, `thumbsup`, `gape`, `wave`, `stand`.
  Handy im Gesicht (Spezial, Details in `handyPose` in Dummy.tsx): liegt im Bett + hält das Handy mit beiden Händen über dem Gesicht (`bedphone`, Handy-Mitte
  `phoneFacePoint(0.36)` im Dummy-System, Bildschirm zum Gesicht = Handy `tilt` −153 bei `attach` dummy), Handy rutscht ab (0–0,3 s) + fällt auf die Nase
  (Aufprall 0,52 s, Ruhelage `phoneFacePoint(0.14)`), Arme sinken benommen aufs Bett (`bedphoneslip`), steht + funkelt das Handy rechts vor dem Gesicht böse an
  (`phoneglare`, mit `angry`), wirbelt das Handy über dem Kopf wie einen Hammer (2 Runden bis 1,9 s) + wirft es (Abwurf 2,15 s am Punkt `THOR.relP`
  [−0.16, 1.72, 0.56], Handy bis dahin mit `hand` 1) (`thorthrow`), wartet mit offener Hand nach vorn oben (`catchwait`), schwebt waagerecht bäuchlings mit
  gespreizten Armen (`flopfall`, Ursprung = Füße, Körper liegt nach +z, Höhe über y) + liegt platt auf dem Bauch, strampelt (`flopflat`; auf einer Fläche y = Oberkante
  + 0,125), sitzt im Bett + hält das schwere Handy tief mit zitternden Armen (`bedheavy`, Handy lokal [0, 0.8, 0.4]), wischt hektisch über das Handy in der linken
  Hand (`bedswipe`, Handy `PHONE_SIT` [0.05, 0.92, 0.36], face 180, tilt 37), lehnt sich halb liegend zurück, Hände hinter dem Kopf (`bedrelax`). Wiederverwendet:
  `holdcard` + `reversekarte`, `physikshrug`, `bedsit`, `stand`, `wave`.
  Legostein (Spezial, Details in `legoPose` in Dummy.tsx, Konstanten `LEGO`, `tubPour`): vor Schmerz in die Luft katapultieren (`brickjump`, Höhe über y,
  rechtes Bein angezogen, Arme wild hoch, Mund offen), vorgebeugt dickes rotes Seil um den rechten Oberschenkel wickeln (`ropewrap`, dazu Wert `redrope` 0 → 1),
  Riesen-Schere senkrecht vor sich halten (`scissorshow`, Schere `"attach": "dummy", x 0, y 1.36, z 0.478, tilt −70`), leicht in der Hocke Schere weit vor sich
  schräg nach unten (`scissorsaim`, Schere `x 0, y 0.865, z 0.567, tilt 30` – Spitze ca. 1 m vor dem Körper), Schere auf der rechten Schulter + linker Daumen hoch
  (`scissorsproud`, Schere `x −0.225, y 1.427, z 0.075, tilt −120`), Kiste an den Seitengriffen tragen + gehen (`tubcarry`, Kiste `"attach": "dummy", x 0, y 0.95,
  z 0.45`), Kiste heben (0–0,7 s) + nach vorn auskippen (0,7–1,4 s) (`tubpour`, Kiste nach `tub_pour(t)` im Skript), Fakir-Pose mit Handflächen aneinander (`fakir`),
  an der Seilrutsche hängen, Beine ab 0,15 s angezogen (`zipride`, Hände an der Griffstange; Figur-y = Seilhöhe(x + 0.03) − 0,42 − 1,95, face 90).
  Wiederverwendet: `walk`, `stepflinch` (auf den Stein treten), `hop`, `holdfoot`, `spotpoint`, `armscross`, `stand`, `wave`; Schmerz-Symbol `pain`.
- **Objekte (Spezial Legostein, `src/actors/LegoProps.tsx`, comichaft, KEINE Logos – Noppen ohne Schrift):** einzelner 2×2-Klemmstein (`klemmstein`, 0,1 × 0,06 × 0,1 m,
  `glow` = gemeines Funkeln, `mark` = Farbe, `size`), Steinberg aus ca. 900 bunten Steinen (`steinberg`, Radius 0,82, oben flach auf 0,33 m = `STEINBERG.top` → Figur
  darauf y 0.33; `fill` = wächst von unten), blaue Spielzeug-Kiste voller Steine (`steinkiste`, Ursprung = Griff-Achse; `tilt` kippt nach vorn, `fill` = Inhalt, IMMER
  setzen; `mark` = Steinstrom fällt bis `drop` m nach unten), Riesen-Spielzeugschere (`riesenschere`, 0,95 m, Griffe pink/türkis, abgerundete Kunststoff-Klingen,
  Ursprung = Drehpunkt, Klingen +z; `fill` = geöffnet, `tilt`, `turn`, `glow`), Warnschild „SPERRGEBIET / BETRETEN VERBOTEN!“ (`sperrschild`, Ursprung = Oberkante,
  hängt z. B. am Absperrband y 0.95; `fill` ploppt auf, `rumble` schaukelt), Seilrutsche (`seilrutsche`, WELT-Koordinaten bei (0, 0) face 180: Stahlseil `ZIP` von
  (−5.46, 3.06, 1.4) nach (5.46, 2.86, 1.4), Wandplatten, roter Stopper, gelbe Laufkatze + rote Griffstange 0,42 m unter dem Seil + orangefarbener Gurt mit Hüftschlaufe;
  `fill` = Laufkatze von x −4.59 (über der Sofa-Armlehne) bis 3.9 (vor dem Fernseher), `rumble` = schwingt). Dummy-Wert `redrope` = dickes rotes Seil mit Schleife
  um den rechten Oberschenkel.
- **Butler** (`butler`): Dummy-Körper hellgrau, schwarzer Frack mit Schößen, weiße Hemdbrust, schwarze Fliege, weiße Handschuhe, ohne Mütze (Uniform-Felder
  `bowtie` = Fliegenfarbe, `gloveColor` = Handschuhe mit Stulpe, `tails` = Frack-Schöße – für jede Dummy-Figur nutzbar). Kann alle Dummy-Bewegungen.
- **Objekte (Tür drücken, `src/actors/DoorProps.tsx`, alles comichaft, niemand wird verletzt):** Tür mit Zarge + großem gelbem Schild „DRÜCKEN“ (`druecktuer`,
  Ursprung = Mitte der Öffnung am Boden, Wand-Vorderseite z 0; Bänder links, Griffstange rechts x 0.36 auf 1,02 m; Werte `door` 0 … 1 = geht nach HINTEN auf,
  `glow` = Schild leuchtet + pulsiert (Standard im Skript 1), `rumble` = Griff rüttelt, `fill` 0 … 1 = aus den Angeln gesprengt – fliegt nach hinten in den Hof,
  `rail` 0 … 1 = Laufschiene wird angeschraubt (ab 0,85 hängt das Blatt mit Laufrollen davor), `slide` 0 … 1 = Schiebetür rollt 1,08 m nach rechts; neue
  Werte `rail`/`slide` in ACTOR_VALUES), Cartoon-Knallfrosch (`knallfrosch`: drei rote Stangen, gelbes Band, Zündschnur; `fill` = Schnur brennt ab mit Funken;
  `hand` 1), Comic-Knall (`knallwolke`: Zackenstern „BUMM!“ + weiße Rauchwölkchen, kein Feuer, `fill` 0 → 1 ≈ 2,6 s, schaut zur Kamera), roter Teppich
  (`teppich`, rollt ab Ursprung nach +z aus, Länge 4,6 m, `fill`), Werkzeugkasten (`werkzeugkasten`, tragen `hand` 1 + `drop` 0.34), Tritt (`tritt`, oben 0,42 m),
  Akkuschrauber (Bauteil `Drill`). Konfetti (`konfetti`, `burst`) wiederverwendet.
  Homeoffice mit offenem Fenster + Garten (`homeoffice-usb`, `src/stage/Rooms.tsx`, `USB_GARDEN`, Atmo `uhr-ticken`, Spezial USB-Kabel): wie
  `wohnzimmer-homeoffice` (Schreibtisch am Fenster, Stuhl, Dummy sitzend (−1.5, −0.4) face 270), aber hohes offenes Fenster (Unterkante 0,75, Oberkante 2,4 m,
  z −1.05 … 0.25, Rahmen nur von innen sichtbar → Kameras dürfen draußen vor dem Fenster stehen und sehen durch die Wand), Pflanze nach rechts (1.95, 0.35);
  draußen Garten: Rasen ab x −2.56, Trittsteine, Holzzaun x −8.4, Hecke x −10.2, Baum (−9, −11), Büsche. Variante `homeoffice-usb-aussen` = zusätzlich Hauswand
  von außen (Putz, Sockel, Laibung, Fensterbank, Dach, Blumenbeet) nur für Einstellungen VON DRAUSSEN (Bühnenwechsel per Shot-Feld `stage`). Room-Fenster
  kann jetzt `outside` (kein Himmelbild, Rahmen nur innen) und `hingeBack` (Flügel hinten angeschlagen).
  USB-Kabel (Spezial, Details in `usbPose` in Dummy.tsx, Anschluss lokal `USB_PORT` [−0.18, 0.751, 0.47] beim sitzenden Dummy): Stecker drehen –
  5 Fehlversuche im Takt 0,95 s (Stoß bei 0,3·P, Umdrehen 0,52–0,85·P), ab 5·P gleitet er hinein (`twistplug`, Stecker mit `hand` 1 + `tilt` je Versuch +180°),
  fassungslos Arme hoch + Achselzucken (`physikshrug`), Fäuste + Zittern vor Wut (`ragefists`, dazu Figur `kopfdampf`), Stecker herausziehen + auf Augenhöhe
  heben (`liftplug`), streng heranbeugen (`stareplug`), mit dem linken Zeigefinger auf den Stecker tippen (`tapplug`, neues Pose-Feld `fingerL`), zufrieden
  nicken (`nodplug`); stehend: Gummihammer drohend bereit (`malletready`), Zeigefinger „nein“ (`nofinger`), Krocket-Schlag mit senkrechtem Hammer
  (`croquet`, Hand bei `USB_CROQ`, Treffer 0,55 s; Hammer-Neigung `croquet_tilt()` im Skript), Laptop vor der Brust halten (`holdlaptop`), falschrum klappen +
  stemmen (`foldlaptop`), über den Kopf ausholen + werfen (`throwlaptop`, Abwurf 0,62 s, Hand dort `USB_REL_HAND`). Dummy-Wert `angry` = strenge Brauen.
- **Objekte (USB-Kabel, `src/actors/UsbProps.tsx`, ohne Marken/Logos):** markenloser Laptop (`usblaptop`, blaugrau, Rückseite nur gelber Streifen, Bildschirm
  selbst gestaltet; großer USB-Anschluss rechts `USBL.port`; Werte `lid`, `fold` 0 … 1 = Deckel falschrum nach hinten bis unter den Boden, `squish` = Treffer-
  Wackeln, `glow` = Anschluss leuchtet grün, `tilt` = Überschlag im Flug, `size`), dicker USB-Stecker (`usbstecker`, Ursprung = Griff am Knickschutz, Spitze
  0,155 m nach +z; `tilt` = Drehung um die eigene Achse, `rope` 0 flach/1 hängend, `belt` Mini-Sicherheitsgurt, `helm` Mini-Helm, `nod` nickt, `size`; in der
  Hand `hand` 1), kleiner Cartoon-Gummihammer (`gummihammer`, Griff am Ursprung, Kopf 0,29 m darunter, `tilt` = Neigung, `hand` 1), weiche grüne Mülltonne mit
  Kissen (`muelltonne`, `lid`, `squish`), Comic-Funken (`funken`, Bewegung `burst`, `mark` 1 = weiß, `size`), Kopf-Dampf (`kopfdampf`, `fill`). Neue Werte
  `fold`, `belt`, `helm`, `nod`, `angry`. Neues Shot-Feld `counter`: [{t, text}] = runde Zähler-Plakette oben („1x“ … „5x“, leerer Text blendet aus).
- **Objekte (Spezial Handy im Gesicht, `src/actors/BedPhoneProps.tsx`, comichaft, ohne Marken/Logos):** markenloses Smartphone mit roter Hülle (`betthandy`,
  0,1 × 0,2 × 0,013 m, Ursprung = MITTE, liegt flach mit Bildschirm nach oben, Oberkante nach −z; `tilt` = Grad um x (180 = Bildschirm nach unten), `turn` = Grad um z;
  Bildschirm über Feld `text`: `feed` (erfundene bunte Beiträge), `appsN` (Startbildschirm mit N = 0 … 20 App-Symbolen), `photos`, `clean` (grüner Haken „LEER“),
  `sleep` (schlafendes Gesicht + „Zzz“, oben), `oops` (zusammengekniffenes Gesicht), `off`; Werte `glow` (+ blaues Licht), `thin` 0 … 1 = wird dünner + heller
  (neuer Wert), `rumble`, `squish`, `size`), Riesenhandy (`riesenhandy`, gleiches Bauteil, Standard-Bildschirm `sleep`; `size` 7 = 0,8 × 1,6 m wie eine Matratze,
  im Bett face 270 = Oberkante zum Kopfende), Rollentausch-Effekt (`reverseeffekt`: Strahlenkranz in vier Farben + Lichtring + sich drehende rote Pfeil-Karte
  `ReverseCard`, schaut zur Kamera, `fill` 0 → 1 ploppt auf), Comic-Sternchen um den Kopf (`sternchen`, `fill`), Klatsch-Stern beim Aufprall (`klatschstern`, ohne
  Text, `fill` 0 → 1), Funkeln am Nachthimmel (`funkelstern`, `fill` 0 → 1, `size`), fliegende App-Symbole/Foto-Kacheln (`appregen`, Bewegung `burst`, `mark` 1 =
  Fotos), Bettdecke mit Mond-/Sternmuster (`bettdecke`, Ursprung = Mitte des Fußendes, reicht nach +x bis `fill` 0 … 1 = 0,35 … 1,45 m, `squish`), Kopfkissen
  (`kissen`, Ursprung = Unterseite, `squish`).
- **Objekte (Spezial Nachbar brennt, `src/actors/BrandProps.tsx`, comichaft, ohne Logos):** Haus-Feuer (`hausfeuer`, `hausfeuer2` … `hausfeuer4`;
  gleiche Lage wie das Einfamilienhaus, face 180; `fire` 0 … 1.5 = bunte Cartoon-Flammen aus Fenstern + Dach, Fenster glühen orange, `smoke` = dicke Comic-
  Rauchsäule, `size` z. B. −0.5 = nur Flämmchen), Comic-Ruine (`ruine`: Kohlehaufen, einsamer Kamin, Haustür steht allein im Rahmen, Glutpunkte, `smoke` =
  dünne Rauchfähnchen), Übungsschlauch (`schlauch`: Rolle, `fill` = Meter ausgerollter Schlauch hinter der Rolle, `turn` = Drehung in Grad; rollt nach
  face-Richtung), Aufsteller „NACHBARSCHAFTS-GRILLEN“ (`grillschild`, motion `show` ploppt auf, Feld `text`), Feuerwehrhelm (`FireHelmet`; Dummy-Wert
  `firehelm` 0 … 1, Uniform-Feld `firehelmet`), Marshmallow am extralangen Stock (3,1 m, Pose-Gegenstand `marshstick`, Röstgrad = Wert `toast` 0 weiß … 1
  goldbraun), Marshmallow-Tüte links (`itemL` `marshbag`), wiederverwendbarer Comic-Rauch `CartoonSmoke`. Preisschild `preisschild` mit `text`
  „MENGENRABATT“ wiederverwendet. `FlameTongues` aus ChristmasProps.tsx jetzt exportiert.
- **Figuren (Spezial Nachbar brennt):** Feuerwehr-Ausbilder (`ausbilder`: dunkelblaue Einsatzjacke, gelbe Reflexstreifen, roter Feuerwehrhelm, ohne
  Wappen), Nachbarn `anwohner1` (Bademantel + rote Hausschuhe), `anwohner2` (grüne Strickjacke, graue Haare), `anwohner3` (oranger Pulli) – alle können
  alle Dummy-Bewegungen inkl. `roast` (Wert `toast`).
- **Bewegungen (Spezial Nachbar brennt, `brandPose` in Dummy.tsx, Maße `BRAND`):** Liegestütze im Zeitraffer (`pushup`, Füße am Ursprung, Hände
  1,36 m davor), Schlauchrolle gebückt vor sich herschieben (`hoseroll`, Rolle 0,72 m vor den Füßen), mit Marshmallow-Tüte gehen/stehen (`marshwalk`,
  `marshstand`), Marshmallow-Stock über die Schulter reichen (`handout`), extralangen Stock entspannt ins Warme halten (`roast`).
  `CounterBadge` (Shot-Feld `counter`) kann jetzt zweizeilig („TAG\n365“, kleinere Schrift).
- **Objekte (Spezial Müll-Flüssigkeit, `src/actors/MuellProps.tsx`, comichaft, ohne Logos/Aufdruck):** voller Müllsack (`muellsack`, Ursprung = Boden,
  Knoten oben 0,62 m; `fill` = Ecke reißt + Schleim quillt, `mark` = grün-gelbe Tropfen fallen, `squish` = platt an die Wand geklatscht, `tilt`/`turn` = Drehung,
  in der Hand `hand` 1 + `drop` 0.6), Fassaden-Klecks (`fassadenklecks`, x-y-Ebene, zeigt nach +z → an einer Fassade Richtung −z: face 0; `fill` 0–0,12 klatscht auf,
  bis 1 laufen 9 Saftnasen bis zum Boden, `drop` = Höhe der Mitte, `size`), Shot-Becher (`shotbecher`, `fill`, gelbes Blitz-Symbol), Müllwagen (`muellwagen`,
  orange/weiß, 6,2 × 2,4 × 3,1 m, Front +z; `fill` = Greifarm-Zyklus rechts (−x): 0–0,3 ausfahren zum Boden bei lokal (−2.55, 0.3), 0,34–0,86 Sack im Greifer
  (freies Objekt dann ausblenden), 0,78–0,9 in die Dachluke, `blink` Rundumleuchten, `rumble`), durchbrechbare Haustür-Wand (`haustuerwand`, 7,7 × 3,8 m, innen
  Tapete/Holztür/Garderobe/Bild, außen gelber Putz, `fill` 0 → 1 = Teile + Tür fliegen nach +z), Nachbarhaus (`nachbarhaus`, `NeighborHouse`, 8 × 7 × 6,2 m,
  Fassade fast weiß), Wohnzimmermöbel (`wohnmoebel`: Sofa, Sessel, Couchtisch, Stehlampe, Pflanze, Fernseher, Teppich; `fill` = verrutscht/verdreht, `rumble`).
  Dummy-Werte: `slime` 0 … 1 = grüner Cartoon-Schleim an der rechten Hand + Tropfen, `muscle` 0 … 1 = Cartoon-Muskeln (Bizeps, Schultern, Unterarme, Brust).
  Neues Pose-Feld `itemL: 'shot'` = Becher in der linken Hand (kippt mit `cup`, Füllstand `fill`).
  Bewegungen (Details in `muellPose` in Dummy.tsx): mit dem Sack gehen/stehen (`bagwalk`/`bagstand`, Sack seitlich weg), Ekel (`bagick`: Sack weit weghalten,
  Kopf weg, linke Hand vor dem Mund), Sack vor sich hochhalten + zur Seite peilen (`bagaim`), Sack hochwerfen + schnelle Drehung + Roundhouse-Kick zur rechten
  Seite (`bagkick`: Abwurf 0,35 s, Treffer 1,35 s, Fuß ca. 1,0 m rechts auf 0,93 m), Schleim-Hand prüfen wie ein Kenner + schnuppern (`handinspect`), Becher links
  halten + Hand tropft hinein (`shotfill`, Becher füllt sich 0,4–1,8 s), auf ex trinken (`shotdrink`), Doppelbizeps (`flexpose`), Sack von unten nach vorn werfen
  (`bagtoss`, Abwurf 0,52 s), Schwurhand (`swear`). Wiederverwendet: `proud`, `armscross`, `stand`, `wave`, Roundhouse aus dem Spüle-Video (in `bagkick`).
- **Objekte (Spezial Cookies, `src/actors/CookieProps.tsx`, comichaft, ohne Marken/Logos):** Handy mit Low-Poly-Beinen (`cookiehandy`, 0,12 × 0,24 m,
  Ursprung = Boden unter den Füßen bzw. untere Kante beim Liegen; Bildschirm über Feld `text`: `banner` = erfundene Website „NEWS“ mit Cookie-Banner + grünem
  Knopf „ALLE AKZEPTIEREN“, `ok` = grüner Haken „AKZEPTIERT“, `cookies` = bunte Kekse, `many` = viele Banner, `off`; Werte `tilt` 90 = liegt flach (Bildschirm
  oben, Oberkante nach −z) … 0 = steht, `legs` 0 … 1 = Beine mit roten Turnschuhen wachsen (0,2 m), Bewegung `run` = trippelt, `glow`, `rumble`, `size`),
  Müslischüssel mit Milch (`milchschuessel`, hellblau mit weißen Punkten, Ø 0,22 m, `fill`, `mark` = Wellenringe), bunte Schoko-Kekse (`keks1` … `keks8`,
  Ø 0,09 m, Farbe nach Nummer, `glow`, `tilt`/`turn` = Drehung, `size`), Haufen Riesen-Kekse (`kekshaufen`), Keksregen (`keksregen`, Bewegung `burst`, `drop` =
  Höhe über dem Boden), Ordnerstapel „DATEN“ (`ordnerstapel`, `fill` = Anzahl, Feld `text`), großer Daten-Ordner (`datenordner`, Etikett auf beiden Deckeln +
  Rücken), Lupe (`lupe`, `lupe2`, Griff am Ursprung, Glas 0,2 m vorn; in der Hand `hand` 1 + `holder`), Tauziehseil (`tauziehseil`, 2,6 m entlang z, Mitte =
  Ursprung, Daten-Ordner hängt in der Mitte, `mark` 1 = ohne Ordner, `rumble`), Comic-Rauferei-Wolke (`raufwolke`, `fill` = Größe, Sternchen + Kekse wirbeln).
  Weitere Agenten: `agent2`, `agent3` (wie `agent`, etwas andere Grautöne). Neuer Wert `legs`. Neues Shot-Feld `popups`: [{t, text, x, y, big?}] = Browser-
  Pop-up-Fenster (Keks-Zeichnung + Text + grüner Haken) ploppen auf und bleiben, leerer Text blendet alle aus (Bauteil `PopupWindows`, `CookieIcon`).
  Bewegungen (Details in `cookiePose` in Dummy.tsx, Handy lokal `COOKIE_PHONE`, Schüssel `COOKIE_BOWL`): sitzend gedankenlos aufs Handy tippen (`tapphone`,
  Tipp 0,4 s), zurücklehnen mit Händen hinter dem Kopf (`leanback`), wild mit beiden Zeigefingern tippen (`wildtap`), nach links vorn drehen + Arm hinterher
  strecken (`reachafter`), Schüssel mit beiden Händen abstellen (`setbowl`, 0,15–0,95 s, Weg im Skript gleich), Kinn in den Händen warten (`waitchin`);
  stehend (auch Agenten): Tauziehen (`tugpull`, ganzer Körper zurückgelehnt, ruckt alle 0,55 s), gebeugt mit Lupe suchen (`magnify`), hüpfen + nach oben
  greifen (`snatch`).
- **Goldfisch** (`goldfisch`, `src/actors/FishProps.tsx`, comichaft, dem Fisch geht es immer gut): orangefarbener Low-Poly-Goldfisch mit großen Augen +
  schrägen Augenbrauen (sehr konzentrierter Blick) in einem runden Glas voll Wasser mit buntem Kies (Ursprung = Glasboden). Im Auto: `"attach": "car",
  x 0.3, y 0.7, z −0.05, face 0` + Wert `side` 1 = Sitzerhöhung + Sicherheitsgurt quer übers Glas (so sieht man ihn durch Seiten- und Frontscheibe).
  Bewegungen: `fishswim`, `steer` (lenkt mit beiden Brustflossen am Lenkrad; Wert `turn` = Lenkwinkel in Grad, beim Auto `turn` gleich setzen),
  `fishblink` (linke Flosse drückt den Blinkerhebel, 0,25–0,6 s), `fisheat` (schnappt Flocken an der Oberfläche, Wert `fill` = Flocken im Glas),
  `fishguard` / `fishpunch` (Boxhaltung / boxt in die Luft, mit `gloves` 1 = winzige rote Boxhandschuhe), `fishhappy` (zufrieden; im Auto Flossen am
  Lenkrad), `fishback` (dreht sich im Glas um, schaut nach hinten – rückwärts einparken). `size` = größer (z. B. 0,25 auf dem Podest).
- **Objekte (Goldfisch, `src/actors/FishProps.tsx`, alle ohne Marken):** Aquarium-Becken 0,9 × 0,5 × 0,42 m mit Wasser, Kies, Plastikpflanzen, kleiner
  Taucherfigur, Luftblasen-Pumpe (`aquarium`, Ursprung = Boden-Mitte; tragen: `"attach": "dummy", x 0, y 0.92, z 0.42, face 0` mit `carrywalk`),
  Dose Fischfutter (bei `scatter` in der Hand), Futterspur auf dem Boden (`futterspur`, WELT-Koordinaten, Figur bei (0, 0) face 180, Feld `text`
  = Punkte "x z;x z;…", `fill` = Anteil der Spur, `mark` = Häufchen am Ende), Autoschlüssel ohne Logo (`autoschluessel`, dreht sich, `glow` = funkelt),
  rot-goldenes Siegerpodest 0,55 m (`podest`, `podest2`, `size`). Bauteile `PlasticPlant`, `DiverFigure`, `BubblePump`, `FoodCan`. **Auto `car`
  erweitert:** Wert `turn` = Lenkrad dreht sich (Grad), `blink` 1 = links / 2 = rechts blinken (orange Lichter + Hebel an der Lenksäule).
- **Tauben (`src/actors/PigeonProps.tsx`, comichaft, den Tauben passiert nie etwas):** Taube im Low-Poly-Look (`Pigeon`: blaugrau, grün-lila schillernder Hals,
  helle Flügel mit zwei dunklen Binden, rote Füße, Kulleraugen; Wert `blink` = kleines rotes Blinklicht auf dem Rücken). **Schwarm** (`tauben`, `tauben2`, `tauben3`):
  ganze Gruppe in WELT-Koordinaten (Figur bei (0, 0), face 180; y −30 = weg), Feld `text` = Tauben getrennt mit „;“, je „x y z face“ (sitzt: wippt, schaut
  umher, pickt) oder „x y z face>x y z face“ (fliegt im Bogen von → nach, Flügelschlag); Werte `fill` 0 … 1 = Flug-Fortschritt (bei 1 sind ALLE gelandet),
  `mark` = Staffelung (0 = alle gleichzeitig), `blink`, `size` (draußen 0,4). **Tauben-Anführer** (`taubenchef`, 1,35-fach, dunkler, rote Krawatte + Lesebrille):
  `perch`, `talk` (mit den Flügeln gestikulieren), `nod`, `wingshake` (rechter Flügel nach vorn + schütteln, Spitze ca. 0,31 m vor ihm), `wingpush` (Papier schieben,
  alle 1,6 s), `flap`, `walk`. Steht z. B. AUF dem Küchentisch (y 0,76) dem sitzenden Dummy gegenüber.
- **Regierungs-Dummy** (`agent`): Dummy-Körper dunkelgrau, schwarzer Anzug, weißes Hemd, schwarze Krawatte, schwarze Sonnenbrille (Uniform-Feld `shades`,
  für jede Dummy-Figur nutzbar), kein Abzeichen – anonymer „Regierungs“-Mitarbeiter (keine echten Politiker/Gebäude).
- **Objekte (Tauben, `src/actors/PigeonProps.tsx`):** Mietvertrag (`mietvertrag`: Blatt „MIETVERTRAG / Dachboden: Tauben / Küche: Dummy“, Unterschriften mit
  Tauben-Fußabdruck, liegt flach; `mark` 1 = roter Stempel „GENEHMIGT“), Putzplan (`putzplan`, Zettel Mo–So Tauben/Dummy mit Haken), Hausordnung (`hausordnung`,
  Holzrahmen-Schild mit 5 lustigen Regeln), Fernseher auf Lowboard (`fernseher`, Bild mit Himmel + Wolken, Oberkante 1,08 m), Warteschleife (`warteschleife`:
  schwebende gelbe Musiknoten + Schild „Bitte warten …“, `show`, schaut zur Kamera), Lade-Symbol (`ladesymbol`: grüne Batterie mit Blitz, füllt sich in Schleife,
  `show`, `size`), Nest (Bauteil `NestBox`). Haus (`haus`) jetzt mit Wert `door` 1 = Fenster offen. Knopf `knopf` mit Schild „ZURÜCK“ wiederverwendet.
- **Schwarzes Loch in der Küche (Spezial, `src/actors/BlackHoleProps.tsx`, comichaft + bunt, niemand wird verletzt):** schwebendes Cartoon-Schwarzes-Loch
  (`schwarzesloch`: schwarze Kugel r 0,55, leuchtender Ring, wirbelnde Scheibe aus orange/pink/lila Spiralarmen, die nach innen strudeln, Sternchen, Halo zur
  Kamera; Scheibe zeigt nach +z, oben 26° nach hinten gekippt, Radius ca. 1,75; Werte `fill` 0 → 1 = öffnet sich mit Überschwingen, `rumble` = pulsiert beim
  Schlucken, `size`; Mitte = Ursprung, also `y` = Höhe der Lochmitte). **Allgemeiner Wert `shrink` 0 … 1 an JEDER Figur** = wird eingesaugt (schrumpft zum
  Ursprung + dreht sich; Weg der Figur ins Lochzentrum legen). Durchbrechbare Küchenwand (`kuechenwand`, 5,4 × 5,2 m, Innenseite hell mit Bild + Regal,
  `fill` 0 → 1 linear über 2,2 s, Teile fliegen ≤ 3 m nach +z). Sprungschanze aus Holz mit gelb-schwarzer Kante (`schanze`: 3,6 m breit, steigt auf 3,0 m nach
  +z auf 1,25 m, Ursprung = unteres Ende; `fill` = ploppt aus dem Boden; Fahrzeuge: Höhe/Neigung aus Vorder- + Hinterachse, Formel `ramp_h` im Skript).
  Riesiger Abwasch-Berg (`abwasch`: Tellertürme, Töpfe, Pfanne, Tassen, Schüsseln, Besteck, Nudeln/Erbsen, comichaft; im Video 1,5-fach ≈ 1,2 × 0,8 m,
  1,6 m hoch; `fill` = Teile fliegen auseinander, `rumble` = klirrt, `size`). Tassen + Servietten im Sog (`sogkram`, Zug nach +z des eigenen Systems,
  `fill`). Glitzer über der Küchenzeile (`glanz`, 4,4 × 1,2 m, `fill`). Notizblock „FORSCHUNG“ mit Bleistift (`notizblock`). Forscherbrille = Dummy-Wert
  `goggles`. **Erweitert:** Monstertruck in zwei weiteren Farben `monstertruck3` (blau/weiß) + `monstertruck4` (grün/orange), Bagger in Gelb `bagger2`;
  Bagger kippen jetzt über Wert `pitch` (Grad, + = Nase runter; `tilt` bleibt der Arm). Alle ohne Logos/Marken.
- **Taube angekackt (Spezial, `src/actors/KleckerProps.tsx` + Erweiterungen in `PigeonProps.tsx`, comichaft + sauber, den Tauben passiert nie etwas):**
  Dummy-Werte `klecks` 0 … 1 = stilisierter weißer Cartoon-Fleck oben auf der LINKEN Schulter (Bauteil `ShoulderSplat`), `wings` 0 … 1 = große weiße
  Cartoon-Flügel wachsen + öffnen sich, bis 2 = kräftiger Flügelschlag (Bauteil `AngelWings`). Einzel-Taube `taube` (Bewegungen `perch`, `fly` = Flügelschlag,
  Weg über Zeitpunkte, `flap`, `nod`, `walk`; Wert `splat` = weißer Cartoon-Fleck auf dem Kopf, `question` = Fragezeichen, `size` draußen 0,4) und Brieftaube
  `brieftaube` (gleich + blaue Posttasche + Postmütze, KEIN echtes Post-Logo; Umschlag in der Tasche: `"attach": "brieftaube", x −0.16, y 0.2, z 0, face 90`,
  `size` −0,4). Fallender Cartoon-Klecks `klecks`, `klecks2` (Bewegung `fall` = Tropfen mit Fall-Strichen, Weg über Zeitpunkte; `park` = flacher Fleck).
  Schwarm (`tauben`…) jetzt mit Akku-Symbolen: Wert `glow` 1 = über jeder Taube eine grüne Batterie, die lädt; `lock` 0 … 1 = Akkus springen nacheinander
  auf rot „0 %“, die Tauben gehen in den Energiesparmodus (Kopf sinkt, Lider halb zu, sitzen still – kein Fall). Rechnungsblock (Dummy both 'notepad':
  „RECHNUNG – REINIGUNG“, Zeilen 1× Schulter reinigen / 1× Klecks entfernen / Express-Zuschlag / SUMME: 19,90 €) + Kuli, Umschlag `umschlag`
  („RECHNUNG – REINIGUNG“, „An: Frau Taube, Oberleitung 1“; `mark` 1 = Briefmarke mit Comic-Taube „85“ + Poststempel ploppt drauf; halten mit `hand` 1).
  Tauben-Ladestation `ladestation` (Ursprung = Mastachse am Boden, Vorderseite +z; am Mast x 4 face 90): Steckdosen-Kasten (Mitte y 1,0, Front 0,27 m vor
  der Achse), Schild „TAUBEN-LADESTATION“ mit Blitz (zeigt bei face 90 zur Straße/Kamera), Status-Lämpchen (`glow` 1 grün / 0 rot), riesiger weißer
  Stecker mit Griffrillen + dickem Kabel am Mast hoch zur Oberleitung; `fill` 0 = steckt … 1 = 0,4 m herausgezogen (Dummy dafür 0,965 m vor der Mastachse,
  face 270, Bewegung `pullplug`). Parkbank als Objekt `parkbank` (Bauteil `ParkBench` aus dem Park). UNO-Reverse-Effekt = vorhandene Reverse-Karte
  `reversekarte` (ohne Logo/Schrift) mit `glow` 1 + `holdcard`. Lesebrille (`glasses`) für „ganz offiziell“.
- **Objekte (Pirat-Token, `src/actors/GamingProps.tsx`, alles selbst gestaltet – KEINE echte Spielgrafik/Oberfläche, KEIN Logo, KEIN echtes Token):**
  Gaming-Laptop (`gaminglaptop`, `gaminglaptop2`: dunkel mit RGB-Streifen; Bildschirm = eigenes buntes Insel-Spiel mit kleiner runder Spielfigur, Palmen, Schatztruhe,
  die aufklappt + golden leuchtet, Zähler „TRUHEN GEÖFFNET: 48.213“; Werte `lid` 0 zu … 1 offen (IMMER setzen, Standard 0), `fill` = Zählerstand, `mark` = Truhen
  pro Sekunde, `turn` = Phase des Truhen-Zyklus (auf Wort-Zeitstempel legen), `smoke` 0 … 2 = comichafte Dampfwolken (kein Feuer), `glow` 0 … 1 = Tasten glühen rot,
  `good` 0 … 1 = goldene Piratenmünze leuchtet auf dem Bildschirm auf), Laptop-Stapel (`laptopstapel`, `fill` = Anzahl), Bauteile `EnergyCan` (Dose ohne Marke),
  `GamingChair`, `PiratePoster`, `SteamPuffs`, Zeichnung `drawPirateCoin` (goldene Münze, Totenkopf mit Piratenhut, gekreuzte Knochen, Seil-Rand, Glanz).
- **T-Rex-Stau (Spezial):** `trex` (DinoProps.tsx): riesiger, freundlicher Low-Poly-T-Rex, türkisgrün, Kulleraugen, stumpfe Comic-Zähne, KEIN Film-Design
  (Hüfte 3,55 m, Kopf ca. 6,5–7,5 m, ca. 11 m lang); Bewegungen `stand`, `bored` (Lider halb zu), `yawn` (gähnt, Maul auf 0,5–2,0 s), `gaze` (staunt nach
  oben), `chase`/`walk` (Weg über Zeitpunkte); Werte `turn`/`pitch` (Kopf, Grad), `jaw`. `raptor1` blau / `raptor2` lila / `raptor3` orange: gefiederte
  Velociraptoren mit Federkamm (0,9 m Hüfte): `stand`, `hide` (geduckt), `leap` (Sprung, Höhe über y), `dance` (tänzeln), `sprint`.
  Bau-Teile (BuildProps.tsx, selbst gestaltet, keine Spielgrafik): Raster 7 × 5,25 m, Holzwand `W`, Holzrampe/Treppe `S` (steigt in Richtung r),
  umgedreht `D`, Boden `F`; Figur `bau` mit Feld text `"W x y z r;S x y z r;…"` und Wert `fill` (Teil i: clamp(fill − i): erst blaue Bau-Vorschau
  mit hellen Kanten, dann ploppt das Holz auf). `stau`: drei Spuren bunte Autos (vorn genervte Fahrer-Dummys, `wheeltap`/`buckled`), Ursprung
  vorderste Reihe, Lücke linke Spur vorn. `urknall` (Wert `fill` 0 → 1): Lichtpunkt → expandierende Sterne, Gas, Galaxien. Knopf `knopf` jetzt mit
  Schild (Feld text, z. B. „URKNALL“). Auto des Dummys fährt Rampen hoch: `drive` mit `y` + `tilt` (−36,9° = Nase hoch).
  Shot-Felder: `hud` [t0, t1] + `hudSel` [{t, sel: wall|stair|floor|roof|""}] = selbst gestaltete Spiel-Anzeige (src/ui/GameHud.tsx: Minikarte oben rechts,
  Bau-Auswahl + leeres Inventar unten rechts, Lebensbalken unten links/Mitte – reine Deko); `implode` [Beginn, Punkt, schwarz] = greller Blitz, alles
  zieht sich in einen leuchtenden Punkt zusammen, Schwärze (danach per `stage`-Liste Bühnenwechsel). Kamera-`look` darf ein Figurname sein (z. B. "car").
  Ninetys-Spirale (Wand, Wand, Treppe, Auto springt an jeder Ecke + dreht 90°) ist im Skript als Variante `ninetys` vorhanden, wirkte aber unübersichtlich
  (Auto im engen Turm kaum zu sehen) → im Video Rampen. Probebilder: review/spezial-trex-stau/test-ninetys/.
- **Schutzanzug (Dummy):** Wert `hazmat` 1 = weißer Ganzkörper-Schutzanzug ohne Aufdruck, Kapuze, Atemschutzmaske mit zwei Filtern, Schutzbrille,
  blaue Gummihandschuhe mit Stulpe + blaue Überschuhe (Uniform `HAZMAT_UNIFORM` in Dummy.tsx; Arm-Prop `rubber` = Gummihandschuh in beliebiger Farbe).
- **Monstertruck-Fahrer** (`truckfahrer`): Dummy-Körper hellgrau, roter Rennanzug, roter Rennhelm mit weißem Streifen + dunklem Visier (Uniform-Feld `helmet` =
  Helmfarbe, für jede Dummy-Figur nutzbar), ohne Logo – kann alle Dummy-Bewegungen. **Museumsbesucher** (`besucher1` Direktor im dunklen Anzug mit goldener
  Krawatte, `besucher2` grüne Jacke + rosa Schal + Haarknoten, `besucher3` weinrote Jacke; `MUSEUM_GUESTS` in index.tsx) – alle Dummy-Bewegungen.
  Polizisten: vorhandene `polizist`, `polizistin`, `bundespolizist` (stilisierte dunkelblaue Uniform) wiederverwendet.
- **Lokführermütze** (blau-weiß gestreift): Wert `lokcap` 0 … 1 (Dummy). **Jogginghose** (grau): Wert `jogger` 0/1 (Dummy).
- **Fahrgast-Dummys** (`fahrgast1` türkis/blauer Mantel, `fahrgast2` lila/roter Mantel + gelber Schal, `fahrgast3` grün/brauner Mantel; `PASSENGERS` in index.tsx):
  wartende Fahrgäste mit Dummy-Körper – können alle Dummy-Bewegungen, Augenbrauen, Fragezeichen.
- **Panik-Darstellung (Dummy):** Herz-Symbol neben dem Kopf (Wert `heart` = Schläge/s, 0 = aus; schnell = zuckende Striche, Ton `herzschlag`
  pro Schlag im Choreo-Skript), hektisches Atmen = `breath` (Atemwolken) + `heave` (Brustkorb hebt sich 0 … 1), Bauch hebt/senkt sich bei `sitbreathe`
  mit ruhigen Atemwolken beim Ausatmen. Shot-Feld `"tight": [{t, v}]` = Raum wird eng (leichter Zoom + dunkle Vignette, 0 … 1),
  Shot-Feld `"breathGuide": [tStart, tEnde]` = Atem-Anzeige „Ein · kurz / Aus · lang“ (6-s-Takt ab Beginn, passt zu `sitbreathe` ab gleicher Zeit)
- **Wunde am Arm (Dummy, linker Unterarm):** kleiner roter Bisspunkt (`armbite`), roter Schimmer/Rötung, die wächst
  (`redness` 0 … 2), Pflaster (`plaster` 0 … 1, Rötung scheint drunter durch), Kompresse + Mullbinde (`dressing` 0 … 1)
- **Zähne (Dummy):** stilisierte Zahnreihe vorn am Kopf (`teeth` 0/1) mit Zahnlücke (`gap` 0/1, kein Blut);
  rote Boxhandschuhe (`gloves` 0/1); Zahn in der Hand (bei `pickcrown/holdtooth/rinsetooth/placetooth` automatisch, Aussehen über
  die Dummy-Werte `gray`, `mark`), Taschentuch mit Zahn auf der linken Hand (bei `wraptooth`, Wert `wrap` 0 offen … 1 eingewickelt)
- **Schaum + Röntgen-Hinweise (Dummy):** comichafte Schaumblasen am Mund (`foam` 0 … 2, `src/effects/Foam.tsx`), rosa Lunge +
  roter Pfeil vom Mund hinein + Warndreieck (`lunge` 0 … 1), Magen + Pfeil zum Blutstropfen + grüne Giftpunkte + Warndreieck (`blut` 0 … 1,
  beides `src/effects/BodyHint.tsx`, liegt immer sichtbar über dem Körper)
- **Kleidung (Dummy):** Winterjacke (`jacket` 0 … 1) und lange Hose (`pants` 0 … 1) – an/aus, Ärmel rutschen beim Ausziehen.
  Wind/Sog an der Jacke: Wert `wind` 0 … 1 = Jackensaum flattert Richtung Gleis (−z der Welt), `drift` = seitlich mit dem Zug.
- **Anzug (Dummy):** Wert `suit` 1 = dunkelgrauer Anzug, weißer Hemdkragen, rote Krawatte (Uniform `SUIT_UNIFORM` in index.tsx; Uniform-Felder
  `noCap` = ohne Mütze, `tie` = Krawattenfarbe). **Grüne Farbe auf den Schuhen:** Wert `paint` 1 (dunkelgrün glänzend + Farbkleckse an den Schienbeinen).
  **Strohhut:** Prop `hat` am Dummy (bei `gartennachbar` immer an).
- **Fragezeichen über jeder Figur mit Dummy-Körper:** Wert `question` 0 … 1 (z. B. verwunderte Polizisten).
- **Augenbrauen** (Figuren mit Dummy-Körper): Wert `brow` – ab 0,01 sichtbar, 1 = rechte Braue hochgezogen („Hm?“).
- **Geldbündel in der Jacke** (Dummy mit `jacket` 1): Wert `stash` 0 … 3 = so viele Bündel schauen vorn aus der Jacke.
- **Weitere Figuren:** Braunbär (`bear`: stand, alert, sniff, walk, run, climb), Kreuzotter (`snake`: coil, slither,
  strike), Petermännchen (`petermaennchen`: buried, finup, swimaway) – gleicher Low-Poly-Look wie der Dummy;
  Nachbar (`nachbar`: gleiche Figur wie der Dummy, aber blau – kann alle Dummy-Bewegungen),
  Zombie (`zombie`: gleicher Low-Poly-Look, grünlich-graue Haut, zerrissenes Hemd mit schiefer Krawatte, zerfranste
  Hose, Kulleraugen – witzig, kein Blut; Bewegungen shamble, reach, chomp, confused (mit Fragezeichen), wave, stand),
  Arzt/Ärztin (`arzt`: Dummy-Figur in Türkis mit weißem Kittel + Stethoskop – kann alle Dummy-Bewegungen),
  Kumpel-Dummy (`kumpel`: zweiter Crashtest-Dummy in Orange – kann alle Dummy-Bewegungen, für alle Szenen „jemandem helfen“),
  Zitteraal (`zitteraal`, `src/actors/Eel.tsx`: niedlicher Low-Poly-Aal, blaugrau mit leuchtend gelben Streifen, Kulleraugen;
  schaut aus der Steckdose: `peek` = herausgucken, `wiggle` = zappeln, `withdraw` = beleidigt zurückziehen),
  Känguru (`kaenguru`, `src/actors/Kangaroo.tsx`: rotbraun, heller Bauch, große Ohren, halb geschlossene Lider + hochgezogene Braue
  = frech, rote Boxhandschuhe, ca. 1,75 m; `stand`, `guard` = Boxhaltung, `hop` = hüpfen (Weg über Zeitpunkte), `punch` = Schlag
  mit rechts (Treffer bei 0,4 s, Faust ca. 0,75 m vor ihm), `victory` = Siegerpose mit erhobenen Pfoten),
  Wal (`wal`, `src/actors/Whale.tsx`: großer, freundlicher Low-Poly-Blauwal, ca. 3,9 m lang, große Kulleraugen, rosa Bäckchen, Lächeln;
  `float` = schweben + blinzeln, `spout` = gemütlich schnaufen mit kleiner Wasserfontäne (0,3 s, dann alle 3,2 s), `appear` = erscheint mit „Plopp“,
  `shrink` = schrumpft in 2,2 s und verschwindet mit Glitzern; Werte `size` (größer) und `squish` 0 … 1 = drückt gegen die Wände; y immer mitgeben),
  Bahnmitarbeiterin (`bahnmitarbeiterin`: Dummy-Figur, Körper hell-lila, weinrote Uniform mit grauer Hose, Schirmmütze, gelbem Halstuch, Zopf –
  ohne Logo), Bundespolizist (`bundespolizist`: Dummy-Figur, hellgrau, stilisierte dunkelblaue Uniform + Mütze, ohne echte Abzeichen; hält bei
  `tapewalk` automatisch die Rolle Absperrband) – beide können alle Dummy-Bewegungen (Uniform über Prop `uniform` in Dummy.tsx, wiederverwendbar),
  Streifenpolizist + Streifenpolizistin (`polizist`, `polizistin`: gleiche dunkelblaue Uniform ohne Abzeichen, Polizistin mit Zopf),
  Hund (`hund`, `src/actors/PistolProps.tsx`: freundlicher brauner Low-Poly-Hund, wedelt; `walk`, `stand`, `sit`; Wert `leash` 1 = rote Leine zur
  rechten Hand der Figur in `holder`, Standard `nachbar` = Spaziergänger; Wert `paint` 1 = mit grüner Farbe angesprüht),
  Garten-Nachbar (`gartennachbar`: Kumpel-Dummy in Orange mit Strohhut – kann alle Dummy-Bewegungen, Augenbrauen + Fragezeichen; Gegenstände in seiner
  Hand mit `"holder": "gartennachbar"`; seine Gießkanne heißt `giesskanne2`, die Wecker-Gießkanne `giesskanne`)
- **Paket-Nachbar** (`paketnachbar`): Dummy-Körper blaugrau, weinroter Bademantel (Uniform-Feld `robe`) mit hellem Gürtel + Schalkragen, flauschige
  Hausschuhe (Uniform-Feld `slippers` = Farbe) – kann alle Dummy-Bewegungen, Augenbrauen, Fragezeichen, `teeth` 1 = Grinsen.
- **Paketbote** (`paketbote`): Dummy-Körper hell salbeigrün, neutrale blaugraue Uniform + Mütze, KEIN Logo, keine Paketdienst-Farben (Vorgabe Inhaber).
- **Chef** (`chef`): Dummy-Figur grau mit dunkelgrauem Anzug, weißem Hemd, roter Krawatte, ohne Mütze (Uniform-Felder `tie`, `nocap` – wiederverwendbar).
  Jetzt auch mit roten Boxhandschuhen (`gloves` 1) und Zähnen (`teeth`).
- **Stiefbruder** (`stiefbruder`): Dummy-Körper lila, dunkelgrüner Pulli + graue Hose, ohne Mütze – kann alle Dummy-Bewegungen, Augenbrauen, Fragezeichen.
- **Objekte (Waschmaschine, `src/actors/WaschProps.tsx`, alle OHNE Logos):** XXL-Frontlader 2,0 × 2,6 × 2,0 m (`waschmaschine`, comichaft übergroß, damit der Dummy
  hineinpasst; IMMER AUS: Anzeige dunkel, Drehknopf auf 0, keine Lämpchen, Trommel steht still, kein Wasser; `door` 0 … 1 = Bullauge-Tür links angeschlagen, schwenkt
  nach vorn links; Front +z, face 180; Konstanten `WM`), Wäschekorb mit bunter Wäsche (`waeschekorb`), Weichspüler-Flasche pastell-lila mit Wolken-Bild (`weichspueler`,
  `smoke` = dampft wie eine Duftkerze mit Glitzern, keine Flamme, `size`), Handtuch-Decke türkis gestreift (`handtuchdecke`, `fill` 0 gefaltet … 1 ausgebreitet),
  Pulli-Kissen (`pullikissen`), einzelne Socke (`socke`, `mark` = Farbe, `size`), Lieblingssocke rot-weiß geringelt mit gelbem Stern (`lieblingssocke`: Ursprung = Bündchen,
  `glow` = Glitzern + Schein, `tilt` 90 = liegt, `size` 1.6 im Riesen-Innenraum; in der Hand mit `hand` 1, `drop` 0). Bauteile `Sock`, `sockGeometry`, `drumTexture` (Lochblech).
- **Kollegen-Dummys** (`kollege1` mint/hellblaues Hemd + Krawatte, `kollege2` apricot/rosa Bluse + Haare, `kollege3` lila/grüne Strickjacke; `COLLEAGUES` in
  index.tsx): alle Dummy-Bewegungen, Augenbrauen. **Schweiß** an jeder Figur mit Dummy-Körper: Wert `sweat` 0 … 2 (Tropfen + Stress-Striche, schaut zur Kamera).
- **Hütchen** für alle Figuren mit Dummy-Körper: `partyhat` (Partyhütchen, 0 … 1 wird von oben aufgesetzt), `gardenhat` (Strohhut mit grünem Band, z. B. Nachbar = `kumpel` + `gardenhat` 1).
- **Kinder-Dummys** (`kind1` rosa mit Zöpfen, `kind2` hellblau mit gelber Kappe, `kind3` grün mit roter Kappe; `KIDS` in `src/actors/index.tsx`):
  Dummy-Körper auf 0,6 verkleinert, größerer Kopf, bunt, ohne Gesicht – immer freundlich zeigen. Können alle Dummy-Bewegungen.
- **Objekte (Spritze, `src/actors/SyringeProps.tsx`):** stilisierte Einwegspritze mit offener Nadel (`spritze`: Ursprung = Kolbenmitte, Nadel +z, `tilt` negativ =
  Nadel schaut aus dem Sand, `blink` = Nadel blitzt, `capon` 1 = Kappe drauf, `size`; in der Hand automatisch bei `pinchpick`/`pinchcarry`/`recap`), orange Kappe
  (`kappe`), Verpackungsmüll (`muell`, `mark` = andere Mischung, `size`), Müllhaufen mit versteckter Nadel (`nadel`, `blink` 1 = Glitzern + roter Warnring), Ast
  (`ast`: senkrecht, `tilt` 90 = liegt, `plant` = in den Sand drücken; in der Hand mit `hand` 1 + `drop` 0.45), Glitzer-Stern `Glint`. Kein Blut, kein Drogenkonsum.
- **Objekte (Wecker-Spezial, `src/actors/WeckerProps.tsx`):** altmodischer Wecker mit zwei Glocken, zeigt 8:47 (`wecker`: `ring` 0 … 1 klingelt + Klingel-Linien,
  `broken` 0 … 1 kaputt, `size`, Bewegung `arc` = fliegt dreht sich, Weg über Zeitpunkte), Radiowecker mit roten Ziffern (`digitaluhr`, Feld `text`, Standard „8:47“),
  Hammer + Konfetti-Kanone (in der Hand bei `hammer`/`bedconfetti`), Konfetti (`konfetti`, Bewegung `burst`, `size` −0.5 = kleiner), Zahnräder/Federn fliegen
  heraus (`zahnraeder`, `burst`, `mark` = Sekunden bis zum zweiten Schwung, `drop` = Fallhöhe), Abreißkalender NOVEMBER/16/MONTAG (`abreisskalender`: `circle`
  roter Kringel, `write` „FEIERTAG“ in Rot, `tilt` = nach hinten lehnen), Monats-Wandkalender ohne Feiertage (`monatskalender`), Gießkanne (`giesskanne`, `water`,
  in der Hand mit `holder`), klingelndes Handy (`smartphone` `lie` + `ring`). Wandkalender `kalender`: Feld `text` = Start-Tageszahl.
- **Objekte:** Auto (Kleinwagen, `car`): fahren, rollen, treiben, sinken + abkippen; Fahrerfenster, Fahrertür,
  Wasser im Innenraum, Wasserdruck-Pfeile. Für weitere Videos nutzbar (Straße, Gewitter …)
- **Objekte (Strand):** Zinkschüssel mit dampfendem Wasser (`schuessel`), Thermometer-Schild „ca. 45 °C“
  (`thermometer`), Pinzette + Eisbeutel (hält der Dummy bei `tweeze` bzw. `ice` automatisch)
- **Objekte (Garten, `src/actors/GardenProps.tsx`):** rostige Fliegerbombe mit Leitwerk (`fliegerbombe`),
  Spaten (`spaten`; hält der Dummy bei dig/hithard/stiff automatisch), Schubkarre (`schubkarre`), rot-weißer
  Warnstab mit Absperrband-Fähnchen (`warnstab`), Smartphone (`smartphone`; hält der Dummy bei `call` automatisch)
- **Objekte (Burg, `src/actors/CastleProps.tsx`):** Zugbrücke (`zugbruecke`) mit Ketten, hochklappbar über `tilt`
- **Objekte (Erste Hilfe, `src/actors/FirstAidProps.tsx`):** Waschbecken mit Unterschrank + Wasserhahn (`waschbecken`,
  `flow` = Wasser läuft), Abreißkalender (`kalender`, `flip` = Blätter fliegen, immer schneller), Wanduhr (`wanduhr`,
  `spin` = Zeiger rasen), Impfpass (`impfpass`, `open` = aufgeklappt mit Tetanus-Stempel + Haken), Verbandskasten
  (`verbandskasten`), Pflaster (`pflaster`), Desinfektionsspray (`sprayflasche`), sterile Kompresse (`kompresse`).
  Pflaster, Spray (mit Sprühnebel), Kompresse und Impfpass erscheinen bei den passenden Dummy-Bewegungen automatisch in der Hand.
- **Objekte (Feuer, `src/actors/ChristmasProps.tsx`):** Weihnachtsbaum mit Kugeln, Lichterkette, Stern, Geschenken
  (`weihnachtsbaum`, Werte `fire` 0 … 1 = Flammen bis zur Decke … 1.6 = riesig, `smoke` = Rauchschicht unter der Decke 0 … 1.5),
  stilisierte Flammen + Rauch (auch einzeln: `SmokeLayer`), Türen `zimmertuer` / `wohnungstuer` / `haustuer` (Wert `door` 0 zu … 1 offen,
  `smoke` > 0 = Glut + Rauch hinter der offenen Tür), Eimer mit Wasser (`eimer`; hält der Dummy bei `runbucket` automatisch),
  Geschenkpakete (`geschenke`; ein Paket hält der Dummy bei `pullgift` automatisch), Feuerwehrauto ohne Logos mit Blaulicht,
  Leiter, Rollläden (`feuerwehrauto`: `drive`, `park`)
- **Objekte (Strom, `src/actors/ShockProps.tsx`):** nasses, tropfendes Handtuch (`handtuch`; hält der Dummy bei `towelswing`
  automatisch), Sicherungskasten mit großem rotem Hauptschalter (`sicherungskasten`, Wert `lever` 1 = an … 0 = aus),
  Besen mit trockenem Holzstiel (`besen`, Wert `lean` = Neigung; hält der Dummy bei `broompush` automatisch),
  Doppel-Steckdose (`Socket`), Kabel (`Cable`), Toaster (`Toaster`) als Bauteile für Bühnen; Smartphone wie gehabt (bei `call`/`kneelcall`).
- **Objekte (Zahnunfall, `src/actors/ToothProps.tsx`):** einzelner Zahn (`zahn`: Krone weiß, Wurzel gelblich; `gray` 0 … 1 = wird grau,
  `mark` 1 = Krone grün + Wurzel rot, 1 … 2 = Wurzel-Rot blendet aus; `fly` = dreht sich im Flug, Bogen über Zeitpunkte; `lie` = liegt;
  `size` = größer), Papiertaschentuch (`taschentuch`, `wrap`), Glas mit Leitungswasser (`wasserglas`), Wasserhahn am Standrohr
  (`wasserhahn`, `water` 0/1 = Wasser läuft, Auslauf bei (0, 1.0, 0.17) im eigenen System), Zahnrettungsbox ohne Markennamen mit
  Zahn-Symbol (`zahnrettungsbox`, `lid` 0 zu … 1 offen, `size`), H-Milch-Packung mit Aufschrift „H-Milch“ (`hmilch`), Boxhandschuh
  (Bauteil `BoxingGlove`), Hinweisschild mit beliebigem Text (`hinweis`: Feld `"text"`, Bewegung `show`, `below` 1 = Schild unter
  der Stelle mit Zeiger nach oben, `size` = Größe, `good` 1 = grün statt rot; schaut immer zur Kamera)
- **Objekte (Vergiftung, `src/actors/TabProps.tsx`):** bunter Spülmaschinentab ohne Marke (`spuelmaschinentab`, `mark` 1 = mit Bissstelle;
  hält der Dummy bei `tabstare` automatisch angebissen), Packung Tabs mit Aufschrift „TABS“ + Warnraute (`tabpackung`, `lid` 1 = offen, Tabs schauen
  heraus; bei `stowtabs` in der Hand), großes Glas Milch (`milchglas`, `fill` 1 voll … 0 leer; bei `drinkmilk` in der Hand), Küchenpapier-Rolle
  (`kuechenpapier`), einzelnes Blatt (`papierblatt`; bei `spit` in der Hand), Oberschrank mit Kindersicherung (`oberschrank`, Ursprung unten
  hinten an der Wand, `door` 0 zu … 1 offen – Tür rechts angeschlagen, `lock` 1 = Kindersicherung eingerastet mit grünem Punkt),
  Warndreieck (`WarnBadge`), Smartphone flach liegend (`smartphone` mit Bewegung `lie`)
- **Objekte (Panik, `src/actors/PanicProps.tsx`):** Glas mit kaltem Wasser, Eiswürfeln + Kondens-Tropfen (`kaltwasser`, `fill`; beim Dummy-Wert `sip`
  automatisch in der Hand), blaues Coolpack mit Schneeflocke (`coolpack`; bei `pack` automatisch in der Hand), Herz-Symbol (`HeartBadge`)
- **Objekte (Magnetfischen, `src/actors/MagnetProps.tsx`):** runder Topfmagnet mit Öse + rotem Lackring (`magnet`, Ursprung = Öse),
  rostige, verkrustete Weltkriegs-Handgranate mit Riffeln, Sicherungsbügel und Abzugsring (`granate`, Wert `tilt` = auf die Seite legen,
  `rumble` = rüttelt), blaues Seil von der rechten Hand des Dummys zum Magneten (Magnet-Wert `rope` 1). Allgemein für Gegenstände:
  Wert `hand` 0 … 1 = in der rechten Hand des Dummys, `drop` = hängt so viele Meter darunter (pendelt leicht). Granate am Magneten:
  `"attach": "magnet", x 0, y −0.26, z 0, tilt 78`. Auto: Werte `window2` (Beifahrerfenster offen) und `rumble` (Kopfsteinpflaster).
  Bewegung `toss` = Gegenstand fliegt gleichmäßig (Weg über Zeitpunkte); Effekt `splash` mit Wert `size` (−0.55 = klein).
- **Objekte (Bahnhof, `src/actors/StationProps.tsx`):** großer Hartschalenkoffer ohne Namensschild (`koffer`: Ursprung = hintere Rollenachse,
  Front +z; Werte `handle` 0 … 1 = Teleskopgriff, `tilt` = kippen zum Ziehen, ca. 40°; zum Ziehen `"attach": "dummy", x −0.2, y 0, z −1.04, face 0`),
  rot-weißes Absperrband mit vier Pfosten (`absperrband`: Quadrat 2 × (1.4 + `size`), `fill` 0 … 1 = wie weit gespannt; Start-Ecke hinten links
  im eigenen System, mit face 90 = vorn links in der Welt), Zettel „RECHNUNG“ mit großem €-Zeichen (`rechnung`, `size`).
  Gegenstand in der Hand einer anderen Figur: Feld `"holder": "kumpel"` (bzw. `bundespolizist`, `bahnmitarbeiterin` …) + `hand` 1;
  `drop` negativ = Gegenstand über der Hand (z. B. −0.2, damit die Hand den Zettel nicht verdeckt). Smartphone wie gehabt bei `call`.
- **Objekte (Fundwaffe, `src/actors/PistolProps.tsx`):** stilisierte ältere Pistole ohne Marke mit Rost (`pistole`: Ursprung = Griffmitte, `face` =
  Richtung des Laufs wie bei Figuren, `tilt` = Lauf nach unten in Grad, `side` 1 = liegt auf der Seite, `leaves` 1 = Laub darauf, `size`; in der Hand mit
  `hand` 1, in der Jackentasche mit `"attach": "dummy", x −0.24, y 0.86, z 0.06, face 180, tilt 72`). **Regel: Lauf nie auf Personen oder Kamera** –
  `scripts/pistole-wald-choreo.py` prüft das rechnerisch (check_muzzle). Smartphone mit Karte (`kartenhandy`: Wert `pin` 0 … 1 = roter Karten-Pin
  fällt, ab 1 „Fundort gespeichert“; `tilt` = nach hinten kippen; in der Hand mit `hand` 1), Polizeiauto (`polizeiauto`: silber-blau, Aufschrift
  „POLIZEI“, keine Wappen/Logos, Blaulicht mit Wert `blue` 1; Bewegungen wie `car`).
- **Objekte (Geld, `src/actors/MoneyProps.tsx`):** NUR stilisiertes Geld (helle Bündel, graue Banderole mit „€“, keine echten Scheine/Motive/
  Seriennummern – Vorgabe des Inhabers). Silberner Metall-Aktenkoffer (`geldkoffer`: Ursprung = Boden-Mitte stehend, `tilt` 0 = steht, 90 = liegt
  (Griff +z, Scharnier −z), `lid` 0 … 1 = offen, `money` 0 … 1 = wie voll; 24 Bündel in 3 Lagen; unterm Arm `"attach": "dummy", x 0.3, y 0.86, z 0.02,
  face 90, tilt 0`), einzelnes Geldbündel (`geldbuendel`; beim Dummy `grabwads` automatisch in der Hand), Formular „FUNDANZEIGE“ (`formular`, `fill` 0 … 1
  = ausgefüllt, `pen` 1 = Kugelschreiber daneben, `size`), Taschenrechner (`taschenrechner`, Text Standard „30.010 €“, `fill` 0 … 1 zählt hoch, `tilt`),
  Kalenderblatt (`kalenderblatt`, Text Standard „6 Monate“, `show` springt auf), rundes rotes §-Schild (`paragraf`, Text Standard „§ 246“, `show`) –
  beide schauen immer zur Kamera.
- **Objekte (Bahnsteig, `src/actors/TrainProps.tsx`):** schneller, stilisierter Durchgangszug ohne Logos/ohne ICE-Design (`zug`: dunkelblau, helles
  Fensterband, oranger Streifen, stumpfe Nase, Triebkopf + 3 Wagen + Steuerwagen ≈ 90 m, Stromabnehmer am Fahrdraht; Ursprung = Nasenspitze in Gleismitte,
  steht im Gleis → y relativ zum Gleisbett; face 90 = fährt nach +x; Bewegung `pass` mit Weg über Zeitpunkte, ab ca. 8 m/s Bewegungsunschärfe + Windlinien),
  Kaffeebecher (`becher`, `toss` = wirbelt durch die Luft, `size`), gelbe Schallwellen „)))“ für Durchsagen (`durchsage`, `show`, schaut zur Kamera, `side` 1 = nach
  links, `size`), Handy quer zum Filmen mit blauer Hülle + Display mit Zug und rotem Aufnahme-Punkt (`filmhandy`, Display zeigt zum Dummy: face Dummy + 180),
  Sog-Windlinien vom Bahnsteig zum Gleis (`sog`, face 0, Werte `wind` 0 … 1, `drift`, `size` = breiter).
- **Objekte (Nachbars Rasen, `src/actors/NeighborProps.tsx`):** Rasenfläche 10,2 × 16,6 m (`rasen`, `rasen2`: Wert `lush` 0 = braun + fleckig mit kahlen
  Stellen … 1 = leuchtend grün mit Mähstreifen, `paint` 0 … 1 = neon-grün angesprüht, glänzend; geht weich über), Gartenzwerg (`gartenzwerg`, `paint`, `size`),
  glänzender roter Rasenmäher mit Chrom-Griff + Glitzern (`rasenmaeher`, vorn +z, Griff hinten), brauner Aktenkoffer (`aktenkoffer`, Ursprung = Griff, `hand` 1),
  Klemmbrett „KAUFVERTRAG“ (`kaufvertrag`, `fill` 0 … 1 = Unterschrift wird geschrieben, `tilt`), Briefumschlag mit rotem Stempel „KÜNDIGUNG“ (`kuendigung`,
  Feld `text`, `size`), Briefkasten auf Pfosten (`briefkasten`, `door` = Klappe), großes rotes Schild „VERKAUFT“ auf Pfosten (`verkauft`, `show` = ploppt aus
  dem Boden), grüne Gießkanne (`giesskanne2`, Ursprung = Griff, `tilt` ≈ 38 zum Gießen, `water` 1 = Wasserstrahl), Nagelschere (`nagelschere`, schnippt, `size`),
  weißes Gartentor (`gartentor`, `door` 0 … 1), weißer Plastik-Gartenstuhl (`gartenstuhl`, Sitz 0,45 m – Dummy an gleicher Stelle mit
  `couchwait`/`chairsit`), Laubhaufen (`laubhaufen`, `size` −1 = weg), Laubdecke über einer Rasenfläche (`laubdecke`, `fill` 0 … 1, ab 0,9 kein Grün mehr),
  fliegendes Laub im Bogen nach vorn (`laubwurf`, `show` = wirft alle 1,6 s, passend zu `leaftoss`), Sprühdose mit grüner Farbe (bei `spraylawn`/`SprayCan`), Glitzern (`Sparkle`). `SprayMist` kann jetzt
  Farbe, Breite (`spread`) und Tröpfchengröße (`grain`).
- **Objekte (WG-Küche, `src/actors/WgProps.tsx`):** großer Kühlschrank (`kuehlschrank`: Tür links angeschlagen `door` 0 … 1, Innenlicht, `glow` 1 = nachts
  helles Innenlicht, `rumble` = Tür wackelt; Joghurt-Fach `FRIDGE_SHELF`), Joghurtbecher mit Etikett „DUMMY“ (`joghurt`: `lid` 0 zu … 1 offen, `fill` (0,01 = leer),
  `mark` 1 = Klebezettel mit Text `text`, `size`), Klebezettel flach (`klebezettel`, Text), dicker Stift (`stift`), großer roter Knopf auf Sockel mit Warnstreifen
  (`knopf`: `press`, `glow`), Joghurt-Welle (`joghurtwelle` bei (0, 0): Bewegung `splash` = weiße Joghurt-Wolke mit Schriftzug „PUFF!“ + rollende Joghurt-Kugeln,
  `fill` 0 … 1 = Kleckse auf Boden, Wänden, Schränken, Decke, Tisch – KEIN Feuer, KEIN Rauch, Koordinaten für `wg-kueche`), Briefumschläge (`brief`, `brief2`,
  `brief3`, `brief4`: Text, `tilt` 1 = liegt flach, `mark` 1 = grüner Stempel „BEZAHLT“, `size`), Stempel (in der Hand bei `stamp`), Münz-Häufchen (`muenzen`,
  `fill` = Anteil schon aufgereiht), Aktenordner mit Rückenschild (`ordner`, Text), Laptop mit Rechnung auf dem Bildschirm (`laptop`, `fill` = getippt).
  In der Hand automatisch: leerer Becher (`fridgeopen`/`aghast`), Becher + Löffel (`spoon`), Becher mit Zettel (`readnote`/`putback`), Stift, Stempel,
  Ordner, Münze, Brief. Lesebrille + Joghurt-Kleckse über die Dummy-Werte `glasses` / `splat`.
- **Objekte (Paket beim Nachbarn, `src/actors/PaketProps.tsx`, alle ohne Logos):** Karton mit Klebeband + neutralem Etikett (`paket`, `paket2`, `size`),
  Paketstapel bis 7 Kartons (`pakete`, `fill` 0 … 1 = wie viele), kleines Kuppelzelt grün mit orangen Stangen, Eingang vorn offen (`zelt`: `fill` 0 = Packsack
  … 1 = ploppt auf, `squish` = Dach eingedrückt), bunte Lichterkette (`lichterkette`, `glow`, `size` = breiter, y = Aufhängehöhe), Campingkocher mit Topf
  (`kocher`, `fire` = kleine blaue Flamme, `smoke` = Dampf), kleine Säge (`saege`, liegt; in der Hand bei `sawflap`), Klingelknopf mit Namensschild
  (`klingel`/`klingel2`, Feld `text`, `press` = gedrückt + leuchtet), Wandkalender „TAG n“ (`tageskalender`, `fill` = Tag, blättert beim Wechsel),
  Wohnungstür mit Spion, Griff, Namensschild (`treppentuer` graugrün / `treppentuer2` Holz: `door` = geht nach innen auf, `fill` = Klappe wird gesägt
  (Schnittlinie + Sägespäne), `lid` = Klappe schwingt auf, `side` 1 = gespiegelt, Feld `text` = Name). In der Hand: Paket, Paketstapel (beide Hände oder
  links), Brief (`letter`), Säge, Kochlöffel. Briefe „Rechnung“/„Gegenrechnung“ = vorhandene `brief`-Umschläge bzw. Brief in der Hand.
- **Objekte (Bahn-Verspätung, `src/actors/BahnProps.tsx`, alle ohne Logos/Bahn-Designs/Baumaschinen-Marken):** kleine knallbunte stilisierte Lok
  (`lok`: rot/türkis/gelb, lange Haube vorn +z, offenes Führerhaus hinten mit Sitz, kleinem Lenkrad, Hupe auf dem Dach + Zugschnur; Ursprung = Gleismitte auf
  Schienenoberkante; Bewegung `drive` mit Weg = Räder + Kuppelstangen drehen, `ring` = Hupe tönt mit Schallringen, `blink` = Scheinwerfer an), riesiger
  stilisierter Bagger (`bagger`: orange/dunkelgrau auf Ketten, Kabine hoch links, Ausleger + Schaufel rechts, Rundumleuchte; `drive` = Ketten laufen, `tilt` = Arm,
  `smoke` = Abgas), Hauptsignal (`signal`: rot oben/grün unten, Mastschild, `good` 1 = grün; Lichter zeigen zur Bildseite +z ihres Systems), Tacho (`tacho`: Feld
  `text` Standard „25 km/h“, `fill` = Nadel 0 … 1 = 0 … 100 km/h, `show` ploppt auf, schaut zur Kamera, `size`), Kaffeetasse mit Herz + Dampf (`kaffeetasse`,
  `smoke`; in der Hand bei `drinkcoffee`), Autoschlange (`autoschlange`: bis 8 bunte Kleinwagen hintereinander nach −z, `fill` = Anzahl/8, `rumble`, `drive`),
  Anzeigetafel mit Verspätung (`anzeigetafel`: „07:12 RE 7 Nordhafen“, Gleis 3, große gelbe Verspätung = Feld `text` Standard „+90 Min“, `blink` = leuchtet/pulsiert
  beim Umspringen, `size`, beidseitig), Armbanduhr (automatisch bei `watchtap`/`watchlook`). **Erweitert:** Zug `zug` kann jetzt eine Anzeige hinter beiden
  Stirnseiten zeigen (Feld `text`, z. B. „+90 Min“) und ohne Stromabnehmer fahren (`side` 1); Laptop `laptop`: `lid` 0 zu … 1 offen, `mark` 1 = Videokonferenz
  mit Kacheln (Chef in Grau mit Krawatte, „Du“ in Gelb, Team), `glow` 1 = eigene Kachel grün umrandet; Tageskalender `tageskalender`: Feld `text` = eigene
  Blätter getrennt mit „|“ (z. B. Wochentage „Mittwoch|…|Dienstag“), `size` = größer, `good` 1 = schaut immer zur Kamera.
- **Objekte (Monstertruck, `src/actors/TruckProps.tsx`, alle OHNE echte Logos/Marken/bekannte Monstertruck-Designs, kein Mercedes-Stern):** Monstertruck
  (`monstertruck`: rot mit gelben Blitz-Streifen, Pickup-Aufbau auf riesigen Stollenreifen, Federbeine, Auspuffrohre, offenes Fahrerhaus; noch größerer
  `monstertruck2` = Maßstab 1,5, gelb mit schwarzen Streifen; Werte: `squish` 0 … 1 = plattgedrückt, `smoke` = Abgas, `spray` = Schlamm spritzt hinter den Rädern,
  `splat` = Schlamm-Kleckse auf der Karosserie, `rumble` = Motor rüttelt, `tilt` = Nase runter (+)/hoch (−), Bewegung `drive` = Räder drehen), stilisierte Polizei-Unimogs
  (`unimog1`/`unimog2`/`unimog3`: typische Form mit kurzer schräger Haube, kantigem Fahrerhaus mit zweiteiliger Frontscheibe, runden Kotflügeln, gleich großen hohen
  Rädern, Pritsche; silber/blau, Blaulicht-Balken (`blue` 1, blinken versetzt), Schriftzug „POLIZEI“ an Türen, Haube und Pritsche, Grill nur mit Querstreben;
  `spray`, `splat`, `rumble`, `tilt` wie beim Truck). Auto `car` erweitert: `squish` 0 … 1 = platt wie eine Pizza (Räder stehen seitlich heraus), `mark` 1 =
  himmelblau (Auto des Dummys im Monstertruck-Video). Goldener Bilderrahmen 4,7 × 2,7 m (`bilderrahmen`, mit dem platten Auto darin, `mark` 1 = blaues Auto,
  `side` 1 = leer; an der Wand face 180), Preisschild an einer Schnur (`preisschild`, Feld `text` Standard „2.000.000 €“, `show` ploppt auf, face 180 an der Wand),
  Weinglas mit Rotwein (in der Hand bei `wineadmire`/`winegasp`/`winetoast`), Schlamm-Spritzer `MudSpray`. VERKAUFT-Schild `verkauft` jetzt mit `size`.
- **Objekte (Spüle, `src/actors/SpueleProps.tsx`, comichaft + bunt, nicht eklig):** Spülen-Einsatz voller Geschirr (`spuele`: in `kueche`/`wohnkueche`/
  `wg-kueche` bei (−1.25, y 0.92, −1.98), face 0; Tellerstapel, hochkant gelehnte Teller, blauer Topf, Becher, Schüssel, Gabel, bunte Essensreste obendrauf –
  gelbe Nudeln, rote/grüne Paprika, wabbelnder grüner Klumpen; `fill` 0 … 1 = wie viele Reste noch da sind (verschwinden einzeln: Nudel, Paprika rot, Klumpen,
  Nudel, Nudel, Paprika grün), `rumble` = Teller klirren/wackeln, `good` 1 = sauber (keine Soßenflecken, Glitzern), `mark` = Spülschaum), Abtropfgestell
  (`abtropfgitter`, `fill` = bis 5 saubere Teller; neben der Spüle bei (−0.72, y 0.945, −2.0)), Essensreste fliegen in hohem Bogen vom Mund nach vorn
  (`spuckbogen`, `show` = Flug 1,1 s, Ziel 0,7 m × (1 + `size`) vor der Figur), große Küchenuhr mit Zeigern + gelber Digitalanzeige (`kuechenuhr`: `fill` = Uhrzeit
  in Stunden, z. B. 18 → 21 springt „18:00“ → „21:00“, Bewegung `spin` = Zeiger drehen + rote Zeitraffer-Striche, `size`; in `kueche` bei (1.45, y 2.05, −2.28), face 180).
  In der Hand automatisch: Essensrest (`pinchEat`), glitschige Reste an den Fingern (`sinkreach`), Teller + Schwamm (`hazwash`). Einzelteil `FoodBit`.
- **Objekte (Haus weg, `src/actors/HausProps.tsx`, alle OHNE Logos/Markenaufdruck):** Fußmatte „WILLKOMMEN“ (`fussmatte`, 0,9 × 0,55 m, Schrift lesbar
  von +z → face 180 = von der Straße lesbar; in den Händen bei `liftmat`), Einfamilienhaus 7 × 7 m, 2 Etagen + Satteldach, Tür vorn (`haus`, `haus1` … `haus6`:
  `mark` 0 = Haus des Dummys sonnengelb, 1 … 6 Pastell; `squish` 0 … 1 = platt wie ein Pfannkuchen, Dachziegel rutschen heraus – keine Trümmer, kein Feuer),
  Klemmbaustein-Haus mit Garage (`klemmhaus`: große bunte Steine 1,2 × 0,6 × 0,5 m mit Noppen, rotes Dach aus Dachsteinen, Fenster, Tür, Garage mit weißem Tor;
  `fill` 0 … 1 = gesetzte Teile, 155 Teile, Haus fertig bei 123/155, das jeweils nächste senkt sich ein; Reihenfolge `brickLayout()`), Haufen Bausteine
  (`klemmsteine`, `fill` 0,001 = leer), Gartenhaus mit Tür (`gartenhaus`, `door` 0 … 1, Tür schwenkt nach außen links, dahinter warmes Licht).
  Monstertruck über Häuser: Truck-Weg entlang der Häuserreihe, je Haus y-Hügel (bis 1,2) + `tilt`, Haus-`squish` 0 → 1 während der Truck darüberrollt.
- **Objekte (Chef, `src/actors/ChefProps.tsx`, alle OHNE Logos):** durchbrechbare Bürowand 5,2 × 5 m (`buerowand`: `fill` 0 heil … 1 durchbrochen, Teile
  fliegen nach +z des eigenen Systems höchstens ca. 2,6 m weit + Staub, Ränder bleiben stehen; `fill` linear über 2,2 s), Kopierer (`kopierer`, Front +z; `fill` =
  Papierblätter fliegen, `tilt` = kippt zur Seite, `rumble`), Reverse-Karte (`reversekarte`: rote Karte mit zwei gebogenen weißen Pfeilen im Kreis, kleine
  Pfeile in den Ecken – KEIN Schriftzug, KEIN weißes Oval, KEIN Logo; Rückseite dunkelrot gestreift; `tilt` 1 = liegt flach, `glow` = gelbe Strahlen, `size`),
  Boxring-Glocke (`boxglocke`: Messing auf rotem Brett + Hammer, Bewegung `show` = ploppt auf, `ring` = klingelt + Schall-Linien, schaut zur Kamera, `size`),
  Aktenstapel (`aktenstapel`: bis 7 Papierstapel mit Klebezetteln DRINGEND!/SOFORT!/HEUTE NOCH!…, `fill` 0 … 1), Wirbel (`wirbel`: Ringe + Sterne, `fill` =
  Stärke), Glastür (`glastuer`, `door` wie Türblatt). Wiederverwendet: Bagger `bagger` (`tilt` 60 = Arm hoch), Brief `brief` („KÜNDIGUNG“, `tilt` 1 flach),
  Tageskalender `tageskalender` („Woche 1|…“ bzw. Wochentage), Kaffeetasse in der Hand.
- **Wort-Zeitstempel prüfen:** Bei sehr kurzen, gleichen Wörtern am Clip-Anfang („Klick. Klick. Klick.“) lagen die ElevenLabs-Zeitstempel bis 1,3 s daneben →
  per scribe_v2 kontrollieren und `alignment.json` für diesen Clip aus den erkannten Wortzeiten neu bauen (Ton unverändert, siehe Haus-weg-Sitzung).
- **Szenario-Feld `padAfter`** (Sekunden, Standard 0,5): Pause nach jedem Sprach-Clip – zum Kürzen auf höchstens 66 s (Spezial-Regel 1), Texte bleiben gleich.
- **Szenario-Felder `noVote` / `outroMin`** (nur Spezial): `noVote: true` = Abstimmungs-Abschnitt ganz weglassen (das Outro fordert selbst zu
  „A, B oder C in die Kommentare“ auf → keine Dopplung direkt hintereinander), `outroMin` = Outro mindestens so viele Sekunden (Bild klingt aus,
  dazu Shot-Feld `fade` im Outro), z. B. damit das Video trotzdem ≥ 61 s bleibt. **Seit Spezial-Regel 3 (neu):** Abstimmung NICHT mehr
  weglassen, sondern nur „Also, was machst du?“ + Countdown; „A, B oder C in die Kommentare“ steht nur im Outro.
- **Einfrieren** (`"freeze": t` in einem Shot): Figuren + Bühne bleiben ab t stehen, Bild wird etwas blasser,
  Kamera fährt langsam weiter. Bei falschen Optionen kommen rotes Aufleuchten + Falsch-Ton genau dann.
- **Hook-Überschrift:** `situation.hook` in der Szenario-Datei = große Überschrift oben während der Situation (nur eingeblendet).
- **Warnhinweis:** `situation.warning` (z. B. „Nicht nachmachen!“) = rotes Schild mit Warndreieck oben rechts neben der Kategorie, nur in den ersten 3 s.
- **Grünes Aufleuchten später:** Shot-Feld `"flash": t` bei der richtigen Option = grünes Aufleuchten + Richtig-Ton erst bei t statt am Anfang.
- **Harte Schnitte:** Shot-Feld `"sharpCuts": true` – die Kamera schwingt bei Schnitten nicht über (für alle neuen Videos setzen).
- **Effekte:** Schmerz-Symbol am rechten Fuß (Wert `pain`), Stich-Punkt (`sting`), rotes/grünes Aufleuchten, Bewegungslinien, Wasser-Platschen (`splash`), Luftblasen (beim Sinken),
  Abblenden der Szene (`fade`), Atemwolken (`breath`), Kälte-Symbol (`cold`), Spritzwasser (`spray`), Stoppuhr (`timer`),
  Sprühnebel (Desinfektionsspray), gelbes Fragezeichen über dem Kopf (Zombie `confused`),
  Strom (`src/effects/Zap.tsx`): Wert `zap` 0 … 1 an `dummy`/`kumpel`/`nachbar`/`arzt`/`zitteraal` = comichafte Zickzack-Blitze +
  Zittern (kein Rauch, keine Verbrennungen); beim nassen Handtuch laufen die Blitze am Handtuch entlang. Friert beim Einfrieren mit ein.
- **Bühnenwechsel:** Shot-Feld `"stage"` – andere Bühne für einen Abschnitt (`"stage": "wohnzimmer"`) oder Schnitt mitten
  im Abschnitt (`"stage": [{"t": 0, "stage": "badezimmer"}, {"t": 0.49, "stage": "arztpraxis"}]`, kurzes Abblenden beim Schnitt).
  Das Hintergrundgeräusch wechselt automatisch mit der Bühne. Figuren, die in einer Bühne nicht zu sehen sein sollen: `y: -30`.
- **Kategorien:** wildtiere, verkehr, alltag, wasser, erste-hilfe (Symbol Verbandskasten), feuer (Symbol Flamme), psyche (Symbol Kopf mit Herz),
  spezial (Symbol Warndreieck mit Grinsegesicht, nur Spezial-Format: spezial-wecker, spezial-nachbars-rasen, spezial-mitbewohner-joghurt, spezial-paket-nachbar, spezial-bahn-verspaetung, spezial-monstertruck, spezial-spuele, spezial-haus-weg, spezial-chef, spezial-trex-stau, spezial-waschmaschine, spezial-pirat-token, spezial-tauben, spezial-goldfisch-auto, spezial-taube-angekackt, spezial-schwarzes-loch, spezial-tuer-druecken, spezial-usb-kabel, spezial-cookies, spezial-legostein),
  (alltag u. a.: bahnsteigkante-sog) fundstuecke (Symbol Lupe, Videoreihe „Fundstücke“: fliegerbombe-garten, magnetfischen-granate, herrenloser-koffer, pistole-wald, geldkoffer-million, spritze-spielplatz)

## Stimme (ElevenLabs)

- Gewählte Stimme: **„M. Danisch – Narrator“**, Voice-ID `1KGG4Q8LqRdNII9xBurw`
  (deutsch, männlich, ruhig, für Erzählung/Doku). Vom Inhaber festgelegt.
- Library-Stimme, funktioniert per API direkt mit der Voice-ID (getestet, muss NICHT unter
  „My Voices“ hinzugefügt werden). Tarif des Inhabers: Starter (bezahlt, kommerziell erlaubt).
- Einstellungen in `voice.config.json` (Modell `eleven_v4`, stability 0.5, similarity 0.75).
  Jede Änderung dort erzeugt neue Hashes → kostet neu. Nur nach Rückfrage ändern.
- `npm run voice -- <id> --dry` zeigt vorher, was neu erzeugt würde (Zeichen = Kosten).
  `npm run voice -- <id>` erzeugt nur Fehlendes; Rest kommt aus `audio-cache/`.
- Ergebnis: `public/voice/<id>/<clip>.mp3`, `durations.json` (Längen), `alignment.json`
  (Wort-Zeitstempel für Untertitel + Schritt-Liste). Clips: situation, option1–3, countdown,
  reveal, explain1–3, outro. Gesprochen wird exakt der Text aus der Szenario-Datei.
- Pilot: 933 Zeichen ≈ 373 Credits. Kontrolle per Spracherkennung (scribe_v2): alles korrekt.
- Kreuzotter: 839 neue Zeichen = 336 Credits (countdown/reveal/outro wortgleich → aus Cache). Kontrolle: korrekt.
- Auto im See: 958 neue Zeichen = 383 Credits (countdown/reveal/outro aus Cache). Kontrolle (scribe_v2): korrekt.
- Fliegerbombe: 943 neue Zeichen (countdown/reveal/outro aus Cache), Sprechzeit 75,1 s, Video 84,0 s. Wort-Zeitstempel = Text
  (geprüft). Standbilder in review/fliegerbombe-garten/phase1/, Tonspur in review/fliegerbombe-garten/stimme/.
  Finales Video: review/final/fliegerbombe-garten.mp4 (84,0 s), Vorschau in review/vorschau/.
- Burggraben-Kälteschock: 1023 neue Zeichen (countdown/reveal/outro aus Cache), Sprechzeit 75,0 s, Video 84,0 s.
  Wort-Zeitstempel = Text (geprüft). Standbilder in review/burggraben-kaelteschock/phase1/. Finales Video: review/final/burggraben-kaelteschock.mp4 (84,0 s), vom Inhaber freigegeben.
- Zombie-Biss: 918 neue Zeichen (countdown/reveal/outro aus Cache), Sprechzeit 69,1 s, Video 78,0 s.
  Wort-Zeitstempel = Text (geprüft). Inhaber wollte direkt bis zum fertigen Video (ohne Zwischenfreigaben).
  Finales Video: review/final/zombie-biss.mp4 (78,0 s), Vorschau in review/vorschau/, vom Inhaber freigegeben.
- Weihnachtsbaum-Brand: 914 neue Zeichen (countdown/reveal aus Cache), Sprechzeit 65,9 s, Video 74,8 s. Wort-Zeitstempel = Text
  (geprüft), Kontrolle per scribe_v2 (u. a. „112“): korrekt. Erstes Video im Durchlauf-Modus. Choreografie wird mit
  `python3 scripts/weihnachtsbaum-choreo.py` aus den Wort-Zeitstempeln erzeugt. Standbilder in review/weihnachtsbaum-brand/phase1/.
  Finales Video: review/final/weihnachtsbaum-brand.mp4.
- Zitteraal-Steckdose: 931 neue Zeichen (countdown/reveal/outro aus Cache), Sprechzeit 72,3 s, Video 81,2 s. Wort-Zeitstempel = Text
  (geprüft). Zweites Video im Durchlauf-Modus; Inhaber wollte Vorschau + Standbilder überspringen. Choreografie wird mit
  `python3 scripts/zitteraal-choreo.py` aus den Wort-Zeitstempeln erzeugt. Finales Video: review/final/zitteraal-steckdose.mp4.
- Känguru-Zahn: 1056 neue Zeichen (countdown/reveal aus Cache), Sprechzeit 77,1 s, Video 86,1 s. Wort-Zeitstempel = Text (geprüft).
  Drittes Video im Durchlauf-Modus. Choreografie wird mit `python3 scripts/kaenguru-choreo.py` aus den Wort-Zeitstempeln erzeugt.
  Hook-Überschrift „Du hast mal wieder mit einem Känguru gekämpft“ (Sprechtext bleibt wortgenau „gegen ein Känguru“).
  Standbilder in review/kaenguru-zahn/phase1/. Finales Video: review/final/kaenguru-zahn.mp4.
- Spülmaschinentab: 979 neue Zeichen (countdown/reveal aus Cache), Sprechzeit 71,9 s, Video 80,8 s. Wort-Zeitstempel = Text (geprüft),
  Kontrolle scribe_v2 (Situation + Erklärung 3 mit „112“): korrekt. Viertes Video im Durchlauf-Modus. Choreografie:
  `python3 scripts/spuelmaschinentab-choreo.py`. Hook „Du hast mal wieder einen Spülmaschinentab gegessen“, Warnhinweis „Nicht nachmachen!“.
  Darstellung bewusst ohne Reinbeißen (Video beginnt mit dem angebissenen Tab in der Hand). Standbilder in review/spuelmaschinentab/phase1/.
  Finales Video: review/final/spuelmaschinentab.mp4.
- Wal-Panikattacke: 1237 neue Zeichen (countdown/reveal aus Cache, laut ElevenLabs 494 Credits), Sprechzeit 91,1 s, Video 100,1 s. Wort-Zeitstempel = Text
  (geprüft), Kontrolle scribe_v2 (Erklärung 1 + 3): korrekt. Fünftes Video im Durchlauf-Modus. Choreografie: `python3 scripts/wal-panikattacke-choreo.py`.
  Darstellung: Wal witzig/absurd, Panik respektvoll (kein Auslachen). Standbilder in review/wal-panikattacke/phase1/. Finales Video: review/final/wal-panikattacke.mp4.
  Hinweis: Der ElevenLabs-Schlüssel darf den Credit-Stand nicht abfragen (fehlende Berechtigung `user_read`) – Kosten stehen in der Ausgabe von `npm run voice`.
- Magnetfischen-Granate: 1089 neue Zeichen (countdown aus Cache), Sprechzeit 80,2 s, Video 89,1 s. Wort-Zeitstempel = Text (geprüft),
  Kontrolle scribe_v2 (Option 2 + Erklärung 2 mit „110“): korrekt. Sechstes Video im Durchlauf-Modus. Choreografie: `python3 scripts/magnetfischen-choreo.py`.
  Hook „Du hast mal wieder eine Granate geangelt“. Keine Explosion/kein Rauch: falsche Optionen frieren ein. Standbilder in review/magnetfischen-granate/phase1/.
  Finales Video: review/final/magnetfischen-granate.mp4.
- Herrenloser Koffer: 1085 neue Zeichen (countdown/reveal aus Cache, laut ElevenLabs 433 Credits), Sprechzeit 77,1 s, Video 86,0 s. Wort-Zeitstempel = Text
  (geprüft), Kontrolle scribe_v2 (Option 3 + Erklärung 3): korrekt. Erstes Video mit Durchlauf-Modus als Standard. Choreografie:
  `python3 scripts/herrenloser-koffer-choreo.py`. Keine Explosion/Bombe, falsche Optionen frieren nur ein. Standbilder in review/herrenloser-koffer/phase1/.
  Finales Video: review/final/herrenloser-koffer.mp4.
- Pistole im Wald: 1110 neue Zeichen (countdown/outro aus Cache, laut ElevenLabs 444 Credits), Sprechzeit 78,5 s, Video 87,4 s. Wort-Zeitstempel = Text
  (geprüft), Kontrolle scribe_v2 (Option 1 + Erklärung 1 mit „110“): korrekt. Choreografie: `python3 scripts/pistole-wald-choreo.py`. Kein Schuss,
  kein Mündungsfeuer, Lauf nie auf Personen/Kamera; falsche Optionen frieren nur ein. Standbilder in review/pistole-wald/phase1/.
  Finales Video: review/final/pistole-wald.mp4.
- Geldkoffer-Million: 1212 neue Zeichen (countdown/reveal aus Cache, laut ElevenLabs 485 Credits), Sprechzeit 88,2 s, Video 97,1 s. Kontrolle scribe_v2
  (Erklärung 1 + 3 + Outro mit „500“ und „30.000“): korrekt. Choreografie: `python3 scripts/geldkoffer-choreo.py`. Geld nur stilisiert, kein Gefängnis-Drama
  (Option 1: „§ 246“-Schild). Standbilder in review/geldkoffer-million/phase1/. Finales Video: review/final/geldkoffer-million.mp4.
  Kamera-Planung: `scripts/fitcam.py` (`fit(punkte, az, el, fov, bildbereich)` sucht Abstand + Blickpunkt, damit alles in einen Bildbereich passt –
  bei der richtigen Option liegt links oben die Schrittliste, also Geschehen rechts halten).
- Bahnsteigkante-Sog: 949 neue Zeichen (countdown/reveal/outro aus Cache, laut ElevenLabs 379 Credits), Sprechzeit 74,0 s, Video 82,9 s. Wort-Zeitstempel = Text
  (geprüft), Kontrolle scribe_v2 (Erklärung 1 mit „15.000 Volt“ + Option 3): korrekt. Choreografie: `python3 scripts/bahnsteigkante-choreo.py` (prüft mit
  check_safe, dass beim Einfrieren niemand im Gleis ist und der Zug noch ≥ 12 m entfernt ist – im Video ca. 32 m). Niemand fällt ins Gleis, niemand wird erfasst.
  Standbilder in review/bahnsteigkante-sog/phase1/. Finales Video: review/final/bahnsteigkante-sog.mp4.
- Spritze auf dem Spielplatz: 1180 neue Zeichen (countdown/reveal aus Cache), Sprechzeit 83,3 s, Video 92,2 s. Wort-Zeitstempel = Text (geprüft), Kontrolle scribe_v2
  (Erklärung 2 + 3): korrekt. Choreografie: `python3 scripts/spritze-spielplatz-choreo.py`. Kein Drogenkonsum/Blut, Kinder nur als bunte Kinder-Dummys;
  falsche Optionen frieren ein (Option 2 bevor die Nadel den Finger berührt). Standbilder in review/spritze-spielplatz/phase1/.
  Finales Video: review/final/spritze-spielplatz.mp4.
- Spezial Wecker: 1035 neue Zeichen (laut ElevenLabs 415 Credits), Sprechzeit 72,5 s, Video 80,1 s (Texte wortgenau, kürzer ging
  nicht; Outro mit vom Inhaber gewünschtem Zusatzsatz „Und schreib auch rein, was der Dummy als Nächstes erleben soll.“). Wort-Zeitstempel = Text (geprüft),
  Kontrolle scribe_v2 (Situation mit „8 Uhr 47“ + Outro): korrekt. Choreografie: `python3 scripts/spezial-wecker-choreo.py`. Comichaft: Wecker trifft niemanden.
  Standbilder in review/spezial-wecker/phase1/. Finales Video: review/final/spezial-wecker.mp4, vom Inhaber freigegeben.
- Spezial „Nachbars Rasen“ – Überarbeitung (vom Inhaber gewünscht): Antworten A = Fliegerbombe in seinen Garten legen und warten (KEINE
  Explosion/Auflösung, Zeitraffer-Uhr), B = nachts Laub auf seine Grünfläche werfen, C = Haus kaufen + ihn kündigen; Szenentexte ohne Wiederholung,
  Outro mit Freund markieren + folgen. 644 neue Zeichen (257 Credits), Video 65,6 s, Kontrolle scribe_v2 korrekt. Neu gerendert: review/final/spezial-nachbars-rasen.mp4, vom Inhaber freigegeben.
  Frühere Fassung: 967 neue Zeichen (387 Credits laut ElevenLabs), Sprechzeit 67,4 s, Video 75,7 s (Szene A rein visuell
  +0,8 s für die Reaktion des Nachbarn). Wort-Zeitstempel = Text (geprüft), Kontrolle scribe_v2 („A:“, „B.“, „C:“ + Abstimmung): korrekt. Choreografie:
  `python3 scripts/spezial-nachbars-rasen-choreo.py` (Kameras rechnet `scripts/fitcam_fast.py` = schnelle Variante von fitcam). Alles comichaft: kein Schaden
  für den Nachbarn, er schaut am Ende jeder Szene verdutzt (Fragezeichen). Standbilder in review/spezial-nachbars-rasen/phase1/.
  (Diese frühere Fassung ist durch die Überarbeitung ersetzt.)
- Spezial Mitbewohner-Joghurt (erstes Video im Spezial-Format): erst 1106 Zeichen (90,4 s – dem Inhaber zu lang), dann **Texte auf Wunsch des Inhabers gekürzt**
  (669 neue Zeichen, ca. 268 Credits): Sprechzeit 58,3 s, Video 66,4 s. Outro nur noch „Markier deinen Joghurt-Dieb! Was soll der Dummy als Nächstes erleben?“
  (Inhaber: nach „Schreib A, B oder C in die Kommentare“ nichts mehr wiederholen, kein „keine richtige Antwort“). Wort-Zeitstempel = Text (geprüft),
  Kontrolle scribe_v2 (Option 3 „1,29 Euro“, Szene A, Szene C „2026“): korrekt. Choreografie: `python3 scripts/mitbewohner-joghurt-choreo.py` (dauert ca. 3 min,
  Kameras werden mit `fitcam` automatisch eingepasst). Vorgabe des Inhabers für Spezial-Videos: Länge knapp über 61 s anstreben, Texte knapp halten.
  Standbilder in review/spezial-mitbewohner-joghurt/phase1/. Finales Video: review/final/spezial-mitbewohner-joghurt.mp4.
- Spezial Paket beim Nachbarn: 1008 neue Zeichen (402 Credits laut ElevenLabs, Abstimmung aus Cache), Sprechzeit 74,0 s, Video 88,0 s (Szenen rein visuell
  verlängert: A +3,6 s Nachbar zieht das Paket rein, B +1,2 s Winken, C +1,6 s Erstarren). Wort-Zeitstempel = Text (geprüft), Kontrolle scribe_v2
  (Option 3 + Szene C): korrekt. Choreografie: `python3 scripts/spezial-paket-nachbar-choreo.py`. Comichaft: Klappe wie Katzenklappe mit kleiner Säge,
  Paketbote ohne Logos in Blaugrau. Standbilder in review/spezial-paket-nachbar/phase1/. Finales Video: review/final/spezial-paket-nachbar.mp4, vom Inhaber freigegeben.
- Spezial Bahn-Verspätung: 983 neue Zeichen (394 Credits laut ElevenLabs, Abstimmung aus Cache), Sprechzeit 74,5 s, Video 83,7 s (Texte vom Inhaber
  Buchstabe für Buchstabe, daher länger als das Joghurt-Ziel). Wort-Zeitstempel = Text (geprüft), Kontrolle scribe_v2 (Situation, Szene B „25“, Szene C „8:01“):
  korrekt. Choreografie: `python3 scripts/spezial-bahn-verspaetung-choreo.py` (Schema wie Joghurt). Niemand betritt zu Fuß die Gleise (Dummy nur IN der Lok),
  keine echten Logos. Standbilder in review/spezial-bahn-verspaetung/phase1/. Finales Video: review/final/spezial-bahn-verspaetung.mp4 (83,7 s, gerendert zu Beginn der Monstertruck-Sitzung), vom Inhaber freigegeben.
- Spezial Monstertruck: 968 neue Zeichen (387 Credits laut ElevenLabs, Abstimmung aus Cache), Sprechzeit 73,2 s, Video 85,2 s (Szenen rein visuell verlängert:
  A +1,6 s Fahrer fassungslos, B +1,0 s Besucher prosten, C +1,8 s längere Verfolgungsjagd; Texte Buchstabe für Buchstabe vom Inhaber). Wort-Zeitstempel = Text
  (geprüft), Kontrolle scribe_v2 (Situation, Option 3, Szene C „Unimogs“): korrekt. Choreografie: `python3 scripts/spezial-monstertruck-choreo.py` (Schema wie
  Joghurt/Bahn). Comichaft: niemand sitzt im überfahrenen Auto/Truck, Jagd ohne Unfälle. Keine Logos (Selbstprüfung: kein Stern am Unimog). Standbilder in
  review/spezial-monstertruck/phase1/. Finales Video: review/final/spezial-monstertruck.mp4 (85,2 s), vom Inhaber freigegeben.
- Spezial Spüle: 733 neue Zeichen (293 Credits laut ElevenLabs, Abstimmung aus Cache), Sprechzeit 58,5 s, Video 65,8 s (erst 66,2 s → Pause nach
  den Clips `padAfter` 0,45 statt 0,5 s; Texte Buchstabe für Buchstabe vom Inhaber). Wort-Zeitstempel = Text (geprüft), Kontrolle scribe_v2 (Situation,
  Option 2 „Chuck Norris“, Szenen A–C, Outro): korrekt. Choreografie: `python3 scripts/spezial-spuele-choreo.py` (Schema wie Joghurt). Bühne `kueche` statt
  `wg-kueche`, weil der WG-Tisch die Spüle verdeckt. Nur der Dummy kickt (keine Figur, die einer echten Person ähnelt), keine Logos.
  Standbilder in review/spezial-spuele/phase1/. Finales Video: review/final/spezial-spuele.mp4.
  **Änderung vom Inhaber:** „Schreib A, B oder C in die Kommentare“ kam direkt zweimal (Abstimmung + Outro) → Abstimmung herausgeschnitten
  (`noVote`), Outro klingt auf 6,9 s aus (`outroMin`, Abblenden) → Video 61,3 s. Neu gerendert, Kontrolle scribe_v2: Satz nur noch einmal. **Vom Inhaber freigegeben.**
  **Für künftige Spezial-Videos beachten:** Abstimmung + Outro dürfen nicht beide „Schreib A, B oder C …“ sagen – entweder Abstimmung weglassen
  (`noVote`) oder beim Inhaber nachfragen.
- Spezial Haus weg: 714 neue Zeichen (285 Credits laut ElevenLabs, Abstimmung entfällt), Sprechzeit 58,1 s, Video 61,3 s (Szene C rein visuell +1,2 s:
  längere Monstertruck-Fahrt). Texte Buchstabe für Buchstabe vom Inhaber; Outro = sein Outro-Satz + auf seinen Wunsch „Markier jemanden, dem das auch immer
  passiert.“, „in die Kommentare“ nur einmal (`noVote`). Kontrolle scribe_v2 (alle Clips): korrekt; Zeitstempel von Szene A aus scribe neu gebaut.
  Choreografie: `python3 scripts/spezial-haus-weg-choreo.py`. Comichaft: Häuser bei C leer, Nachbarn sicher auf dem Gehweg; Klemmbausteine ohne Logo.
  Standbilder in review/spezial-haus-weg/phase1/. Finales Video: review/final/spezial-haus-weg.mp4.
- Spezial Chef: 734 neue Zeichen (294 Credits laut ElevenLabs; Outro wortgleich mit Haus weg → aus Cache, Abstimmung entfällt), Sprechzeit 64,2 s inkl.
  Outro, Video 64,6 s (`padAfter` 0,3 s, damit ≤ 66 s und nah an 1 Minute). Texte Buchstabe für Buchstabe vom Inhaber (Marke „Uno“ nur gesprochen, Karte
  ohne Logo/Schrift/Oval); Outro wie Haus weg (Kommentare nur einmal, folgen, jemanden markieren). Kontrolle scribe_v2: korrekt, Zeitstempel max. 0,14 s
  daneben. Choreografie: `python3 scripts/spezial-chef-choreo.py`. Bei A stehen Chef (hinter seinem Tisch) + Kollegen sicher an der Seite, nur Wand/Kopierer
  gehen kaputt; bei C Show-Kampf, Schläge treffen nur Handschuhe. Standbilder in review/spezial-chef/phase1/. Finales Video: review/final/spezial-chef.mp4.
- Spezial T-Rex-Stau: 788 neue Zeichen (ca. 316 Credits laut ElevenLabs), Sprechzeit 57,9 s, Video 65,7 s (`padAfter` 0,15 s, damit ≤ 66 s). Texte Buchstabe für
  Buchstabe vom Inhaber, A in der Rampen-Fassung (Ninetys getestet, nicht sauber). Abstimmung nur „Also, was machst du?“, Kommentare nur im Outro.
  Kontrolle scribe_v2 (alle Clips): korrekt. Choreografie: `python3 scripts/spezial-trex-stau-choreo.py [rampen|ninetys]`. Marke „Fortnite“ nur gesprochen/
  Kartentext, keine Spielgrafik/Logo. Standbilder in review/spezial-trex-stau/phase1/. Finales Video: review/final/spezial-trex-stau.mp4. **Vom Inhaber freigegeben.**
- Spezial Waschmaschine: 787 neue Zeichen (ca. 316 Credits laut ElevenLabs; Outro wortgleich mit T-Rex → aus Cache), Sprechzeit 64,3 s inkl. Outro.
  Texte Buchstabe für Buchstabe vom Inhaber; Abstimmung + Outro auf seinen Nachtrag hin: „in die Kommentare“ nur EINMAL (Outro wie T-Rex mit markieren + folgen).
  Weil die Texte allein schon 64,3 s dauern, ging ≤ 66 s nur ohne Abstimmungs-Teil (`noVote`, sonst über 66 s auch ohne jede Pause) → `padAfter` 0,05 s, Video 65,7 s.
  Kontrolle scribe_v2 (alle neuen Clips): korrekt. Choreografie: `python3 scripts/spezial-waschmaschine-choreo.py`. Maschine immer aus (Kinder sollen es nicht
  nachmachen), XXL-Maschine comichaft. Standbilder in review/spezial-waschmaschine/phase1/. Finales Video: review/final/spezial-waschmaschine.mp4. **Vom Inhaber freigegeben.**
- Spezial Pirat-Token: 719 neue Zeichen (ca. 287 Credits laut ElevenLabs; Abstimmung + Outro wortgleich mit T-Rex → aus Cache), Sprechzeit 62,1 s ohne Abstimmung.
  Texte Buchstabe für Buchstabe vom Inhaber; Nachtrag Inhaber: „in die Kommentare“ nur EINMAL, Outro mit markieren + folgen (wie T-Rex/Waschmaschine). Texte allein
  ca. 65 s → Abstimmungs-Teil entfällt (`noVote`), `padAfter` 0,1 s → Video 65,8 s. Kontrolle scribe_v2 (alle neuen Clips): korrekt, Zeitstempel max. 0,32 s daneben.
  Choreografie: `python3 scripts/spezial-pirat-token-choreo.py`. „Fortnite“/„Pirat-Token“ nur gesprochen; Spiel, Plakat-Münze, Laptop, Dosen selbst gestaltet, keine Logos.
  Standbilder in review/spezial-pirat-token/phase1/. Finales Video: review/final/spezial-pirat-token.mp4. **Vom Inhaber freigegeben.**
- Spezial Tauben: 902 neue Zeichen (ca. 359 Credits laut ElevenLabs; Abstimmung aus Cache), Sprechzeit 64,5 s inkl. Outro. Texte Buchstabe für Buchstabe vom
  Inhaber; Outro + angehängt „Neue Video-Ideen? Ab in die Kommentare!“ (Spezial-Regel 5, Wunsch Inhaber). Texte allein ca. 64,5 s → Abstimmungs-Teil entfällt
  (`noVote`), `padAfter` 0,05 s → Video 65,9 s (Inhaber hatte hier ausnahmsweise auch > 66 s erlaubt – nicht nötig; ab dem nächsten Video wieder Richtung 61 s).
  Kontrolle scribe_v2 (alle Clips): korrekt. Choreografie: `python3 scripts/spezial-tauben-choreo.py` (Helfer `Cast` = Figur je Bühne ein-/ausblenden; prüft mit
  `check_c`, dass bei C alle Tauben auf dem Baum sind, BEVOR der Truck losfährt: gelandet 2,4 s, Truck 2,7 s, Haus platt ab 3,4 s der Szene). Comichaft, den Tauben
  passiert nichts; A ohne echte Politiker/Regierungsgebäude (anonyme Hotline, Regierungs-Dummy mit Sonnenbrille in neutralem Büro). Standbilder in
  review/spezial-tauben/phase1/. Finales Video: review/final/spezial-tauben.mp4 (65,9 s). **Vom Inhaber freigegeben.**
- Spezial Goldfisch-Auto: 787 neue Zeichen (ca. 315 Credits laut ElevenLabs; Abstimmung + Outro wortgleich mit Tauben → aus Cache). Texte Buchstabe
  für Buchstabe vom Inhaber; Outro + „Neue Video-Ideen? Ab in die Kommentare!“ (stand schon im Tauben-Outro, gleicher Text). Texte allein 66,95 s → selbst
  ohne Abstimmung und Pausen über 66 s; **Inhaber hat ca. 70 s erlaubt** (`noVote`, `padAfter` 0,05 s → 70,2 s). Kontrolle scribe_v2 (alle neuen Clips):
  korrekt. Choreografie: `python3 scripts/spezial-goldfisch-auto-choreo.py` (Helfer `car_path`, `lane`, `track` = Kamera fährt mit dem Auto; `Cast` kann
  jetzt direkt aneinandergrenzende Einstellungen ohne Wegblenden). Comichaft: Fisch immer im vollen, angeschnallten Glas; Boxkampf = Show, beide boxen
  nur in die Luft in ihren Ecken. Standbilder in review/spezial-goldfisch-auto/phase1/. Finales Video: review/final/spezial-goldfisch-auto.mp4 (70,2 s). **Vom Inhaber freigegeben.**
- Spezial Taube angekackt: 650 neue Zeichen (ca. 260 Credits laut ElevenLabs; Abstimmung + Outro wortgleich mit Tauben/Goldfisch → aus Cache). Texte Buchstabe
  für Buchstabe vom Inhaber; Outro + angehängt „Neue Video-Ideen? Ab in die Kommentare!“ (Spezial-Regel 5, stand nicht im gelieferten Outro). Mit Pause 0,3 s
  wären es 67,2 s → `padAfter` 0,12 s → Video 65,8 s, Abstimmung „Also, was machst du?“ bleibt drin. Kontrolle scribe_v2 (alle neuen Clips): korrekt.
  Choreografie: `python3 scripts/spezial-taube-angekackt-choreo.py` (prüft mit `check_c`, dass die Tauben in C die ganze Zeit sitzen bleiben und der Stecker
  draußen ist, BEVOR die Akkus leer werden). Comichaft: Klecks = sauberer weißer Cartoon-Fleck, Tauben nur verdutzt bzw. im Energiesparmodus; Reverse-Karte
  und Posttasche ohne Logos. Standbilder in review/spezial-taube-angekackt/phase1/. Finales Video: review/final/spezial-taube-angekackt.mp4 (65,8 s). **Vom Inhaber freigegeben.**
- Spezial Schwarzes Loch: 689 neue Zeichen (ca. 276 Credits laut ElevenLabs; Abstimmung + Outro wortgleich mit Tauben/Goldfisch/Taube → aus Cache). Texte
  Buchstabe für Buchstabe vom Inhaber; Outro + angehängt „Neue Video-Ideen? Ab in die Kommentare!“ (Spezial-Regel 5, stand nicht im gelieferten Outro).
  Mit Pause 0,3 s + Zusatzzeit wären es 69,1 s → `padAfter` 0,12 s, `sceneExtra` A 0,3 s → Video 66,0 s, Abstimmung „Also, was machst du?“ bleibt drin.
  Kontrolle scribe_v2 (alle neuen Clips): korrekt. Choreografie: `python3 scripts/spezial-schwarzes-loch-choreo.py` (prüft mit `check_c`: genau 3 Trucks + 2 Bagger,
  alle über die Schanze, alle im Loch, Abstand zum Dummy ≥ 3 m). Bühne `kueche-gross` statt `kueche` (lebensgroße Fahrzeuge passen nicht in die kleine Küche).
  Comichaft: Dummy springt rein und ploppt unversehrt wieder heraus, niemand sitzt in den Fahrzeugen. Hinweis Choreo-Helfer `Cast`: Teil mit nur EINEM Zeitpunkt
  wird jetzt bis zum Ende gehalten (vorher rutschte er ans Ende → Objekt unsichtbar). Standbilder in review/spezial-schwarzes-loch/phase1/.
  Finales Video: review/final/spezial-schwarzes-loch.mp4 (66,0 s). **Vom Inhaber freigegeben.**
- Petermännchen: 953 neue Zeichen = 381 Credits (countdown/reveal/outro aus Cache). Wort-Zeitstempel = Text (geprüft);
  Hörprobe/Vorschau vom Inhaber nicht gewünscht. Finales Video: review/final/petermaennchen-stich.mp4 (83,1 s).
- Spezial Tür drücken (Durchlauf-Modus): 584 neue Zeichen (233 Credits laut ElevenLabs; Abstimmung + Outro aus Cache), Texte Buchstabe für Buchstabe vom
  Inhaber; Outro + angehängt „Neue Video-Ideen? Ab in die Kommentare!“ (Spezial-Regel 5). Video 62,4 s (`padAfter` 0,3 s, `sceneExtra` A 0,4 s, Karte A min.
  5,4 s für Ankleben + In-Deckung-Rennen). Kontrolle scribe_v2 (alle neuen Clips): korrekt. Choreografie: `python3 scripts/spezial-tuer-druecken-choreo.py`
  (prüft mit `check_a`: Dummy beim Knall hinter der Säule, 4,2 m weg, steht frühestens 1,4 s nach dem Knall auf; Knall-Kamera sieht die Tür an der Säule vorbei).
  A: Knallfrosch wird in der Karte angeklebt, der Knall kommt mit „Ein lauter Knall“; Tür fliegt vom Dummy weg in den Hof. Standbilder in
  review/spezial-tuer-druecken/phase1/. Finales Video: review/final/spezial-tuer-druecken.mp4 (62,4 s). **Vom Inhaber freigegeben.**
- Spezial USB-Kabel (Durchlauf-Modus): 676 neue Zeichen (ca. 270 Credits laut ElevenLabs; Outro aus Cache), Texte Buchstabe für Buchstabe vom Inhaber;
  Outro + angehängt „Neue Video-Ideen? Ab in die Kommentare!“ (Spezial-Regel 5). Texte allein 60,6 s → mit Abstimmungsteil 70,4 s, daher `noVote` (wie
  Waschmaschine/Pirat-Token), `padAfter` 0,3 s, `sceneExtra` C 0,9 s (Landung in der Tonne) → Video 64,8 s. Kartentext A/B/C wiederholt sich im Szenentext
  (vom Inhaber so geliefert, wie bei Tür drücken) – im Bild keine Dopplung (Karte = Vorbereitung, Szene = Aktion). Kontrolle scribe_v2 (alle neuen Clips): korrekt.
  Choreografie: `python3 scripts/spezial-usb-kabel-choreo.py` (prüft `check_a`: Hammerkopf trifft das Steckerende entlang der Achse, nicht im Tisch; `check_c`:
  Flugbahn frei durchs Fenster, über die Lampe, Landung rechtzeitig). Bühnenwechsel in C zur Außenansicht. Standbilder in review/spezial-usb-kabel/phase1/.
  Finales Video: review/final/spezial-usb-kabel.mp4 (64,8 s).
- Spezial Cookies (Durchlauf-Modus): 615 neue Zeichen (246 Credits laut ElevenLabs; Abstimmung + Outro aus Cache), Texte Buchstabe für Buchstabe vom Inhaber;
  Outro + angehängt „Neue Video-Ideen? Ab in die Kommentare!“ (Spezial-Regel 5). Video 62,8 s MIT Abstimmung „Also, was machst du?“ (`padAfter` 0,3 s, kein
  `sceneExtra`). Kontrolle scribe_v2 (alle neuen Clips): korrekt. Choreografie: `python3 scripts/spezial-cookies-choreo.py` (prüft `check_a`: Handy spätestens
  kurz nach „Ohne dich“ an der Tür; `check_c`: Agenten frei auf dem Rasen, Wolke rechtzeitig). Bühnenwechsel in C zur Außenansicht. Standbilder in
  review/spezial-cookies/phase1/. Finales Video: review/final/spezial-cookies.mp4 (62,8 s).
- Spezial Müll-Flüssigkeit (Durchlauf-Modus): 723 neue Zeichen (ca. 288 Credits laut ElevenLabs; Abstimmung + Outro aus Cache), Texte Buchstabe für Buchstabe
  vom Inhaber; Outro + angehängt „Neue Video-Ideen? Ab in die Kommentare!“ (Spezial-Regel 5, stand nicht im gelieferten Outro). Mit Abstimmung wären es 68,3 s →
  Pausen gekürzt: `padAfter` 0,05 s + neuer Szenario-Wert `sceneLead` 0,3 s (Vorlauf vor den Szenen-Sätzen statt 0,6 s, `src/data/timeline.ts`) → 66,0 s MIT
  Abstimmung. Kontrolle scribe_v2 (alle neuen Clips): korrekt. Choreografie: `python3 scripts/spezial-muell-fluessigkeit-choreo.py` (prüft `check_a`: Kick
  zeigt zum Nachbarhaus, Klecks ≥ 1,3 m neben der Nachbartür; `check_c`: Greifer trifft den Sack, Wand bricht erst nach dem Schnitt ins leere Wohnzimmer;
  `check_cams`: keine Kamera in Hecke/Haus/unter dem Boden). Standbilder in review/spezial-muell-fluessigkeit/phase1/.
  Finales Video: review/final/spezial-muell-fluessigkeit.mp4 (66,0 s).
- Spezial Handy im Gesicht (Durchlauf-Modus): 663 neue Zeichen (ca. 265 Credits laut ElevenLabs; Abstimmung + Outro aus Cache), Texte Buchstabe für Buchstabe
  vom Inhaber; Outro + angehängt „Neue Video-Ideen? Ab in die Kommentare!“ (Spezial-Regel 5, stand nicht im gelieferten Outro). Mit normalen Pausen 69,5 s →
  `padAfter` 0,05 s, `sceneLead` 0,3 s + neuer Szenario-Wert `voteLen` 5,0 s (Abstimmungs-Teil statt 5,6 s, Countdown bleibt 5 s; `src/data/timeline.ts`) →
  65,9 s MIT Abstimmung. Kontrolle scribe_v2: alles korrekt, nur das Kunstwort „dummyt“ (Option B) erkennt scribe als „dumm liegt“. Choreografie:
  `python3 scripts/spezial-handy-gesicht-choreo.py` (prüft `check_a`: Flug geht durch die Fensteröffnung + endet ≥ 14 m draußen im Himmel auf der Blicklinie der
  Warte-Kamera; `check_b`: Rumpf liegt auf dem Riesenhandy, Aufprall bei „voll drauf“; `check_c`: Feder-Flug bleibt über dem Bett, landet auf dem Kissen).
  Standbilder in review/spezial-handy-gesicht/phase1/. Finales Video: review/final/spezial-handy-gesicht.mp4 (65,9 s).
- Spezial Legostein (Durchlauf-Modus): 691 neue Zeichen (ca. 276 Credits laut ElevenLabs; Abstimmung + Outro aus Cache), Texte Buchstabe für Buchstabe vom Inhaber;
  Outro + angehängt „Neue Video-Ideen? Ab in die Kommentare!“ (Spezial-Regel 5, stand nicht im gelieferten Outro). `padAfter` 0,05 s, `sceneLead` 0,3 s, `voteLen` 5,0 s
  → 65,3 s MIT Abstimmung. Kontrolle scribe_v2 (alle neuen Clips): korrekt. Choreografie: `python3 scripts/spezial-legostein-choreo.py` (prüft `check_a`: Scheren-
  spitze ≥ 0,5 m vor dem Bein, schnappt nur in der Luft; `check_b`: Auskippen fertig vor „Verteilt“; `check_c`: Start auf der Sofa-Armlehne, Füße während der Fahrt
  über dem Absperrband, Ende vor dem Fernseher). Neu: mitfahrende Kamera (`track_c`) bei der Seilrutsche. **Wunsch Inhaber (ab diesem Video): Karten verraten die
  Szene nicht** – Kartenbild zeigt nur die Ausgangslage (A: hält den Fuß, B: trägt Kiste herein, C: zeigt auf den Stein), erst die Szene zeigt die Lösung; Texte
  sollen die Antwort nicht 1 : 1 wiederholen (kurze Antworten oder Synonyme). Standbilder in review/spezial-legostein/phase1/.
  Finales Video: review/final/spezial-legostein.mp4.
- Spezial Nachbar brennt (Durchlauf-Modus): 645 neue Zeichen (ca. 258 Credits laut ElevenLabs; Abstimmung + Outro aus Cache), Texte Buchstabe für Buchstabe
  vom Inhaber; Outro + angehängt „Neue Video-Ideen? Ab in die Kommentare!“ (Spezial-Regel 5, stand nicht im gelieferten Outro). Normale Pausen (`padAfter` 0,3 s,
  `sceneLead` 0,6 s, Abstimmung 5,6 s) → 64,3 s MIT Abstimmung. Kontrolle scribe_v2 (alle neuen Clips): korrekt. Choreografie:
  `python3 scripts/spezial-nachbar-brennt-choreo.py` (prüft `check_b`: Marshmallow-Spitze über den Zaun, vor der Fassade; `check_c`: die anderen Häuser
  brennen erst ab dem Schnitt zur Totale – wie es dazu kam, wird nicht gezeigt; `check_cams`). Bühnenwechsel in A zum Übungsplatz und zurück. Karten extrem
  kurz (Wunsch Inhaber), Kartenbild nur Ausgangslage. Standbilder in review/spezial-nachbar-brennt/phase1/. Finales Video: review/final/spezial-nachbar-brennt.mp4 (64,3 s). **Vom Inhaber freigegeben.**
- Cloud-Hinweis: Node braucht `--use-env-proxy` (steht schon in den npm-Befehlen).

## Soundeffekte (ElevenLabs)

- Liste in `sfx.config.json`, erzeugen mit `npm run sfx` (mit Cache, `--dry` möglich),
  Ergebnis in `public/sfx/<id>.mp3`. Für alle Videos gemeinsam.
- Automatisch im Video (src/AudioLayer.tsx, Lautstärken in `VOLUME`): Wald-Atmo (Bühne),
  Whoosh bei jedem Schnitt, Pop pro Karte, Ticks + Spannung im Countdown, Richtig-Ton bei
  Auflösung/richtiger Option, Falsch-Ton bei falschen Optionen.
- Weitere Effekte: `schlange-zischen`, `schlange-biss`, `handy-waehlen` (Kreuzotter-Video);
  `see-atmo` (Bühne Seeufer, Schleife), `auto-platschen`, `blubbern`, `unterwasser-atmo`, `fensterheber`,
  `gurt-klick`, `tuer-druecken`, `schwimmen` (Auto-im-See-Video);
  `meer-atmo` (Bühne Meeresstrand, Schleife), `waten`, `stich`, `dampf` (Petermännchen-Video);
  `graben`, `spaten-klonk`, `erde-schieben`, `schubkarre` (Fliegerbombe-Video; Garten nutzt `wald-atmo`);
  `winter-atmo` (Bühne Burg, Schleife), `zugbruecke`, `sturz-platschen`, `hektisch-planschen` (Burggraben-Video);
  `nacht-atmo` (Bühne Friedhof, Schleife), `uhr-ticken` (Bühne Wohnzimmer, Schleife), `zombie-stoehnen`, `zombie-biss`,
  `pflaster`, `kalender-blaettern`, `wasserhahn`, `spruehen` (Zombie-Biss-Video);
  `feuer-knistern` (Bühne Weihnachtszimmer, Schleife), `feuer-auflodern`, `tuer-zu`, `sirene`, `geschenk-rascheln`,
  `eimer-schwappen` (Weihnachtsbaum-Brand-Video);
  `strom-knistern`, `sicherung-klick`, `handtuch-klatsch`, `aal-schmollen` (Zitteraal-Video; Küche nutzt `uhr-ticken`);
  `outback-atmo` (Bühne Outback, Schleife), `boxglocke`, `boxschlag`, `zahn-ping` (Känguru-Zahn-Video);
  `herzschlag`, `wal-schnaufen`, `wal-ruf`, `plopp`, `schrumpfen`, `aufzug-summen` (Bühne Aufzug, Schleife), `aufzug-ding`, `bahn-atmo` (Bühne Bahn, Schleife) (Wal-Panikattacke);
  `magnet-platsch`, `seil-ziehen`, `kopfsteinpflaster` (Magnetfischen-Granate; Kanal nutzt `see-atmo`);
  `bahnhof-atmo` (Bühne Bahnhof, Schleife), `koffer-rollen`, `schnallen-klick`, `absperrband` (Herrenloser Koffer);
  `laub-rascheln`, `hund-bellen` (Pistole im Wald); Geldkoffer nutzt nur vorhandene Effekte;
  `durchsage-gong`, `zug-naht`, `zug-durchfahrt`, `wind-sog` (Bahnsteigkante-Sog; Bühne `bahnsteig` nutzt `bahnhof-atmo`);
  `wecker-klingeln`, `hammer-schlag`, `zahnraeder-klirren`, `kissen-plumps`, `stift-kritzeln`, `konfetti-knall`, `handy-klingeln` (Wecker-Spezial).
  `tuerklingel`, `schere-schnipp`, `briefkasten`, `schleichen` (Comic-Zehenspitzen), `rasen-zauber` (Glitzer-Verwandlung) (Spezial Nachbars Rasen;
  Bühne `nachbargarten` nutzt `wald-atmo`, `nachbargarten-nacht` nutzt `nacht-atmo`; wiederverwendet: `spruehen`, `plopp`, `hund-bellen`).
  `kuehlschrank-auf`, `knopf-druecken`, `puff` (comichaft, kein Knall), `stift-kritzeln` (geteilt mit Wecker), `tastatur`, `papier-schieben`, `muenzen`, `stempel` (Mitbewohner-Joghurt).
  `treppenhaus-atmo` (Bühne Treppenhaus, Schleife), `saegen`, `paket-abstellen`, `brief-reissen`, `schritte-treppe`, `tuer-knarren` (Paket beim Nachbarn;
  wiederverwendet: `tuerklingel`, `plopp`, `geschenk-rascheln`, `kalender-blaettern`, `schleichen`, `tuer-zu`, `papier-schieben`).
  `lok-hupe`, `lok-fahrt`, `bremse`, `bagger-motor`, `auto-hupen`, `laptop-auf`, `videocall-ding`, `kaffee-schluerfen` (Bahn-Verspätung; Bühnen `bahnstrecke`/
  `landstrasse` nutzen `wald-atmo`, `bahnsteig-verspaetung` `bahnhof-atmo`; wiederverwendet: `durchsage-gong`, `plopp`, `kalender-blaettern`).
  `monstertruck-motor`, `blech-knautschen` (comichaft, keine Explosion), `museum-atmo` (Bühne Museum, Schleife), `staunen`, `glaeser-klirren`, `bild-aufhaengen`,
  `matsch-spritzen` (Monstertruck; wiederverwendet: `sirene` (Polizei), `handy-waehlen`, `plopp`; `wohnstrasse`/`acker` nutzen `wald-atmo`).
  `glitsch`, `schmatzen`, `kick-whoosh`, `teller-klirren`, `ausspucken`, `reste-platsch`, `schrubben`, `zeitraffer` (Spezial Spüle; wiederverwendet: `schleichen`).
  `klemmstein-klick` (helles Plastik-Klick, +10 dB, jeder aufgesetzte Stein; im Zeitraffer höchstens alle 0,075 s), `haus-knautschen` (comichaft), `himmel-chor`,
  `leere-wind` (Spezial Haus weg; wiederverwendet: `zeitraffer`, `tuer-knarren`, `staunen`, `monstertruck-motor`, `geschenk-rascheln`).
  `buero-atmo` (Großraumbüro, Schleife), `wand-krachen`, `kopierer-rutschen`, `wirbel`, `karte-klatsch`, `papierstapel`, `kaffee-eingiessen`, `kaenguru-hops`
  (Spezial Chef; wiederverwendet: `bagger-motor`, `boxglocke`, `boxschlag`, `kaffee-schluerfen`, `tuer-knarren`, `staunen`, `whoosh`, `tastatur`, `kalender-blaettern`).
  `autobahn-atmo` (Schleife), `bau-klack` (+4 dB), `auto-motor`, `auto-landung`, `t-rex-gaehnen`, `t-rex-stampfen`, `raptor-kreischen`, `urknall`, `weltraum-atmo` (Schleife)
  (Spezial T-Rex-Stau; wiederverwendet: `auto-hupen`, `plopp`, `knopf-druecken`, `staunen`, `laub-rascheln`).
  `keller-atmo` (Waschkeller, Schleife), `trommel-atmo` (Riesen-Trommel, Schleife), `glas-klopfen`, `tuer-klick`, `socken-stapfen` (Spezial Waschmaschine;
  wiederverwendet: `whoosh`, `staunen`, `himmel-chor`, `plopp`, `kissen-plumps`, `dampf`, `tuer-knarren`).
  `gaming-atmo` (Gaming-Zimmer, Schleife: Laptop-Lüfter), `truhe-auf`, `zaehler-rattern`, `laptop-zuklappen`, `gold-fanfare` (Spezial Pirat-Token;
  wiederverwendet: `tastatur`, `dampf`, `laptop-auf`, `papier-schieben`, `geschenk-rascheln`, `himmel-chor`).
  `tauben-gurren`, `fluegelschlag` (Schwarm hebt ab), `warteschleife` (Telefon-Wartemusik), `klick`, `piep`, `laden` (Spezial Tauben; wiederverwendet:
  `handy-waehlen`, `kuehlschrank-auf`, `papier-schieben`, `stempel`, `kaffee-schluerfen`, `monstertruck-motor`, `haus-knautschen`; Dachboden nutzt `uhr-ticken`).
  `aquarium-atmo` (Bühne Aquarium innen, Schleife), `blinker`, `futter-streuen`, `fisch-schnappen`, `schluessel-klimpern`, `handschuhe-anziehen` (Spezial
  Goldfisch; wiederverwendet: `auto-motor`, `blubbern`, `eimer-schwappen`, `bagger-motor`, `boxglocke`, `staunen`; neue Bühnen draußen nutzen `wald-atmo`).
  `klecks-platsch` (kleiner Cartoon-Platsch), `stecker-ziehen` (Comic-Stecker mit Saug-Plopp + Boing), `akku-leer` (Geräte schalten mit fallenden Piepsern ab)
  (Spezial Taube angekackt; wiederverwendet: `tauben-gurren`, `fluegelschlag`, `karte-klatsch`, `plopp`, `himmel-chor`, `whoosh`, `stift-kritzeln`, `stempel`,
  `papier-schieben`, `laden`, `socken-stapfen`).
  `loch-oeffnen` (Cartoon-Portal öffnet sich), `loch-summen` (wirbelndes Summen, 6 s), `einsaugen` (Cartoon-Schlürfen + Plopp) (Spezial Schwarzes Loch;
  wiederverwendet: `teller-klirren`, `plopp`, `stift-kritzeln`, `whoosh`, `himmel-chor`, `rasen-zauber`, `monstertruck-motor`, `bagger-motor`, `wand-krachen`).
  `tuer-ruetteln` (verschlossene Tür rütteln), `zuendschnur` (Zündschnur zischt), `cartoon-bumm` (Comic-Knall mit Rauch-Puff), `akkuschrauber`, `schiebetuer`,
  `teppich-rollen` (Spezial Tür drücken; wiederverwendet: `klick`, `schritte-rennen`, `konfetti-knall`, `himmel-chor`, `paket-abstellen`, `plopp`, `gold-fanfare`,
  `tuer-knarren`; Bühne nutzt `treppenhaus-atmo`).
  `usb-stoss` (Stecker stößt an, passt nicht), `gummi-bonk` (Cartoon-Gummihammer), `laptop-knacken` (Scharnier knackt falschrum) (Spezial USB-Kabel;
  wiederverwendet: `plopp`, `klick`, `rasen-zauber`, `whoosh`, `strom-knistern`, `konfetti-knall`, `gold-fanfare`, `stecker-ziehen`, `gurt-klick`, `himmel-chor`,
  `dampf`, `kissen-plumps`).
  `handy-trippeln` (Comic-Trippelfüße), `schuessel-abstellen`, `milch-plopp`, `tauziehen`, `rauferei` (Comic-Raufwolke) (Spezial Cookies; wiederverwendet:
  `klick`, `plopp`, `rasen-zauber`, `whoosh`, `leere-wind`, `handy-klingeln`, `himmel-chor`, `schleichen`, `puff`).
  `muellsack-reissen`, `schleim-tropfen`, `sack-klatsch`, `schnuppern`, `schluck`, `muskel-pump`, `muellwagen-motor`, `hydraulik`, `moebel-rutschen`
  (Spezial Müll-Flüssigkeit; wiederverwendet: `glitsch`, `kick-whoosh`, `reste-platsch`, `whoosh`, `plopp`, `rasen-zauber`, `gold-fanfare`, `himmel-chor`,
  `kissen-plumps`, `auto-hupen`, `wand-krachen`).
  `handy-klatsch` (Handy klatscht comichaft aufs Gesicht), `hammer-wirbel`, `funkeln` (Stern-Ping am Himmel), `reverse-zauber`, `wischen`, `app-weg`, `feder`,
  `handy-schnarchen` (Spezial Handy im Gesicht; wiederverwendet: `whoosh`, `kick-whoosh`, `leere-wind`, `plopp`, `kissen-plumps`, `himmel-chor`; Bühne nutzt `nacht-atmo`).
  `stein-pieks` (Plastik-Klick + Comic-Schmerz-Zing), `katapult-sprung` (Feder-Boing + Lotusflöte), `seil-wickeln`, `schere-schnapp` (Spielzeug-Schere), `steine-schuetten`,
  `seilrutsche` (Laufkatze am Stahlseil), `zen-gong` (Klangschale) (Spezial Legostein; wiederverwendet: `kissen-plumps`, `plopp`, `himmel-chor`, `paket-abstellen`,
  `klemmstein-klick`, `absperrband`, `whoosh`, `klick`; Bühne nutzt `uhr-ticken`).
  `brand-prasseln` (Cartoon-Hausbrand, 4 s), `trillerpfeife`, `schlauch-rollen`, `kasse-kling` (Spezial Nachbar brennt; wiederverwendet: `feuer-auflodern`,
  `tick`, `plopp`, `zeitraffer`, `schritte-rennen`, `leere-wind`, `puff`, `geschenk-rascheln`, `staunen`, `handy-waehlen`, `warteschleife`, `gold-fanfare`).
  `gainDb` in `sfx.config.json` macht einen Effekt beim Kopieren lauter (kostenlos, braucht ffmpeg).
- Tonspur zum Anhören: `npx remotion render <id> review/<id>/stimme/<id>-tonspur.mp3 --codec=mp3`
- Szenario-spezifisch: `"sfx": [{ "t": 0.6, "id": "baer-brummen", "volume": 0.5 }]` in einem
  Shot bzw. einer Choreografie.

## Datengesteuerte Vorlage

Jedes Video = **eine Datei** in `/scenarios` (JSON). Neue Videos = nur neue Datei, kein neuer Code.
Inhalt: ID, Kategorie, Bühne, Situationstext, drei Optionen (Kartentext + Sprechtext +
Dummy-Aktion), Nummer der richtigen Option, Erklärtexte, Quellen (Name + Link),
Beschreibung und angepinnter Kommentar.

### Aufbau einer Szenario-Datei

| Feld | Bedeutung |
|------|-----------|
| `id` | Name des Videos (nur a–z, 0–9, `-`) |
| `format` | optional: `quiz` (Standard) oder `spezial` (Sonderformat, siehe oben) |
| `category` | z. B. `wildtiere`, `verkehr` (Symbol + Name in `src/ui/icons.tsx`) |
| `stage` | Bühne, z. B. `wald` (`src/stage/`) |
| `situation.speech` | Sprechtext Einstieg (auch Untertitel) |
| `options[]` | genau 3: `card` (Kartentext), `speech` (Sprechtext), `dummyAction` (Beschreibung), `explanation` (Erklärtext), `choreography` (Bewegungen + Kamera der Erklärszene) |
| `options[].steps` | optional: Kurzschritte zum Einblenden, `{text, cue}` – `cue` ist die Stelle im Erklärtext, bei der der Schritt erscheint (synchron zur Sprache) |
| `correctOption` | 1, 2 oder 3 (nicht bei Spezial) |
| `options[].sceneExtra` | nur Spezial: Szene um so viele Sekunden rein visuell verlängern |
| `sceneLead` | nur Spezial: Vorlauf (s) vor den Szenen-Sätzen explain1–3 (Standard 0,6) – kürzer, wenn das Video sonst über 66 s käme |
| `voteLen` | nur Spezial: Länge des Abstimmungs-Teils in s (Standard 5,6, mindestens 5) – kürzer, wenn das Video sonst über 66 s käme |
| `countdown` / `reveal` / `outro` | `speech` (gesprochen) + `screen` (eingeblendet) |
| `sourceLine` | Quellenzeile im Video |
| `sources[]` | Name + Link für die Beschreibung |
| `publishing` | `description` (komplette Beschreibung inkl. Quellen + Hashtags), `pinnedComment` – vom Inhaber geliefert, wortgenau |
| `shots` | Kamera + Figuren für situation, options, countdown, reveal, outro |

**Choreografie** („Shot“): `camera` und `actors` sind Listen von Zeitpunkten `t` (0 = Anfang,
1 = Ende des Abschnitts – dehnt sich automatisch mit der Audiolänge).
- Figur: `{ "t", "x", "z", "y"?, "face"?, "motion" }` – Meter; `face` in Grad
  (0 = Richtung −z/zum Bären, 90 = rechts, 180 = zur Kamera). Bewegungen:
  `stand, walk, run, climb, backstep, sidestep, stumble, calm, wave, flinch, hurt, suck, tourniquet,
  sitdown, sit, phone` (Dummy), `stand, alert, sniff, walk, run, climb` (Bär),
  `coil, slither, strike` (Kreuzotter, Figurname `snake`). `climb` klebt automatisch am Kletterbaum.
  Dummy: `"bite": true` zeigt ab diesem Zeitpunkt zwei kleine Bisspunkte an der rechten Wade (kein Blut).
  `suck`, `tourniquet`, `sit`, `phone` sind Sitz-Haltungen; `sitdown` geht von Stehen zu Sitzen (ca. 1,2 s).
  `strike`: Kopf schnellt ca. 0,35–0,55 s nach Beginn vor (Reichweite ca. 0,6 m in Blickrichtung).
- Strand-Bewegungen Dummy: `wade, stepflinch, hop, holdfoot, ice, tweeze, testtemp, footbath, struggle`.
  `stepflinch`: rechter Fuß setzt ca. 0,35 s nach Beginn ca. 0,3 m vor der Hüfte auf, dann Zusammenzucken.
  Sitz-Bewegungen (`holdfoot, ice, tweeze, testtemp, footbath`): Schüssel steht 0,32 m vor der Hüfte
  (bei face 0 also z − 0.32). Wechsel zwischen diesen Bewegungen werden automatisch weich überblendet (0,45 s).
  `"sting": true` = kleiner roter Punkt am rechten Fuß (gilt weiter). `"pain"`: 0 = aus, 1 = Schmerz-Symbol am Fuß,
  bis 2 = breitet sich übers Bein aus (weicher Übergang zwischen Zeitpunkten, gilt weiter).
- Petermännchen (Figurname `petermaennchen`, ca. 0,48 m): `buried` (nur Augen schauen aus dem Sand),
  `finup` (schwarze Rückenflosse mit Stacheln aufstellen), `swimaway` (aus dem Sand, davonschwimmen; Weg über Zeitpunkte).
- Schüssel (`schuessel`): `steam` = dampft. Thermometer-Schild (`thermometer`): `show` = springt auf, sonst unsichtbar;
  schaut immer zur Kamera, Breite 0,5 m, `y` = Höhe über dem Boden.
- Auto (Figurname `car`): `park, drive, roll, float, sink`. Zusatzwerte je Zeitpunkt (gehen weich über und gelten
  weiter, bis sie sich ändern): `tilt` (Grad, + = Nase nach unten), `window` (0 zu … 1 offen), `door` (0 … 1),
  `water` (Wasserstand im Innenraum in m; ca. 1,25 = bis zum Dach), `pressure` (Druckpfeile 0 … 1).
  Linkslenker, Fahrerseite = links in Fahrtrichtung. Auto mit `face 0` (Front zum See): Fahrerseite zeigt nach −x.
- Dummy im Auto: `"attach": "car"` → x/y/z/face gelten im Auto. Fahrersitz: `x 0.3, z −0.2, y 0`
  (face 0 = nach vorne, 90 = zur Fahrertür). Bewegungen dort: `buckled, unbuckle, button, pushdoor, wait`
  (mit Gurt außer button), `climbout` (über mehrere Zeitpunkte zum Fenster hinaus). Wechsel von „im Auto“ zu
  „frei“ (z. B. `swim`) wird automatisch weich überblendet. `swim`: y ≈ −0.3 (Körper flach an der Oberfläche).
- Neue Bewegungen laufen über mehrere Zeitpunkte durch (Zeit startet nicht neu, solange die gleiche Bewegung folgt).
- Effekt `splash`: `[{t:0, motion:"park"}, {t:0.27, motion:"splash"}]` – spritzt ab t = 0.27 (ca. 1,6 s).
- Abblenden: `"fade": [tStart, tEnde, Stärke]` in einem Shot (z. B. `[0.84, 0.97, 0.9]`), Texte bleiben sichtbar.
- Garten-Bewegungen Dummy: `dig, hithard, stiff, uncover, lift, carry, lower, push, retreat, mark, warn, call`.
  `hithard`: Spaten trifft bei ca. 0,4 s, Rückprall, ab ca. 1,6 s erstarrt (= `stiff`). `uncover`: hinknien (1 s),
  dann Erde wegschieben. `lift`: Hocke bis 0,8 s, greift bis 1,2 s, hebt hoch bis 2,2 s (Bombe mit
  `"attach": "dummy"` passend dazu: bei 1,2 s `x 0, y −0.05, z 0.5`, bei 2,2 s `x 0, y 0.95, z 0.4`, face −90).
  `lower`: legt in ca. 0,9 s nach vorn ab (Bombe dann `"attach": "schubkarre"`, `x 0, y 0.48, z −0.15, face 90`).
  `push`: Schubkarre steht 1,15 m vor dem Dummy in Blickrichtung; Karre bekommt ebenfalls `push` (rollt, Rad dreht).
  `mark` + Warnstab `plant` am selben Zeitpunkt starten: Stab 0,44 m vor dem Dummy, wird 0,3–0,9 s in die Erde
  gedrückt. Warnstab in der rechten Hand (z. B. bei `retreat`): `"attach": "dummy", x −0.3, y 0.08, z 0.22`.
  Warnstab `show` = steckt in der Erde. Spaten `park` = liegt, `stand` = steckt in der Erde.
  Fliegerbombe: `buriedbomb` = mit Erdkrümeln, `park` = sauber; `tilt` (Grad, + = Spitze nach unten). Länge 1,15 m.
- Garten-Koordinaten (`src/stage/Garden.tsx`): Beet x −1.8 … 2.6, z −2.6 … 1.4 (links Gemüsereihen), Grabstelle
  (0.3, −0.5); Bombe dort halb in der Erde: `x 0.3, z −0.5, y −0.1, face 90, tilt 14`. Zaun hinten z = −7
  (Nachbar am Zaun: (1.6, −7.7), face 180), Nachbarhaus (3.5, −16), Gartenhaus (−6, −4.4), Apfelbaum (6.2, −3.5),
  eigenes Haus ab z ≈ 16. Kamera für Optionen/Countdown: weit oben hinter dem Zaun, z. B. `[2.6, 7.6, −13]` mit
  Blick `[0.3, −1.15, 0]` (Dummy + Bombe zwischen Überschrift und Karten).
- Burg-Bewegungen Dummy: `cross, slip, gasp, crawl, tug, backfloat, backswim, edgehold, edgewave`.
  Im Wasser gilt y relativ zur Wasseroberfläche: aufrecht (`gasp, tug, edgehold, edgewave`) ca. −1.4 … −1.8,
  Bauchlage `crawl` ca. −0.3 (−0.75 … −0.9 = geht kurz unter), Rückenlage (`backfloat, backswim`) −0.15.
  `backfloat` legt sich in 1,2 s aus dem Aufrecht-Treten zurück (y gleichzeitig von −1.55 auf −0.15 ziehen);
  in Rückenlage zeigt der Kopf ENTGEGEN der Blickrichtung `face` (face 0 → Kopf Richtung +z). `edgehold/edgewave`
  richten sich in 1 s aus der Rückenlage auf; am Ufer: `x 3.1, z 2.62, y −1.55, face 180`.
  `slip`: Fuß rutscht 0–0,35 s weg, danach Fallen mit rudernden Armen (Fallweg über Zeitpunkte, z. B. aus der Brücke heraus).
  Werte (weich, gelten weiter): `jacket`, `pants` (0/1), `breath` (Atemzüge/s, z. B. 1.7 = hektisch, 0.35 = ruhig),
  `cold` (Kälte-Symbol 0 … 2), `spray` (Spritzwasser 0 … 1, bei `crawl` vor dem Körper).
- Zugbrücke (`zugbruecke`): `{x 0, z −3, y 1.0, face 180, motion "park", tilt 0}` = unten, `tilt 84` = oben.
  Dummy darauf mit `"attach": "zugbruecke"` (z = Abstand vom Tor 0 … 6.4, x seitlich ±1.2, face 180 = Richtung Tor).
- Shot-Feld `"timer": [tStart, tEnde, Sekunden]` = Stoppuhr oben rechts (Zeitraffer 0:00 → Sekunden, dann grün, blendet aus).
- Burg-Koordinaten (`src/stage/Castle.tsx`): Graben-Wasser y = 0 zwischen z −3 (Burgmauer/Tor) und z +3 (Ufermauer,
  Oberkante 0.45), Ufer steigt bis y 1.0 (ab z ≈ 5), Brückenkopf |x| < 1.5, z 3.4 … 5. Sturzstelle im Video (2.1, 0.6).
  Kamera für Optionen/Countdown: `[4.4, 3.0, 10]` mit Blick `[1.8, −1.5, −2]` (Dummy im Wasser zwischen Überschrift und Karten).
- Kamera: `{ "t", "pos": [x,y,z], "look": [x,y,z] | "dummy" | "bear" | "car" | "dummy+bear", "fov"? }`
  (`fov` z. B. 52 in engen Räumen wie dem Badezimmer). Harter Kameraschnitt = zwei Zeitpunkte direkt hintereinander (t 0.748 / 0.752).
- Erste-Hilfe-Bewegungen Dummy: `armflinch, armhold, armlook, applyplaster, couchsit, chairsit, couchwait, showpass,
  chairnod, rinse, disinfect, compress`. Bissstelle = linker Unterarm, Oberseite. `armflinch`: Arm zurückreißen (0–0,15 s),
  ab ca. 0,85 s Unterarm halten. `applyplaster`: Pflaster bei 0,85 s drauf (Wert `plaster` dort von 0 auf 1), ab 1,5 s Arm sinken.
  `disinfect`: Sprühstöße bei 0,5 / 1,15 / 1,8 s. `compress`: Kompresse liegt bei 0,9 s (`dressing` 0.5), Binde fertig bei 2,4 s (`dressing` 1).
  Sitzen (`couchsit/chairsit/couchwait/showpass/chairnod`): Sitzhöhe 0,45 m, Hüfte über der Sitzmitte.
- Zombie (`zombie`): `chomp` – Mund schnappt bei ca. 0,45 s zu, ca. 0,54 m vor der Figur auf 1,36 m Höhe (passt zum
  Dummy in `calm`, Zombie ca. 1,05 m entfernt, Blick auf den linken Unterarm). `confused`: mit Weg = verwirrt davonschlurfen.
- Friedhof-Koordinaten (`src/stage/Graveyard.tsx`): Kiesweg bei x = 0 entlang z, Gräberreihen ab |x| ≈ 2,4,
  Zombie-Grab (2.7, −1.6) mit aufgewühlter Erde davor, Laternen (−1.5, −6), (−1.6, 7.5), (1.45, 11), Zaun z = −26 / x = ±13,
  Kapelle (−5, −33), Mond hinten links. Im Video: Dummy beim Biss (0, −2.2, face 150), Zombie (1.05, −2.0, face 279).
- Innenräume (`src/stage/Rooms.tsx`): Boden y = 0, Rückwand bei z = −D/2, vorn offen; Kamera bis ca. z = D/2 + 5 möglich.
  Badezimmer (W 4.2, D 4.4): Waschbecken `x 0, z −1.66, face 180`, Dummy zum Spülen `x 0.2, z −1.46, face 0` (Unterarm genau
  unter dem Strahl), Kamera links seitlich `[-1.95, 1.6, -0.7]`, fov 52. Wohnzimmer (W 5, D 4.6): Dummy auf dem Sofa
  `x 0.45, z −1.85, face 180`, Kalender `x 1.15, y 1.5, z −2.29`, Uhr `x 0.05, y 1.85, z −2.29` (face 180).
  Arztpraxis (W 5, D 4.6): Arzt `x −0.45, z −1.3, face 90`, Patient `x 0.95, z −1.3, face 270`, Fenster rechts (x 2.5, z −1.8 … −0.6).
- Feuer-Bewegungen Dummy: `recoil, runbucket, pullgift, closedoor, callwave`. `recoil`: Zusammenzucken (0–0,25 s), dann
  mit abwehrenden Armen rückwärts (Weg über Zeitpunkte; ohne Weg = stehen bleiben). `pullgift`: hinknien (0,7 s), dann alle 1,8 s
  greifen → Geschenk herausziehen → zur Seite legen. `closedoor`: Griff vorn rechts greifen (0–0,4 s), Tür zudrücken bis 1,2 s
  (Tür-Wert `door` passend von 1 auf 0). `callwave`: Handy rechts am Ohr, links winken.
- Strom-Bewegungen Dummy: `stuck` (rechte Hand gestreckt nach vorn, ca. 1,18 m hoch), `grabarms` (greift 0–0,45 s, Hände ca. 0,57 m
  vor ihm auf 1,34 m), `towelswing` (ausholen bis 0,45 s, Treffer 0,7 s, Handtuchspitze ca. 1,3 m vor ihm auf 1,28 m), `switchoff`
  (Hand zum Schalter 0,67 m vor / 0,28 m rechts auf 1,39 m, runter bis 0,7 s), `broompush`, `kneelcall` (kniet in 0,7 s).
  Positionen planen mit `scripts/dummy_kin.py` (Nachbau der Gelenkkette: `hand(x, z, face, pose)` = Welt-Position der Hand).
- Schlafzimmer-Koordinaten (`src/stage/Bedroom.tsx`, `BEDROOM`): W 3.6, D 3.8 (Rückwand z −1.9), H 2.5. Dummy an der Wand (−1.12, −1.66, face 162),
  Wal (1.15, −0.85, face 240, y 0.38) schwebt über dem Bett; Stuhl (−1.25, 0.55, face 145), Glas/Coolpack auf dem Beistelltisch (Lage aus SIT_SPOT_* in Dummy.tsx,
  im Choreo-Skript per `rot()` umgerechnet). Wegen des schmalen Hochformats: Kamera für den ganzen Raum ca. 6–7 m vor der Rückwand (z 5 … 6,6).
  Aufzug: Dummy (0, 0.2, face 180), Kamera [0, 1.75, 4.8]. Bahn: Haltegriffe bei x ±0.45 → Dummy (−0.31, −0.5) mit `holdstrap`, Kamera [0.3, 1.85, 4.2].
- Kanal-Koordinaten (`src/stage/Canal.tsx`, `CANAL`): Uferweg y 0 von der Mauerkante z 0 bis z 6.2, Wasser y −1.3 für z −12 … 0
  (dort ist „Boden“ = Wasser, y relativ dazu), Bäume bei z 5.7 (Lücke x −3.5 … 2.5), Brücke x −15. Im Video: Dummy (0, 0.62, face 0) an der Kante,
  Auto (5.6, 3.0, face 270 → Beifahrerseite zum Wasser), Granate abgelegt bei (0.06, 0.06). Kamera übers Wasser (z negativ) ist frei.
  Für den Blick ins Auto auf den Beifahrersitz: Kamera neben dem Auto schräg von oben (y 2.8, fov 50) durchs offene Fenster.
- Bahnhof-Koordinaten (`src/stage/Station.tsx`, `STATION`): Bahnsteigkante z 0, weiße Linie z 0.8, Bahnsteig bis z 9, Gleis 3 Mitte z −1.75, Halle z 9 … 26
  (x ±16), Fundbüro-Theke (4.5, 25), Platz davor (4.5, 24.2). Kamera am besten von der Hallenseite (z größer als die Figuren) Richtung Gleise schauen lassen –
  dann sind Bahnsteigkante, Linie und Gleise im Hintergrund. Fahrkartenautomat (4.6, 7.9) + Stützen (x ±6.5, z 5) nicht vor die Kamera stellen.
  Im Video: Koffer (0.8, 3.4, face 270), Dummy (−0.45, 3.4, face 90), Bahnmitarbeiterin neben (−3.6, 5.0), Absperrband um (0.63, 3.4) mit size −0.15.
- Wohnküche im Spülmaschinentab-Video: Dummy hinter dem Tisch `x 0.05, z −0.1, face 180`; Oberschrank `x 1.3, y 1.45, z −2.3, face 180`,
  Dummy davor (`stowtabs`) `x 1.06, z −1.6, face 0`; Packung im Schrank auf dem Regal (1.3, 1.677, −2.12). Neue Bewegungen müssen in
  `src/lib/anim.ts` in CONTINUOUS (+ BLEND_MOTIONS) stehen, sonst springt ihre Zeit an jedem Zeitpunkt zurück.
- Küchen-Koordinaten (`src/stage/Kitchen.tsx`): W 5, D 4.6, Rückwand z −2.3; Küchenzeile x −2.5 … 0.55 (Tiefe 0,6, Arbeitsplatte 0,9 m),
  Steckdose x 1.7, y 1.12; Zitteraal `x 1.745, y 1.12, z −2.275, face 180`; Kumpel hängt fest bei `x 1.15, z −1.96, face 35`.
  Sicherungskasten im `hausflur`: `x 0.82, z −3, face 180`, Dummy davor `x 0.54, z −2.13, face 0` (`switchoff`).
- Zahnunfall-Bewegungen Dummy: Hände werden automatisch per Arm-Ausrichtung (`reachR`/`reachL` in Dummy.tsx) an Zielpunkte gesetzt.
  `pickcrown`: Zahn liegt 0,52 m vor ihm (0,08 m rechts) am Boden, Griff bei 0,9 s, vor den Augen bei 1,7 s (0,44 m vor ihm, 1,1 m hoch).
  `rinsetooth`: Hände 0,45 m vor ihm auf 0,86 m – Dummy 0,62 m vor dem Wasserhahn, Blick zum Hahn (Hahn face 90 → Dummy face 270, x + 0.62).
  `placetooth`: Ablagestelle 0,42 m vor ihm, 0,1 m rechts, Hand dort bei 0,7 s, loslassen bei 0,8 s (dann Zahn-Objekt einblenden).
  `dentalsit`: Stuhl in der Zahnarztpraxis bei (0, −0.5), Dummy dort face 180, Kopf bei ca. (0, 1.2, −1.18).
- Outback-Koordinaten (`src/stage/Outback.tsx`): Ring-Mitte (0, 0), Ringboden 0,5 m, Kampffläche ±2.5, Pfosten ±2.6, Schürze ±2.85;
  Zahnstelle im Gras (0.9, 3.55); Klapptisch (−3.3, 2.2), Platte 0,6 m; Sonne hinten links. Im Video: Känguru (0.5, −0.35, face 235),
  Dummy (−0.42, 0.33, face 55), Wasserhahn (3.3, 3.7). Zahnarztpraxis: W 4.6, D 4.4, Arzt neben dem Stuhl (0.8, −0.75, face 250).
- Kamera-Zeitachse: `sampleCamera` glättet die Zeit (te = easeInOut(t)·0,35 + t·0,65). Für harte Schnitte, die genau zu einem
  Bühnenwechsel passen sollen, die Kamera-Zeitpunkte umrechnen (siehe `te()` in `scripts/zitteraal-choreo.py`).
- Weihnachts-Koordinaten (`src/stage/Christmas.tsx`): Weihnachtszimmer W 5.2, D 4.6, Decke 2.6; Baum `x 1.5, z −1.5, face 180`
  (Rauchgrenzen passen nur dort), Zimmertür linke Wand (x −2.6, z 0.3 … 1.2), Fenster Rückwand (x −1.25 … 0.15), Sofa links.
  Kamera unter ca. y 1.6 halten (darüber hängt der Rauch), z. B. `[-2.1, 1.5, 6.6]` Blick `[0.4, 0.55, -0.6]` für Optionen.
  Flur: x −1.2 … 1.2, Rückwand z −3; `zimmertuer` x 1.2, z −1.25, face 270; `wohnungstuer` x −0.47, z −3, face 180;
  Kamera `[-0.5, 1.75, 5.0]` Blick `[0.5, 1.0, -1.2]`. Hauseingang: Hausfront z −4, `haustuer` x −0.52, z −4, face 180;
  Gehweg z 4.5 … 6.2, Straße z 6.4 … 12.5, Feuerwehrauto z 9.4, face 90 (fährt nach +x), Länge 6,8 m.
  Hecken links/rechts vom Weg (|x| 1.2 … 5.8, z ≈ 0.5) – Kamera nicht dahinter stellen.
- Wald-Koordinaten: Weg entlang der z-Achse bei x = 0 (−20 … +24 gerade), Kletterbaum bei
  (3.3, −2.0). Bäume stehen ab ca. 2,2 m neben dem Weg → Kamera auf dem Weg halten (|x| < 1,5),
  sonst steht ein Baum im Bild.
- Pilot: Der Bär steht bei z = −14 (Bildwirkung); im Text heißt es 30 Meter. Vom Inhaber so freigegeben.
- Waldlichtung-Koordinaten (`src/stage/Clearing.tsx`): schmaler Pfad bei x = 0, Bäume nur hinten (z < −8)
  und links (x < −7), Heidekraut v. a. rechts. Warmer Stein bei (0.95, −0.3), Oberseite y ≈ 0,26
  → Schlange darauf: `x 0.7, z −0.2, y 0.26`. Kein Kletterbaum.
- Seeufer-Koordinaten (`src/stage/Lake.tsx`): Wasser bei y = 0, See bei −z, Uferlinie z ≈ 3.2, Böschung bis
  z ≈ 6.8 (1,1 m hoch), Uferweg bei z ≈ 8.5 entlang x, Bäume ab z ≈ 11.7 (Kamera davor halten!). Holzsteg bei x ≈ 8.5.
  Schilf nur bei x > 4.2 und x < −18 (Kamera-Bereich links frei). Auf dem See ist „Boden“ = Wasseroberfläche:
  Auto `y −0.6` = 60 cm eingesunken. Kamera unter y = 0 → Unterwasser-Ansicht (Licht, Teilchen, Strahlen).
  Auto im Video treibt bei `x 0, z −1, face 0`; Kamera auf der Fahrerseite (x negativ).
- Meeresstrand-Koordinaten (`src/stage/Beach.tsx`): Wasser bei y = 0, Meer bei −z, Wasserlinie z ≈ 0. Sehr flach:
  z −5 ≈ 25 cm tief, z −11 ≈ 55 cm, ab z ≈ −12 schnell tief (z −16 ≈ 1,5 m, ab −22 ca. 3 m). Figuren stehen auf dem Grund;
  bei `swim`/`struggle` gilt y relativ zur Wasseroberfläche (swim −0.3, struggle ca. −1.6 … −1.75).
  Dünenzaun z ≈ 10, Dünen ab z ≈ 11, Buhnen bei x ≈ −15 / +17, Sonnenschirm bei (4.5, 5).
  Petermännchen-Video: Fisch bei (0, −4.9), Dummy sitzt bei (0, 1.2, face 0), Schüssel bei (0, 0.88).
- Kamera planen: `scripts/kamera_proj.py` rechnet Weltpunkte in Bild-Pixel um (proj(kamera, blickpunkt, punkte)). Faustregel: für den ganzen stehenden Dummy ca. 5–6 m Abstand,
  wenn zusätzlich Karten/Kopfzeilen im Bild sind; sitzender Dummy ca. 5–6 m (zwischen Überschrift und Karten).
- Kamera-Faustregel Auto: Für das ganze Auto ca. 10–11 m Abstand (das Hochformat ist nur ca. 22° breit),
  für Fenster + Tür ca. 6 m.
- Kamera-Faustregel: Das Bild ist schmal (Hochformat, fov 38). Für den ganzen stehenden Dummy ca. 4–5 m
  Abstand, für den sitzenden ca. 4 m. Unten liegen Untertitel (ab ca. y 1250), oben Kopfzeilen.

## Dateien

```
scenarios/            Ein Video = eine JSON-Datei (fachliche Texte – nicht ändern!)
src/Root.tsx          Meldet jedes Szenario automatisch als Video an + Baukasten + Test3D
src/QuizVideo.tsx     Der Ablauf (Abschnitte → Bildschirm-Elemente + 3D-Szene)
src/AudioLayer.tsx    Tonspur (Stimme, Atmo, Effekte, Lautstärken)
scripts/voice.ts      Stimme erzeugen (Cache)   scripts/sfx.ts  Soundeffekte erzeugen (Cache)
audio-cache/          Alle bezahlten ElevenLabs-Dateien (Hash-Namen) – nie löschen
src/Scene3D.tsx       3D-Leinwand: Bühne, Figuren, Kamera
src/data/             Typen, Prüfung, Zeitplan (timeline.ts: Längen, 61-s-Regel)
src/stage/            Bühnen (Forest.tsx = Wald-Baukasten + Wald, Clearing.tsx = Waldlichtung, Lake.tsx = Seeufer,
                      Beach.tsx = Meeresstrand, Garden.tsx = Garten, Castle.tsx = Burg, Graveyard.tsx = Friedhof,
                      Rooms.tsx = Innenraum-Baukasten: Badezimmer, Wohnzimmer, Arztpraxis;
                      Christmas.tsx = Weihnachtszimmer, Flur, Hausflur, Hauseingang; Kitchen.tsx = Küche;
                      Outback.tsx = Boxring im Outback; Dental.tsx = Zahnarztpraxis; Kitchen.tsx auch Wohnküche + WG-Küche (Tag/Nacht);
                      Bedroom.tsx = Schlafzimmer, Aufzug, volle Bahn + Commuter-Figuren; Canal.tsx = Kanal mit Kaimauer;
                      Station.tsx = Bahnhof (Bahnsteig + Halle + Fundbüro, Varianten volle Halle + Bahnsteig mit Oberleitung/Lautsprecher) + Passenger-Figuren;
                      AutumnForest.tsx = Herbstwald + Waldrand-Straße + Laub; Park.tsx = Park am Abend;
                      PoliceStation.tsx = Polizeiwache mit Tresen; Playground.tsx = Spielplatz; Office.tsx = Chef-Büro;
                      NeighborGarden.tsx = zwei Gärten nebeneinander, Tag + Nacht; Stairwell.tsx = Treppenhaus;
                      Railway.tsx = Bahnstrecke + Landstraße mit Bürogebäude; Monstertruck.tsx = Wohnstraße, Museumshalle, Acker am Stadtrand;
                      Settlement.tsx = Siedlung mit Grundstücken + riesige Gartenhaus-Halle; OpenOffice.tsx = Büro-Etage;
                      Highway.tsx = Autobahn + Weltraum; Laundry.tsx = Waschkeller + riesiges Trommel-Inneres;
                      Settlement.tsx auch Tauben-Straße mit Strommasten + Baum; Attic.tsx = Dachboden;
                      Goldfish.tsx = Supermarkt-Parkplatz (+ Boxring), kurvige Landstraße mit Parkplatz, Aquarium von innen;
                      Settlement.tsx auch Müll-Straße mit Nachbarhaus gegenüber; TrashLiving.tsx = großes Wohnzimmer mit Haustür-Wand + Variante wohnzimmer-lego;
                      FireDrill.tsx = Feuerwehr-Übungsplatz)
src/actors/           Figuren (Dummy.tsx, Bear.tsx, Snake.tsx, Car.tsx, Weever.tsx = Petermännchen, Zombie.tsx) + Objekte
                      (Basin.tsx = Schüssel, Thermometer.tsx = Schild, GardenProps.tsx, CastleProps.tsx,
                      FirstAidProps.tsx = Erste Hilfe, ChristmasProps.tsx = Baum/Feuer/Rauch/Türen/Eimer/Geschenke/
                      Feuerwehrauto, Eel.tsx = Zitteraal, ShockProps.tsx = Handtuch/Sicherungskasten/Besen/
                      Steckdose/Toaster, Kangaroo.tsx = Känguru, ToothProps.tsx = Zahn/Taschentuch/Glas/Wasserhahn/
                      Zahnrettungsbox/H-Milch/Boxhandschuh/Hinweisschild, TabProps.tsx = Tab/Packung/Milchglas/
                      Küchenpapier/Oberschrank/Warndreieck, Whale.tsx = Wal, PanicProps.tsx = Kaltes Wasser/Coolpack/
                      Herz-Symbol, MagnetProps.tsx = Magnet/Granate/Seil, StationProps.tsx = Koffer/
                      Absperrband/Rechnung/Absperrband-Rolle, PistolProps.tsx = Pistole/Karten-Handy/
                      Polizeiauto/Hund/Leine, MoneyProps.tsx = Geldkoffer/Bündel/Formular/Taschenrechner/
                      Kalenderblatt/§-Schild, TrainProps.tsx = Zug/Becher/Schallwellen/Filmhandy/Sog-Windlinien, SyringeProps.tsx = Spritze/Kappe/Müll/versteckte Nadel/Ast/Glitzer,
                      NeighborProps.tsx = Rasen/Gartenzwerg/Rasenmäher/Aktenkoffer/Kaufvertrag/Kündigung/Briefkasten/
                      VERKAUFT-Schild/Gießkanne/Nagelschere/Sprühdose/Gartentor/Glitzern,
                      PaketProps.tsx = Paket/Stapel/Zelt/Lichterkette/Kocher/Säge/Klingel/Tageskalender/Wohnungstür mit Klappe,
                      WgProps.tsx = Kühlschrank/Joghurtbecher/Zettel/Knopf/Joghurt-Welle/Briefe/Stempel/Münzen/Ordner/Laptop/Lesebrille,
                      BahnProps.tsx = Lok/Bagger/Signal/Tacho/Kaffeetasse/Autoschlange/Anzeigetafel/Lokführermütze/Armbanduhr,
                      TruckProps.tsx = Monstertruck/Polizei-Unimog/plattes Auto/Bilderrahmen/Preisschild/Weinglas/Rennhelm/Schlamm-Spritzer,
                      SpueleProps.tsx = Spüle mit Geschirr + Essensresten/Abtropfgestell/Spuckbogen/Küchenuhr/Essensrest,
                      HausProps.tsx = Fußmatte/Einfamilienhaus/Klemmbaustein-Haus/Bausteinhaufen/Gartenhaus mit Tür,
                      ChefProps.tsx = Bürowand/Kopierer/Reverse-Karte/Boxglocke/Aktenstapel/Wirbel/Schweiß/Glastür,
                      DinoProps.tsx = T-Rex/Raptoren, BuildProps.tsx = Holz-Bauteile/Bau-Figur/Stau/Urknall,
                      GamingProps.tsx = Gaming-Laptop mit eigenem Spiel/Zähler/Dampf/Plakat/Laptop-Stapel/Dosen/Gaming-Stuhl,
                      PigeonProps.tsx = Tauben/Schwarm/Anführer/Mietvertrag/Putzplan/Hausordnung/Fernseher/Warteschleife/Lade-Symbol/Nest,
                      FishProps.tsx = Goldfisch im Glas/Aquarium/Futterdose/Futterspur/Autoschlüssel/Podest/Plastikpflanze/Taucher/Blasenpumpe,
                      BlackHoleProps.tsx = Schwarzes Loch/Küchenwand/Schanze/Abwasch-Berg/Tassen im Sog/Glitzer/Notizblock/Forscherbrille,
                      KleckerProps.tsx = Schulter-Klecks/Engelsflügel/fallender Klecks/Rechnungsblock/Kuli/Umschlag mit Briefmarke/Tauben-Ladestation mit Riesen-Stecker,
                      UsbProps.tsx = USB-Laptop/USB-Stecker mit Gurt+Helm/Gummihammer/weiche Mülltonne/Funken,
                      MuellProps.tsx = Müllsack/Fassaden-Klecks/Shot-Becher/Müllwagen mit Greifarm/Haustür-Wand/Nachbarhaus/Wohnzimmermöbel,
                      BrandProps.tsx = Hausfeuer/Comic-Ruine/Feuerwehrhelm/Übungsschlauch/Marshmallow-Stock + Tüte/Grillschild/Comic-Rauch,
                      LegoProps.tsx = Klemmstein/Steinberg/Steinkiste/Riesen-Schere/Sperrgebiet-Schild/Seilrutsche,
                      BedPhoneProps.tsx = Betthandy/Riesenhandy/Rollentausch-Effekt/Sternchen/Klatsch-Stern/Funkeln/fliegende Apps/Bettdecke/Kissen,
                      CookieProps.tsx = Handy mit Beinen/Milchschüssel/Kekse/Kekshaufen/Keksregen/Ordnerstapel/Daten-Ordner/Lupe/Tauziehseil/Rauferei-Wolke,
                      WaschProps.tsx = XXL-Waschmaschine/Wäschekorb/Weichspüler/Handtuch-Decke/Pulli-Kissen/Socken/Lieblingssocke) + Bewegungen; index.tsx = Anhängen ("attach") + "hand"
src/effects/          Aufleuchten (Flash), Bewegungslinien (SpeedLines), Platschen (Splash), Kälte-Symbol (Cold), Spritzwasser (Spray),
                      Strom-Blitze + Zittern (Zap), Schaum (Foam), Röntgen-Hinweise Lunge/Blut (BodyHint)
src/ui/               Warnschild-UI, Farben (theme.ts), Schrift, Symbole, Sichere Bereiche; Spezial: SpezialBadge, AnswerHeader,
                      VoteCards, SignBoard, SpezialOutroPanel (components.tsx)
src/Showcase.tsx      "Baukasten": jede Bewegung einzeln zum Anschauen (Zahnunfall-Demos in src/ShowcaseZahn.tsx)
scripts/check.ts      npm run check → Aufbau + Mindestlänge aller Szenarien prüfen
review/               Gesicherte Standbilder zur Freigabe (Pilot: phase3/; weitere Videos: review/<id>/)
```

## Befehle

- `npm run check` – prüft alle Szenarien (Aufbau, Länge ≥ 61 s, nimmt echte Sprachlängen)
- Video (volle Größe): `npx remotion render <id> out/<id>.mp4` → nach `review/final/<id>.mp4` kopieren
- Vorschau daraus: `ffmpeg -i review/final/<id>.mp4 -vf scale=540:960 -crf 26 -c:a copy review/vorschau/<id>-vorschau.mp4`
- Rendern dauert in der Cloud lange (3D per Software) → im Hintergrund starten.
- **Empfohlen:** `bash scripts/render-chunks.sh <id>` rendert in Stücken (je 240 Bilder) + Tonspur getrennt und
  setzt alles zu `review/final/<id>.mp4` zusammen. Wird die Cloud mittendrin neu gestartet: denselben Befehl
  erneut starten – fertige Stücke (in `out/chunks/<id>/`) werden übersprungen. Fortschritt im Log mitschreiben,
  z. B. `> out/render-<id>.log`.
- `npm run studio` – Vorschau-Oberfläche
- Standbild: `npx remotion still <id> out/bild.png --frame=150`
- Mit sicheren Bereichen: `--props='{"scenarioId":"<id>","showSafeZones":true}'`
- Mehrere Bilder: `npx remotion render <id> out/frames --frames=150,480 --image-format=png`
- Viele Standbilder auf einmal (schneller): `node scripts/stills.mjs auftrag.json`
  (Liste aus `{comp, frame, out, props?, scale?}`); Abschnitts-Startbilder:
  `node --experimental-strip-types --no-warnings scripts/frames.ts <id>`
- Baukasten-Ansicht: Komposition `Baukasten`
- Die 61-s-Prüfung steckt auch in `calculateMetadata` (src/Root.tsx): beim Rendern bricht
  Remotion mit „STOPP …“ ab, wenn das Video zu kurz wäre.

## Technik-Notizen

- Start der Vorschau-Oberfläche: `npm run studio`
- Animationen nur über `useCurrentFrame()` (nie `useFrame()` aus react-three-fiber).
- In `<ThreeCanvas>` müssen `<Sequence>` immer `layout="none"` haben.
- **3D in der Cloud:** OpenGL-Renderer `swangle` (in `remotion.config.ts` gesetzt) – getestet,
  funktioniert. `angle`, `swiftshader`, `egl` funktionieren hier NICHT.
- **Browser in der Cloud:** Remotion kann seinen eigenen Browser nicht herunterladen
  (remotion.media nicht erreichbar). `remotion.config.ts` nimmt automatisch den
  vorinstallierten Chrome Headless Shell unter `/opt/pw-browsers/...`, falls vorhanden.
- Skills liegen in `.claude/skills/` (Remotion Best Practices + ElevenLabs
  text-to-speech, sound-effects, speech-to-text). Vor Remotion-Arbeit dort nachlesen.
- ElevenLabs: in der Claude-Cloud wird der Schlüssel für `api.elevenlabs.io` automatisch
  vom Proxy ergänzt; lokal kommt er aus `.env` (`ELEVENLABS_API_KEY`).

## Lizenz Remotion

Free License: Einzelpersonen dürfen Remotion kostenlos nutzen, **auch kommerziell**
(ebenso Firmen mit bis zu 3 Mitarbeitenden). Eine Company License wird erst nötig, wenn
das Projekt von einer größeren gewinnorientierten Firma betrieben wird.
Quelle: LICENSE.md im Remotion-Repository (Stand Remotion 4.0.542).
