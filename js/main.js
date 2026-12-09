/**
 * Main JS - 09 Farmacia Template
 * Configuración, menú móvil, enlaces de WhatsApp y utilidades compartidas.
 */

document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    loadConfig();
    initMobileMenu();
    initNavHighlight();
    updateFooterYear();
}

/* =========================================================
   Utilidades compartidas (las usa catalog.js)
   ========================================================= */
window.SiteUtils = {
    whatsappUrl(message) {
        const config = window.siteConfig || {};
        const text = message || config.messages?.general || '';
        return `https://wa.me/${config.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
    },

    applyWhatsAppLinks(root = document) {
        const config = window.siteConfig;
        if (!config) return;

        root.querySelectorAll('[data-whatsapp]').forEach((el) => {
            if (el.classList.contains('btn-buy-ws')) return;
            const type = el.getAttribute('data-whatsapp');
            const message = config.messages?.[type] || config.messages?.general || '';
            el.setAttribute('href', this.whatsappUrl(message));
            el.setAttribute('target', '_blank');
            el.setAttribute('rel', 'noopener');
        });
    },

    escapeHtml(value) {
        return String(value ?? '').replace(/[&<>"']/g, (char) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[char]));
    }
};

/* =========================================================
   Configuración del sitio
   ========================================================= */
function loadConfig() {
    const config = window.siteConfig;
    if (!config) return;

    document.querySelectorAll('[data-config]').forEach((el) => {
        const key = el.getAttribute('data-config');
        if (config[key] !== undefined && config[key] !== '') {
            el.textContent = config[key];
        }
    });

    document.querySelectorAll('[data-phone-link]').forEach((el) => {
        if (config.phone) el.href = `tel:${config.phone}`;
    });

    document.querySelectorAll('[data-email-link]').forEach((el) => {
        if (config.email) el.href = `mailto:${config.email}`;
    });

    renderSchedule(config);
    renderMap(config);
    renderSocialLinks(config);
    window.SiteUtils.applyWhatsAppLinks(document);
}

function renderSchedule(config) {
    const scheduleList = document.getElementById('schedule-list');
    if (!scheduleList || !Array.isArray(config.schedule)) return;

    scheduleList.innerHTML = config.schedule.map(([day, hours]) => `
        <li><span>${window.SiteUtils.escapeHtml(day)}</span><span>${window.SiteUtils.escapeHtml(hours)}</span></li>
    `).join('');
}

function renderMap(config) {
    const mapWrap = document.getElementById('map-wrap');
    if (!mapWrap || !config.mapEmbedUrl) return;

    const iframe = document.createElement('iframe');
    iframe.src = config.mapEmbedUrl;
    iframe.title = `Ubicación de ${config.businessName || 'la farmacia'} en el mapa`;
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.setAttribute('allowfullscreen', '');
    mapWrap.appendChild(iframe);
}

function renderSocialLinks(config) {
    const container = document.getElementById('social-links');
    if (!container || !config.social) return;

    const networks = [
        { key: 'facebook', label: 'Facebook', icon: 'i-facebook' },
        { key: 'instagram', label: 'Instagram', icon: 'i-instagram' },
        { key: 'tiktok', label: 'TikTok', icon: 'i-tiktok' }
    ];

    container.innerHTML = networks
        .filter(({ key }) => config.social[key])
        .map(({ key, label, icon }) => `
            <a href="${window.SiteUtils.escapeHtml(config.social[key])}"
               target="_blank" rel="noopener"
               aria-label="${label} de ${window.SiteUtils.escapeHtml(config.businessName || 'la farmacia')}">
                <svg class="icon" aria-hidden="true"><use href="#${icon}"/></svg>
            </a>
        `).join('');
}

/* =========================================================
   Menú móvil accesible
   ========================================================= */
function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('main-nav');
    if (!toggle || !nav) return;

    const closeMenu = () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menú de navegación');
        document.body.classList.remove('nav-open');
    };

    const openMenu = () => {
        nav.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Cerrar menú de navegación');
        document.body.classList.add('nav-open');
        nav.querySelector('a')?.focus({ preventScroll: true });
    };

    toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        if (isOpen) closeMenu();
        else openMenu();
    });

    nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
            closeMenu();
            toggle.focus();
        }
    });

    document.addEventListener('click', (event) => {
        if (!nav.classList.contains('is-open')) return;
        if (nav.contains(event.target) || toggle.contains(event.target)) return;
        closeMenu();
    });

    const desktop = window.matchMedia('(min-width: 941px)');
    desktop.addEventListener('change', (event) => {
        if (event.matches) closeMenu();
    });
}

/* =========================================================
   Resaltar sección activa en la navegación
   ========================================================= */
function initNavHighlight() {
    const links = [...document.querySelectorAll('.main-nav a[href^="#"]')]
        .filter((link) => !link.classList.contains('nav-cta'));
    if (!links.length || !('IntersectionObserver' in window)) return;

    const sections = links
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    const setActive = (id) => {
        links.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            if (link.getAttribute('href') === `#${id}`) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    };

    const observer = new IntersectionObserver((entries) => {
        const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
    }, {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0, 0.2, 0.5, 1]
    });

    sections.forEach((section) => observer.observe(section));
}

/* =========================================================
   Año del footer
   ========================================================= */
function updateFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}
