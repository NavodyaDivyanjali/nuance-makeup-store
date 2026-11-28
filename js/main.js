/* =========================================================
   Shared site logic: header, footer, cart, favourites,
   saved skin tone, product cards, shades and carousels.
   Page-specific code lives in pages.js.
   ========================================================= */

/* ---------- Icons ---------- */
const ICONS = {
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5C19 15.6 12 20 12 20z"/></svg>',
  user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  bagPlus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M12 11.5v6M9 14.5h6"/></svg>',
  trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/></svg>',
  left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14"/><path d="M3 6l9 7 9-7"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 3 2.5 5 5 5"/></svg>',
  pinterest: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M11 8.5c3-1 5 .5 5 3s-2 4-3.5 3.5S11 13 11 13l-2 7"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5v5l4.5-2.5z"/></svg>',
};

/* ---------- Storage (wrapped so the site still works if storage is blocked) ---------- */
const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch { /* storage unavailable */ }
  },
};

/* ---------- Lookups ---------- */
const money = (n) => "$" + n.toFixed(2);
const getProduct = (id) => PRODUCTS.find((x) => x.id === id);
const getTone = (id) => TONES.find((t) => t.id === id);
const getCategory = (id) => CATEGORIES.find((c) => c.id === id);
const savedTone = () => getTone(store.get("tone", null));
const params = new URLSearchParams(location.search);

function clearMatch() {
  store.remove("tone");
  store.remove("undertone");
}

/* ---------- Complexion shades ----------
   Complexion products get 24 shades: 4 per skin tone, blended from
   that tone towards the next deeper one. */
function mix(a, b, t) {
  const pa = a.match(/\w\w/g).map((h) => parseInt(h, 16));
  const pb = b.match(/\w\w/g).map((h) => parseInt(h, 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
const SHADES = TONES.flatMap((tone, i) => {
  const next = TONES[i + 1] ? TONES[i + 1].hex : mix(tone.hex, "#000000", 0.35);
  return [0, 1, 2, 3].map((n) => ({
    id: `${tone.id}-${n + 1}`,
    name: `${tone.name} ${n + 1}`,
    tone: tone.id,
    hex: mix(tone.hex, next, n * 0.18),
  }));
});
const getShade = (id) => SHADES.find((s) => s.id === id);
/* Undertone picks shade 1 (cool), 2 (neutral) or 3 (warm) within a tone. */
const UNDERTONE_STEP = { cool: 1, neutral: 2, warm: 3 };
function matchedShade(toneId) {
  const step = UNDERTONE_STEP[store.get("undertone", "neutral")] || 2;
  return getShade(`${toneId}-${step}`);
}

/* A cart line's shade: a skin-tone shade for complexion products, or the product's own colour. */
function shadeOf(product, shadeId) {
  if (!shadeId) return null;
  return product.complexion ? getShade(shadeId) : (product.shades || []).find((s) => s.id === shadeId) || null;
}

/* Is a product recommended for the saved tone? */
function suitsTone(product, toneId) {
  if (!toneId || product.complexion) return true;
  return !product.suits || product.suits.includes(toneId);
}
/* "Picked for you" only when the product is recommended for some tones, not all. */
const isPickFor = (product, toneId) =>
  !!toneId && !product.complexion && product.suits && product.suits.length < TONES.length && product.suits.includes(toneId);

/* ---------- Header and footer (injected so every page shares one copy) ---------- */
function renderHeader() {
  const page = document.body.dataset.page;
  const el = document.getElementById("site-header");
  el.className = "site-header";
  el.innerHTML = `
    <div class="wrap bar">
      <div class="header-left">
        <button class="icon-btn menu-toggle" aria-label="Open menu" aria-expanded="false">${ICONS.menu}</button>
        <a class="icon-btn home-btn" href="index.html" aria-label="Home" ${page === "home" ? 'aria-current="page"' : ""}>${ICONS.home}</a>
        <nav class="main-nav" aria-label="Main">
          <a class="nav-home" href="index.html">Home</a>
          <a href="category.html" ${page === "category" ? 'aria-current="page"' : ""}>Shop</a>
          <a href="match.html" ${page === "match" ? 'aria-current="page"' : ""}>Find your match</a>
          <a href="index.html#reviews">Reviews</a>
        </nav>
      </div>
      <a class="logo" href="index.html">${BRAND.name}</a>
      <div class="header-icons">
        <button class="icon-btn" aria-label="Search" aria-expanded="false" aria-controls="search-panel" data-open-search>${ICONS.search}</button>
        <a class="icon-btn" href="category.html?favourites=1" aria-label="Favourites">${ICONS.heart}<span class="count" data-fav-count></span></a>
        <a class="icon-btn" href="login.html" aria-label="Log in or create an account">${ICONS.user}</a>
        <button class="icon-btn" aria-label="Open cart" data-open-cart>${ICONS.bag}<span class="count" data-cart-count></span></button>
      </div>
    </div>
    <div class="spectrum" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>
    <div class="search-panel" id="search-panel" hidden>
      <form class="wrap search-form" role="search" action="category.html" method="get">
        <span class="search-icon">${ICONS.search}</span>
        <input type="search" name="q" placeholder="Search lipstick, palettes, brushes…" aria-label="Search products" autocomplete="off" data-search-input>
        <button class="btn" type="submit">Search</button>
        <button class="icon-btn" type="button" aria-label="Close search" data-close-search>${ICONS.close}</button>
      </form>
      <div class="wrap search-results" data-search-results aria-live="polite"></div>
    </div>`;
  initSearch(el);

  const toggle = el.querySelector(".menu-toggle");
  const nav = el.querySelector(".main-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
}

/* ---------- Search ----------
   Matches every word typed against the product name, category, description
   and shade names. Name matches rank first. */
function searchProducts(query) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return PRODUCTS.map((item) => {
    const name = item.name.toLowerCase();
    const haystack = [name, getCategory(item.category).name, item.description,
      ...(item.shades || []).map((s) => s.name)].join(" ").toLowerCase();
    // Each typed word must match the start of a word ("lip" finds "lipstick", "red" doesn't find "tapered")
    const starts = (text, w) => new RegExp("(^|[^a-z0-9])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(text);
    if (!words.every((w) => starts(haystack, w))) return null;
    const score = words.reduce((n, w) => n + (starts(name, w) ? 2 : 1), 0) + (name.startsWith(words[0]) ? 1 : 0);
    return { item, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score).map((x) => x.item);
}

function initSearch(header) {
  const panel = header.querySelector(".search-panel");
  const openBtn = header.querySelector("[data-open-search]");
  const input = header.querySelector("[data-search-input]");
  const results = header.querySelector("[data-search-results]");
  const form = header.querySelector(".search-form");
  const escape = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const open = () => {
    panel.hidden = false;
    openBtn.setAttribute("aria-expanded", "true");
    input.value = params.get("q") || input.value;
    renderResults();
    input.focus();
  };
  const close = () => {
    panel.hidden = true;
    openBtn.setAttribute("aria-expanded", "false");
  };
  function renderResults() {
    const q = input.value.trim();
    if (q.length < 2) { results.innerHTML = ""; return; }
    const found = searchProducts(q);
    if (!found.length) {
      results.innerHTML = `<p class="search-empty">No products found for "${escape(q)}". Try "lipstick", "blush" or "brush".</p>`;
      return;
    }
    results.innerHTML = `
      <ul class="search-list">
        ${found.slice(0, 6).map((item) => `
          <li><a href="product.html?id=${item.id}">
            <img src="${item.image}" alt="">
            <span><span class="search-name">${item.name}</span><span class="search-meta">${getCategory(item.category).name} · ${money(item.price)}</span></span>
          </a></li>`).join("")}
      </ul>
      <a class="search-all" href="category.html?q=${encodeURIComponent(q)}">See all ${found.length} ${found.length === 1 ? "result" : "results"}</a>`;
  }

  openBtn.addEventListener("click", () => (panel.hidden ? open() : close()));
  header.querySelector("[data-close-search]").addEventListener("click", close);
  input.addEventListener("input", renderResults);
  form.addEventListener("submit", (e) => { if (!input.value.trim()) { e.preventDefault(); input.focus(); } });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { close(); openBtn.focus(); } });
  document.addEventListener("click", (e) => { if (!panel.hidden && !header.contains(e.target)) close(); });
}

const SOCIALS = [
  ["instagram", "Instagram"], ["facebook", "Facebook"], ["tiktok", "TikTok"], ["pinterest", "Pinterest"], ["youtube", "YouTube"],
];

function renderFooter() {
  const el = document.getElementById("site-footer");
  el.className = "site-footer";
  el.innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="logo" href="index.html">${BRAND.name}</a>
          <div class="socials">
            ${SOCIALS.map(([key, label]) => `<a class="icon-btn" href="${(BRAND.social || {})[key] || "#"}" aria-label="${label}">${ICONS[key]}</a>`).join("")}
          </div>
        </div>
        <div>
          <h3>Shop</h3>
          <ul class="two-col">${CATEGORIES.map((c) => `<li><a href="category.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h3>Help</h3>
          <ul>
            <li><a href="match.html">Find your match</a></li>
            <li><a href="login.html">Your account</a></li>
            <li><a href="#">Shipping and returns</a></li>
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul>
            <li class="contact-line">${ICONS.mail}<a href="mailto:${BRAND.email}">${BRAND.email}</a></li>
            <li class="contact-line">${ICONS.phone}<a href="tel:${BRAND.phone.replace(/\s/g, "")}">${BRAND.phone}</a></li>
            <li class="contact-line">${ICONS.pin}<span>${BRAND.location}</span></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} ${BRAND.name}. Portfolio project.</span>
        <span>Made with HTML, CSS and JavaScript</span>
      </div>
    </div>`;
}

/* ---------- Favourites ---------- */
const favs = () => store.get("favs", []);
function toggleFav(id) {
  const list = favs();
  const i = list.indexOf(id);
  i === -1 ? list.push(id) : list.splice(i, 1);
  store.set("favs", list);
  updateCounts();
  return i === -1;
}

/* ---------- Cart ---------- */
const cart = () => store.get("cart", []);
function addToCart(id, shadeId = null, qty = 1, quiet = false) {
  const list = cart();
  const key = id + "|" + (shadeId || "");
  const line = list.find((l) => l.key === key);
  line ? (line.qty += qty) : list.push({ key, id, shade: shadeId, qty });
  store.set("cart", list);
  updateCounts();
  renderCart();
  if (!quiet) {
    const product = getProduct(id);
    const s = shadeOf(product, shadeId);
    toast(`Added ${product.name}${s ? ", " + s.name : ""} to your cart`);
  }
}
function changeQty(key, delta) {
  const list = cart();
  const line = list.find((l) => l.key === key);
  if (!line) return;
  line.qty = Math.min(10, Math.max(1, line.qty + delta));
  store.set("cart", list);
  updateCounts();
  renderCart();
}
function removeFromCart(key) {
  store.set("cart", cart().filter((l) => l.key !== key));
  updateCounts();
  renderCart();
}
function clearCart() {
  store.set("cart", []);
  updateCounts();
  renderCart();
  toast("Cart cleared");
}

/* Flags items that don't match the saved skin tone. */
function mismatch(line) {
  const tone = savedTone();
  if (!tone) return null;
  const product = getProduct(line.id);
  if (product.complexion && line.shade && getShade(line.shade).tone !== tone.id) {
    return `This shade is outside your ${tone.name.toLowerCase()} match. <a href="product.html?id=${product.id}">See your shade</a>`;
  }
  if (!suitsTone(product, tone.id)) {
    return `Not one of our picks for ${tone.name.toLowerCase()} skin. <a href="match.html">See your picks</a>`;
  }
  return null;
}

function renderCartShell() {
  document.body.insertAdjacentHTML("beforeend", `
    <div class="drawer-backdrop" data-close-cart></div>
    <aside class="drawer" aria-label="Cart" aria-hidden="true">
      <header>
        <h2>Your cart</h2>
        <div class="drawer-actions">
          <button class="text-btn" data-clear-cart>Clear all</button>
          <button class="icon-btn" aria-label="Close cart" data-close-cart>${ICONS.close}</button>
        </div>
      </header>
      <div class="items" data-cart-items></div>
      <footer>
        <div class="total"><span>Subtotal</span><span data-cart-total>$0.00</span></div>
        <button class="btn" data-checkout>Checkout</button>
        <button class="btn ghost" data-close-cart>Continue shopping</button>
      </footer>
    </aside>
    <div class="modal-backdrop" data-close-modal hidden></div>
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="qa-title" hidden data-quick-add-modal></div>
    <div class="toast" role="status" aria-live="polite"></div>`);

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-cart]")) openCart();
    if (e.target.closest("[data-close-cart]")) closeCart();
    const rm = e.target.closest("[data-remove]");
    if (rm) removeFromCart(rm.dataset.remove);
    const dec = e.target.closest("[data-qty-dec]");
    if (dec) changeQty(dec.dataset.qtyDec, -1);
    const inc = e.target.closest("[data-qty-inc]");
    if (inc) changeQty(inc.dataset.qtyInc, 1);
    if (e.target.closest("[data-clear-cart]") && cart().length) clearCart();
    if (e.target.closest("[data-checkout]")) toast("Checkout isn't connected yet");
    const qa = e.target.closest("[data-quick-add]");
    if (qa) openQuickAdd(qa.dataset.quickAdd, qa);
    if (e.target.closest("[data-close-modal]")) closeQuickAdd();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!document.querySelector("[data-quick-add-modal]").hidden) closeQuickAdd();
    else closeCart();
  });
}
function openCart() {
  renderCart();
  document.body.classList.add("drawer-open");
  document.querySelector(".drawer").setAttribute("aria-hidden", "false");
  document.querySelector(".drawer [aria-label='Close cart']").focus();
}
function closeCart() {
  document.body.classList.remove("drawer-open");
  const d = document.querySelector(".drawer");
  if (d) d.setAttribute("aria-hidden", "true");
}
function renderCart() {
  const box = document.querySelector("[data-cart-items]");
  if (!box) return;
  const list = cart();
  document.querySelector("[data-clear-cart]").hidden = !list.length;
  if (!list.length) {
    box.innerHTML = `<p class="cart-empty">Your cart is empty. <a href="category.html">Start shopping</a> or <a href="match.html">find your match</a>.</p>`;
  } else {
    box.innerHTML = list.map((l) => {
      const product = getProduct(l.id);
      if (!product) return "";
      const s = shadeOf(product, l.shade);
      const flag = mismatch(l);
      return `
        <div class="cart-item">
          <img src="${product.image}" alt="">
          <div>
            <a class="title" href="product.html?id=${product.id}">${product.name}</a>
            ${s ? `<div class="shade-line"><i style="background:${s.hex}"></i>${s.name}</div>` : ""}
            <div class="line-row">
              <div class="qty small" aria-label="Quantity for ${product.name}">
                <button data-qty-dec="${l.key}" aria-label="Decrease quantity" ${l.qty <= 1 ? 'aria-disabled="true"' : ""}>−</button>
                <output>${l.qty}</output>
                <button data-qty-inc="${l.key}" aria-label="Increase quantity" ${l.qty >= 10 ? 'aria-disabled="true"' : ""}>+</button>
              </div>
              <span class="line-total">${money(product.price * l.qty)}</span>
            </div>
            ${flag ? `<div class="flag">${flag}</div>` : ""}
          </div>
          <button class="icon-btn remove" data-remove="${l.key}" aria-label="Remove ${product.name}">${ICONS.trash}</button>
        </div>`;
    }).join("");
  }
  const total = list.reduce((sum, l) => sum + (getProduct(l.id) ? getProduct(l.id).price * l.qty : 0), 0);
  document.querySelector("[data-cart-total]").textContent = money(total);
}

function updateCounts() {
  const c = cart().reduce((n, l) => n + l.qty, 0);
  document.querySelectorAll("[data-cart-count]").forEach((el) => (el.textContent = c || ""));
  const f = favs().length;
  document.querySelectorAll("[data-fav-count]").forEach((el) => (el.textContent = f || ""));
}

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg) {
  const el = document.querySelector(".toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ---------- Product swatches on cards ----------
   complexion → skin-tone dots; palettes and sets → mini palette strip;
   single-colour or multi-shade products → their own colour dots. */
function swatchRow(product) {
  if (product.complexion) {
    return `<div class="swatches">${TONES.map((t) => `<i style="background:${t.hex}"></i>`).join("")}<span class="swatch-count">${SHADES.length} shades</span></div>`;
  }
  if (product.pans) {
    return `<div class="swatches"><span class="mini-palette">${product.pans.map((h) => `<i style="background:${h}"></i>`).join("")}</span><span class="swatch-count">${product.pansLabel || product.pans.length + " shades"}</span></div>`;
  }
  if (product.shades && product.shades.length) {
    const shown = product.shades.slice(0, 5);
    const more = product.shades.length - shown.length;
    const label = more > 0 ? "+" + more : product.shades.length === 1 ? product.shades[0].name : product.shades.length + " shades";
    return `<div class="swatches">${shown.map((s) => `<i style="background:${s.hex}" title="${s.name}"></i>`).join("")}<span class="swatch-count">${label}</span></div>`;
  }
  return "";
}

/* ---------- Product card ---------- */
function productCard(product) {
  const tone = savedTone();
  const shade = product.complexion && tone ? matchedShade(tone.id) : null;
  const isFav = favs().includes(product.id);
  const tag = product.tag === "best" ? "Best seller" : product.tag === "new" ? "New" : "";
  const isPhoto = !product.image.includes("/product-"); // lifestyle photos fill the frame; product shots sit on white
  const note = shade ? `Your shade: ${shade.name}` : tone && isPickFor(product, tone.id) ? "Picked for your skin tone" : "";
  return `
    <article class="card">
      <div class="card-media-wrap">
        <a class="card-media ${isPhoto ? "cover" : ""}" href="product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          ${tag ? `<span class="card-tag">${tag}</span>` : ""}
        </a>
        <button class="fav-btn" aria-label="Save ${product.name} to favourites" aria-pressed="${isFav}" data-fav="${product.id}">${ICONS.heart}</button>
        <button class="quick-add-btn" aria-label="Add ${product.name} to cart" data-quick-add="${product.id}">${ICONS.bagPlus}</button>
      </div>
      <div class="card-body">
        <a class="name" href="product.html?id=${product.id}">${product.name}</a>
        <div class="meta"><span>${money(product.price)}</span><span><span class="stars" aria-hidden="true">★</span> ${product.rating}</span></div>
        ${swatchRow(product)}
        ${note ? `<span class="card-note">${note}</span>` : ""}
      </div>
    </article>`;
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-fav]");
  if (!btn) return;
  const added = toggleFav(btn.dataset.fav);
  btn.setAttribute("aria-pressed", added);
  toast(added ? "Saved to favourites" : "Removed from favourites");
});

/* ---------- Quick add pop-up ----------
   Opens from the cart button on any product card. Lets the customer pick a
   shade and quantity without leaving the page. */
let quickAddReturnFocus = null;
function openQuickAdd(id, trigger) {
  const product = getProduct(id);
  if (!product) return;
  const modal = document.querySelector("[data-quick-add-modal]");
  const tone = savedTone();
  let qty = 1;
  let selected = null;

  let picker = "";
  if (product.complexion) {
    picker = `
      <div class="shade-label"><span>Shade: <strong data-qa-shade-name>Choose a shade</strong></span><span>${SHADES.length} shades</span></div>
      <div class="shade-grid qa-shades" role="radiogroup" aria-label="Shade">
        ${SHADES.map((s) => `<button class="shade ${tone && s.tone === tone.id ? "is-match" : ""}" role="radio" aria-checked="false" aria-label="${s.name}" data-qa-shade="${s.id}" style="background:${s.hex}"></button>`).join("")}
      </div>
      ${tone ? `<p class="shade-hint">Dots mark your ${tone.name.toLowerCase()} shades.</p>` : `<p class="shade-hint">Not sure? <a href="match.html">Find your match</a>.</p>`}`;
  } else if (product.shades) {
    picker = `
      <div class="shade-label"><span>Shade: <strong data-qa-shade-name>${product.shades.length === 1 ? product.shades[0].name : "Choose a shade"}</strong></span></div>
      <div class="colour-grid" role="radiogroup" aria-label="Shade">
        ${product.shades.map((s) => `<button class="colour" role="radio" aria-checked="false" aria-label="${s.name}" title="${s.name}" data-qa-shade="${s.id}" style="background:${s.hex}"></button>`).join("")}
      </div>`;
  } else if (product.pans) {
    picker = `<div class="swatches"><span class="mini-palette">${product.pans.map((h) => `<i style="background:${h}"></i>`).join("")}</span><span class="swatch-count">${product.pansLabel || product.pans.length + " shades"}</span></div>`;
  }

  modal.innerHTML = `
    <header class="modal-head">
      <h2 id="qa-title">Add to cart?</h2>
      <button class="icon-btn" aria-label="Close" data-close-modal>${ICONS.close}</button>
    </header>
    <div class="modal-body">
      <div class="qa-image ${product.image.includes("/product-") ? "" : "cover"}"><img src="${product.image}" alt=""></div>
      <div class="qa-info">
        <p class="qa-name">${product.name}</p>
        <p class="qa-meta">${product.size ? product.size + " · " : ""}<span class="stars" aria-hidden="true">★</span> ${product.rating} (${product.reviews})</p>
        <div class="qa-picker">${picker}</div>
        <p class="field-error" data-qa-error aria-live="polite"></p>
        <div class="qa-row">
          <div class="qty">
            <button data-qa-minus aria-label="Decrease quantity">−</button>
            <output data-qa-qty aria-live="polite">1</output>
            <button data-qa-plus aria-label="Increase quantity">+</button>
          </div>
          <a class="small-link" href="product.html?id=${product.id}">See full details</a>
        </div>
      </div>
    </div>
    <footer class="modal-foot">
      <button class="btn" data-qa-add>Add to cart · <span data-qa-total>${money(product.price)}</span></button>
    </footer>`;

  const err = modal.querySelector("[data-qa-error]");
  const choose = (shadeId) => {
    selected = shadeId;
    modal.querySelectorAll("[data-qa-shade]").forEach((b) => b.setAttribute("aria-checked", b.dataset.qaShade === shadeId));
    const label = modal.querySelector("[data-qa-shade-name]");
    if (label) label.textContent = shadeOf(product, shadeId).name;
    err.textContent = "";
  };
  modal.querySelectorAll("[data-qa-shade]").forEach((b) => b.addEventListener("click", () => choose(b.dataset.qaShade)));
  if (product.complexion && tone) choose(matchedShade(tone.id).id);
  if (product.shades && product.shades.length === 1) choose(product.shades[0].id);

  const setQty = (n) => {
    qty = Math.min(10, Math.max(1, n));
    modal.querySelector("[data-qa-qty]").value = qty;
    modal.querySelector("[data-qa-total]").textContent = money(product.price * qty);
  };
  modal.querySelector("[data-qa-minus]").addEventListener("click", () => setQty(qty - 1));
  modal.querySelector("[data-qa-plus]").addEventListener("click", () => setQty(qty + 1));
  modal.querySelector("[data-qa-add]").addEventListener("click", () => {
    const needsShade = product.complexion || (product.shades && product.shades.length > 1);
    if (needsShade && !selected) { err.textContent = "Choose a shade first"; return; }
    addToCart(product.id, selected, qty);
    closeQuickAdd();
  });

  quickAddReturnFocus = trigger || null;
  modal.hidden = false;
  document.querySelector(".modal-backdrop").hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector("[data-close-modal]").focus();
}
function closeQuickAdd() {
  const modal = document.querySelector("[data-quick-add-modal]");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.querySelector(".modal-backdrop").hidden = true;
  document.body.classList.remove("modal-open");
  if (quickAddReturnFocus) quickAddReturnFocus.focus();
}

/* ---------- Carousel ----------
   Markup: .carousel > [data-prev] + [data-track] + [data-next]
   Arrows sit on both edges and fade when there's nothing more to scroll. */
function initCarousel(root) {
  const track = root.querySelector("[data-track]");
  const prev = root.querySelector("[data-prev]");
  const next = root.querySelector("[data-next]");
  const step = () => {
    const item = track.firstElementChild;
    return item ? item.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0) : track.clientWidth;
  };
  const update = () => {
    root.classList.toggle("no-scroll", track.scrollWidth <= track.clientWidth + 4);
    prev.classList.toggle("at-end", track.scrollLeft <= 4);
    next.classList.toggle("at-end", track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  };
  prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
  next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  root.refresh = () => { track.scrollLeft = 0; update(); };
  update();
  return root;
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  renderCartShell();
  updateCounts();
  renderCart();
  if (typeof initPage === "function") initPage(document.body.dataset.page);
});
