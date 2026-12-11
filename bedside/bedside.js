/* Learn BedSide engine.
   - Finds every <section data-bedside="KEY"> whose KEY exists in window.BEDSIDE and adds a "Learn BedSide" button.
   - Opens a modal panel built from that review (bedside/data/KEY.js).
   - No network calls, no storage. Review text is escaped; only **bold** is supported. */
(function () {
  "use strict";
  var DATA = window.BEDSIDE || {};
  var SRC = window.BEDSIDE_SOURCES || {};
  var VERDICT = { aligned: ["✓", "Aligned"], check: ["!", "Check"], gap: ["✕", "Gap"], outside: ["◇", "Outside protocol"] };
  var STATUS = { active: "Active", watch: "Watch", resolved: "Resolved" };
  var TABS = [["overview", "Overview"], ["problems", "Problems"], ["compare", "Plan vs protocol"], ["next", "Next steps"], ["sources", "Sources"]];
  var dlg, bodyEl, titleEl, subEl, tabsEl, current = "overview", review = null;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); }
  function chip(kind, map) { var m = map[kind] || ["", kind]; return '<span class="bs-chip ' + esc(kind) + '">' + (m[0] ? m[0] + " " : "") + esc(m[1] || m) + "</span>"; }
  function ref(r) {
    var s = SRC[r.d] || { short: r.d };
    var label = s.short + (r.t ? ": " + r.t : "") + (r.p ? " (p." + r.p + ")" : "");
    if (!s.file) return '<span class="bs-ref gen">' + esc(label) + "</span>";
    var href = s.file;
    if (s.pageOffset != null && r.p) { var n = parseInt(r.p, 10); if (n) href += "#page=" + (n + s.pageOffset); }
    return '<a class="bs-ref" target="_blank" rel="noopener" href="' + esc(href) + '">' + esc(label) + "</a>";
  }
  function refs(list) { return list && list.length ? '<div class="bs-refs">' + list.map(ref).join("") + "</div>" : ""; }
  function ul(items) { return items && items.length ? "<ul>" + items.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul>" : ""; }

  function viewOverview(r) {
    var h = '<p class="bs-lead">' + fmt(r.summary) + "</p>";
    if (r.findings && r.findings.length) {
      h += "<h3>Main findings</h3><ol class='bs-find'>" + r.findings.map(function (f) { return "<li><div><b>" + fmt(f.t) + "</b> " + fmt(f.d) + "</div></li>"; }).join("") + "</ol>";
    }
    if (r.confirm && r.confirm.length) {
      h += '<div class="bs-card bs-confirm"><h3>Confirm these first</h3><ul>' + r.confirm.map(function (c) { return "<li><b>" + fmt(c.q) + "</b>" + fmt(c.why) + "</li>"; }).join("") + "</ul></div>";
    }
    if (r.numbers && r.numbers.length) {
      h += "<h3>Key numbers</h3><div class='bs-nums'>" + r.numbers.map(function (n) { return '<div class="bs-num"><b>' + esc(n.label) + "</b><span>" + esc(n.value) + "</span>" + (n.note ? "<small>" + esc(n.note) + "</small>" : "") + "</div>"; }).join("") + "</div>";
    }
    if (r.teaching && r.teaching.length) {
      h += "<h3>Teaching points</h3>" + r.teaching.map(function (t) { return '<div class="bs-tip">' + fmt(t) + "</div>"; }).join("");
    }
    return h;
  }
  function viewProblems(r) {
    return r.problems.map(function (p, i) {
      var h = '<details class="bs-prob"' + (i === 0 ? " open" : "") + "><summary>" + esc(p.name) + chip(p.status, STATUS) + '</summary><div class="bs-pbody">';
      h += "<p>" + fmt(p.why) + "</p>";
      if (p.ddx && p.ddx.length) {
        h += "<h4>Differentials</h4><div class='bs-ddx'>" + p.ddx.map(function (d) { return '<div class="bs-dx"><b>' + esc(d.dx) + '</b><div class="bs-for">' + fmt(d.for) + '</div><div class="bs-against">' + fmt(d.against) + "</div></div>"; }).join("") + "</div>";
      }
      if (p.check && p.check.length) h += "<h4>Check and do</h4>" + ul(p.check);
      h += refs(p.refs) + "</div></details>";
      return h;
    }).join("");
  }
  function viewCompare(r) {
    var legend = '<div class="bs-legend">' +
      '<span>' + chip("aligned", VERDICT) + ' matches the protocol</span>' +
      '<span>' + chip("check", VERDICT) + ' needs confirming</span>' +
      '<span>' + chip("gap", VERDICT) + ' differs from it</span>' +
      '<span>' + chip("outside", VERDICT) + ' not covered by the documents</span></div>';
    return legend + r.compare.map(function (c) {
      return '<div class="bs-cmp ' + esc(c.verdict) + '"><header><h4>' + esc(c.topic) + "</h4>" + chip(c.verdict, VERDICT) + "</header>" +
        '<div class="bs-row"><b>Protocol</b><div>' + fmt(c.protocol) + "</div></div>" +
        '<div class="bs-row"><b>Current plan</b><div>' + fmt(c.current) + "</div></div>" +
        '<div class="bs-row sug"><b>Suggestion</b><div>' + fmt(c.suggest) + "</div></div>" + refs(c.refs) + "</div>";
    }).join("");
  }
  function steps(list) { return '<ul class="bs-steps">' + list.map(function (s) { return "<li><div>" + fmt(s.t) + refs(s.refs) + "</div></li>"; }).join("") + "</ul>"; }
  function viewNext(r) {
    var a = r.actions || {};
    return (a.today ? "<h3>Today</h3>" + steps(a.today) : "") + (a.week ? "<h3>This week</h3>" + steps(a.week) : "") + (a.discharge ? "<h3>Before discharge</h3>" + steps(a.discharge) : "");
  }
  function viewSources() {
    var h = "<p class='bs-intro'>Page numbers are the printed page numbers of each document. ETAT links jump to the page in the PDF. The NNCP is stored as text, so its links open the file.</p><div class='bs-src'>";
    Object.keys(SRC).forEach(function (k) {
      var s = SRC[k];
      h += '<div class="bs-card"><b>' + esc(s.short) + "</b><br>" + esc(s.name) + (s.file ? '<br><a target="_blank" rel="noopener" href="' + esc(s.file) + '">Open ' + esc(s.file) + "</a>" : "") + "</div>";
    });
    return h + "</div>";
  }
  var VIEWS = { overview: viewOverview, problems: viewProblems, compare: viewCompare, next: viewNext, sources: viewSources };

  function render() {
    bodyEl.innerHTML = VIEWS[current](review);
    bodyEl.scrollTop = 0;
    Array.prototype.forEach.call(tabsEl.children, function (b) { b.setAttribute("aria-selected", b.dataset.t === current ? "true" : "false"); });
  }
  function build() {
    dlg = document.createElement("dialog");
    dlg.className = "bs";
    dlg.setAttribute("aria-labelledby", "bs-title");
    dlg.innerHTML = '<div class="bs-head"><div><p class="bs-eyebrow">Learn BedSide</p><h2 id="bs-title"></h2><p class="bs-sub" id="bs-sub"></p></div><button class="bs-x" type="button" aria-label="Close">×</button></div>' +
      '<div class="bs-tabs" role="tablist"></div><div class="bs-body" tabindex="0"></div>' +
      '<div class="bs-note"><span>Decision support for the clinical team, built from the supplied protocols and the ward note. Verify against the patient and senior judgement before acting. Items marked General practice are not in the protocols.</span><button class="bs-note-x" type="button" aria-label="Hide this notice">×</button></div>';
    document.body.appendChild(dlg);
    titleEl = dlg.querySelector("#bs-title"); subEl = dlg.querySelector("#bs-sub"); tabsEl = dlg.querySelector(".bs-tabs"); bodyEl = dlg.querySelector(".bs-body");
    TABS.forEach(function (t) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "tab"); b.dataset.t = t[0]; b.textContent = t[1];
      b.addEventListener("click", function () { current = t[0]; render(); });
      tabsEl.appendChild(b);
    });
    dlg.querySelector(".bs-x").addEventListener("click", function () { dlg.close(); });
    var note = dlg.querySelector(".bs-note");
    note.querySelector(".bs-note-x").addEventListener("click", function () { note.hidden = true; });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  }
  function open(key) {
    review = DATA[key]; if (!review) return;
    if (!dlg) build();
    current = "overview";
    titleEl.textContent = review.title;
    subEl.textContent = review.basedOn + " · reviewed " + review.reviewed;
    render();
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  }
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 8h6M9 12h4"/></svg>';
  function init() {
    Array.prototype.forEach.call(document.querySelectorAll("section[data-bedside]"), function (sec) {
      var key = sec.getAttribute("data-bedside");
      if (!DATA[key] || sec.querySelector(".bs-btn")) return;
      var b = document.createElement("button");
      b.type = "button"; b.className = "bs-btn"; b.setAttribute("aria-haspopup", "dialog");
      b.innerHTML = ICON + "<span>Learn BedSide</span>";
      b.addEventListener("click", function () { open(key); });
      var h2 = sec.querySelector("h2"); h2.parentNode.insertBefore(b, h2.nextSibling);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
