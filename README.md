# Schlagzeug-Trainer

Kein Build nötig. `index.html` ist die App, `drums.js` enthält die Klänge; beide müssen im selben Ordner liegen.
`manifest.json`, `sw.js` und `icon-*.png` machen daraus eine App fürs iPad.

Schlagzeugklänge: Virtuosity Drums, gemeinfrei (CC0 1.0), https://github.com/sfzinstruments/virtuosity_drums

## Zwei Ansichten

Die App öffnet in der Kinderansicht (Song, Start, Tempo). Über „Für Eltern: alle Funktionen“ lädst du MIDI-Songs
und bearbeitest Grooves. Beides erscheint danach in der Songauswahl der Kinderansicht.

## Notenbahn

Über „Zur Notenbahn“ laufen die Noten auf Spuren auf eine Ziellinie zu. Ein breiter Balken ist die Bassdrum.
Runde Noten in Gold sind Becken, ein hohler Ring ist die offene Hi-Hat.

## Auf dem iPad

1. GitHub Pages einschalten: Settings, Pages, „Deploy from a branch“, `main`, `/ (root)`.
2. https://gnubbel225.github.io/schlagzeug/ in Safari öffnen, Teilen, „Zum Home-Bildschirm“.
3. MIDI-Songs in der App vom Home-Bildschirm laden, sie hat einen eigenen Speicher.

Nach dem ersten Start läuft die App auch ohne Internet (außer Spotify).

Der Code ist so geschrieben, dass er auch auf iOS 12 laufen soll (z. B. iPad Air 1): kein `?.`, `??`, `.at()`
oder `replaceChildren`, keine Abhängigkeit von Pointer-Ereignissen oder `flex-gap`.

## Lernen in der Kinderansicht

- **Lernschritte:** Bassdrum, dann Snare, dann Hi-Hat, dann alles. Die App beginnt beim ersten Schritt ohne Stern.
- **Sterne:** einer pro Schritt nach 8 Takten (MIDI-Songs: 16 Takte oder Songende). Sie belohnen das Üben,
  die App hört nicht zu und bewertet nicht.
- **Übungstage:** Ein Tag zählt ab einer Minute Spielzeit.
- **Tempo:** Nach jeder Runde fragt die App, ob es etwas schneller gehen soll (10 % mehr, bis Normaltempo).

## Starten (für Spotify erforderlich)

    cd schlagzeug
    python3 -m http.server 8000 --bind 127.0.0.1

Unter Windows heißt der Befehl meist `py` statt `python3`. Danach http://127.0.0.1:8000/ öffnen
(nicht `localhost`, das akzeptiert Spotify nicht).

## MIDI-Songs

Auf „MIDI-Song“ gehen und eine .mid-Datei wählen oder auf die Seite ziehen. Die App spielt sie ab
und zeigt die Schlagzeugspur (Kanal 10). Das geht auch ohne Server, per Doppelklick auf `index.html`.

## Spotify einrichten

1. https://developer.spotify.com/dashboard: App anlegen (Premium-Konto nötig), Web API und Web Playback SDK ankreuzen.
2. Redirect URI: `http://127.0.0.1:8000/`
3. In der App auf „Spotify“ gehen, Client ID einfügen, verbinden. Kein Client Secret nötig.

## Grenzen

- Spotify liefert keine Schlagzeugnoten. Groove und Tempo legst du pro Song selbst fest.
- Im Spotify-Modus spielt die App keine eigenen Klänge (Richtlinie: kein Mischen mit anderem Audio).
- Grooves, Sterne und Einstellungen liegen im Speicher des Browsers, die Spotify-Anmeldung ebenfalls.
