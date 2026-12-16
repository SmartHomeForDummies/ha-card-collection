/* SHFD House Status Card (shfd-house-status-card) | ha-card-collection | 1.1.0-dev
   Hausstatus: Kopfzeile (Wetter, Energie), Geräte im Haus, bis zu 20 Kacheln im frei belegbaren Raster, aufklappbare Details und Popups.
   Füllt sich automatisch aus Bereichen, Geräteklassen und Labels (wie die Room Tile Card). Konfiguration nur über den Karteneditor.

   Aufbau der Datei:
   1. Konstanten: Kacheln (CATS, TILE_*), Vorlagen (PRESETS), Wetterstation, Geräte im Haus, Farben (PALETTE)
   2. Hilfsfunktionen (Sprache, Zahlen, Dauer, Farben, Symbole)
   3. Texte der Karte (I18N) und Texte des Editors (ED), je Deutsch und Englisch; Sprache: Deutsch, wenn Home Assistant auf Deutsch läuft, sonst Englisch
   4. Stile (STYLE)
   5. ShfdHouseStatusCard: Daten sammeln, Kacheln, Popups, Kopfzeile, Energiefluss, Geräte im Haus, Wetter
   6. ShfdHouseStatusCardEditor

   Konfiguration (Schlüssel der Karte; gespeichert werden nur Abweichungen vom Standard):
   Filter:    rooms · rooms_exclude: [area_id] · labels_exclude: [label_id] · <kachel>_labels / <kachel>_exclude_labels · doors_quiet_labels (Innentüren: im Popup, ohne Hinweis/Alarm)
   Kacheln:   layout_v (intern, vom Editor gesetzt) · layout: [kachel | "", ...] Belegung des Rasters in Reihenfolge (leere Plätze = "") · columns (1–6)
              Kacheln: windows (window/opening), doors (door), covers; locks nimmt lock und binary_sensor mit device_class lock lesend auf, lights, batteries, smoke, water, garage, locks, presence, motion, switches, media, awnings, thermostats, power, air, automations, scripts, offline
              autohide: [kachel] nur bei Aktivität zeigen · section_order: [weather, energy, alarm, appliances, tiles, summary] · section_hidden: [bereiche] · expanded
   Schwellen: battery_threshold · battery_critical · windows_/doors_/garage_warn_after und _alert_after (Min) · recent_hours · power_min / power_warn / power_alert / power_exclude
              air_co2_*, air_pm_*, air_hum_* (warn / alert), air_fallback · offline_after, offline_exclude_integrations (Geräteverfügbarkeit)
   Alarm:     alarm_entity (alarm_control_panel) · eigener Bereich über den Kacheln, Tipp öffnet den Dialog
   Wetter:    weather · station_device, st_* (Wetterstation, erkannte Sensoren sind vorbelegt) · storm_gust · heavy_rain
   Energie:   flow_min_power / loss_min_solar / loss_max_pct / loss_warn_pct / share_min_pct / soc_alert / soc_warn (Schwellen) · energy_device (erkennt Sensoren und Pfade, z. B. S-INV) · energy_flow · sun_arc (Sonnenbogen hinter dem Energiefluss) · sun_times (Auf-/Untergang) · sun_night (Mond und Sterne) · solar_power, inverter_ac, solar_today, solar_forecast · battery, battery_power, battery_power_invert, battery_charge, battery_discharge, battery_capacity · grid_power, grid_power_invert, grid_import, grid_export · house_power, house_today
   Geräte:    appliance_devices: [device_id] · appliance_map: { <device_id>: { <rolle>: entity, _states: { run|pause|wait|done|fault: [Statuswerte] }, _icon: mdi:… } }
   Darstellung: update_interval (Sek., 0 = bei jeder Änderung, Standard 1) · design (dark | theme | light | glass), accent, calm, image, image_size, image_position, image_dim, name_mode, name_strip_area
              Vorlage (Editor-Auswahl, setzt nur die Schlüssel): tile_style, tile_fill, tile_tint, badge_style, radius, tile_gap, scale, autohide
              col_<kachel>_<zustand> (Farbe) · ico_<kachel>_<zustand> (Symbol)
*/

