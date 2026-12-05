(function () {
  const D = window.PITCH || {};
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Rellenar datos ---------- */
  $("#team").innerHTML = (D.equipo || []).map((p) => `<li>${esc(p.nombre)}<span>${esc(p.rol)}</span></li>`).join("");

  const L = D.enlaces || {};
  [["#lnk-app", L.app], ["#lnk-video", L.video]].forEach(([s, u]) => { const a = $(s); if (a && u) a.href = u; });
  [["#lnk-app2", L.app], ["#lnk-video2", L.video], ["#lnk-repo", L.repo]].forEach(([s, u]) => {
    const a = $(s); if (a && u) { a.href = u; a.textContent = u.replace(/^https?:\/\/(www\.)?/, ""); }
  });

  if (D.problema && D.problema.frase) {
    const q = $("#quote-problema");
    q.innerHTML = `«${esc(D.problema.frase)}»` + (D.problema.quien ? `<cite>— ${esc(D.problema.quien)}</cite>` : "");
    q.hidden = false;
  }

  const V = D.validacion || {};
  const parts = V.participantes || [];
  $("#participantes").innerHTML = parts.map((p, i) => p
    ? `<li><span><b>P${i + 1} · ${esc(p.perfil)}</b><br><small>${esc(p.detalle || "")}</small></span><span class="s">${p.sus != null ? String(p.sus).replace(".", ",") : "—"}</span></li>`
    : `<li class="pending"><span>P${i + 1} · Pendiente</span><span>—</span></li>`).join("");

  const scores = parts.filter((p) => p && typeof p.sus === "number").map((p) => p.sus);
  if (scores.length) {
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    $("#sus-num").textContent = avg.toFixed(1).replace(".", ",");
    $("#sus-label").textContent = avg >= 80 ? "Excelente" : avg >= 68 ? "Sobre el promedio" : avg >= 50 ? "Aceptable" : "Hay que rediseñar";
    $("#sus-dot").dataset.target = avg;
  } else {
    $("#sus-label").textContent = "Pendiente";
    $("#sus-label").style.color = "var(--suave)";
  }
  const setP = (sel, val, ph) => { const el = $(sel); el.textContent = val || ph; if (!val) el.classList.add("pending-txt"); };
  setP("#hallazgo", V.hallazgo, "Pendiente: el problema que más se repitió.");
  $("#hallazgo-frase").textContent = V.fraseHallazgo ? `«${V.fraseHallazgo}»` : "";
  setP("#cambio", V.cambio, "Pendiente: el cambio que hicimos por lo que encontramos.");
  if (V.imgAntes || V.imgDespues) {
    $("#antes-despues").innerHTML =
      (V.imgAntes ? `<figure><img src="${esc(V.imgAntes)}" alt="Antes"><figcaption>Antes</figcaption></figure>` : "") +
      (V.imgDespues ? `<figure class="after"><img src="${esc(V.imgDespues)}" alt="Después"><figcaption>Después</figcaption></figure>` : "");
  }

  const P = D.proximo || {};
  $("#timeline").innerHTML = (P.meses || []).map((m) => `<li><span class="m">${esc(m.mes)}</span><b>${esc(m.titulo)}</b><p>${esc(m.texto)}</p></li>`).join("");
  $("#pedimos").innerHTML = (P.pedimos || []).map((t) => `<li>${esc(t)}</li>`).join("");

  const A = D.anexos || {};
  if (A.bmc) $("#lnk-bmc").innerHTML = `<a href="${esc(A.bmc)}" target="_blank" rel="noopener">Ver Business Model Canvas</a>`;
  if (A.financiero) $("#lnk-fin").innerHTML = `<a href="${esc(A.financiero)}" target="_blank" rel="noopener">Descargar plan financiero (Excel)</a>`;

  /* ---------- Escalar el lienzo 1920×1080 ---------- */
  const deck = $("#deck");
  function fit() {
    const vp = document.querySelector('.viewport');
    const s = Math.min(vp.clientWidth / 1920, vp.clientHeight / 1080);
    deck.style.transform = `translate(-50%,-50%) scale(${s})`;
  }
  window.addEventListener("resize", fit); fit();

  /* ---------- Navegación ---------- */
  const slides = [...document.querySelectorAll(".slide")];
  const blocks = $("#blocks");
  blocks.innerHTML = slides.map((s, i) => {
    const t = s.dataset.tiempo ? ` · ${Math.floor(s.dataset.tiempo / 60)}:${String(s.dataset.tiempo % 60).padStart(2, "0")}` : "";
    return `<li data-i="${i}"><i></i>${esc(s.dataset.bloque)}${t}</li>`;
  }).join("");
  let cur = 0;
  function go(i) {
    cur = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, k) => s.classList.toggle("active", k === cur));
    [...blocks.children].forEach((li, k) => { li.classList.toggle("done", k < cur); li.classList.toggle("now", k === cur); });
    $("#counter").textContent = `${cur + 1} / ${slides.length}`;
    const dot = $("#sus-dot");
    if (dot) dot.style.left = slides[cur].classList.contains("s-validacion") && dot.dataset.target ? dot.dataset.target + "%" : "0%";
    history.replaceState(null, "", "#" + (cur + 1));
    blockStart = Date.now();
  }
  blocks.addEventListener("click", (e) => { const li = e.target.closest("li"); if (li) go(+li.dataset.i); });
  $("#btn-prev").onclick = () => go(cur - 1);
  $("#btn-next").onclick = () => go(cur + 1);
  $("#btn-full").onclick = toggleFull;
  function toggleFull() { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); }

  document.addEventListener("keydown", (e) => {
    if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); go(cur + 1); }
    else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); go(cur - 1); }
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(slides.length - 1);
    else if (e.key.toLowerCase() === "f") toggleFull();
    else if (e.key.toLowerCase() === "t") toggleTimer();
    else if (e.key.toLowerCase() === "h") { document.body.classList.toggle("hide-hud"); fit(); }
  });
  let tx = null;
  document.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener("touchend", (e) => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); tx = null; });

  /* ---------- Cronómetro: total y tiempo del bloque ---------- */
  let t0 = null, iv = null, blockStart = Date.now();
  const fmt = (ms) => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  function toggleTimer() {
    const b = $("#btn-timer");
    if (iv) { clearInterval(iv); iv = null; b.classList.remove("on", "over"); $("#timer").textContent = "0:00"; return; }
    t0 = Date.now(); blockStart = Date.now(); b.classList.add("on");
    iv = setInterval(() => {
      const lim = +slides[cur].dataset.tiempo || 0;
      const used = Date.now() - blockStart;
      $("#timer").textContent = `${fmt(Date.now() - t0)} · bloque ${fmt(used)}${lim ? " / " + fmt(lim * 1000) : ""}`;
      b.classList.toggle("over", lim && used > lim * 1000);
    }, 250);
  }
  $("#btn-timer").onclick = toggleTimer;

  const start = parseInt(location.hash.slice(1), 10);
  go(Number.isFinite(start) ? start - 1 : 0);
})();
