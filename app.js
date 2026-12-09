(() => {
  "use strict";
  const PLAN = window.PLAN, TERM = window.TERMINAL, EVID = window.EVIDENCIAS, TIMERS = window.TIMERS;
  const TOTAL = 30;
  const N = PLAN.length; // días de progreso (20)
  const KEY = { real: "savior30-real", test: "savior30-test", mode: "savior30-mode" };

  // ---------- almacenamiento ----------
  const store = {
    get(k, def) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch { return def; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
    del(k) { try { localStorage.removeItem(k); } catch {} }
  };
  const blank = () => ({ start: null, sim: 1, checks: {}, done: {}, term: {}, evid: {}, savior: false });

  let mode = store.get(KEY.mode, null); // "real" | "test" | null
  const real = store.get(KEY.real, blank());
  // Mientras el contador real no esté activo, la app siempre abre en la configuración.
  mode = real.start == null ? null : "real";
  let S = mode === "test" ? Object.assign(blank(), store.get(KEY.test, {})) : real;
  let tab = "dia";
  let sel = null;

  const save = () => { store.set(mode === "test" ? KEY.test : KEY.real, S); store.set(KEY.mode, mode); };

  // ---------- fechas ----------
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  function today() {
    if (mode === "test") return S.sim;
    const ms = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) - parse(S.start);
    return Math.max(1, Math.round(ms / 86400000) + 1);
  }
  const fmt = s => parse(s).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });

  // ---------- lógica ----------
  const itemKey = (b, j) => `${b}_${j}`;
  const blockComplete = b => S.done[b] != null;
  function itemsDone(b) { return PLAN[b].items.filter((_, j) => S.checks[itemKey(b, j)]).length; }

  // Reorganiza: los bloques hechos se quedan en el día en que los hiciste;
  // los pendientes se colocan en orden, adelantándose lo que vayas adelantado
  // y retrasándose si vas tarde (nunca antes de hoy, uno por día).
  function schedule() {
    const t = today();
    let advance = 0;
    for (let b = 0; b < N; b++) if (blockComplete(b)) advance = Math.max(advance, (b + 1) - S.done[b]);
    const sched = [];
    let prev = 0;
    for (let b = 0; b < N; b++) {
      if (blockComplete(b)) { sched[b] = S.done[b]; prev = Math.max(prev, S.done[b]); }
      else { sched[b] = Math.max(b + 1 - advance, prev + 1, t); prev = sched[b]; }
    }
    const lastProg = Math.max(...sched);
    return { sched, lastProg, advance };
  }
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
      if (itemsDone(b) === PLAN[b].items.length && !blockComplete(b)) S.done[b] = Math.min(today(), TOTAL);
    }
    save(); render();
  }
  function completeBlock(b, day) {
    PLAN[b].items.forEach((_, j) => S.checks[itemKey(b, j)] = true);
    S.done[b] = day; save(); render();
  }
  function reopenBlock(b) {
    PLAN[b].items.forEach((_, j) => delete S.checks[itemKey(b, j)]);
    delete S.done[b]; save(); render();
  }

  // ---------- modal ----------
  const modal = document.getElementById("modal");
  function ask({ title, text, ok = "Aceptar", cancel = "Cancelar", extra = "" }) {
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

  function renderSetup() {
    document.querySelector("nav")?.remove();
    app.innerHTML = `<div class="setup">
      <div class="stack"><div class="label">Escape from Tarkov · Season 2</div><h1>SAVIOR · 30 DÍAS</h1>
      <p class="muted small">El contador no está activo. Puedes probar la app sin gastar tus 30 días.</p></div>
      <button class="big-btn" id="start">INICIAR<br>30 DÍAS</button>
      <button id="test">Probar sin activar (modo prueba)</button>
    </div>`;
    app.querySelector("#start").onclick = async () => {
      const ok = await ask({ title: "¿Seguro que quieres empezar?", text: `El Día 1 será hoy, <b>${fmt(ymd(new Date()))}</b>. A partir de aquí los días pasan aunque cierres la app. Solo se puede deshacer borrando todo el progreso.`, ok: "Sí, empezar" });
      if (!ok) return;
      mode = "real"; S = real; S.start = ymd(new Date()); tab = "dia"; sel = null; save(); render();
    };
    app.querySelector("#test").onclick = () => {
      mode = "test"; S = Object.assign(blank(), store.get(KEY.test, {})); tab = "dia"; sel = null; save(); render();
    };
  }

  function renderNav() {
    let nav = document.querySelector("nav");
    if (!nav) { nav = document.createElement("nav"); document.body.appendChild(nav); }
    const tabs = [["dia", "Día"], ["evid", "Evidencias"], ["timers", "Timers"], ["ajustes", "Ajustes"]];
    nav.innerHTML = tabs.map(([k, l]) => `<button data-t="${k}" class="${tab === k ? "on" : ""}">${l}</button>`).join("");
    nav.onclick = e => { const t = e.target.dataset.t; if (t) { tab = t; render(); window.scrollTo(0, 0); } };
  }

  function testBanner() {
    if (mode !== "test") return "";
    return `<div class="banner"><span>MODO PRUEBA · el contador real no está activo</span>
      <span class="ctrl"><button id="simm">−</button><b>D${S.sim}</b><button id="simp">+</button></span></div>`;
  }
  function bindBanner() {
    if (mode !== "test") return;
    app.querySelector("#simm").onclick = () => { S.sim = Math.max(1, S.sim - 1); sel = null; save(); render(); };
    app.querySelector("#simp").onclick = () => { S.sim = Math.min(TOTAL + 5, S.sim + 1); sel = null; save(); render(); };
  }

  function renderDay() {
    const t = today(), sc = schedule();
    if (sel == null) sel = Math.min(Math.max(t, 1), TOTAL);
    const progDone = Object.keys(S.done).length;
    const termDays = Math.max(0, TOTAL - sc.lastProg);
    let status;
    if (S.savior) status = "SAVIOR conseguido";
    else if (sc.lastProg > TOTAL) status = `Vas ${sc.lastProg - TOTAL} día(s) por encima del límite`;
    else status = `${termDays} día(s) de Terminal${sc.advance ? ` · vas ${sc.advance} adelantado` : ""}`;

    let chips = "";
    for (let d = 1; d <= TOTAL; d++) {
      const info = dayInfo(d, sc);
      const late = d < t && !info.done && !info.isTerm;
      chips += `<button class="chip ${d === t ? "today" : ""} ${d === sel ? "sel" : ""} ${info.done ? "done" : ""} ${info.isTerm ? "term" : ""} ${late ? "late" : ""}" data-d="${d}"><small>${info.isTerm ? "TERM" : "DÍA"}</small>${d}</button>`;
    }

    const info = dayInfo(sel, sc);
    let body = "";
    if (sel > TOTAL) body = "";
    else if (info.isTerm) body = terminalBlock(sel, t);
    else if (!info.blocks.length) body = `<div class="block muted">Nada planificado este día.</div>`;
    else body = info.blocks.map(b => progressBlock(b, sel, t)).join("");

    const outOfTime = t > TOTAL ? `<div class="banner">Han pasado los 30 días (hoy sería el día ${t}).</div>` : "";

    app.innerHTML = `<div class="wrap">${testBanner()}${outOfTime}
      <div class="head"><div><div class="label">${mode === "test" ? "Prueba" : "Hoy"}</div><h1>DÍA ${Math.min(t, TOTAL)}<span class="muted"> / ${TOTAL}</span></h1></div>
      <div class="small muted" style="text-align:right">${progDone}/${N} días de progreso<br>${status}</div></div>
      <div class="bar"><i style="width:${(progDone / N) * 100}%"></i></div>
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
      for (let d = max; d >= 1; d--) opts += `<option value="${d}">Día ${d}${d === t ? " (hoy)" : ""}</option>`;
      const day = await ask({ title: "Marcar como hecho", text: `¿Qué día terminaste «${esc(PLAN[b].fase)}»? Los días siguientes se reorganizan.`, ok: "Guardar", extra: `<select>${opts}</select>` });
      if (day) completeBlock(b, day);
    });
    app.querySelectorAll("[data-reopen]").forEach(el => el.onclick = async () => {
      const b = Number(el.dataset.reopen);
      if (await ask({ title: "Desmarcar día", text: "Se desmarcan todas sus tareas y el calendario se vuelve a reorganizar.", ok: "Desmarcar" })) reopenBlock(b);
    });
    app.querySelectorAll("[data-term]").forEach(el => el.onclick = () => {
      const d = Number(el.dataset.term); S.term[d] ? delete S.term[d] : S.term[d] = true; save(); render();
    });
    const sv = app.querySelector("#savior");
    if (sv) sv.onclick = async () => {
      if (S.savior) { S.savior = false; save(); render(); return; }
      if (await ask({ title: "¿Has escapado?", text: "Marca Savior solo si has llegado a la lancha Zubr con el Alpha-1.", ok: "¡SAVIOR!" })) { S.savior = true; save(); render(); }
    };
  }

  function progressBlock(b, d, t) {
    const p = PLAN[b];
    const done = blockComplete(b);
    const tagFor = k => k === "h" ? `<span class="tag">HIDEOUT</span>` : k === "c" ? `<span class="tag">TIMER</span>` : "";
    const items = p.items.map(([k, txt], j) => `<div class="item ${S.checks[itemKey(b, j)] ? "on" : ""}" data-b="${b}" data-j="${j}"><span class="box"></span><span class="txt">${tagFor(k)}${esc(txt)}</span></div>`).join("");
    let flag = "";
    if (done && S.done[b] < b + 1) flag = `<span class="pill">adelantado ${b + 1 - S.done[b]}d</span>`;
    else if (!done && d > b + 1) flag = `<span class="pill">retrasado ${d - (b + 1)}d</span>`;
    const btns = done
      ? `<button data-reopen="${b}">Desmarcar</button>`
      : `<button data-complete="${b}">${d > t ? "Ya lo he hecho" : "Marcar día hecho"}</button>`;
    return `<div class="block ${done ? "isdone" : ""}">
      <div class="label">Plan original: día ${b + 1} · ${esc(p.fase)}${flag}</div>
      <div class="min">${esc(p.min)}</div>
      ${items}
      ${p.nota ? `<div class="note">${esc(p.nota)}</div>` : ""}
      <div class="actions">${btns}</div></div>`;
  }

  function terminalBlock(d, t) {
    const on = !!S.term[d];
    return `<div class="block">
      <div class="label">Runs de Terminal</div>
      <div class="min">Al menos un intento hoy.</div>
      ${TERM.items.map(x => `<div class="item" style="cursor:default"><span class="txt">· ${esc(x)}</span></div>`).join("")}
      <div class="note">${esc(TERM.nota)}</div>
      <div class="actions"><button data-term="${d}">${on ? "✓ Intento hecho" : "Marcar intento hecho"}</button></div>
      <div class="actions"><button id="savior" class="full" style="${S.savior ? "background:#fff;color:#000;font-weight:700" : ""}">${S.savior ? "SAVIOR ✓" : "He conseguido Savior"}</button></div>
    </div>`;
  }

  function renderEvid() {
    const n = EVID.filter((_, i) => S.evid[i]).length;
    app.innerHTML = `<div class="wrap">${testBanner()}<div class="label">Kerman pide 8 de 9</div><h1>EVIDENCIAS ${n}/8</h1>
      <div class="bar"><i style="width:${n / 8 * 100}%"></i></div>
      <div class="block">${EVID.map(([e, c], i) => `<div class="item ${S.evid[i] ? "on" : ""}" data-e="${i}"><span class="box"></span><span class="txt">${esc(e)}<br><span class="small muted">${esc(c)}</span></span></div>`).join("")}</div>
      <p class="note">Batya (Agent network deployment report) se salta: pide acceso a Lightkeeper y subir skills.</p></div>`;
    bindBanner();
    app.querySelectorAll("[data-e]").forEach(el => el.onclick = () => { const i = el.dataset.e; S.evid[i] ? delete S.evid[i] : S.evid[i] = true; save(); render(); });
  }

  function renderTimers() {
    app.innerHTML = `<div class="wrap">${testBanner()}<div class="label">Wiki oficial EFT</div><h1>TIMERS</h1>
      <div class="card">${TIMERS.map(([a, b]) => `<div class="row"><span>${esc(a)}</span><b>${esc(b)}</b></div>`).join("")}</div></div>`;
    bindBanner();
  }

  function renderSettings() {
    const realOn = real.start != null;
    app.innerHTML = `<div class="wrap stack">${testBanner()}<div class="label">Ajustes</div><h1>AJUSTES</h1>
      <div class="card">
        <div class="row"><span>Modo</span><b>${mode === "test" ? "Prueba" : "Real"}</b></div>
        <div class="row"><span>Contador de 30 días</span><b>${realOn ? "Activo desde " + fmt(real.start) : "No activado"}</b></div>
      </div>
      ${mode === "test" ? `<button class="full" id="exitTest">Salir del modo prueba</button><button class="full" id="wipeTest">Borrar datos de prueba</button>` : `<button class="full" id="goTest">Abrir modo prueba</button>`}
      <div class="label" style="margin-top:22px">Copia de seguridad</div>
      <p class="small muted">Copia este texto y guárdalo. Si cambias de móvil o se borran los datos, pégalo y pulsa «Importar».</p>
      <textarea id="bk">${esc(JSON.stringify(mode === "test" ? S : real))}</textarea>
      <button class="full" id="imp">Importar</button>
      ${realOn ? `<button class="full" id="wipeReal" style="margin-top:22px">Borrar progreso y desactivar el contador</button>` : ""}
    </div>`;
    bindBanner();
    const $ = id => app.querySelector("#" + id);
    if ($("goTest")) $("goTest").onclick = () => { mode = "test"; S = Object.assign(blank(), store.get(KEY.test, {})); sel = null; save(); render(); };
    if ($("exitTest")) $("exitTest").onclick = () => { mode = real.start ? "real" : null; S = real; sel = null; store.set(KEY.mode, mode); tab = "dia"; render(); };
    if ($("wipeTest")) $("wipeTest").onclick = async () => { if (await ask({ title: "Borrar prueba", text: "Se borra solo el progreso del modo prueba.", ok: "Borrar" })) { S = blank(); save(); sel = null; render(); } };
    $("imp").onclick = async () => {
      let data; try { data = JSON.parse($("bk").value); } catch { await ask({ title: "Error", text: "El texto no es válido.", cancel: null }); return; }
      if (!(await ask({ title: "Importar", text: "Se sustituye el progreso actual por el importado.", ok: "Importar" }))) return;
      const n = Object.assign(blank(), data);
      if (mode === "test") S = n; else { Object.keys(real).forEach(k => delete real[k]); Object.assign(real, n); S = real; if (!S.start) mode = null; }
      save(); sel = null; render();
    };
    if ($("wipeReal")) $("wipeReal").onclick = async () => {
      if (!(await ask({ title: "¿Borrar todo?", text: "Se borra el progreso real y el contador vuelve a estar desactivado. No se puede deshacer.", ok: "Borrar todo" }))) return;
      Object.keys(real).forEach(k => delete real[k]); Object.assign(real, blank()); store.del(KEY.real);
      mode = null; S = real; store.set(KEY.mode, null); tab = "dia"; sel = null; render();
    };
  }

  function render() {
    if (mode == null) return renderSetup();
    renderNav();
    ({ dia: renderDay, evid: renderEvid, timers: renderTimers, ajustes: renderSettings })[tab]();
  }

  // Al volver a la app (p. ej. al día siguiente), recalcula el día.
  document.addEventListener("visibilitychange", () => { if (!document.hidden && tab === "dia") { sel = null; render(); } });
  render();
})();
