window.customCards = window.customCards || [];

if (
  !window.customCards.some(
    (card) => card.type === "custom:raum-karte"
  )
) {
  window.customCards.push({
    type: "custom:raum-karte",
    name: "Raumkarte",
    description:
      "Dashboard-unabhängige Raumkarte mit Status, Licht, Szenen, " +
      "Heizung, Medien, Rollläden und Wecker.",
    preview: false,
  });
}

console.info("SHFD Room Card loaded");

/* Room Card editor */

