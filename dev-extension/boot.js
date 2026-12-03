// Runs after guidyy.global.js (window.Guidyy) and flows.js (GUIDYY_FLOWS).
Guidyy.init({
  flows: globalThis.GUIDYY_FLOWS,
  language: "en",
  languages: ["en", "hi"],
  color: "#0b5fd9",
  onEvent: (e) => console.debug("[guidyy]", e),
});
