/* ============================================================
   Sabor da Baía — Takeaway Moçambicano
   Configuração central, catálogo e motor de pedidos via WhatsApp
   ============================================================ */

const CONFIG = {
  brandName: "Sabor da Baía",
  // Altere este número para o WhatsApp real do seu restaurante (código do país + número, sem espaços ou "+")
  whatsappNumber: "258840000000",
  displayPhone: "+258 84 000 0000",
  address: "Av. 24 de Julho, nº 1420 — Bairro da Polana Cimento, Maputo",
  currency: "MT",
  openHour: 11,
  closeHour: 22,
  storageKey: "sabor_da_baia_cart_v1",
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
  { id: "classicos", label: "Clássicos da Terra" },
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
      "5 chamussas douradas e bem recheadas (carne ou legumes) e 5 badjias fofas de feijão-nhemba, servidas com molho piri-piri da casa e limão.",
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
      "Espremido diariamente sem conservantes. Escolha entre o nosso refrescante sumo de caju, manga doce da época ou maracujá com hortelã.",
    hasSpice: false,
    sides: ["Sumo de Caju", "Sumo de Manga", "Sumo de Maracujá"],
    extras: [
      { id: "garrafa-extra", label: "Levar garrafa de 1 Litro (+250 MT)", price: 250 }
    ]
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
    extras: [
      { id: "castanha-extra", label: "Punhado de castanha de caju torrada", price: 80 }
    ]
  }
];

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
   Estado da aplicação
   ============================================================ */
const state = {
  activeCategory: "all",
  activeTag: "all",
  searchQuery: "",
  deliveryMode: "entrega",
  cart: loadCart(),
  currentModalDish: null,
  modalQty: 1
};

/* ============================================================
   Helpers utilitários
   ============================================================ */
function formatMT(value) {
  const num = Number(value) || 0;
  return `${num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ${CONFIG.currency}`;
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
  const found = CATEGORIES.find((c) => c.id === catId);
  return found ? found.label : catId;
}

function getBadgeInfo(tag) {
  switch (tag) {
    case "popular":
      return { label: "Mais pedido", className: "badge-popular" };
    case "spicy":
      return { label: "Picante", className: "badge-spicy" };
    case "traditional":
      return { label: "Tradicional", className: "badge-traditional" };
    case "fresh":
      return { label: "Fresco do dia", className: "badge-fresh" };
    default:
      return null;
  }
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(state.cart));
  } catch {
    // Sem acesso a localStorage
  }
}

function getSelectedZone() {
  const select = document.getElementById("deliveryZone");
  const id = select ? select.value : CONFIG.deliveryZones[0].id;
  return CONFIG.deliveryZones.find((z) => z.id === id) || CONFIG.deliveryZones[0];
}

function computeCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const zone = getSelectedZone();
  const deliveryFee = state.deliveryMode === "entrega" && totalQty > 0 ? zone.fee : 0;
  const grandTotal = subtotal + deliveryFee;
  return { subtotal, totalQty, deliveryFee, grandTotal, zone };
}

function showToast(message, variant = "default") {
  const region = document.getElementById("toastRegion");
  if (!region) return;
  const toast = document.createElement("div");
  toast.className = `toast${variant === "wa" ? " toast-wa" : ""}`;
  toast.textContent = message;
  region.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2400);
}

/* ============================================================
   Horário ao vivo de Maputo (UTC+2)
   ============================================================ */
function updateOpenStatus() {
  const box = document.getElementById("liveStatusBox");
  const text = document.getElementById("statusText");
  const heroStatus = document.getElementById("heroOpenStatus");

  let hour = 12;
  try {
    const maputoHour = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Maputo",
      hour: "2-digit",
      hour12: false
    }).format(new Date());
    hour = parseInt(maputoHour, 10);
  } catch {
    hour = new Date().getHours();
  }

  const isOpen = hour >= CONFIG.openHour && hour < CONFIG.closeHour;
  if (box && text) {
    box.classList.toggle("closed", !isOpen);
    text.textContent = isOpen
      ? `Aberto agora em Maputo · até às ${CONFIG.closeHour}h00`
      : `Fechado de momento · reabre às ${CONFIG.openHour}h00`;
  }
  if (heroStatus) {
    heroStatus.textContent = isOpen
      ? `Aberto agora · até às ${CONFIG.closeHour}h00`
      : `Abre às ${CONFIG.openHour}h00 · 11h00 – 22h00`;
  }
}

/* ============================================================
   Renderização inicial das secções estáticas/configuráveis
   ============================================================ */
function renderZones() {
  const tbody = document.getElementById("zonesTableBody");
  const select = document.getElementById("deliveryZone");

  if (tbody) {
    tbody.innerHTML = CONFIG.deliveryZones
      .map(
        (z) => `
        <tr>
          <td>${z.name}</td>
          <td>${z.eta}</td>
          <td class="num">${z.fee > 0 ? formatMT(z.fee) : "A confirmar"}</td>
        </tr>`
      )
      .join("");
  }

  if (select) {
    select.innerHTML = CONFIG.deliveryZones
      .map(
        (z) =>
          `<option value="${z.id}">${z.name} ${
            z.fee > 0 ? `(+${formatMT(z.fee)})` : "(a confirmar)"
          }</option>`
      )
      .join("");
  }
}

function wireStaticLinks() {
  const displayPhoneEl = document.getElementById("displayPhone");
  if (displayPhoneEl) displayPhoneEl.textContent = CONFIG.displayPhone;

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const generalMsg = `Olá *${CONFIG.brandName}*! Gostaria de consultar o cardápio do dia e fazer um pedido.`;
  const generalUrl = buildWhatsappUrl(generalMsg);
  document.querySelectorAll(".js-general-whatsapp").forEach((el) => {
    el.href = generalUrl;
  });

  const cateringMsg = `Olá *${CONFIG.brandName}*! Gostaria de pedir um orçamento para encomenda de evento / almoço de empresa em Maputo.`;
  const cateringUrl = buildWhatsappUrl(cateringMsg);
  document.querySelectorAll(".js-catering-whatsapp").forEach((el) => {
    el.href = cateringUrl;
  });
}

/* ============================================================
   Catálogo: categorias, filtros e grelha de pratos
   ============================================================ */
function renderCategoryTabs() {
  const container = document.getElementById("categoryTabs");
  if (!container) return;

  container.innerHTML = CATEGORIES.map((cat) => {
    const count =
      cat.id === "all"
        ? MENU_ITEMS.length
        : MENU_ITEMS.filter((item) => item.category === cat.id).length;
    const isActive = state.activeCategory === cat.id;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive}"
        class="cat-tab${isActive ? " active" : ""}"
        data-category="${cat.id}"
      >
        ${cat.label} <span class="cat-count">${count}</span>
      </button>
    `;
  }).join("");
}

function getFilteredDishes() {
  const query = normalizeText(state.searchQuery.trim());
  return MENU_ITEMS.filter((dish) => {
    if (state.activeCategory !== "all" && dish.category !== state.activeCategory) {
      return false;
    }
    if (state.activeTag !== "all" && !dish.tags.includes(state.activeTag)) {
      return false;
    }
    if (query) {
      const hay = normalizeText(`${dish.name} ${dish.description} ${getCategoryLabel(dish.category)}`);
      return hay.includes(query);
    }
    return true;
  });
}

function renderMenuGrid() {
  const grid = document.getElementById("menuGrid");
  const empty = document.getElementById("menuEmpty");
  if (!grid || !empty) return;

  const dishes = getFilteredDishes();
  if (dishes.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = dishes
    .map((dish) => {
      const badgesHtml = dish.tags
        .slice(0, 2)
        .map(getBadgeInfo)
        .filter(Boolean)
        .map((b) => `<span class="badge ${b.className}">${b.label}</span>`)
        .join("");

      return `
        <article class="dish-card" data-dish-id="${dish.id}">
          <div class="dish-media js-open-dish" data-dish-id="${dish.id}" role="button" tabindex="0" aria-label="Personalizar ${dish.name}">
            <img src="${dish.image}" alt="${dish.name}" />
            <div class="dish-badges">${badgesHtml}</div>
          </div>

          <div class="dish-body">
            <div class="dish-category-row">
              <span>${getCategoryLabel(dish.category)}</span>
              <span>${dish.prepTime}</span>
            </div>
            <h3 class="dish-title js-open-dish" data-dish-id="${dish.id}">${dish.name}</h3>
            <p class="dish-desc">${dish.description}</p>

            <div class="dish-footer">
              <div class="dish-price-wrap">
                <strong class="dish-price">${formatMT(dish.price)}</strong>
                <span class="dish-serving">${dish.serving}</span>
              </div>

              <div class="dish-actions">
                <button
                  type="button"
                  class="btn-add js-open-dish"
                  data-dish-id="${dish.id}"
                >
                  + Pedir
                </button>
                <button
                  type="button"
                  class="btn-icon-wa js-quick-wa"
                  data-dish-id="${dish.id}"
                  aria-label="Pedir ${dish.name} directamente no WhatsApp"
                  title="Pedir já no WhatsApp"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.87-9.89 9.87Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ============================================================
   Modal de personalização de prato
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
  document.getElementById("modalMetaLine").textContent = `${getCategoryLabel(dish.category)} · ${dish.serving} · ${dish.prepTime}`;
  document.getElementById("modalDishDescription").textContent = dish.description;
  document.getElementById("dishNotesInput").value = "";
  document.getElementById("modalQtyValue").textContent = "1";

  const badgesWrap = document.getElementById("modalDishBadges");
  badgesWrap.innerHTML = dish.tags
    .map(getBadgeInfo)
    .filter(Boolean)
    .map((b) => `<span class="badge ${b.className}">${b.label}</span>`)
    .join("");

  // Acompanhamentos
  const sidesFieldset = document.getElementById("sidesFieldset");
  const sidesList = document.getElementById("sidesList");
  if (dish.sides && dish.sides.length > 0) {
    sidesFieldset.hidden = false;
    sidesList.innerHTML = dish.sides
      .map(
        (side, idx) => `
        <label class="option-item">
          <span class="option-item-left">
            <input type="radio" name="dishSide" value="${side}" ${idx === 0 ? "checked" : ""} />
            <span>${side}</span>
          </span>
          <span class="option-price">Incluído</span>
        </label>`
      )
      .join("");
  } else {
    sidesFieldset.hidden = true;
    sidesList.innerHTML = "";
  }

  // Picante
  const spiceFieldset = document.getElementById("spiceFieldset");
  const spiceList = document.getElementById("spiceList");
  if (dish.hasSpice) {
    spiceFieldset.hidden = false;
    const defaultSpice = dish.tags.includes("spicy") ? "medio" : "suave";
    spiceList.innerHTML = SPICE_LEVELS.map(
      (s) => `
      <label class="spice-choice">
        <input type="radio" name="dishSpice" value="${s.label}" ${s.id === defaultSpice ? "checked" : ""} />
        <span>${s.label}</span>
      </label>`
    ).join("");
  } else {
    spiceFieldset.hidden = true;
    spiceList.innerHTML = "";
  }

  // Adicionais
  const extrasFieldset = document.getElementById("extrasFieldset");
  const extrasList = document.getElementById("extrasList");
  if (dish.extras && dish.extras.length > 0) {
    extrasFieldset.hidden = false;
    extrasList.innerHTML = dish.extras
      .map(
        (ex) => `
        <label class="option-item">
          <span class="option-item-left">
            <input type="checkbox" name="dishExtra" value="${ex.id}" data-label="${ex.label}" data-price="${ex.price}" />
            <span>${ex.label}</span>
          </span>
          <span class="option-price">+${formatMT(ex.price)}</span>
        </label>`
      )
      .join("");
  } else {
    extrasFieldset.hidden = true;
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

  const sideInput = document.querySelector('input[name="dishSide"]:checked');
  const spiceInput = document.querySelector('input[name="dishSpice"]:checked');
  const extraInputs = Array.from(document.querySelectorAll('input[name="dishExtra"]:checked'));
  const extras = extraInputs.map((el) => ({
    id: el.value,
    label: el.dataset.label,
    price: Number(el.dataset.price) || 0
  }));
  const extrasTotal = extras.reduce((sum, e) => sum + e.price, 0);
  const unitPrice = dish.price + extrasTotal;
  const notes = document.getElementById("dishNotesInput").value.trim();

  return {
    id: dish.id,
    name: dish.name,
    image: dish.image,
    basePrice: dish.price,
    unitPrice,
    qty: state.modalQty,
    selectedSide: sideInput ? sideInput.value : "",
    selectedSpice: spiceInput ? spiceInput.value : "",
    extras,
    notes
  };
}

function updateModalTotal() {
  const sel = getModalSelection();
  if (!sel) return;
  document.getElementById("modalTotalPrice").textContent = formatMT(sel.unitPrice * sel.qty);
}

/* ============================================================
   Gestão do carrinho
   ============================================================ */
function makeCartKey(item) {
  const extraIds = (item.extras || [])
    .map((e) => e.id)
    .sort()
    .join(",");
  return [item.id, item.selectedSide || "", item.selectedSpice || "", extraIds, item.notes || ""].join("|");
}

function addItemToCart(item) {
  const key = makeCartKey(item);
  const existing = state.cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += item.qty;
  } else {
    state.cart.push({ ...item, key });
  }
  saveCart();
  renderCart();
  showToast(`${item.qty}× ${item.name} adicionado ao pedido`);
}

function updateCartItemQty(key, delta) {
  const idx = state.cart.findIndex((c) => c.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveCart();
  renderCart();
}

function removeCartItem(key) {
  state.cart = state.cart.filter((c) => c.key !== key);
  saveCart();
  renderCart();
}

function clearCart() {
  state.cart = [];
  saveCart();
  renderCart();
}

function renderCart() {
  const { subtotal, totalQty, deliveryFee, grandTotal } = computeCartTotals();

  document.getElementById("headerCartCount").textContent = String(totalQty);
  document.getElementById("mobileCartCount").textContent = String(totalQty);
  document.getElementById("mobileCartTotal").textContent = formatMT(grandTotal);

  const mobileBar = document.getElementById("mobileCartBar");
  mobileBar.hidden = totalQty === 0;
  document.body.classList.toggle("has-mobile-cart", totalQty > 0);

  const emptyState = document.getElementById("cartEmptyState");
  const filledContent = document.getElementById("cartFilledContent");
  const footer = document.getElementById("cartDrawerFooter");
  const list = document.getElementById("cartItemsList");

  if (totalQty === 0) {
    emptyState.hidden = false;
    filledContent.hidden = true;
    footer.hidden = true;
    list.innerHTML = "";
    return;
  }

  emptyState.hidden = true;
  filledContent.hidden = false;
  footer.hidden = false;

  list.innerHTML = state.cart
    .map((item) => {
      const details = [];
      if (item.selectedSide) details.push(item.selectedSide);
      if (item.selectedSpice) details.push(`Picante: ${item.selectedSpice}`);
      if (item.extras && item.extras.length > 0) {
        details.push(`Extras: ${item.extras.map((e) => e.label).join(", ")}`);
      }
      if (item.notes) details.push(`Obs.: ${item.notes}`);

      return `
        <div class="cart-item" data-key="${item.key}">
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <strong>${item.name}</strong>
              <button type="button" class="cart-item-remove js-remove-item" data-key="${item.key}" aria-label="Remover ${item.name}">×</button>
            </div>
            ${details.length ? `<p class="cart-item-options">${details.join(" · ")}</p>` : ""}
            <div class="cart-item-bottom">
              <div class="mini-stepper">
                <button type="button" class="js-qty-dec" data-key="${item.key}" aria-label="Diminuir quantidade">−</button>
                <span>${item.qty}</span>
                <button type="button" class="js-qty-inc" data-key="${item.key}" aria-label="Aumentar quantidade">+</button>
              </div>
              <strong class="cart-item-price">${formatMT(item.unitPrice * item.qty)}</strong>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  document.getElementById("cartSubtotalValue").textContent = formatMT(subtotal);
  const feeRow = document.getElementById("deliveryFeeRow");
  feeRow.hidden = state.deliveryMode !== "entrega";
  const zone = getSelectedZone();
  document.getElementById("cartDeliveryFeeValue").textContent =
    zone.fee > 0 ? formatMT(deliveryFee) : "A confirmar";
  document.getElementById("cartGrandTotalValue").textContent =
    state.deliveryMode === "entrega" && zone.fee === 0
      ? `${formatMT(subtotal)} + taxa`
      : formatMT(grandTotal);

  updateWhatsappPreview();
}

/* ============================================================
   Construção da mensagem WhatsApp
   ============================================================ */
function buildOrderMessage() {
  const { subtotal, deliveryFee, grandTotal, zone } = computeCartTotals();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("deliveryAddress").value.trim();
  const pickupTime = document.getElementById("pickupTime").value;
  const payment = document.getElementById("paymentMethod").value;
  const changeFor = document.getElementById("cashChangeFor").value.trim();
  const generalNote = document.getElementById("orderGeneralNote").value.trim();

  const lines = [];
  lines.push(`*NOVO PEDIDO — ${CONFIG.brandName.toUpperCase()}*`);
  lines.push("");
  lines.push("*Itens:*");

  state.cart.forEach((item, idx) => {
    lines.push(`${idx + 1}. *${item.qty}x ${item.name}* — ${formatMT(item.unitPrice * item.qty)}`);
    if (item.selectedSide) lines.push(`   • Acomp.: ${item.selectedSide}`);
    if (item.selectedSpice) lines.push(`   • Piri-piri: ${item.selectedSpice}`);
    if (item.extras && item.extras.length > 0) {
      lines.push(`   • Extras: ${item.extras.map((e) => e.label).join(", ")}`);
    }
    if (item.notes) lines.push(`   • Obs.: ${item.notes}`);
  });

  lines.push("");
  lines.push(`Subtotal: ${formatMT(subtotal)}`);

  if (state.deliveryMode === "entrega") {
    const feeText = zone.fee > 0 ? formatMT(deliveryFee) : "A confirmar";
    lines.push(`Taxa de entrega (${zone.name}): ${feeText}`);
    lines.push(`*Total estimado: ${zone.fee > 0 ? formatMT(grandTotal) : `${formatMT(subtotal)} + taxa`}*`);
  } else {
    lines.push(`Modalidade: Levantamento ao balcão (sem taxa)`);
    lines.push(`*Total: ${formatMT(subtotal)}*`);
  }

  lines.push("");
  lines.push("*Dados do Cliente:*");
  lines.push(`• Nome: ${name || "[Por indicar]"}`);
  if (phone) lines.push(`• Contacto: ${phone}`);

  if (state.deliveryMode === "entrega") {
    lines.push(`• Entrega em: ${zone.name}`);
    lines.push(`• Endereço/Ref.: ${address || "[Por indicar]"}`);
  } else {
    lines.push(`• Levantamento: ${pickupTime}`);
    lines.push(`• Balcão: ${CONFIG.address}`);
  }

  lines.push(`• Pagamento: ${payment}${payment === "Dinheiro" && changeFor ? ` (troco para ${changeFor})` : ""}`);
  if (generalNote) lines.push(`• Nota geral: ${generalNote}`);

  lines.push("");
  lines.push("Obrigado! Aguardo confirmação do tempo de preparo.");

  return lines.join("\n");
}

function updateWhatsappPreview() {
  const preview = document.getElementById("waMessagePreview");
  if (!preview || state.cart.length === 0) return;
  preview.textContent = buildOrderMessage();
}

function sendSingleDishWhatsApp(dish, customSelection = null) {
  const lines = [`Olá *${CONFIG.brandName}*! Gostaria de encomendar:`];
  if (customSelection) {
    lines.push(`• *${customSelection.qty}x ${customSelection.name}* — ${formatMT(customSelection.unitPrice * customSelection.qty)}`);
    if (customSelection.selectedSide) lines.push(`  Acompanhamento: ${customSelection.selectedSide}`);
    if (customSelection.selectedSpice) lines.push(`  Piri-piri: ${customSelection.selectedSpice}`);
    if (customSelection.extras && customSelection.extras.length > 0) {
      lines.push(`  Extras: ${customSelection.extras.map((e) => e.label).join(", ")}`);
    }
    if (customSelection.notes) lines.push(`  Obs.: ${customSelection.notes}`);
  } else {
    lines.push(`• *1x ${dish.name}* — ${formatMT(dish.price)}`);
  }
  lines.push("");
  lines.push("Podem confirmar disponibilidade e tempo de entrega/levantamento? Obrigado!");

  const url = buildWhatsappUrl(lines.join("\n"));
  window.open(url, "_blank", "noopener,noreferrer");
  showToast("A abrir WhatsApp com o seu pedido…", "wa");
}

function submitCartToWhatsApp() {
  const errorEl = document.getElementById("checkoutError");
  const nameInput = document.getElementById("customerName");
  const addressInput = document.getElementById("deliveryAddress");

  if (state.cart.length === 0) return;

  if (!nameInput.value.trim()) {
    errorEl.textContent = "Por favor, indique o seu nome para identificarmos o pedido.";
    errorEl.hidden = false;
    nameInput.focus();
    return;
  }

  if (state.deliveryMode === "entrega" && !addressInput.value.trim()) {
    errorEl.textContent = "Indique a rua ou ponto de referência para a entrega.";
    errorEl.hidden = false;
    addressInput.focus();
    return;
  }

  errorEl.hidden = true;
  const message = buildOrderMessage();
  updateWhatsappPreview();
  const url = buildWhatsappUrl(message);
  window.open(url, "_blank", "noopener,noreferrer");
  showToast("Pedido pronto no WhatsApp!", "wa");
}

/* ============================================================
   Abertura e fecho da gaveta do carrinho
   ============================================================ */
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
   Eventos & Inicialização
   ============================================================ */
function bindEvents() {
  // Header scroll sombra e botão flutuante WhatsApp
  const header = document.getElementById("siteHeader");
  const floatingWaBtn = document.getElementById("floatingWaBtn");
  const syncScrollUI = () => {
    header.classList.toggle("scrolled", window.scrollY > 18);
    if (floatingWaBtn) {
      floatingWaBtn.classList.toggle("visible", window.scrollY > 420);
    }
  };
  window.addEventListener("scroll", syncScrollUI, { passive: true });
  syncScrollUI();

  // Menu mobile
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  mobileMenuBtn.addEventListener("click", () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
  });
  mobileNav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      mobileNav.hidden = true;
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Categorias
  document.getElementById("categoryTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-tab");
    if (!btn) return;
    state.activeCategory = btn.dataset.category;
    renderCategoryTabs();
    renderMenuGrid();
  });

  // Filtros por tag
  document.getElementById("tagFilters").addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    state.activeTag = chip.dataset.tag;
    document.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === chip));
    renderMenuGrid();
  });

  // Pesquisa
  document.getElementById("menuSearch").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderMenuGrid();
  });

  // Reset filtros
  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.activeCategory = "all";
    state.activeTag = "all";
    state.searchQuery = "";
    document.getElementById("menuSearch").value = "";
    document.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c.dataset.tag === "all"));
    renderCategoryTabs();
    renderMenuGrid();
  });

  // Interações nos cards do menu
  const menuGrid = document.getElementById("menuGrid");
  menuGrid.addEventListener("click", (e) => {
    const quickWa = e.target.closest(".js-quick-wa");
    if (quickWa) {
      const dish = MENU_ITEMS.find((d) => d.id === quickWa.dataset.dishId);
      if (dish) sendSingleDishWhatsApp(dish);
      return;
    }
    const opener = e.target.closest(".js-open-dish");
    if (opener) {
      openDishModal(opener.dataset.dishId);
    }
  });
  menuGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const opener = e.target.closest(".dish-media.js-open-dish");
      if (opener) {
        e.preventDefault();
        openDishModal(opener.dataset.dishId);
      }
    }
  });

  // Combo familiar
  document.getElementById("addFamilyComboBtn").addEventListener("click", () => {
    addItemToCart({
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
    sendSingleDishWhatsApp(FAMILY_COMBO, {
      qty: 1,
      name: FAMILY_COMBO.name,
      unitPrice: FAMILY_COMBO.price,
      selectedSide: FAMILY_COMBO.selectedSide,
      selectedSpice: FAMILY_COMBO.selectedSpice,
      extras: [],
      notes: ""
    });
  });

  // Modal prato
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
    addItemToCart(sel);
    closeDishModal();
  });
  document.getElementById("modalDirectWaBtn").addEventListener("click", () => {
    const sel = getModalSelection();
    if (!sel || !state.currentModalDish) return;
    sendSingleDishWhatsApp(state.currentModalDish, sel);
  });

  // Gaveta carrinho
  document.getElementById("openCartBtn").addEventListener("click", openCartDrawer);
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
    clearCart();
    showToast("Pedido limpo");
  });

  document.getElementById("cartItemsList").addEventListener("click", (e) => {
    const inc = e.target.closest(".js-qty-inc");
    if (inc) return updateCartItemQty(inc.dataset.key, 1);
    const dec = e.target.closest(".js-qty-dec");
    if (dec) return updateCartItemQty(dec.dataset.key, -1);
    const rem = e.target.closest(".js-remove-item");
    if (rem) return removeCartItem(rem.dataset.key);
  });

  // Toggle Entrega vs Levantamento
  const modeDeliveryBtn = document.getElementById("modeDeliveryBtn");
  const modePickupBtn = document.getElementById("modePickupBtn");
  const setMode = (mode) => {
    state.deliveryMode = mode;
    const isDelivery = mode === "entrega";
    modeDeliveryBtn.classList.toggle("active", isDelivery);
    modeDeliveryBtn.setAttribute("aria-checked", String(isDelivery));
    modePickupBtn.classList.toggle("active", !isDelivery);
    modePickupBtn.setAttribute("aria-checked", String(!isDelivery));
    document.getElementById("deliveryFields").hidden = !isDelivery;
    document.getElementById("pickupFields").hidden = isDelivery;
    document.getElementById("checkoutError").hidden = true;
    renderCart();
  };
  modeDeliveryBtn.addEventListener("click", () => setMode("entrega"));
  modePickupBtn.addEventListener("click", () => setMode("levantamento"));

  // Atualizar prévia e taxas quando o formulário muda
  document.getElementById("deliveryZone").addEventListener("change", renderCart);
  document.getElementById("paymentMethod").addEventListener("change", (e) => {
    document.getElementById("cashChangeField").hidden = e.target.value !== "Dinheiro";
    updateWhatsappPreview();
  });
  document.getElementById("checkoutForm").addEventListener("input", () => {
    document.getElementById("checkoutError").hidden = true;
    updateWhatsappPreview();
  });

  // Enviar no WhatsApp
  document.getElementById("sendWhatsappOrderBtn").addEventListener("click", submitCartToWhatsApp);

  // Copiar mensagem
  document.getElementById("copyMessageBtn").addEventListener("click", async () => {
    const msg = buildOrderMessage();
    try {
      await navigator.clipboard.writeText(msg);
      showToast("Mensagem copiada!", "wa");
    } catch {
      showToast("Seleccione e copie o texto acima");
    }
  });

  // Escape fecha modal ou gaveta
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!document.getElementById("dishModalBackdrop").hidden) closeDishModal();
      else if (!document.getElementById("cartDrawerBackdrop").hidden) closeCartDrawer();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  wireStaticLinks();
  renderZones();
  updateOpenStatus();
  renderCategoryTabs();
  renderMenuGrid();
  renderCart();
  bindEvents();
});
