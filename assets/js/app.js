/* ============================================================
   Allô USA — Logique du site (ne pas modifier sauf besoin)
   ============================================================ */

/* ---------- Utilitaires ---------- */

function formatPrice(n) {
  const s = Number(n).toLocaleString("fr-FR"); // 25 000
  return CONFIG.currencyPosition === "before"
    ? `${CONFIG.currency}${s}`
    : `${s} ${CONFIG.currency}`;
}

function getCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function productsByCategory(slug) {
  return PRODUCTS.filter((p) => p.category === slug);
}

/* Lien WhatsApp avec message pré-rempli */
function waLink(text) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}

function orderLink(product) {
  const cat = getCategory(product.category);
  const msg =
    `Bonjour ${CONFIG.siteName} 👋\n` +
    `Je souhaite commander :\n` +
    `• ${product.name}\n` +
    `• Prix : ${formatPrice(product.price)}\n` +
    (cat ? `• Catégorie : ${cat.name}\n` : "") +
    `\nEst-ce disponible ?`;
  return waLink(msg);
}

/* Image de secours élégante (dégradé + emoji) si aucune photo fournie */
const PLACEHOLDER_PALETTES = [
  ["#0A3161", "#123f7a"],
  ["#B31942", "#7a1230"],
  ["#0f4c92", "#0A3161"],
];

function genPlaceholder(label, emoji, index = 0) {
  const [c1, c2] = PLACEHOLDER_PALETTES[index % PLACEHOLDER_PALETTES.length];
  const safe = (label || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='640'>` +
    `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>` +
    `<stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/>` +
    `</linearGradient></defs>` +
    `<rect width='640' height='640' fill='url(#g)'/>` +
    `<text x='50%' y='44%' font-size='210' text-anchor='middle' dominant-baseline='central'>${emoji || "🛍️"}</text>` +
    `<text x='50%' y='74%' font-size='30' fill='#ffffff' fill-opacity='0.9' text-anchor='middle' font-family='Arial, sans-serif' font-weight='600'>${safe}</text>` +
    `</svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

/* Retourne la liste d'images d'un produit (ou des placeholders) */
function productImages(product) {
  if (product.images && product.images.length) return product.images;
  // 3 variantes de couleur pour donner une petite galerie
  return [0, 1, 2].map((i) => genPlaceholder(product.name, product.emoji, i));
}

function categoryImage(cat) {
  return genPlaceholder(cat.name, cat.emoji, CATEGORIES.indexOf(cat));
}

/* ---------- En-tête & pied de page (injectés partout) ---------- */

function renderHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const page = document.body.dataset.page;
  const isCat = page === "categories" || page === "category";
  el.innerHTML = `
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="Accueil ${CONFIG.siteName}">
        <span class="brand-mark"><span class="brand-star">★</span></span>
        <span class="brand-name">Allô <span>USA</span></span>
      </a>

      <button class="nav-toggle" aria-label="Ouvrir le menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>

      <nav class="nav">
        <a href="index.html" class="${page === "home" ? "active" : ""}">Accueil</a>
        <a href="categories.html" class="${isCat ? "active" : ""}">Catégories</a>
        <a href="apropos.html" class="${page === "about" ? "active" : ""}">À propos</a>
        <a href="contact.html" class="${page === "contact" ? "active" : ""}">Contact</a>
        <a href="${waLink(`Bonjour ${CONFIG.siteName} 👋, j'ai une question.`)}"
           class="nav-wa" target="_blank" rel="noopener">
           <span class="wa-ico">${waIcon()}</span> WhatsApp
        </a>
      </nav>
    </div>
  </header>`;

  const toggle = el.querySelector(".nav-toggle");
  const nav = el.querySelector(".nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  const year = new Date().getFullYear();
  el.innerHTML = `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <a class="brand brand--light" href="index.html">
          <span class="brand-mark"><span class="brand-star">★</span></span>
          <span class="brand-name">Allô <span>USA</span></span>
        </a>
        <p class="footer-tag">Les meilleurs produits authentiques importés des États-Unis, directement chez vous.</p>
      </div>
      <div>
        <h4>Navigation</h4>
        <a href="index.html">Accueil</a>
        <a href="categories.html">Catégories</a>
        <a href="apropos.html">À propos</a>
        <a href="contact.html">Contact</a>
      </div>
      <div>
        <h4>Nous contacter</h4>
        <a href="${waLink(`Bonjour ${CONFIG.siteName} 👋`)}" target="_blank" rel="noopener">WhatsApp</a>
        ${CONFIG.instagram ? `<a href="${CONFIG.instagram}" target="_blank" rel="noopener">Instagram</a>` : ""}
        ${CONFIG.tiktok ? `<a href="${CONFIG.tiktok}" target="_blank" rel="noopener">TikTok</a>` : ""}
        ${CONFIG.phoneDisplay ? `<a href="tel:${CONFIG.phoneDisplay.replace(/\s/g, "")}">${CONFIG.phoneDisplay}</a>` : ""}
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">© ${year} ${CONFIG.siteName}. Tous droits réservés.</div>
    </div>
  </footer>`;
}

/* ---------- Composants ---------- */

function waIcon() {
  return `<svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-1.6c1.7.9 3.6 1.4 5.7 1.4 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-4.9 1 1-4.8-.3-.4A9.7 9.7 0 0 1 6.3 15C6.3 9.6 10.6 5.3 16 5.3S25.7 9.6 25.7 15 21.4 24.8 16 24.8zm5.5-7.3c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5s0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1 2.1 3.3 5.2 4.6c.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.3z"/></svg>`;
}

function productCard(product) {
  const img = productImages(product)[0];
  const badge = product.badge ? `<span class="tag tag--badge">${product.badge}</span>` : "";
  const stock = product.available
    ? `<span class="tag tag--in">En stock</span>`
    : `<span class="tag tag--out">Rupture</span>`;
  return `
  <a class="card product-card" href="product.html?id=${encodeURIComponent(product.id)}">
    <div class="product-thumb">
      <img src="${img}" alt="${product.name}" loading="lazy">
      <div class="thumb-tags">${badge}${stock}</div>
    </div>
    <div class="product-body">
      <h3 class="product-name">${product.name}</h3>
      <div class="product-price">${formatPrice(product.price)}</div>
    </div>
  </a>`;
}

function categoryCard(cat) {
  const count = productsByCategory(cat.slug).length;
  return `
  <a class="card category-card" href="category.html?cat=${encodeURIComponent(cat.slug)}">
    <div class="category-media">
      <img src="${categoryImage(cat)}" alt="${cat.name}" loading="lazy">
      <span class="category-emoji">${cat.emoji}</span>
    </div>
    <div class="category-body">
      <h3>${cat.name}</h3>
      <p>${cat.tagline}</p>
      <span class="category-count">${count} produit${count > 1 ? "s" : ""}</span>
    </div>
  </a>`;
}

/* Petite tuile catégorie compacte (pour l'accueil) */
function categoryChip(cat) {
  return `
  <a class="cat-chip" href="category.html?cat=${encodeURIComponent(cat.slug)}">
    <span class="cat-chip-emoji">${cat.emoji}</span>
    <span class="cat-chip-name">${cat.name}</span>
  </a>`;
}

/* ---------- Pages ---------- */

function initHome() {
  const top = document.getElementById("top-ventes");
  if (top) {
    const featured = PRODUCTS.filter((p) => p.featured);
    top.innerHTML = featured.map(productCard).join("");
  }
  const chips = document.getElementById("home-categories");
  if (chips) {
    chips.innerHTML = CATEGORIES.map(categoryChip).join("");
  }
}

function initCategoriesPage() {
  const grid = document.getElementById("all-categories");
  if (grid) grid.innerHTML = CATEGORIES.map(categoryCard).join("");
}

function initCategoryPage() {
  const params = new URLSearchParams(location.search);
  const slug = params.get("cat");
  const cat = getCategory(slug);

  const titleEl = document.getElementById("category-title");
  const subEl = document.getElementById("category-sub");
  const grid = document.getElementById("category-products");
  const crumbEl = document.getElementById("category-crumb");

  if (!cat) {
    if (titleEl) titleEl.textContent = "Catégorie introuvable";
    if (grid)
      grid.innerHTML = `<p class="empty">Cette catégorie n'existe pas. <a href="categories.html">Voir toutes les catégories</a>.</p>`;
    return;
  }

  document.title = `${cat.name} — ${CONFIG.siteName}`;
  if (titleEl) titleEl.innerHTML = `${cat.emoji} ${cat.name}`;
  if (subEl) subEl.textContent = cat.tagline;
  if (crumbEl) crumbEl.textContent = cat.name;

  const items = productsByCategory(cat.slug);
  if (!items.length) {
    grid.innerHTML = `
      <div class="empty">
        <p>Aucun produit dans cette catégorie pour le moment.</p>
        <a class="btn btn-wa" href="${waLink(
          `Bonjour ${CONFIG.siteName} 👋, avez-vous des produits dans la catégorie « ${cat.name} » ?`
        )}" target="_blank" rel="noopener">${waIcon()} Demander sur WhatsApp</a>
      </div>`;
    return;
  }
  grid.innerHTML = items.map(productCard).join("");
}

function initProductPage() {
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const product = getProduct(id);
  const wrap = document.getElementById("product-detail");
  if (!wrap) return;

  if (!product) {
    wrap.innerHTML = `<p class="empty">Produit introuvable. <a href="categories.html">Retour aux catégories</a>.</p>`;
    return;
  }

  const cat = getCategory(product.category);
  document.title = `${product.name} — ${CONFIG.siteName}`;

  const imgs = productImages(product);
  const badge = product.badge ? `<span class="tag tag--badge">${product.badge}</span>` : "";
  const stock = product.available
    ? `<span class="stock stock--in">✔ Disponible — En stock</span>`
    : `<span class="stock stock--out">✖ Rupture de stock</span>`;

  wrap.innerHTML = `
    <nav class="breadcrumb">
      <a href="index.html">Accueil</a>
      <span>/</span>
      <a href="category.html?cat=${cat ? cat.slug : ""}">${cat ? cat.name : "Catégorie"}</a>
      <span>/</span>
      <b>${product.name}</b>
    </nav>

    <div class="product-detail">
      <div class="gallery">
        <div class="gallery-main">
          <img id="gallery-main-img" src="${imgs[0]}" alt="${product.name}">
        </div>
        <div class="gallery-thumbs">
          ${imgs
            .map(
              (src, i) =>
                `<button class="gallery-thumb ${i === 0 ? "active" : ""}" data-src="${src}" aria-label="Photo ${i + 1}">
                   <img src="${src}" alt="${product.name} ${i + 1}">
                 </button>`
            )
            .join("")}
        </div>
      </div>

      <div class="product-info">
        <div class="pi-tags">${badge}</div>
        <h1 class="pi-name">${product.name}</h1>
        <div class="pi-price">${formatPrice(product.price)}</div>
        ${stock}
        <p class="pi-desc">${product.description}</p>

        <a class="btn btn-wa btn-lg" href="${orderLink(product)}" target="_blank" rel="noopener">
          ${waIcon()} Commander sur WhatsApp
        </a>
        <p class="pi-hint">Cliquez pour ouvrir WhatsApp avec un message prêt à envoyer.</p>

        <a class="pi-back" href="category.html?cat=${cat ? cat.slug : ""}">← Voir plus de ${cat ? cat.name.toLowerCase() : "produits"}</a>
      </div>
    </div>

    <section class="related">
      <h2 class="section-title">Vous aimerez aussi</h2>
      <div class="product-grid" id="related-products"></div>
    </section>
  `;

  // Galerie interactive
  const mainImg = wrap.querySelector("#gallery-main-img");
  wrap.querySelectorAll(".gallery-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      mainImg.src = btn.dataset.src;
      wrap.querySelectorAll(".gallery-thumb").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Produits similaires
  const related = productsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);
  const relatedEl = wrap.querySelector("#related-products");
  if (relatedEl) {
    relatedEl.innerHTML = related.length
      ? related.map(productCard).join("")
      : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4).map(productCard).join("");
  }
}

function initContactPage() {
  const el = document.getElementById("contact-cards");
  if (!el) return;
  const items = [];

  items.push(`
    <a class="contact-card contact-card--wa" href="${waLink(`Bonjour ${CONFIG.siteName} 👋`)}" target="_blank" rel="noopener">
      <span class="contact-ico">${waIcon()}</span>
      <span class="contact-txt"><b>WhatsApp</b><small>Commandez & discutez avec nous</small></span>
    </a>`);

  if (CONFIG.phoneDisplay) {
    items.push(`
      <a class="contact-card" href="tel:${CONFIG.phoneDisplay.replace(/\s/g, "")}">
        <span class="contact-ico">📞</span>
        <span class="contact-txt"><b>Téléphone</b><small>${CONFIG.phoneDisplay}</small></span>
      </a>`);
  }
  if (CONFIG.instagram) {
    items.push(`
      <a class="contact-card" href="${CONFIG.instagram}" target="_blank" rel="noopener">
        <span class="contact-ico">📸</span>
        <span class="contact-txt"><b>Instagram</b><small>Suivez nos nouveautés</small></span>
      </a>`);
  }
  if (CONFIG.tiktok) {
    items.push(`
      <a class="contact-card" href="${CONFIG.tiktok}" target="_blank" rel="noopener">
        <span class="contact-ico">🎵</span>
        <span class="contact-txt"><b>TikTok</b><small>Nos vidéos produits</small></span>
      </a>`);
  }
  if (CONFIG.email) {
    items.push(`
      <a class="contact-card" href="mailto:${CONFIG.email}">
        <span class="contact-ico">✉️</span>
        <span class="contact-txt"><b>E-mail</b><small>${CONFIG.email}</small></span>
      </a>`);
  }
  if (CONFIG.address) {
    items.push(`
      <div class="contact-card">
        <span class="contact-ico">📍</span>
        <span class="contact-txt"><b>Adresse</b><small>${CONFIG.address}</small></span>
      </div>`);
  }

  el.innerHTML = items.join("");
}

/* ---------- Démarrage ---------- */

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  const page = document.body.dataset.page;
  if (page === "home") initHome();
  else if (page === "categories") initCategoriesPage();
  else if (page === "category") initCategoryPage();
  else if (page === "product") initProductPage();
  else if (page === "contact") initContactPage();
});
