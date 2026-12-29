# Design-Tokens

Design-Tokens sind die gemeinsamen Werte für Farben, Form und Schrift. Sie sorgen dafür, dass Karten gleich aussehen und sich gleich anfühlen, ohne dass jede Karte eigene Werte erfindet.

Die Quelle ist [design-tokens.css](../../src/shared/design-tokens.css). Der Build bettet diese Datei in jede migrierte Karte ein. Solange eine Karte noch nicht migriert ist, definiert sie die Tokens selbst. Die Werte unten gelten für die Room Tile Card, die House Status Card und die FreshAirIQ Raumkarte (Next).

## Regeln

- Tokens werden zentral definiert, nicht pro Komponente neu erfunden.
- Komponenten verwenden Tokens, keine festen Hex-Werte. Ausnahmen stehen im Abschnitt "Bewusste Ausnahmen".
- Jedes Token hat eine Bedeutung, nicht nur einen Wert.
- Ein Token wird nur geändert, wenn sich die Bedeutung ändert.
- Neue Tokens brauchen einen Anwendungsfall in mindestens zwei Karten.
- Tokens ohne Verwendung gehören nicht in die CSS-Datei.
- Kontrast und Lesbarkeit werden in allen Designs geprüft.

## Schnittstelle nach außen

Die Namen mit `--hrc-` und das Host-Attribut `design` sind eine Schnittstelle. Nutzer können sie zum Beispiel mit card-mod überschreiben. Deshalb werden sie nicht still umbenannt oder entfernt. Änderungen werden angekündigt, mit Ersatz und Zeitraum, und stehen im Release-Text.

## Design wählen

Das Design steht als Attribut `design` am Host der Karte: `theme`, `light` oder `glass`. Ohne Attribut gilt das dunkle Standarddesign. Unbekannte Werte in der Konfiguration gelten als `dark`, in der Room Tile Card und der House Status Card.

Neue Karten starten mit `theme` ([Entscheidung vom 2026-12-17](entscheidungen/2026-12-17-theme-als-standard-neue-karten.md)). Die FreshAirIQ Raumkarte (Next) setzt das Attribut immer (`theme`, `dark`, `light` oder `glass`) und behandelt unbekannte Werte als `theme`. Die Room Tile Card und die House Status Card behalten `dark`, bis sie eigens umgestellt werden.

## Farben

### Akzent

| Token | Bedeutung |
| --- | --- |
| `--acc` | Akzentfarbe für aktive Elemente, Fokus und Hervorhebungen |

Standard: `#2dd4bf`. Die Karte überschreibt den Wert mit der gewählten Akzentfarbe. Im Theme-Design setzt die Karte ohne eigene Akzentfarbe die Primärfarbe des Themes (`var(--primary-color)`) im Code, nicht in der CSS-Datei.

### Flächen und Text

Das Glas-Design übernimmt alle Werte des dunklen Designs, außer den hier genannten.

| Token | Dunkel | Hell | Glas | Bedeutung |
| --- | --- | --- | --- | --- |
| `--hrc-bg-base` | `#0f172a` | `#ffffff` | `#0f172a` | Grundfarbe des Hintergrunds |
| `--hrc-bg` | `var(--hrc-bg-base)` | `var(--hrc-bg-base)` | `color-mix(in srgb, var(--hrc-bg-base) 70%, transparent)` | Kartenhintergrund |
| `--hrc-dlg-bg` | `#0f172a` | `#ffffff` | `rgba(15, 23, 42, 0.92)` | Popup-Hintergrund, bleibt deckend |
| `--hrc-surface` | `#1e293b` | `#f1f5f9` | `rgba(255, 255, 255, 0.10)` | Erhöhte Fläche, Chips, Knöpfe |
| `--hrc-surface2` | `#334155` | `#cbd5e1` | `rgba(255, 255, 255, 0.22)` | Stärkere Fläche, Schalter |
| `--hrc-track` | `#1e293b` | `#e2e8f0` | `rgba(255, 255, 255, 0.14)` | Leerer Ring, Fortschrittsbahn |
| `--hrc-line` | `#1e293b` | `#e2e8f0` | `rgba(255, 255, 255, 0.14)` | Trennlinien |
| `--hrc-text` | `#f8fafc` | `#0f172a` | wie dunkel | Primärtext |
| `--hrc-text2` | `#94a3b8` | `#64748b` | `#cbd5e1` | Sekundärtext |
| `--hrc-text3` | `#cbd5e1` | `#334155` | wie dunkel | Tertiärtext |
| `--hrc-muted` | `#64748b` | `#94a3b8` | wie dunkel | Inaktiv, gedämpft |

### Glas

Das Glas-Design ist in allen Karten gleich: Der Kartenhintergrund ist zu 70 % durchsichtig, die Weichzeichnung `--hrc-blur` wirkt auf der Karte selbst (`backdrop-filter`). Popups bleiben deckend. Auf einem einfarbigen dunklen Dashboard sieht Glas deshalb fast wie das dunkle Design aus. Die Wirkung zeigt sich vor Bildern, Verläufen oder hellen Hintergründen.

### Zustände

| Token | Dunkel | Hell | Bedeutung |
| --- | --- | --- | --- |
| `--hrc-ok` | `#4ade80` | `#16a34a` | In Ordnung, geschlossen, verfügbar |
| `--hrc-warn` | `#f59e0b` | `#d97706` | Hinweis, lange offen, schwache Batterie |
| `--hrc-alert` | `#ef4444` | `#dc2626` | Alarm, kritisch, Fehler |
| `--hrc-heat` | `#f97316` | `#ea580c` | Heizen, Wärme |
| `--hrc-moving` | `#facc15` | `#ca8a04` | Bewegung, Aktivität |
| `--hrc-open` | `#38bdf8` | `#0284c7` | Offen, geöffnet |
| `--hrc-light` | `#facc15` | `#ca8a04` | Licht an |

Im hellen Design sind `--hrc-heat`, `--hrc-moving` und `--hrc-light` dunkler, damit Sonne, Wärme und Licht auf Weiß lesbar bleiben. Das gilt für alle Karten.

Zustandsfarben dürfen nie allein eine Information tragen. Icon, Text oder Markierung ergänzen sie.

### Außentemperatur-Warnung

| Token | Dunkel | Hell | Bedeutung |
| --- | --- | --- | --- |
| `--hrc-risk-cold` | `#4dd0e1` | `#0891b2` | Kälte: Raum kühlt aus |
| `--hrc-risk-heat` | `#ff7043` | `#ea580c` | Hitze: Raum überhitzt |

### Lüftungsempfehlung

Diese Farben gelten in allen Designs außer Theme gleich. Die FreshAirIQ Raumkarte (Next) verwendet sie für Empfehlung, Schimmelrisiko und die Standard-Farbbereiche. Der Hintergrund nach Empfehlung nutzt `--hrc-v-red` für „Lüften“ und `--hrc-v-orange` für „Schließen“.

| Token | Wert | Bedeutung |
| --- | --- | --- |
| `--hrc-v-red` | `#ef9a9a` | Dringend, nicht lüften |
| `--hrc-v-orange` | `#ffb74d` | Schließen |
| `--hrc-v-blue` | `#90caf9` | Lüften |
| `--hrc-v-yellow` | `#ffe082` | Warten |
| `--hrc-v-green` | `#a5d6a7` | In Ordnung |
| `--hrc-v-cyan` | `#80deea` | Zum Kühlen lüften |
| `--hrc-v-grey` | `#b0bec5` | Nur beobachten |

## Form und Schrift

| Token | Dunkel | Bedeutung |
| --- | --- | --- |
| `--hrc-radius` | `24px` | Eckenradius der Karte |
| `--hrc-border-w` | `1px` | Rahmenbreite |
| `--hrc-border-c` | `color-mix(in srgb, var(--acc) 18%, transparent)` | Rahmenfarbe, hell 22 % |
| `--hrc-border` | `var(--hrc-border-w) solid var(--hrc-border-c)` | Rahmen zusammengesetzt |
| `--hrc-shadow` | `0 0 24px color-mix(in srgb, var(--acc) 8%, transparent)` | Schatten, hell `0 1px 8px rgba(15, 23, 42, 0.08)` |
| `--hrc-blur` | nur Glas: `blur(12px)` | Weichzeichnung hinter der Karte |
| `--hrc-font` | `var(--paper-font-body1_-_font-family, Roboto, sans-serif)` | Grundschrift |

### Von der Karte gesetzt

Diese Werte kommen aus der Konfiguration und überschreiben die Standardwerte: `--hrc-radius`, `--hrc-border-w`, `--hrc-border-c`, `--hrc-bg-base`, `--hrc-dlg-bg`, `--hrc-bg`, `--hrc-blur`, `--hrc-shadow`, `--hrc-font` sowie `--hrc-img`, `--hrc-img-size` und `--hrc-img-pos` für das Hintergrundbild. In Entwicklungsständen (Version mit `-dev`) setzt die Karte außerdem `--hrc-dev` mit dem Text des Dev-Badges.

Die FreshAirIQ Raumkarte (Next) setzt im Theme-Design `--acc` auf `var(--primary-color)`. Färbt sie einen Raum oder die Karte nach der Empfehlung ein, setzt sie dort zusätzlich `--hrc-text`, `--hrc-text2`, `--hrc-line` und `--hrc-muted` auf die berechnete Kontrastfarbe.

## Theme-Design

Im Theme-Design werden die Tokens aus Home Assistant abgeleitet:

| Token | Quelle |
| --- | --- |
| `--hrc-bg-base` | `var(--ha-card-background, var(--card-background-color))` |
| `--hrc-dlg-bg` | `var(--card-background-color)` |
| `--hrc-surface` | `var(--primary-text-color)` zu 14 % |
| `--hrc-surface2` | `var(--switch-unchecked-track-color)` |
| `--hrc-track` | `var(--primary-text-color)` zu 22 % |
| `--hrc-line` | `var(--divider-color)` |
| `--hrc-text`, `--hrc-text3` | `var(--primary-text-color)` |
| `--hrc-text2` | `var(--secondary-text-color)` |
| `--hrc-muted` | `var(--secondary-text-color)` zu 80 % |
| `--hrc-ok` | `var(--success-color)` |
| `--hrc-warn`, `--hrc-moving` | `var(--warning-color)` |
| `--hrc-alert` | `var(--error-color)` |
| `--hrc-heat`, `--hrc-risk-heat` | `var(--state-climate-heat-color)` |
| `--hrc-open` | `var(--info-color)` |
| `--hrc-light` | `var(--state-light-active-color)` |
| `--hrc-risk-cold` | `var(--state-climate-cool-color)` |
| `--hrc-v-red` | `var(--error-color)` |
| `--hrc-v-orange`, `--hrc-v-yellow` | `var(--warning-color)` |
| `--hrc-v-blue` | `var(--info-color)` |
| `--hrc-v-green` | `var(--success-color)` |
| `--hrc-v-cyan` | `var(--state-climate-cool-color)` |
| `--hrc-v-grey` | `var(--secondary-text-color)` |
| `--hrc-radius` | `var(--ha-card-border-radius)` |
| `--hrc-border-w` | `var(--ha-card-border-width)` |
| `--hrc-border-c` | `var(--ha-card-border-color, var(--divider-color))` |
| `--hrc-shadow` | `var(--ha-card-box-shadow, none)` |
| `--hrc-font` | `var(--primary-font-family)` |

## Orange im Theme-Design

Im Theme-Design zeigt `--hrc-v-yellow` auf `--warning-color`. Damit Orange davon unterscheidbar bleibt, ist `--hrc-v-orange` eine Mischung: `color-mix(in srgb, var(--warning-color) 60%, var(--error-color))`. Das gilt für alle Karten, die die Lüftungsfarben nutzen.

## Bewusste Ausnahmen

Diese festen Farben stehen außerhalb der Tokens. Eine Ausnahme wird zum Token, sobald eine zweite Karte sie braucht.

| Ausnahme | Wo | Grund |
| --- | --- | --- |
| Dev-Badge (Amber, Schwarz) | alle migrierten Karten, nur in Entwicklungsständen | Soll in jedem Design gleich auffallen und lesbar sein |
| Popup-Überlagerung `rgba(0,0,0,0.6)` und Popup-Schatten | Room Tile Card, House Status Card | Abdunkeln des Dashboards, unabhängig vom Design |
| `#fff` am Schalterknopf und am Scharf-Knopf | Room Tile Card, House Status Card | Weißer Griff und Schrift auf Farbfläche |
| Nacht-Verlauf (Indigo) im Wetter-Kopf | House Status Card | Kein passendes Token, nur diese Karte |
| Mondleuchten (`rgba(200, 215, 255, 0.5)`) | House Status Card | Wie Nacht-Verlauf |
| Lade-Schimmer der Batterieleiste (`rgba(255, 255, 255, 0.5)`) | House Status Card | Helles Highlight auf farbiger Leiste |
| Berechnete Textfarbe `#000000` oder `#FFFFFF` | FreshAirIQ Raumkarte (Next) | Text auf frei wählbarer Messwert- oder Hintergrundfarbe; die Karte berechnet den Kontrast aus der aufgelösten Farbe |
| Fortschrittsbalken `rgba(0,0,0,.15)` | FreshAirIQ Raumkarte (Next) | Dunkle Spur auf einer farbigen Empfehlungskachel, unabhängig vom Design |
| Schatten-Vorgaben `rgba(0,0,0,…)` (Dezent, Weich, Deutlich, Schwebend) | FreshAirIQ Raumkarte (Next) | Auswählbare Schattenstile, unabhängig vom Design |
| „Sehr hoch“ als `color-mix(in srgb, var(--hrc-alert), black 25%)` | FreshAirIQ Raumkarte (Next) | Muss dunkler als „Hoch“ (`--hrc-v-red`) sein. Im Theme-Design zeigen beide Tokens auf `var(--error-color)`. |
| Text- und Linienfarben auf Farbkacheln (`rgba(0,0,0,.68)`, `rgba(255,255,255,.75)`, `rgba(0,0,0,.2)`, `rgba(255,255,255,.3)`) | FreshAirIQ Raumkarte (Next), `_paintCard` | Abgestufter Kontrast zur berechneten Textfarbe auf frei wählbarer Kachelfarbe |
| Neutrale Tönung `rgba(128, 128, 128, …)` | FreshAirIQ Raumkarte (Next) | Grau, das in hellen und dunklen Designs gleich wirkt |
| Editor-Ersatzwerte (`#db4437` für Fehler, `#202124` als Startfarbe, `#17202a` ohne Canvas, `rgba(0,0,0,0)` als Prüfwert) | FreshAirIQ Raumkarte (Next), Editor | Nur Ersatz- oder Startwerte, keine Darstellungsfarbe |

Die übrigen Wetter-Verläufe der House Status Card nutzen Tokens: Sonne `--hrc-light`, Wolken `--hrc-text2`, Regen `--hrc-open`.

## Geplant

Diese Gruppen sind als Ziel gedacht, stehen aber nicht in der CSS-Datei, weil keine Karte sie verwendet. Sie kommen erst dazu, wenn mindestens zwei Karten sie nutzen.

| Gruppe | Vorschlag |
| --- | --- |
| Abstände | 4, 8, 12, 16, 24, 32 px |
| Schriftgrößen | 10, 11, 13, 16, 20, 28 px |
| Schriftgewichte | 400, 500, 600 |
| Bewegung | 120, 200, 400 ms |
| Ebenen | Karte 1, Popup 8, Hinweis 12 |

Die Room Tile Card skaliert Abstände und Schrift mit der Kartenbreite (Container-Einheiten) und nutzt in Popups feste Pixelwerte. Ob diese Skalierung Teil der Tokens wird, ist offen und braucht eine eigene Entscheidung.

## Anwendung

```css
.card {
  background: var(--hrc-bg);
  color: var(--hrc-text);
  border-radius: var(--hrc-radius);
  border: var(--hrc-border);
  box-shadow: var(--hrc-shadow);
  font-family: var(--hrc-font);
}

.state-warn {
  color: var(--hrc-warn);
}
```

## Prüfung

- Alle Farben in `dark`, `theme`, `light` und `glass` prüfen.
- Kontrast für Text mindestens 4,5:1, für große Elemente mindestens 3:1.
- Keine festen Hex-Werte in Komponenten, außer in der Token-Definition, im Dev-Badge (`src/shared/dev-badge.css`, nur in Entwicklungsständen) und in den dokumentierten Ausnahmen.
- Feste Farben in der FreshAirIQ Raumkarte (Next) prüft `check-tokens.mjs` gegen eine Ausnahmeliste je Datei. Neue feste Farben brechen den Lauf, bis sie ein Token oder eine dokumentierte Ausnahme sind.
- Die Hex-Konstanten im Code stimmen mit der CSS-Datei überein: `HEX`, `RISK_COLORS` und `VENT_GROUPS` mit dem dunklen Standarddesign, `PALETTE` (House Status Card) je Design für `dark`, `light` und `glass`; das Theme-Design ist ausgenommen, weil dort Home-Assistant-Variablen gelten. Die FreshAirIQ Raumkarte (Next) enthält `HEX` und `VENT_GROUPS`. Prüfung: `node scripts/check-tokens.mjs`. Der Lauf "Build dashboard bundles" führt sie nach dem Bau aus, die Karten-Checks bei Pull Requests.
- Keine Tokens ohne Verwendung.
- Neue Tokens dokumentieren und in mindestens zwei Karten einsetzen.
- Reduced Motion testen.
