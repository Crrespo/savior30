// Lógica compartida entre la app y el overlay de OBS.
(() => {
  "use strict";
  const TOTAL = 30;
  const blank = () => ({ start: null, sim: 1, checks: {}, done: {}, term: {}, evid: {}, savior: false });

  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  // Día actual (1 = día en que se pulsó INICIAR). En modo prueba, el día simulado.
  function today(S, mode) {
    if (mode === "test") return S.sim;
    if (!S.start) return 1;
    const n = new Date();
    const ms = new Date(n.getFullYear(), n.getMonth(), n.getDate()) - parse(S.start);
    return Math.max(1, Math.round(ms / 86400000) + 1);
  }

  // Reorganiza: los días hechos se quedan donde los hiciste; los pendientes se
  // colocan en orden, adelantándose lo que vayas adelantado y retrasándose si
  // vas tarde (nunca antes de hoy, uno por día).
  function schedule(S, plan, t) {
    const N = plan.length;
    const isDone = b => S.done[b] != null;
    let advance = 0;
    for (let b = 0; b < N; b++) if (isDone(b)) advance = Math.max(advance, (b + 1) - S.done[b]);
    const sched = [];
    let prev = 0;
    for (let b = 0; b < N; b++) {
      if (isDone(b)) { sched[b] = S.done[b]; prev = Math.max(prev, S.done[b]); }
      else { sched[b] = Math.max(b + 1 - advance, prev + 1, t); prev = sched[b]; }
    }
    return { sched, lastProg: Math.max(...sched), advance };
  }

  // Cuentas para la cabecera y el overlay.
  function stats(S, mode, plan) {
    const t = today(S, mode);
    const sc = schedule(S, plan, t);
    const d = Math.min(t, TOTAL);
    let totalAll = 0, totalDone = 0, todayAll = 0, todayDone = 0;
    plan.forEach((p, b) => p.items.forEach((_, j) => {
      const on = !!S.checks[`${b}_${j}`];
      totalAll++; if (on) totalDone++;
      if (sc.sched[b] === d) { todayAll++; if (on) todayDone++; }
    }));
    const isTerm = d > sc.lastProg;
    if (isTerm) { todayAll = 1; todayDone = S.term[d] || S.savior ? 1 : 0; }
    return { day: d, rawDay: t, isTerm, todayDone, todayAll, totalDone, totalAll, savior: !!S.savior, advance: sc.advance, lastProg: sc.lastProg };
  }

  // ---- Sincronización con el overlay (ntfy.sh) ----
  // El estado se manda comprimido: un número en base 36 por día con las casillas marcadas.
  function encode(S, mode, lang, plan) {
    return JSON.stringify({
      v: 1, m: mode, l: lang, s: S.start, n: S.sim, sv: S.savior ? 1 : 0,
      d: S.done, t: Object.keys(S.term).map(Number),
      c: plan.map((p, b) => p.items.reduce((acc, _, j) => acc + (S.checks[`${b}_${j}`] ? 2 ** j : 0), 0).toString(36))
    });
  }
  function decode(str) {
    const o = JSON.parse(str);
    if (!o || o.v !== 1) return null;
    const S = blank();
    S.start = o.s; S.sim = o.n || 1; S.savior = !!o.sv; S.done = o.d || {};
    (o.t || []).forEach(d => S.term[d] = true);
    (o.c || []).forEach((code, b) => {
      const mask = parseInt(code, 36) || 0;
      for (let j = 0; j < 31; j++) if (mask & (1 << j)) S.checks[`${b}_${j}`] = true;
    });
    return { S, mode: o.m, lang: o.l };
  }

  const NTFY = "https://ntfy.sh/";
  function publish(topic, payload) {
    return fetch(NTFY + encodeURIComponent(topic), { method: "POST", body: payload }).catch(() => {});
  }

  window.Core = { TOTAL, blank, parse, ymd, today, schedule, stats, encode, decode, publish, NTFY };
})();
