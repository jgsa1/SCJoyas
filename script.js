// Correo único y clave de administrador
const ADMIN_EMAIL = 'SCJoyas2026@gmail.com';
const ADMIN_PASSWORD = 'AcJs..99';
const DEFAULT_WHATSAPP_PHONE = '584224152080';
const BRAND_LOGO_SRC = 'logo-sc-joyas.jpg';
const BRAND_LOGO_ALT = 'SC Joyas — Tu esencia, puesta.';

const STORAGE_KEYS = {
    USERS: 'scjoyas_usuarios_v4',
    SESSION: 'scjoyas_sesion_v4',
    RATE: 'scjoyas_tasa_bcv_v4',
    PRODUCTS: 'scjoyas_productos_v4',
    GUEST_CART: 'scjoyas_carrito_invitado_v4',
    MOSAIC: 'scjoyas_mosaico_perfil_v4',
    WHATSAPP: 'scjoyas_whatsapp_v4',
    ILLUSTRATIVE_SEEDED: 'scjoyas_ilustrativas_v1'
};

const API_ENDPOINTS = {
    REGISTER: '/api/auth/register',
    LOGIN: '/api/auth/login',
    USERS: '/api/users',
    USER_CART: (email) => `/api/users/${encodeURIComponent(email)}/cart`
};

const DEFAULT_IMAGE = '';

function makeJewelryIllustration(variant = 'necklace') {
    const designs = {
        necklace: `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
                <defs>
                    <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#fbf3e4"/>
                        <stop offset="100%" stop-color="#edd9b4"/>
                    </linearGradient>
                    <linearGradient id="gold1" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#e5be6b"/>
                        <stop offset="100%" stop-color="#9e7123"/>
                    </linearGradient>
                </defs>
                <rect width="600" height="400" fill="url(#bg1)"/>
                <circle cx="490" cy="85" r="95" fill="#fffaf0" opacity="0.6"/>
                <path d="M165 95 Q300 265 435 95" fill="none" stroke="url(#gold1)" stroke-width="5"/>
                <path d="M195 95 Q300 230 405 95" fill="none" stroke="#c89d4c" stroke-width="2.5" stroke-dasharray="6 4"/>
                <polygon points="300,225 322,262 300,305 278,262" fill="url(#gold1)" stroke="#8b621b" stroke-width="2"/>
                <circle cx="300" cy="262" r="8" fill="#fff9eb"/>
            </svg>
        `,
        ring: `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
                <defs>
                    <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#f7efe2"/>
                        <stop offset="100%" stop-color="#e8d4b0"/>
                    </linearGradient>
                    <linearGradient id="gold2" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#ecc876"/>
                        <stop offset="100%" stop-color="#9c6f20"/>
                    </linearGradient>
                </defs>
                <rect width="600" height="400" fill="url(#bg2)"/>
                <circle cx="300" cy="215" r="95" fill="none" stroke="url(#gold2)" stroke-width="18"/>
                <circle cx="300" cy="215" r="86" fill="none" stroke="#fff9ec" stroke-width="2" opacity="0.7"/>
                <polygon points="300,82 332,122 300,152 268,122" fill="#fffdf8" stroke="url(#gold2)" stroke-width="4"/>
            </svg>
        `,
        earrings: `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
                <defs>
                    <linearGradient id="bg3" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#fcf6ea"/>
                        <stop offset="100%" stop-color="#ebd7b3"/>
                    </linearGradient>
                </defs>
                <rect width="600" height="400" fill="url(#bg3)"/>
                <circle cx="235" cy="120" r="8" fill="#b88b3a"/>
                <circle cx="235" cy="215" r="54" fill="none" stroke="#b88b3a" stroke-width="9"/>
                <circle cx="235" cy="215" r="34" fill="none" stroke="#dfb96b" stroke-width="3"/>
                <circle cx="365" cy="120" r="8" fill="#b88b3a"/>
                <circle cx="365" cy="215" r="54" fill="none" stroke="#b88b3a" stroke-width="9"/>
                <circle cx="365" cy="215" r="34" fill="none" stroke="#dfb96b" stroke-width="3"/>
            </svg>
        `,
        bracelet: `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
                <defs>
                    <linearGradient id="bg4" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stop-color="#f5ecdc"/>
                        <stop offset="100%" stop-color="#e9d3ac"/>
                    </linearGradient>
                </defs>
                <rect width="600" height="400" fill="url(#bg4)"/>
                <ellipse cx="300" cy="205" rx="165" ry="72" fill="none" stroke="#b88b3a" stroke-width="11"/>
                <circle cx="220" cy="272" r="14" fill="#e5be6b" stroke="#966d24" stroke-width="2"/>
                <circle cx="300" cy="277" r="16" fill="#fffdf8" stroke="#b88b3a" stroke-width="3"/>
                <circle cx="380" cy="272" r="14" fill="#e5be6b" stroke="#966d24" stroke-width="2"/>
            </svg>
        `
    };

    const chosen = designs[variant] || designs.necklace;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(chosen.trim())}`;
}

function getIllustrativeProductsSeed() {
    return [
        {
            category: 'COLLARES Y CADENAS',
            title: 'Collar Dije Dorado Clásico',
            priceUsd: 15.00,
            costUsd: 7.00,
            img: makeJewelryIllustration('necklace'),
            desc: 'Diseño ilustrativo de joyería dorada'
        },
        {
            category: 'ANILLOS',
            title: 'Anillo Solitario Brillo',
            priceUsd: 12.00,
            costUsd: 5.50,
            img: makeJewelryIllustration('ring'),
            desc: 'Diseño ilustrativo de anillo'
        },
        {
            category: 'ARETES Y TOPOS',
            title: 'Aretes Aro Doble Tono',
            priceUsd: 10.00,
            costUsd: 4.50,
            img: makeJewelryIllustration('earrings'),
            desc: 'Diseño ilustrativo de aretes'
        },
        {
            category: 'PULSERAS',
            title: 'Pulsera Dijes Esencia',
            priceUsd: 14.00,
            costUsd: 6.00,
            img: makeJewelryIllustration('bracelet'),
            desc: 'Diseño ilustrativo de pulsera'
        }
    ];
}

function createEmptyMosaicBoxes() {
    return [
        { id: 'box-large', shape: 'large', label: 'Cuadro 1', src: '', title: '', priceUsd: 0 },
        { id: 'box-square', shape: 'square', label: 'Cuadro 2', src: '', title: '', priceUsd: 0 },
        { id: 'box-rect', shape: 'rect', label: 'Cuadro 3', src: '', title: '', priceUsd: 0 },
        { id: 'box-small-1', shape: 'small', label: 'Cuadro 4', src: '', title: '', priceUsd: 0 },
        { id: 'box-small-2', shape: 'small', label: 'Cuadro 5', src: '', title: '', priceUsd: 0 },
        { id: 'box-small-3', shape: 'small', label: 'Cuadro 6', src: '', title: '', priceUsd: 0 }
    ];
}

function createDefaultMosaicBoxes() {
    return [
        { id: 'box-large', shape: 'large', label: 'Cuadro 1', src: makeJewelryIllustration('necklace'), title: 'Collar Dije Dorado Clásico', priceUsd: 15.00 },
        { id: 'box-square', shape: 'square', label: 'Cuadro 2', src: makeJewelryIllustration('ring'), title: 'Anillo Solitario Brillo', priceUsd: 12.00 },
        { id: 'box-rect', shape: 'rect', label: 'Cuadro 3', src: makeJewelryIllustration('earrings'), title: 'Aretes Aro Doble Tono', priceUsd: 10.00 },
        { id: 'box-small-1', shape: 'small', label: 'Cuadro 4', src: makeJewelryIllustration('bracelet'), title: 'Pulsera Dijes Esencia', priceUsd: 14.00 },
        { id: 'box-small-2', shape: 'small', label: 'Cuadro 5', src: '', title: '', priceUsd: 0 },
        { id: 'box-small-3', shape: 'small', label: 'Cuadro 6', src: '', title: '', priceUsd: 0 }
    ];
}

let currentMode = 'login'; // 'login' | 'register'
let viewingAdminPanel = false;
let viewingClientPanel = false;
let selectedCategoryFilter = '';
let pendingUploadedDataUrl = '';
let savedImageReady = '';
let cachedServerUsers = null;

// Elementos del DOM
const storeView = document.getElementById('storeView');
const adminDashboard = document.getElementById('adminDashboard');
const clientDashboard = document.getElementById('clientDashboard');
const bottomNav = document.getElementById('bottomNav');
const adminSessionEmail = document.getElementById('adminSessionEmail');
const backToStoreBtn = document.getElementById('backToStoreBtn');
const returnClientBtn = document.getElementById('returnClientBtn');
const dashLogoutBtn = document.getElementById('dashLogoutBtn');

const clientDashboardName = document.getElementById('clientDashboardName');
const clientDashboardEmail = document.getElementById('clientDashboardEmail');
const clientBackToStoreBtn = document.getElementById('clientBackToStoreBtn');
const clientLogoutBtn = document.getElementById('clientLogoutBtn');
const clientCatalogTitle = document.getElementById('clientCatalogTitle');
const clientCatalogCountBadge = document.getElementById('clientCatalogCountBadge');
const clientCatalogGrid = document.getElementById('clientCatalogGrid');
const clientCartUnitsBadge = document.getElementById('clientCartUnitsBadge');
const clientCartItems = document.getElementById('clientCartItems');
const clientCartFooter = document.getElementById('clientCartFooter');
const clientCartTotalText = document.getElementById('clientCartTotalText');
const clientClearCartBtn = document.getElementById('clientClearCartBtn');
const clientWhatsappOrderBtn = document.getElementById('clientWhatsappOrderBtn');

const activeCategoryLabel = document.getElementById('activeCategoryLabel');
const resetCategoryFilterBtn = document.getElementById('resetCategoryFilterBtn');
const catalogHeading = document.getElementById('catalogHeading');
const drawerSearchInput = document.getElementById('drawerSearchInput');

const navContactoBtn = document.getElementById('navContactoBtn');
const drawerContactoBox = document.getElementById('drawerContactoBox');
const contactoChevron = document.getElementById('contactoChevron');
const drawerWhatsappLink = document.getElementById('drawerWhatsappLink');

const storeMosaicSection = document.getElementById('storeMosaicSection');
const storeMosaicGrid = document.getElementById('storeMosaicGrid');
const adminMosaicGrid = document.getElementById('adminMosaicGrid');
const resetMosaicBtn = document.getElementById('resetMosaicBtn');

const showcaseSection = document.getElementById('showcaseSection');
const showcaseTrack = document.getElementById('showcaseTrack');
const showcasePrevBtn = document.getElementById('showcasePrevBtn');
const showcaseNextBtn = document.getElementById('showcaseNextBtn');

const storeCartSection = document.getElementById('storeCartSection');
const storeCartUnitsBadge = document.getElementById('storeCartUnitsBadge');
const storeCartItems = document.getElementById('storeCartItems');
const storeCartFooter = document.getElementById('storeCartFooter');
const storeCartTotalText = document.getElementById('storeCartTotalText');
const clearCartBtn = document.getElementById('clearCartBtn');
const whatsappOrderBtn = document.getElementById('whatsappOrderBtn');

const supportWidgetWrap = document.getElementById('supportWidgetWrap');
const supportFloatBtn = document.getElementById('supportFloatBtn');
const supportPanel = document.getElementById('supportPanel');
const closeSupportPanelBtn = document.getElementById('closeSupportPanelBtn');
const supportRequestType = document.getElementById('supportRequestType');
const supportWhatsappSendBtn = document.getElementById('supportWhatsappSendBtn');

const adminWhatsappInput = document.getElementById('adminWhatsappInput');
const saveWhatsappBtn = document.getElementById('saveWhatsappBtn');

const totalUsersCount = document.getElementById('totalUsersCount');
const activeCartsCount = document.getElementById('activeCartsCount');
const adminUsersList = document.getElementById('adminUsersList');
const adminProductsManageList = document.getElementById('adminProductsManageList');

const authBackdrop = document.getElementById('authBackdrop');
const closeAuthBtn = document.getElementById('closeAuthBtn');
const authTitle = document.getElementById('authTitle');
const authSubtitle = document.getElementById('authSubtitle');
const modeBtns = document.querySelectorAll('.mode-btn');
const nameGroup = document.getElementById('nameGroup');
const authName = document.getElementById('authName');
const authEmail = document.getElementById('authEmail');
const authPassword = document.getElementById('authPassword');
const authSubmitBtn = document.getElementById('authSubmitBtn');
const authFeedback = document.getElementById('authFeedback');
const authForm = document.getElementById('authForm');
const authSessionBox = document.getElementById('authSessionBox');
const sessionInfoText = document.getElementById('sessionInfoText');
const openAdminDashFromModal = document.getElementById('openAdminDashFromModal');
const logoutBtn = document.getElementById('logoutBtn');

const bcvBadge = document.getElementById('bcvBadge');
const adminRateInput = document.getElementById('adminRateInput');
const saveRateBtn = document.getElementById('saveRateBtn');
const addProductForm = document.getElementById('addProductForm');
const extraProductsSection = document.getElementById('extraProductsSection');
const extraProductsGrid = document.getElementById('extraProductsGrid');

const newProdCategory = document.getElementById('newProdCategory');
const productUploadFields = document.getElementById('productUploadFields');
const newProdTitle = document.getElementById('newProdTitle');
const newProdPrice = document.getElementById('newProdPrice');
const newProdCost = document.getElementById('newProdCost');
const newProdDesc = document.getElementById('newProdDesc');
const publishProductBtn = document.getElementById('publishProductBtn');

const newProdFile = document.getElementById('newProdFile');
const pickFileBtn = document.getElementById('pickFileBtn');
const saveImageBtn = document.getElementById('saveImageBtn');
const downloadImgFileBtn = document.getElementById('downloadImgFileBtn');
const newProdImgUrl = document.getElementById('newProdImgUrl');
const applyUrlBtn = document.getElementById('applyUrlBtn');
const imgSaveStatus = document.getElementById('imgSaveStatus');
const imgPreviewBox = document.getElementById('imgPreviewBox');
const imgPreviewEl = document.getElementById('imgPreviewEl');
const clearImgBtn = document.getElementById('clearImgBtn');

function normalizeEmail(email) {
    return (email || '').trim().toLowerCase();
}

function normalizeUserRecord(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const email = normalizeEmail(raw.email || raw.correo);
    if (!email) return null;
    return {
        name: (raw.name || raw.nombre || 'Cliente').trim(),
        email,
        password: raw.password || '',
        role: raw.role || 'user',
        cart: Array.isArray(raw.cart) ? raw.cart : []
    };
}

function seedIllustrativeDataIfNeeded() {
    if (localStorage.getItem(STORAGE_KEYS.ILLUSTRATIVE_SEEDED)) return;

    const existingProducts = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!existingProducts) {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(getIllustrativeProductsSeed()));
    }

    const existingMosaic = localStorage.getItem(STORAGE_KEYS.MOSAIC);
    if (!existingMosaic) {
        localStorage.setItem(STORAGE_KEYS.MOSAIC, JSON.stringify(createDefaultMosaicBoxes()));
    }

    localStorage.setItem(STORAGE_KEYS.ILLUSTRATIVE_SEEDED, '1');
}

function getLocalUsers() {
    try {
        const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
        return parsed.map(normalizeUserRecord).filter(Boolean);
    } catch {
        return [];
    }
}

function saveLocalUsers(users) {
    const clean = (Array.isArray(users) ? users : []).map(normalizeUserRecord).filter(Boolean);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(clean));
}

function getUsers() {
    if (Array.isArray(cachedServerUsers)) {
        return cachedServerUsers;
    }
    return getLocalUsers();
}

function saveUsers(users) {
    const clean = (Array.isArray(users) ? users : []).map(normalizeUserRecord).filter(Boolean);
    cachedServerUsers = clean;
    saveLocalUsers(clean);
}

async function fetchUsersFromServer() {
    try {
        const res = await fetch(API_ENDPOINTS.USERS);
        if (!res.ok) return null;
        const data = await res.json().catch(() => null);
        const list = Array.isArray(data) ? data : (Array.isArray(data && data.users) ? data.users : null);
        if (!list) return null;
        const normalized = list.map(normalizeUserRecord).filter(Boolean);
        cachedServerUsers = normalized;
        saveLocalUsers(normalized);
        return normalized;
    } catch {
        return null;
    }
}

async function syncUserCartToServer(email, cart) {
    const cleanEmail = normalizeEmail(email);
    if (!cleanEmail) return;
    try {
        await fetch(API_ENDPOINTS.USER_CART(cleanEmail), {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: cleanEmail, cart })
        });
    } catch {
        // Mantiene respaldo local si el endpoint aún no responde
    }
}

async function registerClientRequest({ name, email, password }) {
    const cleanEmail = normalizeEmail(email);
    const cleanName = (name || 'Cliente').trim() || 'Cliente';
    const localUsers = getLocalUsers();

    try {
        const res = await fetch(API_ENDPOINTS.REGISTER, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: cleanName,
                email: cleanEmail,
                password
            })
        });

        const data = await res.json().catch(() => ({}));

        if (res.status === 409) {
            return {
                ok: false,
                message: data.message || 'Ese correo ya está registrado.'
            };
        }

        if (res.ok) {
            const createdUser = normalizeUserRecord(data.user || {
                name: cleanName,
                email: cleanEmail,
                role: 'user',
                cart: []
            });
            const mergedLocal = [
                ...localUsers.filter(u => u.email !== cleanEmail),
                ...(createdUser ? [createdUser] : [])
            ];
            saveUsers(mergedLocal);
            return { ok: true, user: createdUser };
        }

        if (res.status >= 400 && res.status < 500) {
            return {
                ok: false,
                message: data.message || 'No se pudo crear la cuenta.'
            };
        }
    } catch {
        // Respaldo local si la red o el servidor no están disponibles
    }

    if (localUsers.some(u => u.email === cleanEmail)) {
        return { ok: false, message: 'Ese correo ya está registrado.' };
    }

    const fallbackUser = {
        name: cleanName,
        email: cleanEmail,
        password,
        role: 'user',
        cart: []
    };
    saveUsers([...localUsers, fallbackUser]);
    return { ok: true, user: fallbackUser };
}

async function loginClientRequest({ email, password }) {
    const cleanEmail = normalizeEmail(email);
    const localUsers = getLocalUsers();

    try {
        const res = await fetch(API_ENDPOINTS.LOGIN, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: cleanEmail, password })
        });

        const data = await res.json().catch(() => ({}));

        if (res.ok && data.user) {
            const serverUser = normalizeUserRecord(data.user);
            if (serverUser) {
                const existingLocal = localUsers.find(u => u.email === cleanEmail);
                const mergedCart = serverUser.cart.length > 0
                    ? serverUser.cart
                    : (existingLocal && Array.isArray(existingLocal.cart) ? existingLocal.cart : []);
                const fullUser = { ...serverUser, cart: mergedCart };
                saveUsers([
                    ...localUsers.filter(u => u.email !== cleanEmail),
                    fullUser
                ]);
                return { ok: true, user: fullUser };
            }
        }

        if (res.status === 401 || res.status === 404) {
            return { ok: false, message: data.message || 'Correo o contraseña incorrectos.' };
        }
    } catch {
        // Respaldo local si la API no está disponible
    }

    const foundUser = localUsers.find(u => u.email === cleanEmail && u.password === password);
    if (!foundUser) {
        return { ok: false, message: 'Correo o contraseña incorrectos.' };
    }

    return { ok: true, user: foundUser };
}

function getSession() {
    try {
        const session = JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION)) || null;
        if (!session) return null;
        return {
            ...session,
            email: normalizeEmail(session.email)
        };
    } catch {
        return null;
    }
}

function getGuestCart() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.GUEST_CART)) || [];
    } catch {
        return [];
    }
}

function saveGuestCart(cart) {
    localStorage.setItem(STORAGE_KEYS.GUEST_CART, JSON.stringify(cart));
}

function mergeCarts(primaryCart, secondaryCart) {
    const merged = Array.isArray(primaryCart) ? primaryCart.map(item => ({ ...item })) : [];
    const extra = Array.isArray(secondaryCart) ? secondaryCart : [];

    extra.forEach(item => {
        if (!item || !item.title) return;
        const qtyToAdd = Number(item.qty) > 0 ? Number(item.qty) : 1;
        const existing = merged.find(m => m.title === item.title);
        if (existing) {
            existing.qty = (Number(existing.qty) || 1) + qtyToAdd;
        } else {
            merged.push({
                title: item.title,
                priceUsd: Number(item.priceUsd) || 0,
                qty: qtyToAdd
            });
        }
    });

    return merged;
}

function getWhatsappPhone() {
    const saved = (localStorage.getItem(STORAGE_KEYS.WHATSAPP) || '').replace(/\D+/g, '');
    return saved || DEFAULT_WHATSAPP_PHONE;
}

function setWhatsappPhone(phone) {
    const clean = (phone || '').replace(/\D+/g, '') || DEFAULT_WHATSAPP_PHONE;
    localStorage.setItem(STORAGE_KEYS.WHATSAPP, clean);
    if (adminWhatsappInput) adminWhatsappInput.value = clean;
    syncWhatsappLinks();
}

function getRate() {
    const saved = parseFloat(localStorage.getItem(STORAGE_KEYS.RATE));
    return Number.isFinite(saved) && saved > 0 ? saved : 919.82;
}

function setRate(rate) {
    localStorage.setItem(STORAGE_KEYS.RATE, String(rate));
    renderRateAndPrices();
    renderStoreCart();
    renderClientDashboard();
    if (viewingAdminPanel) renderAdminDashboard();
}

function getExtraProducts() {
    try {
        const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS)) || [];
        return list.filter(p => Boolean(p && p.img));
    } catch {
        return [];
    }
}

function saveExtraProducts(products) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

function navigateStoreSection(targetSelector, category = '', closeDrawer = true) {
    selectedCategoryFilter = category;
    viewingAdminPanel = false;
    viewingClientPanel = false;
    updateViewVisibility();
    renderExtraProducts();

    if (closeDrawer) {
        const sideDrawer = document.getElementById('sideDrawer');
        const overlay = document.getElementById('overlay');
        if (sideDrawer) sideDrawer.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
    }

    const el = document.querySelector(targetSelector);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
    }
}

function getMosaicBoxes() {
    try {
        const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.MOSAIC));
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch {
        // Usa configuración por defecto
    }
    return createDefaultMosaicBoxes();
}

function saveMosaicBoxes(boxes) {
    localStorage.setItem(STORAGE_KEYS.MOSAIC, JSON.stringify(boxes));
    renderMosaic();
}

function getActiveCartItems() {
    const session = getSession();
    if (session && session.role === 'user') {
        const users = getUsers();
        const found = users.find(u => u.email === session.email);
        return found && Array.isArray(found.cart) ? found.cart : [];
    }
    return getGuestCart();
}

function setActiveCartItems(cart) {
    const session = getSession();
    if (session && session.role === 'user') {
        const users = getUsers();
        const idx = users.findIndex(u => u.email === session.email);
        if (idx !== -1) {
            users[idx].cart = cart;
            saveUsers(users);
        } else {
            saveUsers([
                ...users,
                {
                    name: session.name || 'Cliente',
                    email: session.email,
                    password: '',
                    role: 'user',
                    cart
                }
            ]);
        }
        syncUserCartToServer(session.email, cart);
    } else {
        saveGuestCart(cart);
    }
    syncCartBadges();
    renderStoreCart();
    renderClientDashboard();
    if (viewingAdminPanel) renderAdminDashboard();
}

function addItemToActiveCart(product) {
    const cart = [...getActiveCartItems()];
    const price = Number(product.priceUsd) > 0 ? Number(product.priceUsd) : 1;
    const title = (product.title || 'Accesorio').trim();
    const existing = cart.find(item => item.title === title);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ title, priceUsd: price, qty: 1 });
    }
    setActiveCartItems(cart);
}

function changeCartItemQty(index, delta) {
    const cart = [...getActiveCartItems()];
    if (!cart[index]) return;
    cart[index].qty = (cart[index].qty || 1) + delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    setActiveCartItems(cart);
}

function buildWhatsappUrl(phone, text) {
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

function buildCartWhatsappMessage() {
    const items = getActiveCartItems();
    const rate = getRate();
    const session = getSession();

    if (items.length === 0) {
        return selectedCategoryFilter
            ? `Hola SC Joyas, me interesa consultar accesorios en la categoría ${selectedCategoryFilter}.`
            : 'Hola SC Joyas, quiero consultar disponibilidad y precios de accesorios.';
    }

    const lines = items.map(p => {
        const unitPrice = Number(p.priceUsd) || 0;
        const qty = Number(p.qty) || 1;
        const subtotal = unitPrice * qty;
        return `• ${p.title} x${qty} — $${subtotal.toFixed(2)} (${formatBs(subtotal * rate)} Bs.)`;
    });

    const totalUsd = items.reduce((sum, p) => sum + ((Number(p.priceUsd) || 0) * (Number(p.qty) || 1)), 0);
    const totalBs = totalUsd * rate;

    const messageLines = [
        'Hola SC Joyas, quiero enviar mi solicitud de pedido:',
        ...lines,
        `Total: $${totalUsd.toFixed(2)} (${formatBs(totalBs)} Bs.)`,
        `Tasa BCV: ${formatBs(rate)} Bs.`,
        '',
        '--- Datos de compra ---',
        `Nombre: ${session && session.name ? session.name : ''}`,
        `Correo: ${session && session.email ? session.email : ''}`,
        'Método de pago: ',
        'Zona de entrega / Envío: '
    ];

    return messageLines.join('\n');
}

function buildSupportWhatsappUrl() {
    const phone = getWhatsappPhone();
    const session = getSession();
    const reqType = supportRequestType ? supportRequestType.value : 'Atención al cliente';
    const text = [
        'Hola SC Joyas, necesito Atención al Cliente.',
        `Tipo de requerimiento: ${reqType}`,
        session && session.name ? `Cliente: ${session.name}` : '',
        session && session.email ? `Correo: ${session.email}` : ''
    ].filter(Boolean).join('\n');

    return buildWhatsappUrl(phone, text);
}

function syncWhatsappLinks() {
    const phone = getWhatsappPhone();
    const cartMessage = buildCartWhatsappMessage();
    const cartUrl = buildWhatsappUrl(phone, cartMessage);

    if (whatsappOrderBtn) {
        whatsappOrderBtn.href = cartUrl;
    }
    if (supportWhatsappSendBtn) {
        supportWhatsappSendBtn.href = buildSupportWhatsappUrl();
    }
    if (drawerWhatsappLink) {
        drawerWhatsappLink.href = cartUrl;
    }
    if (clientWhatsappOrderBtn) {
        clientWhatsappOrderBtn.href = cartUrl;
    }
}

function renderShowcaseCarousel() {
    if (!showcaseSection || !showcaseTrack) return;
    const products = getExtraProducts();
    const rate = getRate();

    if (products.length === 0) {
        showcaseSection.hidden = true;
        showcaseTrack.innerHTML = '';
        return;
    }

    showcaseSection.hidden = false;
    showcaseTrack.innerHTML = '';

    products.forEach((item, idx) => {
        const card = document.createElement('article');
        card.className = 'showcase-card';
        const bsPrice = formatBs(item.priceUsd * rate);
        const tagText = item.category ? item.category.split(' ')[0] : (idx === 0 ? 'DESTACADO' : 'JOYA');

        card.innerHTML = `
            <div class="showcase-img-wrap">
                <img src="${item.img}" alt="${item.title}">
                <span class="jewel-tag">${tagText}</span>
            </div>
            <h4>${item.title}</h4>
            <p class="card-price">$${item.priceUsd.toFixed(2)} <span class="price-bs">(${bsPrice} Bs.)</span></p>
            <button type="button" class="extra-add-btn">AÑADIR AL CARRITO</button>
        `;

        card.querySelector('.extra-add-btn').addEventListener('click', () => {
            addItemToActiveCart({ title: item.title, priceUsd: item.priceUsd });
        });

        showcaseTrack.appendChild(card);
    });
}

function renderStoreCart() {
    const items = getActiveCartItems();
    const rate = getRate();
    const totalUnits = items.reduce((sum, item) => sum + (item.qty || 1), 0);

    if (storeCartUnitsBadge) {
        storeCartUnitsBadge.textContent = `${totalUnits} art.`;
    }

    if (storeCartItems) {
        if (items.length === 0) {
            storeCartItems.innerHTML = `<p class="empty-state">No hay artículos en el carrito todavía.</p>`;
        } else {
            const list = document.createElement('div');
            list.className = 'store-cart-list';

            items.forEach((item, idx) => {
                const lineUsd = (item.priceUsd || 0) * (item.qty || 1);
                const row = document.createElement('div');
                row.className = 'store-cart-item';
                row.innerHTML = `
                    <div class="store-cart-item-info">
                        <strong>${item.title}</strong>
                        <span>$${lineUsd.toFixed(2)} (${formatBs(lineUsd * rate)} Bs.)</span>
                    </div>
                    <div class="store-cart-item-actions">
                        <button type="button" class="qty-btn minus-btn">-</button>
                        <span>${item.qty}</span>
                        <button type="button" class="qty-btn plus-btn">+</button>
                        <button type="button" class="qty-btn del-btn" title="Quitar">×</button>
                    </div>
                `;
                row.querySelector('.minus-btn').addEventListener('click', () => changeCartItemQty(idx, -1));
                row.querySelector('.plus-btn').addEventListener('click', () => changeCartItemQty(idx, 1));
                row.querySelector('.del-btn').addEventListener('click', () => {
                    const next = getActiveCartItems().filter((_, i) => i !== idx);
                    setActiveCartItems(next);
                });
                list.appendChild(row);
            });

            storeCartItems.innerHTML = '';
            storeCartItems.appendChild(list);
        }
    }

    if (storeCartFooter) {
        storeCartFooter.hidden = items.length === 0;
        const totalUsd = items.reduce((sum, p) => sum + ((p.priceUsd || 0) * (p.qty || 1)), 0);
        if (storeCartTotalText) {
            storeCartTotalText.textContent = `$${totalUsd.toFixed(2)} (${formatBs(totalUsd * rate)} Bs.)`;
        }
    }

    syncWhatsappLinks();
}

function renderClientDashboard() {
    if (!clientDashboard) return;
    const session = getSession();
    const isClient = Boolean(session && session.role === 'user');
    const rate = getRate();

    if (!isClient) {
        clientDashboard.hidden = true;
        return;
    }

    if (clientDashboardName) {
        clientDashboardName.textContent = session.name ? `Hola, ${session.name}` : 'Panel de Cliente';
    }
    if (clientDashboardEmail) {
        clientDashboardEmail.textContent = session.email || '';
    }

    document.querySelectorAll('.client-cat-btn').forEach(btn => {
        const cat = btn.dataset.category || '';
        btn.classList.toggle('active', cat === selectedCategoryFilter);
    });

    const allProducts = getExtraProducts();
    const filtered = selectedCategoryFilter
        ? allProducts.filter(p => p.category === selectedCategoryFilter)
        : allProducts;

    if (clientCatalogTitle) {
        clientCatalogTitle.innerHTML = `<i class='bx bx-diamond'></i> ${selectedCategoryFilter || 'Catálogo Completo'}`;
    }
    if (clientCatalogCountBadge) {
        clientCatalogCountBadge.textContent = `${filtered.length} art.`;
    }

    if (clientCatalogGrid) {
        if (filtered.length === 0) {
            clientCatalogGrid.innerHTML = `<p class="empty-state">No hay accesorios en ${selectedCategoryFilter || 'el catálogo'} todavía.</p>`;
        } else {
            clientCatalogGrid.innerHTML = '';
            filtered.forEach(item => {
                const card = document.createElement('article');
                card.className = 'extra-card';
                const bsPrice = formatBs(item.priceUsd * rate);
                card.innerHTML = `
                    <div class="card-img-frame">
                        <img src="${item.img}" alt="${item.title}">
                    </div>
                    <h4>${item.title}</h4>
                    <p class="card-price">$${item.priceUsd.toFixed(2)} <span class="price-bs">(${bsPrice} Bs.)</span></p>
                    <button type="button" class="extra-add-btn">AÑADIR AL CARRITO</button>
                `;
                card.querySelector('.extra-add-btn').addEventListener('click', () => {
                    addItemToActiveCart({ title: item.title, priceUsd: item.priceUsd });
                });
                clientCatalogGrid.appendChild(card);
            });
        }
    }

    const cart = getActiveCartItems();
    const units = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    if (clientCartUnitsBadge) {
        clientCartUnitsBadge.textContent = `${units} art.`;
    }

    if (clientCartItems) {
        if (cart.length === 0) {
            clientCartItems.innerHTML = `<p class="empty-state">Tu carrito está vacío. Selecciona accesorios arriba para añadirlos.</p>`;
        } else {
            const list = document.createElement('div');
            list.className = 'store-cart-list';
            cart.forEach((item, idx) => {
                const lineUsd = (item.priceUsd || 0) * (item.qty || 1);
                const row = document.createElement('div');
                row.className = 'store-cart-item';
                row.innerHTML = `
                    <div class="store-cart-item-info">
                        <strong>${item.title}</strong>
                        <span>$${lineUsd.toFixed(2)} (${formatBs(lineUsd * rate)} Bs.)</span>
                    </div>
                    <div class="store-cart-item-actions">
                        <button type="button" class="qty-btn minus-btn">-</button>
                        <span>${item.qty}</span>
                        <button type="button" class="qty-btn plus-btn">+</button>
                        <button type="button" class="qty-btn del-btn" title="Quitar">×</button>
                    </div>
                `;
                row.querySelector('.minus-btn').addEventListener('click', () => changeCartItemQty(idx, -1));
                row.querySelector('.plus-btn').addEventListener('click', () => changeCartItemQty(idx, 1));
                row.querySelector('.del-btn').addEventListener('click', () => {
                    const next = getActiveCartItems().filter((_, i) => i !== idx);
                    setActiveCartItems(next);
                });
                list.appendChild(row);
            });
            clientCartItems.innerHTML = '';
            clientCartItems.appendChild(list);
        }
    }

    if (clientCartFooter) {
        clientCartFooter.hidden = cart.length === 0;
        const totalUsd = cart.reduce((sum, p) => sum + ((p.priceUsd || 0) * (p.qty || 1)), 0);
        if (clientCartTotalText) {
            clientCartTotalText.textContent = `$${totalUsd.toFixed(2)} (${formatBs(totalUsd * rate)} Bs.)`;
        }
    }

    syncWhatsappLinks();
}

function compressImageFile(file, maxWidth = 800, quality = 0.78) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const img = new Image();
            img.onload = () => {
                const scale = Math.min(1, maxWidth / img.width);
                const canvas = document.createElement('canvas');
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.onerror = reject;
            img.src = reader.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function clearMosaicBoxCompletely(box) {
    box.src = '';
    box.title = '';
    box.priceUsd = 0;
}

function renderMosaic() {
    const boxes = getMosaicBoxes();

    if (storeMosaicSection && storeMosaicGrid) {
        storeMosaicGrid.innerHTML = '';
        const filledBoxes = boxes.filter(b => Boolean(b.src));

        if (filledBoxes.length === 0) {
            storeMosaicSection.hidden = true;
        } else {
            storeMosaicSection.hidden = false;
            filledBoxes.forEach(box => {
                const div = document.createElement('div');
                div.className = `mosaic-box shape-${box.shape}`;
                const hasProduct = Boolean(box.title && Number(box.priceUsd) > 0);
                const addBtnHtml = hasProduct
                    ? `<button type="button" class="store-mosaic-add-btn"><i class='bx bx-cart-add'></i> Añadir · $${Number(box.priceUsd).toFixed(2)}</button>`
                    : '';

                div.innerHTML = `
                    <img src="${box.src}" alt="${box.title || ''}">
                    ${addBtnHtml}
                `;

                if (hasProduct) {
                    div.querySelector('.store-mosaic-add-btn').addEventListener('click', () => {
                        addItemToActiveCart({ title: box.title, priceUsd: Number(box.priceUsd) });
                    });
                }
                storeMosaicGrid.appendChild(div);
            });
        }
    }

    if (adminMosaicGrid) {
        adminMosaicGrid.innerHTML = '';

        boxes.forEach((box, idx) => {
            const div = document.createElement('div');
            div.className = `mosaic-box shape-${box.shape}`;

            const imgHtml = box.src ? `<img src="${box.src}" alt="${box.title || ''}">` : '';
            const statusText = box.src
                ? (box.title ? `Foto activa · ${box.title}` : 'Foto activa')
                : 'Cuadro vacío — coloca una foto o enlace';

            div.innerHTML = `
                ${imgHtml}
                <div class="mosaic-box-inner">
                    <div class="mosaic-box-header">
                        <span class="mosaic-shape-badge">${box.label}</span>
                        <div class="mosaic-move-group">
                            <button type="button" class="mosaic-mini-btn move-left" title="Mover antes" ${idx === 0 ? 'disabled' : ''}>
                                <i class='bx bx-chevron-left'></i>
                            </button>
                            <button type="button" class="mosaic-mini-btn move-right" title="Mover después" ${idx === boxes.length - 1 ? 'disabled' : ''}>
                                <i class='bx bx-chevron-right'></i>
                            </button>
                            <button type="button" class="mosaic-mini-btn del clear-box-photo" title="Eliminar foto y datos" ${box.src || box.title || box.priceUsd ? '' : 'disabled'}>
                                <i class='bx bx-trash'></i> Quitar
                            </button>
                        </div>
                    </div>

                    <div class="mosaic-slot-actions">
                        <input type="file" class="box-file-input" accept="image/*" hidden>
                        <button type="button" class="mosaic-mini-btn pick-box-photo">
                            <i class='bx bx-upload'></i> Colocar foto
                        </button>
                        <input type="url" class="mosaic-url-input" placeholder="O pega enlace de imagen..." value="${box.src && box.src.startsWith('http') ? box.src : ''}">
                        <button type="button" class="mosaic-mini-btn apply-box-url">Usar URL</button>
                    </div>

                    <div class="mosaic-product-row">
                        <input type="text" class="box-title-input" placeholder="Nombre del accesorio" value="${box.title || ''}">
                        <input type="number" step="0.01" min="0" class="box-price-input price-field" placeholder="Precio $" value="${box.priceUsd || ''}">
                        <button type="button" class="mosaic-mini-btn save-box-prod">Guardar</button>
                    </div>

                    <span class="mosaic-status-note">${statusText}</span>
                </div>
            `;

            div.querySelector('.move-left').addEventListener('click', () => {
                const list = getMosaicBoxes();
                if (idx > 0) {
                    [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
                    saveMosaicBoxes(list);
                }
            });

            div.querySelector('.move-right').addEventListener('click', () => {
                const list = getMosaicBoxes();
                if (idx < list.length - 1) {
                    [list[idx], list[idx + 1]] = [list[idx + 1], list[idx]];
                    saveMosaicBoxes(list);
                }
            });

            div.querySelector('.clear-box-photo').addEventListener('click', () => {
                const list = getMosaicBoxes();
                clearMosaicBoxCompletely(list[idx]);
                saveMosaicBoxes(list);
            });

            const fileInput = div.querySelector('.box-file-input');
            div.querySelector('.pick-box-photo').addEventListener('click', () => fileInput.click());
            fileInput.addEventListener('change', async () => {
                const file = fileInput.files && fileInput.files[0];
                if (!file) return;
                try {
                    const dataUrl = await compressImageFile(file);
                    const list = getMosaicBoxes();
                    list[idx].src = dataUrl;
                    saveMosaicBoxes(list);
                } catch {
                    // Ignora archivo no válido
                }
            });

            const urlInput = div.querySelector('.mosaic-url-input');
            div.querySelector('.apply-box-url').addEventListener('click', () => {
                const val = urlInput.value.trim();
                const list = getMosaicBoxes();
                if (!val) {
                    clearMosaicBoxCompletely(list[idx]);
                } else {
                    list[idx].src = val;
                }
                saveMosaicBoxes(list);
            });

            const titleInput = div.querySelector('.box-title-input');
            const priceInput = div.querySelector('.box-price-input');
            div.querySelector('.save-box-prod').addEventListener('click', () => {
                const list = getMosaicBoxes();
                list[idx].title = titleInput.value.trim();
                list[idx].priceUsd = parseFloat(priceInput.value) || 0;
                saveMosaicBoxes(list);
            });

            adminMosaicGrid.appendChild(div);
        });
    }
}

function formatBs(amount) {
    return amount.toLocaleString('es-VE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function setImageStatus(text, isReady = false) {
    if (!imgSaveStatus) return;
    imgSaveStatus.textContent = text;
    imgSaveStatus.classList.toggle('ready', isReady);
}

function syncCategoryStepState() {
    const hasCategory = Boolean(newProdCategory && newProdCategory.value);
    const controls = [
        newProdTitle,
        newProdPrice,
        newProdCost,
        newProdDesc,
        pickFileBtn,
        saveImageBtn,
        downloadImgFileBtn,
        newProdImgUrl,
        applyUrlBtn,
        publishProductBtn
    ];

    controls.forEach(el => {
        if (el) el.disabled = !hasCategory;
    });

    if (productUploadFields) {
        productUploadFields.classList.toggle('disabled-step', !hasCategory);
    }

    if (!hasCategory) {
        setImageStatus('Primero selecciona una categoría arriba.', false);
    } else if (!savedImageReady && !pendingUploadedDataUrl) {
        setImageStatus(`Categoría "${newProdCategory.value}" lista. Carga o guarda la foto.`, true);
    }
}

function showPreview(src) {
    if (!imgPreviewBox || !imgPreviewEl) return;
    if (src) {
        imgPreviewEl.src = src;
        imgPreviewBox.hidden = false;
    } else {
        imgPreviewEl.removeAttribute('src');
        imgPreviewBox.hidden = true;
    }
}

function triggerImageFileDownload(dataUrlOrUrl, fileName = 'accesorio-scjoyas.jpg') {
    if (!dataUrlOrUrl) return;
    const link = document.createElement('a');
    link.href = dataUrlOrUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function syncCartBadges() {
    const items = getActiveCartItems();
    const totalUnits = items.reduce((sum, item) => sum + (item.qty || 1), 0);
    const cartCount = document.getElementById('cartCount');
    const bottomCartCount = document.getElementById('bottomCartCount');
    if (cartCount) cartCount.textContent = totalUnits;
    if (bottomCartCount) bottomCartCount.textContent = totalUnits;
}

function renderRateAndPrices() {
    const rate = getRate();
    if (bcvBadge) {
        bcvBadge.textContent = `BCV: ${formatBs(rate)} Bs.`;
    }
    if (adminRateInput) {
        adminRateInput.value = rate;
    }
    if (adminWhatsappInput) {
        adminWhatsappInput.value = getWhatsappPhone();
    }
    renderShowcaseCarousel();
    renderExtraProducts();
    renderClientDashboard();
    syncWhatsappLinks();
}

function renderExtraProducts() {
    const allProducts = getExtraProducts();
    const filtered = selectedCategoryFilter
        ? allProducts.filter(p => p.category === selectedCategoryFilter)
        : allProducts;

    if (activeCategoryLabel) {
        activeCategoryLabel.textContent = selectedCategoryFilter || 'JOYERÍA';
    }
    if (resetCategoryFilterBtn) {
        resetCategoryFilterBtn.hidden = !selectedCategoryFilter;
    }
    if (catalogHeading) {
        catalogHeading.textContent = selectedCategoryFilter || 'Accesorios disponibles';
    }

    const rate = getRate();
    const session = getSession();
    const isAdmin = Boolean(session && session.role === 'admin');

    if (!extraProductsSection || !extraProductsGrid) return;

    if (filtered.length === 0) {
        extraProductsSection.hidden = !selectedCategoryFilter;
        extraProductsGrid.innerHTML = selectedCategoryFilter
            ? `<p class="empty-state">No hay accesorios cargados en "${selectedCategoryFilter}" todavía.</p>`
            : '';
        return;
    }

    extraProductsSection.hidden = false;
    extraProductsGrid.innerHTML = '';

    filtered.forEach(item => {
        const card = document.createElement('article');
        card.className = 'extra-card';
        const bsPrice = formatBs(item.priceUsd * rate);
        const costLine = isAdmin && typeof item.costUsd === 'number'
            ? `<p class="card-cost">Costo: $${item.costUsd.toFixed(2)}</p>`
            : '';

        card.innerHTML = `
            <div class="card-img-frame">
                <img src="${item.img}" alt="${item.title}">
            </div>
            <h4>${item.title}</h4>
            <p class="card-price">$${item.priceUsd.toFixed(2)} <span class="price-bs">(${bsPrice} Bs.)</span></p>
            ${costLine}
            <button type="button" class="extra-add-btn">AÑADIR AL CARRITO</button>
        `;
        card.querySelector('.extra-add-btn').addEventListener('click', () => {
            addItemToActiveCart({ title: item.title, priceUsd: item.priceUsd });
        });
        extraProductsGrid.appendChild(card);
    });
}

function renderAdminProductsManage() {
    if (!adminProductsManageList) return;
    const products = getExtraProducts();

    if (products.length === 0) {
        adminProductsManageList.innerHTML = `<p class="empty-state">No hay accesorios con foto cargados todavía.</p>`;
        return;
    }

    adminProductsManageList.innerHTML = '';

    products.forEach((item, index) => {
        const row = document.createElement('div');
        row.className = 'admin-prod-row';
        const catLabel = item.category ? `${item.category} · ` : '';

        row.innerHTML = `
            <img class="admin-prod-thumb" src="${item.img}" alt="${item.title}">
            <div class="admin-prod-meta">
                <strong>${item.title}</strong>
                <span>${catLabel}Venta: $${item.priceUsd.toFixed(2)} · Costo: $${Number(item.costUsd || 0).toFixed(2)}</span>
            </div>
            <div class="admin-prod-actions">
                <button type="button" class="btn-danger-sm del-prod-btn">
                    Quitar foto y artículo
                </button>
            </div>
        `;

        row.querySelector('.del-prod-btn').addEventListener('click', () => {
            const updated = getExtraProducts().filter((_, i) => i !== index);
            saveExtraProducts(updated);
            renderShowcaseCarousel();
            renderExtraProducts();
            renderClientDashboard();
            renderAdminProductsManage();
        });

        adminProductsManageList.appendChild(row);
    });
}

function renderAdminDashboard() {
    const session = getSession();
    if (!session || session.role !== 'admin') {
        if (adminDashboard) adminDashboard.hidden = true;
        return;
    }

    const users = getUsers();
    const rate = getRate();

    if (adminSessionEmail) {
        adminSessionEmail.textContent = session.email;
    }

    if (totalUsersCount) {
        totalUsersCount.textContent = users.length;
    }

    const withItems = users.filter(u => Array.isArray(u.cart) && u.cart.length > 0);
    if (activeCartsCount) {
        activeCartsCount.textContent = withItems.length;
    }

    if (adminUsersList) {
        if (users.length === 0) {
            adminUsersList.innerHTML = `<p class="empty-state">Aún no hay personas registradas en la tienda.</p>`;
        } else {
            adminUsersList.innerHTML = '';

            users.forEach(user => {
                const cart = Array.isArray(user.cart) ? user.cart : [];
                const units = cart.reduce((acc, item) => acc + (item.qty || 1), 0);
                const totalUsd = cart.reduce((acc, item) => acc + ((item.priceUsd || 0) * (item.qty || 1)), 0);
                const totalBs = totalUsd * rate;

                const card = document.createElement('div');
                card.className = 'user-item-card';

                const cartHtml = cart.length === 0
                    ? `<div class="user-cart-detail"><span class="empty-state">Carrito vacío</span></div>`
                    : `<div class="user-cart-detail">
                        <strong>Carrito (${units} art.):</strong>
                        <ul>
                            ${cart.map(p => `<li>${p.title} x${p.qty} — $${(p.priceUsd * p.qty).toFixed(2)}</li>`).join('')}
                        </ul>
                        <div style="margin-top:6px;"><strong>Total:</strong> $${totalUsd.toFixed(2)} (${formatBs(totalBs)} Bs.)</div>
                       </div>`;

                card.innerHTML = `
                    <div class="user-item-header">
                        <span class="user-item-name">${user.name || 'Cliente'}</span>
                        <span class="cart-chip">${units} en carrito</span>
                    </div>
                    <div class="user-item-email">${user.email}</div>
                    ${cartHtml}
                `;
                adminUsersList.appendChild(card);
            });
        }
    }

    renderMosaic();
    renderAdminProductsManage();

    fetchUsersFromServer().then(freshUsers => {
        if (!Array.isArray(freshUsers) || !viewingAdminPanel) return;
        if (totalUsersCount) totalUsersCount.textContent = freshUsers.length;
        if (activeCartsCount) {
            activeCartsCount.textContent = freshUsers.filter(u => Array.isArray(u.cart) && u.cart.length > 0).length;
        }
    });
}

function updateViewVisibility() {
    const session = getSession();
    const isAdminLogged = Boolean(session && session.role === 'admin');
    const isClientLogged = Boolean(session && session.role === 'user');

    if (!isAdminLogged) {
        viewingAdminPanel = false;
    }
    if (!isClientLogged) {
        viewingClientPanel = false;
    }

    if (returnClientBtn) {
        returnClientBtn.hidden = !isClientLogged;
    }

    if (supportWidgetWrap) {
        supportWidgetWrap.hidden = Boolean(viewingAdminPanel && isAdminLogged);
    }

    if (viewingAdminPanel && isAdminLogged) {
        storeView.hidden = true;
        if (clientDashboard) clientDashboard.hidden = true;
        adminDashboard.hidden = false;
        if (bottomNav) bottomNav.hidden = true;
        document.body.classList.add('admin-mode');
        renderAdminDashboard();
    } else if (viewingClientPanel && isClientLogged && clientDashboard) {
        storeView.hidden = true;
        adminDashboard.hidden = true;
        clientDashboard.hidden = false;
        if (bottomNav) bottomNav.hidden = true;
        document.body.classList.add('admin-mode');
        renderClientDashboard();
    } else {
        storeView.hidden = false;
        adminDashboard.hidden = true;
        if (clientDashboard) clientDashboard.hidden = true;
        if (bottomNav) bottomNav.hidden = false;
        document.body.classList.remove('admin-mode');
        renderMosaic();
        renderShowcaseCarousel();
        renderStoreCart();
    }

    renderExtraProducts();
    syncWhatsappLinks();
}

function setSession(session) {
    if (session) {
        localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify({
            ...session,
            email: normalizeEmail(session.email)
        }));
    } else {
        localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
    syncAccountLabels();
    syncCartBadges();
    updateViewVisibility();
}

function showFeedback(msg, type = 'error') {
    authFeedback.textContent = msg;
    authFeedback.className = `auth-feedback ${type}`;
    authFeedback.hidden = false;
}

function clearFeedback() {
    authFeedback.hidden = true;
    authFeedback.textContent = '';
}

function renderModal() {
    clearFeedback();
    const session = getSession();

    modeBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === currentMode);
    });

    const isRegister = currentMode === 'register';
    authTitle.textContent = isRegister ? 'Crear cuenta' : 'Iniciar sesión';
    authSubtitle.textContent = isRegister
        ? 'Regístrate para guardar tus compras y carrito'
        : 'Ingresa con tu correo y contraseña';

    nameGroup.hidden = !isRegister;
    authName.required = isRegister;
    authSubmitBtn.textContent = isRegister ? 'Registrarse' : 'Iniciar sesión';

    if (session) {
        authForm.hidden = true;
        authSessionBox.hidden = false;
        const isAdmin = session.role === 'admin';
        sessionInfoText.textContent = `Sesión iniciada como ${isAdmin ? 'Administrador' : 'Cliente'}: ${session.email}`;
        openAdminDashFromModal.hidden = !isAdmin;
    } else {
        authForm.hidden = false;
        authSessionBox.hidden = true;
        openAdminDashFromModal.hidden = true;
    }
}

function openAuthModal() {
    currentMode = 'login';
    renderModal();
    authBackdrop.classList.add('active');
    authBackdrop.setAttribute('aria-hidden', 'false');

    const sideDrawer = document.getElementById('sideDrawer');
    const overlay = document.getElementById('overlay');
    if (sideDrawer) sideDrawer.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
}

function closeAuthModal() {
    authBackdrop.classList.remove('active');
    authBackdrop.setAttribute('aria-hidden', 'true');
    authForm.reset();
    clearFeedback();
}

function syncAccountLabels() {
    const session = getSession();
    const menuAuthLink = document.getElementById('drawerAuthLink');
    const bottomAccountLink = document.getElementById('bottomAccountLink');
    const bottomAccountText = bottomAccountLink ? bottomAccountLink.querySelector('span') : null;

    if (menuAuthLink) {
        if (!session) {
            menuAuthLink.innerHTML = `<i class='bx bx-user'></i> INICIAR SESIÓN / REGISTRARSE`;
        } else if (session.role === 'admin') {
            menuAuthLink.innerHTML = `<i class='bx bx-user-check'></i> PANEL ADMIN (${session.email})`;
        } else {
            menuAuthLink.innerHTML = `<i class='bx bx-user-check'></i> MI PANEL (${session.email})`;
        }

        menuAuthLink.onclick = (e) => {
            e.preventDefault();
            if (session && session.role === 'admin') {
                viewingAdminPanel = true;
                viewingClientPanel = false;
                updateViewVisibility();
                const sideDrawer = document.getElementById('sideDrawer');
                const overlay = document.getElementById('overlay');
                if (sideDrawer) sideDrawer.classList.remove('active');
                if (overlay) overlay.classList.remove('active');
            } else if (session && session.role === 'user') {
                viewingClientPanel = true;
                viewingAdminPanel = false;
                updateViewVisibility();
                const sideDrawer = document.getElementById('sideDrawer');
                const overlay = document.getElementById('overlay');
                if (sideDrawer) sideDrawer.classList.remove('active');
                if (overlay) overlay.classList.remove('active');
            } else {
                openAuthModal();
            }
        };
    }

    if (bottomAccountLink) {
        if (bottomAccountText) {
            if (session && session.role === 'user') bottomAccountText.textContent = 'Mi Panel';
            else bottomAccountText.textContent = 'Mi cuenta';
        }
        bottomAccountLink.onclick = (e) => {
            e.preventDefault();
            if (session && session.role === 'user') {
                viewingClientPanel = true;
                viewingAdminPanel = false;
                updateViewVisibility();
            } else {
                openAuthModal();
            }
        };
    }
}

function createFallbackLogoSvg() {
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 72" width="260" height="72" role="img" aria-label="${BRAND_LOGO_ALT}">
            <rect width="260" height="72" fill="#ffffff"/>
            <text x="14" y="48" font-family="Georgia, 'Times New Roman', serif" font-size="42" font-weight="600" fill="#111111">S</text>
            <line x1="46" y1="12" x2="46" y2="54" stroke="#111111" stroke-width="1.2"/>
            <text x="56" y="52" font-family="Georgia, 'Times New Roman', serif" font-size="44" font-weight="600" fill="#111111">C</text>
            <text x="88" y="39" font-family="'Brush Script MT', 'Segoe Script', cursive" font-size="22" fill="#b69454">Joyas</text>
            <text x="90" y="56" font-family="Poppins, Arial, sans-serif" font-size="7.5" letter-spacing="1.6" fill="#222222">TU ESENCIA, PUESTA.</text>
        </svg>
    `.trim();
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function applyBrandLogo() {
    const brandLogo = document.getElementById('brandLogo') || document.querySelector('.logo');
    if (!brandLogo) return;

    brandLogo.innerHTML = `<img src="${BRAND_LOGO_SRC}" alt="${BRAND_LOGO_ALT}">`;
    const img = brandLogo.querySelector('img');
    if (img) {
        img.addEventListener('error', () => {
            if (!img.dataset.fallbackApplied) {
                img.dataset.fallbackApplied = '1';
                img.src = createFallbackLogoSvg();
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    seedIllustrativeDataIfNeeded();
    applyBrandLogo();
    fetchUsersFromServer().then(users => {
        if (Array.isArray(users)) {
            syncCartBadges();
            renderStoreCart();
            renderClientDashboard();
            if (viewingAdminPanel) renderAdminDashboard();
        }
    });

    const openMenuBtn = document.getElementById('openMenuBtn');
    const sideDrawer = document.getElementById('sideDrawer');
    const overlay = document.getElementById('overlay');

    function toggleMenu() {
        sideDrawer.classList.toggle('active');
        overlay.classList.toggle('active');
    }

    openMenuBtn.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    const tabBtns = document.querySelectorAll('.tab-btn');
    const drawerLists = document.querySelectorAll('.drawer-list');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            drawerLists.forEach(list => list.classList.remove('active'));
            btn.classList.add('active');
            const target = document.getElementById(btn.dataset.tab);
            if (target) target.classList.add('active');
        });
    });

    if (navContactoBtn && drawerContactoBox) {
        navContactoBtn.addEventListener('click', () => {
            const isOpen = !drawerContactoBox.hidden;
            drawerContactoBox.hidden = isOpen;
            navContactoBtn.setAttribute('aria-expanded', String(!isOpen));
            if (contactoChevron) {
                contactoChevron.className = isOpen ? 'bx bx-chevron-down' : 'bx bx-chevron-up';
            }
        });
    }

    const navInicioLink = document.getElementById('navInicioLink');
    const navTiendaLink = document.getElementById('navTiendaLink');
    const navInfoLink = document.getElementById('navInfoLink');

    if (navInicioLink) {
        navInicioLink.addEventListener('click', (e) => {
            e.preventDefault();
            navigateStoreSection('#top', '');
        });
    }
    if (navTiendaLink) {
        navTiendaLink.addEventListener('click', (e) => {
            e.preventDefault();
            navigateStoreSection('#catalogo', '');
        });
    }
    if (navInfoLink) {
        navInfoLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (viewingAdminPanel || viewingClientPanel) {
                viewingAdminPanel = false;
                viewingClientPanel = false;
                updateViewVisibility();
            }
            if (drawerContactoBox) {
                drawerContactoBox.hidden = false;
                if (navContactoBtn) navContactoBtn.setAttribute('aria-expanded', 'true');
                if (contactoChevron) contactoChevron.className = 'bx bx-chevron-up';
            }
            if (navContactoBtn) {
                navContactoBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    }

    const knownCategories = [
        'ARETES Y TOPOS',
        'COLLARES Y CADENAS',
        'PULSERAS',
        'ANILLOS',
        'SETS DE REGALO'
    ];

    document.querySelectorAll('.cat-filter-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const cat = link.dataset.category || '';
            navigateStoreSection('#catalogo', cat);
        });
    });

    document.querySelectorAll('.footer-cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.dataset.category || '';
            navigateStoreSection('#catalogo', cat, false);
        });
    });

    document.querySelectorAll('.client-cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedCategoryFilter = btn.dataset.category || '';
            renderClientDashboard();
        });
    });

    if (resetCategoryFilterBtn) {
        resetCategoryFilterBtn.addEventListener('click', () => {
            selectedCategoryFilter = '';
            renderExtraProducts();
            syncWhatsappLinks();
        });
    }

    if (showcasePrevBtn && showcaseTrack) {
        showcasePrevBtn.addEventListener('click', () => {
            showcaseTrack.scrollBy({ left: -240, behavior: 'smooth' });
        });
    }

    if (showcaseNextBtn && showcaseTrack) {
        showcaseNextBtn.addEventListener('click', () => {
            showcaseTrack.scrollBy({ left: 240, behavior: 'smooth' });
        });
    }

    if (drawerSearchInput) {
        drawerSearchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const q = drawerSearchInput.value.trim().toUpperCase();
                if (!q) {
                    navigateStoreSection('#catalogo', '');
                    return;
                }
                const matchedCat = knownCategories.find(c => c.includes(q) || q.includes(c.split(' ')[0]));
                navigateStoreSection('#catalogo', matchedCat || '');
            }
        });
    }

    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            const session = getSession();
            if (session && session.role === 'user') {
                viewingClientPanel = true;
                viewingAdminPanel = false;
                updateViewVisibility();
                const panel = document.getElementById('clientCartPanel');
                if (panel) panel.scrollIntoView({ behavior: 'smooth' });
            } else {
                navigateStoreSection('#storeCartSection');
            }
        });
    }

    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            setActiveCartItems([]);
        });
    }

    if (clientClearCartBtn) {
        clientClearCartBtn.addEventListener('click', () => {
            setActiveCartItems([]);
        });
    }

    if (supportFloatBtn && supportPanel) {
        supportFloatBtn.addEventListener('click', () => {
            const nextHidden = !supportPanel.hidden;
            supportPanel.hidden = nextHidden;
            supportFloatBtn.setAttribute('aria-expanded', String(!nextHidden));
            syncWhatsappLinks();
        });
    }

    if (closeSupportPanelBtn && supportPanel && supportFloatBtn) {
        closeSupportPanelBtn.addEventListener('click', () => {
            supportPanel.hidden = true;
            supportFloatBtn.setAttribute('aria-expanded', 'false');
        });
    }

    if (supportRequestType) {
        supportRequestType.addEventListener('change', syncWhatsappLinks);
    }

    if (saveWhatsappBtn && adminWhatsappInput) {
        saveWhatsappBtn.addEventListener('click', () => {
            setWhatsappPhone(adminWhatsappInput.value);
        });
    }

    if (resetMosaicBtn) {
        resetMosaicBtn.addEventListener('click', () => {
            saveMosaicBoxes(createEmptyMosaicBoxes());
        });
    }

    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentMode = btn.dataset.mode;
            renderModal();
        });
    });

    authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearFeedback();

        const email = normalizeEmail(authEmail.value);
        const password = authPassword.value;
        const name = authName.value.trim();
        const adminEmailLower = normalizeEmail(ADMIN_EMAIL);

        if (currentMode === 'register') {
            if (email === adminEmailLower) {
                showFeedback('Este correo es exclusivo de administración y no puede registrarse como cliente.');
                return;
            }

            if (authSubmitBtn) authSubmitBtn.disabled = true;
            const regResult = await registerClientRequest({ name, email, password });
            if (authSubmitBtn) authSubmitBtn.disabled = false;

            if (!regResult.ok) {
                showFeedback(regResult.message || 'Ese correo ya está registrado.');
                return;
            }

            const guestItems = getGuestCart();
            if (guestItems.length > 0) {
                const combinedCart = mergeCarts([], guestItems);
                const users = getUsers();
                const idx = users.findIndex(u => u.email === email);
                if (idx !== -1) {
                    users[idx].cart = combinedCart;
                    saveUsers(users);
                }
                syncUserCartToServer(email, combinedCart);
                saveGuestCart([]);
            }

            setSession(null);
            currentMode = 'login';
            authName.value = '';
            authEmail.value = email;
            authPassword.value = '';
            renderModal();
            showFeedback('Cuenta creada satisfactoriamente', 'success');
            authPassword.focus();
            return;
        }

        if (email === adminEmailLower) {
            if (password === ADMIN_PASSWORD) {
                setSession({
                    name: 'Administrador SC Joyas',
                    email: ADMIN_EMAIL,
                    role: 'admin'
                });
                viewingAdminPanel = true;
                viewingClientPanel = false;
                closeAuthModal();
                updateViewVisibility();
            } else {
                showFeedback('Correo o contraseña incorrectos.');
            }
            return;
        }

        if (authSubmitBtn) authSubmitBtn.disabled = true;
        const loginResult = await loginClientRequest({ email, password });
        if (authSubmitBtn) authSubmitBtn.disabled = false;

        if (!loginResult.ok || !loginResult.user) {
            showFeedback((loginResult && loginResult.message) || 'Correo o contraseña incorrectos.');
            return;
        }

        const foundUser = loginResult.user;
        const guestItems = getGuestCart();
        if (guestItems.length > 0) {
            foundUser.cart = mergeCarts(foundUser.cart, guestItems);
            const users = getUsers();
            const idx = users.findIndex(u => u.email === foundUser.email);
            if (idx !== -1) {
                users[idx] = foundUser;
                saveUsers(users);
            } else {
                saveUsers([...users, foundUser]);
            }
            syncUserCartToServer(foundUser.email, foundUser.cart);
            saveGuestCart([]);
        }

        setSession({ name: foundUser.name, email: foundUser.email, role: 'user' });
        viewingClientPanel = true;
        viewingAdminPanel = false;
        closeAuthModal();
        updateViewVisibility();
    });

    openAdminDashFromModal.addEventListener('click', () => {
        const session = getSession();
        if (!session || session.role !== 'admin') return;
        viewingAdminPanel = true;
        viewingClientPanel = false;
        closeAuthModal();
        updateViewVisibility();
    });

    backToStoreBtn.addEventListener('click', () => {
        viewingAdminPanel = false;
        updateViewVisibility();
    });

    if (clientBackToStoreBtn) {
        clientBackToStoreBtn.addEventListener('click', () => {
            viewingClientPanel = false;
            updateViewVisibility();
            const topEl = document.getElementById('top');
            if (topEl) topEl.scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (returnClientBtn) {
        returnClientBtn.addEventListener('click', () => {
            const session = getSession();
            if (session && session.role === 'user') {
                viewingClientPanel = true;
                viewingAdminPanel = false;
                updateViewVisibility();
            }
        });
    }

    function handleLogoutAndGoHome(e) {
        if (e) e.preventDefault();
        viewingAdminPanel = false;
        viewingClientPanel = false;
        setSession(null);
        closeAuthModal();
        if (sideDrawer) sideDrawer.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        const topEl = document.getElementById('top');
        if (topEl) topEl.scrollIntoView({ behavior: 'smooth' });
    }

    logoutBtn.addEventListener('click', handleLogoutAndGoHome);
    dashLogoutBtn.addEventListener('click', handleLogoutAndGoHome);
    if (clientLogoutBtn) {
        clientLogoutBtn.addEventListener('click', handleLogoutAndGoHome);
    }

    closeAuthBtn.addEventListener('click', closeAuthModal);
    authBackdrop.addEventListener('click', (e) => {
        if (e.target === authBackdrop) closeAuthModal();
    });

    if (saveRateBtn && adminRateInput) {
        saveRateBtn.addEventListener('click', () => {
            const val = parseFloat(adminRateInput.value);
            if (!Number.isFinite(val) || val <= 0) return;
            setRate(val);
        });
    }

    if (newProdCategory) {
        newProdCategory.addEventListener('change', syncCategoryStepState);
    }

    if (pickFileBtn && newProdFile) {
        pickFileBtn.addEventListener('click', () => newProdFile.click());

        newProdFile.addEventListener('change', async () => {
            const file = newProdFile.files && newProdFile.files[0];
            if (!file) return;
            try {
                pendingUploadedDataUrl = await compressImageFile(file);
                savedImageReady = '';
                showPreview(pendingUploadedDataUrl);
                setImageStatus('Foto cargada. Guarda la foto o descarga el archivo.', false);
            } catch {
                setImageStatus('No se pudo leer la foto. Intenta con otro archivo.', false);
            }
        });
    }

    if (saveImageBtn) {
        saveImageBtn.addEventListener('click', () => {
            if (!pendingUploadedDataUrl) {
                setImageStatus('Primero carga una foto desde tu PC o dispositivo.', false);
                return;
            }
            savedImageReady = pendingUploadedDataUrl;
            if (newProdImgUrl) newProdImgUrl.value = '';
            showPreview(savedImageReady);
            setImageStatus(`Foto guardada en ${newProdCategory.value || 'categoría'}.`, true);
        });
    }

    if (downloadImgFileBtn) {
        downloadImgFileBtn.addEventListener('click', () => {
            const imgToSave = savedImageReady || pendingUploadedDataUrl || (newProdImgUrl && newProdImgUrl.value.trim());
            if (!imgToSave) {
                setImageStatus('Carga una foto o pega una URL antes de guardar el archivo.', false);
                return;
            }
            const rawTitle = (newProdTitle.value || 'accesorio').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
            triggerImageFileDownload(imgToSave, `${rawTitle}.jpg`);
            setImageStatus('Archivo de foto descargado en tu equipo.', true);
        });
    }

    if (applyUrlBtn && newProdImgUrl) {
        applyUrlBtn.addEventListener('click', () => {
            const url = newProdImgUrl.value.trim();
            if (!url) {
                setImageStatus('Pega una URL válida primero.', false);
                return;
            }
            pendingUploadedDataUrl = '';
            savedImageReady = url;
            showPreview(url);
            setImageStatus(`URL lista para ${newProdCategory.value || 'categoría'}.`, true);
        });
    }

    if (clearImgBtn) {
        clearImgBtn.addEventListener('click', () => {
            pendingUploadedDataUrl = '';
            savedImageReady = '';
            if (newProdFile) newProdFile.value = '';
            if (newProdImgUrl) newProdImgUrl.value = '';
            showPreview('');
            setImageStatus('Foto eliminada. Sin foto cargada aún.', false);
        });
    }

    if (addProductForm) {
        addProductForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const category = newProdCategory ? newProdCategory.value.trim() : '';
            const title = newProdTitle.value.trim();
            const priceUsd = parseFloat(newProdPrice.value);
            const costUsd = parseFloat(newProdCost.value);
            const urlInput = newProdImgUrl ? newProdImgUrl.value.trim() : '';
            const desc = newProdDesc.value.trim();

            const finalImg = savedImageReady || urlInput || pendingUploadedDataUrl || DEFAULT_IMAGE;
            if (!category || !title || !finalImg || !Number.isFinite(priceUsd) || priceUsd <= 0) {
                setImageStatus('Debes cargar o guardar una foto antes de publicar.', false);
                return;
            }

            const products = getExtraProducts();
            products.push({
                category,
                title,
                priceUsd,
                costUsd: Number.isFinite(costUsd) ? costUsd : 0,
                img: finalImg,
                desc
            });
            saveExtraProducts(products);
            renderShowcaseCarousel();
            renderExtraProducts();
            renderClientDashboard();
            renderAdminProductsManage();

            addProductForm.reset();
            pendingUploadedDataUrl = '';
            savedImageReady = '';
            showPreview('');
            syncCategoryStepState();
        });
    }

    renderMosaic();
    renderShowcaseCarousel();
    syncCategoryStepState();
    syncAccountLabels();
    syncCartBadges();
    renderRateAndPrices();
    renderStoreCart();
    renderClientDashboard();
    updateViewVisibility();
});