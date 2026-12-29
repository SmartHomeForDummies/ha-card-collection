# 2026-12-17: Theme als Standard-Design für neue Karten

## Kontext

Die FreshAirIQ Raumkarte (Next) ist die erste neue Karte, die die gemeinsamen Design-Tokens nutzt. Die How-To und `design-tokens.md` nennen `dark` als Standarddesign. Die alte FreshAirIQ-Karte folgt dagegen dem Home-Assistant-Theme, und viele Nutzer erwarten, dass sich eine neue Karte ohne Einstellung in ihr Dashboard einfügt.

## Optionen

- `dark` für alle Karten als Standard beibehalten: einheitlich, aber die Karte passt sich nicht an helle oder eigene Themes an.
- `theme` als Standard für alle Karten, auch für bestehende: einheitlich, ändert aber das Aussehen der Room Tile Card und der House Status Card bei bestehenden Nutzern ohne Ankündigung.
- `theme` als Standard nur für neue Karten, bestehende Karten bleiben bei `dark`: kein stiller Bruch, vorübergehend zwei Standards.

## Entscheidung

- Neue Karten starten mit dem Design `theme`. Der Editor bietet `theme`, `dark`, `light` und `glass` an; bei `theme` wird der Schlüssel `design` nicht gespeichert.
- Unbekannte Werte für `design` gelten bei neuen Karten als `theme`.
- Die Room Tile Card und die House Status Card behalten `dark` als Standard, bis sie eigens umgestellt werden.
- Die FreshAirIQ Raumkarte (Next) ist die erste Karte mit diesem Standard.

## Begründung

Theme-Treue ist ein Gestaltungsprinzip der How-To (Prinzip 6). Eine Umstellung bestehender Karten wäre eine stille Änderung ihres Aussehens und braucht eine eigene Ankündigung. Deshalb gilt der neue Standard zunächst nur für neue Karten.

## Folgen

- Die How-To (Abschnitt „Designs und Gestaltung“ in `docs/entwicklung/howto/gestaltung.md` und Änderungslog) und `design-tokens.md` nennen den neuen Standard für neue Karten.
- Bis zu einer Umstellung der bestehenden Karten gibt es zwei Standards. Die Kartendoku nennt den jeweils gültigen.
- Unter `theme` zeigen die Lüftungsfarben `--hrc-v-*` die Farben des Home-Assistant-Themes statt der Pastelltöne. Die Kacheln wirken dort satter.
- Offen: Ob die bestehenden Karten später ebenfalls auf `theme` umgestellt werden.
