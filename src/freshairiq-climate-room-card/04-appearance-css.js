// Per-instance appearance. No overrides means the original responsive CSS and
// theme border/shadow remain untouched. Colors and layout never change data.
const CLIMATE_SHADOW_PRESETS = Object.freeze({
  subtle: { label: 'Dezent', value: '0 1px 3px rgba(0, 0, 0, 0.18)' },
  soft: { label: 'Weich', value: '0 4px 12px rgba(0, 0, 0, 0.22)' },
  strong: { label: 'Deutlich', value: '0 8px 24px rgba(0, 0, 0, 0.30)' },
  floating: { label: 'Schwebend', value: '0 12px 32px rgba(0, 0, 0, 0.35)' },
});
function climateAppearanceCss(value) {
  const object = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  const error = (path, message) => { throw Error(path + ': ' + message); };
  const shape = (v, path, keys) => {
    if (v === undefined) return {};
    if (!object(v)) error(path, tr('muss ein Objekt sein.'));
    for (const k of Object.keys(v)) if (!keys.includes(k)) error(path + '.' + k, tr('unbekannte Option.'));
    return v;
  };
  const a = shape(value, 'appearance', ['padding', 'section_spacing', 'dividers', 'background', 'border', 'shadow', 'action_background', 'ventilation_indicator']);
  const d = shape(a.dividers, 'appearance.dividers', ['enabled', 'width', 'color']);
  const bg = shape(a.background, 'appearance.background', ['mode', 'color']);
  const b = shape(a.border, 'appearance.border', ['enabled', 'width', 'color', 'radius']);
  const s = shape(a.shadow, 'appearance.shadow', ['mode', 'value']);
  const dimension = (n, path, max = 100) => {
    if (n !== undefined && (typeof n !== 'number' || !Number.isFinite(n) || n < 0 || n > max)) error(path, tr('muss eine Zahl zwischen 0 und ') + max + tr(' sein.'));
    return n;
  };
  const boolean = (n, path) => { if (n !== undefined && typeof n !== 'boolean') error(path, tr('muss true oder false sein.')); };
  const css = (v, property, path) => {
    if (v === undefined) return;
    if (typeof v !== 'string' || !v.trim() || v.length > 512 || /[;{}<>\\]/.test(v)
        || /\/\*|\*\/|url\s*\(|expression\s*\(|@/i.test(v) || !CSS.supports(property, v.trim())) error(path, tr('ungültiger CSS-Wert.'));
    return v.trim();
  };
  const mode = (v, options, path) => { if (v !== undefined && !options.includes(v)) error(path, tr('ungültige Auswahl.')); };
  boolean(a.ventilation_indicator, 'appearance.ventilation_indicator');
  const ab = shape(a.action_background, 'appearance.action_background', ['enabled', 'scope', 'colors']);
  boolean(ab.enabled, 'appearance.action_background.enabled');
  mode(ab.scope, ['card', 'room'], 'appearance.action_background.scope');
  const abColors = shape(ab.colors, 'appearance.action_background.colors', Object.keys(ACTIONS).filter(k => k !== 'unknown'));
  for (const [k, v] of Object.entries(abColors)) if (typeof v !== 'string' || (v !== '' && !validColor(v))) error('appearance.action_background.colors.' + k, tr('ungültiger Farbwert.'));
  const padding = dimension(a.padding, 'appearance.padding');
  const spacing = dimension(a.section_spacing, 'appearance.section_spacing');
  dimension(d.width, 'appearance.dividers.width', 10); boolean(d.enabled, 'appearance.dividers.enabled');
  dimension(b.width, 'appearance.border.width', 10); dimension(b.radius, 'appearance.border.radius'); boolean(b.enabled, 'appearance.border.enabled');
  css(d.color, 'color', 'appearance.dividers.color'); css(b.color, 'color', 'appearance.border.color');
  const bgColor = css(bg.color, 'color', 'appearance.background.color');
  const customShadow = css(s.value, 'box-shadow', 'appearance.shadow.value');
  mode(bg.mode, ['theme', 'transparent', 'custom'], 'appearance.background.mode');
  mode(s.mode, ['default', 'none', ...Object.keys(CLIMATE_SHADOW_PRESETS), 'custom'], 'appearance.shadow.mode');
  if (bg.mode === 'custom' && bgColor === undefined) error('appearance.background.color', tr('erforderlich für einen eigenen Hintergrund.'));
  if (s.mode === 'custom' && customShadow === undefined) error('appearance.shadow.value', tr('erforderlich für einen eigenen Schatten.'));
  const rules = [], card = [];
  if (padding !== undefined) {
    rules.push(`.section{padding:${padding}px}.title,.header{padding-left:${padding}px;padding-right:${padding}px}`);
  }
  if (spacing !== undefined) {
    rules.push(`.section+.section,.header+.section,.section+.header{margin-top:${spacing}px}.child{margin-top:${14 + spacing}px}`);
  }
  if (Object.keys(d).length) {
    rules.push(`.section+.section,.header+.section,.section+.header,.child{border-top:${d.enabled === false || d.width === 0 ? 'none' : `${d.width ?? 1}px solid ${d.color || 'var(--divider-color,#ffffff18)'}`}}`);
  }
  if (bg.mode) card.push(`background:${bg.mode === 'custom' ? bgColor : bg.mode === 'transparent' ? 'transparent' : 'var(--ha-card-background,var(--card-background-color))'}`);
  if (b.radius !== undefined) card.push(`border-radius:${b.radius}px`);
  if (b.enabled !== undefined || b.width !== undefined || b.color !== undefined) {
    card.push(`border:${b.enabled === false || b.width === 0 ? 'none' : `${b.width ?? 1}px solid ${b.color || 'var(--ha-card-border-color,var(--divider-color))'}`}`);
  }
  // "default" keeps the existing ha-card theme shadow, not the Room Card's
  // different default shadow. Presets and custom values are identical in both.
  if (s.mode === 'none') card.push('box-shadow:none');
  else if (s.mode === 'custom') card.push(`box-shadow:${customShadow}`);
  else if (CLIMATE_SHADOW_PRESETS[s.mode]) card.push(`box-shadow:${CLIMATE_SHADOW_PRESETS[s.mode].value}`);
  if (card.length) rules.push(`ha-card{${card.join(';')}}`);
  return rules.join('\n');
}

