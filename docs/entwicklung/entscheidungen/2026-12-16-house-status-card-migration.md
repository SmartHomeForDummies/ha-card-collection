# 2026-12-16: Token-Migration der House Status Card

## Kontext

Die House Status Card nutzte schon die Namen `--hrc-*` und das Attribut `design`, trug aber eine eigene Kopie der Token-Blöcke in `src/house-status-card/30-style.js`. Beim Abgleich mit `src/shared/design-tokens.css` gab es fünf Unterschiede: Glas, helle Zustandsfarben, Akzent im Theme, Fallback bei ungültigem `design` und feste Farben in den Wetter-Verläufen.

## Optionen

- Glas: deckender Hintergrund behalten oder das Glas der Room Tile Card übernehmen (70 % durchsichtig, Weichzeichnung auf der Karte).
- Helle Farben: dunkle Werte für Wärme, Bewegung und Licht behalten (schlechter Kontrast auf Weiß) oder die dunkleren Werte der Tokens übernehmen.
- Akzent im Theme: in der CSS-Datei oder im Code der Karte setzen.
- Fester Wetter-Verlauf: alles auf Tokens umstellen oder nur, was ein passendes Token hat.

## Entscheidung

- Die House Status Card bettet `DESIGN_TOKENS_CSS` ein und definiert keine eigenen Token-Blöcke mehr; lokal bleibt nur `:host { display: block; }`.
- Glas ist in beiden Karten gleich: Hintergrund 70 %, `backdrop-filter: var(--hrc-blur, none)` auf `ha-card`.
- Im hellen Design gelten die dunkleren Werte für `--hrc-heat`, `--hrc-moving` und `--hrc-light`. `PALETTE.light` im Editor folgt dem (`src/house-status-card/04a-palette-light.js`).
- Ungültige Werte bei `design` gelten als `dark` (vorher `theme`).
- Den Akzent im Theme setzt die Karte im Code (`var(--primary-color, #2dd4bf)`), wie die Room Tile Card.
- Wetter-Verläufe: Sonne `--hrc-light` (20 %), Wolken `--hrc-text2` (22 %), Regen `--hrc-open` (25 %). Der Nacht-Verlauf (Indigo) und das Mondleuchten bleiben feste Farben als dokumentierte Ausnahme.
- Die Karte setzt nur `design`, kein `mode`.
- Version `1.1.0`, weil Glas und helle Farben sichtbar anders aussehen.
- Das Dev-Badge sitzt bei der House Status Card ganz oben am Rand, damit die Kopfzeile frei bleibt.
- `scripts/check-tokens.mjs` prüft zusätzlich `PALETTE` für `dark`, `light` und `glass`.

## Begründung

Gleiche Aufgabe, gleiches Aussehen: Zwei Karten im selben Dashboard sollen Glas und helle Farben gleich zeigen. Dunkles Gelb auf Weiß war schlecht lesbar. Feste Verläufe passten sich nicht an Theme und Design an, Tokens tun das. Für den Nacht-Verlauf gibt es kein Token, und ein neues braucht nach der Token-Doku einen Einsatz in zwei Karten.

## Folgen

- Glas wirkt nur vor Bildern oder Verläufen anders als Dunkel. Auf einfarbigem Hintergrund sieht es fast gleich aus.
- Regen wirkt etwas heller und cyanlastiger als vorher.
- Nutzer, die `design: foo` in der Konfiguration hatten, sehen jetzt das dunkle Design.
- Ein Token für Nacht kann kommen, sobald eine zweite Karte es braucht.
- Die Workflows bauen jetzt zuerst und prüfen danach (siehe `AGENTS.md`).
- Offen: Die Kartendoku (DE/EN) nennt bei Bedarf die neuen Glas- und Farbunterschiede im Release-Text.
