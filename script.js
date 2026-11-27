const DEFAULT_BCV_RATE = 919.82;
const DEFAULT_WHATSAPP = '584224152080';

let currentBcvRate = DEFAULT_BCV_RATE;
let currentWhatsapp = DEFAULT_WHATSAPP;
let selectedCategoryFilter = '';
let maxBudgetUsdFilter = null;
let guestCart = [];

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
    return getJewelPrototypeSvg(prod ? prod.artKind : 'collar');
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

    document.querySelectorAll('.budget-preset-btn').forEach((btn) => {
        const presetVal = parseFloat(btn.getAttribute('data-budget'));
        btn.classList.toggle('active', maxBudgetUsdFilter !== null && Math.abs(maxBudgetUsdFilter - presetVal) < 0.001);
    });

    updateBudgetEquivBadge();
    renderCatalog();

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
                updateBcvBadge();
            }
        }
    } catch (_) {
        // Mantiene tasa local/por defecto si corre sin backend activo
    }
}

function getFilteredProducts() {
    return SAMPLE_PRODUCTS.filter((prod) => {
        const matchCat = !selectedCategoryFilter || prod.category === selectedCategoryFilter;
        const matchBudget = maxBudgetUsdFilter === null || Number(prod.priceUsd) <= Number(maxBudgetUsdFilter);
        return matchCat && matchBudget;
    });
}

function addToCart(productId) {
    const prod = SAMPLE_PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;
    const existing = guestCart.find((item) => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        guestCart.push({
            id: prod.id,
            title: prod.title,
            priceUsd: prod.priceUsd,
            qty: 1
        });
    }
    renderCart();
}

function changeCartQty(productId, delta) {
    const idx = guestCart.findIndex((item) => item.id === productId);
    if (idx === -1) return;
    guestCart[idx].qty += delta;
    if (guestCart[idx].qty <= 0) {
        guestCart.splice(idx, 1);
    }
    renderCart();
}

function clearCart() {
    guestCart = [];
    renderCart();
}

function buildWhatsappOrderUrl(cartItems) {
    const totalUsd = cartItems.reduce((acc, item) => acc + item.priceUsd * item.qty, 0);
    const lines = cartItems.map((item) => `- ${item.qty}x ${item.title} (${formatUsd(item.priceUsd * item.qty)})`);
    const text = [
        'Hola SC Joyas, quiero hacer este pedido:',
        ...lines,
        `Total: ${formatUsd(totalUsd)} (${formatBs(totalUsd)})`
    ].join('
');
    return `https://wa.me/${currentWhatsapp}?text=${encodeURIComponent(text)}`;
}

function renderCart() {
    const totalUnits = guestCart.reduce((acc, item) => acc + item.qty, 0);
    const totalUsd = guestCart.reduce((acc, item) => acc + item.priceUsd * item.qty, 0);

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
    if (guestCart.length === 0) {
        itemsEl.innerHTML = `<p class="empty-state">Tu carrito está vacío. Agrega un accesorio para comenzar.</p>`;
        if (footerEl) footerEl.hidden = true;
        return;
    }

    itemsEl.innerHTML = `<div class="store-cart-list">${guestCart.map((item) => `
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
    if (waBtn) waBtn.href = buildWhatsappOrderUrl(guestCart);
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
        resetBtn.hidden = !selectedCategoryFilter && maxBudgetUsdFilter === null;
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
                <span class="jewel-tag">${prod.category.split(' ')[0]}</span>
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
    const setHtml = SAMPLE_PRODUCTS.map(buildShowcaseCardHtml).join('');
    marqueeEl.innerHTML = `${setHtml}${setHtml}`;
}

function updateSupportWhatsappLink(selectedFaqQuestion = '') {
    const selectEl = document.getElementById('supportRequestType');
    const sendBtn = document.getElementById('supportWhatsappSendBtn');
    if (!sendBtn) return;

    const reqType = selectEl ? selectEl.value : 'Consulta de pedido';
    const messageParts = [
        'Hola SC Joyas, necesito atención al cliente.',
        `Requerimiento: ${reqType}`
    ];
    if (selectedFaqQuestion) {
        messageParts.push(`Consulta: ${selectedFaqQuestion}`);
    }
    sendBtn.href = `https://wa.me/${currentWhatsapp}?text=${encodeURIComponent(messageParts.join('
'))}`;
}

document.addEventListener('DOMContentLoaded', () => {
    renderShowcase();
    renderCatalog();
    renderCart();
    syncBcvRate();
    updateSupportWhatsappLink();

    const showcaseTrack = document.getElementById('showcaseTrack');
    const prevBtn = document.getElementById('showcasePrevBtn');
    const nextBtn = document.getElementById('showcaseNextBtn');

    if (showcaseTrack) {
        let resumeTimer = null;
        const nudgeMarquee = (offsetPx) => {
            showcaseTrack.classList.add('is-paused');
            const innerEl = document.getElementById('showcaseMarqueeInner');
            if (innerEl) {
                const currentTransform = new DOMMatrixReadOnly(getComputedStyle(innerEl).transform);
                const nextX = Math.min(0, Math.max(-(innerEl.scrollWidth / 2), currentTransform.m41 + offsetPx));
                innerEl.style.animation = 'none';
                innerEl.style.transform = `translateX(${nextX}px)`;
                clearTimeout(resumeTimer);
                resumeTimer = setTimeout(() => {
                    innerEl.style.transform = '';
                    innerEl.style.animation = '';
                    showcaseTrack.classList.remove('is-paused');
                }, 4500);
            }
        };
        if (prevBtn) prevBtn.addEventListener('click', () => nudgeMarquee(234));
        if (nextBtn) nextBtn.addEventListener('click', () => nudgeMarquee(-234));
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
            syncBudgetUI('', false);
        });
    }

    // Tira rápida tipo app (Promo, Al mayor, Combos, Envío VE)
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

    // Filtro por presupuesto en USD + botones rápidos + redirección al catálogo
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

    // Carrito
    const clearCartBtn = document.getElementById('clearCartBtn');
    if (clearCartBtn) clearCartBtn.addEventListener('click', clearCart);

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
        supportRequestType.addEventListener('change', () => updateSupportWhatsappLink());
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
            const searchInput = document.getElementById('drawerSearchInput');
            if (searchInput) setTimeout(() => searchInput.focus(), 180);
        });
    }
    if (bottomCategoryLink) {
        bottomCategoryLink.addEventListener('click', () => {
            const catTabBtn = document.querySelector('.tab-btn[data-tab="cat-content"]');
            if (catTabBtn) catTabBtn.click();
        });
    }

    // Modal de acceso
    const authBackdrop = document.getElementById('authBackdrop');
    const closeAuthBtn = document.getElementById('closeAuthBtn');
    const drawerAuthLink = document.getElementById('drawerAuthLink');
    if (drawerAuthLink && authBackdrop) {
        drawerAuthLink.addEventListener('click', (e) => {
            e.preventDefault();
            toggleDrawer(false);
            authBackdrop.classList.add('active');
            authBackdrop.setAttribute('aria-hidden', 'false');
        });
    }
    if (closeAuthBtn && authBackdrop) {
        closeAuthBtn.addEventListener('click', () => {
            authBackdrop.classList.remove('active');
            authBackdrop.setAttribute('aria-hidden', 'true');
        });
    }
    document.querySelectorAll('.mode-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const mode = btn.getAttribute('data-mode');
            const nameGroup = document.getElementById('nameGroup');
            const authTitle = document.getElementById('authTitle');
            const authSubmitBtn = document.getElementById('authSubmitBtn');
            if (nameGroup) nameGroup.hidden = mode !== 'register';
            if (authTitle) authTitle.textContent = mode === 'register' ? 'Registrarse' : 'Iniciar sesión';
            if (authSubmitBtn) authSubmitBtn.textContent = mode === 'register' ? 'Crear cuenta' : 'Iniciar sesión';
        });
    });
});