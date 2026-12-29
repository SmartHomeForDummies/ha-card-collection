# 2026-12-17: Gemeinsame Editor-Felder statt ha-form

## Kontext

Die Room Tile Card und die House Status Card bauen ihre Editoren mit dem Home-Assistant-Formular `ha-form` und dessen Selektoren. Die FreshAirIQ Raumkarte (Next) nutzt stattdessen eigene Felder: Zahlenfeld, Textfeld und Farbfeld mit Prüfung, Fehlerhinweis und Zurücksetzen. Der Grund sind Anforderungen, die `ha-form` nicht direkt abdeckt: Farben als Design-Token (`var(--hrc-v-red)`, `color-mix(...)`) mit Hex-Anzeige, eine Zurücksetzen-Schaltfläche je Feld mit Statustext („Automatisch: 16 px“) und Farbbereichslisten.

## Optionen

- Eigene Felder in der Next-Karte lassen und nur dokumentieren: wenig Aufwand, aber jede neue Karte müsste sie erneut kopieren.
- Die Next-Karte auf `ha-form` umbauen: einheitlich mit den älteren Karten, aber Token-Farben mit Hex-Anzeige und das Zurücksetzen je Feld gingen verloren oder müssten daneben neu gebaut werden.
- Die eigenen Felder als gemeinsamen Baustein auslagern: die Next-Karte ändert sich nicht, künftige Karten können die Felder nutzen.

## Entscheidung

- Die eigenen Felder bleiben und liegen als Mixin in `src/shared/editor-inputs.js`: `_button`, `_fieldError`, `_numberControl`, `_text`, `_colorInput`.
- Der Build bindet die Datei in die Next-Karte ein. Der Editor hängt sie nach der Klassendefinition mit `Object.assign(Editor.prototype, SHFD_EDITOR_INPUTS)` an.
- Kartenspezifisches bleibt in der Karte: Vorschlagslisten und Hinweise zu Entitäten über die Hooks `_bindEntityInput` und `_entityNote`.
- Die Room Tile Card und die House Status Card bleiben unverändert bei `ha-form`.

## Begründung

Die How-To verlangt, vor neuer Logik gemeinsame Bausteine zu prüfen und Kopien zu vermeiden. Der Baustein wird bereits mit der ersten Nutzung ausgelagert, damit die nächste neue Karte ihn ohne Kopie verwenden kann. Das weicht vom Grundsatz ab, einen gemeinsamen Baustein erst bei der zweiten Karte einzuführen, und ist hiermit begründet: Die Felder sind eigenständig und die Auslagerung ändert das Verhalten der Next-Karte nicht.

## Folgen

- Neue Karten nutzen `src/shared/editor-inputs.js`, wenn sie Token-Farben oder Zurücksetzen je Feld brauchen. Sonst gilt `ha-form`.
- Der Baustein braucht die globalen Funktionen `tr`, `el`, `validColor` und `tokenHex` und am Editor die Methode `_emit`. Die Karte liefert die englischen Texte der verwendeten `tr()`-Texte.
- Offen: Ob die älteren Karten später ebenfalls auf die gemeinsamen Felder wechseln.
