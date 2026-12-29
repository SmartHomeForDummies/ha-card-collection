# 2026-12-16: Gemeinsame Design-Tokens

## Kontext

Die Room Tile Card definierte ihre Farben und Formen selbst, und `docs/entwicklung/design-tokens.css` war eine getrennte Kopie. Neue Karten sollen dieselben Werte nutzen, ohne sie zu duplizieren. Die Migration läuft auf `feature/token-migration`, die Room Tile Card ist die erste migrierte Karte.

## Optionen

- Tokens pro Karte weiter selbst definieren: einfach, aber die Werte laufen auseinander.
- Eine CSS-Datei in der Doku pflegen und von Hand kopieren: Fehler beim Kopieren sind wahrscheinlich.
- Eine gemeinsame Quelle in `src/shared/`, die der Build in jede Karte einbettet.

## Entscheidung

- Die Quelle ist `src/shared/design-tokens.css`. Der Build bettet sie als `DESIGN_TOKENS_CSS` ein; `docs/entwicklung/design-tokens.css` ist gelöscht.
- Das Design steht im Host-Attribut `design` (`theme`, `light`, `glass`, ohne Attribut `dark`). Übergangsweise setzt die Karte weiter `mode`, damit bestehende card-mod-Selektoren funktionieren.
- Die Namen mit `--hrc-` und das Attribut `design` sind eine Schnittstelle und werden nur mit Ankündigung geändert.
- Der Editor zeigt Standardfarben als Hex-Werte (`HEX`, `RISK_COLORS`, `VENT_GROUPS`). Diese Konstanten müssen mit dem dunklen Standarddesign in der CSS-Datei übereinstimmen; `scripts/check-tokens.mjs` prüft das und läuft im Build-Check.
- `dist/` liegt im Repository und wird von `build.yml` gebaut und als Bot committet.

## Begründung

Eine einzige Quelle verhindert abweichende Werte. Der Build kopiert sie, statt dass jemand Werte von Hand überträgt, und der Check fängt die Hex-Werte ab, die der Editor aus technischen Gründen als Text braucht.

## Folgen

- Die anderen Karten nutzen die Tokens erst nach ihrer eigenen Migration.
- `mode` wird in einer späteren Version entfernt, mit Ankündigung im Release-Text. Der Zeitpunkt ist offen.
- Abstände, Schriftgrößen, Bewegung und Ebenen sind in der Token-Doku als geplant aufgeführt und kommen, wenn mindestens zwei Karten sie nutzen.
- Ob die Skalierung mit der Kartenbreite (Container-Einheiten) Teil der Tokens wird, braucht eine eigene Entscheidung.
