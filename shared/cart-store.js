/**
 * SMOOTHIE THERAPY — Unified Cart, Auto-Combo Engine & WhatsApp Payment Store
 * Shared across index.html, salad/, and smoothie-bowls/
 */
(function (global) {
  const CART_KEY = 'st_unified_cart_v1';
  const ORDERS_KEY = 'st_live_orders_v1';

  function detectCategory(title) {
    const t = String(title || '').toLowerCase();
    if (t.includes('combo') || t.includes('package') || t.includes('paket')) return 'combo';
    if (t.includes('wrap') || t.includes('salad')) return 'wrap';
    if (t.includes('malibu') || t.includes('mango')) return 'mango';
    if (t.includes('bowl') || t.includes('strawberry')) return 'bowl';
    return 'other';
  }

  function normalizeItem(raw) {
    const qty = Math.max(1, Number(raw.qty) || 1);
    const unitPrice = Number(raw.unitPrice || (raw.price ? raw.price / qty : 0)) || 0;
    return {
      id: raw.id || ('item_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)),
      title: raw.title || 'Menu Smoothie Therapy',
      desc: raw.desc || raw.details || '',
      toppings: raw.toppings || '',
      category: raw.category || detectCategory(raw.title),
      unitPrice: unitPrice,
      price: unitPrice * qty,
      qty: qty
    };
  }

  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(normalizeItem) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(items) {
    const normalized = (items || []).map(normalizeItem);
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(normalized));
    } catch (e) {
      console.warn('Cart save warning:', e);
    }
    return normalized;
  }

  function addItem(rawItem) {
    const cart = getCart();
    const item = normalizeItem(rawItem);
    const existing = cart.find(
      c => c.title === item.title && c.desc === item.desc && c.toppings === item.toppings && c.unitPrice === item.unitPrice
    );
    if (existing) {
      existing.qty += item.qty;
      existing.price = existing.unitPrice * existing.qty;
    } else {
      cart.push(item);
    }
    return saveCart(cart);
  }

  function changeQty(id, delta) {
    let cart = getCart();
    const item = cart.find(c => c.id === id);
    if (!item) return cart;
    const nextQty = (item.qty || 1) + delta;
    if (nextQty <= 0) {
      cart = cart.filter(c => c.id !== id);
    } else {
      item.qty = nextQty;
      item.price = item.unitPrice * item.qty;
    }
    return saveCart(cart);
  }

  function removeItem(id) {
    const cart = getCart().filter(c => c.id !== id);
    return saveCart(cart);
  }

  function clearCart() {
    return saveCart([]);
  }

  /**
   * Auto-Combo Savings Calculation:
   * - 1 Wrap + 1 Bowl + 1 Malibu Mango => Trio Therapy (-Rp 10.000)
   * - 1 Wrap + 1 Malibu Mango          => Duo Refresh  (-Rp 5.000)
   * - 1 Bowl + 1 Malibu Mango          => Duo Superfood (-Rp 5.000)
   */
  function calculateTotals(items) {
    const cart = items || getCart();
    let subtotal = 0;
    let totalQty = 0;
    let wraps = 0;
    let bowls = 0;
    let mangos = 0;

    cart.forEach(it => {
      const q = it.qty || 1;
      subtotal += (it.unitPrice || 0) * q;
      totalQty += q;
      const cat = it.category || detectCategory(it.title);
      if (cat === 'wrap') wraps += q;
      else if (cat === 'bowl') bowls += q;
      else if (cat === 'mango') mangos += q;
    });

    let discount = 0;
    const promoBadges = [];

    const trios = Math.min(wraps, bowls, mangos);
    if (trios > 0) {
      discount += trios * 10000;
      wraps -= trios;
      bowls -= trios;
      mangos -= trios;
      promoBadges.push(`${trios}x Auto-Trio (-Rp ${(trios * 10000).toLocaleString('id-ID')})`);
    }

    const duoRefresh = Math.min(wraps, mangos);
    if (duoRefresh > 0) {
      discount += duoRefresh * 5000;
      wraps -= duoRefresh;
      mangos -= duoRefresh;
      promoBadges.push(`${duoRefresh}x Auto-Duo Refresh (-Rp ${(duoRefresh * 5000).toLocaleString('id-ID')})`);
    }

    const duoSuperfood = Math.min(bowls, mangos);
    if (duoSuperfood > 0) {
      discount += duoSuperfood * 5000;
      bowls -= duoSuperfood;
      mangos -= duoSuperfood;
      promoBadges.push(`${duoSuperfood}x Auto-Duo Superfood (-Rp ${(duoSuperfood * 5000).toLocaleString('id-ID')})`);
    }

    const finalTotal = Math.max(0, subtotal - discount);

    let upsellHint = '';
    if (discount === 0 && totalQty > 0) {
      if ((wraps > 0 || bowls > 0) && mangos === 0) {
        upsellHint = '💡 Tambah 1 Malibu Mango untuk otomatis Hemat Rp 5.000 (Duo Combo)!';
      } else if (mangos > 0 && wraps === 0 && bowls === 0) {
        upsellHint = '💡 Tambah 1 Wrap atau Smoothie Bowl untuk otomatis Hemat Rp 5.000!';
      }
    }

    return {
      subtotal,
      discount,
      finalTotal,
      totalQty,
      promoBadges,
      upsellHint
    };
  }

  function pushLiveOrder(orderRecord) {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      const list = raw ? JSON.parse(raw) : [];
      const arr = Array.isArray(list) ? list : [];
      arr.unshift(orderRecord);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(arr.slice(0, 100)));
    } catch (e) {
      console.warn('Live order push warning:', e);
    }
  }

  function generateOrderCode(prefix) {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const timePart = Date.now().toString(36).toUpperCase().slice(-2);
    let randPart = '';
    for (let i = 0; i < 2; i++) {
      randPart += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    return `#${prefix || 'ST'}-${timePart}${randPart}`;
  }

  function renderPaymentCardHtml(_method, amountFormatted) {
    return `
      <div class="instant-pay-card">
        <div class="instant-pay-details" style="width:100%;">
          <div class="instant-pay-title">🏦 Pembayaran Transfer via WhatsApp</div>
          <div class="instant-pay-sub">Detail transfer serta jadwal pengiriman atau pengambilan akan dikonfirmasi langsung oleh tim Smoothie Therapy di WhatsApp.</div>
          <div class="instant-pay-amount">Total Pesanan: <strong>${amountFormatted}</strong></div>
        </div>
      </div>
    `;
  }

  global.SmoothieStore = {
    CART_KEY,
    ORDERS_KEY,
    detectCategory,
    getCart,
    saveCart,
    addItem,
    changeQty,
    removeItem,
    clearCart,
    calculateTotals,
    pushLiveOrder,
    generateOrderCode,
    renderPaymentCardHtml
  };
})(window);
