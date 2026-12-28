import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
const query = `{user(login:"diilka"){contributionsCollection{
totalCommitContributions contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}
}} repository(owner:"diilka",name:"PerKilo"){languages(first:3,orderBy:{field:SIZE,direction:DESC}){totalSize edges{size node{name}}}}}`;
const { user, repository } = JSON.parse(
  execFileSync("gh", ["api", "graphql", "-f", "query=" + query]),
).data;
const { totalCommitContributions: commits, contributionCalendar: cal } =
  user.contributionsCollection;
const weeks = cal.weeks.slice(-52);
const date = weeks.at(-1).contributionDays.at(-1).date;
const langs = repository.languages;
const colors = ["#62efc6", "#83caff", "#b29aff"];
const label = (x, y, s, size = 15, c = "#a3b6cb") =>
  `<text font-family="Menlo,Consolas,monospace" x="${x}" y="${y}" font-size="${size}" fill="${c}">${s}</text>`;
const activity =
  label(24, 33, "GITHUB  /  LAST 12 MONTHS") +
  label(331, 33, date, 14) +
  label(24, 75, cal.totalContributions + " contributions", 20, "#eff6ff") +
  label(
    274,
    75,
    commits + (commits === 1 ? " commit" : " commits"),
    20,
    colors[0],
  ) +
  weeks
    .map(({ contributionDays }, i) => {
      const n = contributionDays.reduce((v, d) => v + d.contributionCount, 0);
      const h = n ? Math.min(42, 12 + 9 * Math.log2(n + 1)) : 4;
      return `<rect x="${24 + i * 8.6}" y="${135 - h}" width="6" height="${h}" rx="2" fill="${n ? colors[0] : "#40516a"}"/>`;
    })
    .join("");
let x = 24;
const languages =
  label(24, 33, "PERKILO  /  LANGUAGE SHARE BY BYTES") +
  langs.edges
    .map(({ node, size }, i) => {
      const ratio = size / langs.totalSize;
      const bar = `<rect x="${x}" y="57" width="${444 * ratio}" height="12" fill="${colors[i]}"/>`;
      x += 444 * ratio;
      const left = [24, 222, 364][i];
      return (
        bar +
        label(
          left,
          103,
          node.name.replaceAll("&", "&amp;").replaceAll("<", "&lt;"),
          16,
          "#eff6ff",
        ) +
        label(left, 132, (100 * ratio).toFixed(1) + "%", 19, colors[i])
      );
    })
    .join("");
for (const small of [true, false]) {
  const w = small ? 492 : 1000,
    h = small ? 316 : 158;
  writeFileSync(
    "assets/stats" + (small ? "-small" : "") + ".svg",
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="16" stroke="#41566e" fill="#101a29"/>${activity}<g transform="translate(${small ? "0 158" : "508 0"})">${languages}</g></svg>\n`,
  );
}
