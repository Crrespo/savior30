(() => {
  "use strict";
  const C = window.Core;
  const TOTAL = C.TOTAL;
  const KEY = { real: "savior30-real", test: "savior30-test", mode: "savior30-mode", lang: "savior30-lang", sync: "savior30-sync" };

  // ---------- almacenamiento ----------
  const store = {
    get(k, def) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch { return def; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
    del(k) { try { localStorage.removeItem(k); } catch {} }
  };

  let lang = store.get(KEY.lang, (navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en");
  if (!window.DATA[lang]) lang = "es";
  let L = window.I18N[lang], D = window.DATA[lang];
  const PLAN = () => D.PLAN;
  const N = window.DATA.es.PLAN.length;

  const real = Object.assign(C.blank(), store.get(KEY.real, {}));
  // Mientras el contador real no esté activo, la app siempre abre en la configuración.
  let mode = real.start == null ? null : "real";
  let S = real;
  let tab = "dia";
  let sel = null;
  let sync = store.get(KEY.sync, { on: false, topic: null });

  const newTopic = () => "savior30-" + Array.from(crypto.getRandomValues(new Uint8Array(10)), b => b.toString(16).padStart(2, "0")).join("");
  const overlayUrl = () => new URL(`overlay.html?t=${sync.topic}&lang=${lang}`, location.href).href;

  let pubTimer = null;
  function pushSync(now) {
    if (!sync.on || !sync.topic || mode == null) return;
    clearTimeout(pubTimer);
    const send = () => C.publish(sync.topic, C.encode(S, mode, lang, PLAN()));
    if (now) return send();
    pubTimer = setTimeout(send, 600);
  }
  const save = () => { store.set(mode === "test" ? KEY.test : KEY.real, S); store.set(KEY.mode, mode); pushSync(); };
  const today = () => C.today(S, mode);
  const fmt = s => C.parse(s).toLocaleDateString(L.locale, { day: "numeric", month: "long", year: "numeric" });

  // ---------- lógica ----------
  const itemKey = (b, j) => `${b}_${j}`;
  const blockComplete = b => S.done[b] != null;
  const itemsDone = b => PLAN()[b].items.filter((_, j) => S.checks[itemKey(b, j)]).length;
  const schedule = () => C.schedule(S, PLAN(), today());

  function dayInfo(d, sc) {
    const blocks = [];
    for (let b = 0; b < N; b++) if (sc.sched[b] === d) blocks.push(b);
    const isTerm = d > sc.lastProg;
    const done = isTerm ? !!S.term[d] || S.savior : blocks.length > 0 && blocks.every(blockComplete);
    return { blocks, isTerm, done };
  }

  function toggleItem(b, j) {
    const k = itemKey(b, j);
    if (S.checks[k]) { delete S.checks[k]; delete S.done[b]; }
    else {
      S.checks[k] = true;
      if (itemsDone(b) === PLAN()[b].items.length && !blockComplete(b)) S.done[b] = Math.min(today(), TOTAL);
    }
    save(); render();
  }
  function completeBlock(b, day) {
    PLAN()[b].items.forEach((_, j) => S.checks[itemKey(b, j)] = true);
    S.done[b] = day; save(); render();
  }
  function reopenBlock(b) {
    PLAN()[b].items.forEach((_, j) => delete S.checks[itemKey(b, j)]);
    delete S.done[b]; save(); render();
  }

  // ---------- modal ----------
  const modal = document.getElementById("modal");
  function ask({ title, text, ok = L.ok, cancel = L.cancel, extra = "" }) {
    return new Promise(res => {
      modal.innerHTML = `<div class="dialog"><h2>${title}</h2><p>${text}</p>${extra}
        <div class="actions">${cancel ? `<button data-a="0">${cancel}</button>` : ""}<button class="primary" data-a="1">${ok}</button></div></div>`;
      modal.classList.remove("hidden");
      modal.onclick = e => {
        const a = e.target.dataset && e.target.dataset.a;
        if (a == null) return;
        const selEl = modal.querySelector("select");
        const val = selEl ? Number(selEl.value) : true;
        modal.classList.add("hidden"); modal.innerHTML = "";
        res(a === "1" ? val : false);
      };
    });
  }

  // ---------- pantallas ----------
  const app = document.getElementById("app");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const langSwitch = () => `<div class="lang"><button data-lang="es" class="${lang === "es" ? "on" : ""}">ES</button><button data-lang="en" class="${lang === "en" ? "on" : ""}">EN</button></div>`;
  function bindLang() {
    app.querySelectorAll("[data-lang]").forEach(el => el.onclick = () => setLang(el.dataset.lang));
  }
  function setLang(l) {
    if (l === lang) return;
    lang = l; L = window.I18N[lang]; D = window.DATA[lang];
    store.set(KEY.lang, lang); document.documentElement.lang = lang;
    pushSync(); render();
  }

  function renderSetup() {
    document.querySelector("nav")?.remove();
    app.innerHTML = `<div class="setup">
      ${langSwitch()}
      <div class="stack"><div class="label">${L.subtitle}</div><h1>${L.title}</h1>
      <p class="muted small">${L.notActive}</p></div>
      <button class="big-btn" id="start">${L.startBtn}</button>
      <button id="test">${L.testBtn}</button>
    </div>`;
    bindLang();
    app.querySelector("#start").onclick = async () => {
      const ok = await ask({ title: L.confirmStartT, text: L.confirmStart(fmt(C.ymd(new Date()))), ok: L.yesStart });
      if (!ok) return;
      mode = "real"; S = real; S.start = C.ymd(new Date()); tab = "dia"; sel = null; save(); render();
    };
    app.querySelector("#test").onclick = () => {
      mode = "test"; S = Object.assign(C.blank(), store.get(KEY.test, {})); tab = "dia"; sel = null; save(); render();
    };
  }

  function renderNav() {
    let nav = document.querySelector("nav");
    if (!nav) { nav = document.createElement("nav"); document.body.appendChild(nav); }
    const keys = ["dia", "evid", "timers", "ajustes"];
    nav.innerHTML = keys.map((k, i) => `<button data-t="${k}" class="${tab === k ? "on" : ""}">${L.tabs[i]}</button>`).join("");
    nav.onclick = e => { const t = e.target.dataset.t; if (t) { tab = t; render(); window.scrollTo(0, 0); } };
  }

  function testBanner() {
    if (mode !== "test") return "";
    return `<div class="banner"><span>${L.testBanner}</span>
      <span class="ctrl"><button id="simm">−</button><b>D${S.sim}</b><button id="simp">+</button></span></div>`;
  }
  function bindBanner() {
    if (mode !== "test") return;
    app.querySelector("#simm").onclick = () => { S.sim = Math.max(1, S.sim - 1); sel = null; save(); render(); };
    app.querySelector("#simp").onclick = () => { S.sim = Math.min(TOTAL + 5, S.sim + 1); sel = null; save(); render(); };
  }

  function renderDay() {
    const t = today(), sc = schedule();
    const st = C.stats(S, mode, PLAN());
    if (sel == null) sel = Math.min(Math.max(t, 1), TOTAL);
    const progDone = Object.keys(S.done).length;
    const termDays = Math.max(0, TOTAL - sc.lastProg);
    let status;
    if (S.savior) status = L.saviorDone;
    else if (sc.lastProg > TOTAL) status = L.overLimit(sc.lastProg - TOTAL);
    else status = L.termDays(termDays) + (sc.advance ? L.ahead(sc.advance) : "");

    let chips = "";
    for (let d = 1; d <= TOTAL; d++) {
      const info = dayInfo(d, sc);
      const late = d < t && !info.done && !info.isTerm;
      chips += `<button class="chip ${d === t ? "today" : ""} ${d === sel ? "sel" : ""} ${info.done ? "done" : ""} ${info.isTerm ? "term" : ""} ${late ? "late" : ""}" data-d="${d}"><small>${info.isTerm ? L.term : L.day}</small>${d}</button>`;
    }

    const info = dayInfo(sel, sc);
    let body;
    if (info.isTerm) body = terminalBlock(sel);
    else if (!info.blocks.length) body = `<div class="block muted">${L.nothing}</div>`;
    else body = info.blocks.map(b => progressBlock(b, sel, t)).join("");

    const outOfTime = t > TOTAL ? `<div class="banner">${L.outOfTime(t)}</div>` : "";

    app.innerHTML = `<div class="wrap">${testBanner()}${outOfTime}
      <div class="head"><div><div class="label">${mode === "test" ? L.testLabel : L.todayLabel}</div><h1>${L.day} ${Math.min(t, TOTAL)}<span class="muted"> / ${TOTAL}</span></h1></div>
      <div class="small muted" style="text-align:right">${L.todayObj(st.todayDone, st.todayAll)} · ${L.totalObj(st.totalDone, st.totalAll)}<br>${status}</div></div>
      <div class="bar"><i style="width:${(st.totalDone / st.totalAll) * 100}%"></i></div>
      <div class="small muted">${L.progDays(progDone, N)}</div>
      <div class="strip" id="strip">${chips}</div>
      ${body}</div>`;

    bindBanner();
    app.querySelector("#strip").onclick = e => { const b = e.target.closest(".chip"); if (b) { sel = Number(b.dataset.d); render(); } };
    const selChip = app.querySelector(".chip.sel");
    if (selChip) selChip.scrollIntoView({ inline: "center", block: "nearest" });
    app.querySelectorAll(".item[data-b]").forEach(el => el.onclick = () => toggleItem(Number(el.dataset.b), Number(el.dataset.j)));
    app.querySelectorAll("[data-complete]").forEach(el => el.onclick = async () => {
      const b = Number(el.dataset.complete);
      const max = Math.min(t, TOTAL);
      let opts = "";
      for (let d = max; d >= 1; d--) opts += `<option value="${d}">${L.dayWord} ${d}${d === t ? L.todayTag : ""}</option>`;
      const day = await ask({ title: L.markT, text: L.markQ(esc(PLAN()[b].fase)), ok: L.save, extra: `<select>${opts}</select>` });
      if (day) completeBlock(b, day);
    });
    app.querySelectorAll("[data-reopen]").forEach(el => el.onclick = async () => {
      const b = Number(el.dataset.reopen);
      if (await ask({ title: L.unmarkT, text: L.unmarkQ, ok: L.unmark })) reopenBlock(b);
    });
    app.querySelectorAll("[data-term]").forEach(el => el.onclick = () => {
      const d = Number(el.dataset.term); S.term[d] ? delete S.term[d] : S.term[d] = true; save(); render();
    });
    const sv = app.querySelector("#savior");
    if (sv) sv.onclick = async () => {
      if (S.savior) { S.savior = false; save(); render(); return; }
      if (await ask({ title: L.escapedT, text: L.escapedQ, ok: L.savior })) { S.savior = true; save(); render(); }
    };
  }

  function progressBlock(b, d, t) {
    const p = PLAN()[b];
    const done = blockComplete(b);
    const tagFor = k => k === "h" ? `<span class="tag">${L.tagH}</span>` : k === "c" ? `<span class="tag">${L.tagC}</span>` : "";
    const items = p.items.map(([k, txt], j) => `<div class="item ${S.checks[itemKey(b, j)] ? "on" : ""}" data-b="${b}" data-j="${j}"><span class="box"></span><span class="txt">${tagFor(k)}${esc(txt)}</span></div>`).join("");
    let flag = "";
    if (done && S.done[b] < b + 1) flag = `<span class="pill">${L.aheadPill(b + 1 - S.done[b])}</span>`;
    else if (!done && d > b + 1) flag = `<span class="pill">${L.latePill(d - (b + 1))}</span>`;
    const btns = done
      ? `<button data-reopen="${b}">${L.unmark}</button>`
      : `<button data-complete="${b}">${d > t ? L.alreadyDone : L.markDay}</button>`;
    return `<div class="block ${done ? "isdone" : ""}">
      <div class="label">${L.original(b + 1, esc(p.fase))}${flag}</div>
      <div class="min">${esc(p.min)}</div>
      ${items}
      ${p.nota ? `<div class="note">${esc(p.nota)}</div>` : ""}
      <div class="actions">${btns}</div></div>`;
  }

  function terminalBlock(d) {
    const on = !!S.term[d];
    const T = D.TERMINAL;
    return `<div class="block">
      <div class="label">${L.termRuns}</div>
      <div class="min">${L.termMin}</div>
      ${T.items.map(x => `<div class="item" style="cursor:default"><span class="txt">· ${esc(x)}</span></div>`).join("")}
      <div class="note">${esc(T.nota)}</div>
      <div class="actions"><button data-term="${d}">${on ? L.attemptDone : L.markAttempt}</button></div>
      <div class="actions"><button id="savior" class="full" style="${S.savior ? "background:#fff;color:#000;font-weight:700" : ""}">${S.savior ? L.saviorOk : L.gotSavior}</button></div>
    </div>`;
  }

  function renderEvid() {
    const E = D.EVIDENCIAS;
    const n = E.filter((_, i) => S.evid[i]).length;
    app.innerHTML = `<div class="wrap">${testBanner()}<div class="label">${L.evidSub}</div><h1>${L.evidTitle} ${n}/8</h1>
      <div class="bar"><i style="width:${n / 8 * 100}%"></i></div>
      <div class="block">${E.map(([e, c], i) => `<div class="item ${S.evid[i] ? "on" : ""}" data-e="${i}"><span class="box"></span><span class="txt">${esc(e)}<br><span class="small muted">${esc(c)}</span></span></div>`).join("")}</div>
      <p class="note">${L.batya}</p></div>`;
    bindBanner();
    app.querySelectorAll("[data-e]").forEach(el => el.onclick = () => { const i = el.dataset.e; S.evid[i] ? delete S.evid[i] : S.evid[i] = true; save(); render(); });
  }

  function renderTimers() {
    app.innerHTML = `<div class="wrap">${testBanner()}<div class="label">${L.timersSub}</div><h1>TIMERS</h1>
      <div class="card">${D.TIMERS.map(([a, b]) => `<div class="row"><span>${esc(a)}</span><b>${esc(b)}</b></div>`).join("")}</div></div>`;
    bindBanner();
  }

  function renderSettings() {
    const realOn = real.start != null;
    app.innerHTML = `<div class="wrap stack">${testBanner()}<div class="label">${L.settingsSub}</div><h1>${L.settings}</h1>
      <div class="card">
        <div class="row"><span>${L.language}</span>${langSwitch()}</div>
        <div class="row"><span>${L.mode}</span><b>${mode === "test" ? L.modeTest : L.modeReal}</b></div>
        <div class="row"><span>${L.counter}</span><b>${realOn ? L.activeSince(fmt(real.start)) : L.notActivated}</b></div>
      </div>
      ${mode === "test" ? `<button class="full" id="exitTest">${L.exitTest}</button><button class="full" id="wipeTest">${L.wipeTest}</button>` : `<button class="full" id="goTest">${L.goTest}</button>`}

      <div class="label" style="margin-top:22px">${L.obs}</div>
      <p class="small muted">${L.obsHelp}</p>
      <button class="full" id="syncToggle" style="${sync.on ? "background:#fff;color:#000;font-weight:700" : ""}">${sync.on ? L.obsOn : L.obsOff}</button>
      ${sync.on ? `<textarea id="ovl" readonly style="min-height:70px">${esc(overlayUrl())}</textarea>
        <div class="actions" style="margin-top:0"><button id="copyOvl">${L.obsCopy}</button><button id="sendNow">${L.obsSend}</button></div>
        <button class="full" id="newTopic">${L.obsNew}</button>` : ""}

      <div class="label" style="margin-top:22px">${L.backup}</div>
      <p class="small muted">${L.backupHelp}</p>
      <textarea id="bk">${esc(JSON.stringify(mode === "test" ? S : real))}</textarea>
      <button class="full" id="imp">${L.import}</button>
      ${realOn ? `<button class="full" id="wipeReal" style="margin-top:22px">${L.wipeReal}</button>` : ""}
    </div>`;
    bindBanner(); bindLang();
    const $ = id => app.querySelector("#" + id);
    if ($("goTest")) $("goTest").onclick = () => { mode = "test"; S = Object.assign(C.blank(), store.get(KEY.test, {})); sel = null; save(); render(); };
    if ($("exitTest")) $("exitTest").onclick = () => { mode = real.start ? "real" : null; S = real; sel = null; store.set(KEY.mode, mode); tab = "dia"; pushSync(); render(); };
    if ($("wipeTest")) $("wipeTest").onclick = async () => { if (await ask({ title: L.wipeTestT, text: L.wipeTestQ, ok: L.wipe })) { S = C.blank(); save(); sel = null; render(); } };
    $("syncToggle").onclick = () => {
      sync.on = !sync.on;
      if (sync.on && !sync.topic) sync.topic = newTopic();
      store.set(KEY.sync, sync); pushSync(true); render();
    };
    if ($("copyOvl")) $("copyOvl").onclick = async () => {
      try { await navigator.clipboard.writeText(overlayUrl()); } catch { $("ovl").select(); document.execCommand("copy"); }
      $("copyOvl").textContent = L.obsCopied;
    };
    if ($("sendNow")) $("sendNow").onclick = async () => { await pushSync(true); $("sendNow").textContent = L.obsSent; };
    if ($("newTopic")) $("newTopic").onclick = async () => {
      if (!(await ask({ title: L.obsNew, text: L.obsNewQ }))) return;
      sync.topic = newTopic(); store.set(KEY.sync, sync); pushSync(true); render();
    };
    $("imp").onclick = async () => {
      let data; try { data = JSON.parse($("bk").value); } catch { await ask({ title: L.error, text: L.importErr, cancel: null }); return; }
      if (!(await ask({ title: L.import, text: L.importQ, ok: L.import }))) return;
      const n = Object.assign(C.blank(), data);
      if (mode === "test") S = n; else { Object.keys(real).forEach(k => delete real[k]); Object.assign(real, n); S = real; if (!S.start) mode = null; }
      save(); sel = null; render();
    };
    if ($("wipeReal")) $("wipeReal").onclick = async () => {
      if (!(await ask({ title: L.wipeRealT, text: L.wipeRealQ, ok: L.wipeAll }))) return;
      Object.keys(real).forEach(k => delete real[k]); Object.assign(real, C.blank()); store.del(KEY.real);
      mode = null; S = real; store.set(KEY.mode, null); tab = "dia"; sel = null; render();
    };
  }

  function render() {
    document.documentElement.lang = lang;
    if (mode == null) return renderSetup();
    renderNav();
    ({ dia: renderDay, evid: renderEvid, timers: renderTimers, ajustes: renderSettings })[tab]();
  }

  // Al volver a la app (p. ej. al día siguiente), recalcula el día y reenvía al overlay.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    pushSync();
    if (tab === "dia") { sel = null; render(); }
  });
  render();
  pushSync(true);
})();
