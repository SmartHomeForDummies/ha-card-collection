window.customCards = window.customCards || [];

if (
  !window.customCards.some(
    (card) => card.type === "shfd-room-card"
  )
) {
  window.customCards.push({
    type: "shfd-room-card",
    name: "Raumkarte",
    description:
      "Dashboard-unabhängige Raumkarte mit Status, Licht, Szenen, " +
      "Heizung, Medien, Rollläden und Wecker.",
    preview: false,
  });
}

console.info("SHFD Room Card loaded");

/* Room Card editor */

