/* ══════════════════════════════════════════════════════════════════
   shared.js — Theme, Auth, Cart, API, Modals, Drawer & Shared Shell
   ══════════════════════════════════════════════════════════════════ */

const API_BASE = '/api/v1';
const THEME_KEY = 'apex_theme';
const GUEST_CART_KEY = 'apex_guest_cart';
const LOCAL_ORDERS_KEY = 'apex_local_orders';

// ─── Safe HTML escaping ───
function esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function money(val) {
  const n = Number(val || 0);
  return '$' + n.toFixed(2);
}

// ─── Theme Management ───
function getTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    btn.innerHTML = theme === 'dark' ? _sunIcon() : _moonIcon();
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || getTheme();
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

function _sunIcon() {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
}

function _moonIcon() {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
}

// ─── Auth State ───
let _token = localStorage.getItem('ag_token');
let _email = localStorage.getItem('ag_email');

function getToken() { return _token; }
function getEmail() { return _email; }
function isLoggedIn() { return Boolean(_token); }

function saveAuth(token, email) {
  _token = token;
  _email = email;
  localStorage.setItem('ag_token', token);
  localStorage.setItem('ag_email', email);
}

function clearAuth() {
  _token = null;
  _email = null;
  localStorage.removeItem('ag_token');
  localStorage.removeItem('ag_email');
}

// ─── API Helper ───
async function api(method, path, body) {
  const headers = { 'Content-Type': 'application/json' };
  if (_token) headers['Authorization'] = `Bearer ${_token}`;
  try {
    const res = await fetch(API_BASE + path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : {}; } catch { data = { detail: text }; }
    if (!res.ok) {
      return { _err: (data && data.detail) || `Request failed (${res.status})`, _status: res.status };
    }
    return data;
  } catch (err) {
    return { _err: err.message || 'Network error', _offline: true };
  }
}

// ─── Catalog Loader (API first, graceful fallback to curated catalog) ───
async function loadCatalogProducts(params = {}) {
  const qs = new URLSearchParams();
  if (params.search) qs.set('search', params.search);
  if (params.skip != null) qs.set('skip', String(params.skip));
  if (params.limit != null) qs.set('limit', String(params.limit));
  const res = await api('GET', '/products/' + (qs.toString() ? `?${qs}` : ''));
  if (!res._err && Array.isArray(res) && res.length > 0) {
    return { products: res, source: 'api' };
  }
  return { products: (typeof CATALOG_PRODUCTS !== 'undefined' ? CATALOG_PRODUCTS : []), source: 'catalog' };
}

// ─── Unified Cart (API when logged in + localStorage guest cart) ───
function getGuestCart() {
  try { return JSON.parse(localStorage.getItem(GUEST_CART_KEY) || '[]'); } catch { return []; }
}

function saveGuestCart(items) {
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
}

async function getCartItems() {
  if (isLoggedIn()) {
    const res = await api('GET', '/cart/');
    if (!res._err && Array.isArray(res.items) && res.items.length > 0) {
      return res.items.map(i => ({
        id: i.id,
        product_variant_id: i.product_variant_id,
        name: i.variant?.name || `Variant #${i.product_variant_id}`,
        variant: i.variant?.sku || '',
        price: Number(i.price_at_add ?? i.variant?.price ?? 0),
        quantity: Number(i.quantity || 1),
        art: null,
        source: 'api',
      }));
    }
  }
  return getGuestCart();
}

async function addToCart(product, variant, quantity = 1) {
  const v = variant || (product.variants && product.variants[0]) || {
    id: product.id,
    name: 'Standard',
    price: product.price,
  };

  if (isLoggedIn() && product.source === 'api') {
    const res = await api('POST', '/cart/add', { product_variant_id: v.id, quantity });
    if (!res._err) {
      await refreshCartUI();
      showToast(`Added ${product.name} to bag`);
      return true;
    }
  }

  const items = getGuestCart();
  const idx = items.findIndex(i => String(i.product_variant_id) === String(v.id));
  if (idx >= 0) {
    items[idx].quantity += quantity;
  } else {
    items.push({
      id: Date.now() + Math.floor(Math.random() * 1000),
      product_id: product.id,
      product_variant_id: v.id,
      name: product.name,
      variant: v.name || 'Standard',
      price: Number(v.price ?? product.price),
      quantity,
      art: product.art || null,
      source: 'local',
    });
  }
  saveGuestCart(items);
  await refreshCartUI();
  showToast(`Added ${product.name} to bag`);
  return true;
}

async function updateCartQty(itemId, source, delta) {
  if (source === 'api' && isLoggedIn()) {
    // Re-add or remove cleanly
    const items = await getCartItems();
    const target = items.find(i => i.id === itemId);
    if (!target) return;
    if (target.quantity + delta <= 0) {
      await api('DELETE', `/cart/${itemId}`);
    } else if (delta > 0) {
      await api('POST', '/cart/add', { product_variant_id: target.product_variant_id, quantity: delta });
    }
  } else {
    const items = getGuestCart();
    const idx = items.findIndex(i => i.id === itemId);
    if (idx === -1) return;
    items[idx].quantity += delta;
    if (items[idx].quantity <= 0) items.splice(idx, 1);
    saveGuestCart(items);
  }
  await refreshCartUI();
}

async function removeCartItem(itemId, source) {
  if (source === 'api' && isLoggedIn()) {
    await api('DELETE', `/cart/${itemId}`);
  } else {
    saveGuestCart(getGuestCart().filter(i => i.id !== itemId));
  }
  await refreshCartUI();
  showToast('Item removed');
}

async function clearAllCart() {
  if (isLoggedIn()) {
    await api('POST', '/cart/clear');
  }
  saveGuestCart([]);
  await refreshCartUI();
}

// ─── Local Orders Storage (for guest checkout & tracking integration) ───
function getLocalOrders() {
  try { return JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || '[]'); } catch { return []; }
}

function saveLocalOrder(order) {
  const orders = getLocalOrders();
  orders.unshift(order);
  localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders));
}

// ─── Cart Drawer ───
function openCart() {
  renderCartDrawer();
  document.getElementById('_cart-overlay')?.classList.add('active');
  document.getElementById('_cart-drawer')?.classList.add('active');
}

function closeCart() {
  document.getElementById('_cart-overlay')?.classList.remove('active');
  document.getElementById('_cart-drawer')?.classList.remove('active');
}

async function refreshCartUI() {
  const items = await getCartItems();
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const badge = document.getElementById('cart-count');
  if (badge) {
    badge.textContent = String(count);
    badge.style.display = count > 0 ? 'inline-flex' : 'none';
  }
  const drawer = document.getElementById('_cart-drawer');
  if (drawer && drawer.classList.contains('active')) {
    renderCartDrawer(items);
  }
}

async function renderCartDrawer(prefetched) {
  const body = document.getElementById('_cart-body');
  const subtotalEl = document.getElementById('_cart-subtotal');
  const checkoutBtn = document.getElementById('_cart-checkout-btn');
  if (!body) return;

  const items = prefetched || await getCartItems();
  if (!items.length) {
    body.innerHTML = `
      <div class="empty-state" style="border:none;background:transparent;padding:48px 16px;">
        <h3>Your bag is empty</h3>
        <p>Explore the catalog to add items to your order.</p>
        <a href="./products.html" class="btn btn-primary btn-sm" onclick="closeCart()">Browse Products</a>
      </div>`;
    if (subtotalEl) subtotalEl.textContent = '$0.00';
    if (checkoutBtn) checkoutBtn.classList.add('disabled');
    return;
  }

  let subtotal = 0;
  body.innerHTML = items.map(item => {
    const line = item.price * item.quantity;
    subtotal += line;
    const art = typeof getProductArt === 'function'
      ? getProductArt({ name: item.name, art: item.art })
      : '';
    return `
      <div class="cart-item">
        <div class="cart-item-thumb">${art}</div>
        <div>
          <p class="cart-item-title">${esc(item.name)}</p>
          <p class="cart-item-variant">${esc(item.variant)}</p>
          <div class="qty-stepper">
            <button type="button" aria-label="Decrease quantity" onclick="updateCartQty(${item.id}, '${item.source}', -1)">−</button>
            <span>${item.quantity}</span>
            <button type="button" aria-label="Increase quantity" onclick="updateCartQty(${item.id}, '${item.source}', 1)">+</button>
          </div>
        </div>
        <div class="cart-item-right">
          <span class="cart-item-price">${money(line)}</span>
          <button type="button" class="remove-btn" onclick="removeCartItem(${item.id}, '${item.source}')">Remove</button>
        </div>
      </div>`;
  }).join('');

  if (subtotalEl) subtotalEl.textContent = money(subtotal);
  if (checkoutBtn) checkoutBtn.classList.remove('disabled');
}

// ─── Toast ───
let _toastTimer;
function showToast(msg, isError = false) {
  let el = document.getElementById('_toast');
  if (!el) {
    el = document.createElement('div');
    el.id = '_toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.className = 'toast show' + (isError ? ' toast-error' : '');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

// ─── Auth Modal ───
let _authMode = 'login';
let _onAuthSuccess = null;

function openAuthModal(onSuccess) {
  _onAuthSuccess = onSuccess || null;
  _authMode = 'login';
  _renderAuthModal();
  document.getElementById('_auth-overlay')?.classList.add('active');
  document.getElementById('_auth-modal')?.classList.add('active');
}

function closeAuthModal() {
  document.getElementById('_auth-overlay')?.classList.remove('active');
  document.getElementById('_auth-modal')?.classList.remove('active');
}

function _renderAuthModal() {
  const login = _authMode === 'login';
  const h = document.getElementById('_auth-heading');
  const s = document.getElementById('_auth-sub');
  const sub = document.getElementById('_auth-submit');
  const swText = document.getElementById('_auth-switch-text');
  const swBtn = document.getElementById('_auth-switch-btn');
  const err = document.getElementById('_auth-err');
  if (!h) return;
  h.textContent = login ? 'Sign in' : 'Create account';
  s.textContent = login ? 'Access your orders, saved addresses, and faster checkout.' : 'Register an Apex Commerce account.';
  sub.textContent = login ? 'Sign In' : 'Create Account';
  swText.textContent = login ? 'New to Apex Commerce?' : 'Already have an account?';
  swBtn.textContent = login ? 'Create account' : 'Sign in';
  err.classList.add('hidden');
}

async function _submitAuth(e) {
  e.preventDefault();
  const email = document.getElementById('_auth-email').value.trim();
  const password = document.getElementById('_auth-pass').value;
  const errEl = document.getElementById('_auth-err');
  const btn = document.getElementById('_auth-submit');
  btn.disabled = true;
  btn.textContent = 'Please wait...';
  errEl.classList.add('hidden');

  try {
    if (_authMode === 'register') {
      const reg = await api('POST', '/auth/register', { email, password });
      if (reg._err) throw new Error(reg._err);
    }
    const login = await api('POST', '/auth/login', { email, password });
    if (!login.access_token) throw new Error(login._err || 'Invalid email or password');
    saveAuth(login.access_token, email);
    syncNavAuth();
    closeAuthModal();
    await refreshCartUI();
    if (_onAuthSuccess) _onAuthSuccess();
    showToast(`Signed in as ${email.split('@')[0]}`);
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btn.textContent = _authMode === 'login' ? 'Sign In' : 'Create Account';
  }
}

function syncNavAuth() {
  const signInBtn = document.getElementById('nav-signin');
  const userPill = document.getElementById('nav-user');
  const avatar = document.getElementById('nav-avatar');
  const name = document.getElementById('nav-name');
  if (!signInBtn || !userPill) return;
  if (_token && _email) {
    signInBtn.classList.add('hidden');
    userPill.classList.remove('hidden');
    avatar.textContent = _email[0].toUpperCase();
    name.textContent = _email.split('@')[0];
  } else {
    signInBtn.classList.remove('hidden');
    userPill.classList.add('hidden');
  }
}

function signOut() {
  clearAuth();
  syncNavAuth();
  refreshCartUI();
  showToast('Signed out');
}

// ─── Product Quick-View Modal ───
let _modalProduct = null;
let _modalVariant = null;

function openProductModal(product) {
  _modalProduct = product;
  _modalVariant = (product.variants && product.variants[0]) || { id: product.id, name: 'Standard', price: product.price, quantity_in_stock: product.quantity_in_stock };
  const overlay = document.getElementById('_product-overlay');
  const modal = document.getElementById('_product-modal');
  if (!overlay || !modal) return;
  _renderProductModal();
  overlay.classList.add('active');
  modal.classList.add('active');
}

function closeProductModal() {
  document.getElementById('_product-overlay')?.classList.remove('active');
  document.getElementById('_product-modal')?.classList.remove('active');
}

function selectModalVariant(variantId) {
  if (!_modalProduct || !_modalProduct.variants) return;
  const found = _modalProduct.variants.find(v => String(v.id) === String(variantId));
  if (found) {
    _modalVariant = found;
    _renderProductModal();
  }
}

function _renderProductModal() {
  const modal = document.getElementById('_product-modal');
  if (!modal || !_modalProduct) return;
  const p = _modalProduct;
  const v = _modalVariant;
  const art = typeof getProductArt === 'function' ? getProductArt(p) : '';
  const stock = v.quantity_in_stock ?? p.quantity_in_stock ?? 10;
  const stockBadge = stock > 10
    ? `<span class="badge badge-success"><span class="badge-dot"></span>In stock (${stock})</span>`
    : stock > 0
      ? `<span class="badge badge-warning"><span class="badge-dot"></span>Low stock (${stock})</span>`
      : `<span class="badge badge-danger"><span class="badge-dot"></span>Out of stock</span>`;

  const specs = p.specs ? Object.entries(p.specs).map(([k, val]) => `
    <div class="spec-item"><span>${esc(k)}</span><strong>${esc(val)}</strong></div>
  `).join('') : '';

  const variants = (p.variants || []).map(opt => `
    <button type="button" class="variant-chip ${String(opt.id) === String(v.id) ? 'active' : ''}"
      onclick="selectModalVariant(${opt.id})">${esc(opt.name)}</button>
  `).join('');

  modal.innerHTML = `
    <button type="button" class="modal-close" aria-label="Close" onclick="closeProductModal()">×</button>
    <div class="product-modal-grid">
      <div class="product-modal-art">${art}</div>
      <div class="product-modal-info">
        <span class="product-brand">${esc(p.brand?.name || 'Apex')}</span>
        <h2>${esc(p.name)}</h2>
        <div class="product-modal-price">${money(v.price ?? p.price)}</div>
        <div style="margin-bottom:14px;">${stockBadge}</div>
        <p class="product-modal-desc">${esc(p.description || 'Thoughtfully engineered essential crafted from durable, everyday materials.')}</p>
        ${variants ? `<div style="font-size:12px;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Finish / Option</div><div class="variant-list">${variants}</div>` : ''}
        ${specs ? `<div class="specs-list">${specs}</div>` : ''}
        <div style="display:flex;gap:10px;margin-top:auto;">
          <button type="button" class="btn btn-primary" style="flex:1;" ${stock === 0 ? 'disabled' : ''}
            onclick="addToCart(_modalProduct, _modalVariant, 1); closeProductModal(); openCart();">Add to Bag</button>
          <a href="./checkout.html" class="btn btn-secondary"
            onclick="addToCart(_modalProduct, _modalVariant, 1);">Buy Now</a>
        </div>
      </div>
    </div>`;
}

// ─── Inject Shared UI Shell ───
function injectSharedUI(activePage) {
  applyTheme(getTheme());

  const nav = document.getElementById('shared-nav');
  if (nav) {
    nav.innerHTML = `
      <div class="nav-inner">
        <a href="./index.html" class="brand">
          <span class="brand-mark">A</span>
          <span>Apex Commerce</span>
        </a>
        <nav class="nav-links" id="nav-links">
          <a href="./index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}">Home</a>
          <a href="./products.html" class="nav-link ${activePage === 'products' ? 'active' : ''}">Products</a>
          <a href="./checkout.html" class="nav-link ${activePage === 'checkout' ? 'active' : ''}">Checkout</a>
          <a href="./orders.html" class="nav-link ${activePage === 'orders' ? 'active' : ''}">Orders</a>
          <a href="./tracking.html" class="nav-link ${activePage === 'tracking' ? 'active' : ''}">Track Order</a>
        </nav>
        <div class="nav-actions">
          <button type="button" id="theme-toggle" class="icon-btn" onclick="toggleTheme()" aria-label="Toggle theme"></button>
          <button type="button" class="cart-trigger" onclick="openCart()">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <span>Bag</span>
            <span id="cart-count" class="cart-count" style="display:none">0</span>
          </button>
          <button type="button" id="nav-signin" class="btn btn-primary btn-sm" onclick="openAuthModal()">Sign In</button>
          <div id="nav-user" class="user-pill hidden">
            <span class="user-avatar" id="nav-avatar">A</span>
            <span id="nav-name"></span>
            <button type="button" class="signout-btn" title="Sign out" onclick="signOut()">×</button>
          </div>
          <button type="button" class="icon-btn mobile-menu-btn" aria-label="Menu" onclick="document.getElementById('nav-links')?.classList.toggle('open')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/>
            </svg>
          </button>
        </div>
      </div>`;
    applyTheme(getTheme());
  }

  const modals = document.getElementById('shared-modals');
  if (modals) {
    modals.innerHTML = `
      <!-- Auth Modal -->
      <div id="_auth-overlay" class="overlay" onclick="closeAuthModal()"></div>
      <div id="_auth-modal" class="modal" role="dialog" aria-modal="true">
        <button type="button" class="modal-close" aria-label="Close" onclick="closeAuthModal()">×</button>
        <h3 id="_auth-heading" style="margin:0 0 6px;font-size:21px;font-weight:600;letter-spacing:-0.02em;">Sign in</h3>
        <p id="_auth-sub" style="margin:0 0 22px;font-size:13.5px;color:var(--text-secondary);">Access your orders and saved addresses.</p>
        <form onsubmit="_submitAuth(event)">
          <div class="field">
            <label for="_auth-email">Email address</label>
            <input id="_auth-email" type="email" placeholder="you@example.com" required autocomplete="email">
          </div>
          <div class="field">
            <label for="_auth-pass">Password</label>
            <input id="_auth-pass" type="password" placeholder="••••••••" required autocomplete="current-password">
          </div>
          <div id="_auth-err" class="form-error hidden"></div>
          <button type="submit" id="_auth-submit" class="btn btn-primary btn-block">Sign In</button>
        </form>
        <div style="margin-top:16px;text-align:center;font-size:13px;color:var(--text-secondary);">
          <span id="_auth-switch-text">New to Apex Commerce?</span>
          <button type="button" class="link-btn" id="_auth-switch-btn" style="margin-left:4px;"
            onclick="_authMode=_authMode==='login'?'register':'login';_renderAuthModal()">Create account</button>
        </div>
      </div>

      <!-- Product Quick View Modal -->
      <div id="_product-overlay" class="overlay" onclick="closeProductModal()"></div>
      <div id="_product-modal" class="modal modal-wide" role="dialog" aria-modal="true"></div>

      <!-- Cart Drawer -->
      <div id="_cart-overlay" class="overlay" onclick="closeCart()"></div>
      <aside id="_cart-drawer" class="drawer" aria-label="Shopping Bag">
        <div class="drawer-header">
          <h3>Shopping Bag</h3>
          <button type="button" class="icon-btn" style="width:32px;height:32px;" aria-label="Close bag" onclick="closeCart()">×</button>
        </div>
        <div id="_cart-body" class="drawer-body"></div>
        <div class="drawer-footer">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:14px;">
            <span style="color:var(--text-secondary);">Subtotal</span>
            <strong id="_cart-subtotal" class="tabular">$0.00</strong>
          </div>
          <p style="margin:0 0 14px;font-size:12px;color:var(--text-muted);">Shipping &amp; tax calculated at checkout. Free shipping over $100.</p>
          <a id="_cart-checkout-btn" href="./checkout.html" class="btn btn-primary btn-block">Proceed to Checkout</a>
        </div>
      </aside>`;
  }

  const footer = document.getElementById('shared-footer');
  if (footer) {
    footer.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="./index.html" class="brand" style="margin-bottom:12px;">
                <span class="brand-mark">A</span>
                <span>Apex Commerce</span>
              </a>
              <p style="margin:0;font-size:13.5px;color:var(--text-secondary);max-width:34ch;line-height:1.6;">
                Everyday hardware, workspace essentials, and carry goods designed for clarity, longevity, and quiet performance.
              </p>
            </div>
            <div>
              <h4>Shop</h4>
              <ul>
                <li><a href="./products.html">All Products</a></li>
                <li><a href="./products.html?category=audio">Audio</a></li>
                <li><a href="./products.html?category=workspace">Workspace</a></li>
                <li><a href="./products.html?category=carry">Carry &amp; Travel</a></li>
                <li><a href="./products.html?category=home">Home &amp; Coffee</a></li>
              </ul>
            </div>
            <div>
              <h4>Orders</h4>
              <ul>
                <li><a href="./checkout.html">Checkout</a></li>
                <li><a href="./orders.html">Order History</a></li>
                <li><a href="./tracking.html">Track Shipment</a></li>
                <li><a href="./tracking.html?order=APX-2026-4819">Sample Tracking</a></li>
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="./products.html">Quality Guarantee</a></li>
                <li><a href="./tracking.html">Shipping Policy</a></li>
                <li><a href="./orders.html">30-Day Returns</a></li>
                <li><a href="https://github.com/Albert101255/E-Commerce-Product-Catalogue" target="_blank" rel="noopener">Source Repository</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026 Apex Commerce. All rights reserved.</span>
            <span>Built with FastAPI · Async SQLAlchemy · Minimalist Design System</span>
          </div>
        </div>
      </footer>`;
  }

  syncNavAuth();
  refreshCartUI();

  window.addEventListener('scroll', () => {
    const nb = document.querySelector('.navbar');
    if (nb) nb.classList.toggle('scrolled', window.scrollY > 12);
  }, { passive: true });
}
