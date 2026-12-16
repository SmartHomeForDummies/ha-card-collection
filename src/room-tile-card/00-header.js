/* SHFD Room Tile Card (shfd-room-tile-card) | ha-card-collection | 0.13.1-dev
   Raumkachel mit Thermostat, Garagentor oder Sensor-Wert im Zentrum (eigenständig, ohne button-card)

   Aufbau der Datei:
   1. Konstanten, Standard-Icons, Positionen der Symbole (Slots), öffentliche Konfiguration (USER_PATH)
   2. Hilfsfunktionen (Icons, Farben, Batterie, Dauer, Sprache)
   3. Texte der Karte (I18N) und Stile
   4. RoomTileCard: Zustand (Thermostate, Batterien, Tor), Aktionen, Popups, Darstellung
   5. Texte des Editors (ED) und RoomTileCardEditor

   Konfiguration (gruppiert; intern rechnen Karte und Editor mit flachen Schlüsseln, die Umsetzung steht in USER_PATH):
   mode: thermostat (Standard) | garage (Tor mit Warnstufen "offen seit", Öffnen nur mit Bestätigung, confirm_open) | sensor (ein Messwert im Ring)
   sensor: { preset: temperature (Standard) | humidity | co2 | power | custom, entity (co2, custom), min, max (Leistung: Orange ab 80 %, Rot ab 100 % der Skala), icon (Standard an) } · Temperatur und Luftfeuchte nutzen temperature / humidity, Leistung die Leistungssensoren des Raums · Größe des Inhalts: appearance.center_scale
   Temperatureinheit: Alle Temperaturen und Schwellen gelten in der Einheitensystem-Einstellung von Home Assistant (°C oder °F). Standardwerte sind in °C beschrieben und werden bei °F umgerechnet (Fenster-Warnung: Differenz 18 °F / 5,5 °F, Raum mindestens 61 °F; Sensor-Skala 60–90 °F; Farbvorschläge 64 / 75 / 81 °F); Sensoren mit anderer Einheit werden umgerechnet
   thermostats: [climate, ...] alle gleichwertig · door: cover (Garagen-Modus) · batteries: { <climate>: <sensor> } (sonst automatisch: gleiches Gerät, Geräteklasse battery)
   room: { area, filter_by_area, show_name, show_icon, name, icon } · temperature, humidity, vent (in jedem Modus), vent_aware (Standard an: Lüftungsempfehlung als Kontext der Fensterwarnung)
   windows, covers, motion: Listen · schedule, schedule_enabled, comfort, eco · light_labels, heat_label (Standard je Sprache, siehe DEFAULT_LABELS) · scene_labels, switch_labels, power_labels, battery_labels, media_labels, safety_labels (nur Entitäten mit diesen Labels; leer = alle des Raums)
   Labels ausschließen: labels_exclude (global, Entitäten mit diesen Labels erscheinen nirgends) · je Gruppe <gruppe>_exclude_labels (zusätzlich zu den globalen), heat_exclude_labels · Ausschließen schlägt Einschließen · heat_label darf eine Liste sein
   Fenster/Türen, Beschattung, Melder: window_labels, cover_labels, motion_labels (nur diese als Vorschlag und in der Auswahl) und window_exclude_labels, cover_exclude_labels, motion_exclude_labels · Labels zählen an der Entität und an ihrem Gerät
   outdoor: { temperature, cold_diff, heat_diff, min_room_temp } Fenster-Warnung nach Außentemperatur (Standard 10 K / 3 K / 16 °C)
   warn_after / alert_after: { door, window, cover } in Minuten, 0 = Stufe aus (Standard Tor und Fenster 15 / 30, Beschattung aus)
   slots: Belegung der 14 Plätze (type u. a. comfort / eco für die Sollwert-Pills, temp_down / temp_up für die Plus-/Minus-Tasten; je Slot type, entity, unit (Leistung: auto | W | kW), on_is_active (Medien: Zustand „an“ zählt als aktiv, Standard an), label, tap_action, hold_action, state_colors, ranges, color)
   colors: { ring, risk, door, vent: { states, ranges, base }, battery: { ranges, base }, temperature: { ranges, base }, humidity: { ranges, base }, sensor: { ranges, base } }
           ranges: [{ above, color }] (Batterie: [{ below, color }]), base = Grundfarbe; Farben immer als Hex. Standardfarben sind CSS-Variablen (--hrc-ok, ...), im Theme-Design die Farben des Dashboards.
   icons: { window, window_open, light, ... } · appearance: { design (dark | theme | light | glass), accent, icon_size, text_size, icon_style (none | circle | rounded), font (theme | sans | rounded | serif | mono | condensed | custom), font_custom, value_weight (300–700, Standard 600), ring_width (Standard 4, 0 = ohne Ring), center_scale (Standard 100 %), sub_row (Standard an), temp_buttons, radius, border_width, border_color, background, opacity, blur, shadow }
   Der Editor zeigt Standardwerte an, gespeichert werden nur Abweichungen. Veraltete flache Schlüssel (z. B. climate, card_radius) setzt die Karte nicht um: sie meldet Schlüssel und neuen Namen;
   der Editor übernimmt sie beim nächsten Ändern in die neue Struktur.
   Sprache: Deutsch, wenn Home Assistant auf Deutsch läuft, sonst Englisch.
   Tastatur: Tab erreicht alle Symbole; Enter/Leertaste = Tippen, Umschalt + Enter/Leertaste = langer Druck; Escape schließt Popups. */

// Endet die Version auf -dev, hängt der Build die Commit-ID an (+<commit>) und die Karte zeigt oben mittig ein Badge.
// Zum Release das -dev entfernen.
const VERSION = '0.13.1-dev';
const BUILD = buildInfo(VERSION);

const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

