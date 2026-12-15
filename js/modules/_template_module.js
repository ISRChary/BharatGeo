/**
 * BHARATGEO MODULE TEMPLATE — Copy this file to create Modules #10 to #53!
 * Steps to activate a new module:
 *   1. Copy this file to js/modules/<module_id>.js and populate your array.
 *   2. Add <script src="js/modules/<module_id>.js"></script> in index.html BEFORE registry.js.
 *   3. In js/modules/registry.js, set active: true and count: YOUR_DATA.length.
 *   4. Wire its pin layer in js/core/mapEngine.js (renderOverlayLayers) & dataset in js/core/quizEngine.js.
 */

const TEMPLATE_DATA = [
  {
    id: "TPL_01",
    name: "Example Site Name",
    stateId: "OD",               // 2-letter code matching STATES_META.id
    state: "Odisha",
    region: "Eastern",
    category: "Category Tag",
    coords: [85.32, 19.71],      // [longitude, latitude]
    localImg: "assets/images/template/TPL_01.webp",
    fact: "Concise 1-line summary shown in Study Mode.",
    upscNote: "High-yield UPSC Prelims trap / PYQ / current affairs pointer."
  }
];
