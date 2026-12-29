// Build-Kennung: BUILD_ID setzt der Build. Endet die Version auf -dev, hängt buildInfo die Kennung als +<commit> an.
// Nur solche Entwicklungsstände zeigen das Badge. Release-Versionen ohne -dev bleiben unverändert.
const buildInfo = (version) => {
  const v = String(version);
  const dev = /-dev(?:[.+]|$)/.test(v);
  return { dev, id: BUILD_ID, full: dev ? `${v}+${BUILD_ID}` : v };
};
