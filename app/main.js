// Router and interactions for Nusantara Numbers. Hash routes:
// #/ overview, #/population, #/economy, #/work, #/provinces,
// #/province/<slug>, #/sources. The provinces table's search and sort
// are wired here, after each render.

import { renderOverview, renderPopulation, renderEconomy, renderWork, renderProvinces, renderProvinceDetail, renderSources, provinceRows } from "./views.js";
import { PROVINCES } from "./data.js";

const view = document.getElementById("view");
const navLinks = [...document.querySelectorAll("[data-route]")];

const provState = { q: "", sort: "population", dir: "desc" };

function route() {
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const page = parts[0] || "";
  let html;
  if (page === "") html = renderOverview();
  else if (page === "population") html = renderPopulation();
  else if (page === "economy") html = renderEconomy();
  else if (page === "work") html = renderWork();
  else if (page === "provinces") html = renderProvinces(provState);
  else if (page === "province") html = renderProvinceDetail(parts[1] || "");
  else if (page === "sources") html = renderSources();
  else html = `<section class="panel"><h1>Page not found</h1><p><a href="#/">&larr; Back to the overview</a></p></section>`;
  view.innerHTML = html;
  window.scrollTo(0, 0);
  navLinks.forEach((a) => {
    const r = a.getAttribute("data-route");
    a.classList.toggle("active", r === page || (r === "" && page === ""));
  });
  if (page === "provinces") wireProvinces();
}

function applyProvFilter() {
  const q = provState.q.toLowerCase();
  let list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const dir = provState.dir === "asc" ? 1 : -1;
  list = [...list].sort((a, b) => {
    const av = a[provState.sort], bv = b[provState.sort];
    return (typeof av === "string" ? av.localeCompare(bv) : av - bv) * dir;
  });
  const body = document.getElementById("prov-body");
  if (body) body.innerHTML = provinceRows(list);
  const count = document.getElementById("prov-count");
  if (count) count.textContent = `${list.length} of ${PROVINCES.length} provinces shown`;
  // keep the sort arrow on the active header
  document.querySelectorAll(".sortable th").forEach((th) => {
    const key = th.getAttribute("data-sort");
    const base = th.textContent.replace(/ [▲▼]$/, "");
    th.textContent = base + (key === provState.sort ? (dir === 1 ? " ▲" : " ▼") : "");
  });
}

function wireProvinces() {
  const input = document.getElementById("prov-search");
  if (input) {
    input.addEventListener("input", () => {
      provState.q = input.value;
      applyProvFilter();
    });
    // keep focus and caret where they were across re-renders of the table
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }
  document.querySelectorAll(".sortable th").forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.getAttribute("data-sort");
      if (provState.sort === key) provState.dir = provState.dir === "asc" ? "desc" : "asc";
      else { provState.sort = key; provState.dir = key === "name" ? "asc" : "desc"; }
      applyProvFilter();
    });
  });
}

window.addEventListener("hashchange", route);
route();
