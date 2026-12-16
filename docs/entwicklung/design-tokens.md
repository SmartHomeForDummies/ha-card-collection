# Design-Tokens

Design-Tokens sind die gemeinsamen Werte für Farben, Abstände, Typografie, Radien und Bewegung. Sie sorgen dafür, dass Karten gleich aussehen und sich gleich anfühlen, ohne dass jede Karte eigene Werte erfindet.

Die Tokens bauen auf den vorhandenen CSS-Variablen der Karten auf. Bestehende Namen mit `--hrc-` bleiben gültig, damit keine Migration nötig ist. Neue Karten verwenden dieselben Namen.

## Regeln

- Tokens werden zentral definiert, nicht pro Komponente neu erfunden.
- Komponenten verwenden Tokens, keine festen Hex-Werte.
- Jedes Token hat eine Bedeutung, nicht nur einen Wert.
- Ein Token wird nur geändert, wenn sich die Bedeutung ändert.
- Neue Tokens brauchen einen Anwendungsfall in mindestens zwei Karten.
- Kontrast und Lesbarkeit werden in allen Designs geprüft.

## Farben

### Akzent

| Token | Bedeutung |
| --- | --- |
| `--acc` | Akzentfarbe für aktive Elemente, Fokus und Hervorhebungen |

Standard: `#2dd4bf`. Im Theme-Design: `var(--primary-color, #2dd4bf)`.

### Flächen und Text

| Token | Dunkel | Hell | Glas | Bedeutung |
| --- | --- | --- | --- | --- |
| `--hrc-bg` | `#0f172a` | `#ffffff` | `color-mix(in srgb, #0f172a 70%, transparent)` | Kartenhintergrund |
| `--hrc-dlg-bg` | `#0f172a` | `#ffffff` | `rgba(15, 23, 42, 0.92)` | Popup-Hintergrund, immer deckend |
| `--hrc-surface` | `#1e293b` | `#f1f5f9` | `rgba(255, 255, 255, 0.10)` | Erhöhte Fläche, Chips, Knöpfe |
| `--hrc-surface2` | `#334155` | `#cbd5e1` | `rgba(255, 255, 255, 0.22)` | Stärkere Fläche, Schalter |
| `--hrc-line` | `#1e293b` | `#e2e8f0` | `rgba(255, 255, 255, 0.14)` | Trennlinien und Ränder |
| `--hrc-text` | `#f8fafc` | `#0f172a` | `#f8fafc` | Primärtext |
| `--hrc-text2` | `#94a3b8` | `#64748b` | `#cbd5e1` | Sekundärtext |
| `--hrc-text3` | `#cbd5e1` | `#334155` | `#cbd5e1` | Tertiärtext |
| `--hrc-muted` | `#64748b` | `#94a3b8` | `#94a3b8` | Inaktiv, gedämpft |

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

Zustandsfarben dürfen nie allein eine Information tragen. Icon, Text oder Markierung ergänzen sie.

### Weitere Farben

| Token | Dunkel | Hell | Bedeutung |
| --- | --- | --- | --- |
| `--hrc-risk-cold` | `#4dd0e1` | `#0891b2` | Kältewarnung |
| `--hrc-risk-heat` | `#ff7043` | `#ea580c` | Hitzewarnung |
| `--hrc-track` | `#1e293b` | `#e2e8f0` | Leerer Ring oder Fortschritt |
| `--hrc-border-c` | `color-mix(in srgb, var(--acc) 18%, transparent)` | dito | Rahmenfarbe |
| `--hrc-shadow` | `0 0 24px color-mix(in srgb, var(--acc) 8%, transparent)` | `0 1px 8px rgba(15, 23, 42, 0.08)` | Kartenschatten |

## Form und Abstand

| Token | Wert | Bedeutung |
| --- | --- | --- |
| `--hrc-radius` | `24px` dunkel, `12px` Theme | Eckenradius der Karte |
| `--hrc-border-w` | `1px` | Rahmenbreite |
| `--hrc-space-1` | `4px` | Sehr kleiner Abstand |
| `--hrc-space-2` | `8px` | Kleiner Abstand |
| `--hrc-space-3` | `12px` | Standardabstand |
| `--hrc-space-4` | `16px` | Größerer Abstand |
| `--hrc-space-5` | `24px` | Abschnittsabstand |
| `--hrc-space-6` | `32px` | Großer Abschnittsabstand |

Abstände werden aus dieser Skala gewählt. Zwischenwerte sind nur bei nachgewiesenem Bedarf erlaubt.

## Typografie

| Token | Wert | Bedeutung |
| --- | --- | --- |
| `--hrc-font` | `var(--paper-font-body1_-_font-family, Roboto, sans-serif)` | Grundschrift |
| `--hrc-font-size-xs` | `10px` | Labels, Fußzeilen |
| `--hrc-font-size-sm` | `11px` | Sekundärtext |
| `--hrc-font-size-md` | `13px` | Standardtext |
| `--hrc-font-size-lg` | `16px` | Überschriften in Popups |
| `--hrc-font-size-xl` | `20px` | Große Werte |
| `--hrc-font-size-2xl` | `28px` | Zentrale Werte |
| `--hrc-font-weight-normal` | `400` | Normal |
| `--hrc-font-weight-medium` | `500` | Mittel |
| `--hrc-font-weight-bold` | `600` | Halbfett |

Große Zahlen werden tabellarisch ausgerichtet. Lange Texte werden gekürzt und im Popup vollständig gezeigt.

## Bewegung

| Token | Wert | Bedeutung |
| --- | --- | --- |
| `--hrc-duration-fast` | `120ms` | Kleine Zustandswechsel |
| `--hrc-duration-normal` | `200ms` | Standardübergang |
| `--hrc-duration-slow` | `400ms` | Größere Bewegung |
| `--hrc-ease` | `ease-in-out` | Standardkurve |

Bei `prefers-reduced-motion: reduce` werden Animationen und Übergänge abgeschaltet.

## Ebenen

| Token | Wert | Bedeutung |
| --- | --- | --- |
| `--hrc-z-card` | `1` | Karte |
| `--hrc-z-popup` | `8` | Popup |
| `--hrc-z-toast` | `12` | Hinweis über Popup |

## Theme-Design

Im Theme-Design werden die Tokens aus Home Assistant abgeleitet:

| Token | Quelle |
| --- | --- |
| `--acc` | `var(--primary-color)` |
| `--hrc-bg` | `var(--ha-card-background, var(--card-background-color))` |
| `--hrc-dlg-bg` | `var(--card-background-color)` |
| `--hrc-text` | `var(--primary-text-color)` |
| `--hrc-text2` | `var(--secondary-text-color)` |
| `--hrc-line` | `var(--divider-color)` |
| `--hrc-ok` | `var(--success-color)` |
| `--hrc-warn` | `var(--warning-color)` |
| `--hrc-alert` | `var(--error-color)` |
| `--hrc-heat` | `var(--state-climate-heat-color)` |
| `--hrc-open` | `var(--info-color)` |
| `--hrc-light` | `var(--state-light-active-color)` |
| `--hrc-radius` | `var(--ha-card-border-radius)` |
| `--hrc-border-w` | `var(--ha-card-border-width)` |
| `--hrc-border-c` | `var(--ha-card-border-color, var(--divider-color))` |
| `--hrc-shadow` | `var(--ha-card-box-shadow, none)` |

## Anwendung

```css
:host {
  --acc: #2dd4bf;
  --hrc-bg: #0f172a;
  --hrc-surface: #1e293b;
  --hrc-text: #f8fafc;
  --hrc-text2: #94a3b8;
  --hrc-ok: #4ade80;
  --hrc-warn: #f59e0b;
  --hrc-alert: #ef4444;
  --hrc-radius: 24px;
  --hrc-space-3: 12px;
  --hrc-font-size-md: 13px;
}

.card {
  background: var(--hrc-bg);
  color: var(--hrc-text);
  border-radius: var(--hrc-radius);
  padding: var(--hrc-space-4);
  font-family: var(--hrc-font);
  font-size: var(--hrc-font-size-md);
}

.state-warn {
  color: var(--hrc-warn);
}
```

## Prüfung

- Alle Farben in `dark`, `theme`, `light` und `glass` prüfen.
- Kontrast für Text mindestens 4,5:1, für große Elemente mindestens 3:1.
- Keine festen Hex-Werte in Komponenten, außer in der Token-Definition.
- Keine Tokens ohne Verwendung.
- Neue Tokens dokumentieren und in mindestens zwei Karten einsetzen.
- Reduced Motion testen.
- Abstände und Schriftgrößen auf 320 px Breite prüfen.
