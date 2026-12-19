/* ==========================================================================
   GAVIOTA · Helados Artesanales — Motor 3D VR + Carta de Sabores + Interacción
   ========================================================================== */

const FLAVORS = [
  // --- SABORES DE TEMPORADA ---
  {
    id: "banana-split",
    name: "Banana Split",
    category: "temporada",
    description:
      "Crema de banana madura natural sembrada con dulce de leche artesanal y lluvia de chocolate semiamargo.",
    tags: ["cremoso", "sintacc"],
    badges: ["Temporada", "Sin TACC"],
    pairing: "Chocolate Clásico o Dulce de Leche Clásico",
    icon: "scoop",
  },
  {
    id: "caramel-cheesecake",
    name: "Caramel Cheesecake",
    category: "temporada",
    description:
      "Base sedosa de queso crema con notas cítricas sutiles, vetas de caramelo salado y crumble crocante.",
    tags: ["cremoso"],
    badges: ["Temporada", "Cremoso"],
    pairing: "Chocolate Cold Brew o Pistacho",
    icon: "swirl",
  },
  {
    id: "frutilla-y-naranja",
    name: "Frutilla y Naranja",
    category: "temporada",
    description:
      "Sorbete fresco al agua con frutillas seleccionadas de estación y jugo exprimido de naranjas dulces.",
    tags: ["frutal", "sintacc"],
    badges: ["Temporada", "Al agua · Sin TACC"],
    pairing: "Lima o Vainilla",
    icon: "citrus",
  },
  {
    id: "lima",
    name: "Lima",
    category: "temporada",
    description:
      "Sorbete cítrico ultra refrescante de lima natural con ralladura fresca, vibrante, limpio y liviano.",
    tags: ["frutal", "sintacc"],
    badges: ["Temporada", "Al agua · Sin TACC"],
    pairing: "Frutilla y Naranja o Chocolate Clásico",
    icon: "citrus",
  },

  // --- CLÁSICOS ---
  {
    id: "vainilla",
    name: "Vainilla",
    category: "clasicos",
    description:
      "Crema clásica infusionada lentamente con chauchas de vainilla natural de aroma intenso y textura sedosa.",
    tags: ["cremoso", "sintacc"],
    badges: ["Clásico", "Sin TACC"],
    pairing: "Chocolate Cold Brew o Frutilla y Naranja",
    icon: "scoop",
  },
  {
    id: "pistacho",
    name: "Pistacho",
    category: "clasicos",
    description:
      "Pasta pura de pistachos tostados artesanalmente, de perfil tostado, equilibrado y sutilmente salado.",
    tags: ["cremoso", "sintacc"],
    badges: ["Clásico", "Sin TACC"],
    pairing: "Dulce de Leche Clásico o Chocolate Clásico",
    icon: "nut",
  },
  {
    id: "chocolate-clasico",
    name: "Chocolate Clásico",
    category: "clasicos",
    description:
      "Elaborado con cacao puro de origen, textura cremosa, profunda y final prolongado.",
    tags: ["chocolate", "cremoso", "sintacc"],
    badges: ["Clásico", "Sin TACC"],
    pairing: "Pistacho, Lima o Sambayón",
    icon: "cocoa",
  },
  {
    id: "chocolate-cold-brew",
    name: "Chocolate Cold Brew",
    category: "clasicos",
    description:
      "Fusión de nuestro chocolate artesanal con extracción lenta en frío de café de especialidad.",
    tags: ["chocolate", "cremoso", "sintacc"],
    badges: ["Con Café", "Sin TACC"],
    pairing: "Vainilla o Caramel Cheesecake",
    icon: "coffee",
  },
  {
    id: "dulce-de-leche-clasico",
    name: "Dulce de Leche Clásico",
    category: "clasicos",
    description:
      "Receta porteña tradicional con dulce de leche artesanal de cocción lenta y carácter caramelizado.",
    tags: ["cremoso", "sintacc"],
    badges: ["Clásico", "Sin TACC"],
    pairing: "Pistacho o Banana Split",
    icon: "swirl",
  },
  {
    id: "dulce-de-leche-granizado",
    name: "Dulce de Leche Granizado",
    category: "clasicos",
    description:
      "Nuestro dulce de leche clásico sembrado con abundantes escamas crocantes de chocolate amargo.",
    tags: ["cremoso", "chocolate", "sintacc"],
    badges: ["Clásico", "Sin TACC"],
    pairing: "Tramontana o Sambayón",
    icon: "swirl",
  },
  {
    id: "tramontana",
    name: "Tramontana",
    category: "clasicos",
    description:
      "Crema americana suave con dulce de leche repostero y microgalletitas bañadas en chocolate.",
    tags: ["cremoso"],
    badges: ["Clásico", "Con crunch"],
    pairing: "Chocolate Clásico o Dulce de Leche Granizado",
    icon: "scoop",
  },
  {
    id: "sambayon",
    name: "Sambayón",
    category: "clasicos",
    description:
      "Clásico italiano-porteño preparado con yemas frescas y vino Marsala, aireado y aromático.",
    tags: ["cremoso", "sintacc"],
    badges: ["Clásico", "Sin TACC"],
    pairing: "Chocolate Clásico o Dulce de Leche Granizado",
    icon: "scoop",
  },
];

const SPOTLIGHT_SLIDES = [
  {
    eyebrow: "¡No te los pierdas!",
    title: "SABORES DE\nTEMPORADA\n& CLÁSICOS",
    desc: "Pistacho tostado, Caramel Cheesecake, Chocolate Cold Brew con café de especialidad y fruta fresca de estación.",
  },
  {
    eyebrow: "Lotes chicos todos los días",
    title: "DULCE DE LECHE\nARTESANAL &\nCHOCOLATE PURO",
    desc: "Textura cremosa, vetas reales y crocantes sembrados a mano en nuestro salón de Beruti 3336.",
  },
  {
    eyebrow: "A la vista en Palermo Off",
    title: "RECIÉN SALIDO\nDE NUESTRA\nMANTECADORA",
    desc: "Frutilla y naranja, lima natural, vainilla en chaucha y clásicos porteños servidos directo de pozzetti.",
  },
];

// Iconos vectoriales mínimos estilo Cremolatti
function getFlavorIconSvg(type) {
  const icons = {
    scoop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12a6 6 0 0 1 12 0"/><path d="M5 12h14l-5.5 9a1.7 1.7 0 0 1-3 0L5 12Z"/></svg>`,
    swirl: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 12c0-1.5 1.5-2.5 3-2.5 2.2 0 3.5 1.8 3.5 3.8 0 3.2-2.8 5.2-6 5.2-4.2 0-7-3.1-7-7.1C5.5 6.8 9 3.5 13.5 3.5c5 0 8.5 3.7 8.5 8.5"/></svg>`,
    citrus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6 6 18"/></svg>`,
    cocoa: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c4.5 2.5 7 6.5 7 9.5S16.5 19.5 12 21c-4.5-1.5-7-5.5-7-8.5S7.5 5.5 12 3Z"/><path d="M12 4v16"/></svg>`,
    coffee: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h12v5a6 6 0 0 1-12 0V9Z"/><path d="M16 10h2.5a2.5 2.5 0 0 1 0 5H16"/><path d="M7 4c0 1.5 1.5 1.5 1.5 3M11 4c0 1.5 1.5 1.5 1.5 3"/></svg>`,
    nut: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3.5c4.5 1 7.5 4.8 7.5 8.8 0 4.5-3.4 8.2-7.5 8.2S4.5 16.8 4.5 12.3C4.5 8.3 7.5 4.5 12 3.5Z"/><path d="M12 4v16.5"/></svg>`,
  };
  return icons[type] || icons.scoop;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/* ==========================================================================
   1. MOTOR 3D VR DE ENTRADA AL LOCAL
   ========================================================================== */

function initVRWalkIn() {
  const runway = document.getElementById("vr-hero");
  const camera = document.getElementById("vr-camera");
  const doorLeft = document.getElementById("vr-door-left");
  const doorRight = document.getElementById("vr-door-right");
  const facade = document.getElementById("vr-facade");
  const doorAssembly = document.getElementById("vr-doors");
  const interior = document.getElementById("vr-interior");
  const overlay = document.getElementById("vr-hero-overlay");
  const insideWelcome = document.getElementById("vr-inside-welcome");

  const calloutLamp = document.getElementById("callout-lamp");
  const calloutPozzetti = document.getElementById("callout-pozzetti");
  const calloutTap = document.getElementById("callout-tap");

  const fill1 = document.getElementById("vr-progress-fill");
  const fill2 = document.getElementById("vr-progress-fill-2");
  const stageBtns = document.querySelectorAll(".vr-stage-btn");
  const lookToggle = document.getElementById("vr-look-toggle");
  const enterBtn = document.getElementById("btn-enter-shop");

  if (!runway || !camera) return;

  let vrLookEnabled = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let targetMouseX = 0;
  let targetMouseY = 0;
  let mouseX = 0;
  let mouseY = 0;

  let targetProgress = 0;
  let currentProgress = 0;

  function computeScrollProgress() {
    const rect = runway.getBoundingClientRect();
    const scrollable = runway.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return 0;
    return clamp(-rect.top / scrollable, 0, 1);
  }

  window.addEventListener("pointermove", (e) => {
    if (!vrLookEnabled) return;
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  if (lookToggle) {
    lookToggle.addEventListener("click", () => {
      vrLookEnabled = !vrLookEnabled;
      lookToggle.classList.toggle("is-on", vrLookEnabled);
      if (!vrLookEnabled) {
        targetMouseX = 0;
        targetMouseY = 0;
      }
    });
  }

  function scrollToStage(stageProgress) {
    const scrollable = runway.offsetHeight - window.innerHeight;
    const targetY = runway.offsetTop + scrollable * stageProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }

  stageBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const stage = parseFloat(btn.dataset.stage || "0");
      scrollToStage(stage);
    });
  });

  if (enterBtn) {
    enterBtn.addEventListener("click", () => {
      scrollToStage(0.56);
    });
  }

  // Partículas sutiles de luz cálida
  initWarmParticles();

  function renderFrame() {
    targetProgress = computeScrollProgress();
    currentProgress = lerp(currentProgress, targetProgress, 0.12);

    mouseX = lerp(mouseX, targetMouseX, 0.08);
    mouseY = lerp(mouseY, targetMouseY, 0.08);

    const p = currentProgress;

    // 1. Inclinación VR de cámara (seguimiento de cabeza/cursor)
    const yaw = vrLookEnabled ? mouseX * 4.8 : 0;
    const pitch = vrLookEnabled ? -mouseY * 3.2 : 0;
    const swayX = vrLookEnabled ? -mouseX * 14 : 0;
    const swayY = vrLookEnabled ? -mouseY * 10 : 0;

    camera.style.transform = `translate3d(${swayX}px, ${swayY}px, 0) rotateY(${yaw}deg) rotateX(${pitch}deg)`;

    // 2. Apertura en 3D de las puertas de vidrio con manijas turquesa (p: 0.10 -> 0.52)
    const doorOpenT = smoothstep(0.1, 0.52, p);
    const leftAngle = -104 * doorOpenT;
    const rightAngle = 104 * doorOpenT;
    if (doorLeft) doorLeft.style.transform = `rotateY(${leftAngle}deg)`;
    if (doorRight) doorRight.style.transform = `rotateY(${rightAngle}deg)`;

    // 3. Avance por la fachada hacia el umbral (p: 0 -> 0.62)
    const facadeZoomT = smoothstep(0, 0.62, p);
    const facadeZ = lerp(90, 820, facadeZoomT);
    const facadeOpacity = 1 - smoothstep(0.42, 0.62, p);
    if (facade) {
      facade.style.transform = `translateZ(${facadeZ}px)`;
      facade.style.opacity = facadeOpacity.toFixed(3);
      facade.style.visibility = facadeOpacity < 0.02 ? "hidden" : "visible";
    }

    const doorsZ = lerp(40, 740, facadeZoomT);
    const doorsOpacity = 1 - smoothstep(0.46, 0.64, p);
    if (doorAssembly) {
      doorAssembly.style.transform = `translateZ(${doorsZ}px)`;
      doorAssembly.style.opacity = doorsOpacity.toFixed(3);
      doorAssembly.style.visibility = doorsOpacity < 0.02 ? "hidden" : "visible";
    }

    // 4. Profundización dentro del local real (p: 0.25 -> 1.0)
    const insideT = smoothstep(0.2, 1.0, p);
    const interiorZ = lerp(-260, 75, insideT);
    const interiorScale = lerp(1.22, 1.46, insideT);
    if (interior) {
      interior.style.transform = `translateZ(${interiorZ}px) scale(${interiorScale})`;
    }

    // 5. Overlay inicial se desvanece al empezar a entrar
    if (overlay) {
      const overlayOut = smoothstep(0.02, 0.22, p);
      overlay.style.opacity = (1 - overlayOut).toFixed(3);
      overlay.style.transform = `translateY(${-28 * overlayOut}px) scale(${1 + 0.06 * overlayOut})`;
      overlay.style.pointerEvents = overlayOut > 0.7 ? "none" : "auto";
    }

    // 6. Anotaciones espaciales dentro del local
    if (calloutLamp) calloutLamp.classList.toggle("is-visible", p >= 0.54 && p <= 0.92);
    if (calloutTap) calloutTap.classList.toggle("is-visible", p >= 0.6 && p <= 0.94);
    if (calloutPozzetti) calloutPozzetti.classList.toggle("is-visible", p >= 0.66 && p <= 0.96);

    // 7. Tarjeta final dentro del salón
    if (insideWelcome) {
      insideWelcome.classList.toggle("is-visible", p >= 0.78);
    }

    // 8. HUD progress bars y etapa activa
    if (fill1) fill1.style.width = `${clamp(p / 0.48, 0, 1) * 100}%`;
    if (fill2) fill2.style.width = `${clamp((p - 0.48) / 0.4, 0, 1) * 100}%`;

    stageBtns.forEach((btn, idx) => {
      const active =
        (idx === 0 && p < 0.35) ||
        (idx === 1 && p >= 0.35 && p < 0.72) ||
        (idx === 2 && p >= 0.72);
      btn.classList.toggle("is-active", active);
    });

    requestAnimationFrame(renderFrame);
  }

  requestAnimationFrame(renderFrame);
}

function initWarmParticles() {
  const canvas = document.getElementById("vr-particles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const particles = Array.from({ length: 28 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1 + Math.random() * 2.2,
    vx: (Math.random() - 0.5) * 0.00025,
    vy: -0.00015 - Math.random() * 0.00025,
    alpha: 0.18 + Math.random() * 0.42,
  }));

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (const pt of particles) {
      pt.x += pt.vx;
      pt.y += pt.vy;
      if (pt.y < -0.05) pt.y = 1.05;
      if (pt.x < -0.05) pt.x = 1.05;
      if (pt.x > 1.05) pt.x = -0.05;

      ctx.beginPath();
      ctx.arc(pt.x * width, pt.y * height, pt.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 224, 194, ${pt.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ==========================================================================
   2. HEADER + MENÚ MÓVIL
   ========================================================================== */

function initHeader() {
  const header = document.getElementById("site-header");
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > window.innerHeight * 0.7);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }
}

/* ==========================================================================
   3. SLIDER DE DESTACADOS (Obrador Style)
   ========================================================================== */

function initSpotlightSlider() {
  const slides = document.querySelectorAll(".spotlight-slide");
  const dots = document.querySelectorAll(".s-dot");
  const eyebrowEl = document.getElementById("slide-eyebrow");
  const titleEl = document.getElementById("slide-title");
  const descEl = document.getElementById("slide-desc");

  if (!slides.length) return;
  let current = 0;

  function goToSlide(idx) {
    current = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === current));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === current));

    const data = SPOTLIGHT_SLIDES[current];
    if (data && eyebrowEl && titleEl && descEl) {
      eyebrowEl.textContent = data.eyebrow;
      titleEl.innerHTML = data.title.replace(/\n/g, "<br />");
      descEl.textContent = data.desc;
    }
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(parseInt(dot.dataset.target || "0", 10));
    });
  });

  setInterval(() => {
    goToSlide(current + 1);
  }, 6000);
}

/* ==========================================================================
   4. CARTA DE SABORES + FILTROS + MODAL DE DETALLE
   ========================================================================== */

function initFlavorsCatalog() {
  const gridTemporada = document.getElementById("grid-temporada");
  const gridClasicos = document.getElementById("grid-clasicos");
  const groupTemporada = document.querySelector('.flavor-group[data-category="temporada"]');
  const groupClasicos = document.querySelector('.flavor-group[data-category="clasicos"]');
  const categoryTabs = document.querySelectorAll(".flavor-tab");
  const profilePills = document.querySelectorAll(".profile-pill");

  let activeCategory = "all";
  let activeTag = "all";

  function createFlavorCard(flavor) {
    const card = document.createElement("article");
    card.className = "flavor-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Ver detalle de ${flavor.name}`);

    const tagsHtml = flavor.badges
      .map((b) => {
        const isTacc = b.toLowerCase().includes("tacc");
        return `<span class="flavor-tag ${isTacc ? "is-tacc" : ""}">${b}</span>`;
      })
      .join("");

    card.innerHTML = `
      <div class="flavor-icon-badge" aria-hidden="true">
        ${getFlavorIconSvg(flavor.icon)}
      </div>
      <div class="flavor-body">
        <h3>${flavor.name}</h3>
        <p>${flavor.description}</p>
        <div class="flavor-meta-row">${tagsHtml}</div>
      </div>
    `;

    card.addEventListener("click", () => openFlavorModal(flavor));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openFlavorModal(flavor);
      }
    });

    return card;
  }

  function render() {
    if (!gridTemporada || !gridClasicos) return;
    gridTemporada.innerHTML = "";
    gridClasicos.innerHTML = "";

    const matchesTag = (f) => activeTag === "all" || f.tags.includes(activeTag);

    const tempItems = FLAVORS.filter((f) => f.category === "temporada" && matchesTag(f));
    const classicItems = FLAVORS.filter((f) => f.category === "clasicos" && matchesTag(f));

    tempItems.forEach((f) => gridTemporada.appendChild(createFlavorCard(f)));
    classicItems.forEach((f) => gridClasicos.appendChild(createFlavorCard(f)));

    if (groupTemporada) {
      groupTemporada.hidden =
        (activeCategory !== "all" && activeCategory !== "temporada") || tempItems.length === 0;
    }
    if (groupClasicos) {
      groupClasicos.hidden =
        (activeCategory !== "all" && activeCategory !== "clasicos") || classicItems.length === 0;
    }
  }

  categoryTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCategory = tab.dataset.filter || "all";
      categoryTabs.forEach((t) => {
        const isOn = t === tab;
        t.classList.toggle("is-active", isOn);
        t.setAttribute("aria-selected", String(isOn));
      });
      render();
    });
  });

  profilePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeTag = pill.dataset.tag || "all";
      profilePills.forEach((p) => p.classList.toggle("is-active", p === pill));
      render();
    });
  });

  // Links rápidos desde el footer
  document.querySelectorAll("[data-jump]").forEach((link) => {
    link.addEventListener("click", () => {
      const cat = link.dataset.jump;
      const targetTab = document.querySelector(`.flavor-tab[data-filter="${cat}"]`);
      if (targetTab) targetTab.click();
    });
  });

  render();
}

/* ==========================================================================
   5. MODAL (Detalle de Sabor y Lightbox de Galería IG)
   ========================================================================== */

const modalBackdrop = document.getElementById("modal-backdrop");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");

function openModal(html) {
  if (!modalBackdrop || !modalBody) return;
  modalBody.innerHTML = html;
  modalBackdrop.hidden = false;
}

function closeModal() {
  if (!modalBackdrop) return;
  modalBackdrop.hidden = true;
}

if (modalClose) modalClose.addEventListener("click", closeModal);
if (modalBackdrop) {
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
}
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

function openFlavorModal(flavor) {
  const catLabel = flavor.category === "temporada" ? "Sabor de Temporada" : "Clásico de la Casa";
  openModal(`
    <span class="callout-tag" style="margin-bottom:8px;">${catLabel.toUpperCase()}</span>
    <h2 id="modal-title" style="margin:0 0 10px; font-family:var(--font-serif); font-size:2.2rem; font-weight:400;">
      ${flavor.name}
    </h2>
    <p style="margin:0 0 18px; color:var(--ink-muted); line-height:1.55;">
      ${flavor.description}
    </p>
    <div style="padding:14px 16px; border-radius:12px; background:var(--cream); margin-bottom:18px;">
      <strong style="display:block; font-size:0.74rem; letter-spacing:0.1em; color:var(--coral-dark); margin-bottom:4px;">
        COMBINACIÓN SUGERIDA EN CUCURUCHO O VASO
      </strong>
      <span style="font-size:0.95rem;">Va increíble con <strong>${flavor.pairing}</strong>.</span>
    </div>
    <a href="#visitanos" onclick="document.getElementById('modal-backdrop').hidden=true" class="btn-coral">
      PROBALO EN BERUTI 3336
    </a>
  `);
}

function initGalleryLightbox() {
  document.querySelectorAll(".ig-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const img = tile.querySelector("img");
      const caption = tile.dataset.caption || "";
      if (!img) return;
      openModal(`
        <img src="${img.src}" alt="${img.alt}" class="modal-img" />
        <p id="modal-title" style="margin:0; font-size:0.95rem; color:var(--ink); font-weight:500;">
          ${caption}
        </p>
      `);
    });
  });
}

/* ==========================================================================
   INIT
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initVRWalkIn();
  initHeader();
  initSpotlightSlider();
  initFlavorsCatalog();
  initGalleryLightbox();
});
