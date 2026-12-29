# How-To: Verhalten der Karte

Datenschutz, Automatik, Defaults, Editor, Zustände, Sprache, Einheiten und Abkündigungen. Teil der [How-To: Neue Karten entwickeln](../karten-howto.md).

## Lokaler Betrieb und Datenschutz

Karten funktionieren vollständig lokal. Sie senden keine Daten an Dritte. Verbindungen gehen ausschließlich an die lokale Home-Assistant-Instanz, etwa über `callWS` oder `callService`.

- Keine Telemetrie, kein Analytics, keine Crash-Reports an externe Dienste.
- Keine externen CDNs, Schriftarten, Icons oder Bilder. Alle Ressourcen liegen im Repository oder in Home Assistant.
- Keine Anfragen an Cloud-Dienste, außer der Nutzer richtet sie ausdrücklich selbst ein.
- Keine Speicherung personenbezogener Daten außerhalb der Home-Assistant-Konfiguration.
- Keine versteckten Downloads oder Nachladen von Code zur Laufzeit.
- Hintergrundbilder nur über lokale Pfade (`/local/`, `/media/`, `/api/image/`), keine Internetadressen.
- Wenn eine Funktion ohne externe Quelle nicht möglich ist, wird das klar dokumentiert und ist standardmäßig aus.

## Automatische Befüllung und Filter

Karten sollen sich möglichst weit selbst aus der Home-Assistant-Struktur befüllen. Der Nutzer soll nur eingreifen, wo es fachlich nötig ist.

- Bereich, Geräteklasse, Domain und Labels als Grundlage der Automatik verwenden.
- Bei Raumkarten den Raum bzw. Bereich als zentrale Angabe nutzen.
- Leere Filter bedeuten „alle passenden Entitäten“, nicht „keine“.
- Einschluss- und Ausschlussfilter klar trennen. Ausschluss gewinnt gegen Einschluss.
- Globale und gruppenspezifische Filter kombinieren.
- Bereits ausdrücklich gewählte Entitäten nicht durch eine Automatik überschreiben.
- Eine Aktion „Neu zuordnen“ anbieten, die die Automatik bewusst erneut ausführt.
- Vor dem Speichern eine Vorschau zeigen, welche Entitäten betroffen sind.
- Bei fehlender Bereichszuordnung einen verständlichen Hinweis geben.

## Konfiguration und Defaults

Feste Werte im Code sind die Ausnahme. Sinnvolle Einstellungen werden im Editor zugänglich, mit einem klaren Standardwert.

- Defaults im Code zentral definieren und im Editor anzeigen.
- Nur Abweichungen vom Standard speichern.
- Häufige Einstellungen sichtbar anbieten; seltene unter „Erweitert“.
- Keine Einstellung verstecken, die das Verhalten wesentlich verändert.
- „Auf Standard zurücksetzen“ für die gesamte Karte und, wo sinnvoll, je Abschnitt anbieten.
- Ein Reset entfernt nur die zugehörigen Abweichungen, nicht Entitäten oder eigene Inhalte.
- Nach einem Reset muss die Karte ohne weiteren Eingriff wieder funktionieren.
- Technische Grenzen und ungültige Werte im Editor prüfen und erklären.

## Editor

Die Konfiguration erfolgt über den visuellen Editor. YAML ist eine Alternative, nicht der primäre Weg.

- Der Aufbau ist bei allen Karten gleich: umrandete, aufklappbare Bereiche mit Icon links und Pfeil rechts. Gleiche Themen haben das gleiche Icon, zum Beispiel Wetter `mdi:weather-partly-cloudy` und Darstellung `mdi:palette-outline`. Der Bereich für Design, Farben, Größen und Abstände heißt immer „Darstellung“ (englisch „Appearance“).
- Der Editor zeigt Standardwerte an, speichert aber nur Abweichungen.
- Felder werden nach Aufgabe gruppiert: Raum, Modus, Entitäten, Filter, Darstellung.
- Nicht relevante Felder werden ausgeblendet, nicht deaktiviert.
- Jedes Feld hat Label und Hilfetext in beiden Sprachen.
- Änderungen werden als Vorschau gezeigt und erst mit „Speichern“ übernommen.
- Alte oder flache Schlüssel werden erkannt und mit einem Hinweis auf den neuen Namen abgewiesen.
- Der Editor darf eine ältere Konfiguration öffnen und beim nächsten Speichern in die aktuelle Struktur schreiben.
- Entitätsauswahl nach Bereich und Geräteklasse filtern; Labels als zusätzliche Filter anbieten.

## Zustände, Schwellen und Warnstufen

Warnlogik wird einheitlich aufgebaut:

- Stufen: normal, Hinweis, Alarm. Nicht jede Anzeige braucht alle Stufen.
- Eine Stufe `0` schaltet sie ab, sofern sie konfigurierbar ist.
- Zeitstufen in Minuten, Werte mit Einheit in der Doku nennen.
- Erst den Zustand prüfen, dann die Dauer, dann die Farbe bestimmen.
- Kritische Zustände dürfen nicht nur über Farbe erkennbar sein: Icon, Text oder Markierung ergänzen.
- Schwellen und Defaults an einer Stelle im Code definieren und im Editor sowie in der Doku daraus ableiten.

## Zweisprachigkeit

Jede neue Karte ist von Anfang an zweisprachig. Deutsch und Englisch werden nicht nachträglich ergänzt.

- Die Sprache kommt aus Home Assistant: `de`, wenn die HA-Sprache mit `de` beginnt, sonst `en`.
- Alle sichtbaren Texte stehen in einer Sprachtabelle, nicht direkt im Rendering.
- Die Tabellen haben identische Schlüssel in beiden Sprachen. Fehlt ein Schlüssel, ist das ein Fehler.
- YAML-Schlüssel, Entitäts-IDs und Zustände von Home Assistant werden nicht übersetzt.
- Editor-Beschriftungen, Hilfetexte, Fehlermeldungen, Popups und Leerzustände sind ebenfalls zweisprachig.
- Zahlen, Datum und Dauer werden über `Intl` bzw. `toLocaleString` mit der aktiven Sprache formatiert.

Beispiel für den Aufbau:

```js
const I18N = {
  de: { title: 'Raumklima', open: 'Offen', offline: 'Offline' },
  en: { title: 'Room climate', open: 'Open', offline: 'Offline' },
};
```

## Temperatur und Einheiten

Die Karte folgt dem Einheitensystem von Home Assistant. Standardwerte werden in Celsius beschrieben und bei Fahrenheit umgerechnet.

- Systemeinheit über `hass.config.unit_system.temperature` lesen.
- Sensoren mit eigener Einheit (`°C`, `°F`) umrechnen, bevor verglichen wird.
- Temperaturdifferenzen anders behandeln als Absolutwerte: Differenz mal 1,8, absoluter Wert plus 32.
- Standardwerte für Fahrenheit bewusst runden, z. B. 18 °F Differenz und 61 °F Raum-Untergrenze.
- Eigene YAML-Werte werden bei einem Systemwechsel nicht automatisch umgerechnet. Das muss in der Doku stehen.
- Bei Leistung, Energie, Druck und anderen Einheiten genauso vorgehen: Einheit am Sensor lesen, in eine Basiseinheit umrechnen, erst dann summieren oder vergleichen.

## Abkündigungen

- Öffentliche Schlüssel werden nicht still entfernt.
- Abkündigungen werden in Doku und Release-Text genannt, mit Ersatz und Zeitraum.
- Der Editor erkennt alte Schlüssel und bietet einen Migrationshinweis.
- Entfernt wird erst in einer passenden Major-Version oder nach einem klar dokumentierten Zeitraum.
