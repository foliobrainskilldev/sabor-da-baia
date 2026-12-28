/* ============================================================
   Sabor da Baía v2 — Catálogo, Palco de Sabores & WhatsApp
   Ícones genuínos Solar Bold (solar-icons.js)
   ============================================================ */

const CONFIG = {
  brandName: "Sabor da Baía",
  // Número principal de WhatsApp do takeaway
  whatsappNumber: "258834751328",
  displayPhone: "+258 83 475 1328",
  address: "Av. 24 de Julho, nº 1420 — Polana Cimento, Maputo",
  currency: "MT",
  openHour: 11,
  closeHour: 22,
  storageKey: "sabor_da_baia_cart_v2",
  deliveryZones: [
    { id: "polana", name: "Polana Cimento", fee: 100, eta: "20–30 min" },
    { id: "sommerschield", name: "Sommerschield", fee: 120, eta: "25–35 min" },
    { id: "coop", name: "Bairro da Coop", fee: 120, eta: "25–35 min" },
    { id: "malhangalene", name: "Malhangalene", fee: 130, eta: "25–35 min" },
    { id: "baixa", name: "Baixa da Cidade", fee: 150, eta: "30–40 min" },
    { id: "alto-mae", name: "Alto Maé", fee: 150, eta: "30–40 min" },
    { id: "triunfo", name: "Triunfo / Costa do Sol", fee: 200, eta: "35–50 min" },
    { id: "outro", name: "Outro bairro (confirmar taxa)", fee: 0, eta: "A confirmar" }
  ]
};

const CATEGORIES = [
  { id: "all", label: "Todos" },
  { id: "brasa", label: "Na Brasa" },
  { id: "marisco", label: "Marisco & Peixe" },
  { id: "classicos", label: "Clássicos" },
  { id: "lanches", label: "Lanches & Petiscos" },
  { id: "bebidas", label: "Bebidas & Doces" }
];

const SPICE_LEVELS = [
  { id: "sem", label: "Sem picante" },
  { id: "suave", label: "Suave" },
  { id: "medio", label: "Da Casa" },
  { id: "forte", label: "Bem forte" }
];

const COMMON_EXTRAS = [
  { id: "piri-extra", label: "Potinho de piri-piri da casa", price: 30 },
  { id: "molho-alho", label: "Molho de alho e ervas", price: 40 },
  { id: "xima-extra", label: "Dose extra de xima", price: 80 },
  { id: "chamussas-3", label: "3 chamussas crocantes", price: 110 }
];

const MENU_ITEMS = [
  {
    id: "frango-cafreal",
    category: "brasa",
    name: "Frango à Cafreal (½ Frango)",
    price: 480,
    serving: "1 pessoa",
    prepTime: "20 min",
    image: "assets/frango-cafreal.jpg",
    tags: ["popular", "spicy", "traditional"],
    description:
      "Meio frango grelhado lentamente sobre carvão natural, pincelado com marinada de alho, coentros, limão e piri-piri moçambicano.",
    hasSpice: true,
    sides: ["Batata frita caseira", "Arroz branco", "Xima cremosa", "Salada kachumbari"],
    extras: COMMON_EXTRAS
  },
  {
    id: "galinha-zambeziana",
    category: "brasa",
    name: "Galinha à Zambeziana (½ Frango)",
    price: 550,
    serving: "1 pessoa",
    prepTime: "25 min",
    image: "assets/galinha-zambeziana.jpg",
    tags: ["traditional", "popular"],
    description:
      "Receita clássica da Zambézia: frango assado na brasa envolvido em creme rico de leite de coco fresco, alho, limão e toque leve de picante.",
    hasSpice: true,
    sides: ["Arroz branco", "Xima cremosa", "Batata frita caseira"],
    extras: COMMON_EXTRAS
  },
  {
    id: "caril-camarao",
    category: "marisco",
    name: "Caril de Camarão Tigre",
    price: 780,
    serving: "1 pessoa",
    prepTime: "25 min",
    image: "assets/caril-camarao.jpg",
    tags: ["popular", "fresh", "traditional"],
    description:
      "Camarões frescos grelhados em molho aveludado de leite de coco, tomate maduro, açafrão-da-terra, alho e coentros frescos.",
    hasSpice: true,
    sides: ["Arroz branco", "Xima cremosa"],
    extras: [
      { id: "piri-extra", label: "Potinho de piri-piri da casa", price: 30 },
      { id: "arroz-extra", label: "Dose extra de arroz", price: 70 },
      { id: "camarao-extra", label: "Porção extra de camarão", price: 240 }
    ]
  },
  {
    id: "peixe-grelhado",
    category: "marisco",
    name: "Peixe Grelhado do Dia (Pargo)",
    price: 690,
    serving: "1 pessoa",
    prepTime: "30 min",
    image: "assets/peixe-grelhado.jpg",
    tags: ["fresh", "traditional"],
    description:
      "Pargo inteiro seleccionado no Mercado do Peixe, grelhado na brasa com limão, alho e salsa. Acompanha maçaroca assada e kachumbari.",
    hasSpice: true,
    sides: ["Arroz branco", "Batata assada", "Xima cremosa"],
    extras: COMMON_EXTRAS
  },
  {
    id: "lulas-grelhadas",
    category: "marisco",
    name: "Lulas Grelhadas na Brasa",
    price: 650,
    serving: "1 pessoa",
    prepTime: "22 min",
    image: "assets/lulas-grelhadas.jpg",
    tags: ["fresh"],
    description:
      "Lulas inteiras macias com marcas da brasa, regadas com manteiga de alho, salsa fresca e azeite aromatizado de piri-piri suave.",
    hasSpice: true,
    sides: ["Batata a murro com ervas", "Arroz branco", "Salada fresca"],
    extras: COMMON_EXTRAS
  },
  {
    id: "matapa-xima",
    category: "classicos",
    name: "Matapa com Camarão & Xima",
    price: 490,
    serving: "1 pessoa",
    prepTime: "15 min",
    image: "assets/matapa-xima.jpg",
    tags: ["popular", "traditional"],
    description:
      "Folhas de mandioca cozidas lentamente com amendoim torrado moído na hora, leite de coco natural e camarão tenro. Sabor de casa.",
    hasSpice: true,
    sides: ["Xima cremosa", "Arroz branco", "Metade xima / metade arroz"],
    extras: [
      { id: "piri-extra", label: "Potinho de piri-piri da casa", price: 30 },
      { id: "xima-extra", label: "Dose extra de xima", price: 80 },
      { id: "amendoim-extra", label: "Topping de amendoim torrado", price: 25 }
    ]
  },
  {
    id: "prego-no-pao",
    category: "lanches",
    name: "Prego Especial no Pão",
    price: 350,
    serving: "1 pessoa",
    prepTime: "12 min",
    image: "assets/prego-no-pao.jpg",
    tags: ["popular"],
    description:
      "Bife do lombo marinado em alho grelhado no ponto, queijo derretido, cebola caramelizada, alface, tomate e maionese de piri-piri em pão crocante.",
    hasSpice: true,
    sides: ["Com batata frita caseira", "Só o prego no pão"],
    extras: [
      { id: "ovo", label: "Ovo estrelado", price: 45 },
      { id: "queijo", label: "Queijo extra", price: 50 },
      { id: "piri-extra", label: "Potinho de piri-piri da casa", price: 30 }
    ]
  },
  {
    id: "chamussas-badjias",
    category: "lanches",
    name: "Tabuleiro de Chamussas & Badjias",
    price: 320,
    serving: "10 unidades",
    prepTime: "12 min",
    image: "assets/chamussas-petiscos.jpg",
    tags: ["spicy", "traditional"],
    description:
      "5 chamussas douradas bem recheadas e 5 badjias fofas de feijão-nhemba, servidas com molho piri-piri da casa e limão.",
    hasSpice: true,
    sides: ["Mistas (carne + legumes)", "Só carne de vaca", "Só frango", "Vegetariano (legumes)"],
    extras: [
      { id: "piri-extra", label: "Potinho extra de piri-piri", price: 30 },
      { id: "chamussas-3", label: "+3 chamussas adicionais", price: 110 }
    ]
  },
  {
    id: "sumos-naturais",
    category: "bebidas",
    name: "Sumo Natural Fresco (350 ml)",
    price: 180,
    serving: "1 garrafa",
    prepTime: "5 min",
    image: "assets/sumos-naturais.jpg",
    tags: ["fresh"],
    description:
      "Espremido diariamente sem conservantes. Escolha entre sumo de caju, manga doce da época ou maracujá com hortelã.",
    hasSpice: false,
    sides: ["Sumo de Caju", "Sumo de Manga", "Sumo de Maracujá"],
    extras: [{ id: "garrafa-extra", label: "Garrafa familiar de 1 Litro", price: 250 }]
  },
  {
    id: "bolo-polana",
    category: "bebidas",
    name: "Fatia de Bolo Polana",
    price: 240,
    serving: "1 fatia",
    prepTime: "Pronto",
    image: "assets/bolo-polana.jpg",
    tags: ["traditional"],
    description:
      "Clássico da doçaria de Maputo: bolo húmido de castanha de caju torrada, batata fina e raspa perfumada de citrinos.",
    hasSpice: false,
    sides: [],
    extras: [{ id: "castanha-extra", label: "Castanha de caju torrada extra", price: 80 }]
  }
];

const SPOTLIGHT_MODES = {
  brasa: {
    dishId: "frango-cafreal",
    bgWord: "CAFREAL",
    accent: "#d40424",
    icon: "fire-bold",
    label: "Na Brasa",
    tags: ["Carvão natural", "Piri-piri da casa", "20 min"]
  },
  marisco: {
    dishId: "caril-camarao",
    bgWord: "CAMARÃO",
    accent: "#1b49d4",
    icon: "sparkles-bold",
    label: "Marisco Fresco",
    tags: ["Leite de coco", "Mercado do Peixe", "25 min"]
  },
  matapa: {
    dishId: "matapa-xima",
    bgWord: "MATAPA",
    accent: "#0e6e46",
    icon: "leaf-bold",
    label: "Tradição da Terra",
    tags: ["Amendoim moído", "Xima cremosa", "15 min"]
  },
  petiscos: {
    dishId: "chamussas-badjias",
    bgWord: "PETISCOS",
    accent: "#1c130e",
    icon: "bolt-bold",
    label: "Para Partilhar",
    tags: ["10 unidades", "Bem crocantes", "12 min"]
  }
};

const FAMILY_COMBO = {
  id: "caixa-familiar-baia",
  name: "Caixa Familiar da Baía (4 pessoas)",
  price: 1650,
  image: "assets/hero-feast.jpg",
  selectedSide: "1 Frango à Cafreal + Matapa + 2 Arroz + Batata + 6 Chamussas",
  selectedSpice: "Da Casa",
  extras: [],
  notes: ""
};

/* ============================================================
   Estado
   ============================================================ */
const state = {
  activeCategory: "all",
  activeTag: "all",
  pendingCategory: "all",
  pendingTag: "all",
  searchQuery: "",
  deliveryMode: "entrega",
  spotlightMode: "brasa",
  cart: loadCart(),
  currentModalDish: null,
  modalQty: 1
};

/* ============================================================
   Helpers
   ============================================================ */
function formatMT(val) {
  return `${(Number(val) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ${CONFIG.currency}`;
}

function normalizeText(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function buildWhatsappUrl(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function getCategoryLabel(catId) {
  return CATEGORIES.find((c) => c.id === catId)?.label || catId;
}

function getBadgeInfo(tag) {
  const map = {
    popular: { label: "Top", icon: "star-bold", cls: "badge-popular" },
    spicy: { label: "Picante", icon: "fire-bold", cls: "badge-spicy" },
    traditional: { label: "Clássico", icon: "crown-star-bold", cls: "badge-traditional" },
    fresh: { label: "Fresco", icon: "leaf-bold", cls: "badge-fresh" }
  };
  return map[tag] || null;
}

function loadCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CONFIG.storageKey) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(state.cart));
  } catch {}
}

function getSelectedZone() {
  const select = document.getElementById("deliveryZone");
  const id = select ? select.value : CONFIG.deliveryZones[0].id;
  return CONFIG.deliveryZones.find((z) => z.id === id) || CONFIG.deliveryZones[0];
}

function computeTotals() {
  const subtotal = state.cart.reduce((s, item) => s + item.unitPrice * item.qty, 0);
  const totalQty = state.cart.reduce((s, item) => s + item.qty, 0);
  const zone = getSelectedZone();
  const deliveryFee = state.deliveryMode === "entrega" && totalQty > 0 ? zone.fee : 0;
  return { subtotal, totalQty, deliveryFee, grandTotal: subtotal + deliveryFee, zone };
}

function showToast(msg, type = "default") {
  const region = document.getElementById("toastRegion");
  if (!region) return;
  const el = document.createElement("div");
  el.className = `toast${type === "wa" ? " wa" : ""}`;
  el.innerHTML = `${solarIcon(type === "wa" ? "chat-round-call-bold" : "check-circle-bold")}<span>${msg}</span>`;
  region.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(8px)";
    el.style.transition = "all 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 2400);
}

/* ============================================================
   Preloader & Scroll Animations
   ============================================================ */
function initPreloader() {
  const preloader = document.getElementById("preloader");
  const bar = document.getElementById("preloaderProgress");
  if (!preloader) {
    document.body.classList.add("loaded");
    return;
  }
  requestAnimationFrame(() => {
    if (bar) bar.style.width = "100%";
  });
  setTimeout(() => {
    preloader.classList.add("done");
    document.body.classList.add("loaded");
  }, 550);
  setTimeout(() => preloader.remove(), 1400);
}

function initScrollRevealAndChapters() {
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));

    // Chapter rail active state
    const dots = document.querySelectorAll(".chapter-dot");
    const sections = Array.from(dots)
      .map((d) => document.getElementById(d.dataset.section))
      .filter(Boolean);

    const chapterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            dots.forEach((d) => d.classList.toggle("active", d.dataset.section === id));
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );
    sections.forEach((sec) => chapterObs.observe(sec));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }
}

/* ============================================================
   Horário ao vivo de Maputo (UTC+2)
   ============================================================ */
function updateOpenStatus() {
  let hour = 12;
  try {
    hour = parseInt(
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Maputo",
        hour: "2-digit",
        hour12: false
      }).format(new Date()),
      10
    );
  } catch {
    hour = new Date().getHours();
  }

  const isOpen = hour >= CONFIG.openHour && hour < CONFIG.closeHour;
  const heroStatus = document.getElementById("heroOpenStatus");
  const liveBox = document.getElementById("liveStatusBox");
  const liveText = document.getElementById("statusText");

  if (heroStatus) {
    heroStatus.classList.toggle("closed", !isOpen);
    heroStatus.textContent = isOpen
      ? `Aberto agora · até às ${CONFIG.closeHour}h00`
      : `Fechado · reabre às ${CONFIG.openHour}h00`;
  }
  if (liveBox && liveText) {
    liveBox.classList.toggle("closed", !isOpen);
    liveText.textContent = isOpen
      ? `Aberto agora em Maputo`
      : `Reabre às ${CONFIG.openHour}h00`;
  }
}

/* ============================================================
   Palco de Sabores (Don Molinico + MODE.)
   ============================================================ */
function renderSpotlight(modeKey, animate = true) {
  const mode = SPOTLIGHT_MODES[modeKey];
  if (!mode) return;
  const dish = MENU_ITEMS.find((d) => d.id === mode.dishId);
  if (!dish) return;

  state.spotlightMode = modeKey;
  document.documentElement.style.setProperty("--mode-accent", mode.accent);

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    const active = btn.dataset.mode === modeKey;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  const card = document.getElementById("spotlightCard");
  const bgWord = document.getElementById("spotlightBgWord");

  const applyContent = () => {
    bgWord.textContent = mode.bgWord;
    document.getElementById("spotlightImg").src = dish.image;
    document.getElementById("spotlightImg").alt = dish.name;
    document.getElementById("spotlightTitle").textContent = dish.name.replace(/\s*\(.*\)/, "");
    document.getElementById("spotlightDesc").textContent = dish.description;
    document.getElementById("spotlightServing").textContent = dish.serving;
    document.getElementById("spotlightPrep").textContent = dish.prepTime;
    document.getElementById("spotlightPrice").textContent = formatMT(dish.price);
    if (card) card.classList.remove("switching");
  };

  if (animate) {
    if (card) card.classList.add("switching");
    setTimeout(applyContent, 220);
  } else {
    applyContent();
  }
}

/* ============================================================
   Catálogo & Filtros
   ============================================================ */
function renderZones() {
  const tbody = document.getElementById("zonesTableBody");
  const select = document.getElementById("deliveryZone");

  if (tbody) {
    tbody.innerHTML = CONFIG.deliveryZones
      .map(
        (z) => `<tr><td>${z.name}</td><td>${z.eta}</td><td class="num">${
          z.fee > 0 ? formatMT(z.fee) : "A confirmar"
        }</td></tr>`
      )
      .join("");
  }
  if (select) {
    select.innerHTML = CONFIG.deliveryZones
      .map((z) => `<option value="${z.id}">${z.name} ${z.fee > 0 ? `(+${formatMT(z.fee)})` : "(a confirmar)"}</option>`)
      .join("");
  }
}

function wireStaticLinks() {
  document.getElementById("displayPhone").textContent = CONFIG.displayPhone;
  document.getElementById("currentYear").textContent = String(new Date().getFullYear());

  const generalUrl = buildWhatsappUrl(
    `Olá *${CONFIG.brandName}*! Gostaria de consultar o cardápio e fazer um pedido.`
  );
  const cateringUrl = buildWhatsappUrl(
    `Olá *${CONFIG.brandName}*! Gostaria de pedir um orçamento para evento / almoço de empresa.`
  );

  document.querySelectorAll(".js-general-whatsapp").forEach((a) => (a.href = generalUrl));
  document.querySelectorAll(".js-catering-whatsapp").forEach((a) => (a.href = cateringUrl));
}

const TAG_LABELS = {
  all: "Todos",
  popular: "Mais pedidos",
  spicy: "Com piri-piri",
  traditional: "Tradicionais",
  fresh: "Fresco do dia"
};

function getFilteredDishes(cat = state.activeCategory, tag = state.activeTag, queryStr = state.searchQuery) {
  const q = normalizeText(String(queryStr || "").trim());
  return MENU_ITEMS.filter((d) => {
    if (cat !== "all" && d.category !== cat) return false;
    if (tag !== "all" && !d.tags.includes(tag)) return false;
    if (q) {
      const hay = normalizeText(`${d.name} ${d.description} ${getCategoryLabel(d.category)}`);
      return hay.includes(q);
    }
    return true;
  });
}

function renderFilterModalOptions() {
  const catWrap = document.getElementById("modalCategoryTabs");
  if (catWrap) {
    catWrap.innerHTML = CATEGORIES.map((cat) => {
      const count =
        cat.id === "all" ? MENU_ITEMS.length : MENU_ITEMS.filter((i) => i.category === cat.id).length;
      const active = state.pendingCategory === cat.id;
      return `
        <button type="button" role="radio" aria-checked="${active}" class="modal-chip${active ? " active" : ""}" data-category="${cat.id}">
          ${cat.label} <span class="chip-count">${count}</span>
        </button>
      `;
    }).join("");
  }

  document.querySelectorAll("#modalTagFilters .modal-chip").forEach((chip) => {
    const active = chip.dataset.tag === state.pendingTag;
    chip.classList.toggle("active", active);
    chip.setAttribute("aria-checked", String(active));
  });

  const matchingCount = getFilteredDishes(state.pendingCategory, state.pendingTag, state.searchQuery).length;
  const applyText = document.getElementById("applyFilterBtnText");
  if (applyText) {
    applyText.textContent = matchingCount === 1 ? "Ver 1 prato" : `Ver ${matchingCount} pratos`;
  }
}

function updateFilterUI() {
  const parts = [];
  if (state.activeCategory !== "all") parts.push(getCategoryLabel(state.activeCategory));
  if (state.activeTag !== "all") parts.push(TAG_LABELS[state.activeTag] || state.activeTag);

  const badge = document.getElementById("activeFilterCount");
  const summary = document.getElementById("activeFilterSummary");
  const summaryText = document.getElementById("activeFilterText");

  if (badge) {
    badge.hidden = parts.length === 0;
    badge.textContent = String(parts.length);
  }
  if (summary && summaryText) {
    summary.hidden = parts.length === 0;
    summaryText.textContent = `Filtro activo: ${parts.join(" · ")}`;
  }
}

function openFilterModal() {
  state.pendingCategory = state.activeCategory;
  state.pendingTag = state.activeTag;
  renderFilterModalOptions();
  document.getElementById("filterModalBackdrop").hidden = false;
  document.body.classList.add("no-scroll");
}

function closeFilterModal() {
  document.getElementById("filterModalBackdrop").hidden = true;
  if (
    document.getElementById("dishModalBackdrop").hidden &&
    document.getElementById("cartDrawerBackdrop").hidden
  ) {
    document.body.classList.remove("no-scroll");
  }
}

function renderMenuGrid() {
  const grid = document.getElementById("menuGrid");
  const empty = document.getElementById("menuEmpty");
  const filtered = getFilteredDishes();

  if (filtered.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = filtered
    .map((dish, idx) => {
      const badges = dish.tags
        .slice(0, 2)
        .map(getBadgeInfo)
        .filter(Boolean)
        .map((b) => `<span class="badge ${b.cls}">${solarIcon(b.icon)}${b.label}</span>`)
        .join("");

      return `
        <article class="dish-row" style="animation-delay:${Math.min(idx * 45, 270)}ms">
          <div class="dish-thumb js-open-dish" data-dish-id="${dish.id}" role="button" tabindex="0" aria-label="Personalizar ${dish.name}">
            <img src="${dish.image}" alt="${dish.name}" />
          </div>

          <div class="dish-content">
            <div class="dish-meta-row">
              <span class="dish-cat-label">${getCategoryLabel(dish.category)} · ${dish.prepTime} · ${dish.serving}</span>
              <div class="dish-inline-badges">${badges}</div>
            </div>
            <h3 class="dish-title js-open-dish" data-dish-id="${dish.id}">${dish.name}</h3>
            <p class="dish-desc">${dish.description}</p>
          </div>

          <div class="dish-side">
            <div class="dish-btns">
              <button type="button" class="btn-card-add js-open-dish" data-dish-id="${dish.id}">
                ${solarIcon("add-circle-bold")} Pedir
              </button>
              <button type="button" class="icon-wa-round js-quick-wa" data-dish-id="${dish.id}" aria-label="Pedir ${dish.name} no WhatsApp" title="WhatsApp directo">
                ${solarIcon("chat-round-call-bold")}
              </button>
            </div>
            <div class="dish-price-mark">
              <strong>${formatMT(dish.price)}</strong>
              <span class="price-underline" aria-hidden="true"></span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ============================================================
   Drawer de Personalização
   ============================================================ */
function openDishModal(dishId) {
  const dish = MENU_ITEMS.find((d) => d.id === dishId);
  if (!dish) return;
  state.currentModalDish = dish;
  state.modalQty = 1;

  document.getElementById("modalDishImage").src = dish.image;
  document.getElementById("modalDishImage").alt = dish.name;
  document.getElementById("modalDishTitle").textContent = dish.name;
  document.getElementById("modalBasePrice").textContent = formatMT(dish.price);
  document.getElementById("modalMetaLine").textContent = `${getCategoryLabel(dish.category)} · ${dish.prepTime}`;
  document.getElementById("modalDishDescription").textContent = dish.description;
  document.getElementById("modalSpecCat").textContent = getCategoryLabel(dish.category);
  document.getElementById("modalSpecServing").textContent = dish.serving;
  document.getElementById("modalSpecPrep").textContent = dish.prepTime;
  document.getElementById("dishNotesInput").value = "";
  document.getElementById("modalQtyValue").textContent = "1";

  document.getElementById("modalDishBadges").innerHTML = dish.tags
    .map(getBadgeInfo)
    .filter(Boolean)
    .map((b) => `<span class="badge ${b.cls}">${solarIcon(b.icon)}${b.label}</span>`)
    .join("");

  const sidesFs = document.getElementById("sidesFieldset");
  const sidesList = document.getElementById("sidesList");
  if (dish.sides?.length) {
    sidesFs.hidden = false;
    sidesList.innerHTML = dish.sides
      .map(
        (s, i) => `
        <label class="opt-card">
          <span class="opt-card-left">
            <input type="radio" name="dishSide" value="${s}" ${i === 0 ? "checked" : ""} />
            <span>${s}</span>
          </span>
          <span class="opt-price">Incluído</span>
        </label>`
      )
      .join("");
  } else {
    sidesFs.hidden = true;
    sidesList.innerHTML = "";
  }

  const spiceFs = document.getElementById("spiceFieldset");
  const spiceList = document.getElementById("spiceList");
  if (dish.hasSpice) {
    spiceFs.hidden = false;
    const def = dish.tags.includes("spicy") ? "medio" : "suave";
    spiceList.innerHTML = SPICE_LEVELS.map(
      (s) => `
      <label class="spice-pill">
        <input type="radio" name="dishSpice" value="${s.label}" ${s.id === def ? "checked" : ""} />
        <span>${s.label}</span>
      </label>`
    ).join("");
  } else {
    spiceFs.hidden = true;
    spiceList.innerHTML = "";
  }

  const extrasFs = document.getElementById("extrasFieldset");
  const extrasList = document.getElementById("extrasList");
  if (dish.extras?.length) {
    extrasFs.hidden = false;
    extrasList.innerHTML = dish.extras
      .map(
        (ex) => `
        <label class="opt-card">
          <span class="opt-card-left">
            <input type="checkbox" name="dishExtra" value="${ex.id}" data-label="${ex.label}" data-price="${ex.price}" />
            <span>${ex.label}</span>
          </span>
          <span class="opt-price">+${formatMT(ex.price)}</span>
        </label>`
      )
      .join("");
  } else {
    extrasFs.hidden = true;
    extrasList.innerHTML = "";
  }

  updateModalTotal();
  document.getElementById("dishModalBackdrop").hidden = false;
  document.body.classList.add("no-scroll");
}

function closeDishModal() {
  document.getElementById("dishModalBackdrop").hidden = true;
  state.currentModalDish = null;
  if (document.getElementById("cartDrawerBackdrop").hidden) {
    document.body.classList.remove("no-scroll");
  }
}

function getModalSelection() {
  const dish = state.currentModalDish;
  if (!dish) return null;
  const side = document.querySelector('input[name="dishSide"]:checked');
  const spice = document.querySelector('input[name="dishSpice"]:checked');
  const extras = Array.from(document.querySelectorAll('input[name="dishExtra"]:checked')).map((el) => ({
    id: el.value,
    label: el.dataset.label,
    price: Number(el.dataset.price) || 0
  }));
  const unitPrice = dish.price + extras.reduce((s, e) => s + e.price, 0);
  return {
    id: dish.id,
    name: dish.name,
    image: dish.image,
    basePrice: dish.price,
    unitPrice,
    qty: state.modalQty,
    selectedSide: side ? side.value : "",
    selectedSpice: spice ? spice.value : "",
    extras,
    notes: document.getElementById("dishNotesInput").value.trim()
  };
}

function updateModalTotal() {
  const sel = getModalSelection();
  if (!sel) return;
  document.getElementById("modalTotalPrice").textContent = formatMT(sel.unitPrice * sel.qty);
}

/* ============================================================
   Carrinho & WhatsApp
   ============================================================ */
function cartKey(item) {
  const ex = (item.extras || []).map((e) => e.id).sort().join(",");
  return [item.id, item.selectedSide || "", item.selectedSpice || "", ex, item.notes || ""].join("|");
}

function bounceCartPill() {
  const pill = document.getElementById("openCartBtn");
  if (!pill) return;
  pill.classList.remove("bump");
  void pill.offsetWidth;
  pill.classList.add("bump");
}

function addToCart(item) {
  const key = cartKey(item);
  const existing = state.cart.find((c) => c.key === key);
  if (existing) existing.qty += item.qty;
  else state.cart.push({ ...item, key });
  saveCart();
  renderCart();
  bounceCartPill();
  showToast(`${item.qty}× ${item.name} adicionado`);
}

function updateCartQty(key, delta) {
  const idx = state.cart.findIndex((c) => c.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveCart();
  renderCart();
}

function removeCartItem(key) {
  state.cart = state.cart.filter((c) => c.key !== key);
  saveCart();
  renderCart();
}

function renderCart() {
  const { subtotal, totalQty, deliveryFee, grandTotal, zone } = computeTotals();

  document.getElementById("headerCartCount").textContent = String(totalQty);
  document.getElementById("mobileCartCount").textContent = String(totalQty);
  document.getElementById("mobileCartTotal").textContent = formatMT(grandTotal);
  document.getElementById("mobileCartBar").hidden = totalQty === 0;
  document.body.classList.toggle("has-mobile-cart", totalQty > 0);

  const empty = document.getElementById("cartEmptyState");
  const filled = document.getElementById("cartFilledContent");
  const footer = document.getElementById("cartDrawerFooter");
  const list = document.getElementById("cartItemsList");

  if (totalQty === 0) {
    empty.hidden = false;
    filled.hidden = true;
    footer.hidden = true;
    list.innerHTML = "";
    return;
  }

  empty.hidden = true;
  filled.hidden = false;
  footer.hidden = false;

  list.innerHTML = state.cart
    .map((item) => {
      const details = [];
      if (item.selectedSide) details.push(item.selectedSide);
      if (item.selectedSpice) details.push(`Piri-piri: ${item.selectedSpice}`);
      if (item.extras?.length) details.push(`Extras: ${item.extras.map((e) => e.label).join(", ")}`);
      if (item.notes) details.push(`Obs.: ${item.notes}`);
      return `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <strong>${item.name}</strong>
              <button type="button" class="cart-rem js-remove-item" data-key="${item.key}" aria-label="Remover">${solarIcon("close-circle-bold")}</button>
            </div>
            ${details.length ? `<p class="cart-item-opts">${details.join(" · ")}</p>` : ""}
            <div class="cart-item-bottom">
              <div class="mini-stepper">
                <button type="button" class="js-qty-dec" data-key="${item.key}" aria-label="Diminuir">−</button>
                <span>${item.qty}</span>
                <button type="button" class="js-qty-inc" data-key="${item.key}" aria-label="Aumentar">+</button>
              </div>
              <strong class="cart-item-price">${formatMT(item.unitPrice * item.qty)}</strong>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  document.getElementById("cartSubtotalValue").textContent = formatMT(subtotal);
  document.getElementById("deliveryFeeRow").hidden = state.deliveryMode !== "entrega";
  document.getElementById("cartDeliveryFeeValue").textContent = zone.fee > 0 ? formatMT(deliveryFee) : "A confirmar";
  document.getElementById("cartGrandTotalValue").textContent =
    state.deliveryMode === "entrega" && zone.fee === 0
      ? `${formatMT(subtotal)} + taxa`
      : formatMT(grandTotal);

  updatePreview();
}

function buildOrderMessage() {
  const { subtotal, deliveryFee, grandTotal, zone } = computeTotals();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("deliveryAddress").value.trim();
  const pickupTime = document.getElementById("pickupTime").value;
  const payment = document.getElementById("paymentMethod").value;
  const changeFor = document.getElementById("cashChangeFor").value.trim();
  const generalNote = document.getElementById("orderGeneralNote").value.trim();

  const lines = [`*NOVO PEDIDO — ${CONFIG.brandName.toUpperCase()}*`, "", "*Itens:*"];
  state.cart.forEach((item, idx) => {
    lines.push(`${idx + 1}. *${item.qty}x ${item.name}* — ${formatMT(item.unitPrice * item.qty)}`);
    if (item.selectedSide) lines.push(`   • Acomp.: ${item.selectedSide}`);
    if (item.selectedSpice) lines.push(`   • Piri-piri: ${item.selectedSpice}`);
    if (item.extras?.length) lines.push(`   • Extras: ${item.extras.map((e) => e.label).join(", ")}`);
    if (item.notes) lines.push(`   • Obs.: ${item.notes}`);
  });

  lines.push("", `Subtotal: ${formatMT(subtotal)}`);
  if (state.deliveryMode === "entrega") {
    lines.push(`Taxa de entrega (${zone.name}): ${zone.fee > 0 ? formatMT(deliveryFee) : "A confirmar"}`);
    lines.push(`*Total estimado: ${zone.fee > 0 ? formatMT(grandTotal) : `${formatMT(subtotal)} + taxa`}*`);
  } else {
    lines.push("Modalidade: Levantamento ao balcão (sem taxa)");
    lines.push(`*Total: ${formatMT(subtotal)}*`);
  }

  lines.push("", "*Dados do Cliente:*", `• Nome: ${name || "[Por indicar]"}`);
  if (phone) lines.push(`• Contacto: ${phone}`);
  if (state.deliveryMode === "entrega") {
    lines.push(`• Bairro: ${zone.name}`, `• Endereço/Ref.: ${address || "[Por indicar]"}`);
  } else {
    lines.push(`• Levantamento: ${pickupTime}`, `• Balcão: ${CONFIG.address}`);
  }
  lines.push(`• Pagamento: ${payment}${payment === "Dinheiro" && changeFor ? ` (troco para ${changeFor})` : ""}`);
  if (generalNote) lines.push(`• Nota geral: ${generalNote}`);
  lines.push("", "Obrigado! Aguardo confirmação do tempo de preparo.");
  return lines.join("\n");
}

function updatePreview() {
  const pre = document.getElementById("waMessagePreview");
  if (pre && state.cart.length > 0) pre.textContent = buildOrderMessage();
}

function sendSingleWa(dish, sel = null) {
  const lines = [`Olá *${CONFIG.brandName}*! Gostaria de encomendar:`];
  if (sel) {
    lines.push(`• *${sel.qty}x ${sel.name}* — ${formatMT(sel.unitPrice * sel.qty)}`);
    if (sel.selectedSide) lines.push(`  Acompanhamento: ${sel.selectedSide}`);
    if (sel.selectedSpice) lines.push(`  Piri-piri: ${sel.selectedSpice}`);
    if (sel.extras?.length) lines.push(`  Extras: ${sel.extras.map((e) => e.label).join(", ")}`);
    if (sel.notes) lines.push(`  Obs.: ${sel.notes}`);
  } else {
    lines.push(`• *1x ${dish.name}* — ${formatMT(dish.price)}`);
  }
  lines.push("", "Podem confirmar disponibilidade e tempo de preparo? Obrigado!");
  window.open(buildWhatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  showToast("A abrir WhatsApp…", "wa");
}

function submitCartWa() {
  const err = document.getElementById("checkoutError");
  const name = document.getElementById("customerName");
  const addr = document.getElementById("deliveryAddress");
  if (state.cart.length === 0) return;

  if (!name.value.trim()) {
    err.textContent = "Por favor, indique o seu nome.";
    err.hidden = false;
    name.focus();
    return;
  }
  if (state.deliveryMode === "entrega" && !addr.value.trim()) {
    err.textContent = "Indique o endereço ou ponto de referência.";
    err.hidden = false;
    addr.focus();
    return;
  }
  err.hidden = true;
  window.open(buildWhatsappUrl(buildOrderMessage()), "_blank", "noopener,noreferrer");
  showToast("Pedido pronto no WhatsApp!", "wa");
}

function openCartDrawer() {
  renderCart();
  document.getElementById("cartDrawerBackdrop").hidden = false;
  document.body.classList.add("no-scroll");
}

function closeCartDrawer() {
  document.getElementById("cartDrawerBackdrop").hidden = true;
  if (document.getElementById("dishModalBackdrop").hidden) {
    document.body.classList.remove("no-scroll");
  }
}

/* ============================================================
   Eventos
   ============================================================ */
function bindEvents() {
  // Scroll progress, header crest collapse & floating WhatsApp
  const header = document.getElementById("siteHeader");
  const fab = document.getElementById("floatingWaBtn");
  const prog = document.getElementById("scrollProgress");
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 90);
    if (fab) fab.classList.toggle("visible", y > 420);
    if (prog) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const mobileDrawer = document.getElementById("mobileDrawer");
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    mobileDrawer.hidden = false;
    document.body.classList.add("no-scroll");
  });
  const closeMobile = () => {
    mobileDrawer.hidden = true;
    document.body.classList.remove("no-scroll");
  };
  document.getElementById("closeMobileMenuBtn").addEventListener("click", closeMobile);
  mobileDrawer.addEventListener("click", (e) => {
    if (e.target === mobileDrawer || e.target.closest(".mobile-nav-links a")) closeMobile();
  });

  // Spotlight Mode Switcher
  document.getElementById("modeSwitcher").addEventListener("click", (e) => {
    const btn = e.target.closest(".mode-btn");
    if (!btn || btn.dataset.mode === state.spotlightMode) return;
    renderSpotlight(btn.dataset.mode, true);
  });
  document.getElementById("spotlightAddBtn").addEventListener("click", () => {
    openDishModal(SPOTLIGHT_MODES[state.spotlightMode].dishId);
  });
  document.getElementById("spotlightWaBtn").addEventListener("click", () => {
    const dish = MENU_ITEMS.find((d) => d.id === SPOTLIGHT_MODES[state.spotlightMode].dishId);
    if (dish) sendSingleWa(dish);
  });

  // Story Carousel (Càphê 50/50 split)
  document.querySelector(".story-controls").addEventListener("click", (e) => {
    const tab = e.target.closest(".story-tab");
    if (!tab) return;
    const idx = tab.dataset.slide;
    document.querySelectorAll(".story-tab").forEach((t) => {
      const a = t === tab;
      t.classList.toggle("active", a);
      t.setAttribute("aria-selected", String(a));
    });
    document.querySelectorAll(".story-slide").forEach((s) => s.classList.toggle("active", s.dataset.slide === idx));
  });

  // Filter modal toast & search
  const resetAllFilters = () => {
    state.activeCategory = "all";
    state.activeTag = "all";
    state.pendingCategory = "all";
    state.pendingTag = "all";
    state.searchQuery = "";
    document.getElementById("menuSearch").value = "";
    updateFilterUI();
    renderFilterModalOptions();
    renderMenuGrid();
  };

  document.getElementById("openFilterModalBtn").addEventListener("click", openFilterModal);
  document.getElementById("closeFilterModalBtn").addEventListener("click", closeFilterModal);
  document.getElementById("filterModalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "filterModalBackdrop") closeFilterModal();
  });
  document.getElementById("modalCategoryTabs").addEventListener("click", (e) => {
    const chip = e.target.closest(".modal-chip");
    if (!chip) return;
    state.pendingCategory = chip.dataset.category;
    renderFilterModalOptions();
  });
  document.getElementById("modalTagFilters").addEventListener("click", (e) => {
    const chip = e.target.closest(".modal-chip");
    if (!chip) return;
    state.pendingTag = chip.dataset.tag;
    renderFilterModalOptions();
  });
  document.getElementById("resetModalFiltersBtn").addEventListener("click", () => {
    state.pendingCategory = "all";
    state.pendingTag = "all";
    renderFilterModalOptions();
  });
  document.getElementById("applyModalFiltersBtn").addEventListener("click", () => {
    state.activeCategory = state.pendingCategory;
    state.activeTag = state.pendingTag;
    updateFilterUI();
    renderMenuGrid();
    closeFilterModal();
  });
  document.getElementById("clearActiveFiltersBtn").addEventListener("click", resetAllFilters);
  document.getElementById("menuSearch").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderMenuGrid();
  });
  document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);

  // Menu cards
  const grid = document.getElementById("menuGrid");
  grid.addEventListener("click", (e) => {
    const wa = e.target.closest(".js-quick-wa");
    if (wa) {
      const dish = MENU_ITEMS.find((d) => d.id === wa.dataset.dishId);
      if (dish) sendSingleWa(dish);
      return;
    }
    const open = e.target.closest(".js-open-dish");
    if (open) openDishModal(open.dataset.dishId);
  });
  grid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const open = e.target.closest(".dish-thumb.js-open-dish");
      if (open) {
        e.preventDefault();
        openDishModal(open.dataset.dishId);
      }
    }
  });

  // Combo familiar
  document.getElementById("addFamilyComboBtn").addEventListener("click", () => {
    addToCart({
      id: FAMILY_COMBO.id,
      name: FAMILY_COMBO.name,
      image: FAMILY_COMBO.image,
      basePrice: FAMILY_COMBO.price,
      unitPrice: FAMILY_COMBO.price,
      qty: 1,
      selectedSide: FAMILY_COMBO.selectedSide,
      selectedSpice: FAMILY_COMBO.selectedSpice,
      extras: [],
      notes: ""
    });
  });
  document.getElementById("directFamilyComboWaBtn").addEventListener("click", () => {
    sendSingleWa(FAMILY_COMBO, {
      qty: 1,
      name: FAMILY_COMBO.name,
      unitPrice: FAMILY_COMBO.price,
      selectedSide: FAMILY_COMBO.selectedSide,
      selectedSpice: FAMILY_COMBO.selectedSpice,
      extras: [],
      notes: ""
    });
  });

  // Dish customization drawer
  document.getElementById("closeDishModalBtn").addEventListener("click", closeDishModal);
  document.getElementById("dishModalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "dishModalBackdrop") closeDishModal();
  });
  document.getElementById("dishOptionsForm").addEventListener("change", updateModalTotal);
  document.getElementById("modalQtyMinus").addEventListener("click", () => {
    if (state.modalQty > 1) {
      state.modalQty -= 1;
      document.getElementById("modalQtyValue").textContent = String(state.modalQty);
      updateModalTotal();
    }
  });
  document.getElementById("modalQtyPlus").addEventListener("click", () => {
    if (state.modalQty < 25) {
      state.modalQty += 1;
      document.getElementById("modalQtyValue").textContent = String(state.modalQty);
      updateModalTotal();
    }
  });
  document.getElementById("modalAddToCartBtn").addEventListener("click", () => {
    const sel = getModalSelection();
    if (!sel) return;
    addToCart(sel);
    closeDishModal();
  });
  document.getElementById("modalDirectWaBtn").addEventListener("click", () => {
    const sel = getModalSelection();
    if (sel && state.currentModalDish) sendSingleWa(state.currentModalDish, sel);
  });

  // Cart drawer
  document.getElementById("openCartBtn").addEventListener("click", openCartDrawer);
  document.getElementById("openCartFromSteps").addEventListener("click", openCartDrawer);
  document.getElementById("mobileOpenCartBtn").addEventListener("click", openCartDrawer);
  document.getElementById("closeCartBtn").addEventListener("click", closeCartDrawer);
  document.getElementById("cartDrawerBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "cartDrawerBackdrop") closeCartDrawer();
  });
  document.getElementById("browseMenuFromEmptyBtn").addEventListener("click", () => {
    closeCartDrawer();
    document.getElementById("cardapio").scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("clearCartBtn").addEventListener("click", () => {
    state.cart = [];
    saveCart();
    renderCart();
    showToast("Pedido limpo");
  });
  document.getElementById("cartItemsList").addEventListener("click", (e) => {
    const inc = e.target.closest(".js-qty-inc");
    if (inc) return updateCartQty(inc.dataset.key, 1);
    const dec = e.target.closest(".js-qty-dec");
    if (dec) return updateCartQty(dec.dataset.key, -1);
    const rem = e.target.closest(".js-remove-item");
    if (rem) return removeCartItem(rem.dataset.key);
  });

  // Delivery / Pickup toggle
  const dBtn = document.getElementById("modeDeliveryBtn");
  const pBtn = document.getElementById("modePickupBtn");
  const setMode = (mode) => {
    state.deliveryMode = mode;
    const isDel = mode === "entrega";
    dBtn.classList.toggle("active", isDel);
    dBtn.setAttribute("aria-checked", String(isDel));
    pBtn.classList.toggle("active", !isDel);
    pBtn.setAttribute("aria-checked", String(!isDel));
    document.getElementById("deliveryFields").hidden = !isDel;
    document.getElementById("pickupFields").hidden = isDel;
    document.getElementById("checkoutError").hidden = true;
    renderCart();
  };
  dBtn.addEventListener("click", () => setMode("entrega"));
  pBtn.addEventListener("click", () => setMode("levantamento"));

  document.getElementById("deliveryZone").addEventListener("change", renderCart);
  document.getElementById("paymentMethod").addEventListener("change", (e) => {
    document.getElementById("cashChangeField").hidden = e.target.value !== "Dinheiro";
    updatePreview();
  });
  document.getElementById("checkoutForm").addEventListener("input", () => {
    document.getElementById("checkoutError").hidden = true;
    updatePreview();
  });
  document.getElementById("sendWhatsappOrderBtn").addEventListener("click", submitCartWa);

  document.getElementById("copyMessageBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      showToast("Mensagem copiada!", "wa");
    } catch {
      showToast("Seleccione e copie o texto acima");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!document.getElementById("filterModalBackdrop").hidden) closeFilterModal();
      else if (!document.getElementById("dishModalBackdrop").hidden) closeDishModal();
      else if (!document.getElementById("cartDrawerBackdrop").hidden) closeCartDrawer();
      else if (!mobileDrawer.hidden) closeMobile();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateSolarIcons(document);
  wireStaticLinks();
  renderZones();
  updateOpenStatus();
  renderSpotlight("brasa", false);
  renderFilterModalOptions();
  updateFilterUI();
  renderMenuGrid();
  renderCart();
  bindEvents();
  initScrollRevealAndChapters();
  initPreloader();
});
