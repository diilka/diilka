import { writeFileSync, readFileSync } from "node:fs";
const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const white = "#eff6ff",
  muted = "#a3b6cb",
  mint = "#62efc6",
  blue = "#83caff";
const rect = (x, y, w, h, r, c, s = "none") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
const dot = (x, y, r, c, a = 1) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}"/>`;
const line = (d, c, w = 1) =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const txt = (
  x,
  y,
  str,
  size = 15,
  c = white,
  weight = 400,
  mono = true,
  anchor = "start",
) =>
  `<text x="${x}" y="${y}" font-family="${mono ? "Menlo,Consolas,monospace" : "Arial,Helvetica,sans-serif"}" font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}">${str}</text>`;
const at = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`;
const label = (s) => txt(24, 36, s, 14, muted, 700);
const glow = (x, y, r) => dot(x, y, r, "url(#aura)");
const beacon = (x, y) =>
  glow(x, y, 24) +
  dot(x, y, 9, mint, 0.14) +
  dot(x, y, 4, mint) +
  dot(x, y, 2, white);
const grad = "url(#signal)";
function save(name, w, h, body) {
  writeFileSync(
    "assets/" + name + ".svg",
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs>
<linearGradient id="base" x2="1" y2="1"><stop stop-color="#152337"/><stop offset="1" stop-color="#080d16"/></linearGradient>
<linearGradient id="signal"><stop stop-color="#50f2ca"/><stop offset=".48" stop-color="#54dce9"/><stop offset="1" stop-color="#938aff"/></linearGradient>
<radialGradient id="aura"><stop stop-color="#20e4d3" stop-opacity=".36"/><stop offset="1" stop-color="#20e4d3" stop-opacity="0"/></radialGradient>
<linearGradient id="area" x2="0" y2="1"><stop stop-color="#649ffe" stop-opacity=".35"/><stop offset="1" stop-color="#649ffe" stop-opacity="0"/></linearGradient>
<pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" stroke="#90d5ff" opacity=".14" fill="none"/></pattern>
<radialGradient id="opal"><stop stop-color="#8173ff" stop-opacity=".43"/><stop offset="1" stop-color="#5145e2" stop-opacity="0"/></radialGradient>
<style>@media(prefers-reduced-motion:no-preference){.typing{animation:appear .12s both}.echo{animation:echo 5s infinite}.beat{animation:beat 3s ease-in-out infinite;transform-box:fill-box;transform-origin:center}.scan{animation:rotate 10s linear infinite}.cursor{animation:blink 1.3s steps(2) infinite}.flow{animation:flow 6s linear infinite}}@keyframes appear{from{opacity:0}to{opacity:1}}@keyframes echo{0%{opacity:1;transform:scale(.3)}65%,100%{opacity:0;transform:scale(2.4)}}@keyframes beat{50%{transform:scaleY(.28)}}@keyframes rotate{to{transform:rotate(360deg)}}@keyframes blink{50%{opacity:.15}}@keyframes flow{to{stroke-dashoffset:-180}}</style>
</defs>
${body}</svg>\n`,
  );
}
function panel(w, h, inner) {
  return (
    rect(1, 1, w - 2, h - 2, 16, "url(#base)", "#41566e") +
    `<svg x="1" y="1" width="${w - 2}" height="${h - 2}" style="overflow:hidden;border-radius:16px"><clipPath id="p${w}">${rect(0, 0, w - 2, h - 2, 16, "white")}</clipPath><g clip-path="url(#p${w})">${dot(w, -100, 315, "url(#opal)") + line("M16 0 H" + (w - 18), "#ffffff44", 2) + inner}</g></svg>`
  );
}
function radar(x, y) {
  return at(
    x,
    y,
    glow(0, 0, 248) +
      rect(-240, -180, 480, 360, 0, "url(#grid)") +
      seq(
        5,
        (i) =>
          `<circle r="${26 + i * 26}" fill="none" stroke="#66e5e9" opacity=".32"/>`,
      ) +
      seq(
        120,
        (i) =>
          `<path transform="rotate(${i * 3})" d="M0 -135v${i % 5 ? 4 : 10}" stroke="#81def5" opacity=".5"/>`,
      ) +
      line("M-148 0H148M0 -148V148", "#396279") +
      `<g class="scan">${seq(60, (i) => `<path transform="rotate(${i - 105})" d="M0 0L130 0L130 2.6Z" fill="#52ffe8" opacity="${(i / 165).toFixed(3)}"/>`)}${line("M0 0L92 -92", "#76fff2", 2)}</g>` +
      line(
        "M-210 85C-165 85 -172 14 -124 41S-72 83 -44 38S-15 10 0 0",
        "#65dcf4",
        2,
      ) +
      pulse(-62, -42, 1.7) +
      pulse(66, 39, 2.1) +
      beacon(0, 0) +
      pulse(49, -76, 0),
  );
}
// Stylized coverage illustration. No locations or incident data are collected.
const land = [
  "0,29 30,12 75,14 91,24 128,18 106,44 79,52 64,72 74,81 48,68 30,38",
  "69,76 93,78 123,93 103,110 87,137 82,106 67,94",
  "123,9 166,4 138,34",
  "173,48 188,30 206,17 218,34 251,16 371,16 420,30 373,46 343,73 324,87 302,64 284,84 265,60 225,52 213,42 196,54",
  "179,53 211,55 242,77 222,97 208,124 193,107 191,85 169,76",
  "342,106 371,88 387,114 372,126 359,116 342,120",
  "318,88 352,90 370,99 337,98",
  "409,119 419,110 413,127",
].map((s) => s.split(" ").map((p) => p.split(",").map(Number)));
function inside(x, y, poly) {
  let hit = false;
  poly.forEach(([a, b], i) => {
    const [c, d] = poly[(i + 1) % poly.length];
    if (b > y != d > y && x < ((c - a) * (y - b)) / (d - b) + a) hit = !hit;
  });
  return hit;
}
const world = panel(
  492,
  278,
  label("TELEMETRY  /  SIGNAL FLOW") +
    txt(461, 36, "SIM", 13, mint, 600, true, "end") +
    at(
      32,
      63,
      seq(28, (j) =>
        seq(85, (i) =>
          land.some((p) => inside(i * 5, j * 5, p))
            ? dot(
                i * 5,
                j * 5,
                1.95,
                "#78ceff",
                0.52 + 0.22 * Math.sin(i * 0.1 + j * 0.15) ** 2,
              )
            : "",
        ),
      ) +
        [
          "M49 49Q118 -15 202 43",
          "M96 95Q133 30 202 43",
          "M202 43Q287 -16 329 67",
          "M202 43Q281 35 369 109",
        ]
          .map(
            (d) =>
              line(d, "#53849d") +
              '<g class="flow" stroke-dasharray="16 74">' +
              line(d, mint, 1.8) +
              "</g>",
          )
          .join("") +
        pulse(49, 49, 1) +
        pulse(96, 95, 2) +
        pulse(202, 43, 0) +
        pulse(329, 67, 3) +
        pulse(369, 109, 4),
    ) +
    line("M24 222H466", "#324255") +
    txt(24, 253, "OSINT feeds  ×  DDoS telemetry  ×  IOC data", 15, mint),
);
const terminal = panel(
  492,
  278,
  rect(0, 0, 492, 42, 0, "#ffffff08") +
    line("M0 42H492", "#354557") +
    ["#ff756e", "#ffca62", "#52da91"]
      .map((c, i) => dot(24 + i * 20, 21, 6, c))
      .join("") +
    txt(94, 26, "diilka@ops  —  zsh", 14, muted) +
    type(76, "❯ whoami", 0) +
    reveal(
      0.65,
      txt(39, 102, "Threat intelligence lead · Moscow / Remote", 16),
    ) +
    type(142, "❯ cat current_focus.yml", 1) +
    reveal(
      2.5,
      ["intel", "data", "tools"]
        .map(
          (k, i) =>
            txt(39, 170 + i * 27, k + ":", 16, blue) +
            txt(
              111,
              170 + i * 27,
              [
                "IOC enrichment, KATA / TIP",
                "OSINT feeds, DDoS telemetry",
                "MCP servers, local LLMs, AI agents",
              ][i],
              16,
            ),
        )
        .join("") +
        txt(22, 256, "❯", 16, mint) +
        '<g class="cursor">' +
        rect(41, 242, 9, 17, 1, mint) +
        "</g>",
    ),
);
function pulse(x, y, delay) {
  return (
    beacon(x, y) +
    at(
      x,
      y,
      `<circle class="echo" style="animation-delay:-${delay}s" r="9" stroke="#55ffdf" opacity=".35" fill="none"/>`,
    )
  );
}
function reveal(delay, body) {
  return `<g class="typing" style="animation-delay:${delay}s">${body}</g>`;
}
function type(y, s, t) {
  return [...s]
    .map((c, i) => reveal(t + i * 0.06, txt(22 + i * 9.7, y, c, 16, mint)))
    .join("");
}
function mark(x, y, k = 1) {
  return at(
    x,
    y,
    `<g transform="scale(${k})"><path fill="url(#signal)" fill-rule="evenodd" d="M0 0H30L48 18V38L30 56H0L10 46H26L38 34V22L26 10H0ZM0 17H10V36L0 46ZM18 17H25L31 23V32L18 45Z"/></g>`,
  );
}
function scope(x, y, n) {
  return at(
    x,
    y,
    seq(n, (i) => {
      const h =
        2 +
        Math.pow(Math.cos(i * 0.091), 6) *
          (6 + 26 * Math.abs(Math.sin(i * 1.3)));
      return `<g class="beat" style="animation-delay:-${(i * 0.087).toFixed(2)}s">${rect(i * 5, -h / 2, 2.6, h, 1, i < n / 2 ? mint : blue)}</g>`;
    }),
  );
}
save("monogram", 96, 96, panel(96, 96, mark(23, 19)));
save("console", 1000, 278, terminal + at(508, 0, world));
save("console-small", 492, 572, terminal + at(0, 294, world));
const art = (file) => readFileSync("scripts/art/" + file);
const picture = (file, x, y, w, h) =>
  `<image x="${x}" y="${y}" width="${w}" height="${h}" href="data:image/${file.endsWith("png") ? "png" : "svg+xml"};base64,${art(file).toString("base64")}"/>`;
// Monochrome marks from Simple Icons (https://simpleicons.org).
const icons = [
  "python",
  "fastapi",
  "clickhouse",
  "postgresql",
  "electron",
  "modelcontextprotocol",
];
for (const small of [false, true]) {
  const w = small ? 492 : 1000;
  const emit = (name, h, body) =>
    save(name + (small ? "-small" : ""), w, h, panel(w, h, body));
  emit(
    "hero",
    small ? 264 : 248,
    radar(small ? 454 : 813, small ? 57 : 123) +
      (small
        ? rect(0, 0, w, 264, 0, "#080d1477")
        : txt(645, 34, "N  /  000°", 12, blue) +
          txt(974, 221, "135°", 12, muted, 400, true, "end")) +
      glow(60, -175, 340) +
      beacon(36, 34) +
      txt(54, 39, "THREAT INTEL   /   AI SYSTEMS", 15, "#afc6db", 500) +
      mark(30, 65, 1.08) +
      txt(98, 126, "DIILKA", 82, grad, 900, false) +
      txt(
        30,
        170,
        "Lead Threat Intelligence Specialist",
        small ? 22 : 26,
        white,
        600,
        false,
      ) +
      txt(
        31,
        201,
        "Building autonomous AI workbenches",
        20,
        "#c7d7e9",
        400,
        false,
      ) +
      (small
        ? txt(31, 238, "OSINT  /  DDoS telemetry  /  MCP", 15, mint)
        : scope(448, 101, 46)),
  );
  const project =
    glow(w - 150, 290, 340) +
    dot(w - 380, 0, 330, "url(#opal)") +
    label("FEATURED PROJECT   /   macOS") +
    picture("perkilo-logo.svg", 21, 58, 56, 56) +
    txt(90, 101, "PerKilo", 42, white, 700, false) +
    line("M253 94l17 -17m-14 0h14v14", mint, 2.4) +
    txt(24, 147, "Isolated AI coding workbench", 23, white, 600, false) +
    txt(
      24,
      178,
      "Electron isolates the editor from tools.",
      18,
      "#c1d5e9",
      400,
      false,
    ) +
    txt(
      24,
      203,
      "A policy broker checks file and shell access.",
      18,
      "#c1d5e9",
      400,
      false,
    ) +
    rect(24, 228, 76, 28, 14, "#183b3d", "#347269") +
    txt(48, 247, "WIP", 14, mint, 600) +
    txt(120, 248, "Electron   /   Node.js   /   MCP", 15, blue) +
    at(
      small ? 26 : 542,
      small ? 280 : 17,
      rect(-6, -6, 450, 268, 16, "#ffffff0d", "#95d2ff55") +
        rect(0, 0, 438, 256, 11, "#090a10") +
        picture("perkilo.png", 16, 0, 407, 256),
    );
  emit("project", small ? 560 : 292, project);
  emit(
    "stack",
    small ? 255 : 154,
    label("TOOLKIT   /   COLLECT   →   ENRICH   →   SYNC") +
      icons
        .map((icon, i) => {
          const path = art(icon + ".svg")
            .toString()
            .match(/<path[^>]* d="([^"]+)"/)[1];
          return at(
            82 + 164 * (i % (small ? 3 : 6)),
            82 + (small && i >= 3 ? 100 : 0),
            glow(0, 0, 48) +
              `<path transform="translate(-18 -18) scale(1.5)" fill="${i % 2 ? blue : mint}" d="${path}"/>` +
              txt(
                0,
                46,
                [
                  "Python",
                  "FastAPI",
                  "ClickHouse",
                  "PostgreSQL",
                  "Electron",
                  "MCP",
                ][i],
                17,
                white,
                500,
                false,
                "middle",
              ),
          );
        })
        .join(""),
  );
  emit(
    "signature",
    74,
    mark(24, 21, 0.55) +
      txt(63, 45, "DIILKA", 21, white, 700, false) +
      scope(165, 37, small ? 34 : 132) +
      txt(w - 26, 43, "MOSCOW / UTC+3", 14, blue, 500, true, "end"),
  );
}
save("perkilo-cover",1000,232,panel(1000,232,
glow(135,258,330)+dot(790,180,360,"url(#opal)")+
rect(600,0,400,232,0,"url(#grid)")+
picture("perkilo-logo.svg",24,32,166,166)+
txt(215,66,"macOS   /   ELECTRON   /   NODE.JS",16,mint)+
txt(210,144,"PerKilo",78,white,700,false)+
txt(215,183,"Isolated AI coding workbench",25,blue,500,false)+
scope(632,118,66)+mark(843,27,.45)+txt(875,48,"DIILKA",20,white,700,false)))
