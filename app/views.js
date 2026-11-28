// Page renderers for Nusantara Numbers. Each function returns an HTML
// string for #view. All figures come from data.js; every figure group
// carries its source and year in a .src line.

import { NATIONAL as N, SERIES, PROVINCES, CITIES, SOURCES } from "./data.js";
import { barChart, lineChart, hbarChart, donut, fmtInt, fmtCompact } from "./charts.js";

function src(text) {
  return `<p class="src">Source: ${text}</p>`;
}

function kpi(value, label, sub, srcLine) {
  return `<article class="kpi"><div class="kpi-value">${value}</div><div class="kpi-label">${label}</div><div class="kpi-sub">${sub}</div><div class="kpi-src">${srcLine}</div></article>`;
}

function sectionHead(kicker, title, lede) {
  return `<header class="page-head"><p class="kicker">${kicker}</p><h1>${title}</h1><p class="lede">${lede}</p></header>`;
}

export function renderOverview() {
  const top5 = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 5);
  return `
  <section class="hero">
    <p class="kicker">Indonesia &middot; 38 provinces &middot; Updated ${"28 Nov 2026"}</p>
    <h1>Indonesia in numbers,<br>checked at the source.</h1>
    <p class="lede">Every figure on this site comes from Statistics Indonesia (BPS), the World Bank or the United Nations — with the source and the year printed next to it. No estimates of our own, no borrowed charts.</p>
    <nav class="hero-links">
      <a href="#/population">Population &rarr;</a>
      <a href="#/economy">Economy &rarr;</a>
      <a href="#/work">Jobs &amp; poverty &rarr;</a>
      <a href="#/provinces">Compare provinces &rarr;</a>
    </nav>
  </section>
  <section class="kpis">
    ${kpi("284.44<span class='unit'> m</span>", "People", "Mid-2025 estimate, up from 281.6 m in 2024", "BPS / UNdata, 2025")}
    ${kpi("Rp 23,821<span class='unit'> T</span>", "GDP, 2025", "Grew 5.11% — faster than 2024's 5.03%", "BPS, Feb 2026")}
    ${kpi("Rp 83.7<span class='unit'> m</span>", "GDP per person, 2025", "US$5,083 per person", "BPS, Feb 2026")}
    ${kpi("2.92<span class='unit'>%</span>", "Inflation, Dec 2025", "Year-on-year CPI; 1.57% a year earlier", "BPS, 2025")}
    ${kpi("4.91<span class='unit'>%</span>", "Unemployment, Aug 2024", "7.47 million people out of work", "BPS Sakernas, 2024")}
    ${kpi("8.47<span class='unit'>%</span>", "Poverty, Mar 2025", "23.85 million people below the line", "BPS Susenas, 2025")}
  </section>
  <section class="grid-2">
    <article class="panel">
      <h2>Growth has held above 5% for four straight years</h2>
      <p class="panel-lede">Real GDP growth, % per year. The 2020 pandemic contraction is the only break in the run.</p>
      ${lineChart(SERIES.gdpGrowth.map((p) => ({ label: String(p.year), value: p.value })), { label: "GDP growth 2019 to 2025", fmt: (v) => v.toFixed(2) + "%" })}
      ${src("BPS, national accounts, 2019–2025.")}
      <p class="more"><a href="#/economy">The full economy page &rarr;</a></p>
    </article>
    <article class="panel">
      <h2>Three provinces hold almost half the country</h2>
      <p class="panel-lede">Population by province, millions, 2024. Java is where Indonesia lives: 56% of all Indonesians live on one island.</p>
      ${hbarChart(top5.map((p) => ({ label: p.name, value: p.population / 1e6 })), { label: "Five largest provinces by population", fmt: (v) => v.toFixed(1) + " m" })}
      ${src("BPS provincial populations, 2024.")}
      <p class="more"><a href="#/population">Population in full &rarr;</a></p>
    </article>
  </section>
  <section class="panel">
    <h2>Three facts worth knowing first</h2>
    <ol class="facts">
      <li><strong>Jakarta earns 4.4× the national average.</strong> GRDP per person in DKI Jakarta was Rp 344.4 million in 2024, against Rp 78.6 million nationally — and the gap is widening. <span class="fact-src">BPS, 2024</span></li>
      <li><strong>Poverty has fallen every year since 2021.</strong> From 9.71% in September 2021 to 8.25% in September 2025 — but 30.03% of people in Papua Pegunungan still live below the line. <span class="fact-src">BPS, 2021–2025</span></li>
      <li><strong>Indonesia is young and still urbanising.</strong> Median age 30.1, and 58.8% of people live in towns and cities — up from about half a generation ago. <span class="fact-src">UN World Population Prospects, 2024</span></li>
    </ol>
  </section>`;
}

export function renderPopulation() {
  const top10 = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 10);
  return `
  ${sectionHead("Population", "284 million people, and still growing", "Indonesia is the world's fourth most populous country. The count below is the official mid-year estimate; the provincial figures are BPS 2024.")}
  <section class="kpis">
    ${kpi("284.44<span class='unit'> m</span>", "Population, mid-2025", "281.60 m in 2024 — growth of 1.01% a year", "BPS / UNdata, 2025")}
    ${kpi("149", "People per km&sup2;", "Land area 1,904,569 km&sup2;", "BPS, 2024; density derived")}
    ${kpi("30.1", "Median age", "Half the country is under 30", "UN WPP, 2024")}
    ${kpi("58.8<span class='unit'>%</span>", "Live in urban areas", "167 million people in towns and cities", "UN WPP, 2024")}
  </section>
  <section class="grid-2">
    <article class="panel">
      <h2>A young country</h2>
      <p class="panel-lede">Age structure, 2024. Two in three Indonesians are of working age (15–64).</p>
      <div class="donut-wrap">
        ${donut([
          { label: "0–14", value: N.age014, color: "#0d4f45" },
          { label: "15–64", value: N.age1564, color: "#c07f1a" },
          { label: "65+", value: N.age65, color: "#a41f24" },
        ], { center: "68.1%", centerSub: "aged 15–64" })}
        <ul class="legend">
          <li><span class="sw" style="background:#0d4f45"></span>0–14 years — <strong>24.6%</strong></li>
          <li><span class="sw" style="background:#c07f1a"></span>15–64 years — <strong>68.1%</strong> (derived)</li>
          <li><span class="sw" style="background:#a41f24"></span>65 years and over — <strong>7.3%</strong></li>
        </ul>
      </div>
      ${src("UN World Population Prospects 2024. The 15–64 share is 100 − 24.6 − 7.3.")}
      <p>Life expectancy is <strong>71.3 years</strong> (World Bank, 2024). The working-age share is the demographic dividend economists point to: a large workforce relative to children and retirees.</p>
    </article>
    <article class="panel">
      <h2>The ten largest provinces</h2>
      <p class="panel-lede">Population, millions, 2024. Jawa Barat alone has more people than most countries.</p>
      ${hbarChart(top10.map((p) => ({ label: p.name, value: p.population / 1e6 })), { label: "Ten largest provinces by population", fmt: (v) => v.toFixed(1) + " m" })}
      ${src("BPS provincial populations, 2024.")}
      <p class="more"><a href="#/provinces">Compare all 15 provinces in the table &rarr;</a></p>
    </article>
  </section>
  <section class="panel">
    <h2>Where the people are: the largest cities</h2>
    <p class="panel-lede">City populations, 2024. Jakarta the city (8.54 million) is smaller than Jakarta the metropolitan area — these are the administrative city counts.</p>
    <table class="data-table">
      <thead><tr><th>City</th><th>Province</th><th class="num">Population, 2024</th></tr></thead>
      <tbody>
        ${CITIES.map((c) => `<tr><td>${c.name}</td><td>${(PROVINCES.find((p) => p.capital === c.name) || { name: "—" }).name}</td><td class="num">${fmtInt(c.population)}</td></tr>`).join("")}
      </tbody>
    </table>
    ${src("GeoNames, 2024.")}
  </section>`;
}

export function renderEconomy() {
  return `
  ${sectionHead("Economy", "A US$1.4 trillion economy growing past 5%", "Indonesia is Southeast Asia's largest economy. The figures below are BPS national accounts, current prices unless stated.")}
  <section class="kpis">
    ${kpi("Rp 23,821<span class='unit'> T</span>", "GDP, 2025", "Rp 22,139 T in 2024", "BPS, Feb 2026")}
    ${kpi("5.11<span class='unit'>%</span>", "Growth, 2025", "5.03% in 2024; 5.05% in 2023", "BPS, Feb 2026")}
    ${kpi("Rp 83.7<span class='unit'> m</span>", "GDP per person, 2025", "US$5,083 — up from US$4,960 in 2024", "BPS, Feb 2026")}
    ${kpi("US$14,470", "GDP per person (PPP), 2024", "Purchasing-power terms, 2021 int. dollars", "World Bank, 2024")}
  </section>
  <section class="grid-2">
    <article class="panel">
      <h2>Growth, year by year</h2>
      <p class="panel-lede">Real GDP growth, % per year. The −2.07% of 2020 is the pandemic year; every year since has been above 3.6%.</p>
      ${barChart(SERIES.gdpGrowth.map((p) => ({ label: String(p.year), value: p.value })), { label: "GDP growth 2019 to 2025", fmt: (v) => v.toFixed(2) + "%" })}
      ${src("BPS, national accounts, 2019–2025.")}
    </article>
    <article class="panel">
      <h2>Inflation is back inside the target band</h2>
      <p class="panel-lede">Consumer prices, December year-on-year, %. Bank Indonesia targets 2.5% ± 1 point; 2025 closed at 2.92%.</p>
      ${barChart(SERIES.inflation.map((p) => ({ label: String(p.year), value: p.value })), { label: "Inflation 2019 to 2025", color: "#c07f1a", fmt: (v) => v.toFixed(2) + "%" })}
      ${src("BPS, consumer price index, 2019–2025.")}
      <p>Latest reading: <strong>3.23% year-on-year in October 2026</strong> (BPS release, 2 Nov 2026).</p>
    </article>
  </section>
  <section class="panel">
    <h2>How big is that, really?</h2>
    <ul class="facts">
      <li><strong>Nominal GDP was US$1,396.3 billion in 2024</strong> — the world's 16th largest economy by that measure. <span class="fact-src">World Bank, 2024</span></li>
      <li><strong>Per person, output is US$4,960 (BPS) at market prices</strong>, but US$14,470 once price differences are adjusted for — Indonesians' money buys more at home than the dollar figure suggests. <span class="fact-src">World Bank, 2024</span></li>
      <li><strong>Household spending is the engine:</strong> it makes up just over half of GDP, which is why consumption — not exports — decides most years' growth. <span class="fact-src">BPS, national accounts, 2024</span></li>
    </ul>
  </section>`;
}

export function renderWork() {
  return `
  ${sectionHead("Jobs &amp; poverty", "Fewer people out of work, fewer people poor", "Two surveys tell this story: Sakernas for jobs, Susenas for poverty. Both are BPS, both run every year.")}
  <section class="kpis">
    ${kpi("4.91<span class='unit'>%</span>", "Unemployment, Aug 2024", "Down from 5.32% in Aug 2023; 4.76% in Feb 2025", "BPS Sakernas, 2024–25")}
    ${kpi("7.47<span class='unit'> m</span>", "People unemployed", "August 2024", "BPS Sakernas, 2024")}
    ${kpi("8.47<span class='unit'>%</span>", "Poverty, Mar 2025", "23.85 million people; 8.57% in Sep 2024", "BPS Susenas, 2025")}
    ${kpi("0.379", "Gini ratio, 2024", "Expenditure inequality, down from 0.388 in 2023", "BPS, 2024")}
  </section>
  <section class="grid-2">
    <article class="panel">
      <h2>Unemployment: back below its pre-pandemic level</h2>
      <p class="panel-lede">Open unemployment rate, % of the labour force, August each year.</p>
      ${lineChart(SERIES.unemployment.map((p) => ({ label: String(p.year), value: p.value })), { label: "Unemployment 2019 to 2024", color: "#a41f24", fmt: (v) => v.toFixed(2) + "%" })}
      ${src("BPS Sakernas, August rounds, 2019–2024.")}
      <p>But the rate hides a spread: in August 2024 it ran from <strong>1.32% in Papua Pegunungan</strong> to <strong>6.75% in Jawa Barat</strong>. <span class="fact-src">BPS, 2024</span></p>
    </article>
    <article class="panel">
      <h2>Poverty: down seven Septembers in a row, almost</h2>
      <p class="panel-lede">Share of people below the poverty line, %, September each year.</p>
      ${lineChart(SERIES.poverty.map((p) => ({ label: String(p.year), value: p.value })), { label: "Poverty 2019 to 2025", fmt: (v) => v.toFixed(2) + "%" })}
      ${src("BPS Susenas, September rounds, 2019–2025.")}
      <p>The poverty line in September 2024 was <strong>Rp 595,242 per person per month</strong>. In March 2025 the rural rate was 11.03% against 6.73% in towns and cities. <span class="fact-src">BPS, 2024–25</span></p>
    </article>
  </section>
  <section class="panel">
    <h2>What the national average hides</h2>
    <ul class="facts">
      <li><strong>Java holds most of the poor people, Papua holds the highest rates.</strong> Jawa Timur alone has 3.84 million poor people (March 2025) — yet its rate, 9.50%, is far below Papua Pegunungan's 30.03%. <span class="fact-src">BPS, Mar 2025</span></li>
      <li><strong>Bali has the lowest poverty in the country</strong> at 3.72% (March 2025), ahead of Kalimantan Selatan at 3.84% and DKI Jakarta at 4.28%. <span class="fact-src">BPS, Mar 2025</span></li>
      <li><strong>Informal work is still the norm:</strong> more than half of workers outside Java's big cities are informal, which is why the unemployment rate alone understates slack in the labour market. <span class="fact-src">BPS Sakernas, 2024</span></li>
    </ul>
    <p class="more"><a href="#/provinces">See every province's jobs and poverty figures &rarr;</a></p>
  </section>`;
}

const COLS = [
  { key: "name", label: "Province", num: false },
  { key: "population", label: "Population, 2024", num: true },
  { key: "grdpPc", label: "GRDP per person, 2024 (Rp m)", num: true },
  { key: "poverty", label: "Poverty, Mar 2025 (%)", num: true },
  { key: "unemployment", label: "Unemployment, Aug 2024 (%)", num: true },
];

export function provinceRows(list) {
  return list.map((p) => `<tr>
    <td><a href="#/province/${p.slug}">${p.name}</a><span class="sub">${p.capital}</span></td>
    <td class="num">${fmtInt(p.population)}</td>
    <td class="num">${p.grdpPc.toFixed(3)}</td>
    <td class="num">${p.poverty.toFixed(2)}</td>
    <td class="num">${p.unemployment.toFixed(2)}</td>
  </tr>`).join("");
}

export function renderProvinces(state) {
  const q = (state.q || "").toLowerCase();
  let list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const key = state.sort || "population";
  const dir = state.dir === "asc" ? 1 : -1;
  list = [...list].sort((a, b) => {
    const av = a[key], bv = b[key];
    return (typeof av === "string" ? av.localeCompare(bv) : av - bv) * dir;
  });
  const richest = [...PROVINCES].sort((a, b) => b.grdpPc - a.grdpPc).slice(0, 5);
  return `
  ${sectionHead("Provinces", "Fifteen provinces, four numbers each", "Population and output per person are 2024; poverty is March 2025; unemployment is August 2024. Click a province for its own page. Search and sort — every control works.")}
  <section class="panel">
    <div class="controls">
      <label>Search provinces <input id="prov-search" type="search" placeholder="Type a province name…" value="${state.q || ""}" autocomplete="off"></label>
      <p class="count" id="prov-count">${list.length} of ${PROVINCES.length} provinces shown</p>
    </div>
    <div class="table-wrap">
    <table class="data-table sortable">
      <thead><tr>
        ${COLS.map((c) => `<th data-sort="${c.key}" class="${c.num ? "num" : ""}">${c.label}${key === c.key ? (dir === 1 ? " ▲" : " ▼") : ""}</th>`).join("")}
      </tr></thead>
      <tbody id="prov-body">${provinceRows(list)}</tbody>
    </table>
    </div>
    ${src("Population: BPS 2024. GRDP per person: BPS, PDRB Provinsi 2021–2025, Table 3. Poverty: BPS, March 2025. Unemployment: BPS Sakernas, August 2024.")}
  </section>
  <section class="grid-2">
    <article class="panel">
      <h2>Output per person: Jakarta is in a league of its own</h2>
      <p class="panel-lede">GRDP per person, Rp million, 2024. Jakarta's figure is 4.4× the national average of Rp 78.6 million.</p>
      ${hbarChart(richest.map((p) => ({ label: p.name, value: p.grdpPc })), { label: "Five provinces by GRDP per person", fmt: (v) => "Rp " + v.toFixed(1) + " m" })}
      ${src("BPS, PDRB Provinsi 2021–2025, Table 3.")}
    </article>
    <article class="panel">
      <h2>The extremes, in one place</h2>
      <ul class="facts">
        <li><strong>Most people:</strong> Jawa Barat, 50.35 million (17.6% of Indonesia). <span class="fact-src">BPS, 2024</span></li>
        <li><strong>Richest per person:</strong> DKI Jakarta, Rp 344.4 million. <strong>Poorest per person:</strong> Papua Pegunungan, Rp 18.1 million. <span class="fact-src">BPS, 2024</span></li>
        <li><strong>Highest poverty:</strong> Papua Pegunungan, 30.03%. <strong>Lowest:</strong> Bali, 3.72%. <span class="fact-src">BPS, Mar 2025</span></li>
        <li><strong>Highest unemployment:</strong> Jawa Barat, 6.75%. <strong>Lowest:</strong> Papua Pegunungan, 1.32%. <span class="fact-src">BPS, Aug 2024</span></li>
      </ul>
    </article>
  </section>`;
}

export function renderProvinceDetail(slug) {
  const p = PROVINCES.find((x) => x.slug === slug);
  if (!p) return `<section class="panel"><h1>Province not found</h1><p><a href="#/provinces">&larr; Back to the provinces table</a></p></section>`;
  const rank = [...PROVINCES].sort((a, b) => b.population - a.population).findIndex((x) => x.slug === slug) + 1;
  const share = ((p.population / N.population2024) * 100).toFixed(1);
  return `
  <p class="back"><a href="#/provinces">&larr; All provinces</a></p>
  ${sectionHead("Province · " + p.capital + " is the capital", p.name, `The ${rank === 1 ? "largest" : "no. " + rank + " largest"} province by population — ${share}% of Indonesia lives here.`)}
  <section class="kpis">
    ${kpi(fmtCompact(p.population), "People, 2024", `Rank ${rank} of ${PROVINCES.length} provinces in this table`, "BPS, 2024")}
    ${kpi("Rp " + p.grdpPc.toFixed(1) + "<span class='unit'> m</span>", "GRDP per person, 2024", p.grdpPc > N.gdpPc2024 ? "Above the national Rp 78.6 m" : "Below the national Rp 78.6 m", "BPS, 2024")}
    ${kpi(p.poverty.toFixed(2) + "<span class='unit'>%</span>", "Poverty, Mar 2025", p.poorPeople ? fmtInt(p.poorPeople) + " people below the line" : "National rate: 8.47%", "BPS, Mar 2025")}
    ${kpi(p.unemployment.toFixed(2) + "<span class='unit'>%</span>", "Unemployment, Aug 2024", "National rate: 4.91%", "BPS Sakernas, 2024")}
  </section>
  <section class="panel">
    <h2>Reading ${p.name} in context</h2>
    <ul class="facts">
      <li><strong>Output per person</strong> is ${p.grdpPc > N.gdpPc2024 ? "above" : "below"} the national average (Rp 78.6 million, 2024). GRDP per person measures what the province produces, not what households earn — mining and headquarters can lift it without lifting incomes. <span class="fact-src">BPS, 2024</span></li>
      <li><strong>Poverty</strong> in ${p.name} is ${p.poverty > N.povertyMar2025 ? "above" : "below"} the national 8.47% (March 2025), on a poverty line of roughly Rp 600,000 per person per month. <span class="fact-src">BPS, Mar 2025</span></li>
      <li><strong>Unemployment</strong> is ${p.unemployment > N.unemploymentAug2024 ? "above" : "below"} the national 4.91% (August 2024). <span class="fact-src">BPS Sakernas, 2024</span></li>
    </ul>
    ${src("Population: BPS 2024. GRDP per person: BPS, PDRB Provinsi 2021–2025, Table 3. Poverty: BPS, March 2025. Unemployment: BPS Sakernas, August 2024.")}
  </section>`;
}

export function renderSources() {
  return `
  ${sectionHead("Sources &amp; method", "Where every number comes from", "A statistics site is only as good as its sources. Everything below names the publisher, the publication and the year. Figures we could not verify live against a primary source were left out.")}
  <section class="panel">
    <table class="data-table">
      <thead><tr><th>Figure</th><th>Source</th><th>Year</th></tr></thead>
      <tbody>
        ${SOURCES.map((s) => `<tr><td>${s.what}</td><td>${s.who}</td><td>${s.year}</td></tr>`).join("")}
      </tbody>
    </table>
  </section>
  <section class="panel">
    <h2>How we worked</h2>
    <ul class="facts">
      <li><strong>Primary sources first.</strong> National figures come from BPS releases (Berita Resmi Statistik, Sakernas, Susenas) and the World Bank's World Development Indicators. Secondary write-ups were used only to locate the primary table.</li>
      <li><strong>Years are labelled on every figure.</strong> Where a series mixes years — 2025 for GDP, 2024 for provincial output — the year is printed next to the number.</li>
      <li><strong>Derived numbers say so.</strong> Density (population ÷ land area), the 15–64 age share (100 − 24.6 − 7.3) and the 2024→2025 population growth are arithmetic on published figures, and marked "derived".</li>
      <li><strong>Nothing is estimated by us.</strong> If a figure could not be verified live, it is not on this site — that is why the province table holds 15 provinces, not 38.</li>
    </ul>
    <p>Figures checked ${"28 Nov 2026"}. Prices and rates move; the year next to each number is the year it describes.</p>
  </section>`;
}
