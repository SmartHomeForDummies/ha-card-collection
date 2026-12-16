## Zusammenfassung

<!-- Was ändert sich und warum? -->

## Art der Änderung

- [ ] Neue Karte
- [ ] Änderung an bestehender Karte
- [ ] Design-Token oder Gestaltungsprinzip
- [ ] Dokumentation oder Tooling
- [ ] Bugfix

## Gestaltungsprinzipien

- [ ] `docs/entwicklung/karten-howto.md` und `design-tokens.md` gelesen
- [ ] Bestehende Bausteine und Tokens wiederverwendet
- [ ] Keine festen Farben, Abstände oder Radien außerhalb der Tokens (einzige Ausnahme: Dev-Badge)
- [ ] Themen `dark`, `theme`, `light` und `glass` geprüft
- [ ] Zustände normal, Hinweis, Warnung und kritisch geprüft
- [ ] Lesbarkeit und Kontrast geprüft
- [ ] Responsivität geprüft
- [ ] Bewusste Abweichung begründet und dokumentiert

## Design-Tokens

- [ ] Tokens verwendet
- [ ] Keine duplizierten Token-Definitionen in Karten-Styles
- [ ] Bei Token-Änderung: `design-tokens.md` und `design-tokens.css` aktualisiert
- [ ] Bei Token-Änderung: alle betroffenen Karten geprüft
- [ ] `node scripts/check-tokens.mjs` ohne Fehler (`HEX`, `RISK_COLORS` und `VENT_GROUPS` stimmen mit dem CSS überein)

## Version und Build

- [ ] `VERSION` passt zum Stand: `-dev` nur während der Entwicklung
- [ ] Vor dem Merge nach `main`: `-dev` entfernt und den Bot-Commit mit dem neuen `dist/` abgewartet
- [ ] `dist/` nicht von Hand geändert

## Tests

- [ ] Build erfolgreich
- [ ] Deutsch und Englisch geprüft
- [ ] Celsius und Fahrenheit geprüft, falls relevant
- [ ] Keine Konsolenfehler
- [ ] Screenshots für die relevanten Themen angehängt

## Dokumentation

- [ ] DE/EN-Doku aktualisiert
- [ ] How-To bei allgemeinen Regeln aktualisiert
- [ ] Entscheidungsnotiz bei Abweichungen ergänzt
- [ ] Änderungslog bei sichtbaren Änderungen aktualisiert

## Risiken und offene Punkte

<!-- Bekannte Einschränkungen, Folgemaßnahmen oder offene Fragen -->
