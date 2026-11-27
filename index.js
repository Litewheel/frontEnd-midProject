"use strict";

const CONFIG = {
  productsUrl: null, 
  ordersUrl: null, 
  newsletterUrl: null, 
  headers: {}, 
  listPath: "", 
  imageBase: "images/", 
  
  fieldMap: {
    id: "id",
    name: "name",
    cat: "category",
    roast: "roast",
    price: "price",
    salePrice: "salePrice",
    rating: "rating",
    inStock: "inStock",
    review: "reviews",
    note: "description",
    img: "image",
    tag: "badge",
    size: "size",
    origin: "origin",
    notes: "notes",
  },
  timeoutMs: 8000,
  cacheMinutes: 10, 
  currency: { symbol: "₦", usdRate: 1500 }, 
  shipping: { fee: 2500, freeOver: 40000 }, 
  promoCodes: { MA10: 10, WELCOME5: 5 }, 
  openClass: "open",
  logo: {
    light: "images/svg/mas-coffee-horizontal.svg",
    dark: "/images/png/mas-coffee-horizontal-reversed.png",
  }, 
};


const LOCAL_PRODUCTS = [
  {
    id: 1,
    name: "Yirgacheffe Washed",
    category: "Coffee beans",
    roast: "Light",
    notes: ["Jasmine", "Lemon", "Honey"],
    price: 9500,
    salePrice: null,
    rating: 4.9,
    inStock: true,
    description:
      "A floral, tea-like cup from the birthplace of coffee. Washed process, roasted light to keep every delicate note.",
    image: "ethiopia.jpg",
    badge: "Bestseller",
    origin: "Gedeo, Ethiopia",
    size: "250 g",
    reviews: 210,
  },
  {
    id: 3,
    name: "Ma's House Blend",
    category: "Coffee beans",
    roast: "Medium",
    price: 7800,
    salePrice: null,
    rating: 4.8,
    inStock: true,
    description:
      "The blend Ma brews every single morning. Comforting, chocolatey and great with milk.",
    image: "house-blend.jpg",
    badge: "Ma's pick",
    origin: "Brazil & Guatemala",
    size: "250 g",
    notes: ["Milk chocolate", "Hazelnut", "Toffee"],
    reviews: 384,
  },
  {
    id: 11,
    name: "Ginger & Lemon Tea",
    category: "Hot Tea & Other drinks",
    roast: "",
    price: 2800,
    salePrice: null,
    rating: 4.3,
    inStock: true,
    note: ["Loose-leaf, caffeine free"],
    image: "lemon-ginger-tea.webp",
    badge: "Hot sales",
    size: "250 ml",
    origin: "Nigeria",
    reviews: 350,
    description:
      "A zesty blend of bright lemon and warming ginger, brewed for a soothing, refreshing sip.",
  },
  {
    id: 5,
    name: "Midnight Espresso",
    category: "Coffee drinks",
    roast: "Dark",
    price: 8400,
    salePrice: null,
    rating: 4.6,
    inStock: false,
    description:
      "Bold and syrupy with a thick crema. Built for espresso machines and moka pots.",
    image: "espresso.avif",
    badge: "",
    size: "300 ml",
    origin: "Brazil & Sumatra",
    reviews: 200,
    notes: ["Dark chocolate", "Molasses", "Smoke"],
  },
  {
    id: 6,
    name: "Hot Americano",
    category: "Coffee drinks",
    roast: "Dark",
    price: 3200,
    salePrice: null,
    rating: 4.6,
    inStock: true,
    description:
      "A smooth, bold espresso topped with hot water for a rich, clean coffee with a satisfying finish.",
    image: "americano.webp",
    badge: "New",
    origin: "UK & US",
    size: "350 ml",
    reviews: 420,
    notes: ["Smooth body", "Clean finish", "Served hot"],
  },
  {
    id: 2,
    name: "Huila Reserve",
    category: "Coffee beans",
    roast: "Medium",
    price: 8800,
    salePrice: 7900,
    rating: 4.7,
    inStock: true,
    description:
      "Sweet, balanced and easy to love. Our go-to for pour-over and drip brewers.",
    image: "colombia.jpg",
    badge: "",
    origin: "Huila, Colombia",
    size: "250 g",
    notes: ["Caramel", "Red apple", "Cocoa"],
    reviews: 120,
  },
  {
    id: 7,
    name: "Iced Coffee",
    category: "Coffee drinks",
    roast: "Medium",
    price: 3600,
    salePrice: 3200,
    rating: 4.7,
    inStock: true,
    description:
      "Smooth, freshly brewed coffee served chilled over ice for a crisp, refreshing pick-me-up.",
    image: "iced coffee.jpg",
    badge: "",
    reviews: 188,
    size: "320 ml",
    origin: "Canada",
    notes: ["Smooth", "Refreshing", "Served over ice"],
  },
  {
    id: 12,
    name: "Ma's Ceramic Mug",
    category: "Gears",
    roast: "",
    price: 6500,
    salePrice: null,
    rating: 4.8,
    inStock: true,
    description: "350 ml, hand-glazed",
    image: "mas-mug.png",
    badge: "Ma's pick",
    reviews: 145,
    origin: "Handmade",
    size: "600 ml carafe",
    notes: ["Dripper", "Glass carafe", "Filters"],
    description:
      "A fluted ceramic dripper with a heat-proof glass carafe. Slow mornings made simple.",
  },
  {
    id: 9,
    name: "Hand Burr Grinder",
    category: "Gears",
    roast: "",
    price: 35000,
    salePrice: 31500,
    rating: 4.9,
    inStock: true,
    description:
      "Precise conical steel burrs in a walnut body. Fresh grounds anywhere, no plug needed.",
    image: "grinder.jpg",
    badge: "Save 10%",
    origin: "Steel burrs",
    size: "25 g capacity",
    notes: ["Adjustable", "Steel burrs"],
    reviews: 550,
  },
  {
    id: 7,
    name: "Cappuccino",
    category: "Coffee drinks",
    roast: "Light",
    price: 5000,
    salePrice: null,
    rating: 4.9,
    inStock: true,
    description:
      "A rich espresso topped with steamed milk and a layer of airy foam for a smooth, balanced cup. ",
    image: "cappuccino.jpg",
    badge: "Bestseller",
    reviews: 710,
    size: "350 ml",
    notes: ["Velvety foam", "Steamed milk", "Served hot"],
    origin: "Brazil",
  },
  {
    id: 8,
    name: "Gooseneck Pour-over Kettle",
    category: "Gears",
    roast: "",
    price: 28000,
    salePrice: null,
    rating: 4.8,
    inStock: true,
    description:
      "Speckled cream glaze dipped over raw terracotta clay. Every mug is a little different.",
    image: "pour-over.jpg",
    badge: "Sold out",
    origin: "Hand-glazed",
    size: "1 L",
    notes: ["Dishwasher safe"],
    reviews: 344,
  },
  {
    id: 10,
    name: "Butter Croissant",
    category: "Treats",
    roast: "",
    price: 2500,
    salePrice: null,
    rating: 4.4,
    inStock: true,
    description:
      "A golden, flaky pastry baked with rich butter for a light, crisp bite.",
    image: "butter-croissant.jpg",
    badge: "New",
    origin: "Handmade",
    size: "120 g",
    reviews: 400,
    notes: ["Baked fresh", "Golden crust", "Flaky layers"],
  },
];

/* ============================ 2. API LAYER ============================ */
const PLACEHOLDER =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#ecdcc3"/><ellipse cx="100" cy="100" rx="30" ry="44" fill="#5c3826" transform="rotate(-28 100 100)"/><path d="M100 58C86 82 114 118 100 142" stroke="#2a1a12" stroke-width="5" fill="none" stroke-linecap="round" transform="rotate(-28 100 100)"/></svg>',
  );

// Broken product or cart pictures show a placeholder instead of an empty box.
document.addEventListener(
  "error",
  function (e) {
    const el = e.target;
    if (
      el &&
      el.tagName === "IMG" &&
      !el.dataset.fb &&
      el.closest("#productGrid, #cartItems")
    ) {
      el.dataset.fb = "1";
      el.src = PLACEHOLDER;
    }
  },
  true,
);

const getPath = (obj, path) =>
  path ? path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj) : obj;

function resolveImage(src) {
  if (!src) return PLACEHOLDER;
  if (/^(https?:|data:|\/\/|\/)/i.test(src)) return src;
  return CONFIG.imageBase + src;
}

function normalize(raw) {
  const m = CONFIG.fieldMap;
  const sale = Number(raw[m.salePrice]);
  const stock = raw[m.inStock];
  const rawNotes = raw[m.notes] == null ? raw.note : raw[m.notes];
  return {
    id: raw[m.id],
    name: String(raw[m.name] || "Untitled"),
    cat: String(raw[m.cat] || "Other"),
    roast: String(raw[m.roast] || "").toLowerCase(),
    price: Number(raw[m.price]) || 0,
    salePrice: sale > 0 ? sale : null,
    rating: Number(raw[m.rating]) || 0,
    reviews: Number(raw[m.review]) || 0,
    inStock: !(stock === false || stock === 0 || stock === "false"),
    note: raw[m.note] || "",
    size: String(raw[m.size] || ""),
    notes: Array.isArray(rawNotes)
      ? rawNotes.map(String)
      : rawNotes
        ? [String(rawNotes)]
        : [],
    img: resolveImage(raw[m.img]),
    tag: raw[m.tag] || "",
  };
}

async function fetchJSON(url, options) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), CONFIG.timeoutMs);
  try {
    const res = await fetch(
      url,
      Object.assign({}, options, { signal: ctrl.signal }),
    );
    if (!res.ok) throw new Error("Server responded " + res.status);
    return await res.json();
  } catch (err) {
    if (err.name === "AbortError") throw new Error("The request timed out.");
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem(k);
      return v ? JSON.parse(v) : d;
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  },
};

const api = {
  async getProducts() {
    if (!CONFIG.productsUrl) {
      // built-in list: no network needed
      await new Promise((r) => setTimeout(r, 400)); // short pause so the loading skeletons show
      return LOCAL_PRODUCTS.map(normalize);
    }
    const cached = store.get("ma_products_cache", null);
    if (cached && Date.now() - cached.time < CONFIG.cacheMinutes * 60000)
      return cached.items;
    try {
      const data = await fetchJSON(CONFIG.productsUrl, {
        headers: CONFIG.headers,
      });
      const list = getPath(data, CONFIG.listPath);
      if (!Array.isArray(list))
        throw new Error("Product list not found. Check listPath in CONFIG.");
      const items = list.map(normalize);
      store.set("ma_products_cache", { time: Date.now(), items });
      return items;
    } catch (err) {
      if (cached) return cached.items; // server down or offline: use the last saved list
      throw err;
    }
  },
  async createOrder(order) {
    if (!CONFIG.ordersUrl) {
      await new Promise((r) => setTimeout(r, 700));
      const id = "MA-" + Math.floor(1000 + Math.random() * 9000);
      const all = store.get("ma_orders", []);
      all.push(Object.assign({ id, date: new Date().toISOString() }, order));
      store.set("ma_orders", all);
      return { id, status: "confirmed" };
    }
    return fetchJSON(CONFIG.ordersUrl, {
      method: "POST",
      headers: Object.assign(
        { "Content-Type": "application/json" },
        CONFIG.headers,
      ),
      body: JSON.stringify(order),
    });
  },
  async subscribe(email) {
    if (!CONFIG.newsletterUrl) {
      const all = store.get("ma_subscribers", []);
      if (!all.includes(email)) all.push(email);
      store.set("ma_subscribers", all);
      return { ok: true };
    }
    return fetchJSON(CONFIG.newsletterUrl, {
      method: "POST",
      headers: Object.assign(
        { "Content-Type": "application/json" },
        CONFIG.headers,
      ),
      body: JSON.stringify({ email }),
    });
  },
};

/* ============================ 3. STORE LOGIC ============================ */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

let products = [];
let cart = store.get("ma_cart", {}); // { productKey: quantity }
let favs = new Set(store.get("ma_favs", []));
let promo = store.get("ma_promo", null); // { code, pct }
let useUSD = store.get("ma_usd", false);
const filters = {
  cat: "all",
  q: "",
  roasts: new Set(),
  max: Infinity,
  inStock: false,
  onSale: false,
  favOnly: false,
  sort: "featured",
};

const grid = $("#productGrid");
const skeletonHTML = grid.innerHTML; // saved so "Try again" can show the skeletons again

const fmt = (n) =>
  useUSD
    ? (n / CONFIG.currency.usdRate).toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
      })
    : CONFIG.currency.symbol + Math.round(n).toLocaleString("en-NG");
function updateCurrencyToggle() {
  const button = $("#currency-toggle-btn");
  const icon = $("img", button);
  const currency = useUSD ? "US dollars" : "naira";
  const nextCurrency = useUSD ? "naira" : "US dollars";
  icon.src = useUSD ? "images/attach_money.svg" : "images/naira_currency.svg";
  button.setAttribute(
    "aria-label",
    "Prices shown in " + currency + ". Switch to " + nextCurrency + ".",
  );
  button.setAttribute("aria-pressed", String(useUSD));
}

updateCurrencyToggle();

const priceOf = (p) =>
  p.salePrice != null && p.salePrice < p.price ? p.salePrice : p.price;
const keyOf = (p) => String(p.id);
const byKey = (k) => products.find((p) => keyOf(p) === k);
let activeProduct = null;
let quickViewQuantity = 1;

function renderModalPrice(product) {
  const onSale = product.salePrice != null && product.salePrice < product.price;
  $("#modalPrice").innerHTML = onSale
    ? `<strong>${fmt(product.salePrice)}</strong> <s>${fmt(product.price)}</s>`
    : `<strong>${fmt(product.price)}</strong>`;
}

function openProductModal(product) {
  activeProduct = product;

  $("#modalProductImage").src = product.img;
  $("#modalProductImage").alt = product.name;

  $("#modalCategory").textContent = product.cat.toUpperCase();

  $("#modalTitle").textContent = product.name;

  $("#modalRating").textContent =
    `⭐⭐⭐⭐⭐ ${product.rating} · ${product.reviews} ${product.reviews === 1 ? "review" : "reviews"}`;
  $("#modalNotes").innerHTML = product.notes
    .map((note) => `<span class="modal-pick">${esc(note)}</span>`)
    .join("");

  renderModalPrice(product);
  

  $("#modalDescription").textContent = product.note;

  $("#modalRoast").innerHTML = product.roast
    ? `<span class = "stock">Roast : </span> ${product.roast}`
    : "";

  $("#modalStock").innerHTML = product.inStock
    ? "<span class='in-stock'>InStock : Available</span>"
    : "<span class='in-stock'>InStock : Out Of Stock</span>";
  $("#modalSize").innerHTML = product.size
    ? '<span class="stock">Size : </span>' + esc(product.size.toUpperCase())
    : "";
  $("#modalAddCart").disabled = !product.inStock;
  quickViewQuantity = 1;
  $("#quickQty").textContent = quickViewQuantity;

  $("#productModal").hidden = false;

  document.body.style.overflow = "hidden";
}
$("#closeProductModal").addEventListener("click", closeProductModal);

$(".product-modal-overlay").addEventListener("click", closeProductModal);

function closeProductModal() {
  $("#productModal").hidden = true;
  document.body.style.overflow = "";
}

$("#quickQtyDecrease").addEventListener("click", () => {
  quickViewQuantity = Math.max(1, quickViewQuantity - 1);
  $("#quickQty").textContent = quickViewQuantity;
});
$("#quickQtyIncrease").addEventListener("click", () => {
  quickViewQuantity++;
  $("#quickQty").textContent = quickViewQuantity;
});
$("#modalAddCart").addEventListener("click", () => {
  if (!activeProduct || !activeProduct.inStock) return;
  const key = keyOf(activeProduct);
  cart[key] = (cart[key] || 0) + quickViewQuantity;
  renderCart();
  toast(
    quickViewQuantity +
      " " +
      (quickViewQuantity === 1 ? "item" : "items") +
      " added to cart",
  );
});

function toast(msg) {
  let t = $("#maToast");
  if (!t) {
    t = document.createElement("div");
    t.id = "maToast";
    t.setAttribute("role", "status");
    t.style.cssText =
      "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#2a1a12;color:#ecdcc3;padding:12px 18px;border-radius:10px;z-index:9999;max-width:90%;opacity:0;transition:opacity .25s;pointer-events:none";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = "1";
  clearTimeout(toast.t);
  toast.t = setTimeout(() => {
    t.style.opacity = "0";
  }, 2600);
}

function visibleProducts() {
  const q = filters.q.trim().toLowerCase();
  let list = products.filter(
    (p) =>
      (filters.cat === "all" || p.cat.toLowerCase() === filters.cat) &&
      (!q || (p.name + " " + p.note + " " + p.cat).toLowerCase().includes(q)) &&
      (!filters.roasts.size || filters.roasts.has(p.roast)) &&
      priceOf(p) <= filters.max &&
      (!filters.inStock || p.inStock) &&
      (!filters.onSale || (p.salePrice != null && p.salePrice < p.price)) &&
      (!filters.favOnly || favs.has(keyOf(p))),
  );
  if (filters.sort === "asc") list.sort((a, b) => priceOf(a) - priceOf(b));
  if (filters.sort === "desc") list.sort((a, b) => priceOf(b) - priceOf(a));
  if (filters.sort === "rating") list.sort((a, b) => b.rating - a.rating);
  if (filters.sort === "name")
    list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

const HEART =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.5-9.3A5.2 5.2 0 0 1 12 6.4a5.2 5.2 0 0 1 9.5 4.8c-2 4.7-9.5 9.3-9.5 9.3z"/></svg>';
const PLUS =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const stars = (r) => {
  const n = Math.max(0, Math.min(5, Math.round(r)));
  return "★".repeat(n) + "☆".repeat(5 - n);
};

/* Product card. Class names match your index.css (.card__media, .card__badge, .fav-btn, .add-btn ...). */
function cardHTML(p) {
  const onSale = p.salePrice != null && p.salePrice < p.price;
  const fav = favs.has(keyOf(p));
  const badge = !p.inStock
    ? '<span class="card-badge card-badge--out">Sold out</span>'
    : onSale
      ? '<span class="card-badge card-badge--sale">' +
        esc(p.tag || "Sale") +
        "</span>"
      : p.tag
        ? '<span class="card-badge">' + esc(p.tag) + "</span>"
        : "";
  return (
    '<article class="card" data-key="' +
    esc(keyOf(p)) +
    '">' +
    '<div class="card-media"><img src="' +
    esc(p.img) +
    '" alt="' +
    esc(p.name) +
    '" loading="lazy">' +
    badge +
    '<button type="button" class="icon-btn fav-btn' +
    (fav ? " active" : "") +
    '" data-fav aria-pressed="' +
    fav +
    '" aria-label="' +
    (fav ? "Remove " : "Add ") +
    esc(p.name) +
    (fav ? " from" : " to") +
    ' favourites">' +
    HEART +
    "</button></div>" +
    '<div class="card-body"><div class="card-meta"><span>' +
    esc(p.cat) +
    "</span>" +
    (p.roast ? "<span>" + esc(p.roast) + " roast</span>" : "") +
    "</div>" +
    '<h3 class="card-title">' +
    esc(p.name) +
    '</h3><p class="card-notes">' +
    esc(p.notes.join(". ")) +
    "</p>" +
    (p.rating
      ? '<div class="rating"><span class="stars" aria-hidden="true">' +
        stars(p.rating) +
        "</span> " +
        p.rating.toFixed(1) +
        "</div>"
      : "") +
    '<div class="card-foot"><span class="price">' +
    fmt(priceOf(p)) +
    (onSale ? "<s>" + fmt(p.price) + "</s>" : "") +
    "</span>" +
    '<button type="button" class="add-btn" data-add aria-label="Add ' +
    esc(p.name) +
    ' to cart"' +
    (p.inStock ? "" : " disabled") +
    ">" +
    PLUS +
    "</button></div></div></article>"
  );
}

function renderGrid() {
  const list = visibleProducts();
  grid.setAttribute("aria-busy", "false");
  grid.hidden = list.length === 0;
  $("#emptyState").hidden = list.length !== 0;
  $("#errorState").hidden = true;
  grid.innerHTML = list.map(cardHTML).join("");
  $("#resultCount").textContent =
    list.length + (list.length === 1 ? " product" : " products");
  $("#priceValue").textContent = fmt(
    Math.min(filters.max, +$("#priceRange").max),
  );
  $$(".range-scale span").forEach((s, i) => {
    s.textContent = fmt(
      i === 0 ? +$("#priceRange").min : +$("#priceRange").max,
    );
  });
}

function setupPriceRange() {
  const prices = products.map(priceOf);
  if (!prices.length) return;
  const lo = Math.floor(Math.min(...prices) / 500) * 500,
    hi = Math.ceil(Math.max(...prices) / 500) * 500;
  const r = $("#priceRange");
  r.min = lo;
  r.max = hi;
  r.step = 100;
  r.value = hi;
  filters.max = hi;
}

function resetFilters() {
  Object.assign(filters, {
    cat: "all",
    q: "",
    roasts: new Set(),
    inStock: false,
    onSale: false,
    favOnly: false,
    sort: "featured",
  });
  $("#searchInput").value = "";
  $$("#roastOptions input").forEach((i) => {
    i.checked = false;
  });
  ["inStockOnly", "onSaleOnly", "favOnly"].forEach((id) => {
    $("#" + id).checked = false;
  });
  $("#sortSelect").value = "featured";
  $("#priceRange").value = $("#priceRange").max;
  filters.max = +$("#priceRange").max;
  markCategory();
  renderGrid();
}

function markCategory() {
  $$(".product a").forEach((a) => {
    const on =
      (a.textContent.trim().toLowerCase().startsWith("all")
        ? "all"
        : a.textContent.trim().toLowerCase()) === filters.cat;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
}

async function loadProducts() {
  grid.innerHTML = skeletonHTML;
  grid.hidden = false;
  grid.setAttribute("aria-busy", "true");
  $("#errorState").hidden = true;
  $("#emptyState").hidden = true;
  $("#resultCount").textContent = "Loading products…";
  try {
    products = await api.getProducts();
    setupPriceRange();
    renderGrid();
    renderCart();
  } catch (err) {
    grid.hidden = true;
    grid.setAttribute("aria-busy", "false");
    $("#errorMessage").textContent =
      err.message || "Please check your connection.";
    $("#errorState").hidden = false;
    $("#resultCount").textContent = "";
  }
}

/* Filter and page events */
$$(".product a").forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    const t = a.textContent.trim().toLowerCase();
    filters.cat = t.startsWith("all") ? "all" : t;
    markCategory();
    renderGrid();
  }),
);
let searchTimer;
$("#searchInput").addEventListener("input", (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    filters.q = e.target.value;
    renderGrid();
  }, 150);
});
$("#roastOptions").addEventListener("change", () => {
  filters.roasts = new Set(
    $$("#roastOptions input:checked").map((i) => i.value.toLowerCase()),
  );
  renderGrid();
});
$("#priceRange").addEventListener("input", (e) => {
  filters.max = +e.target.value;
  renderGrid();
});
[
  ["inStockOnly", "inStock"],
  ["onSaleOnly", "onSale"],
  ["favOnly", "favOnly"],
].forEach(([id, key]) =>
  $("#" + id).addEventListener("change", (e) => {
    filters[key] = e.target.checked;
    renderGrid();
  }),
);
$("#sortSelect").addEventListener("change", (e) => {
  filters.sort = e.target.value;
  renderGrid();
});
$("#resetFilters").addEventListener("click", resetFilters);
$("#emptyReset").addEventListener("click", resetFilters);
$("#retryBtn").addEventListener("click", loadProducts);
$("#currency-toggle-btn").addEventListener("click", () => {
  useUSD = !useUSD;
  store.set("ma_usd", useUSD);
  updateCurrencyToggle();
  toast("Showing prices in " + (useUSD ? "US dollars" : "naira"));
  renderGrid();
  renderCart();
  if (activeProduct && !$("#productModal").hidden)
    renderModalPrice(activeProduct);
});

grid.addEventListener("click", (e) => {
  const card = e.target.closest(".card[data-key]");

  if (!card) return;

  const key = card.dataset.key;

  const product = byKey(key);

  if (e.target.closest("[data-add]")) {
    cart[key] = (cart[key] || 0) + 1;

    renderCart();

    toast(product.name + " added to cart");

    return;
  }

  if (e.target.closest("[data-fav]")) {
    if (favs.has(key)) favs.delete(key);
    else favs.add(key);

    store.set("ma_favs", Array.from(favs));

    renderGrid();

    return;
  }

  openProductModal(product);
});

/* ============================ 4. CART ============================ */
const drawer = $("#cartDrawer"),
  backdrop = $("#backdrop");

function openCart(open) {
  drawer.classList.toggle(CONFIG.openClass, open);
  drawer.setAttribute("aria-hidden", String(!open));
  backdrop.hidden = !open;
  document.body.style.overflow = open ? "hidden" : "";
}

function totals() {
  let subtotal = 0,
    count = 0;
  Object.keys(cart).forEach((k) => {
    const p = byKey(k);
    if (p) {
      subtotal += priceOf(p) * cart[k];
      count += cart[k];
    }
  });
  const discount = promo ? Math.round((subtotal * promo.pct) / 100) : 0;
  const after = subtotal - discount;
  const shipping =
    after === 0 || after >= CONFIG.shipping.freeOver ? 0 : CONFIG.shipping.fee;
  return {
    subtotal,
    discount,
    shipping,
    total: after + shipping,
    count,
    after,
  };
}

function renderCart() {
  store.set("ma_cart", cart);
  const keys = Object.keys(cart).filter(byKey);
  const t = totals();
  $("#cartItems").innerHTML = keys
    .map((k) => {
      const p = byKey(k);
      return (
        '<li class="cart-item" data-key="' +
        esc(k) +
        '"><img src="' +
        esc(p.img) +
        '" alt="">' +
        '<div><p class="cart-item-name">' +
        esc(p.name) +
        '</p><p class="cart-item-unit">' +
        fmt(priceOf(p)) +
        " each</p>" +
        '<div class="qty"><button type="button" data-dec aria-label="Decrease quantity">−</button><span>' +
        cart[k] +
        '</span><button type="button" data-inc aria-label="Increase quantity">+</button></div></div>' +
        '<div class="cart-item-side"><strong>' +
        fmt(priceOf(p) * cart[k]) +
        '</strong><button type="button" class="remove-btn" data-rm>Remove</button></div></li>'
      );
    })
    .join("");
  $("#cartEmpty").hidden = keys.length > 0;
  $("#cartFoot").hidden = keys.length === 0;
  $("#subtotal").textContent = fmt(t.subtotal);
  $("#discountRow").hidden = t.discount === 0;
  $("#discount").textContent = "−" + fmt(t.discount);
  $("#shipping").textContent =
    t.after === 0 ? fmt(0) : t.shipping === 0 ? "Free" : fmt(t.shipping);
  $("#total").textContent = fmt(t.total);
  const left = CONFIG.shipping.freeOver - t.after;
  $("#shippingText").textContent =
    t.after === 0
      ? "Free delivery on orders over " + fmt(CONFIG.shipping.freeOver)
      : left > 0
        ? "Add " + fmt(left) + " more for free delivery"
        : "You’ve unlocked free delivery";
  $("#shippingProgress").style.width =
    Math.min(100, (t.after / CONFIG.shipping.freeOver) * 100) + "%";
  $$(".cart-count").forEach((b) => {
    b.textContent = t.count;
    b.hidden = t.count === 0;
  });
}

$("#cartItems").addEventListener("click", (e) => {
  const li = e.target.closest("[data-key]");
  if (!li) return;
  const k = li.dataset.key;
  if (e.target.closest("[data-inc]")) cart[k]++;
  if (e.target.closest("[data-dec]")) {
    cart[k]--;
    if (cart[k] < 1) delete cart[k];
  }
  if (e.target.closest("[data-rm]")) delete cart[k];
  renderCart();
});
$("#clearCart").addEventListener("click", () => {
  cart = {};
  renderCart();
});
$("#cartClose").addEventListener("click", () => openCart(false));
$("#cartShopLink").addEventListener("click", () => openCart(false));
backdrop.addEventListener("click", () => openCart(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") openCart(false);
});

$("#promoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const code = $("#promoInput").value.trim().toUpperCase();
  const pct = CONFIG.promoCodes[code];
  const msg = $("#promoMsg");
  if (pct) {
    promo = { code, pct };
    store.set("ma_promo", promo);
    msg.textContent = code + " applied: " + pct + "% off";
    msg.className = "promo-msg ok";
  } else {
    promo = null;
    store.set("ma_promo", null);
    msg.textContent = code ? "That code isn’t valid." : "";
    msg.className = "promo-msg bad";
  }
  renderCart();
});

$("#checkoutBtn").addEventListener("click", async () => {
  const keys = Object.keys(cart).filter(byKey);
  if (!keys.length) return;
  const btn = $("#checkoutBtn"),
    label = btn.textContent,
    t = totals();
  btn.disabled = true;
  btn.textContent = "Placing order…";
  try {
    const res = await api.createOrder({
      items: keys.map((k) => ({ id: byKey(k).id, qty: cart[k] })),
      subtotal: t.subtotal,
      discount: t.discount,
      shipping: t.shipping,
      total: t.total,
      promo: promo ? promo.code : null,
      currency: "NGN",
    });
    cart = {};
    promo = null;
    store.set("ma_promo", null);
    $("#promoInput").value = "";
    $("#promoMsg").textContent = "";
    $("#promoMsg").className = "promo-msg";
    renderCart();
    openCart(false);
    toast("Order " + (res.id || "") + " confirmed. Thank you!");
  } catch (err) {
    toast("We couldn’t place your order. Please try again.");
  }
  btn.disabled = false;
  btn.textContent = label;
});

/* ============================ 5. PAGE EXTRAS ============================ */
/* Header icons: make them real buttons, add the cart count badge. */
(function setupHeaderIcons() {
  const icons = $$(".responsive img");
  const wrap = (img, label, onClick) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", label);
    b.style.cssText =
      "position:relative;background:none;border:0;padding:0;cursor:pointer;display:inline-flex";
    img.replaceWith(b);
    b.appendChild(img);
    b.addEventListener("click", onClick);
    return b;
  };
  if (icons[0]) wrap(icons[0], "Toggle dark mode", toggleTheme);
  if (icons[1]) {
    const b = wrap(icons[1], "Open cart", () => openCart(true));
    const badge = document.createElement("span");
    badge.className = "cart-count";
    badge.hidden = true;
    badge.style.cssText =
      "position:absolute;top:-6px;right:-8px;min-width:18px;height:18px;border-radius:9px;background:#a0693a;color:#fff;font-size:11px;line-height:18px;text-align:center;padding:0 4px";
    b.appendChild(badge);
  }
})();

/* Dark mode: sets data-theme="dark" on <html> and class "dark-mode" on <body>. Style these in index.css. */
function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.body.classList.toggle("dark-mode", dark);
  $$("img.logo, .brand img").forEach((i) => {
    i.src = dark ? CONFIG.logo.dark : CONFIG.logo.light;
  });
}
function toggleTheme() {
  const d = document.documentElement.dataset.theme !== "dark";
  applyTheme(d);
  store.set("ma_dark", d);
}
applyTheme(
  store.get(
    "ma_dark",
    window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches,
  ),
);

/* Newsletter */
$("#newsletterForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = $("#newsletterEmail").value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    toast("Please enter a valid email address.");
    return;
  }
  try {
    await api.subscribe(email);
    $("#newsletterEmail").value = "";
    toast("You’re on the list. Thank you!");
  } catch (err) {
    toast("Couldn’t subscribe right now. Please try again.");
  }
});

$("#year").textContent = new Date().getFullYear();

/* Start */
loadProducts();
