# 2026-12-29: Neue FreshAirIQ Raumkarte ersetzt die alte

## Kontext

Die FreshAirIQ Raumkarte wurde als eigene Karte „(Next)“ auf die Design-Tokens umgestellt. Beide Karten zeigen dieselben Inhalte und haben bis auf `design` dieselben YAML-Schlüssel.

## Optionen

- Beide Karten ausliefern: kein Bruch, aber zwei fast gleiche Karten im Kartenwähler und doppelte Pflege.
- Die neue Karte ersetzt die alte unter demselben Kartentyp: eine Karte, aber andere Messwertfarben in bestehenden Dashboards.

## Entscheidung

- Die neue Karte übernimmt den Typ `custom:shfd-freshairiq-room-card`, den Quellordner und die Dateinamen in `dist/`.
- `custom:shfd-freshairiq-room-card-next` entfällt. Der Typ war nie Teil eines Releases, deshalb gibt es keinen Alias.
- Standard bleibt `theme`.

## Begründung

Die alte Karte folgte bei Hintergrund und Text bereits dem Home-Assistant-Theme. `theme` ist deshalb der nächstliegende Standard; `dark` würde in hellen Dashboards auch die Kartenfläche ändern.

## Folgen

- Ohne eigene Farben wechseln die Messwertfarben von festen Pastelltönen zu den Zustandsfarben des Themes. Release-Text und Kartendoku weisen darauf hin und nennen die alten Werte.
- Die Entscheidungsnotizen vom 2026-12-17 nennen die Karte noch „(Next)“. Gemeint ist diese Karte.
