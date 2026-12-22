/* The AI 2027 Test. Chart rendering and calm scroll behaviour. Original code and SVG. */
(function () {
  "use strict";

  var S = window.SITE, D = document, NS = "http://www.w3.org/2000/svg";
  var motionOK = !!window.__motionOK;
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function q(sel, root) { return (root || D).querySelector(sel); }
  function qa(sel, root) { return Array.prototype.slice.call((root || D).querySelectorAll(sel)); }
  function setHTML(id, html) { var e = D.getElementById(id); if (e) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function pill(st, text) { return '<span class="pill pill--' + st + '">' + (text || S.status[st].label) + "</span>"; }
  function ts(d) { return new Date(d + "T00:00:00Z").getTime(); }
  function fmtDate(d, withYear) {
    var x = new Date(d + "T00:00:00Z");
    return x.getUTCDate() + " " + MONTHS[x.getUTCMonth()] + (withYear === false ? "" : " " + x.getUTCFullYear());
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ease(k) { return k * k * (3 - 2 * k); }
  function tableHTML(caption, heads, rows, numCols) {
    var h = '<summary>Open data table</summary><div class="table-wrap"><table><caption>' + caption + "</caption><thead><tr>";
    heads.forEach(function (h, i) { h += '<th scope="col"' + (numCols && numCols.indexOf(i) >= 0 ? ' class="num"' : "") + ">" + h + "</th>"; });
    h += "</tr></thead><tbody>";
    rows.forEach(function (r) {
      h += "<tr>";
      r.forEach(function (c, i) { h += "<td" + (numCols && numCols.indexOf(i) >= 0 ? ' class="num"' : "") + ">" + c + "</td>"; });
      h += "</tr>";
    });
    return h + "</tbody></table></div>";
  }

  /* ------------------------------------------------------------ Gauge */
  function buildGauge() {
    var mount = q("#gauge-mount");
    if (!mount) return;
    var C = 2 * Math.PI * 96, arc = C * 0.75;
    var ticks = "";
    for (var i = 0; i <= 10; i++) {
      var a = (135 + i * 27) * Math.PI / 180;
      var x1 = 120 + 104 * Math.cos(a), y1 = 120 + 104 * Math.sin(a);
      var x2 = 120 + 111 * Math.cos(a), y2 = 120 + 111 * Math.sin(a);
      ticks += '<line class="gauge__tick' + (i === 6 ? " on" : "") + '" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"></line>';
    }
    mount.innerHTML =
      '<svg class="gauge__svg" viewBox="0 0 240 240" role="img" aria-label="Overall score: 60 out of 100">' +
        '<g transform="rotate(135 120 120)">' +
          '<circle class="gauge__track" cx="120" cy="120" r="96" stroke-dasharray="' + arc.toFixed(2) + " " + C.toFixed(2) + '"></circle>' +
          '<circle id="gauge-arc" class="gauge__value" cx="120" cy="120" r="96" stroke-dasharray="0 ' + C.toFixed(2) + '"></circle>' +
        "</g>" + ticks +
        '<text class="gauge__num" id="gauge-num" x="120" y="130">0</text>' +
        '<text class="gauge__of" x="120" y="152">OUT OF 100</text>' +
      "</svg>" +
      '<div class="gauge__copy">' +
        '<p class="kicker">Overall score <span aria-hidden="true">/</span> 23 milestones</p>' +
        '<p class="big">On track, at the slow edge.</p>' +
        "<p>The core is on track. The world around it is behind.</p>" +
        '<div class="gauge__chips">' +
          '<span class="chip">Core trajectory <b>69</b></span>' +
          '<span class="chip">World and institutions <b>53</b></span>' +
          '<span class="chip">Ahead <b>2</b></span>' +
          '<span class="chip">Behind <b>7</b></span>' +
        "</div>" +
      "</div>";

    var arcEl = q("#gauge-arc"), numEl = q("#gauge-num");
    function final() {
      arcEl.setAttribute("stroke-dasharray", (arc * S.overall / 100).toFixed(2) + " " + C.toFixed(2));
      numEl.textContent = S.overall;
    }
    if (!motionOK) { final(); return; }
    var t0 = null, dur = 1500;
    setTimeout(function () {
      requestAnimationFrame(function step(now) {
        if (t0 === null) t0 = now;
        var k = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
        arcEl.setAttribute("stroke-dasharray", (arc * S.overall * e / 100).toFixed(2) + " " + C.toFixed(2));
        numEl.textContent = Math.round(S.overall * e);
        if (k < 1) requestAnimationFrame(step);
      });
    }, 350);
  }

  /* ------------------------------------------------------------ Milestones */
  function buildMilestones() {
    qa(".milestones").forEach(function (ul) {
      var ch = ul.id.replace("ms-", "");
      var items = S.milestones.filter(function (m) { return m.ch === ch; });
      ul.innerHTML = items.map(function (m) {
        return '<li class="ms">' +
          '<h4 class="ms__title">' + esc(m.title) + "</h4>" + pill(m.status) +
          '<p class="ms__desc">' + esc(m.text) + "</p>" +
          '<p class="ms__ev">' + esc(m.evidence) + ' <a href="' + m.url + '" rel="noopener">Source: ' + esc(m.src) + "</a></p>" +
          "</li>";
      }).join("");
    });
  }

  /* ------------------------------------------------------------ Chapter 1 report card */
  function buildReportCard() {
    var el = q("#rc1");
    if (!el) return;
    var rows = [
      { name: "OSWorld-Verified, best system", actual: 60.8, forecast: 65, note: "At launch, 28 July 2025. Human baseline about 72%.", status: "behind" },
      { name: "SWE-bench Verified, best model", actual: 74.5, forecast: 85, note: "Claude Opus 4.1, July 2025.", status: "behind" }
    ];
    el.innerHTML = '<div class="rc__legend"><span><i class="l-fill"></i>Measured</span><span><i class="l-mark"></i>AI 2027 forecast for the same moment</span></div>' +
      rows.map(function (r) {
        return '<div class="rc__row">' +
          '<p class="rc__name">' + r.name + "</p>" +
          '<div class="rc__bar"><span class="rc__fill" style="--v:' + r.actual + '"></span><span class="rc__mark" style="--f:' + r.forecast + '" data-label="Forecast ' + r.forecast + '%"></span><span class="rc__val">' + r.actual + "%</span></div>" +
          '<p class="rc__note">' + r.note + "</p>" +
          "</div>";
      }).join("");
    setHTML("rc1-table", tableHTML("Chapter 01 benchmarks against the scenario",
      ["Benchmark", "Measured, mid 2025", "Scenario", "Gap", "Rating"],
      [["OSWorld-Verified, best system", "60.8%", "65%", "-4.2 pts", "Behind"], ["SWE-bench Verified, best model", "74.5%", "85%", "-10.5 pts", "Behind"]], [1, 2, 3]));
  }

  /* ------------------------------------------------------------ Timeline */
  var TL = null;
  function buildTimeline() {
    var svg = q("#tl-svg");
    if (!svg) return;
    var W = 1000, H = 362, L = 22, R = 22;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var t0 = ts(S.timeline.windowStart), t1 = ts(S.timeline.windowEnd);
    function X(d) { return L + (ts(d) - t0) / (t1 - t0) * (W - L - R); }
    var nowX = X(S.timeline.now), ySC = 114, yRE = 268;
    var sc = S.timeline.scenario, re = S.timeline.reality;
    var scShort = ["Published", "Stumbling Agents", "Agent-1", "Coding Automation", "China Wakes Up", "AI Takes Some Jobs", "Superhuman coder", "Superhuman researcher", "Superintelligence"];
    var reShort = ["Stargate: $500B", "GPT-5 ships", "Claude Code $500M", "Project Glasswing", "Anthropic raises $65B", "Hugging Face breach", "Kimi K3: 4 months back", "GPT-6 Astra, 40h", "S&P record, then drop", "METR: 1.9x due to AI", "Anthropic IPO, ~$1.5T", "S&P +6.7% in 2026"];
    var out = "";

    /* grid, years */
    for (var y = 2025; y <= 2027; y++) {
      [0, 3, 6, 9].forEach(function (mo) {
        var gx = X(y + "-" + (mo + 1 < 10 ? "0" : "") + (mo + 1) + "-01");
        if (gx < L || gx > W - R) return;
        out += '<line x1="' + gx.toFixed(1) + '" y1="40" x2="' + gx.toFixed(1) + '" y2="336" stroke="' + (mo === 0 ? "var(--rule-strong)" : "var(--rule)") + '" stroke-width="1" opacity="' + (mo === 0 ? 0.75 : 0.45) + '"></line>';
      });
      var mid = X(y + "-07-01");
      out += '<text x="' + mid.toFixed(1) + '" y="22" text-anchor="middle" style="font-size:11px;fill:var(--ink-2);letter-spacing:.14em">' + y + "</text>";
    }

    /* today */
    out += '<line class="tl-now" x1="' + nowX.toFixed(1) + '" y1="40" x2="' + nowX.toFixed(1) + '" y2="336"></line>';
    out += '<text x="' + (nowX - 7).toFixed(1) + '" y="54" text-anchor="end" style="font-size:10px;fill:var(--ink);letter-spacing:.1em">TODAY, 21 DEC 2026</text>';

    /* lane labels */
    out += '<text class="tl-lane" x="' + L + '" y="72">AI 2027 SCHEDULE</text>';
    out += '<text class="tl-lane" x="' + L + '" y="226">WHAT HAPPENED</text>';

    /* paths */
    var scSolid = sc.slice(0, 6), scFuture = sc.slice(5, 9);
    var dSC = "M" + scSolid.map(function (p) { return X(p.d).toFixed(1) + "," + ySC; }).join(" L");
    var dFU = "M" + scFuture.map(function (p) { return X(p.d).toFixed(1) + "," + ySC; }).join(" L");
    var dRE = "M" + re.map(function (p) { return X(p.d).toFixed(1) + "," + yRE; }).join(" L");
    out += '<path class="tl-re" id="tl-path-re" d="' + dRE + '"></path>';
    out += '<path class="tl-sc" id="tl-path-sc" d="' + dSC + '"></path>';
    out += '<path class="tl-future" id="tl-path-fu" d="' + dFU + '"></path>';

    /* chapter score strips */
    var ranges = [["2025-07-01", "2025-10-01"], ["2025-10-01", "2026-01-01"], ["2026-01-01", "2026-04-15"], ["2026-04-15", "2026-08-15"], ["2026-08-15", "2026-12-21"]];
    var strips = "";
    S.chapters.forEach(function (c, i) {
      var x1 = X(ranges[i][0]), x2 = X(ranges[i][1]), w = x2 - x1 - 4;
      strips += '<g class="tl-strip tl-strip--' + c.status + '" data-strip="' + c.id + '">' +
        '<rect x="' + (x1 + 2).toFixed(1) + '" y="160" width="' + w.toFixed(1) + '" height="24" rx="2"></rect>' +
        '<text x="' + (x1 + 2 + w / 2).toFixed(1) + '" y="176" text-anchor="middle">' + c.num + " <tspan>/</tspan> " + c.score + "</text></g>";
    });
    out += strips;

    /* scenario nodes */
    var scFirstX = X(sc[0].d), scSixX = X(sc[5].d), scEndX = X(sc[8].d);
    sc.forEach(function (p, i) {
      var x = X(p.d), above = i % 2 === 0;
      var ly = above ? ySC - 20 : ySC + 24;
      var anchor = i === 8 ? "end" : "middle", tx = i === 8 ? x + 4 : x;
      var th = i <= 5 ? (x - scFirstX) / (scSixX - scFirstX) : (x - scSixX) / (scEndX - scSixX);
      out += '<g class="tl-node" data-line="' + (i <= 5 ? "sc" : "fu") + '" data-t="' + th.toFixed(4) + '">' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + ySC + '" r="14" fill="transparent" data-ev="sc" data-i="' + i + '" style="cursor:pointer"></circle>' +
        '<circle class="tl-dot-sc" cx="' + x.toFixed(1) + '" cy="' + ySC + '" r="' + (i <= 5 ? 5.5 : 4.5) + '"></circle>' +
        '<text class="tl-label" x="' + tx.toFixed(1) + '" y="' + ly + '" text-anchor="' + anchor + '">' + scShort[i] + "</text></g>";
    });

    /* reality nodes with label placement */
    var slots = [[], [], [], [], [], []], offs = [-22, 24, -40, 42, -58, 60];
    var reFirstX = X(re[0].d), reLastX = X(re[re.length - 1].d);
    re.forEach(function (p, i) {
      var x = X(p.d), th = (x - reFirstX) / (reLastX - reFirstX);
      var label = reShort[i] || p.t;
      var w = label.length * 6.4 + 18, cx = clamp(x, L + w / 2, W - R - w / 2);
      var placedSlot = -1;
      for (var t = 0; t < slots.length; t++) {
        var s = (i + t) % slots.length;
        var lo = cx - w / 2, hi = cx + w / 2, ok = true;
        for (var k = 0; k < slots[s].length; k++) { if (!(lo > slots[s][k][1] + 10 || hi < slots[s][k][0] - 10)) { ok = false; break; } }
        if (ok) { slots[s].push([lo, hi]); placedSlot = s; break; }
      }
      var gapL = i > 0 ? x - X(re[i - 1].d) : 40, gapR = i < re.length - 1 ? X(re[i + 1].d) - x : 40;
      var hitR = Math.max(5, Math.min(14, gapL / 2 - 0.5, gapR / 2 - 0.5));
      out += '<g class="tl-node" data-line="re" data-t="' + th.toFixed(4) + '">' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + yRE + '" r="' + hitR.toFixed(1) + '" fill="transparent" data-ev="re" data-i="' + i + '" style="cursor:pointer"></circle>' +
        '<circle class="tl-dot-re" cx="' + x.toFixed(1) + '" cy="' + yRE + '" r="5"></circle>';
      if (placedSlot >= 0) out += '<text class="tl-label" x="' + cx.toFixed(1) + '" y="' + (yRE + offs[placedSlot]) + '" text-anchor="middle">' + label + "</text>";
      out += "</g>";
    });
    svg.innerHTML = out;

    /* buttons */
    var btns = q("#tl-btns");
    if (btns) {
      btns.innerHTML = S.chapters.map(function (c) {
        return '<button type="button" data-ch="' + c.id + '" aria-pressed="false">Ch ' + c.num + " / " + c.score + "</button>";
      }).join("");
    }

    /* tip */
    function showTip(kind, i) {
      var tip = q("#tl-tip"); if (!tip) return;
      if (kind === "ch") {
        var c = S.chapters.filter(function (x) { return x.id === i; })[0];
        tip.innerHTML = '<span class="kind kind--sc">Chapter ' + c.num + " / " + c.date + '</span><span><b>' + c.title + ".</b> " + esc(c.verdict) + " Score " + c.score + ".</span>";
        return;
      }
      var p = kind === "re" ? S.timeline.reality[i] : S.timeline.scenario[i];
      tip.innerHTML = '<span class="when">' + fmtDate(p.d) + '</span><span class="kind kind--' + (kind === "re" ? "re" : "sc") + '">' + (kind === "re" ? "Reality" : "Forecast, " + p.s) + "</span><span>" + esc(p.t) + ".</span>";
    }
    function resetTip() {
      var tip = q("#tl-tip"); if (!tip) return;
      tip.innerHTML = '<span class="kind kind--re">Reality</span><span>12 events drawn, January 2025 to 18 December 2026.</span><span class="kind kind--sc">Forecast</span><span>9 points through December 2027.</span>';
    }
    svg.addEventListener("click", function (e) {
      var c = e.target.closest ? e.target.closest("[data-ev]") : null;
      if (c) showTip(c.getAttribute("data-ev"), +c.getAttribute("data-i"));
    });
    svg.addEventListener("pointerover", function (e) {
      var c = e.target.closest ? e.target.closest("[data-ev]") : null;
      if (c) showTip(c.getAttribute("data-ev"), +c.getAttribute("data-i"));
    });
    svg.addEventListener("pointerleave", function () { resetTip(); });
    if (btns) {
      btns.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest("button[data-ch]") : null;
        if (!b) return;
        var ch = b.getAttribute("data-ch"), on = b.getAttribute("aria-pressed") !== "true";
        qa("button[data-ch]", btns).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        qa("[data-strip]", svg).forEach(function (g) { g.classList.remove("is-on"); });
        if (on) {
          b.setAttribute("aria-pressed", "true");
          var g = svg.querySelector('[data-strip="' + ch + '"]');
          if (g) g.classList.add("is-on");
          showTip("ch", ch);
        } else { resetTip(); }
      });
    }

    /* mobile list */
    var mob = q("#tl-mobile");
    if (mob) {
      var all = [];
      re.forEach(function (p) { all.push({ d: p.d, t: p.t, k: "re" }); });
      sc.forEach(function (p) { all.push({ d: p.d, t: p.t, k: "sc", s: p.s }); });
      all.sort(function (a, b) { return ts(a.d) - ts(b.d); });
      mob.innerHTML = '<ol class="tlm">' + all.map(function (p) {
        return '<li class="tlm__item tlm__item--' + p.k + '"><span class="tlm__d">' + fmtDate(p.d) + ' <em>' + (p.k === "re" ? "Reality" : "Forecast, " + p.s) + '</em></span><span class="tlm__t">' + esc(p.t) + "</span></li>";
      }).join("") + "</ol>";
    }

    /* data table */
    var rows = [];
    sc.forEach(function (p) { rows.push({ d: p.d, k: "Scenario", t: p.t + " (" + p.s + ")" }); });
    re.forEach(function (p) { rows.push({ d: p.d, k: "Reality", t: p.t }); });
    rows.sort(function (a, b) { return ts(a.d) - ts(b.d); });
    setHTML("tl-table", tableHTML("Scenario points and dated reality events", ["Date", "Line", "Event"], rows.map(function (r) { return [fmtDate(r.d), r.k, esc(r.t)]; })));

    /* cache paths for scroll scrubbing */
    var pSC = q("#tl-path-sc"), pFU = q("#tl-path-fu"), pRE = q("#tl-path-re");
    TL = {
      svg: svg,
      lenSC: pSC ? pSC.getTotalLength() : 0,
      lenFU: pFU ? pFU.getTotalLength() : 0,
      lenRE: pRE ? pRE.getTotalLength() : 0,
      nodes: qa(".tl-node", svg).map(function (g) { return { el: g, line: g.getAttribute("data-line"), t: parseFloat(g.getAttribute("data-t")) }; }),
      tipped: false, done: false
    };
    if (!motionOK) { setTL(1); resetTip(); }
    window.__resetTip = resetTip;
  }

  function setTL(p) {
    if (!TL) return;
    var paths = { sc: q("#tl-path-sc"), fu: q("#tl-path-fu"), re: q("#tl-path-re") };
    var prog = { sc: ease(clamp(p / 0.55, 0, 1)), fu: ease(clamp((p - 0.55) / 0.45, 0, 1)), re: ease(clamp((p - 0.15) / 0.85, 0, 1)) };
    if (paths.sc) paths.sc.style.strokeDashoffset = (TL.lenSC * (1 - prog.sc)).toFixed(1);
    if (paths.fu) paths.fu.style.strokeDashoffset = (TL.lenFU * (1 - prog.fu)).toFixed(1);
    if (paths.re) paths.re.style.strokeDashoffset = (TL.lenRE * (1 - prog.re)).toFixed(1);
    TL.nodes.forEach(function (n) {
      var k = prog[n.line];
      n.el.style.opacity = (p >= 0.995 || k >= n.t - 0.015) ? "1" : "0";
    });
    if (p >= 0.995 && !TL.tipped) { TL.tipped = true; if (window.__resetTip) window.__resetTip(); }
  }
  function initTLPaths() {
    if (!TL || !motionOK) return;
    [["#tl-path-sc", TL.lenSC], ["#tl-path-fu", TL.lenFU], ["#tl-path-re", TL.lenRE]].forEach(function (pair) {
      var e = q(pair[0]);
      if (e) { e.style.strokeDasharray = pair[1].toFixed(1) + " " + pair[1].toFixed(1); e.style.strokeDashoffset = pair[1].toFixed(1); }
    });
    TL.nodes.forEach(function (n) { n.el.style.opacity = "0"; });
  }
  function scrollTL() {
    if (!TL || !motionOK) return;
    if (TL.done || window.innerWidth <= 700 || !TL.svg) { setTL(1); return; }
    var r = TL.svg.getBoundingClientRect(), vh = window.innerHeight || 800;
    var p = (vh * 0.86 - r.top) / (r.height * 0.92);
    if (p >= 1) { TL.done = true; setTL(1); return; }
    setTL(clamp(p, 0, 1));
  }

  /* ------------------------------------------------------------ Frontier board */
  function buildFrontier() {
    var el = q("#frontier");
    if (!el) return;
    var F = S.frontier, i = 0;
    var h = '<div class="frontier__grid" role="group" aria-label="Frontier model releases by lab and quarter">';
    h += '<div class="frontier__cell frontier__cell--h top"></div>';
    F.quarters.forEach(function (qn) { h += '<div class="frontier__cell frontier__cell--h top">' + qn + "</div>"; });
    F.labs.forEach(function (lab) {
      h += '<div class="frontier__rowlabel">' + lab + "</div>";
      F.quarters.forEach(function (qn) {
        h += '<div class="frontier__cell">';
        F.cells[qn][lab].forEach(function (m) {
          h += '<span class="mchip' + (m.rec ? " rec" : "") + '" style="--i:' + (i++) + '">' + m.n + "<small>" + m.d + (m.rec ? ", ECI high" : "") + "</small></span>";
        });
        h += "</div>";
      });
    });
    el.innerHTML = h + "</div>";

    var rows = [];
    F.labs.forEach(function (lab) { F.quarters.forEach(function (qn) { F.cells[qn][lab].forEach(function (m) { rows.push([lab, qn, m.n, m.d, m.rec ? "New ECI high" : ""]); }); }); });
    setHTML("frontier-table", tableHTML("Frontier model releases, mid-2025 to December 2026", ["Lab", "Quarter", "Model", "Date", "Note"], rows));
  }

  /* ------------------------------------------------------------ METR chart */
  function buildMetr() {
    var svg = q("#metr-svg");
    if (!svg) return;
    var W = 900, H = 420, ml = 58, mr = 28, mt = 26, mb = 52;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var x0 = ts("2024-04-01"), x1 = ts("2027-01-01");
    var yMin = 0.08, yMax = 64;
    function X(d) { return ml + (ts(d) - x0) / (x1 - x0) * (W - ml - mr); }
    function Y(h) { return mt + (Math.log(yMax) - Math.log(h)) / (Math.log(yMax) - Math.log(yMin)) * (H - mt - mb); }
    var data = S.metr.slice().sort(function (a, b) { return ts(a.d) - ts(b.d); });
    var out = "";

    /* unreliable zone above 16 h */
    out += '<rect class="zone" x="' + ml + '" y="' + mt + '" width="' + (W - ml - mr) + '" height="' + (Y(16) - mt).toFixed(1) + '"></rect>';
    out += '<text class="zone-label" x="' + (ml + 10) + '" y="' + (mt + 16) + '">ABOVE 16 H: METR WARNS THESE ESTIMATES ARE UNRELIABLE</text>';
    out += '<line x1="' + ml + '" y1="' + Y(16).toFixed(1) + '" x2="' + (W - mr) + '" y2="' + Y(16).toFixed(1) + '" stroke="rgba(228,180,95,.35)" stroke-width="1"></line>';
    out += '<line x1="' + ml + '" y1="' + Y(8).toFixed(1) + '" x2="' + (W - mr) + '" y2="' + Y(8).toFixed(1) + '" stroke="var(--rule-strong)" stroke-width="1" stroke-dasharray="2 5"></line>';
    out += '<text class="zone-label" x="' + (ml + 10) + '" y="' + (Y(8) - 6).toFixed(1) + '">A FULL WORKDAY, 8 H</text>';

    /* y grid */
    [[0.1, "6 min"], [0.5, "30 min"], [1, "1 h"], [3, "3 h"], [10, "10 h"], [30, "30 h"]].forEach(function (t) {
      var yy = Y(t[0]);
      out += '<line class="ax-grid" x1="' + ml + '" y1="' + yy.toFixed(1) + '" x2="' + (W - mr) + '" y2="' + yy.toFixed(1) + '"></line>';
      out += '<text class="ax-label" x="' + (ml - 9) + '" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="end">' + t[1] + "</text>";
    });
    out += '<text class="ax-title" x="' + ml + '" y="' + (mt - 10) + '">TIME HORIZON AT 50% SUCCESS, LOG SCALE</text>';

    /* x grid */
    [["2025-01-01", "Jan 2025"], ["2025-07-01", "Jul 2025"], ["2026-01-01", "Jan 2026"], ["2026-07-01", "Jul 2026"], ["2026-12-21", "21 Dec"]].forEach(function (t, i) {
      var xx = X(t[0]);
      out += '<line class="ax-grid" x1="' + xx.toFixed(1) + '" y1="' + mt + '" x2="' + xx.toFixed(1) + '" y2="' + (H - mb) + '"></line>';
      out += '<text class="ax-label" x="' + xx.toFixed(1) + '" y="' + (H - mb + 20) + '" text-anchor="middle">' + t[1] + "</text>";
    });

    /* doubling reference from Opus 4.5 */
    function dbl(d) { return 4.6 * Math.pow(2, ((ts(d) - ts("2025-11-24")) / 86400000) / 109.8); }
    var fd = "M" + X("2025-11-24").toFixed(1) + "," + Y(dbl("2025-11-24")).toFixed(1) + " L" + X("2026-12-21").toFixed(1) + "," + Y(dbl("2026-12-21")).toFixed(1);
    out += '<path class="fit-line" d="' + fd + '"></path>';
    out += '<text class="fit-label" x="' + (X("2025-11-24") + 14).toFixed(1) + '" y="' + (Y(4.6) + 36).toFixed(1) + '" text-anchor="start">doubling every 3.6 months, from Opus 4.5</text>';

    /* series line + dots */
    out += '<path class="m-line" d="M' + data.map(function (p) { return X(p.d).toFixed(1) + "," + Y(p.h).toFixed(1); }).join(" L") + '"></path>';
    var labels = {
      "GPT-4o": [11, 15, "start"], "o1": [11, 15, "start"], "GPT-5": [-8, -10, "end"], "Claude Opus 4.5": [-8, -10, "end"],
      "Claude Opus 5": [10, 16, "start"], "GPT-6 Astra": [-8, -11, "end"]
    };
    data.forEach(function (p, i) {
      var px = X(p.d), py = Y(p.h);
      out += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="16" fill="transparent" data-m="' + i + '"></circle>';
      out += '<circle class="m-dot" cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="5.5" tabindex="0" role="button" data-m="' + i + '" aria-label="' + esc(p.m + ", " + p.org + ", " + fmtDate(p.d) + ", " + p.label) + '"></circle>';
      if (labels[p.m]) {
        var lb = labels[p.m];
        out += '<text class="m-label" x="' + (px + lb[0]).toFixed(1) + '" y="' + (py + lb[1]).toFixed(1) + '" text-anchor="' + lb[2] + '">' + p.m + " <tspan class=\"m-sub\">" + p.label + "</tspan></text>";
      }
    });
    out += '<text class="m-sub" x="' + (ml + 10) + '" y="' + (H - 14) + '">Dots: pooled TH1.1 + TH2, standard estimates. Sources: METR, Intelligence Progress.</text>';
    svg.innerHTML = out;

    var tip = q("#metr-tip");
    function show(i) {
      var p = data[i]; if (!p || !tip) return;
      tip.innerHTML = "<b>" + esc(p.m) + "</b> (" + p.org + "), " + fmtDate(p.d) + ": <b>" + p.label + "</b> at 50% success.";
    }
    function reset() { if (tip) tip.innerHTML = "Highest mark: GPT-6 Astra at 40 h on 3 September 2026. Claude Opus 5.5 is close behind at 39 h. Earlier: Opus 4.5 at 4.6 h in November 2025."; }
    svg.addEventListener("pointerover", function (e) { var c = e.target.closest && e.target.closest("[data-m]"); if (c) show(+c.getAttribute("data-m")); });
    svg.addEventListener("focusin", function (e) { var c = e.target.closest && e.target.closest("[data-m]"); if (c) show(+c.getAttribute("data-m")); });
    svg.addEventListener("click", function (e) { var c = e.target.closest && e.target.closest("[data-m]"); if (c) show(+c.getAttribute("data-m")); });
    svg.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        var c = e.target.closest && e.target.closest("[data-m]");
        if (c) { e.preventDefault(); show(+c.getAttribute("data-m")); }
      }
    });
    svg.addEventListener("pointerleave", reset);
    reset();

    setHTML("metr-table", tableHTML("METR 50% time horizon by model, pooled TH1.1 and TH2", ["Date", "Model", "Lab", "50% horizon"], data.map(function (p) { return [fmtDate(p.d), p.m, p.org, p.label]; }), [3]));
  }

  /* ------------------------------------------------------------ China */
  function buildChina() {
    var el = q("#china-viz");
    if (!el) return;
    var C = S.china;
    var lagRows = C.lag.map(function (l, i) {
      var w = clamp(l.m / 10 * 100, 0, 100);
      return '<div class="lagbar" style="--i:' + i + '">' +
        '<div class="lagbar__head"><span class="lagbar__name">' + l.label + '</span><span class="lagbar__val">' + l.m + " months</span></div>" +
        '<div class="lagbar__track" role="img" aria-label="' + l.label + ": " + l.m + ' months behind"><span class="lagbar__band" style="left:50%;width:10%"></span><span class="lagbar__fill" style="--w:' + w.toFixed(1) + '"></span></div>' +
        '<p class="lagbar__note">' + l.note + "</p></div>";
    }).join("");
    el.innerHTML =
      '<div><h4>Lag behind the frontier</h4><div class="lagbars">' + lagRows + "</div>" +
        '<p class="lagnote">Amber band: the scenario\'s own estimate, 5 to 6 months behind. Epoch AI put the 2026 average at 6.4 months.</p></div>' +
      '<div><h4>Share of delivered AI compute, 2022 to June 2026</h4>' +
        '<div class="share-bar" role="img" aria-label="United States 72 percent, China 10 percent, rest of world 18 percent. China marked at the 12 percent scenario level.">' +
          '<div class="share-us" style="width:72%">US 72%</div>' +
          '<div class="share-cn" style="width:12%"><i style="--fill:83.33%"></i><b>10%</b></div>' +
          '<div class="share-rest" style="width:16%">16%</div>' +
        "</div>" +
        '<ul class="china__key">' +
          '<li><i class="k-us"></i><span><b>United States, 72%.</b> Epoch AI: 72% of delivered H100-equivalents, 2022 to June 2026.</span></li>' +
          '<li><i class="k-cn"></i><span><b>China, about 10%.</b> Solid fill. The hatched top reaches 12%, the scenario\'s mid-2026 figure. Other estimates put China near 7%.</span></li>' +
          '<li><i class="k-f"></i><span><b>Rest of world, 16%.</b> Rounded; Epoch puts non-US, non-China countries near 18% before rounding.</span></li>' +
        "</ul></div>";
    setHTML("china-table", tableHTML("China: lag estimates and compute share",
      ["Measure", "Estimate", "Source", "Scenario"],
      [["Kimi K3 vs frontier", "4.4 months", "Epoch AI via Traictory, Sep 2026", "About 5 to 6 months"],
       ["DeepSeek V4 Pro vs frontier", "About 8 months", "NIST CAISI, May 2026", "About 5 to 6 months"],
       ["Kimi K3.1 Pro vs GPT-5.5 Pro", "About 8 months", "Sharper Terminal analysis, Dec 2026", "About 5 to 6 months"],
       ["Average frontier lag, 2026", "6.4 months", "Epoch AI, 2026", "About 5 to 6 months"],
       ["China share of delivered AI compute", "About 10% (others: near 7%)", "Epoch AI, Oct 2026", "12%"],
       ["Huawei lag behind Nvidia", "3 to 4 years", "Epoch AI, Sep 2026", "About 3 years"]], [1]));
  }

  /* ------------------------------------------------------------ Backlash */
  function buildBacklash() {
    var el = q("#backlash-viz");
    if (!el) return;
    var B = S.backlash;
    var events = B.events.map(function (e) {
      return '<li><span class="nm">' + e.name + '</span><span class="val">' + e.display + '</span><span class="dt">' + e.date + " / " + e.note + "</span></li>";
    }).join("");
    var pew = B.pew.map(function (p) {
      return '<div class="pew__row"><div class="pew__head"><span>' + p.label + "</span><b>" + p.v + '%</b></div><div class="pew__track"><span class="pew__fill" style="--v:' + p.v + '"></span></div><span class="pew__note">' + p.note + "</span></div>";
    }).join("");
    el.innerHTML =
      '<div><h4>The protest that did not happen</h4>' +
        '<div class="ghost-bar"><div class="ghost-bar__out">FORECAST: 10,000 PEOPLE, WASHINGTON DC</div><span class="ghost-bar__zero" aria-hidden="true"></span><p>Documented protest of that size in Washington: none. The largest US anti-AI march found was in San Francisco, with about 350 to 400 people.</p></div>' +
        '<ul class="protest"><li><span class="nm">What did happen</span><span class="val">Scale</span><span class="dt">Selected events from the 2026 record</span></li>' + events + "</ul></div>" +
      '<div><h4>What Americans told Pew</h4><div class="pew">' + pew + '</div>' +
        '<p class="lagnote">The share saying AI is advancing too quickly rose from 63% in February 2026 to 72% in October 2026. Disapproval is broad. It has not turned into a mass march.</p></div>';
    var rows = [["Forecast: anti-AI protest in Washington DC", "10,000 people", "None documented", "Behind"]];
    B.events.forEach(function (e) { rows.push([e.name + " (" + e.date + ")", "n/a", e.display + " (" + e.note + ")", "Context"]); });
    B.pew.forEach(function (p) { rows.push([p.label, "n/a", p.v + "% (" + p.note + ")", "Context"]); });
    setHTML("backlash-table", tableHTML("Protest figures and polling", ["Item", "Scenario", "Reported", "Note"], rows, [2]));
  }

  /* ------------------------------------------------------------ Ledger */
  function buildLedger() {
    var el = q("#ledger-viz");
    if (!el) return;
    var rows = S.ledger;
    el.innerHTML = rows.map(function (r, ri) {
      var wSc = clamp(r.scenario / r.max * 100, 0, 100);
      var wAc = clamp(r.actual / r.max * 100, 0, 100);
      var hasGhost = typeof r.ghost === "number";
      var gw = hasGhost ? clamp((r.ghost - r.actual) / r.max * 100, 0, 100) : 0;
      var scIn = wSc > 64, acIn = wAc > 66;
      var scVal = (r.prefix || "") + r.scenario + (r.unit === "M" ? "M" : r.unit === "B" ? "B" : r.unit === "T" ? "T" : r.unit) ;
      var scLabel = r.sLabel;
      var acLabel = r.aLabel;
      var raw = null;
      if (r.unit === "%") raw = r.scenario + "%";
      var h = '<div class="lrow">' +
        '<div class="lrow__top"><h4 class="lrow__label">' + r.label + "</h4>" + pill(r.status) + "</div>" +
        '<div class="lrow__bars">' +
          '<div class="lbar"><span class="lbar__tag lbar__tag--sc">Scenario</span><div class="lbar__track">' +
            '<span class="lbar__fill lbar__fill--sc" style="--w:' + wSc.toFixed(1) + ";--i:" + (ri * 2) + '"></span>' +
            '<span class="lbar__val' + (scIn ? " lbar__val--in" : "") + '" style="--w:' + wSc.toFixed(1) + '">' + esc(scLabel) + "</span></div></div>" +
          '<div class="lbar"><span class="lbar__tag lbar__tag--re">Reported</span><div class="lbar__track">' +
            '<span class="lbar__fill lbar__fill--re" style="--w:' + wAc.toFixed(1) + ";--i:" + (ri * 2 + 1) + '"></span>' +
            (hasGhost
              ? '<span class="lbar__fill lbar__fill--ghost" style="--from:' + wAc.toFixed(1) + ";--w:" + gw.toFixed(1) + ";--i:" + (ri * 2 + 2) + '"></span>' +
                '<span class="lbar__val lbar__val--solid" style="--w:' + wAc.toFixed(1) + '">' + esc(acLabel) + "</span>" +
                '<span class="lbar__val lbar__val--in">' + esc(r.ghostLabel || "") + "</span>"
              : '<span class="lbar__val' + (acIn ? " lbar__val--in" : "") + '" style="--w:' + wAc.toFixed(1) + '">' + esc(acLabel) + "</span>") +
          "</div></div>" +
        "</div>" +
        '<p class="lrow__note">' + esc(r.note) + "</p>" +
        "</div>";
      return h;
    }).join("");
    setHTML("ledger-table", tableHTML("2026 key metrics: scenario against reported figures",
      ["Metric", "Scenario", "Reported", "Rating", "Note"],
      rows.map(function (r) { return [r.label, r.sLabel, r.aLabel + (r.ghostLabel ? " (" + r.ghostLabel + ")" : ""), S.status[r.status].label, esc(r.note)]; }), [1, 2]));
  }

  /* ------------------------------------------------------------ Horizon dial */
  function pt(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.sin(a), cy - r * Math.cos(a)]; }
  function buildHorizon() {
    var el = q("#horizon-viz");
    if (!el) return;
    var cx = 200, cy = 200, out = "";
    out += '<circle class="dial-ring" cx="200" cy="200" r="118"></circle>';
    for (var m = 0; m < 12; m++) {
      var a0 = m * 30, a1 = a0 + 30;
      var p1 = pt(cx, cy, 118, a0), p2 = pt(cx, cy, 124, a0);
      out += '<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '" stroke="var(--rule-strong)" stroke-width="1"></line>';
      var mid = (a0 + a1) / 2, pl = pt(cx, cy, 136, mid);
      out += '<text class="dial-month" x="' + pl[0].toFixed(1) + '" y="' + (pl[1] + 3.5).toFixed(1) + '" text-anchor="middle">' + "JFMAMJJASOND".charAt(m) + "</text>";
    }
    /* arcs */
    var s1 = pt(cx, cy, 164, 120), s2 = pt(cx, cy, 164, 330);
    out += '<path class="dial-arc dial-arc--sar" d="M' + s1[0].toFixed(1) + "," + s1[1].toFixed(1) + " A164 164 0 1 1 " + s2[0].toFixed(1) + "," + s2[1].toFixed(1) + '"></path>';
    var t1 = pt(cx, cy, 184, 240), t2 = pt(cx, cy, 184, 358);
    out += '<path class="dial-arc dial-arc--ted" d="M' + t1[0].toFixed(1) + "," + t1[1].toFixed(1) + " A184 184 0 0 1 " + t2[0].toFixed(1) + "," + t2[1].toFixed(1) + '" marker-end="url(#dial-arrow)"></path>';
    /* today marker: 21 Dec 2026 sits just before January */
    var n1 = pt(cx, cy, 116, -11), n2 = pt(cx, cy, 126, -11);
    out += '<line x1="' + n1[0].toFixed(1) + '" y1="' + n1[1].toFixed(1) + '" x2="' + n2[0].toFixed(1) + '" y2="' + n2[1].toFixed(1) + '" stroke="var(--ink)" stroke-width="2"></line>';
    /* milestones */
    S.horizon.milestones.forEach(function (h, i) {
      var deg = (h.month - 1) * 30 + 15;
      var pm = pt(cx, cy, 118, deg), pk = pt(cx, cy, 150, deg);
      out += '<rect x="' + (pm[0] - 4.5).toFixed(1) + '" y="' + (pm[1] - 4.5).toFixed(1) + '" width="9" height="9" transform="rotate(45 ' + pm[0].toFixed(1) + " " + pm[1].toFixed(1) + ')" style="fill:var(--forecast)"></rect>';
      out += '<text class="dial-milestone-label" x="' + pk[0].toFixed(1) + '" y="' + (pk[1] + 3.5).toFixed(1) + '" text-anchor="middle">' + h.key + "</text>";
    });
    out += '<text x="200" y="196" text-anchor="middle" style="font-family:var(--serif);font-size:34px;fill:var(--ink)">2027</text>';
    out += '<text class="dial-center" x="200" y="216" text-anchor="middle">4 MILESTONES AHEAD</text>';

    var svg = '<svg class="dial-svg" viewBox="0 0 400 400" role="img" aria-label="A 2027 dial with four scenario milestones: superhuman coder in March, superhuman AI researcher in August, superintelligent AI researcher in November, superintelligence in December. The authors\' median range for the superhuman AI researcher runs May to November 2027.">' +
      '<defs><marker id="dial-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--analysis)"></path></marker></defs>' + out + "</svg>";

    var legend = '<ul class="dial-legend">' +
      '<li><span class="sw sc"></span><span><b>Scenario milestones.</b> Superhuman coder in March, superhuman AI researcher in August, superintelligent AI researcher in November, superintelligence in December 2027.</span></li>' +
      '<li><span class="sw sar"></span><span><b>Superhuman AI researcher medians, May to November 2027.</b> All six authors expect it in 2027. Kokotajlo puts his median in May, Lifland in August. The arc runs from 1 May to 1 December.</span></li>' +
      '<li><span class="sw ted"></span><span><b>Top-expert-dominating AI, a broader threshold.</b> A 35% to 65% chance before 2028. Author medians run from September 2027 to September 2028, so the violet arc leaves this dial after December.</span></li>' +
      '<li><span class="sw now"></span><span><b>Today, 21 December 2026.</b> The white mark sits just before January.</span></li>' +
      "</ul>";
    el.innerHTML = svg + legend;

    var rows = S.horizon.milestones.map(function (h) { return [h.key, h.name, h.m, h.def, "Too early to tell"]; });
    rows.push(["SAR range", "Author medians", "May to Nov 2027", "All six authors forecast the superhuman AI researcher in 2027, assuming no large deliberate slowdown.", "Forecast"]);
    rows.push(["TED-AI", "Broader threshold", "Sep 2027 to Sep 2028", "35% to 65% chance of AI that can automate all white-collar work before 2028.", "Forecast"]);
    setHTML("horizon-table", tableHTML("The four 2027 milestones and the authors' latest medians", ["Key", "Milestone", "Scenario date", "Definition", "Rating"], rows));
  }

  /* ------------------------------------------------------------ Tally, split, cards, levers, rubric */
  function buildScore() {
    var tally = q("#tally");
    if (tally) {
      var order = ["ahead", "ontrack", "behind", "early"], li = [], i = 0;
      order.forEach(function (st) {
        S.milestones.filter(function (m) { return m.status === st; }).forEach(function () {
          li.push('<li class="' + st + '" style="--i:' + (i++) + '"></li>');
        });
      });
      tally.innerHTML = li.join("");
    }
    setHTML("tally-counts", "<span><b>Ahead</b> 2</span><span><b>On track</b> 14</span><span><b>Behind</b> 7</span><span><b>Too early, not scored</b> 1</span>");

    var cards = q("#cards");
    if (cards) {
      var list = S.chapters.map(function (c) {
        return { href: "#" + c.id, num: "Chapter " + c.num, title: c.title, verdict: c.verdict, status: c.status, score: c.score, key: c.key, keyLabel: c.keyLabel, date: c.date };
      });
      list.push({ href: "#ledger", num: "Key metrics", title: "The 2026 ledger", verdict: "Four rows score: one ahead, three on track. Power stays unscored.", status: "ontrack", score: 78, key: "~$81B", keyLabel: "Anthropic run-rate, against $35B of 2026 revenue forecast", date: "End 2026" });
      cards.innerHTML = list.map(function (c) {
        return '<a class="vcard vcard--' + c.status + '" href="' + c.href + '">' +
          '<span class="vcard__num"><span>' + c.num + "</span><span>" + c.date + "</span></span>" +
          "<h3>" + c.title + "</h3>" +
          '<span class="pill pill--' + c.status + '">' + S.status[c.status].label + "</span>" +
          "<p>" + esc(c.verdict) + "</p>" +
          '<span class="vcard__foot"><span class="vcard__keywrap"><b class="vcard__key">' + c.key + '</b><span class="vcard__keylabel">' + esc(c.keyLabel) + '</span></span><b class="vcard__score">' + c.score + "</b></span>" +
          "</a>";
      }).join("");
    }

    var tallyTable = q("#tally-table");
    if (tallyTable) {
      var rows = S.chapters.map(function (c) {
        var n = S.milestones.filter(function (m) { return m.ch === c.id; }).length;
        return [c.num + " " + c.title, String(n), String(c.score), S.status[c.status].label];
      });
      rows.push(["Key metrics ledger", "4", "78", "On track"]);
      rows.push(["All scored milestones", "23", "60", "On track, at the slow edge"]);
      rows.push(["Global AI power, 2026", "1", "excluded", "Too early to tell"]);
      setHTML("tally-table", tableHTML("Chapter scores and the overall average", ["Section", "Milestones scored", "Score", "Rating"], rows, [1, 2]));
    }

    var split = q("#split");
    if (split) {
      qa(".split__fill", split).forEach(function (f) {
        var v = parseFloat(f.style.getPropertyValue("--v"));
        f.style.width = v + "%";
      });
    }

    var lev = q("#levers");
    if (lev) {
      function col(cls, title, items) {
        return '<div class="lever-col lever-col--' + cls + '"><h4>' + title + "</h4>" + items.map(function (x) {
          return '<div class="lever"><span class="lever__d">' + x.d + '</span><p class="lever__t">' + esc(x.t) + '</p><p class="lever__n">' + esc(x.note) + "</p></div>";
        }).join("") + "</div>";
      }
      lev.innerHTML = col("up", "What moves it up", S.levers.up) + col("down", "What moves it down", S.levers.down);
    }

    var rub = q("#rubric");
    if (rub) {
      var steps = [
        ["Ahead", "Worth 100", "Clearly faster or bigger than the scenario at its own date.", "Example: AI research acceleration, 1.9x."],
        ["On track", "Worth 70", "Close to the scenario's schedule and shape.", "Example: China's compute share, about 10%."],
        ["Behind", "Worth 30", "Slower, missing, or different in substance.", "Example: S&P 500 up 6.7%, not 30%."],
        ["Too early", "Not scored", "The date has not arrived, or the evidence cannot decide.", "Example: global AI power, 38 GW target."]
      ];
      rub.innerHTML = steps.map(function (s) {
        return '<div class="rubric__step"><p class="rubric__k">' + s[1] + '</p><p class="rubric__v">' + s[0] + '</p><p class="rubric__s">' + s[2] + " " + s[3] + "</p></div>";
      }).join("");
    }
  }

  /* ------------------------------------------------------------ Chrome */
  function initChrome() {
    var topbar = q("#topbar"), doc = D.documentElement;
    var rail = qa("#rail a").map(function (a) {
      return { a: a, el: D.getElementById(a.getAttribute("data-rail")) };
    });
    var ticking = false;
    function onScroll() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset || 0;
      var max = doc.scrollHeight - window.innerHeight;
      var p = max > 0 ? clamp(y / max, 0, 1) : 0;
      doc.style.setProperty("--read", p.toFixed(4));
      if (topbar) topbar.classList.toggle("is-stuck", y > 80);
      var cur = rail[0];
      var mid = y + window.innerHeight * 0.45;
      rail.forEach(function (r) { if (r.el && r.el.offsetTop <= mid) cur = r; });
      rail.forEach(function (r) { if (r === cur) r.a.setAttribute("aria-current", "true"); else r.a.removeAttribute("aria-current"); });
      scrollTL();
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
    onScroll();

    var dlg = q("#contents"), openBtn = q("#contents-open"), closeBtn = q("#contents-close");
    function closeDlg() { if (!dlg) return; if (typeof dlg.close === "function" && dlg.open) dlg.close(); else dlg.removeAttribute("open"); }
    if (dlg && openBtn) {
      openBtn.addEventListener("click", function () {
        if (typeof dlg.showModal === "function") { try { dlg.showModal(); return; } catch (e) {} }
        dlg.setAttribute("open", "");
      });
      if (closeBtn) closeBtn.addEventListener("click", closeDlg);
      dlg.addEventListener("click", function (e) { if (e.target === dlg) closeDlg(); });
      qa("a", dlg).forEach(function (a) {
        a.addEventListener("click", function () {
          var href = a.getAttribute("href") || "";
          closeDlg();
          if (href.charAt(0) === "#" && href.length > 1) {
            var target = D.getElementById(href.slice(1));
            if (target) { target.setAttribute("tabindex", "-1"); setTimeout(function () { target.focus({ preventScroll: true }); }, 30); }
          }
        });
      });
    }
    var hero = q(".hero");
    if (hero && motionOK && "IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { es.forEach(function (en) { D.body.classList.toggle("hero-away", !en.isIntersecting); }); }, { threshold: 0 }).observe(hero);
    }
  }

  function initReveals() {
    var els = qa(".reveal, .stagger, .draw");
    if (motionOK && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      els.forEach(function (e) { io.observe(e); });
    } else {
      els.forEach(function (e) { e.classList.add("is-in"); });
    }
  }

  /* ------------------------------------------------------------ Init */
  buildGauge();
  buildMilestones();
  buildReportCard();
  buildTimeline();
  buildFrontier();
  buildMetr();
  buildChina();
  buildBacklash();
  buildLedger();
  buildHorizon();
  buildScore();
  initTLPaths();
  initChrome();
  initReveals();
})();
