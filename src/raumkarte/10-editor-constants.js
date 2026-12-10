const RAUM_EDITOR_SECTIONS = [
  {
    key: "status_items",
    title: "Status",
  },
  {
    key: "szenen",
    title: "Szenen",
    domain: "scene",
    fields: [
      ["entity", "Szene", { entity: { domain: "scene" } }],
      ["name", "Anzeigename", { text: {} }],
      ["icon_color", "Icon-Farbe, z. B. orange", { text: {} }],
    ],
  },
  {
    key: "lampen",
    title: "Lampen",
    domain: "light",
  },
  {
    key: "schalter",
    title: "Schalter",
    domain: "switch",
    extraFields: [
      ["icon", "Icon", { icon: {} }],
    ],
  },
  {
    key: "rolllaeden",
    title: "Rollläden",
    domain: "cover",
  },
  {
    key: "thermostate",
    title: "Thermostate",
    domain: "climate",
  },
  {
    key: "mediaplayer",
    title: "Mediaplayer",
    domain: "media_player",
  },
  {
    key: "wecker",
    title: "Wecker",
    domain: "input_datetime",
    extraFields: [
      [
        "lichtwecker",
        "Lichtwecker-Automation",
        { entity: { domain: "automation" } },
      ],
      ["lichtwecker_name", "Name des Lichtweckers", { text: {} }],
    ],
  },
];

const RAUM_SECTION_DOMAINS = {
  status_items: ["binary_sensor", "sensor", "lock", "fan", "climate"],
  szenen: ["scene", "script"],
  lampen: ["light"],
  schalter: ["switch"],
  rolllaeden: ["cover"],
  thermostate: ["climate"],
  mediaplayer: ["media_player"],
  wecker: ["input_datetime"],
};

const RAUM_LAYOUT_DEFAULTS = {
  status_items: 3,
  wecker: 1,
  szenen: 3,
  lampen: 2,
  schalter: 3,
  rolllaeden: 1,
  thermostate: 2,
  mediaplayer: 1,
};

const RAUM_CUSTOM_DOMAINS = [
  "light",
  "switch",
  "scene",
  "cover",
  "climate",
  "media_player",
  "sensor",
  "binary_sensor",
  "input_boolean",
  "input_datetime",
  "automation",
  "script",
  "button",
  "lock",
  "fan",
  "humidifier",
  "vacuum",
  "camera",
  "number",
  "select",
  "text",
  "weather",
];

const RAUM_STATUS_KINDS = [
  { value: "window", label: "Fenster" },
  { value: "door", label: "Tür" },
  { value: "motion", label: "Bewegung / Anwesenheit" },
  { value: "smoke", label: "Rauchmelder" },
  { value: "lock", label: "Schloss" },
  { value: "temperature", label: "Temperatur" },
  { value: "humidity", label: "Luftfeuchtigkeit" },
  { value: "ventilation", label: "Lüftungsempfehlung" },
];

const RAUM_STATUS_STATE_LABELS = {
  on: "An / Offen / Alarm",
  off: "Aus / Geschlossen / OK",
  locked: "Verriegelt",
  unlocked: "Entriegelt",
  locking: "Wird verriegelt",
  unlocking: "Wird entriegelt",
  jammed: "Klemmt",
  open: "Offen",
  opening: "Wird geöffnet",
  wait: "Warten",
  ventilate: "Lüften",
  ok: "OK",
  do_not_ventilate: "Nicht lüften",
  close: "Schließen",
};
