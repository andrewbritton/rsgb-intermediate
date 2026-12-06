/* In-app EX308 booklet: a slide-up viewer over whatever screen is open, so the question (and any
   mock-exam timer) underneath carries on untouched. Content comes from /data/ex308-book.js.
   Helpers (jump to the right section, frequency search) switch off in mock exams and when the
   "exam realism" setting is on, because the real booklet has neither. */
(() => {
  "use strict";
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const B = () => window.EX308_BOOK || {};
  const TABS = [["schedule", "Schedule 1"], ["bandplans", "Band plans"], ["formulae", "Formulae"], ["colours", "Colours"]];
  const PDF = "https://rsgb.services/public/exams/exam-forms/260122_EX308_Intermediate_v1.pdf";
  let opts = { realism: () => false, inMock: () => false }, tab = "schedule", sheet = null, lastScroll = {};

  function scheduleHTML(helpers) {
    const rows = B().schedule || [];
    return `
      ${helpers ? `<label class="ex-search"><span>Find a frequency</span><input id="ex-q" inputmode="decimal" autocomplete="off" placeholder="10.12 or 145.5 or 1850 kHz"></label><p class="ex-hint" id="ex-hint"></p>` : ""}
      <p class="ex-foot">Max PEP = maximum peak envelope power level in watts (and dB relative to 1 watt).</p>
      <div class="ex-sched">${rows.map((r, i) => `<div class="ex-row" data-row="${i}"><div class="ex-band">${esc(r.band)}</div><dl><dt>Amateur</dt><dd>${esc(r.amateur)}</dd><dt>Satellite</dt><dd>${esc(r.sat)}</dd><dt>Max PEP</dt><dd>${esc(r.power)}</dd></dl></div>`).join("")}</div>
      ${(B().scheduleNotes || []).map(n => `<p class="ex-foot">${esc(n)}</p>`).join("")}`;
  }
  function bandplansHTML() {
    const bp = B().bandplans || [];
    return bp.map(p => `
      <h3 class="ex-h">${esc(p.title)}</h3>
      <div class="ex-tablewrap"><table class="ex-table">
        <thead><tr>${(p.columns || ["Frequency", "Necessary bandwidth", "UK usage"]).map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>
        <tbody class="ex-plan">${(p.rows || []).map(r => `<tr>${r.map((c, j) => `<td${j === 0 ? ' class="ex-band"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>
      ${p.notesTitle ? `<p class="ex-ntitle">${esc(p.notesTitle)}</p>` : ""}${(p.notes || []).map(n => `<p class="ex-foot">${esc(n)}</p>`).join("")}`).join("")
      + `<h3 class="ex-h">Notes to the bandplans</h3>` + (B().bandplanNotes || []).map(n => `<p class="ex-foot">${esc(n)}</p>`).join("");
  }
  function formulaeHTML() {
    return (B().formulae || []).map(g => `
      <h3 class="ex-h">${esc(g.title)}</h3>${g.sub ? `<p class="ex-foot">${esc(g.sub)}</p>` : ""}
      <div class="ex-formulae">${(g.items || []).map(f => `<div class="ex-f"><span class="ex-fname">${esc(f[0])}</span><span class="ex-fx">${f[1]}</span></div>`).join("")}</div>`).join("");
  }
  function coloursHTML() {
    const c = B().colours || {};
    return `
      <div class="ex-tablewrap"><table class="ex-table ex-colours">
        <thead><tr>${(c.columns || []).map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
        <tbody>${(c.rows || []).map(r => `<tr>${r.map((v, j) => j === 0 ? `<td><span class="ex-swatch" style="background:${(c.swatch?.[r[0].toLowerCase()] || "transparent")}"></span>${esc(v)}</td>` : `<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>
      ${(c.notes || []).map(n => `<p class="ex-foot">${esc(n)}</p>`).join("")}`;
  }

  // Frequency search: tries the number as MHz, as kHz and as GHz, so "10.12", "1850" and "2.4" all work.
  function findRows(text) {
    const m = String(text).replace(",", ".").match(/(\d+(?:\.\d+)?)\s*(khz|mhz|ghz|k|m|g)?/i);
    if (!m) return [];
    const n = +m[1], u = (m[2] || "").toLowerCase()[0];
    const tries = u === "k" ? [n / 1000] : u === "g" ? [n * 1000] : u === "m" ? [n] : [n, n / 1000, n * 1000];
    const rows = B().schedule || [];
    for (const f of tries) {
      const hits = rows.map((r, i) => (f >= r.lo && f <= r.hi ? i : -1)).filter(i => i >= 0);
      if (hits.length) return hits;
    }
    return [];
  }
  function bindSearch() {
    const q = sheet.querySelector("#ex-q"), hint = sheet.querySelector("#ex-hint");
    if (!q) return;
    q.addEventListener("input", () => {
      sheet.querySelectorAll(".ex-hit").forEach(el => el.classList.remove("ex-hit"));
      if (!q.value.trim()) { hint.textContent = ""; return; }
      const hits = findRows(q.value);
      if (!hits.length) { hint.textContent = "Not in an Intermediate band."; return; }
      hint.textContent = "";
      hits.forEach(i => sheet.querySelectorAll(`[data-row="${i}"]`).forEach(el => el.classList.add("ex-hit")));
      sheet.querySelector(`[data-row="${hits[0]}"]`).scrollIntoView({ block: "center", behavior: "smooth" });
    });
  }

  function renderBody() {
    const helpers = !opts.realism() && !opts.inMock();
    const body = sheet.querySelector(".ex-body");
    body.innerHTML = { schedule: () => scheduleHTML(helpers), bandplans: bandplansHTML, formulae: formulaeHTML, colours: coloursHTML }[tab]()
      + `<p class="ex-foot">${esc(B().source || "")}</p><p class="ex-pdf"><a href="${PDF}" target="_blank" rel="noopener">View the official EX308 PDF</a> (opens outside the app, needs a signal)</p>`;
    sheet.querySelectorAll(".ex-tab").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === tab)));
    body.scrollTop = lastScroll[tab] || 0;
    if (tab === "schedule") bindSearch();
  }

  function open(section) {
    if (section && !opts.realism() && !opts.inMock() && TABS.some(t => t[0] === section)) tab = section;
    if (sheet) { renderBody(); return; }
    sheet = document.createElement("div");
    sheet.className = "ex-back";
    sheet.innerHTML = `
      <div class="ex-sheet" role="dialog" aria-modal="true" aria-label="EX308 reference booklet">
        <div class="ex-head">
          <b>EX308 booklet</b>
          <button class="ex-close" aria-label="Close booklet">Done</button>
        </div>
        <div class="ex-tabs" role="tablist">${TABS.map(([k, n]) => `<button class="ex-tab" role="tab" data-tab="${k}">${n}</button>`).join("")}</div>
        <div class="ex-body"></div>
      </div>`;
    document.body.appendChild(sheet);
    document.documentElement.classList.add("ex-open");
    sheet.querySelector(".ex-close").onclick = close;
    sheet.addEventListener("click", e => { if (e.target === sheet) close(); });
    sheet.querySelector(".ex-tabs").addEventListener("click", e => {
      const b = e.target.closest(".ex-tab"); if (!b) return;
      lastScroll[tab] = sheet.querySelector(".ex-body").scrollTop;
      tab = b.dataset.tab; renderBody();
    });
    renderBody();
    requestAnimationFrame(() => sheet.classList.add("ex-in"));
  }
  function close() {
    if (!sheet) return;
    lastScroll[tab] = sheet.querySelector(".ex-body").scrollTop;
    sheet.remove(); sheet = null;
    document.documentElement.classList.remove("ex-open");
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape" && sheet) close(); });

  window.Booklet = { open, close, findRows, setup: o => { opts = { ...opts, ...o }; } };
})();
