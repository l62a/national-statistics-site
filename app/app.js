/* WorldStats Atlas — all logic runs locally; no network requests. */
"use strict";

const $ = (id) => document.getElementById(id);
const density = (c) => c.pop / c.area;
const byCode = Object.fromEntries(COUNTRIES.map((c) => [c.code, c]));

function fmtInt(n) { return Math.round(n).toLocaleString("en-US"); }
function fmtGDP(v) {
  if (v >= 1e12) return "$" + (v / 1e12).toFixed(2) + "T";
  if (v >= 1e9) return "$" + (v / 1e9).toFixed(1) + "B";
  return "$" + fmtInt(v);
}
function fmtMoney(v) { return "$" + fmtInt(v); }
function fmtPct(v, d = 1) { return v.toFixed(d) + "%"; }
function fmtSigned(v) { return (v > 0 ? "+" : "") + v.toFixed(2) + "%"; }

/* ---------- Headline figures ---------- */
(function kpis() {
  const totalPop = COUNTRIES.reduce((s, c) => s + c.pop, 0);
  const totalGDP = COUNTRIES.reduce((s, c) => s + c.gdp, 0);
  const longest = COUNTRIES.reduce((a, b) => (b.life > a.life ? b : a));
  $("kpis").innerHTML = [
    [fmtInt(COUNTRIES.length), "countries covered"],
    [(totalPop / 1e9).toFixed(2) + " bn", "combined population, 2024"],
    [fmtGDP(totalGDP), "combined GDP, 2024"],
    [longest.life.toFixed(1) + " yrs · " + longest.name, "longest life expectancy, 2023"],
  ].map(([v, l]) =>
    `<div class="kpi"><div class="v">${v}</div><div class="l">${l}</div></div>`).join("");
})();

/* ---------- Canvas helpers ---------- */
const PALETTE = ["#0f766e", "#0e2a47", "#b45309", "#6d28d9", "#be185d", "#15803d", "#0369a1", "#a16207"];

function barChart(cv, rows, valueFmt) {
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);
  const padL = 92, padR = 86, padT = 8, padB = 8;
  const max = Math.max(...rows.map((r) => r.value));
  const rowH = (H - padT - padB) / rows.length;
  const barH = Math.min(22, rowH * 0.62);
  ctx.font = "12px -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
  rows.forEach((r, i) => {
    const y = padT + i * rowH + (rowH - barH) / 2;
    ctx.fillStyle = "#14202e";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(r.label, padL - 8, y + barH / 2);
    const bw = ((W - padL - padR) * r.value) / max;
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.beginPath();
    ctx.roundRect(padL, y, Math.max(bw, 2), barH, 4);
    ctx.fill();
    ctx.fillStyle = "#43536a";
    ctx.textAlign = "left";
    ctx.fillText(valueFmt(r.value), padL + bw + 8, y + barH / 2);
  });
}

function lineChart(cv, years, series) {
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);
  const padL = 56, padR = 118, padT = 12, padB = 28;
  const all = series.flatMap((s) => s.values);
  let min = Math.min(...all), max = Math.max(...all);
  const span = max - min || 1;
  min -= span * 0.08; max += span * 0.08;
  const X = (i) => padL + ((W - padL - padR) * i) / (years.length - 1);
  const Y = (v) => padT + ((H - padT - padB) * (max - v)) / (max - min);
  ctx.font = "12px -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
  ctx.strokeStyle = "#dfe6ee"; ctx.fillStyle = "#6b7a8d"; ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    const y = Y(v);
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText(fmtInt(v), padL - 8, y);
  }
  ctx.textAlign = "center"; ctx.textBaseline = "top";
  years.forEach((yr, i) => ctx.fillText(String(yr), X(i), H - padB + 8));
  series.forEach((s, si) => {
    ctx.strokeStyle = PALETTE[si % PALETTE.length];
    ctx.lineWidth = 2.5; ctx.lineJoin = "round";
    ctx.beginPath();
    s.values.forEach((v, i) => (i === 0 ? ctx.moveTo(X(i), Y(v)) : ctx.lineTo(X(i), Y(v))));
    ctx.stroke();
    ctx.fillStyle = PALETTE[si % PALETTE.length];
    s.values.forEach((v, i) => { ctx.beginPath(); ctx.arc(X(i), Y(v), 3, 0, Math.PI * 2); ctx.fill(); });
  });
  // End labels, nudged apart where two lines end close together.
  const ends = series.map((s, si) => ({
    y: Y(s.values[s.values.length - 1]), si,
    text: s.name + " " + s.values[s.values.length - 1].toFixed(1) + "m",
  })).sort((a, b) => a.y - b.y);
  for (let i = 1; i < ends.length; i++) {
    if (ends[i].y - ends[i - 1].y < 14) ends[i].y = ends[i - 1].y + 14;
  }
  ends.forEach((e) => {
    ctx.fillStyle = PALETTE[e.si % PALETTE.length];
    ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.fillText(e.text, X(years.length - 1) + 6, e.y);
  });
}

/* ---------- Overview charts ---------- */
(function overviewCharts() {
  const topPop = [...COUNTRIES].sort((a, b) => b.pop - a.pop).slice(0, 10)
    .map((c) => ({ label: c.name, value: c.pop }));
  barChart($("chart-pop"), topPop, (v) => (v / 1e9).toFixed(2) + " bn");
  const topGDP = [...COUNTRIES].sort((a, b) => b.gdp - a.gdp).slice(0, 10)
    .map((c) => ({ label: c.name, value: c.gdp }));
  barChart($("chart-gdp"), topGDP, (v) => "$" + (v / 1e12).toFixed(2) + "T");
  lineChart($("chart-trend"), POP_TREND.years, POP_TREND.series);
  $("trend-legend").innerHTML = POP_TREND.series.map((s, i) =>
    `<span><i style="background:${PALETTE[i % PALETTE.length]}"></i>${s.name}</span>`).join("");
})();

/* ---------- Rankings table ---------- */
const SORTS = {
  "pop-desc": (a, b) => b.pop - a.pop, "pop-asc": (a, b) => a.pop - b.pop,
  "gdp-desc": (a, b) => b.gdp - a.gdp,
  "gdppc-desc": (a, b) => b.gdppc - a.gdppc, "gdppc-asc": (a, b) => a.gdppc - b.gdppc,
  "life-desc": (a, b) => b.life - a.life, "life-asc": (a, b) => a.life - b.life,
  "area-desc": (a, b) => b.area - a.area,
  "density-desc": (a, b) => density(b) - density(a),
  "growth-desc": (a, b) => b.growth - a.growth,
  "name-asc": (a, b) => a.name.localeCompare(b.name),
};
const HEADER_KEY = { rank: "pop-desc", name: "name-asc", capital: "name-asc", region: "name-asc",
  pop: "pop-desc", gdp: "gdp-desc", gdppc: "gdppc-desc", life: "life-desc",
  area: "area-desc", density: "density-desc", growth: "growth-desc", urban: "growth-desc" };
let currentSort = "pop-desc";

function filteredRows() {
  const q = $("q").value.trim().toLowerCase();
  const region = $("region").value;
  return COUNTRIES.filter((c) => {
    if (region && c.region !== region) return false;
    if (!q) return true;
    return (c.name + " " + c.capital + " " + c.code).toLowerCase().includes(q);
  }).sort(SORTS[currentSort] || SORTS["pop-desc"]);
}

function renderTable() {
  const rows = filteredRows();
  $("count").textContent = rows.length + " of " + COUNTRIES.length + " countries";
  $("empty").hidden = rows.length > 0;
  $("tbody").innerHTML = rows.map((c, i) => {
    const g = c.growth;
    const cls = g > 0 ? "pos" : g < 0 ? "neg" : "";
    return `<tr data-code="${c.code}" tabindex="0">
      <td>${i + 1}</td><td><b>${c.name}</b></td><td>${c.capital}</td><td>${c.region}</td>
      <td class="num">${fmtInt(c.pop)}</td><td class="num">${fmtGDP(c.gdp)}</td>
      <td class="num">${fmtMoney(c.gdppc)}</td><td class="num">${c.life.toFixed(1)}</td>
      <td class="num">${fmtInt(c.area)}</td><td class="num">${fmtInt(density(c))}</td>
      <td class="num"><span class="${cls}">${fmtSigned(g)}</span></td>
      <td class="num">${fmtPct(c.urban)}</td></tr>`;
  }).join("");
}
$("tbody").addEventListener("click", (e) => {
  const tr = e.target.closest("tr[data-code]");
  if (tr) showProfile(tr.dataset.code);
});
$("tbody").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const tr = e.target.closest("tr[data-code]");
    if (tr) showProfile(tr.dataset.code);
  }
});
document.querySelectorAll("#table thead th").forEach((th) => {
  th.addEventListener("click", () => {
    const key = th.dataset.key;
    if (key === "rank") { currentSort = "pop-desc"; }
    else if (key === "name") { currentSort = "name-asc"; }
    else if (key === "capital" || key === "region") { currentSort = "name-asc"; }
    else if (key === "urban") { currentSort = "growth-desc"; }
    else { currentSort = HEADER_KEY[key] || "pop-desc"; }
    $("sort").value = currentSort in SORTS ? currentSort : "pop-desc";
    renderTable();
  });
});
$("q").addEventListener("input", renderTable);
$("region").addEventListener("change", renderTable);
$("sort").addEventListener("change", () => { currentSort = $("sort").value; renderTable(); });
renderTable();

/* ---------- Compare ---------- */
const METRICS = [
  { key: "pop", label: "Population", fmt: (v) => fmtInt(v), higherBetter: true },
  { key: "gdp", label: "GDP (US$)", fmt: (v) => fmtGDP(v), higherBetter: true },
  { key: "gdppc", label: "GDP per capita (US$)", fmt: (v) => fmtMoney(v), higherBetter: true },
  { key: "life", label: "Life expectancy (years)", fmt: (v) => v.toFixed(1), higherBetter: true },
  { key: "area", label: "Area (sq. km)", fmt: (v) => fmtInt(v), higherBetter: true },
  { key: "density", label: "Density (people / sq. km)", fmt: (v) => fmtInt(v), higherBetter: true },
  { key: "growth", label: "GDP growth (%)", fmt: (v) => fmtSigned(v), higherBetter: true },
  { key: "urban", label: "Urban population (%)", fmt: (v) => fmtPct(v), higherBetter: true },
];
const metricVal = (c, key) => (key === "density" ? density(c) : c[key]);

function fillSelect(sel, selectedCode) {
  sel.innerHTML = COUNTRIES.map((c) =>
    `<option value="${c.code}"${c.code === selectedCode ? " selected" : ""}>${c.name}</option>`).join("");
}
fillSelect($("cmp-a"), "CHN");
fillSelect($("cmp-b"), "IND");
fillSelect($("cmp-c"), "USA");
fillSelect($("profile-select"), "CHN");

function renderCompare() {
  const codes = [$("cmp-a").value, $("cmp-b").value, $("cmp-c").value];
  const chosen = [...new Set(codes)].map((code) => byCode[code]);
  const metric = METRICS.find((m) => m.key === $("cmp-metric").value);
  $("cmp-caption").textContent = metric.label + " — " + chosen.map((c) => c.name).join(" vs ");
  ["a", "b", "c"].forEach((s, i) => { $("cmp-h-" + s).textContent = chosen[i] ? chosen[i].name : "—"; });
  barChart($("chart-compare"),
    chosen.map((c) => ({ label: c.name, value: metricVal(c, metric.key) })),
    metric.key === "pop" ? (v) => (v / 1e9).toFixed(2) + " bn" : metric.fmt);
  const rows = METRICS.map((m) => {
    const vals = chosen.map((c) => metricVal(c, m.key));
    const best = Math.max(...vals);
    const cells = chosen.map((c, i) =>
      `<td class="num${vals[i] === best ? " best" : ""}">${m.fmt(vals[i])}</td>`).join("");
    const year = m.key === "life" ? "2023" : "2024";
    return `<tr><td>${m.label} <span style="color:#6b7a8d">(${year})</span></td>${cells}</tr>`;
  }).join("");
  $("cmp-tbody").innerHTML = rows +
    `<tr><td>Capital</td>${chosen.map((c) => `<td>${c.capital}</td>`).join("")}</tr>` +
    `<tr><td>Region</td>${chosen.map((c) => `<td>${c.region}</td>`).join("")}</tr>`;
}
["cmp-a", "cmp-b", "cmp-c", "cmp-metric"].forEach((id) =>
  $(id).addEventListener("change", renderCompare));
renderCompare();

/* ---------- Country profile ---------- */
function rankOf(code, key) {
  const sorted = [...COUNTRIES].sort((a, b) => metricVal(b, key) - metricVal(a, key));
  return sorted.findIndex((c) => c.code === code) + 1;
}
function showProfile(code) {
  const c = byCode[code];
  if (!c) return;
  $("profile-select").value = code;
  const maxPop = Math.max(...COUNTRIES.map((x) => x.pop));
  const maxGDP = Math.max(...COUNTRIES.map((x) => x.gdp));
  const maxArea = Math.max(...COUNTRIES.map((x) => x.area));
  const stats = [
    { l: "Population (2024)", v: fmtInt(c.pop), r: rankOf(code, "pop"), bar: c.pop / maxPop },
    { l: "GDP (2024)", v: fmtGDP(c.gdp), r: rankOf(code, "gdp"), bar: c.gdp / maxGDP },
    { l: "GDP per capita (2024)", v: fmtMoney(c.gdppc), r: rankOf(code, "gdppc"), bar: c.gdppc / 86170 },
    { l: "Life expectancy (2023)", v: c.life.toFixed(1) + " <small>years</small>", r: rankOf(code, "life"), bar: c.life / 84.0 },
    { l: "Surface area (2024)", v: fmtInt(c.area) + " <small>km²</small>", r: rankOf(code, "area"), bar: c.area / maxArea },
    { l: "Density", v: fmtInt(density(c)) + " <small>/km²</small>", r: rankOf(code, "density"), bar: Math.min(density(c) / 1200, 1) },
    { l: "GDP growth (2024)", v: fmtSigned(c.growth), r: rankOf(code, "growth"), bar: Math.max(Math.min((c.growth + 2) / 10, 1), 0.02) },
    { l: "Urban population (2024)", v: fmtPct(c.urban), r: rankOf(code, "urban"), bar: c.urban / 100 },
  ];
  $("profile").innerHTML = `
    <div class="profile-head"><h3>${c.name}</h3>
      <span class="meta">${c.capital} &middot; ${c.region} &middot; ISO ${c.code}</span></div>
    <div class="profile-grid">${stats.map((s) => `
      <div class="stat"><div class="v">${s.v}</div><div class="l">${s.l}</div>
      <div class="r">Rank #${s.r} of ${COUNTRIES.length}</div>
      <div class="bar"><i style="width:${Math.round(s.bar * 100)}%"></i></div></div>`).join("")}
    </div>`;
  document.getElementById("country").scrollIntoView({ behavior: "smooth", block: "start" });
}
$("profile-select").addEventListener("change", (e) => showProfile(e.target.value));
showProfile("CHN");

/* ---------- Sources ---------- */
(function sources() {
  const rows = [
    ["Population, total", "SP.POP.TOTL", "2024", "People"],
    ["GDP (current US$)", "NY.GDP.MKTP.CD", "2024", "US dollars"],
    ["GDP per capita (current US$)", "NY.GDP.PCAP.CD", "2024", "US dollars"],
    ["Life expectancy at birth, total", "SP.DYN.LE00.IN", "2023", "Years"],
    ["Surface area", "AG.SRF.TOTL.K2", "2024", "Sq. km"],
    ["GDP growth (annual %)", "NY.GDP.MKTP.KD.ZG", "2024", "Percent"],
    ["Urban population", "SP.URB.TOTL.IN.ZS", "2024", "% of total"],
    ["Population 2015–2024 (trend)", "SP.POP.TOTL", "2015–2024", "People"],
  ];
  $("source-list").innerHTML = `
    <p class="sub">Source for every figure on this page: <b>World Bank, World Development
    Indicators</b>, retrieved 2026-11-28 from the public World Bank API
    (api.worldbank.org). Indicator codes are listed so any figure can be checked.</p>
    <div class="table-scroll"><table class="source-table">
      <thead><tr><th>Indicator</th><th>Code</th><th>Year</th><th>Unit</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</tbody>
    </table></div>`;
})();
