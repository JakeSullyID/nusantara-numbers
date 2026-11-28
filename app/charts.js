// Hand-rolled SVG charts for Nusantara Numbers. No library: each function
// takes plain arrays and returns an SVG string the views drop into the page.

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

// Vertical bar chart. points: [{label, value}]. Handles negative values.
export function barChart(points, opts = {}) {
  const W = opts.width || 640, H = opts.height || 260;
  const padL = 46, padR = 10, padT = 26, padB = 30;
  const vals = points.map((p) => p.value);
  const lo = Math.min(0, ...vals), hi = Math.max(...vals);
  const span = hi - lo || 1;
  const top = hi === 0 ? 1 : niceMax(hi);
  const bot = lo < 0 ? -niceMax(-lo) : 0;
  const range = top - bot || 1;
  const y = (v) => padT + (1 - (v - bot) / range) * (H - padT - padB);
  const slot = (W - padL - padR) / points.length;
  const bw = Math.min(46, slot * 0.62);
  const zeroY = y(0);
  const fmt = opts.fmt || ((v) => (v > 0 ? "+" : "") + v.toFixed(2).replace(/\.?0+$/, ""));
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label || "bar chart")}">`;
  // gridlines at 0, mid and top
  for (const gv of [bot, (bot + top) / 2, top]) {
    s += `<line x1="${padL}" y1="${y(gv)}" x2="${W - padR}" y2="${y(gv)}" stroke="#e3dcc9" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${y(gv) + 4}" text-anchor="end" font-size="11" fill="#6b6f6a">${fmt(gv)}</text>`;
  }
  s += `<line x1="${padL}" y1="${zeroY}" x2="${W - padR}" y2="${zeroY}" stroke="#9a938a" stroke-width="1"/>`;
  points.forEach((p, i) => {
    const x = padL + slot * i + (slot - bw) / 2;
    const yv = y(p.value), y0 = y(0);
    const topY = Math.min(yv, y0), h = Math.max(1, Math.abs(y0 - yv));
    const fill = p.value < 0 ? "#a41f24" : opts.color || "#0d4f45";
    s += `<rect x="${x.toFixed(1)}" y="${topY.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${fill}"/>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(topY - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="#17211e">${fmt(p.value)}</text>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#6b6f6a">${esc(p.label)}</text>`;
  });
  return s + "</svg>";
}

// Line chart with dots. points: [{label, value}]. Handles negatives.
export function lineChart(points, opts = {}) {
  const W = opts.width || 640, H = opts.height || 260;
  const padL = 46, padR = 16, padT = 26, padB = 30;
  const vals = points.map((p) => p.value);
  const lo = Math.min(...vals), hi = Math.max(...vals);
  const top = niceMax(hi), bot = lo < 0 ? -niceMax(-lo) : Math.max(0, Math.floor(Math.min(...vals)));
  const range = top - bot || 1;
  const x = (i) => padL + (i * (W - padL - padR)) / (points.length - 1);
  const y = (v) => padT + (1 - (v - bot) / range) * (H - padT - padB);
  const fmt = opts.fmt || ((v) => v.toFixed(2).replace(/\.?0+$/, ""));
  const color = opts.color || "#0d4f45";
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label || "line chart")}">`;
  for (const gv of [bot, (bot + top) / 2, top]) {
    s += `<line x1="${padL}" y1="${y(gv)}" x2="${W - padR}" y2="${y(gv)}" stroke="#e3dcc9" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${y(gv) + 4}" text-anchor="end" font-size="11" fill="#6b6f6a">${fmt(gv)}</text>`;
  }
  if (bot < 0 && top > 0) {
    s += `<line x1="${padL}" y1="${y(0)}" x2="${W - padR}" y2="${y(0)}" stroke="#9a938a" stroke-width="1"/>`;
  }
  const d = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  s += `<path d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  points.forEach((p, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4" fill="#f7f2e7" stroke="${color}" stroke-width="2.5"/>`;
    s += `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="#17211e">${fmt(p.value)}</text>`;
    s += `<text x="${x(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#6b6f6a">${esc(p.label)}</text>`;
  });
  return s + "</svg>";
}

// Horizontal bar chart (for rankings). rows: [{label, value, note?}]
export function hbarChart(rows, opts = {}) {
  const W = opts.width || 640, rowH = 34, padL = 132, padR = 64, padT = 8;
  const H = padT + rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const fmt = opts.fmt || ((v) => v.toLocaleString("en-US"));
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label || "ranking chart")}">`;
  rows.forEach((r, i) => {
    const y = padT + i * rowH;
    const w = Math.max(2, ((W - padL - padR) * r.value) / max);
    s += `<text x="${padL - 8}" y="${y + 17}" text-anchor="end" font-size="12" fill="#17211e">${esc(r.label)}</text>`;
    s += `<rect x="${padL}" y="${y + 5}" width="${w.toFixed(1)}" height="16" rx="3" fill="${r.color || opts.color || "#0d4f45"}"/>`;
    s += `<text x="${padL + w + 8}" y="${y + 18}" font-size="12" font-weight="600" fill="#17211e">${fmt(r.value)}</text>`;
  });
  return s + "</svg>";
}

// Donut chart. parts: [{label, value, color}]
export function donut(parts, opts = {}) {
  const size = opts.size || 220, thick = opts.thick || 34;
  const r = size / 2 - thick / 2 - 4, cx = size / 2, cy = size / 2;
  const total = parts.reduce((a, p) => a + p.value, 0);
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(opts.label || "donut chart")}">`;
  let a0 = -Math.PI / 2;
  for (const p of parts) {
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    s += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)}" fill="none" stroke="${p.color}" stroke-width="${thick}"/>`;
    a0 = a1;
  }
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="#17211e">${esc(opts.center || "")}</text>`;
  s += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#6b6f6a">${esc(opts.centerSub || "")}</text>`;
  return s + "</svg>";
}

export function fmtInt(n) {
  return Math.round(n).toLocaleString("en-US");
}

export function fmtCompact(n) {
  if (n >= 1e6) return (n / 1e6).toFixed(2).replace(/\.?0+$/, "") + " m";
  if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, "") + " k";
  return String(n);
}
