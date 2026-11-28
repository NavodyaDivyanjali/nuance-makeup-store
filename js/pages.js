/* =========================================================
   Page-specific logic. main.js calls initPage(page) with the
   value of <body data-page="...">.
   ========================================================= */

function initPage(page) {
  if (page === "home") initHome();
  if (page === "category") initCategory();
  if (page === "product") initProduct();
  if (page === "match") initMatch();
  if (page === "account") initAccount();
}

/* ---------- Home ---------- */
function initHome() {
  // Shop by category
  const catCarousel = document.querySelector("[data-carousel='categories']");
  catCarousel.querySelector("[data-track]").innerHTML = CATEGORIES.map((c) => `
    <a class="category-tile" href="category.html?cat=${c.id}">
      <div class="photo"><img src="${c.image}" alt="" loading="lazy" style="object-position:${c.focus || "50% 50%"}"></div>
      <div class="label">${c.name}</div>
    </a>`).join("");
  initCarousel(catCarousel);

  // Best sellers / new arrivals
  const prodCarousel = document.querySelector("[data-carousel='products']");
  const track = prodCarousel.querySelector("[data-track]");
  const tabs = document.querySelectorAll(".tab");
  initCarousel(prodCarousel);
  const show = (tag) => {
    track.innerHTML = PRODUCTS.filter((x) => x.tag === tag).slice(0, 8).map(productCard).join("");
    tabs.forEach((t) => t.setAttribute("aria-selected", t.dataset.tab === tag));
    prodCarousel.refresh();
  };
  tabs.forEach((t) => t.addEventListener("click", () => show(t.dataset.tab)));
  show("best");

  // Reviews
  const revCarousel = document.querySelector("[data-carousel='reviews']");
  revCarousel.querySelector("[data-track]").innerHTML = REVIEWS.map((r) => {
    const product = getProduct(r.product);
    const t = getTone(r.tone);
    return `
      <article class="review">
        <img src="${r.photo}" alt="" loading="lazy">
        <div class="body">
          <span class="stars" aria-label="${r.rating} out of 5 stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</span>
          <blockquote>${r.text}</blockquote>
          <div class="who">
            <strong>${r.name}</strong>
            <span class="tone-chip"><i style="background:${t.hex}"></i>${t.name} skin · bought ${r.shade}</span>
            <a href="product.html?id=${product.id}">${product.name}</a>
          </div>
        </div>
      </article>`;
  }).join("");
  initCarousel(revCarousel);
}

/* ---------- Category ---------- */
function initCategory() {
  const catId = params.get("cat");
  const showFavs = params.get("favourites") === "1";
  const query = (params.get("q") || "").trim();
  const cat = getCategory(catId);
  let onlyMine = false;

  const title = query ? `Results for "${query}"` : showFavs ? "Favourites" : cat ? cat.name : "Shop all";
  document.querySelector("[data-title]").textContent = title;
  document.querySelector("[data-title]").classList.toggle("is-search", !!query);
  document.title = `${title} | ${BRAND.name}`;

  const chips = [`<a class="chip" href="category.html" ${!cat && !showFavs && !query ? 'aria-current="page"' : ""}>All</a>`]
    .concat(CATEGORIES.map((c) => `<a class="chip" href="category.html?cat=${c.id}" ${c.id === catId ? 'aria-current="page"' : ""}>${c.name}</a>`));
  document.querySelector("[data-filters]").innerHTML = chips.join("");

  const banner = document.querySelector("[data-tone-banner]");
  function renderBanner() {
    const tone = savedTone();
    banner.hidden = !tone;
    if (!tone) return;
    banner.innerHTML = `
      <span><span class="swatch" style="background:${tone.hex}"></span>Your skin tone: <strong>${tone.name}</strong></span>
      <span class="banner-actions">
        <button class="chip" aria-pressed="${onlyMine}" data-only-mine>Only show my picks</button>
        <a class="chip" href="match.html">Change</a>
        <button class="chip" data-clear-tone>Clear</button>
      </span>`;
    banner.querySelector("[data-only-mine]").addEventListener("click", () => { onlyMine = !onlyMine; renderBanner(); render(); });
    banner.querySelector("[data-clear-tone]").addEventListener("click", () => {
      clearMatch();
      onlyMine = false;
      renderBanner();
      render();
      renderCart();
      toast("Skin tone cleared");
    });
  }

  const grid = document.querySelector("[data-grid]");
  function render() {
    const tone = savedTone();
    let list = query ? searchProducts(query) : PRODUCTS;
    if (showFavs) list = list.filter((x) => favs().includes(x.id));
    else if (cat) list = list.filter((x) => x.category === cat.id);
    if (onlyMine && tone) list = list.filter((x) => suitsTone(x, tone.id));
    grid.innerHTML = list.length
      ? list.map(productCard).join("")
      : `<p class="empty">${showFavs ? "Nothing saved yet. Tap the heart on any product to keep it here." : query ? `No products found for "${query.replace(/[<>&"]/g, "")}". Try "lipstick", "blush" or "brush".` : "No products match these filters."}</p>`;
  }
  renderBanner();
  render();
}

/* ---------- Product ---------- */
function initProduct() {
  const product = getProduct(params.get("id")) || PRODUCTS[0];
  const cat = getCategory(product.category);
  const tone = savedTone();
  document.title = `${product.name} | ${BRAND.name}`;

  document.querySelector("[data-breadcrumb]").innerHTML =
    `<a href="index.html">Home</a> / <a href="category.html?cat=${cat.id}">${cat.name}</a> / ${product.name}`;

  // Gallery: product shot plus its own detail photos (or the category photo if it has none)
  const extras = product.gallery.length ? product.gallery : [cat.image];
  const gallery = [product.image, ...extras].map((src) => ({ src, contain: src.includes("/product-") }));
  const main = document.querySelector("[data-main-image]");
  const thumbs = document.querySelector("[data-thumbs]");
  const setImage = (i) => {
    main.classList.toggle("cover", !gallery[i].contain);
    main.innerHTML = `<img src="${gallery[i].src}" alt="${product.name}, image ${i + 1}">`;
    thumbs.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-current", i === j));
  };
  thumbs.innerHTML = gallery.map((g, i) => `<button aria-label="Show image ${i + 1}"><img src="${g.src}" alt=""></button>`).join("");
  thumbs.querySelectorAll("button").forEach((b, i) => b.addEventListener("click", () => setImage(i)));
  setImage(0);

  // Info
  document.querySelector("[data-name]").textContent = product.name;
  document.querySelector("[data-size]").textContent = product.size;
  document.querySelector("[data-rating]").innerHTML = `<span class="stars" aria-hidden="true">★★★★★</span> ${product.rating} (${product.reviews} reviews)`;
  document.querySelector("[data-description]").textContent = product.description;
  document.querySelector("[data-price]").textContent = money(product.price);

  // Shades
  const shadeBox = document.querySelector("[data-shades]");
  const warning = document.querySelector("[data-match-warning]");
  let selected = null;
  const toneNote = tone && !product.complexion
    ? `<p class="shade-hint">${suitsTone(product, tone.id)
        ? (isPickFor(product, tone.id) ? `One of our picks for ${tone.name.toLowerCase()} skin.` : "")
        : `Not one of our picks for ${tone.name.toLowerCase()} skin. <a href="match.html">See your picks</a>`}</p>`
    : "";

  if (product.complexion) {
    const mine = tone ? matchedShade(tone.id) : null;
    shadeBox.innerHTML = `
      <div class="shade-label"><span>Shade: <strong data-shade-name>Choose a shade</strong></span><span>${SHADES.length} shades</span></div>
      <div class="shade-grid" role="radiogroup" aria-label="Shade">
        ${SHADES.map((s) => `<button class="shade ${tone && s.tone === tone.id ? "is-match" : ""}" role="radio" aria-checked="false"
            aria-label="${s.name}" data-shade="${s.id}" style="background:${s.hex}"></button>`).join("")}
      </div>
      <p class="shade-hint">${tone
        ? `Dots mark the shades for your ${tone.name.toLowerCase()} skin tone. We've picked ${mine.name} for you.`
        : `Not sure? <a href="match.html">Find your match</a> in three steps.`}</p>`;
  } else if (product.shades) {
    shadeBox.innerHTML = `
      <div class="shade-label"><span>Shade: <strong data-shade-name>${product.shades.length === 1 ? product.shades[0].name : "Choose a shade"}</strong></span><span>${product.shades.length} ${product.shades.length === 1 ? "shade" : "shades"}</span></div>
      <div class="colour-grid" role="radiogroup" aria-label="Shade">
        ${product.shades.map((s) => `<button class="colour" role="radio" aria-checked="false" aria-label="${s.name}" title="${s.name}" data-shade="${s.id}" style="background:${s.hex}"></button>`).join("")}
      </div>${toneNote}`;
  } else if (product.pans) {
    shadeBox.innerHTML = `
      <div class="shade-label"><span>What's inside</span><span>${product.pansLabel || product.pans.length + " shades"}</span></div>
      <div class="palette-preview" style="--pan-cols:${product.pans.length <= 6 ? product.pans.length : Math.ceil(product.pans.length / 2)}">${product.pans.map((h) => `<i style="background:${h}"></i>`).join("")}</div>${toneNote}`;
  } else {
    shadeBox.innerHTML = toneNote;
  }

  const choose = (id) => {
    selected = id;
    const s = shadeOf(product, id);
    shadeBox.querySelectorAll("[data-shade]").forEach((b) => b.setAttribute("aria-checked", b.dataset.shade === id));
    shadeBox.querySelector("[data-shade-name]").textContent = s.name;
    const off = product.complexion && tone && s.tone !== tone.id;
    warning.classList.toggle("show", !!off);
    if (off) warning.textContent = `${s.name} is outside your ${tone.name.toLowerCase()} match. It may look lighter or darker on you.`;
  };
  shadeBox.querySelectorAll("[data-shade]").forEach((b) => b.addEventListener("click", () => choose(b.dataset.shade)));
  if (product.complexion && tone) choose(matchedShade(tone.id).id);
  if (product.shades && product.shades.length === 1) choose(product.shades[0].id);

  // Quantity and add to cart
  let qty = 1;
  const out = document.querySelector("[data-qty]");
  document.querySelector("[data-minus]").addEventListener("click", () => { qty = Math.max(1, qty - 1); out.value = qty; });
  document.querySelector("[data-plus]").addEventListener("click", () => { qty = Math.min(10, qty + 1); out.value = qty; });
  document.querySelector("[data-add]").addEventListener("click", () => {
    const needsShade = product.complexion || (product.shades && product.shades.length > 1);
    if (needsShade && !selected) { toast("Choose a shade first"); return; }
    addToCart(product.id, selected, qty);
    openCart();
  });

  // Accordion copy
  const suitedNames = (product.suits || TONES.map((t) => t.id)).map((id) => getTone(id).name.toLowerCase());
  document.querySelector("[data-find-shade]").innerHTML = product.complexion
    ? `Each skin tone has four shades: 1 for cool undertones, 2 for neutral and 3 for warm, with 4 a step deeper. <a href="match.html">Take the shade quiz</a>.`
    : `Recommended for ${suitedNames.length === TONES.length ? "every skin tone" : suitedNames.join(", ") + " skin"}.`;

  // Related products
  document.querySelector("[data-related]").innerHTML = PRODUCTS
    .filter((x) => x.category === product.category && x.id !== product.id).slice(0, 4).map(productCard).join("");
}

/* ---------- Match ---------- */
function initMatch() {
  const grid = document.querySelector("[data-tones]");
  const under = document.querySelector("[data-undertone]");
  const results = document.querySelector("[data-results]");
  const steps = document.querySelectorAll(".progress li");
  const clearBtn = document.querySelector("[data-clear-match]");
  let toneId = store.get("tone", null);

  const setStep = (n) => steps.forEach((li, i) => {
    li.classList.toggle("active", i === n);
    li.classList.toggle("done", i < n);
  });

  grid.innerHTML = TONES.map((t) => `
    <button class="tone-card" role="radio" aria-checked="${t.id === toneId}" data-tone="${t.id}">
      <span class="tone-face"><img src="${t.photo}" alt="" loading="lazy"></span>
      <span class="tone-swatch" style="background:${t.hex}"></span>
      <span class="name">${t.name}</span>
      <span class="note">${t.note}</span>
    </button>`).join("");

  grid.querySelectorAll(".tone-card").forEach((b) => b.addEventListener("click", () => {
    toneId = b.dataset.tone;
    store.set("tone", toneId);
    grid.querySelectorAll(".tone-card").forEach((x) => x.setAttribute("aria-checked", x === b));
    under.classList.add("show");
    clearBtn.hidden = false;
    setStep(1);
    under.scrollIntoView({ behavior: "smooth", block: "center" });
  }));

  under.querySelectorAll("[data-under]").forEach((b) => b.addEventListener("click", () => {
    store.set("undertone", b.dataset.under);
    under.querySelectorAll("[data-under]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    showResults();
  }));

  // Clear the saved match and start over with no input
  clearBtn.addEventListener("click", () => {
    clearMatch();
    toneId = null;
    grid.querySelectorAll(".tone-card").forEach((x) => x.setAttribute("aria-checked", "false"));
    under.querySelectorAll("[data-under]").forEach((x) => x.setAttribute("aria-pressed", "false"));
    under.classList.remove("show");
    results.classList.remove("show");
    clearBtn.hidden = true;
    setStep(0);
    renderCart();
    toast("Skin tone cleared");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function showResults() {
    const tone = getTone(toneId);
    const shade = matchedShade(tone.id);
    setStep(2);
    results.classList.add("show");
    results.querySelector("[data-summary]").innerHTML = `
      <span class="big-swatch" style="background:${shade.hex}"></span>
      <div>
        <h2>Your match: ${shade.name}</h2>
        <p>${tone.name} skin, ${store.get("undertone", "neutral")} undertone. We'll use this shade across the site and check your cart against it.</p>
      </div>`;
    const complexion = PRODUCTS.filter((x) => x.complexion);
    // Up to 3 picks each from lips, eyes and cheeks that suit this tone (nails and tools aren't tone-specific)
    const colour = ["lips", "eyes", "cheeks"].flatMap((c) =>
      PRODUCTS.filter((x) => x.category === c && isPickFor(x, tone.id)).slice(0, 3));
    results.querySelector("[data-complexion]").innerHTML = complexion.map(productCard).join("");
    results.querySelector("[data-colour]").innerHTML = colour.map(productCard).join("");
    updateCounts();
    renderCart();
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.querySelector("[data-add-all]").addEventListener("click", () => {
    const shade = matchedShade(toneId);
    PRODUCTS.filter((x) => x.complexion).forEach((x) => addToCart(x.id, shade.id, 1, true));
    toast(`Added all complexion products in ${shade.name}`);
    openCart();
  });

  // Returning visitor with a saved match
  clearBtn.hidden = !toneId;
  if (toneId && store.get("undertone", null)) {
    under.classList.add("show");
    under.querySelectorAll("[data-under]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.under === store.get("undertone")));
    showResults();
    window.scrollTo(0, 0);
  } else if (toneId) {
    under.classList.add("show");
    setStep(1);
  } else {
    setStep(0);
  }
}

/* ---------- Log in / create account (not connected to a backend) ---------- */
function initAccount() {
  const form = document.querySelector("[data-auth-form]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach((input) => {
      const err = input.parentElement.querySelector(".field-error");
      let msg = "";
      if (!input.value.trim()) msg = "This field is required";
      else if (input.type === "email" && !/^\S+@\S+\.\S+$/.test(input.value)) msg = "Enter a valid email address";
      else if (input.name === "password" && input.value.length < 8 && form.dataset.authForm === "signup") msg = "Use at least 8 characters";
      else if (input.name === "confirm" && input.value !== form.querySelector("[name='password']").value) msg = "Passwords don't match";
      err.textContent = msg;
      input.setAttribute("aria-invalid", !!msg);
      if (msg) ok = false;
    });
    if (ok) toast("Accounts aren't connected yet. This is a design preview.");
  });
  form.querySelectorAll("input").forEach((input) => input.addEventListener("input", () => {
    const err = input.parentElement.querySelector(".field-error");
    if (err) err.textContent = "";
    input.removeAttribute("aria-invalid");
  }));
}
