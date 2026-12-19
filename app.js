/* gaviota helados — carta de sabores, menú móvil y detalles de interacción */

const FLAVORS = [
  // De temporada
  { name: "Banana Split", group: "temporada", desc: "Crema de banana con dulce de leche y chocolate." },
  { name: "Caramel Cheesecake", group: "temporada", desc: "Queso crema, caramelo y crumble crocante." },
  { name: "Frutilla y Naranja", group: "temporada", desc: "Frutilla de estación con naranja exprimida." },
  { name: "Lima", group: "temporada", desc: "Fresco, cítrico y liviano." },
  // Clásicos
  { name: "Vainilla", group: "clasicos", desc: "Crema infusionada con vainilla." },
  { name: "Pistacho", group: "clasicos", desc: "Pistachos tostados, intenso y apenas salado." },
  { name: "Chocolate Clásico", group: "clasicos", desc: "Chocolate profundo y cremoso." },
  { name: "Chocolate Cold Brew", group: "clasicos", desc: "Nuestro chocolate con café en frío." },
  { name: "Dulce de Leche Clásico", group: "clasicos", desc: "El de siempre, bien porteño." },
  { name: "Dulce de Leche Granizado", group: "clasicos", desc: "Dulce de leche con escamas de chocolate." },
  { name: "Tramontana", group: "clasicos", desc: "Crema americana, dulce de leche y galletitas bañadas." },
  { name: "Sambayón", group: "clasicos", desc: "Yemas y vino, aireado y aromático." },
];

function renderFlavors() {
  ["temporada", "clasicos"].forEach((group) => {
    const list = document.getElementById(`list-${group}`);
    if (!list) return;
    FLAVORS.filter((f) => f.group === group).forEach((f, i) => {
      const li = document.createElement("li");
      li.className = "flavor";
      li.innerHTML = `
        <span class="flavor-num">${String(i + 1).padStart(2, "0")}</span>
        <span class="flavor-name">${f.name}</span>
        <span class="flavor-desc">${f.desc}</span>`;
      list.appendChild(li);
    });
  });
}

function initTabs() {
  const tabs = document.querySelectorAll(".tab");
  const groups = document.querySelectorAll(".flavor-group");
  const cols = document.querySelector(".flavor-cols");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
      });
      groups.forEach((g) => {
        g.hidden = filter !== "all" && g.dataset.group !== filter;
      });
      cols.classList.toggle("is-single", filter !== "all");
    });
  });
}

function initHeader() {
  const header = document.getElementById("header");
  const btn = document.getElementById("menu-btn");
  const drawer = document.getElementById("drawer");

  const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const setOpen = (open) => {
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-is-open", open);
    header.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.style.overflow = open ? "hidden" : "";
  };
  btn.addEventListener("click", () => setOpen(!drawer.classList.contains("is-open")));
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  window.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
}

// Barra inferior en mobile: aparece después del hero y se esconde sobre el footer
function initDock() {
  const dock = document.getElementById("dock");
  const hero = document.getElementById("inicio");
  const footer = document.querySelector(".footer");
  if (!dock || !hero || !("IntersectionObserver" in window)) return;
  let pastHero = false;
  let atFooter = false;
  const update = () => dock.classList.toggle("is-visible", pastHero && !atFooter);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; update(); }, { threshold: 0.15 }).observe(hero);
  if (footer) new IntersectionObserver(([e]) => { atFooter = e.isIntersecting; update(); }).observe(footer);
}

function initReveal() {
  const items = document.querySelectorAll(".section-head, .flavor-group, .feed figure, .local, .eventos-body");
  if (!("IntersectionObserver" in window)) return;
  items.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      }
    }),
    { threshold: 0.12 }
  );
  items.forEach((el) => io.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  renderFlavors();
  initTabs();
  initHeader();
  initReveal();
  initDock();
});
