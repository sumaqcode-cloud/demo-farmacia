/**
 * Catalog JS - 09 Farmacia Template
 * Categorías, filtros de catálogo y promociones.
 */

document.addEventListener('DOMContentLoaded', () => {
    const config = window.siteConfig;
    if (!config) return;

    renderCategories(config);
    renderFilters(config);
    renderProducts(config, 'all');
    renderPromotions(config);
});

/* Imagen de respaldo si falta un archivo en assets/ */
const FALLBACK_IMAGE = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#e4f4fb"/>
  <circle cx="200" cy="140" r="64" fill="#ffffff"/>
  <rect x="190" y="108" width="20" height="64" rx="5" fill="#0077b6"/>
  <rect x="168" y="130" width="64" height="20" rx="5" fill="#0077b6"/>
  <text x="200" y="250" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#5c7c8e">Imagen de referencia</text>
</svg>`);

const escapeHtml = (value) => (window.SiteUtils?.escapeHtml
    ? window.SiteUtils.escapeHtml(value)
    : String(value ?? ''));

const whatsappUrl = (message) => (window.SiteUtils?.whatsappUrl
    ? window.SiteUtils.whatsappUrl(message)
    : `https://wa.me/?text=${encodeURIComponent(message || '')}`);

/* =========================================================
   Categorías
   ========================================================= */
function renderCategories(config) {
    const container = document.getElementById('categories-list');
    if (!container) return;

    container.innerHTML = config.categories.map((cat) => {
        const count = config.products.filter((product) => product.category === cat.id).length;

        return `
            <button class="category-card" type="button" data-category="${escapeHtml(cat.id)}">
                <span class="category-img">
                    <img src="${escapeHtml(cat.image)}" alt="" width="104" height="104" loading="lazy" decoding="async">
                </span>
                <span class="category-name">${escapeHtml(cat.name)}</span>
                <span class="category-count">${count} ${count === 1 ? 'producto' : 'productos'}</span>
            </button>
        `;
    }).join('');

    container.querySelectorAll('.category-card').forEach((card) => {
        card.addEventListener('click', () => applyCategoryFilter(card.dataset.category));
    });

    applyImageFallbacks(container);
}

/* =========================================================
   Filtros
   ========================================================= */
function renderFilters(config) {
    const container = document.querySelector('.filter-controls');
    if (!container) return;

    const usedCategories = config.categories.filter((cat) =>
        config.products.some((product) => product.category === cat.id)
    );

    container.innerHTML = `
        <button class="filter-btn is-active" type="button" data-filter="all" aria-pressed="true">Todos</button>
        ${usedCategories.map((cat) => `
            <button class="filter-btn" type="button" data-filter="${escapeHtml(cat.id)}" aria-pressed="false">${escapeHtml(cat.name)}</button>
        `).join('')}
    `;

    container.addEventListener('click', (event) => {
        const button = event.target.closest('.filter-btn');
        if (!button) return;
        setActiveFilter(button.dataset.filter);
        renderProducts(config, button.dataset.filter);
    });
}

function setActiveFilter(filter) {
    const buttons = document.querySelectorAll('.filter-btn');
    let activeButton = null;

    buttons.forEach((button) => {
        const isActive = button.dataset.filter === filter;
        button.classList.toggle('is-active', isActive);
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
        if (isActive) activeButton = button;
    });

    const bar = activeButton?.closest('.filter-controls');
    if (bar && bar.scrollWidth > bar.clientWidth) {
        const buttonRect = activeButton.getBoundingClientRect();
        const barRect = bar.getBoundingClientRect();
        const offset = (buttonRect.left - barRect.left) - (bar.clientWidth - buttonRect.width) / 2;
        bar.scrollBy({ left: offset, behavior: 'smooth' });
    }
}

function applyCategoryFilter(filter) {
    setActiveFilter(filter);
    renderProducts(window.siteConfig, filter);

    const section = document.getElementById('productos');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* =========================================================
   Productos
   ========================================================= */
function renderProducts(config, filter) {
    const container = document.getElementById('products-list');
    if (!container) return;

    const filtered = filter === 'all'
        ? config.products
        : config.products.filter((product) => product.category === filter);

    if (filtered.length === 0) {
        container.innerHTML = `
            <p class="products-empty">No hay productos disponibles en esta categoría por el momento. Escríbenos por WhatsApp y te ayudamos a encontrarlo.</p>
        `;
        return;
    }

    container.innerHTML = filtered.map((product) => {
        const message = (config.messages.product || 'Hola, deseo consultar por el medicamento: ') + product.name;

        return `
            <article class="product-card">
                <div class="product-image">
                    ${product.featured ? '<span class="product-badge">Destacado</span>' : ''}
                    <img src="${escapeHtml(product.image)}"
                         alt="${escapeHtml(product.name)}"
                         width="640" height="480" loading="lazy" decoding="async">
                </div>
                <div class="product-body">
                    <span class="product-cat">${escapeHtml(getCategoryName(config, product.category))}</span>
                    <h3>${escapeHtml(product.name)}</h3>
                    <p class="product-desc">${escapeHtml(product.description)}</p>
                    <div class="product-footer">
                        <span class="product-price">
                            ${product.price ? `S/ ${escapeHtml(product.price)}` : 'Consultar'}
                            <small>${product.price ? 'Precio referencial' : 'Stock por confirmar'}</small>
                        </span>
                        <a class="btn-buy-ws"
                           href="${whatsappUrl(message)}"
                           target="_blank" rel="noopener"
                           aria-label="Consultar ${escapeHtml(product.name)} por WhatsApp">
                            <svg class="icon" aria-hidden="true"><use href="#i-whatsapp"/></svg>
                        </a>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    applyImageFallbacks(container);
}

function getCategoryName(config, id) {
    const category = config.categories.find((cat) => cat.id === id);
    return category ? category.name : id;
}

/* =========================================================
   Promociones
   ========================================================= */
function renderPromotions(config) {
    const container = document.getElementById('promos-list');
    if (!container) return;

    if (!Array.isArray(config.promotions) || config.promotions.length === 0) {
        const section = document.querySelector('.promos-section');
        if (section) section.style.display = 'none';
        return;
    }

    container.innerHTML = config.promotions.map((promo, index) => `
        <article class="promo-card" data-promo-index="${index}">
            <span class="promo-tag">${escapeHtml(promo.tag || 'Promoción de salud')}</span>
            <h3>${escapeHtml(promo.title)}</h3>
            <p>${escapeHtml(promo.description)}</p>
            ${promo.validUntil ? `<span class="promo-valid">${escapeHtml(promo.validUntil)}</span>` : ''}
            <a href="#" class="button" data-whatsapp="general">Aprovechar ahora</a>
        </article>
    `).join('');

    container.querySelectorAll('.promo-card').forEach((card) => {
        const promo = config.promotions[Number(card.dataset.promoIndex)];
        if (!promo || !promo.image) return;
        const safeUrl = String(promo.image).replace(/["'\\\n\r]/g, '');
        card.style.backgroundImage = `url("${safeUrl}")`;
    });

    if (window.SiteUtils) window.SiteUtils.applyWhatsAppLinks(container);
}

/* =========================================================
   Imágenes de respaldo
   ========================================================= */
function applyImageFallbacks(root) {
    root.querySelectorAll('img').forEach((img) => {
        img.addEventListener('error', () => {
            img.src = FALLBACK_IMAGE;
            img.classList.add('is-fallback');
        }, { once: true });
    });
}
