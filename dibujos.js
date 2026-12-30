// Dibujos provisionales: se usan mientras un elemento no tenga foto.
const DIBUJOS = (() => {
  const svg = (fondo, dentro) =>
    `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${fondo}" d="M0 0h100v100H0z"/>${dentro}</svg>`;
  const veces = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  // Corona de n pétalos alrededor de (x, y)
  const corona = (n, rx, ry, dist, color, giro = 0, x = 50, y = 50, borde = "none") =>
    veces(n, i => `<ellipse cx="${x}" cy="${y - dist}" rx="${rx}" ry="${ry}" fill="${color}" stroke="${borde}" stroke-width=".7" transform="rotate(${giro + i * 360 / n} ${x} ${y})"/>`);
  const punta = (n, d, color, giro = 0, borde = "none") =>
    veces(n, i => `<path d="${d}" fill="${color}" stroke="${borde}" stroke-width=".8" transform="rotate(${giro + i * 360 / n} 50 50)"/>`);
  const disco = (r, color, x = 50, y = 50) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const hoja = "M50 50C62 30 82 24 97 32C92 48 72 58 50 50Z";

  const pastel = (fondo, pan, crema, capa, adorno) => svg(fondo,
    `<ellipse cx="50" cy="82" rx="42" ry="7" fill="#fff"/><ellipse cx="50" cy="81" rx="34" ry="4" fill="#0002"/>
     <path d="M20 42h60v38H20z" fill="${pan}"/><path d="M20 53h60v4H20zM20 66h60v4H20z" fill="${crema}"/>
     <path d="M20 44L58 28L80 42V47Q76 55 72 47Q67 44 63 49Q58 58 53 48Q48 44 43 49Q38 55 33 48Q27 45 24 50Q20 53 20 46Z" fill="${capa}"/>${adorno}`);
  const bolas = (color, r = 5) => disco(r, color, 40, 36) + disco(r, color, 54, 32) + disco(r, color, 66, 38);
  const fresa = (x, y) => `<path d="M${x - 8} ${y}Q${x} ${y - 7} ${x + 8} ${y}Q${x + 6} ${y + 11} ${x} ${y + 14}Q${x - 6} ${y + 11} ${x - 8} ${y}Z" fill="#e0263c"/><path d="M${x - 6} ${y - 2}L${x} ${y - 8}L${x + 6} ${y - 2}L${x} ${y + 2}Z" fill="#3f8f3a"/>`;

  return {
    rosa: () => svg("#f8c9c4", punta(3, hoja, "#3d7a4a", 20) + corona(5, 17, 17, 17, "#b3122f", 0, 50, 50, "#8d0c23") + corona(5, 13, 13, 11, "#cf1f3f", 36, 50, 50, "#9c1029") + corona(4, 9, 10, 6, "#e23a56", 10, 50, 50, "#a81630") +
      `<path d="M50 50q3-4 5 0q1 6-6 6q-8-1-6-9q3-8 12-5" fill="none" stroke="#8d0c23" stroke-width="1.8" stroke-linecap="round"/>`),
    tulipan: () => svg("#ffe07a", `<path d="M50 55V100" stroke="#3f8a45" stroke-width="5"/><path d="M50 98C28 90 22 72 22 58C38 66 48 80 50 98ZM51 98C70 92 78 78 78 64C64 70 54 82 51 98Z" fill="#4fa055"/>
      <path d="M28 22C38 26 42 32 42 60H50C30 62 26 44 28 22ZM72 22C62 26 58 32 58 60H50C70 62 74 44 72 22Z" fill="#d3246a"/><path d="M50 12C68 30 66 62 50 62C34 62 32 30 50 12Z" fill="#f04a8a"/>`),
    girasol: () => svg("#8fd0f0", punta(16, "M50 6Q59 22 50 40Q41 22 50 6Z", "#f0a500", 11) + punta(16, "M50 9Q58 24 50 40Q42 24 50 9Z", "#ffcb1f") + disco(18, "#5a3216") + corona(16, 1.3, 1.3, 14, "#a5672c") + corona(11, 1.3, 1.3, 9, "#a5672c") + corona(6, 1.3, 1.3, 4, "#a5672c")),
    lirio: () => svg("#35664f", punta(3, "M50 50C30 34 38 14 50 4C62 14 70 34 50 50Z", "#f7dbe6", 60, "#dba4ba") + punta(3, "M50 50C30 34 38 14 50 4C62 14 70 34 50 50Z", "#fff5f8", 0, "#dba4ba") + punta(6, "M50 46L50 18", "none", 0, "#e58aae") +
      veces(6, i => `<g transform="rotate(${30 + i * 60} 50 50)"><path d="M50 50V32" stroke="#a9c46c" stroke-width="1.3"/><ellipse cx="50" cy="31" rx="3.4" ry="1.8" fill="#b4531c"/></g>`)),
    peonia: () => svg("#c8dfc4", punta(3, hoja, "#4d8757", 45) + corona(9, 13, 15, 24, "#f3a3bf", 0, 50, 50, "#df84a6") + corona(8, 11, 13, 17, "#f9bdd1", 20, 50, 50, "#e795b3") + corona(7, 9, 10, 10, "#fcd3e0", 8, 50, 50, "#eba6bf") + corona(5, 6, 7, 4, "#fee8ef", 0, 50, 50, "#efb3c8")),
    orquidea: () => svg("#f3ead2", punta(3, "M50 50C36 38 40 14 50 7C60 14 64 38 50 50Z", "#c77fd6", 0, "#a45bb5") +
      `<path d="M50 50C36 20 6 24 7 44C9 64 36 64 50 50ZM50 50C64 20 94 24 93 44C91 64 64 64 50 50Z" fill="#dc9fe6" stroke="#a45bb5" stroke-width=".8"/><path d="M50 48C38 52 38 62 44 66C44 74 56 74 56 66C62 62 62 52 50 48Z" fill="#8c1f7d"/>` + disco(4, "#ffd04a", 50, 52)),
    margarita: () => svg("#5b8fd9", punta(16, "M50 8Q58 14 54 42H46Q42 14 50 8Z", "#fff", 0, "#cfdcf0") + disco(12, "#ffc62e") + corona(9, 1.2, 1.2, 8, "#d99400") + corona(5, 1.2, 1.2, 3.5, "#d99400")),
    hortensia: () => svg("#efe3f6", punta(4, hoja, "#4a8a55", 40) +
      [[50, 50], [32, 42], [66, 40], [48, 28], [38, 62], [62, 62], [26, 56], [76, 54], [50, 74], [34, 26], [64, 24], [22, 40], [78, 38], [36, 76], [66, 76]]
        .map(([x, y], i) => corona(4, 5, 5.5, 5.5, ["#6f8fe0", "#8fa9ee", "#7f7fd8"][i % 3], i * 25, x, y, "#5a72c4") + disco(1.6, "#fff6cf", x, y)).join("")),
    lavanda: () => svg("#f6e7b8", [[30, 26, -8], [50, 12, 0], [70, 24, 8]].map(([x, y, g]) =>
      `<g transform="rotate(${g} ${x} 100)"><path d="M${x} ${y}V105" stroke="#6d9a5b" stroke-width="2.4"/>${veces(7, i => `<ellipse cx="${x - 5}" cy="${y + 6 + i * 7}" rx="5.5" ry="3.4" fill="#7b57c2" transform="rotate(35 ${x - 5} ${y + 6 + i * 7})"/><ellipse cx="${x + 5}" cy="${y + 6 + i * 7}" rx="5.5" ry="3.4" fill="#9a78dc" transform="rotate(-35 ${x + 5} ${y + 6 + i * 7})"/>`)}<ellipse cx="${x}" cy="${y}" rx="3.4" ry="5.5" fill="#8a66d0"/></g>`).join("")),

    chocolate: () => pastel("#f4c9a8", "#5b2f1b", "#8a5232", "#3a1a0d", bolas("#7a4022")),
    redvelvet: () => pastel("#bfe0dc", "#a81d2c", "#fff6ea", "#fffaf2", bolas("#c9303f", 3)),
    zanahoria: () => pastel("#a9d3e8", "#c9772c", "#fff3dc", "#fff8e8", [40, 54, 67].map((x, i) => `<path d="M${x - 4} ${33 - i % 2 * 3}h8l-4 13z" fill="#f47b20"/><path d="M${x} ${33 - i % 2 * 3}l-4-6m4 6v-7m0 7l4-6" stroke="#3f8f3a" stroke-width="2"/>`).join("")),
    tresleches: () => pastel("#e9a7a0", "#f3d48c", "#fffdf5", "#ffffff", fresa(52, 30) + veces(8, i => disco(.9, "#a8622d", 30 + i * 6, 44 - i % 3 * 3))),
    cheesecake: () => svg("#9cc4a4", `<ellipse cx="50" cy="82" rx="42" ry="7" fill="#fff"/><path d="M20 46h60v26H20z" fill="#fbe6a6"/><path d="M20 72h60v9H20z" fill="#a9692f"/><path d="M20 48L58 32L80 46V52Q75 62 70 53Q64 50 59 58Q53 64 48 54Q42 50 36 58Q30 60 27 53Q20 56 20 48Z" fill="#a3173d"/>` + bolas("#43306e", 5)),
    limon: () => pastel("#8cc7e0", "#f7e27a", "#fffbe0", "#fdf08a", `<g transform="translate(14 -6)"><circle cx="38" cy="38" r="12" fill="#f2c400"/><circle cx="38" cy="38" r="9.5" fill="#fff7b8"/>${veces(6, i => `<path d="M38 38l-3-8q3-2 6 0z" fill="#f7d72e" transform="rotate(${i * 60} 38 38)"/>`)}</g>`),
    fresa: () => pastel("#fff0c2", "#f8d9a0", "#f58fa8", "#f9a9bd", fresa(38, 34) + fresa(53, 27) + fresa(68, 35)),
    vainilla: () => pastel("#c9b6e8", "#f6dc9c", "#fffaf0", "#fff4d6", veces(12, i => `<path d="M${28 + i * 4} ${44 - (i * 7) % 11}l3 2" stroke="${["#e8486a", "#2f9fd0", "#f0a500", "#46a758"][i % 4]}" stroke-width="2" stroke-linecap="round"/>`)),
    cafe: () => pastel("#f2d06b", "#b98552", "#f0dcc0", "#8a5a34", [40, 54, 67].map((x, i) => `<g transform="rotate(25 ${x} ${36 - i % 2 * 4})"><ellipse cx="${x}" cy="${36 - i % 2 * 4}" rx="4" ry="6" fill="#3d2010"/><path d="M${x} ${31 - i % 2 * 4}v10" stroke="#9a6a40"/></g>`).join("")),

    onda: n => {
      const [fondo, barra] = [["#f2643d", "#ffe3c9"], ["#1f6f5c", "#c9f0d8"], ["#d63a7a", "#ffd9e8"], ["#e8b21c", "#5b3a00"], ["#7b1f35", "#ffc9bd"], ["#33a3b8", "#e4fbff"], ["#5a3fa8", "#e2d8ff"], ["#c92b2b", "#ffe08a"], ["#f7d63e", "#2d4a8a"]][n % 9];
      return svg(fondo, veces(13, i => { const h = 10 + Math.abs(Math.sin((i + 1) * (n + 2) * 1.7)) * 42; return `<rect x="${12 + i * 6}" y="${50 - h / 2}" width="3.6" height="${h}" rx="1.8" fill="${barra}"/>`; }));
    },
  };
})();
