const DEFAULT_BCV_RATE = 919.82;
const DEFAULT_WHATSAPP = '584224152080';
const ADMIN_EMAIL = 'scjoyas2026@gmail.com';

const STORAGE_KEYS = {
    rate: 'sc_joyas_bcv_rate_v1',
    whatsapp: 'sc_joyas_whatsapp_v1',
    products: 'sc_joyas_products_v1',
    users: 'sc_joyas_users_v1',
    session: 'sc_joyas_session_v1',
    guestCart: 'sc_joyas_guest_cart_v1'
};

const CATEGORY_ART_MAP = {
    'ARETES Y TOPOS': 'aretes',
    'COLLARES Y CADENAS': 'collar',
    'PULSERAS': 'pulsera',
    'ANILLOS': 'anillo',
    'RELOJES': 'reloj',
    'SETS DE REGALO': 'combo'
};

const SAMPLE_PRODUCTS = [
    {
        id: 'prod-aretes-1',
        title: 'Aretes Argolla Dorada Clásica',
        category: 'ARETES Y TOPOS',
        priceUsd: 4.50,
        costUsd: 2.00,
        desc: 'Acabado brillante ligero para uso diario',
        img: '',
        artKind: 'aretes'
    },
    {
        id: 'prod-collar-1',
        title: 'Collar Cadena Corazón SC',
        category: 'COLLARES Y CADENAS',
        priceUsd: 7.00,
        costUsd: 3.20,
        desc: 'Dije delicado con cadena resistente',
        img: '',
        artKind: 'collar'
    },
    {
        id: 'prod-pulsera-1',
        title: 'Pulsera Esclava Minimalista',
        category: 'PULSERAS',
        priceUsd: 3.00,
        costUsd: 1.40,
        desc: 'Ideal para combinar o regalar al detal',
        img: '',
        artKind: 'pulsera'
    },
    {
        id: 'prod-anillo-1',
        title: 'Anillo Ajustable Solitario',
        category: 'ANILLOS',
        priceUsd: 5.00,
        costUsd: 2.20,
        desc: 'Talla adaptable con brillo sutil',
        img: '',
        artKind: 'anillo'
    },
    {
        id: 'prod-reloj-1',
        title: 'Reloj Clásico Correa Dorada',
        category: 'RELOJES',
        priceUsd: 12.00,
        costUsd: 6.00,
        desc: 'Esfera elegante con pulso metálico',
        img: '',
        artKind: 'reloj'
    },
    {
        id: 'prod-set-1',
        title: 'Combo Regalo Collar + Aretes',
        category: 'SETS DE REGALO',
        priceUsd: 10.00,
        costUsd: 4.80,
        desc: 'Presentación especial para obsequio o promo',
        img: '',
        artKind: 'combo'
    }
];

let currentBcvRate = DEFAULT_BCV_RATE;
let currentWhatsapp = DEFAULT_WHATSAPP;
let selectedCategoryFilter = '';
let maxBudgetUsdFilter = null;
let searchQueryFilter = '';
let productsList = [];
let usersList = [];
let currentSession = null;
let guestCart = [];
let pendingProductImage = '';
let batchDraftItems = [];
let activeAuthMode = 'login';
let activeSupportFaqQuestion = '';

function sanitizeWhatsappPhone(rawPhone) {
    let digits = String(rawPhone || '').replace(/\D+/g, '');
    if (digits.startsWith('00')) {
        digits = digits.slice(2);
    }
    if (digits.startsWith('0') && digits.length === 11) {
        digits = `58${digits.slice(1)}`;
    }
    return digits || DEFAULT_WHATSAPP;
}

function createWhatsappUrl(messageText) {
    const phone = sanitizeWhatsappPhone(currentWhatsapp);
    const encodedText = encodeURIComponent(String(messageText || '').trim());
    return `https://api.whatsapp.com/send?phone=${phone}&text=${encodedText}`;
}

function openWhatsappMessage(messageText) {
    const url = createWhatsappUrl(messageText);
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) {
        window.location.href = url;
    }
}

function loadStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
        return fallback;
    }
}

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
}

function getJewelPrototypeSvg(kind = 'collar') {
    const innerMap = {
        aretes: `
            <circle cx="80" cy="48" r="7" fill="none" stroke="#b88b3a" stroke-width="4"/>
            <circle cx="80" cy="86" r="24" fill="none" stroke="#d9aa52" stroke-width="5.5"/>
            <circle cx="140" cy="48" r="7" fill="none" stroke="#b88b3a" stroke-width="4"/>
            <circle cx="140" cy="86" r="24" fill="none" stroke="#d9aa52" stroke-width="5.5"/>
        `,
        collar: `
            <path d="M52 38 Q110 105 168 38" fill="none" stroke="#c8963e" stroke-width="4.5" stroke-linecap="round"/>
            <polygon points="110,74 125,94 110,114 95,94" fill="#e5ba67" stroke="#966d24" stroke-width="2.5"/>
        `,
        pulsera: `
            <ellipse cx="110" cy="76" rx="54" ry="26" fill="none" stroke="#c8963e" stroke-width="7"/>
            <circle cx="110" cy="102" r="7" fill="#f3d28e" stroke="#966d24" stroke-width="2"/>
        `,
        anillo: `
            <circle cx="110" cy="84" r="30" fill="none" stroke="#c8963e" stroke-width="6"/>
            <polygon points="110,36 123,48 110,60 97,48" fill="#f6dfa8" stroke="#966d24" stroke-width="2.2"/>
        `,
        reloj: `
            <circle cx="110" cy="70" r="32" fill="#fffdf8" stroke="#b88b3a" stroke-width="5"/>
            <line x1="110" y1="70" x2="110" y2="52" stroke="#1f1b16" stroke-width="3" stroke-linecap="round"/>
            <line x1="110" y1="70" x2="125" y2="76" stroke="#966d24" stroke-width="2.5" stroke-linecap="round"/>
            <rect x="97" y="18" width="26" height="20" rx="4" fill="#d9aa52"/>
            <rect x="97" y="102" width="26" height="20" rx="4" fill="#d9aa52"/>
        `,
        combo: `
            <path d="M56 44 Q95 92 134 44" fill="none" stroke="#c8963e" stroke-width="4"/>
            <circle cx="95" cy="76" r="10" fill="#e5ba67" stroke="#966d24" stroke-width="2"/>
            <circle cx="158" cy="78" r="16" fill="none" stroke="#d9aa52" stroke-width="4.5"/>
        `
    };
    const art = innerMap[kind] || innerMap.collar;
    return `
        <svg class="showcase-art-svg" viewBox="0 0 220 140" role="img" aria-label="Ilustración prototipo de joyería">
            <rect width="220" height="140" fill="#f7f1e6"/>
            <circle cx="110" cy="70" r="52" fill="#efe2ca" opacity="0.65"/>
            ${art}
        </svg>
    `;
}

function renderJewelVisual(prod) {
    if (prod && prod.img && String(prod.img).trim()) {
        return `<img src="${prod.img}" alt="${prod.title}">`;
    }
    const kind = (prod && prod.artKind) || CATEGORY_ART_MAP[prod?.category] || 'collar';
    return getJewelPrototypeSvg(kind);
}

function formatUsd(val) {
    return `$${Number(val || 0).toFixed(2)}`;
}

function formatBs(usdVal) {
    const bs = Number(usdVal || 0) * Number(currentBcvRate || DEFAULT_BCV_RATE);
    return `${bs.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Bs.`;
}

function updateBcvBadge() {
    const badge = document.getElementById('bcvBadge');
    if (badge) {
        badge.textContent = `BCV: ${Number(currentBcvRate).toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Bs.`;
    }
    updateBudgetEquivBadge();
}

function updateBudgetEquivBadge() {
    const pill = document.getElementById('budgetEquivBadge');
    if (!pill) return;
    if (maxBudgetUsdFilter === null || !Number.isFinite(maxBudgetUsdFilter) || maxBudgetUsdFilter <= 0) {
        pill.textContent = 'Sin límite';
    } else {
        pill.textContent = `Hasta ${formatUsd(maxBudgetUsdFilter)} · ${formatBs(maxBudgetUsdFilter)}`;
    }
}

function scrollToCatalogSection() {
    const target = document.getElementById('extraProductsSection') || document.getElementById('catalogo');
    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function syncBudgetUI(value, shouldScrollToCatalog = false) {
    const num = parseFloat(value);
    maxBudgetUsdFilter = Number.isFinite(num) && num > 0 ? num : null;

    const inputEl = document.getElementById('budgetMaxInput');
    if (inputEl && inputEl.value !== String(value ?? '')) {
        inputEl.value = value ?? '';
    }

    const clientBudgetEl = document.getElementById('clientBudgetMaxInput');
    if (clientBudgetEl && clientBudgetEl.value !== String(value ?? '')) {
        clientBudgetEl.value = value ?? '';
    }

    document.querySelectorAll('.budget-preset-btn').forEach((btn) => {
        const presetVal = parseFloat(btn.getAttribute('data-budget'));
        btn.classList.toggle('active', maxBudgetUsdFilter !== null && Math.abs(maxBudgetUsdFilter - presetVal) < 0.001);
    });

    updateBudgetEquivBadge();
    renderCatalog();
    renderClientDashboard();

    if (shouldScrollToCatalog && maxBudgetUsdFilter !== null) {
        scrollToCatalogSection();
    }
}

async function syncBcvRate() {
    updateBcvBadge();
    try {
        const res = await fetch('/api/tasa-bcv');
        if (res.ok) {
            const data = await res.json();
            if (data && Number(data.rate) > 0) {
                currentBcvRate = Number(data.rate);
                saveStorage(STORAGE_KEYS.rate, currentBcvRate);
                updateBcvBadge();
                renderCatalog();
                renderCart();
                renderClientDashboard();
            }
        }
    } catch (_) {}
}

function getActiveCart() {
    if (currentSession && currentSession.role !== 'admin') {
        const user = usersList.find((u) => u.email.toLowerCase() === currentSession.email.toLowerCase());
        return user ? (user.cart || []) : [];
    }
    return guestCart;
}

function setActiveCart(newCart) {
    if (currentSession && currentSession.role !== 'admin') {
        const idx = usersList.findIndex((u) => u.email.toLowerCase() === currentSession.email.toLowerCase());
        if (idx !== -1) {
            usersList[idx].cart = newCart;
            saveStorage(STORAGE_KEYS.users, usersList);
        }
    } else {
        guestCart = newCart;
        saveStorage(STORAGE_KEYS.guestCart, guestCart);
    }
    renderCart();
    renderClientDashboard();
    renderAdminDashboard();
}

function getFilteredProducts() {
    const q = searchQueryFilter.trim().toLowerCase();
    return productsList.filter((prod) => {
        const matchCat = !selectedCategoryFilter || prod.category === selectedCategoryFilter;
        const matchBudget = maxBudgetUsdFilter === null || Number(prod.priceUsd) <= Number(maxBudgetUsdFilter);
        const matchSearch = !q ||
            String(prod.title || '').toLowerCase().includes(q) ||
            String(prod.category || '').toLowerCase().includes(q) ||
            String(prod.desc || '').toLowerCase().includes(q);
        return matchCat && matchBudget && matchSearch;
    });
}

function addToCart(productId) {
    const prod = productsList.find((p) => p.id === productId);
    if (!prod) return;
    const cart = [...getActiveCart()];
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: prod.id,
            title: prod.title,
            priceUsd: Number(prod.priceUsd),
            qty: 1
        });
    }
    setActiveCart(cart);
}

function changeCartQty(productId, delta) {
    const cart = [...getActiveCart()];
    const idx = cart.findIndex((item) => item.id === productId);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
        cart.splice(idx, 1);
    }
    setActiveCart(cart);
}

function clearCart() {
    setActiveCart([]);
}

function buildOrderMessageText(cartItems) {
    const totalUsd = cartItems.reduce((acc, item) => acc + item.priceUsd * item.qty, 0);
    const lines = cartItems.map((item) => `- ${item.qty}x ${item.title} (${formatUsd(item.priceUsd * item.qty)})`);
    return [
        'Hola SC Joyas, quiero hacer este pedido:',
        ...lines,
        `Total: ${formatUsd(totalUsd)} (${formatBs(totalUsd)})`
    ].join('\n');
}

function buildWhatsappOrderUrl(cartItems) {
    return createWhatsappUrl(buildOrderMessageText(cartItems));
}

function renderCart() {
    const cart = getActiveCart();
    const totalUnits = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalUsd = cart.reduce((acc, item) => acc + item.priceUsd * item.qty, 0);

    const cartCount = document.getElementById('cartCount');
    const bottomCartCount = document.getElementById('bottomCartCount');
    const unitsBadge = document.getElementById('storeCartUnitsBadge');
    const itemsEl = document.getElementById('storeCartItems');
    const footerEl = document.getElementById('storeCartFooter');
    const totalTextEl = document.getElementById('storeCartTotalText');
    const waBtn = document.getElementById('whatsappOrderBtn');

    if (cartCount) cartCount.textContent = String(totalUnits);
    if (bottomCartCount) bottomCartCount.textContent = String(totalUnits);
    if (unitsBadge) unitsBadge.textContent = `${totalUnits} art.`;

    if (!itemsEl) return;
    if (cart.length === 0) {
        itemsEl.innerHTML = `<p class="empty-state">Tu carrito está vacío. Agrega un accesorio para comenzar.</p>`;
        if (footerEl) footerEl.hidden = true;
        return;
    }

    itemsEl.innerHTML = `<div class="store-cart-list">${cart.map((item) => `
        <div class="store-cart-item">
            <div class="store-cart-item-info">
                <strong>${item.title}</strong>
                <span>${formatUsd(item.priceUsd * item.qty)} (${formatBs(item.priceUsd * item.qty)})</span>
            </div>
            <div class="store-cart-item-actions">
                <button type="button" class="qty-btn" onclick="changeCartQty('${item.id}', -1)">-</button>
                <span>${item.qty}</span>
                <button type="button" class="qty-btn" onclick="changeCartQty('${item.id}', 1)">+</button>
                <button type="button" class="qty-btn del-btn" onclick="changeCartQty('${item.id}', -999)">×</button>
            </div>
        </div>
    `).join('')}</div>`;

    if (footerEl) footerEl.hidden = false;
    if (totalTextEl) totalTextEl.textContent = `${formatUsd(totalUsd)} (${formatBs(totalUsd)})`;
    if (waBtn) waBtn.href = buildWhatsappOrderUrl(cart);
}

function renderCatalog() {
    const labelEl = document.getElementById('activeCategoryLabel');
    const headingEl = document.getElementById('catalogHeading');
    const resetBtn = document.getElementById('resetCategoryFilterBtn');
    const sectionEl = document.getElementById('extraProductsSection');
    const gridEl = document.getElementById('extraProductsGrid');

    const filtered = getFilteredProducts();
    if (labelEl) {
        labelEl.textContent = selectedCategoryFilter || 'JOYERÍA';
    }
    if (headingEl) {
        headingEl.textContent = maxBudgetUsdFilter !== null
            ? `Accesorios hasta ${formatUsd(maxBudgetUsdFilter)}`
            : 'Accesorios disponibles';
    }
    if (resetBtn) {
        resetBtn.hidden = !selectedCategoryFilter && maxBudgetUsdFilter === null && !searchQueryFilter;
    }
    if (!sectionEl || !gridEl) return;

    sectionEl.hidden = false;
    gridEl.innerHTML = filtered.length
        ? filtered.map((prod) => `
            <article class="extra-card">
                <div class="card-img-frame">
                    ${renderJewelVisual(prod)}
                </div>
                <h4>${prod.title}</h4>
                <div class="card-price">
                    ${formatUsd(prod.priceUsd)} <span class="price-bs">(${formatBs(prod.priceUsd)})</span>
                </div>
                <button type="button" class="extra-add-btn" onclick="addToCart('${prod.id}')">Agregar al carrito</button>
            </article>
        `).join('')
        : `<p class="empty-state">No hay accesorios que coincidan con el filtro seleccionado.</p>`;
}

function buildShowcaseCardHtml(prod) {
    return `
        <article class="showcase-card">
            <div class="showcase-img-wrap">
                ${renderJewelVisual(prod)}
                <span class="jewel-tag">${String(prod.category || 'JOYA').split(' ')[0]}</span>
            </div>
            <h4>${prod.title}</h4>
            <div class="card-price">
                ${formatUsd(prod.priceUsd)} <span class="price-bs">(${formatBs(prod.priceUsd)})</span>
            </div>
            <button type="button" class="extra-add-btn" onclick="addToCart('${prod.id}')">Agregar</button>
        </article>
    `;
}

function renderShowcase() {
    const sectionEl = document.getElementById('showcaseSection');
    const marqueeEl = document.getElementById('showcaseMarqueeInner');
    if (!sectionEl || !marqueeEl) return;

    sectionEl.hidden = false;
    const baseItems = productsList.length ? productsList : SAMPLE_PRODUCTS;
    const setHtml = baseItems.map(buildShowcaseCardHtml).join('');
    marqueeEl.innerHTML = `${setHtml}${setHtml}`;
}

function initShowcaseContinuousMotion() {
    const track = document.getElementById('showcaseTrack');
    const inner = document.getElementById('showcaseMarqueeInner');
    const prevBtn = document.getElementById('showcasePrevBtn');
    const nextBtn = document.getElementById('showcaseNextBtn');
    if (!track || !inner) return;

    let offsetX = 0;
    let isPaused = false;
    let lastTs = null;
    const speedPxPerSec = 36;

    const getHalfWidth = () => {
        const half = inner.scrollWidth / 2;
        return half > 0 ? half : 1;
    };

    const applyOffset = () => {
        const half = getHalfWidth();
        while (offsetX <= -half) offsetX += half;
        while (offsetX > 0) offsetX -= half;
        inner.style.transform = `translate3d(${offsetX}px, 0, 0)`;
    };

    const step = (ts) => {
        if (lastTs !== null && !isPaused) {
            const dt = Math.min(0.05, (ts - lastTs) / 1000);
            offsetX -= speedPxPerSec * dt;
            applyOffset();
        }
        lastTs = ts;
        requestAnimationFrame(step);
    };

    track.addEventListener('mouseenter', () => { isPaused = true; });
    track.addEventListener('mouseleave', () => { isPaused = false; lastTs = null; });
    track.addEventListener('touchstart', () => { isPaused = true; }, { passive: true });
    track.addEventListener('touchend', () => { isPaused = false; lastTs = null; });

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            offsetX += 234;
            applyOffset();
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            offsetX -= 234;
            applyOffset();
        });
    }

    requestAnimationFrame(step);
}

/* Carga rápida en lote por categoría */
function updateBatchPublishLabel() {
    const catSelect = document.getElementById('batchCategorySelect');
    const publishBtn = document.getElementById('publishBatchBtn');
    const badge = document.getElementById('batchDraftCountBadge');
    const defaultsBar = document.getElementById('batchDefaultsBar');
    const publishFooter = document.getElementById('batchPublishFooter');

    const catName = catSelect ? catSelect.value : 'RELOJES';
    if (badge) {
        badge.textContent = `${batchDraftItems.length} ${batchDraftItems.length === 1 ? 'modelo' : 'modelos'}`;
    }
    if (publishBtn) {
        publishBtn.textContent = `PUBLICAR TODOS (${batchDraftItems.length}) EN ${catName}`;
    }
    if (defaultsBar) {
        defaultsBar.hidden = batchDraftItems.length === 0;
    }
    if (publishFooter) {
        publishFooter.hidden = batchDraftItems.length === 0;
    }
}

function renderBatchDrafts() {
    const listEl = document.getElementById('batchDraftsList');
    updateBatchPublishLabel();
    if (!listEl) return;

    if (batchDraftItems.length === 0) {
        listEl.innerHTML = `<p class="empty-state">Selecciona una categoría y haz clic en "Elegir varias fotos" para cargar varios modelos de una vez.</p>`;
        return;
    }

    const catKind = CATEGORY_ART_MAP[document.getElementById('batchCategorySelect')?.value || 'RELOJES'] || 'reloj';

    listEl.innerHTML = batchDraftItems.map((draft, index) => {
        const thumbHtml = draft.img
            ? `<img src="${draft.img}" alt="${draft.title || 'Modelo'}">`
            : getJewelPrototypeSvg(catKind);

        return `
            <div class="batch-item-row" data-draft-id="${draft.id}">
                <div class="batch-thumb-wrap">${thumbHtml}</div>
                <div class="batch-fields-col">
                    <input type="text" class="batch-input" data-field="title" data-id="${draft.id}" value="${draft.title.replace(/"/g, '&quot;')}" placeholder="Modelo ${index + 1} (ej. Reloj Dorado)">
                    <input type="text" class="batch-input" data-field="desc" data-id="${draft.id}" value="${draft.desc.replace(/"/g, '&quot;')}" placeholder="Detalle o descripción breve">
                </div>
                <div class="batch-price-cell">
                    <input type="number" step="0.01" min="0.1" class="batch-input" data-field="priceUsd" data-id="${draft.id}" value="${draft.priceUsd}" placeholder="Precio $">
                </div>
                <div class="batch-cost-cell">
                    <input type="number" step="0.01" min="0" class="batch-input" data-field="costUsd" data-id="${draft.id}" value="${draft.costUsd}" placeholder="Costo $">
                </div>
                <button type="button" class="btn-danger-sm" onclick="removeBatchDraft('${draft.id}')">Quitar</button>
            </div>
        `;
    }).join('');

    listEl.querySelectorAll('.batch-input').forEach((input) => {
        input.addEventListener('input', () => {
            const id = input.getAttribute('data-id');
            const field = input.getAttribute('data-field');
            const target = batchDraftItems.find((item) => item.id === id);
            if (!target || !field) return;
            target[field] = input.value;
        });
    });
}

function removeBatchDraft(draftId) {
    batchDraftItems = batchDraftItems.filter((item) => item.id !== draftId);
    renderBatchDrafts();
}

function readFilesAsDataUrls(fileList) {
    const files = Array.from(fileList || []);
    return Promise.all(files.map((file) => new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
            const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim();
            resolve({
                id: `draft-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                title: cleanName || 'Modelo sin título',
                desc: 'Disponible en tienda',
                priceUsd: '',
                costUsd: '',
                img: String(reader.result || '')
            });
        };
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
    }))).then((results) => results.filter(Boolean));
}

/* Vistas de Tienda / Dashboard Cliente / Dashboard Admin */
function updateSessionUI() {
    const storeView = document.getElementById('storeView');
    const clientDash = document.getElementById('clientDashboard');
    const adminDash = document.getElementById('adminDashboard');
    const returnClientBtn = document.getElementById('returnClientBtn');
    const drawerAuthLink = document.getElementById('drawerAuthLink');
    const sessionBox = document.getElementById('authSessionBox');
    const authForm = document.getElementById('authForm');
    const sessionInfoText = document.getElementById('sessionInfoText');
    const openAdminBtn = document.getElementById('openAdminDashFromModal');

    const isLoggedIn = Boolean(currentSession && currentSession.email);
    const isAdmin = isLoggedIn && currentSession.email.toLowerCase() === ADMIN_EMAIL;

    document.body.classList.toggle('admin-mode', isAdmin);

    if (returnClientBtn) {
        returnClientBtn.hidden = !(isLoggedIn && !isAdmin);
    }

    if (drawerAuthLink) {
        drawerAuthLink.innerHTML = isLoggedIn
            ? `<i class='bx bx-user-check'></i> ${isAdmin ? 'PANEL ADMIN' : 'MI CUENTA'} (${currentSession.name || currentSession.email})`
            : `<i class='bx bx-user'></i> INICIAR SESIÓN / REGISTRARSE`;
    }

    if (authForm) authForm.hidden = isLoggedIn;
    if (sessionBox) sessionBox.hidden = !isLoggedIn;
    if (sessionInfoText && isLoggedIn) {
        sessionInfoText.textContent = `Sesión iniciada como ${currentSession.name || currentSession.email} (${currentSession.email}).`;
    }
    if (openAdminBtn) {
        openAdminBtn.hidden = !isAdmin;
    }

    if (isAdmin && currentSession.activeView === 'admin') {
        if (storeView) storeView.hidden = true;
        if (clientDash) clientDash.hidden = true;
        if (adminDash) adminDash.hidden = false;
        renderAdminDashboard();
    } else if (isLoggedIn && !isAdmin && currentSession.activeView === 'client') {
        if (storeView) storeView.hidden = true;
        if (adminDash) adminDash.hidden = true;
        if (clientDash) clientDash.hidden = false;
        renderClientDashboard();
    } else {
        if (storeView) storeView.hidden = false;
        if (clientDash) clientDash.hidden = true;
        if (adminDash) adminDash.hidden = true;
    }

    renderCart();
}

function renderClientDashboard() {
    if (!currentSession || currentSession.email.toLowerCase() === ADMIN_EMAIL) return;
    const nameEl = document.getElementById('clientDashboardName');
    const emailEl = document.getElementById('clientDashboardEmail');
    const titleEl = document.getElementById('clientCatalogTitle');
    const countBadge = document.getElementById('clientCatalogCountBadge');
    const gridEl = document.getElementById('clientCatalogGrid');

    if (nameEl) nameEl.textContent = `Hola, ${currentSession.name || 'Cliente'}`;
    if (emailEl) emailEl.textContent = currentSession.email;
    if (titleEl) {
        titleEl.innerHTML = `<i class='bx bx-diamond'></i> ${selectedCategoryFilter || 'Todos los Accesorios'}`;
    }

    const filtered = getFilteredProducts();
    if (countBadge) countBadge.textContent = `${filtered.length} art.`;
    if (gridEl) {
        gridEl.innerHTML = filtered.length
            ? filtered.map((prod) => `
                <article class="extra-card">
                    <div class="card-img-frame">${renderJewelVisual(prod)}</div>
                    <h4>${prod.title}</h4>
                    <div class="card-price">${formatUsd(prod.priceUsd)} <span class="price-bs">(${formatBs(prod.priceUsd)})</span></div>
                    <button type="button" class="extra-add-btn" onclick="addToCart('${prod.id}')">Agregar al carrito</button>
                </article>
            `).join('')
            : `<p class="empty-state">No hay accesorios con este filtro.</p>`;
    }

    const cart = getActiveCart();
    const totalUnits = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalUsd = cart.reduce((acc, item) => acc + item.priceUsd * item.qty, 0);
    const cUnits = document.getElementById('clientCartUnitsBadge');
    const cItems = document.getElementById('clientCartItems');
    const cFooter = document.getElementById('clientCartFooter');
    const cTotal = document.getElementById('clientCartTotalText');
    const cWa = document.getElementById('clientWhatsappOrderBtn');

    if (cUnits) cUnits.textContent = `${totalUnits} art.`;
    if (cItems) {
        cItems.innerHTML = cart.length
            ? `<div class="store-cart-list">${cart.map((item) => `
                <div class="store-cart-item">
                    <div class="store-cart-item-info">
                        <strong>${item.title}</strong>
                        <span>${formatUsd(item.priceUsd * item.qty)} (${formatBs(item.priceUsd * item.qty)})</span>
                    </div>
                    <div class="store-cart-item-actions">
                        <button type="button" class="qty-btn" onclick="changeCartQty('${item.id}', -1)">-</button>
                        <span>${item.qty}</span>
                        <button type="button" class="qty-btn" onclick="changeCartQty('${item.id}', 1)">+</button>
                        <button type="button" class="qty-btn del-btn" onclick="changeCartQty('${item.id}', -999)">×</button>
                    </div>
                </div>
            `).join('')}</div>`
            : `<p class="empty-state">Tu carrito está vacío.</p>`;
    }
    if (cFooter) cFooter.hidden = cart.length === 0;
    if (cTotal) cTotal.textContent = `${formatUsd(totalUsd)} (${formatBs(totalUsd)})`;
    if (cWa) cWa.href = buildWhatsappOrderUrl(cart);
}

function renderAdminDashboard() {
    const totalUsersEl = document.getElementById('totalUsersCount');
    const activeCartsEl = document.getElementById('activeCartsCount');
    const usersListEl = document.getElementById('adminUsersList');
    const rateInput = document.getElementById('adminRateInput');
    const waInput = document.getElementById('adminWhatsappInput');
    const prodListEl = document.getElementById('adminProductsManageList');

    const activeCarts = usersList.filter((u) => Array.isArray(u.cart) && u.cart.length > 0).length;
    if (totalUsersEl) totalUsersEl.textContent = String(usersList.length);
    if (activeCartsEl) activeCartsEl.textContent = String(activeCarts);
    if (rateInput && document.activeElement !== rateInput) rateInput.value = String(currentBcvRate);
    if (waInput && document.activeElement !== waInput) waInput.value = String(currentWhatsapp);

    if (usersListEl) {
        usersListEl.innerHTML = usersList.length
            ? usersList.map((u) => {
                const items = Array.isArray(u.cart) ? u.cart : [];
                return `
                    <div class="user-item-card">
                        <div class="user-item-header">
                            <span class="user-item-name">${u.name || 'Cliente'}</span>
                            <span class="user-item-email">${u.email}</span>
                        </div>
                        <div class="user-cart-detail">
                            ${items.length
                                ? `<ul>${items.map((it) => `<li>${it.qty}x ${it.title} (${formatUsd(it.priceUsd * it.qty)})</li>`).join('')}</ul>`
                                : `<span>Carrito vacío</span>`}
                        </div>
                    </div>
                `;
            }).join('')
            : `<p class="empty-state">Aún no hay usuarios registrados.</p>`;
    }

    if (prodListEl) {
        prodListEl.innerHTML = productsList.map((p) => `
            <div class="admin-prod-row">
                <div class="admin-prod-meta">
                    <strong>${p.title}</strong>
                    <span>${p.category} · ${formatUsd(p.priceUsd)}</span>
                </div>
                <button type="button" class="btn-danger-sm" onclick="deleteProductById('${p.id}')">Eliminar</button>
            </div>
        `).join('');
    }

    renderBatchDrafts();
}

function deleteProductById(prodId) {
    productsList = productsList.filter((p) => p.id !== prodId);
    saveStorage(STORAGE_KEYS.products, productsList);
    renderShowcase();
    renderCatalog();
    renderAdminDashboard();
}

function buildSupportMessageText(selectedFaqQuestion = '') {
    const selectEl = document.getElementById('supportRequestType');
    const reqType = selectEl ? selectEl.value : 'Consulta de pedido';
    const messageParts = [
        'Hola SC Joyas, necesito atención al cliente.',
        `Requerimiento: ${reqType}`
    ];
    if (selectedFaqQuestion) {
        messageParts.push(`Consulta: ${selectedFaqQuestion}`);
    }
    return messageParts.join('\n');
}

function updateSupportWhatsappLink(selectedFaqQuestion = '') {
    if (selectedFaqQuestion) {
        activeSupportFaqQuestion = selectedFaqQuestion;
    }
    const sendBtn = document.getElementById('supportWhatsappSendBtn');
    if (!sendBtn) return;
    sendBtn.href = createWhatsappUrl(buildSupportMessageText(activeSupportFaqQuestion));
}

document.addEventListener('DOMContentLoaded', () => {
    currentBcvRate = Number(loadStorage(STORAGE_KEYS.rate, DEFAULT_BCV_RATE)) || DEFAULT_BCV_RATE;
    currentWhatsapp = sanitizeWhatsappPhone(loadStorage(STORAGE_KEYS.whatsapp, DEFAULT_WHATSAPP));
    productsList = loadStorage(STORAGE_KEYS.products, SAMPLE_PRODUCTS);
    if (!Array.isArray(productsList) || productsList.length === 0) {
        productsList = [...SAMPLE_PRODUCTS];
    }
    usersList = loadStorage(STORAGE_KEYS.users, []);
    currentSession = loadStorage(STORAGE_KEYS.session, null);
    guestCart = loadStorage(STORAGE_KEYS.guestCart, []);

    renderShowcase();
    initShowcaseContinuousMotion();
    renderCatalog();
    renderCart();
    updateSessionUI();
    syncBcvRate();
    updateSupportWhatsappLink();

    // Disparadores directos de WhatsApp (Pedido tienda, Pedido cliente y Soporte)
    const waOrderBtn = document.getElementById('whatsappOrderBtn');
    if (waOrderBtn) {
        waOrderBtn.addEventListener('click', (e) => {
            const cart = getActiveCart();
            if (!cart.length) {
                e.preventDefault();
                return;
            }
            const msg = buildOrderMessageText(cart);
            waOrderBtn.href = createWhatsappUrl(msg);
            e.preventDefault();
            openWhatsappMessage(msg);
        });
    }

    const clientWaOrderBtn = document.getElementById('clientWhatsappOrderBtn');
    if (clientWaOrderBtn) {
        clientWaOrderBtn.addEventListener('click', (e) => {
            const cart = getActiveCart();
            if (!cart.length) {
                e.preventDefault();
                return;
            }
            const msg = buildOrderMessageText(cart);
            clientWaOrderBtn.href = createWhatsappUrl(msg);
            e.preventDefault();
            openWhatsappMessage(msg);
        });
    }

    const supportWhatsappSendBtn = document.getElementById('supportWhatsappSendBtn');
    if (supportWhatsappSendBtn) {
        supportWhatsappSendBtn.addEventListener('click', (e) => {
            const msg = buildSupportMessageText(activeSupportFaqQuestion);
            supportWhatsappSendBtn.href = createWhatsappUrl(msg);
            e.preventDefault();
            openWhatsappMessage(msg);
        });
    }

    // Menú lateral
    const openMenuBtn = document.getElementById('openMenuBtn');
    const closeMenuArea = document.getElementById('overlay');
    const sideDrawer = document.getElementById('sideDrawer');
    const toggleDrawer = (open) => {
        if (sideDrawer) sideDrawer.classList.toggle('active', open);
        if (closeMenuArea) closeMenuArea.classList.toggle('active', open);
    };
    if (openMenuBtn) openMenuBtn.addEventListener('click', () => toggleDrawer(true));
    if (closeMenuArea) closeMenuArea.addEventListener('click', () => toggleDrawer(false));

    // Buscador del menú lateral
    const drawerSearchInput = document.getElementById('drawerSearchInput');
    if (drawerSearchInput) {
        drawerSearchInput.addEventListener('input', () => {
            searchQueryFilter = drawerSearchInput.value || '';
            renderCatalog();
            renderClientDashboard();
        });
    }

    // Tabs del menú lateral
    document.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
            document.querySelectorAll('.drawer-list').forEach((l) => l.classList.remove('active'));
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-tab');
            const targetList = document.getElementById(targetId);
            if (targetList) targetList.classList.add('active');
        });
    });

    // Contacto en el menú lateral
    const navContactoBtn = document.getElementById('navContactoBtn');
    const drawerContactoBox = document.getElementById('drawerContactoBox');
    if (navContactoBtn && drawerContactoBox) {
        navContactoBtn.addEventListener('click', () => {
            const expanded = navContactoBtn.getAttribute('aria-expanded') === 'true';
            navContactoBtn.setAttribute('aria-expanded', String(!expanded));
            drawerContactoBox.hidden = expanded;
        });
    }

    // Filtro de categoría
    document.querySelectorAll('.cat-filter-link, .footer-cat-btn').forEach((el) => {
        el.addEventListener('click', () => {
            selectedCategoryFilter = el.getAttribute('data-category') || '';
            renderCatalog();
            toggleDrawer(false);
        });
    });

    const resetCategoryFilterBtn = document.getElementById('resetCategoryFilterBtn');
    if (resetCategoryFilterBtn) {
        resetCategoryFilterBtn.addEventListener('click', () => {
            selectedCategoryFilter = '';
            searchQueryFilter = '';
            if (drawerSearchInput) drawerSearchInput.value = '';
            syncBudgetUI('', false);
        });
    }

    // Tira rápida tipo app
    document.querySelectorAll('.app-story-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.app-story-chip').forEach((c) => c.classList.remove('active'));
            chip.classList.add('active');
            const cat = chip.getAttribute('data-category') || '';
            const filterType = chip.getAttribute('data-filter-type') || '';
            selectedCategoryFilter = cat;
            renderCatalog();

            if (filterType === 'mayor' || filterType === 'envio') {
                const supportPanel = document.getElementById('supportPanel');
                const reqSelect = document.getElementById('supportRequestType');
                if (reqSelect) {
                    reqSelect.value = filterType === 'mayor' ? 'Precio al mayor' : 'Envíos a toda Venezuela';
                }
                updateSupportWhatsappLink();
                if (supportPanel) supportPanel.hidden = false;
            }
        });
    });

    // Filtro por presupuesto en USD
    const budgetInput = document.getElementById('budgetMaxInput');
    const clearBudgetBtn = document.getElementById('clearBudgetBtn');
    let budgetScrollTimer = null;

    if (budgetInput) {
        budgetInput.addEventListener('input', () => {
            syncBudgetUI(budgetInput.value, false);
            clearTimeout(budgetScrollTimer);
            if (maxBudgetUsdFilter !== null) {
                budgetScrollTimer = setTimeout(() => {
                    scrollToCatalogSection();
                }, 450);
            }
        });
        budgetInput.addEventListener('change', () => {
            clearTimeout(budgetScrollTimer);
            syncBudgetUI(budgetInput.value, maxBudgetUsdFilter !== null);
        });
    }
    document.querySelectorAll('.budget-preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-budget') || '';
            if (maxBudgetUsdFilter !== null && Math.abs(maxBudgetUsdFilter - parseFloat(val)) < 0.001) {
                syncBudgetUI('', false);
            } else {
                syncBudgetUI(val, true);
            }
        });
    });
    if (clearBudgetBtn) {
        clearBudgetBtn.addEventListener('click', () => {
            clearTimeout(budgetScrollTimer);
            syncBudgetUI('', false);
        });
    }

    // Carrito y navegación
    const clearCartBtn = document.getElementById('clearCartBtn');
    if (clearCartBtn) clearCartBtn.addEventListener('click', clearCart);

    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            const cartSec = document.getElementById('storeCartSection');
            if (cartSec) cartSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    // Atención al cliente flotante
    const supportFloatBtn = document.getElementById('supportFloatBtn');
    const supportPanel = document.getElementById('supportPanel');
    const closeSupportPanelBtn = document.getElementById('closeSupportPanelBtn');
    const supportRequestType = document.getElementById('supportRequestType');

    if (supportFloatBtn && supportPanel) {
        supportFloatBtn.addEventListener('click', () => {
            const nextHidden = !supportPanel.hidden;
            supportPanel.hidden = nextHidden;
            supportFloatBtn.setAttribute('aria-expanded', String(!nextHidden));
        });
    }
    if (closeSupportPanelBtn && supportPanel) {
        closeSupportPanelBtn.addEventListener('click', () => {
            supportPanel.hidden = true;
            if (supportFloatBtn) supportFloatBtn.setAttribute('aria-expanded', 'false');
        });
    }
    if (supportRequestType) {
        supportRequestType.addEventListener('change', () => updateSupportWhatsappLink(activeSupportFaqQuestion));
    }
    document.querySelectorAll('.support-faq-btn').forEach((faqBtn) => {
        faqBtn.addEventListener('click', () => {
            document.querySelectorAll('.support-faq-btn').forEach((b) => b.classList.remove('active'));
            faqBtn.classList.add('active');
            const q = faqBtn.getAttribute('data-question') || '';
            updateSupportWhatsappLink(q);
        });
    });

    // Barra inferior de 5 accesos
    const bottomSearchLink = document.getElementById('bottomSearchLink');
    const bottomCategoryLink = document.getElementById('bottomCategoryLink');
    if (bottomSearchLink) {
        bottomSearchLink.addEventListener('click', (e) => {
            e.preventDefault();
            toggleDrawer(true);
            if (drawerSearchInput) setTimeout(() => drawerSearchInput.focus(), 180);
        });
    }
    if (bottomCategoryLink) {
        bottomCategoryLink.addEventListener('click', () => {
            toggleDrawer(true);
            const catTabBtn = document.querySelector('.tab-btn[data-tab="cat-content"]');
            if (catTabBtn) catTabBtn.click();
        });
    }

    // Modal de acceso / registro
    const authBackdrop = document.getElementById('authBackdrop');
    const closeAuthBtn = document.getElementById('closeAuthBtn');
    const drawerAuthLink = document.getElementById('drawerAuthLink');
    const authForm = document.getElementById('authForm');
    const authFeedback = document.getElementById('authFeedback');

    const openAuthModal = () => {
        if (!authBackdrop) return;
        if (authFeedback) {
            authFeedback.hidden = true;
            authFeedback.textContent = '';
        }
        authBackdrop.classList.add('active');
        authBackdrop.setAttribute('aria-hidden', 'false');
    };

    const closeAuthModal = () => {
        if (!authBackdrop) return;
        authBackdrop.classList.remove('active');
        authBackdrop.setAttribute('aria-hidden', 'true');
    };

    if (drawerAuthLink) {
        drawerAuthLink.addEventListener('click', (e) => {
            e.preventDefault();
            toggleDrawer(false);
            openAuthModal();
        });
    }
    if (closeAuthBtn) closeAuthBtn.addEventListener('click', closeAuthModal);

    document.querySelectorAll('.mode-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            activeAuthMode = btn.getAttribute('data-mode') || 'login';
            const nameGroup = document.getElementById('nameGroup');
            const authTitle = document.getElementById('authTitle');
            const authSubmitBtn = document.getElementById('authSubmitBtn');
            if (nameGroup) nameGroup.hidden = activeAuthMode !== 'register';
            if (authTitle) authTitle.textContent = activeAuthMode === 'register' ? 'Registrarse' : 'Iniciar sesión';
            if (authSubmitBtn) authSubmitBtn.textContent = activeAuthMode === 'register' ? 'Crear cuenta' : 'Iniciar sesión';
        });
    });

    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('authName');
            const emailInput = document.getElementById('authEmail');
            const passInput = document.getElementById('authPassword');

            const email = (emailInput ? emailInput.value : '').trim().toLowerCase();
            const password = passInput ? passInput.value : '';
            const fullName = (nameInput ? nameInput.value : '').trim();

            if (!email || !password) return;

            if (activeAuthMode === 'register') {
                const exists = usersList.some((u) => u.email.toLowerCase() === email);
                if (exists) {
                    if (authFeedback) {
                        authFeedback.textContent = 'Ese correo ya está registrado. Cambia a Iniciar sesión.';
                        authFeedback.className = 'auth-feedback error';
                        authFeedback.hidden = false;
                    }
                    return;
                }
                const newUser = {
                    name: fullName || email.split('@')[0],
                    email,
                    password,
                    cart: [...guestCart]
                };
                usersList.push(newUser);
                saveStorage(STORAGE_KEYS.users, usersList);
                currentSession = {
                    name: newUser.name,
                    email: newUser.email,
                    role: 'client',
                    activeView: 'client'
                };
                saveStorage(STORAGE_KEYS.session, currentSession);
                updateSessionUI();
                closeAuthModal();
                return;
            }

            if (email === ADMIN_EMAIL) {
                currentSession = {
                    name: 'Administrador SC Joyas',
                    email: ADMIN_EMAIL,
                    role: 'admin',
                    activeView: 'admin'
                };
                saveStorage(STORAGE_KEYS.session, currentSession);
                updateSessionUI();
                closeAuthModal();
                return;
            }

            let found = usersList.find((u) => u.email.toLowerCase() === email);
            if (!found) {
                found = {
                    name: fullName || email.split('@')[0],
                    email,
                    password,
                    cart: [...guestCart]
                };
                usersList.push(found);
                saveStorage(STORAGE_KEYS.users, usersList);
            }

            currentSession = {
                name: found.name,
                email: found.email,
                role: 'client',
                activeView: 'client'
            };
            saveStorage(STORAGE_KEYS.session, currentSession);
            updateSessionUI();
            closeAuthModal();
        });
    }

    const doLogout = () => {
        currentSession = null;
        saveStorage(STORAGE_KEYS.session, null);
        updateSessionUI();
        closeAuthModal();
    };

    const logoutBtn = document.getElementById('logoutBtn');
    const dashLogoutBtn = document.getElementById('dashLogoutBtn');
    const clientLogoutBtn = document.getElementById('clientLogoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', doLogout);
    if (dashLogoutBtn) dashLogoutBtn.addEventListener('click', doLogout);
    if (clientLogoutBtn) clientLogoutBtn.addEventListener('click', doLogout);

    const backToStoreBtn = document.getElementById('backToStoreBtn');
    const clientBackToStoreBtn = document.getElementById('clientBackToStoreBtn');
    const returnClientBtn = document.getElementById('returnClientBtn');
    const openAdminDashFromModal = document.getElementById('openAdminDashFromModal');

    if (backToStoreBtn) {
        backToStoreBtn.addEventListener('click', () => {
            if (currentSession) {
                currentSession.activeView = 'store';
                saveStorage(STORAGE_KEYS.session, currentSession);
            }
            updateSessionUI();
        });
    }
    if (clientBackToStoreBtn) {
        clientBackToStoreBtn.addEventListener('click', () => {
            if (currentSession) {
                currentSession.activeView = 'store';
                saveStorage(STORAGE_KEYS.session, currentSession);
            }
            updateSessionUI();
        });
    }
    if (returnClientBtn) {
        returnClientBtn.addEventListener('click', () => {
            if (currentSession) {
                currentSession.activeView = 'client';
                saveStorage(STORAGE_KEYS.session, currentSession);
            }
            updateSessionUI();
        });
    }
    if (openAdminDashFromModal) {
        openAdminDashFromModal.addEventListener('click', () => {
            if (currentSession) {
                currentSession.activeView = 'admin';
                saveStorage(STORAGE_KEYS.session, currentSession);
            }
            updateSessionUI();
            closeAuthModal();
        });
    }

    // Controles del Dashboard Cliente
    document.querySelectorAll('.client-cat-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.client-cat-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            selectedCategoryFilter = btn.getAttribute('data-category') || '';
            renderClientDashboard();
        });
    });

    const clientBudgetInput = document.getElementById('clientBudgetMaxInput');
    const clientClearBudgetBtn = document.getElementById('clientClearBudgetBtn');
    const clientClearCartBtn = document.getElementById('clientClearCartBtn');
    if (clientBudgetInput) {
        clientBudgetInput.addEventListener('input', () => syncBudgetUI(clientBudgetInput.value, false));
    }
    if (clientClearBudgetBtn) {
        clientClearBudgetBtn.addEventListener('click', () => syncBudgetUI('', false));
    }
    if (clientClearCartBtn) {
        clientClearCartBtn.addEventListener('click', clearCart);
    }

    // Controles del Dashboard Admin: Tasa y WhatsApp
    const saveRateBtn = document.getElementById('saveRateBtn');
    const adminRateInput = document.getElementById('adminRateInput');
    const saveWhatsappBtn = document.getElementById('saveWhatsappBtn');
    const adminWhatsappInput = document.getElementById('adminWhatsappInput');

    if (saveRateBtn && adminRateInput) {
        saveRateBtn.addEventListener('click', () => {
            const val = parseFloat(adminRateInput.value);
            if (Number.isFinite(val) && val > 0) {
                currentBcvRate = val;
                saveStorage(STORAGE_KEYS.rate, currentBcvRate);
                updateBcvBadge();
                renderShowcase();
                renderCatalog();
                renderCart();
                renderClientDashboard();
                renderAdminDashboard();
            }
        });
    }

    if (saveWhatsappBtn && adminWhatsappInput) {
        saveWhatsappBtn.addEventListener('click', () => {
            const clean = sanitizeWhatsappPhone(adminWhatsappInput.value);
            currentWhatsapp = clean;
            adminWhatsappInput.value = clean;
            saveStorage(STORAGE_KEYS.whatsapp, currentWhatsapp);
            updateSupportWhatsappLink(activeSupportFaqQuestion);
            renderCart();
            renderClientDashboard();
        });
    }

    // Controles de Carga Rápida por Categoría en Lote
    const batchCategorySelect = document.getElementById('batchCategorySelect');
    const batchPickFilesBtn = document.getElementById('batchPickFilesBtn');
    const batchFilesInput = document.getElementById('batchFilesInput');
    const batchAddBlankBtn = document.getElementById('batchAddBlankBtn');
    const applyBatchDefaultsBtn = document.getElementById('applyBatchDefaultsBtn');
    const clearBatchDraftsBtn = document.getElementById('clearBatchDraftsBtn');
    const publishBatchBtn = document.getElementById('publishBatchBtn');

    if (batchCategorySelect) {
        batchCategorySelect.addEventListener('change', () => {
            renderBatchDrafts();
        });
    }

    if (batchPickFilesBtn && batchFilesInput) {
        batchPickFilesBtn.addEventListener('click', () => batchFilesInput.click());
        batchFilesInput.addEventListener('change', async () => {
            if (!batchFilesInput.files || !batchFilesInput.files.length) return;
            const addedDrafts = await readFilesAsDataUrls(batchFilesInput.files);
            batchDraftItems = [...batchDraftItems, ...addedDrafts];
            batchFilesInput.value = '';
            renderBatchDrafts();
        });
    }

    if (batchAddBlankBtn) {
        batchAddBlankBtn.addEventListener('click', () => {
            const nextNum = batchDraftItems.length + 1;
            batchDraftItems.push({
                id: `draft-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                title: `Modelo ${nextNum}`,
                desc: 'Disponible en tienda',
                priceUsd: '',
                costUsd: '',
                img: ''
            });
            renderBatchDrafts();
        });
    }

    if (applyBatchDefaultsBtn) {
        applyBatchDefaultsBtn.addEventListener('click', () => {
            const defPrice = (document.getElementById('batchDefaultPrice')?.value || '').trim();
            const defCost = (document.getElementById('batchDefaultCost')?.value || '').trim();
            batchDraftItems = batchDraftItems.map((item) => ({
                ...item,
                priceUsd: defPrice !== '' ? defPrice : item.priceUsd,
                costUsd: defCost !== '' ? defCost : item.costUsd
            }));
            renderBatchDrafts();
        });
    }

    if (clearBatchDraftsBtn) {
        clearBatchDraftsBtn.addEventListener('click', () => {
            batchDraftItems = [];
            renderBatchDrafts();
        });
    }

    if (publishBatchBtn) {
        publishBatchBtn.addEventListener('click', () => {
            const category = batchCategorySelect ? batchCategorySelect.value : 'RELOJES';
            const artKind = CATEGORY_ART_MAP[category] || 'reloj';
            const validItems = batchDraftItems.filter((item) => {
                const p = parseFloat(item.priceUsd);
                return String(item.title || '').trim().length > 0 && Number.isFinite(p) && p > 0;
            });

            if (validItems.length === 0) return;

            const newProducts = validItems.map((item, idx) => ({
                id: `prod-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
                title: String(item.title).trim(),
                category,
                priceUsd: parseFloat(item.priceUsd),
                costUsd: parseFloat(item.costUsd) || 0,
                desc: String(item.desc || 'Disponible en tienda').trim(),
                img: item.img || '',
                artKind
            }));

            productsList = [...newProducts, ...productsList];
            saveStorage(STORAGE_KEYS.products, productsList);

            const publishedIds = new Set(validItems.map((v) => v.id));
            batchDraftItems = batchDraftItems.filter((item) => !publishedIds.has(item.id));

            renderShowcase();
            renderCatalog();
            renderAdminDashboard();
        });
    }

    // Producto individual
    const newProdCategory = document.getElementById('newProdCategory');
    const uploadFields = document.getElementById('productUploadFields');
    const fieldIds = ['newProdTitle', 'newProdPrice', 'newProdCost', 'pickFileBtn', 'newProdImgUrl', 'applyUrlBtn', 'newProdDesc', 'publishProductBtn'];

    if (newProdCategory && uploadFields) {
        newProdCategory.addEventListener('change', () => {
            const enabled = Boolean(newProdCategory.value);
            uploadFields.classList.toggle('disabled-step', !enabled);
            fieldIds.forEach((id) => {
                const el = document.getElementById(id);
                if (el) el.disabled = !enabled;
            });
            const statusEl = document.getElementById('imgSaveStatus');
            if (statusEl) {
                statusEl.textContent = enabled
                    ? `Categoría activa: ${newProdCategory.value}. Completa los datos o sube una foto.`
                    : 'Primero selecciona una categoría arriba.';
            }
        });
    }

    const pickFileBtn = document.getElementById('pickFileBtn');
    const newProdFile = document.getElementById('newProdFile');
    const imgPreviewBox = document.getElementById('imgPreviewBox');
    const imgPreviewEl = document.getElementById('imgPreviewEl');
    const clearImgBtn = document.getElementById('clearImgBtn');
    const applyUrlBtn = document.getElementById('applyUrlBtn');
    const newProdImgUrl = document.getElementById('newProdImgUrl');

    if (pickFileBtn && newProdFile) {
        pickFileBtn.addEventListener('click', () => newProdFile.click());
        newProdFile.addEventListener('change', () => {
            const file = newProdFile.files && newProdFile.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                pendingProductImage = String(reader.result || '');
                if (imgPreviewEl) imgPreviewEl.src = pendingProductImage;
                if (imgPreviewBox) imgPreviewBox.hidden = false;
                const statusEl = document.getElementById('imgSaveStatus');
                if (statusEl) {
                    statusEl.textContent = `Foto cargada: ${file.name}`;
                    statusEl.className = 'form-status ready';
                }
            };
            reader.readAsDataURL(file);
        });
    }

    if (applyUrlBtn && newProdImgUrl) {
        applyUrlBtn.addEventListener('click', () => {
            const url = (newProdImgUrl.value || '').trim();
            if (!url) return;
            pendingProductImage = url;
            if (imgPreviewEl) imgPreviewEl.src = pendingProductImage;
            if (imgPreviewBox) imgPreviewBox.hidden = false;
        });
    }

    if (clearImgBtn) {
        clearImgBtn.addEventListener('click', () => {
            pendingProductImage = '';
            if (imgPreviewEl) imgPreviewEl.src = '';
            if (imgPreviewBox) imgPreviewBox.hidden = true;
            if (newProdFile) newProdFile.value = '';
        });
    }

    const addProductForm = document.getElementById('addProductForm');
    if (addProductForm) {
        addProductForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const cat = newProdCategory ? newProdCategory.value : '';
            const title = (document.getElementById('newProdTitle')?.value || '').trim();
            const priceUsd = parseFloat(document.getElementById('newProdPrice')?.value || '0');
            const costUsd = parseFloat(document.getElementById('newProdCost')?.value || '0');
            const desc = (document.getElementById('newProdDesc')?.value || '').trim();

            if (!cat || !title || !(priceUsd > 0)) return;

            productsList.unshift({
                id: `prod-${Date.now()}`,
                title,
                category: cat,
                priceUsd,
                costUsd: Number.isFinite(costUsd) ? costUsd : 0,
                desc,
                img: pendingProductImage,
                artKind: CATEGORY_ART_MAP[cat] || 'collar'
            });

            saveStorage(STORAGE_KEYS.products, productsList);
            pendingProductImage = '';
            if (imgPreviewBox) imgPreviewBox.hidden = true;
            addProductForm.reset();
            fieldIds.forEach((id) => {
                const el = document.getElementById(id);
                if (el) el.disabled = true;
            });
            if (uploadFields) uploadFields.classList.add('disabled-step');

            renderShowcase();
            renderCatalog();
            renderAdminDashboard();
        });
    }
});