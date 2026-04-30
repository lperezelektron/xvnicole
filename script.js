"use strict";
let CONFIG = {};

document.addEventListener("DOMContentLoaded", () => {
  loadConfig().then(() => initApp()).catch(() => initApp());
});

async function loadConfig() {
  const res = await fetch("config.json", { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  CONFIG = await res.json();
}

function initApp() {
  applyDesignTokens();
  bindEnvelope();
  initAudio();
  fillHero();
  fillDate();
  initCountdown();
  toggleSections();
  renderParents();
  renderSponsors();
  renderLocations();
  renderTimeline();
  renderDresscode();
  renderGiftRegistry();
  renderRSVP();
  renderThankYou();
  if (window.AOS) AOS.init({ once:true, duration:800, easing:"ease-out-cubic", offset:100 });
}

/* ── DESIGN TOKENS ── */
function applyDesignTokens() {
  const d = CONFIG.design || {};
  const r = document.documentElement;
  if (d.primaryColor)   r.style.setProperty("--navy",     d.primaryColor);
  if (d.secondaryColor) r.style.setProperty("--cream",    d.secondaryColor);
  if (d.accentColor)    r.style.setProperty("--lavender", d.accentColor);
  if (CONFIG.event?.heroName) document.title = "XV Años · " + CONFIG.event.heroName;
}

/* ── SOBRE ── */
function bindEnvelope() {
  const wrapper = document.getElementById("envelope-wrapper");
  const btn     = document.getElementById("envBtn");
  const main    = document.getElementById("main-content");
  const ev      = CONFIG.event || {};
  setText("envTitle", ev.tagline  || "Mis XV Años");
  setText("envName",  ev.heroName || "");
  if (!wrapper || !btn || !main) return;
  btn.addEventListener("click", () => {
    wrapper.classList.add("hidden");
    setTimeout(() => { wrapper.style.display = "none"; }, 700);
    main.classList.add("visible");
    if (window.AOS) setTimeout(() => AOS.refreshHard(), 100);
    tryPlayMusic();
  }, { once: true });
}

/* ── AUDIO ── */
function initAudio() {
  const cfg     = CONFIG.audio || {};
  const music   = document.getElementById("music");
  const source  = document.getElementById("musicSource");
  const btnPlay = document.getElementById("btnPlay");
  if (!music) return;
  if (source && cfg.file) { source.src = cfg.file; music.load(); }
  const setIcon = () => {
    if (!btnPlay) return;
    btnPlay.innerHTML = music.paused ? '<i class="fas fa-play"></i>' : '<i class="fas fa-pause"></i>';
  };
  if (btnPlay) {
    btnPlay.addEventListener("click", () => {
      music.paused ? music.play().then(setIcon).catch(()=>{}) : (music.pause(), setIcon());
    });
  }
  window.__tryPlayMusic = () => {
    if (cfg.autoPlayOnOpen !== false && cfg.enabled !== false)
      music.play().then(setIcon).catch(()=>{});
  };
  setIcon();
}
function tryPlayMusic() { if (window.__tryPlayMusic) window.__tryPlayMusic(); }

/* ── HERO ── */
function fillHero() {
  const ev = CONFIG.event || {};
  setText("heroTagline", ev.tagline  || "MIS XV AÑOS");
  setText("heroName",    ev.heroName || "");
  setText("heroQuote",   ev.quote    || "");
  setText("heroMessage", ev.message  || "");
  const img  = document.getElementById("heroImage");
  if (img  && ev.heroImage)  img.src  = ev.heroImage;
  const img2 = document.getElementById("heroImage2");
  if (img2 && ev.heroImage2) img2.src = ev.heroImage2;
}

/* ── FECHA ── */
function fillDate() {
  const ev = CONFIG.event || {};
  const dt = parseDate(ev.dateTime);
  if (!dt) return;
  const fmt = (opts) =>
    new Intl.DateTimeFormat("es-MX", { timeZone: ev.timezone || undefined, ...opts }).format(dt);
  setText("fechaWeekday", fmt({ weekday: "long"    }).toUpperCase());
  setText("fechaMonth",   fmt({ month:   "long"    }).toUpperCase());
  setText("fechaDay",     fmt({ day:     "numeric" }));
  setText("fechaYear",    fmt({ year:    "numeric" }));
}

/* ── COUNTDOWN ── */
function initCountdown() {
  const enabled = CONFIG.sections?.countdown !== false;
  const wrap    = document.getElementById("countdownWrap");
  if (!enabled && wrap) { wrap.style.display = "none"; return; }

  const target = parseDate(CONFIG.event?.dateTime);
  if (!target) return;

  const elD = document.getElementById("days");
  const elH = document.getElementById("hours");
  const elM = document.getElementById("minutes");
  const elS = document.getElementById("seconds");

  function tick() {
    const diff = target.getTime() - Date.now();
    if (diff <= 0) {
      if (elD) elD.textContent = "0";
      if (elH) elH.textContent = "00";
      if (elM) elM.textContent = "00";
      if (elS) elS.textContent = "00";
      return;
    }
    const total = Math.floor(diff / 1000);
    const d = Math.floor(total / 86400);
    const h = Math.floor((total % 86400) / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (elD) elD.textContent = String(d);
    if (elH) elH.textContent = String(h).padStart(2, "0");
    if (elM) elM.textContent = String(m).padStart(2, "0");
    if (elS) elS.textContent = String(s).padStart(2, "0");
  }

  tick();
  setInterval(tick, 1000);
}

/* ── TOGGLE SECTIONS ── */
function toggleSections() {
  const s = CONFIG.sections || {};
  ["countdown","locations","timeline","gallery","parents","sponsors","dresscode","giftRegistry","rsvp"]
    .forEach(k => {
      const show = s[k] !== false;
      document.querySelectorAll(`[data-section="${k}"]`)
        .forEach(el => el.style.display = show ? "" : "none");
    });
}

/* ── PARENTS ── */
function renderParents() {
  if (CONFIG.sections?.parents === false) return;
  const p = CONFIG.parents || {};
  setText("parentsTitle", p.title || "Con el amor de mis padres");
  const el = document.getElementById("parentsNames");
  if (el && Array.isArray(p.lines))
    el.innerHTML = p.lines.map(l => `<span>${escHtml(l)}</span>`).join("");
}

/* ── SPONSORS ── */
function renderSponsors() {
  if (CONFIG.sections?.sponsors === false) return;
  const s = CONFIG.sponsors || {};
  setText("sponsorsTitle", s.title || "Nuestros Padrinos");
  const container = document.getElementById("sponsorsContainer");
  if (!container) return;
  container.innerHTML = "";
  (s.items || []).forEach(it => {
    const div = document.createElement("div");
    div.className = "sponsor-names";
    div.innerHTML = (it.names || []).map(n => `<p>${escHtml(n)}</p>`).join("");
    container.appendChild(div);
  });
}

/* ── UBICACIONES ── */
function renderLocations() {
  const container = document.getElementById("locationsContainer");
  if (!container) return;
  const locs = Array.isArray(CONFIG.locations) ? CONFIG.locations : [];
  if (!locs.length) { hideSection("locations"); return; }
  container.innerHTML = "";
  locs.forEach((loc, i) => {
    const card = document.createElement("div");
    card.className = "location-card";
    card.setAttribute("data-aos", "fade-up");
    card.setAttribute("data-aos-delay", String(i * 100));
    card.innerHTML = `
      <div class="location-icon">${escHtml(loc.icon || "📍")}</div>
      <div class="location-label">${escHtml(loc.label || "")}</div>
      <div class="location-name">${escHtml(loc.name || "")}</div>
      <p class="location-address">${escHtml(loc.addressLine1 || "")}<br>${escHtml(loc.addressLine2 || "")}</p>
      ${loc.googleMapsUrl
        ? `<a class="location-btn" href="${escAttr(loc.googleMapsUrl)}" target="_blank" rel="noopener">Ver ubicación</a>`
        : ""}
    `;
    container.appendChild(card);
  });
  if (window.AOS) AOS.refreshHard();
}

/* ── TIMELINE VERTICAL ── */
const TL_SVG = {
  "MISA":      `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="34" y="4" width="4" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="28" y="10" width="16" height="4" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M16 76V44c0-2 1-4 3-5l17-12a6 6 0 017.6 0l17 12c2 1 3 3 3 5v32" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="30" y="52" width="12" height="16" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M16 76h48" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  "RECEPCIÓN": `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 70V46c0-11 9-20 20-20s20 9 20 20v24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="40" cy="22" r="8" stroke="currentColor" stroke-width="1.8"/><path d="M14 70h52" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M34 70V56h12v14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  "ENTRADA":   `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M40 8l4.9 9.9 10.9 1.6-7.9 7.7 1.9 10.8L40 33l-9.8 5 1.9-10.8-7.9-7.7 10.9-1.6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M26 72V54a14 14 0 0128 0v18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M14 72h52" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  "CENA":      `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="40" cy="46" rx="24" ry="8" stroke="currentColor" stroke-width="1.8"/><path d="M16 46h48M26 46c0-10 6-20 14-24 8 4 14 14 14 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M20 54c3 7 11 12 20 12s17-5 20-12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M40 22V14M34 14h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  "VALS":      `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="18" r="7" stroke="currentColor" stroke-width="1.8"/><path d="M22 32l-6 20 8 2M30 32l4 14-6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="20" r="6" stroke="currentColor" stroke-width="1.8"/><path d="M48 32c-2 6-2 12 0 18M60 32c2 6 2 12-2 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M44 50c4 4 8 4 12 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  "BRINDIS":   `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28 18l3 24h-6l3-24z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M52 18l3 24h-6l3-24z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M25 42h6M49 42h6M37 68h6M40 68V42" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M37 68c-3 0-6 2-6 4h18c0-2-3-4-6-4" stroke="currentColor" stroke-width="1.8"/><path d="M32 22l16-4M32 30l16-2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" opacity=".5"/></svg>`,
  "PASTEL":    `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="44" width="52" height="22" rx="4" stroke="currentColor" stroke-width="1.8"/><path d="M14 56h52" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M26 44V38c0-5 6-10 14-10s14 5 14 10v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M40 28V18M36 20l4-2 4 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  "BAILE":     `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M56 14c0 0-4 4-4 8s4 6 4 6M62 16c0 0-2 4-2 8s2 6 2 6M68 14c0 0-4 4-4 8s4 6 4 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="28" cy="20" r="7" stroke="currentColor" stroke-width="1.8"/><path d="M20 34l-4 18 6 2M28 34l6 12-4 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  "DESPEDIDA": `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 54c10-6 20-2 24 6s14 10 22 4l14-10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M18 66l-8-14 14-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="40" cy="26" r="12" stroke="currentColor" stroke-width="1.8"/><path d="M34 22l4 4 8-8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

function getTlIcon(title) {
  const key = Object.keys(TL_SVG).find(k => title.toUpperCase().includes(k));
  return key ? TL_SVG[key] : `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="18" stroke="currentColor" stroke-width="1.8"/><path d="M40 30v10l6 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
}

function renderTimeline() {
  const container = document.getElementById("timelineContainer");
  if (!container) return;
  const t     = CONFIG.timeline || {};
  const items = Array.isArray(t.items) ? t.items : [];
  if (!items.length) { hideSection("timeline"); return; }
  setText("timelineTitle", t.title || "Itinerario");

  container.innerHTML = "";
  items.forEach((it, i) => {
    const isLeft = i % 2 === 0;
    const row = document.createElement("div");
    row.className = "tl-row";

    const iconCell = document.createElement("div");
    iconCell.className = "tl-icon-cell";
    iconCell.innerHTML = `<div class="tl-icon">${getTlIcon(it.title || "")}</div>`;
    iconCell.setAttribute("data-aos", isLeft ? "fade-right" : "fade-left");
    iconCell.setAttribute("data-aos-delay", String(i * 80));

    const nodeCol = document.createElement("div");
    nodeCol.className = "tl-node-col";
    nodeCol.innerHTML = `<div class="tl-heart">♥</div>`;

    const textCell = document.createElement("div");
    textCell.className = isLeft ? "tl-text-cell" : "tl-text-cell tl-text-cell--right";
    textCell.innerHTML = `
      <span class="tl-time">${escHtml(it.time || "")}</span>
      <span class="tl-name">${escHtml(it.title || "")}</span>
    `;
    textCell.setAttribute("data-aos", isLeft ? "fade-left" : "fade-right");
    textCell.setAttribute("data-aos-delay", String(i * 80));

    if (isLeft) {
      row.appendChild(iconCell);
      row.appendChild(nodeCol);
      row.appendChild(textCell);
    } else {
      row.appendChild(textCell);
      row.appendChild(nodeCol);
      row.appendChild(iconCell);
    }
    container.appendChild(row);
  });

  if (window.AOS) AOS.refreshHard();
}

/* ── DRESS CODE ── */
function renderDresscode() {
  if (CONFIG.sections?.dresscode === false) { hideSection("dresscode"); return; }
  const dc = CONFIG.dresscode || {};
  if (!dc.enabled) { hideSection("dresscode"); return; }
  setText("dresscodeTitle", dc.title       || "CÓDIGO DE VESTIMENTA");
  setText("dresscodeType",  dc.type        || "Formal");
  setText("dresscodeDesc",  dc.description || "");
}

/* ── GIFT REGISTRY ── */
function renderGiftRegistry() {
  const enabled = CONFIG.sections?.giftRegistry !== false;
  const gr      = CONFIG.giftRegistry || {};
  if (!enabled || gr.enabled === false) { hideSection("giftRegistry"); return; }
  setText("giftTitle",   gr.title   || "SUGERENCIA DE REGALOS");
  setText("giftMessage", gr.message || "");
  const transferEl = document.getElementById("giftTransfer");
  if (transferEl && gr.transferencia?.enabled) {
    const t = gr.transferencia;
    const qrHtml = t.qrImage
      ? `<div class="gift-qr"><img src="${escAttr(t.qrImage)}" alt="QR"></div>`
      : `<div class="gift-qr-placeholder"><i class="fas fa-qrcode"></i></div>`;
    transferEl.innerHTML =
      `<p class="gift-transfer-label">${escHtml(t.label || "TRANSFERENCIA")}</p>${qrHtml}`;
  }
  const itemsEl = document.getElementById("giftItems");
  if (!itemsEl) return;
  itemsEl.innerHTML = "";
  (gr.items || []).forEach(it => {
    const a = document.createElement("a");
    a.className = "gift-pill";
    a.href = it.url || "#"; a.target = "_blank"; a.rel = "noopener";
    const logoHtml = it.logo
      ? `<img src="${escAttr(it.logo)}" alt="${escHtml(it.name || "")}">` : "";
    a.innerHTML = `${logoHtml}<span>${escHtml(it.name || "")}</span>`;
    itemsEl.appendChild(a);
  });
}

/* ══════════════════════════════════════════════
   RSVP — con contadores, validación y WhatsApp
══════════════════════════════════════════════ */
function renderRSVP() {
  const enabled = CONFIG.sections?.rsvp !== false;
  const rsvp    = CONFIG.rsvp || {};
  if (!enabled || rsvp.enabled === false) { hideSection("rsvp"); return; }

  setText("rsvpTitle", rsvp.title || "CONFIRMAR ASISTENCIA");

  const inv = window.invitacionData?.data;
  const maxAdults   = inv ? Number(inv.maxAdults)   || 0 : 10;
  const maxChildren = inv ? Number(inv.maxChildren) || 0 : 10;
  const hasInvite   = !!inv;

  /* ── Nombre de la familia ── */
  const nameEl = document.getElementById("guestFamilia");
  if (nameEl && inv?.n) {
    nameEl.textContent  = inv.n;
    nameEl.style.display = "block";
  }

  /* ── Lista de miembros ── */
  const membersEl = document.getElementById("guestMembers");
  if (membersEl && Array.isArray(inv?.miembros) && inv.miembros.length) {
    membersEl.innerHTML  = inv.miembros.map(m => `<li>${escHtml(m)}</li>`).join("");
    membersEl.style.display = "block";
  }

  /* ── Pases asignados (info) ── */
  const pasesEl = document.getElementById("guestPases");
  if (pasesEl && maxAdults > 0) {
    let txt = `${maxAdults} pase${maxAdults !== 1 ? "s" : ""} adulto${maxAdults !== 1 ? "s" : ""}`;
    if (maxChildren > 0)
      txt += ` · ${maxChildren} niño${maxChildren !== 1 ? "s" : ""}`;
    pasesEl.textContent  = txt;
    pasesEl.style.display = "block";
  }

  /* ── Contadores ── */
  let adults   = 0;
  let children = 0;

  const elAdultCount   = document.getElementById("adultCount");
  const elChildCount   = document.getElementById("childCount");
  const elAdultMinus   = document.getElementById("adultMinus");
  const elAdultPlus    = document.getElementById("adultPlus");
  const elChildMinus   = document.getElementById("childMinus");
  const elChildPlus    = document.getElementById("childPlus");
  const elChildWrapper = document.getElementById("childCounterWrapper");
  const elError        = document.getElementById("rsvpError");

  // Ocultar contador de niños solo cuando el invitado tiene maxChildren=0 explícitamente
  if (elChildWrapper) {
    const showChildren = !hasInvite || maxChildren > 0;
    elChildWrapper.style.display = showChildren ? "" : "none";
  }

  function setError(msg) {
    if (!elError) return;
    elError.textContent  = msg;
    elError.style.display = msg ? "block" : "none";
  }

  function updateUI() {
    if (elAdultCount) elAdultCount.textContent = String(adults);
    if (elChildCount) elChildCount.textContent = String(children);

    // Deshabilitar botones en límites
    if (elAdultMinus) elAdultMinus.disabled = adults <= 0;
    if (elAdultPlus)  elAdultPlus.disabled  = maxAdults > 0 && adults >= maxAdults;
    if (elChildMinus) elChildMinus.disabled = children <= 0;
    if (elChildPlus)  elChildPlus.disabled  = maxChildren > 0 && children >= maxChildren;
  }

  if (elAdultMinus) elAdultMinus.addEventListener("click", () => {
    if (adults > 0) { adults--; setError(""); updateUI(); }
  });
  if (elAdultPlus) elAdultPlus.addEventListener("click", () => {
    if (maxAdults === 0 || adults < maxAdults) {
      adults++;
      setError("");
    } else {
      setError(`Máximo ${maxAdults} adulto${maxAdults !== 1 ? "s" : ""} permitido${maxAdults !== 1 ? "s" : ""}.`);
    }
    updateUI();
  });
  if (elChildMinus) elChildMinus.addEventListener("click", () => {
    if (children > 0) { children--; setError(""); updateUI(); }
  });
  if (elChildPlus) elChildPlus.addEventListener("click", () => {
    if (maxChildren === 0 || children < maxChildren) {
      children++;
      setError("");
    } else {
      setError(`Máximo ${maxChildren} niño${maxChildren !== 1 ? "s" : ""} permitido${maxChildren !== 1 ? "s" : ""}.`);
    }
    updateUI();
  });

  updateUI();

  /* ── Botón confirmar ── */
  const btn = document.getElementById("btnConfirm");
  if (!btn) return;
  if (rsvp.buttonLabel) btn.textContent = rsvp.buttonLabel;

  btn.addEventListener("click", () => {
    // Validar al menos 1 adulto
    if (adults === 0) {
      setError("Por favor selecciona al menos 1 adulto para confirmar.");
      // Animar el contador
      elAdultCount?.closest(".counter-row")?.classList.add("shake");
      setTimeout(() => elAdultCount?.closest(".counter-row")?.classList.remove("shake"), 500);
      return;
    }
    setError("");

    // Elegir teléfono según tipo del invitado: mama / papa / quinceanera
    const tipo    = inv?.tipo || "quinceanera";
    const routing = rsvp.routing || {};
    const destino = routing[tipo] || routing["quinceanera"] || routing["hostA"] || {};
    const phone   = destino.phone || "";

    const name = inv?.n || "Invitado";
    const ev   = CONFIG.event?.heroName || "";

    let msg = `Hola! 👋 Soy *${name}*.\n`;
    msg    += `Quiero confirmar mi asistencia a los XV Años de *${ev}*.\n\n`;
    msg    += `👤 Adultos: *${adults}*\n`;
    if (maxChildren > 0)
      msg  += `👶 Niños: *${children}*\n`;
    msg    += `\n¡Muchas gracias! 🎉`;

    if (phone) {
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank");
    } else {
      alert(`Teléfono no configurado para "${tipo}". Revisa config.json → rsvp.routing.`);
    }
  });
}

/* ── THANK YOU ── */
function renderThankYou() {
  const t = CONFIG.thankYou || {};
  setText("thankYouKicker",    t.kicker    || "ESPERAMOS CONTAR CON SU PRESENCIA");
  setText("thankYouSignature", t.signature || "Muchas Gracias!");
}

/* ══════════════════
   HELPERS
══════════════════ */
function parseDate(s) {
  if (!s) return null;
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}
function setText(id, v) {
  const el = document.getElementById(id);
  if (el) el.textContent = v ?? "";
}
function $(id) { return document.getElementById(id); }
function escHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function escAttr(s) { return escHtml(s); }
function hideSection(n) {
  document.querySelectorAll(`[data-section="${n}"]`)
    .forEach(el => el.style.display = "none");
}