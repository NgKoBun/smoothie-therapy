/**
 * SMOOTHIE THERAPY — Superfood Smoothie Bowl & Malibu Mango Atelier Engine
 */

// Helper: Format to Indonesian Rupiah (Rp)
function formatRupiah(amount) {
  return 'Rp ' + Number(amount).toLocaleString('id-ID');
}

// 1. Bowls & Ingredients Master Dataset
const smoothieData = {
  bases: {
    'strawberry-smoothie-bowl': {
      id: 'strawberry-smoothie-bowl',
      name: 'Strawberry Superfood Bowl',
      shortName: 'Strawberry Bowl',
      desc: 'Stroberi & pisang beku, Greek yogurt, dan susu segar.',
      color: '#f43f5e',
      swirlColor: '#fb7185',
      bowlFill: '#e11d48',
      price: 22000,
      cals: 175,
      protein: 9.3,
      fiber: 4.5,
      tag: 'Antioxidant & Creamy',
      allergens: [{ id: 'dairy', label: '🥛 Susu & Yogurt (Dairy)', tone: 'dairy' }]
    },
    'malibu-mango': {
      id: 'malibu-mango',
      name: 'Malibu Mango Tropical',
      shortName: 'Malibu Mango',
      desc: 'Mangga beku, nanas, pisang, santan kelapa & madu murni.',
      color: '#f59e0b',
      swirlColor: '#fbbf24',
      bowlFill: '#d97706',
      price: 18000,
      cals: 231,
      protein: 2.4,
      fiber: 4.5,
      tag: 'Tropical & Vitamin C',
      allergens: [
        { id: 'coconut', label: '🥥 Santan Kelapa', tone: 'coconut' },
        { id: 'honey', label: '🍯 Madu Alami', tone: 'gluten' }
      ]
    }
  },

  boosters: {
    'fresh-milk': {
      id: 'fresh-milk',
      name: 'Fresh Milk Creamy',
      shortName: '+Fresh Milk',
      desc: '100ml susu segar murni • +61 kcal, 3.2g protein',
      price: 2000,
      cals: 61,
      protein: 3.2,
      fiber: 0,
      allergens: [{ id: 'dairy', label: '🥛 Susu & Yogurt (Dairy)', tone: 'dairy' }]
    },
    'pure-honey': {
      id: 'pure-honey',
      name: 'Madu Murni Alami',
      shortName: '+Madu Murni',
      desc: '1 sdm madu lebah alami • +45 kcal, antioksidan',
      price: 1000,
      cals: 45,
      protein: 0.1,
      fiber: 0,
      allergens: [{ id: 'honey', label: '🍯 Madu Alami', tone: 'gluten' }]
    }
  },

  toppings: {
    'granola': {
      id: 'granola',
      name: 'Toasted Granola',
      shortName: 'Toasted Granola',
      desc: '20g granola madu renyah • +98 kcal',
      price: 2000,
      cals: 98,
      protein: 2.7,
      fiber: 1.8,
      allergens: [{ id: 'gluten', label: '🌾 Oat / Gluten (Granola)', tone: 'gluten' }]
    },
    'fresh-strawberry': {
      id: 'fresh-strawberry',
      name: 'Irisan Stroberi Segar',
      shortName: 'Stroberi Segar',
      desc: '30g stroberi segar • +10 kcal, Vitamin C',
      price: 2000,
      cals: 10,
      protein: 0.2,
      fiber: 0.6,
      allergens: []
    },
    'fresh-banana': {
      id: 'fresh-banana',
      name: 'Irisan Pisang Segar',
      shortName: 'Pisang Segar',
      desc: '30g pisang Ambon segar • +27 kcal, kalium',
      price: 1000,
      cals: 27,
      protein: 0.3,
      fiber: 0.8,
      allergens: []
    }
  }
};

// Three One-Click Signature Presets
const BOWL_PRESETS = [
  {
    id: 'classic-strawberry',
    badge: '⭐ Favorit',
    title: 'Classic Strawberry Bowl',
    summary: 'Strawberry Superfood Bowl • Toasted Granola • Irisan Stroberi Segar',
    config: {
      base: 'strawberry-smoothie-bowl',
      booster: null,
      toppings: ['granola', 'fresh-strawberry']
    }
  },
  {
    id: 'malibu-mango-tropical',
    badge: '🥭 Segar Tropis',
    title: 'Malibu Mango Tropical',
    summary: 'Malibu Mango Botol 350ml • Booster Madu Murni Alami',
    config: {
      base: 'malibu-mango',
      booster: 'pure-honey',
      toppings: []
    }
  },
  {
    id: 'creamy-granola-bowl',
    badge: '🥣 Ekstra Creamy',
    title: 'Creamy Granola Bowl',
    summary: 'Strawberry Bowl • Fresh Milk Creamy • Granola • Pisang Segar',
    config: {
      base: 'strawberry-smoothie-bowl',
      booster: 'fresh-milk',
      toppings: ['granola', 'fresh-banana']
    }
  }
];

// State
let currentBowl = {
  base: 'strawberry-smoothie-bowl',
  booster: null,
  toppings: ['granola', 'fresh-strawberry']
};

let activeBowlPresetId = 'classic-strawberry';
let orderBag = window.SmoothieStore ? SmoothieStore.getCart() : [];
let activeOrderRecord = null;

window.addEventListener('storage', (e) => {
  if (window.SmoothieStore && e.key === SmoothieStore.CART_KEY) {
    orderBag = SmoothieStore.getCart();
    updateBagBadge();
    renderCartDrawer();
  }
});

window.addEventListener('smoothie-cart-updated', () => {
  orderBag = SmoothieStore.getCart();
  updateBagBadge();
  renderCartDrawer();
  if (document.getElementById('checkoutModal')?.classList.contains('open')) {
    renderCheckoutMiniList();
  }
});

function computeBowlMetrics(config) {
  const base = smoothieData.bases[config.base] || smoothieData.bases['strawberry-smoothie-bowl'];
  const booster = config.booster ? smoothieData.boosters[config.booster] : null;
  const toppings = Array.isArray(config.toppings) ? config.toppings : [];

  let cals = base.cals;
  let prot = base.protein;
  let fiber = base.fiber;
  let price = base.price;

  const allergenMap = new Map();
  (base.allergens || []).forEach(a => allergenMap.set(a.id, a));

  if (booster) {
    cals += booster.cals;
    prot += booster.protein;
    fiber += booster.fiber;
    price += booster.price;
    (booster.allergens || []).forEach(a => allergenMap.set(a.id, a));
  }

  toppings.forEach(tKey => {
    const t = smoothieData.toppings[tKey];
    if (t) {
      cals += t.cals;
      prot += t.protein;
      fiber += t.fiber;
      price += t.price;
      (t.allergens || []).forEach(a => allergenMap.set(a.id, a));
    }
  });

  return {
    base,
    booster,
    toppings,
    cals: Math.round(cals),
    prot: Math.round(prot * 10) / 10,
    fiber: Math.round(fiber * 10) / 10,
    price,
    allergens: Array.from(allergenMap.values())
  };
}

// ========================================================
// INITIALIZATION
// ========================================================
function init() {
  renderBowlPresets();
  renderControls();
  renderStage();
  updateNutrition();
  updateBagBadge();

  if (window.lucide) {
    lucide.createIcons();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function renderBowlPresets() {
  const grid = document.getElementById('signaturePresetsGrid');
  if (!grid) return;

  grid.innerHTML = BOWL_PRESETS.map(preset => {
    const m = computeBowlMetrics(preset.config);
    const isActive = activeBowlPresetId === preset.id;
    return `
      <article class="preset-card ${isActive ? 'active' : ''}">
        <div class="preset-top-row">
          <span class="preset-badge">${preset.badge}</span>
          <strong class="preset-price">${formatRupiah(m.price)}</strong>
        </div>
        <h3 class="preset-title">${preset.title}</h3>
        <p class="preset-summary">${preset.summary}</p>
        <div class="preset-macro-strip">
          <span>${m.cals} kcal</span>
          <span>•</span>
          <span>${m.prot}g protein</span>
          <span>•</span>
          <span>${m.fiber}g serat</span>
        </div>
        <div class="preset-actions">
          <button type="button" class="preset-btn-fill" onclick="applyBowlPreset('${preset.id}')">Isi ke Builder</button>
          <button type="button" class="preset-btn-add" onclick="addBowlPresetToBag('${preset.id}')">+ Keranjang</button>
        </div>
      </article>
    `;
  }).join('');
}

function applyBowlPreset(presetId) {
  const preset = BOWL_PRESETS.find(p => p.id === presetId);
  if (!preset) return;
  activeBowlPresetId = preset.id;
  currentBowl = {
    base: preset.config.base,
    booster: preset.config.booster,
    toppings: [...preset.config.toppings]
  };
  refreshBowlStudio();
  if (window.SmoothieMotion && window.SmoothieMotion.pulseStage) {
    window.SmoothieMotion.pulseStage(document.getElementById('bowlStageSvgContainer'));
  }
  notifyGuest(`Paket "${preset.title}" diterapkan ke builder!`);
}

function addBowlPresetToBag(presetId) {
  const preset = BOWL_PRESETS.find(p => p.id === presetId);
  if (!preset) return;

  const m = computeBowlMetrics(preset.config);
  const toppingsList = m.toppings.map(tKey => smoothieData.toppings[tKey]?.name).filter(Boolean);

  const item = {
    id: 'bowl_' + preset.id + '_' + Date.now(),
    title: preset.title,
    desc: `${m.booster ? m.booster.name : 'Racikan Standar'} • ${toppingsList.length > 0 ? toppingsList.join(', ') : 'Tanpa topping tambahan'}`,
    category: preset.config.base === 'malibu-mango' ? 'mango' : 'bowl',
    unitPrice: m.price,
    price: m.price,
    qty: 1
  };

  orderBag = SmoothieStore.addItem(item);
  updateBagBadge();
  if (window.SmoothieMotion) {
    window.SmoothieMotion.popBadge(document.getElementById('cartBadgeCount'));
  }
  const totals = SmoothieStore.calculateTotals(orderBag);
  if (totals.discount > 0) {
    notifyGuest(`🎉 Auto-Combo Aktif! Hemat ${formatRupiah(totals.discount)}`);
  } else {
    notifyGuest(`Ditambahkan: ${preset.title} (${formatRupiah(m.price)})`);
  }
  openCartDrawer();
}

// Render Controls
function renderControls() {
  renderBaseTabs();
  renderBoosters();
  renderToppings();
}

function renderBaseTabs() {
  const container = document.getElementById('baseSelectorContainer');
  if (!container) return;

  container.innerHTML = Object.keys(smoothieData.bases).map(key => {
    const b = smoothieData.bases[key];
    const isActive = key === currentBowl.base;
    return `
      <div class="base-tab-card ${isActive ? 'active' : ''}" role="radio" tabindex="0" aria-checked="${isActive}" onclick="selectBase('${key}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();selectBase('${key}');}">
        <div class="option-card-header">
          <h4 class="option-card-title" style="font-size: 0.94rem;">${b.name}</h4>
          <span class="option-check-dot" aria-hidden="true">✓</span>
        </div>
        <p class="option-card-desc">${b.desc}</p>
        <div style="margin-top: 10px; display: flex; justify-content: space-between; align-items: center; gap: 8px;">
          <span style="font-size: 0.68rem; padding: 3px 10px; border-radius: 9999px; background: #ffffff; border: 1px solid #ebe4db; color: #5c5047; font-weight: 700;">${b.tag}</span>
          <span class="option-card-price" style="color: ${b.color}; font-size: 0.88rem;">${formatRupiah(b.price)}</span>
        </div>
      </div>
    `;
  }).join('');
}

// Quick-pick helpers (official ingredients only)
function pickRandomKey(obj) {
  const keys = Object.keys(obj);
  return keys[Math.floor(Math.random() * keys.length)];
}

function refreshBowlStudio() {
  renderBowlPresets();
  renderControls();
  renderStage();
  updateNutrition();
}

function surpriseMeBowl() {
  activeBowlPresetId = null;
  currentBowl.base = pickRandomKey(smoothieData.bases);
  currentBowl.booster = Math.random() < 0.6 ? pickRandomKey(smoothieData.boosters) : null;
  currentBowl.toppings = Object.keys(smoothieData.toppings).filter(() => Math.random() < 0.5);
  refreshBowlStudio();
}

function healthiestBowl() {
  activeBowlPresetId = null;
  currentBowl.base = 'strawberry-smoothie-bowl';
  currentBowl.booster = 'fresh-milk';
  currentBowl.toppings = ['fresh-strawberry', 'fresh-banana'];
  refreshBowlStudio();
  notifyGuest('Racikan segar & ringan diterapkan!');
}

function selectBase(key) {
  activeBowlPresetId = null;
  const changed = currentBowl.base !== key;
  currentBowl.base = key;
  renderBowlPresets();
  renderBaseTabs();
  renderStage();
  if (changed && window.SmoothieMotion) {
    window.SmoothieMotion.pulseStage(document.getElementById('bowlStageSvgContainer'));
  }
  updateNutrition();
}

function renderBoosters() {
  const container = document.getElementById('boostersContainer');
  if (!container) return;

  container.innerHTML = Object.keys(smoothieData.boosters).map(key => {
    const item = smoothieData.boosters[key];
    const isSelected = key === currentBowl.booster;
    return `
      <div class="booster-chip ${isSelected ? 'selected' : ''}" role="checkbox" tabindex="0" aria-checked="${isSelected}" onclick="selectBooster('${key}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();selectBooster('${key}');}">
        <div class="option-card-header">
          <span class="option-card-title">${item.name}</span>
          <span style="display: inline-flex; align-items: center; gap: 7px;">
            <span class="option-card-price" style="color: var(--gold);">+${formatRupiah(item.price)}</span>
            <span class="option-check-dot" aria-hidden="true">✓</span>
          </span>
        </div>
        <span class="option-card-desc">${item.desc}</span>
      </div>
    `;
  }).join('');
}

function selectBooster(key) {
  activeBowlPresetId = null;
  currentBowl.booster = (currentBowl.booster === key) ? null : key;
  renderBowlPresets();
  renderBoosters();
  renderStage();
  updateNutrition();
}

function renderToppings() {
  const container = document.getElementById('toppingsContainer');
  if (!container) return;

  container.innerHTML = Object.keys(smoothieData.toppings).map(key => {
    const item = smoothieData.toppings[key];
    const isChecked = currentBowl.toppings.includes(key);
    return `
      <div class="topping-toggle-card ${isChecked ? 'active' : ''}" role="checkbox" tabindex="0" aria-checked="${isChecked}" onclick="toggleTopping('${key}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleTopping('${key}');}">
        <div class="option-card-header">
          <span class="option-card-title">${item.name}</span>
          <span style="display: inline-flex; align-items: center; gap: 7px;">
            <span class="option-card-price" style="color: var(--ruby);">+${formatRupiah(item.price)}</span>
            <span class="option-check-dot" aria-hidden="true">✓</span>
          </span>
        </div>
        <span class="option-card-desc">${item.desc}</span>
      </div>
    `;
  }).join('');
}

function toggleTopping(key) {
  activeBowlPresetId = null;
  const idx = currentBowl.toppings.indexOf(key);
  if (idx > -1) {
    currentBowl.toppings.splice(idx, 1);
  } else {
    currentBowl.toppings.push(key);
  }
  renderBowlPresets();
  renderToppings();
  renderStage();
  updateNutrition();
}

// 2. Render Stage Graphic SVG
function renderStage() {
  const stage = document.getElementById('bowlStageSvgContainer');
  if (!stage) return;

  const base = smoothieData.bases[currentBowl.base] || smoothieData.bases['strawberry-smoothie-bowl'];
  const isMalibuBottle = currentBowl.base === 'malibu-mango';

  const statusEl = document.getElementById('visualizerStatus');
  const titleEl = document.getElementById('visualizerTitle');
  const chipEl = document.getElementById('visualizerChip');

  if (isMalibuBottle) {
    if (window.Strawberry3DStudio && window.Strawberry3DStudio.mounted) {
      window.Strawberry3DStudio.unmount();
    }
    stage.classList.remove('strawberry-3d-active');

    if (statusEl) statusEl.textContent = 'Interactive 3D Preview';
    if (titleEl) titleEl.textContent = 'Malibu Mango';
    if (chipEl) {
      chipEl.textContent = '360° 3D';
      chipEl.classList.remove('strawberry-3d-chip');
      chipEl.classList.add('mango-3d-chip');
    }

    if (window.Malibu3DStudio && window.Malibu3DStudio.isAvailable()) {
      stage.classList.add('malibu-3d-active');
      const ok = window.Malibu3DStudio.mount(stage, {
        booster: currentBowl.booster,
        toppings: currentBowl.toppings
      });
      if (ok) return;
      stage.classList.remove('malibu-3d-active');
    }
  } else {
    if (window.Malibu3DStudio && window.Malibu3DStudio.mounted) {
      window.Malibu3DStudio.unmount();
    }
    stage.classList.remove('malibu-3d-active');

    if (statusEl) statusEl.textContent = 'Interactive 3D Preview';
    if (titleEl) titleEl.textContent = 'Strawberry Bowl';
    if (chipEl) {
      chipEl.textContent = '360° 3D';
      chipEl.classList.remove('mango-3d-chip');
      chipEl.classList.add('strawberry-3d-chip');
    }

    if (window.Strawberry3DStudio && window.Strawberry3DStudio.isAvailable()) {
      stage.classList.add('strawberry-3d-active');
      const ok = window.Strawberry3DStudio.mount(stage, {
        booster: currentBowl.booster,
        toppings: currentBowl.toppings
      });
      if (ok) return;
      stage.classList.remove('strawberry-3d-active');
    }

    if (statusEl) statusEl.textContent = 'Live Texture Preview';
    if (chipEl) {
      chipEl.textContent = 'Preview';
      chipEl.classList.remove('strawberry-3d-chip');
    }
  }

  // Booster Ribbon/Swirl Builder
  let boosterSvg = '';
  if (currentBowl.booster === 'pure-honey') {
    boosterSvg = `
      <!-- Pure Honey Golden Amber Drizzle Swirl -->
      <g class="svg-pop-layer" id="boosterLayer">
        <path d="M 68 136 Q 104 88 140 132 T 212 136" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" opacity="0.9" filter="url(#dropShadowSoft)"/>
        <path d="M 88 156 Q 130 182 165 142 T 202 158" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
        <path d="M 72 134 Q 104 92 136 130" fill="none" stroke="#fef08a" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
      </g>
    `;
  } else if (currentBowl.booster === 'fresh-milk') {
    boosterSvg = `
      <!-- Fresh Milk Creamy Swirl Ripple -->
      <g class="svg-pop-layer" id="boosterLayer">
        <path d="M 65 138 Q 105 84 140 134 T 215 138" fill="none" stroke="#f8fafc" stroke-width="6.5" stroke-linecap="round" opacity="0.85" filter="url(#dropShadowSoft)"/>
        <path d="M 84 158 Q 128 184 164 144 T 204 160" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" opacity="0.9"/>
      </g>
    `;
  }

  // Dynamic Reactive Toppings Builder (Official Ingredients Only)
  let toppingsSvg = '';
  if (currentBowl.toppings && currentBowl.toppings.length > 0) {
    currentBowl.toppings.forEach(tKey => {
      if (tKey === 'granola') {
        toppingsSvg += `
          <!-- Crunchy Toasted Granola Clusters -->
          <g class="svg-pop-layer" id="topping-granola">
            <ellipse cx="98" cy="112" rx="6" ry="4" fill="#d97706" transform="rotate(-15, 98, 112)"/>
            <ellipse cx="96" cy="111" rx="4" ry="2.5" fill="#fbbf24" transform="rotate(-15, 96, 111)"/>
            <ellipse cx="122" cy="98" rx="7" ry="4.5" fill="#d97706" transform="rotate(25, 122, 98)"/>
            <ellipse cx="120" cy="97" rx="5" ry="3" fill="#f59e0b" transform="rotate(25, 120, 97)"/>
            <ellipse cx="152" cy="102" rx="6" ry="4" fill="#b45309" transform="rotate(-10, 152, 102)"/>
            <ellipse cx="150" cy="101" rx="4.5" ry="2.5" fill="#fbbf24" transform="rotate(-10, 150, 101)"/>
            <ellipse cx="174" cy="118" rx="6" ry="4.5" fill="#d97706" transform="rotate(35, 174, 118)"/>
            <ellipse cx="172" cy="117" rx="4" ry="3" fill="#f59e0b" transform="rotate(35, 172, 117)"/>
            <ellipse cx="108" cy="158" rx="6.5" ry="4" fill="#b45309" transform="rotate(-25, 108, 158)"/>
            <ellipse cx="106" cy="157" rx="4.5" ry="2.5" fill="#fbbf24" transform="rotate(-25, 106, 157)"/>
            <ellipse cx="162" cy="164" rx="7" ry="4.5" fill="#d97706" transform="rotate(20, 162, 164)"/>
            <ellipse cx="160" cy="163" rx="5" ry="3" fill="#f59e0b" transform="rotate(20, 160, 163)"/>
          </g>
        `;
      } else if (tKey === 'fresh-strawberry') {
        toppingsSvg += `
          <!-- Fresh Strawberry Heart Medallions -->
          <g class="svg-pop-layer" id="topping-strawberry">
            <g transform="translate(80, 126) rotate(-20)">
              <polygon points="12,0 24,20 0,20" fill="#f43f5e" stroke="#e11d48" stroke-width="1.2"/>
              <polygon points="12,4 20,17 4,17" fill="#fda4af"/>
              <circle cx="9" cy="10" r="0.8" fill="#facc15"/>
              <circle cx="15" cy="10" r="0.8" fill="#facc15"/>
              <circle cx="12" cy="14" r="0.8" fill="#facc15"/>
            </g>
            <g transform="translate(170, 134) rotate(25)">
              <polygon points="12,0 24,20 0,20" fill="#f43f5e" stroke="#e11d48" stroke-width="1.2"/>
              <polygon points="12,4 20,17 4,17" fill="#fda4af"/>
              <circle cx="9" cy="10" r="0.8" fill="#facc15"/>
              <circle cx="15" cy="10" r="0.8" fill="#facc15"/>
              <circle cx="12" cy="14" r="0.8" fill="#facc15"/>
            </g>
            <g transform="translate(128, 152) rotate(6)">
              <polygon points="12,0 24,20 0,20" fill="#f43f5e" stroke="#e11d48" stroke-width="1.2"/>
              <polygon points="12,4 20,17 4,17" fill="#fda4af"/>
              <circle cx="9" cy="10" r="0.8" fill="#facc15"/>
              <circle cx="15" cy="10" r="0.8" fill="#facc15"/>
              <circle cx="12" cy="14" r="0.8" fill="#facc15"/>
            </g>
          </g>
        `;
      } else if (tKey === 'fresh-banana') {
        toppingsSvg += `
          <!-- Fresh Banana Slices (Ambon Medallions) -->
          <g class="svg-pop-layer" id="topping-banana">
            <g transform="translate(102, 130) rotate(-10)">
              <ellipse cx="14" cy="14" rx="14" ry="11" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2"/>
              <ellipse cx="14" cy="14" rx="10" ry="7" fill="#fffbeb"/>
              <circle cx="12" cy="14" r="0.8" fill="#78350f"/>
              <circle cx="15" cy="13" r="0.8" fill="#78350f"/>
              <circle cx="14" cy="16" r="0.8" fill="#78350f"/>
            </g>
            <g transform="translate(145, 126) rotate(18)">
              <ellipse cx="14" cy="14" rx="14" ry="11" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2"/>
              <ellipse cx="14" cy="14" rx="10" ry="7" fill="#fffbeb"/>
              <circle cx="12" cy="14" r="0.8" fill="#78350f"/>
              <circle cx="15" cy="13" r="0.8" fill="#78350f"/>
              <circle cx="14" cy="16" r="0.8" fill="#78350f"/>
            </g>
          </g>
        `;
      }
    });
  }

  if (isMalibuBottle) {
    // Render Chilled Tropical Bottle Graphic with Condensation and Depth
    let bottleToppingsSvg = '';
    if (currentBowl.toppings.includes('fresh-strawberry')) {
      bottleToppingsSvg += `
        <!-- Floating Chilled Strawberry Infusion -->
        <g class="svg-pop-layer">
          <ellipse cx="122" cy="148" rx="7" ry="9" fill="#f43f5e" stroke="#e11d48" stroke-width="0.8" transform="rotate(-15, 122, 148)"/>
          <ellipse cx="158" cy="180" rx="6" ry="8" fill="#f43f5e" stroke="#e11d48" stroke-width="0.8" transform="rotate(20, 158, 180)"/>
        </g>
      `;
    }
    if (currentBowl.toppings.includes('fresh-banana')) {
      bottleToppingsSvg += `
        <!-- Floating Banana Medallions -->
        <g class="svg-pop-layer">
          <circle cx="154" cy="120" r="7" fill="#fef08a" stroke="#ca8a04" stroke-width="0.8"/>
          <circle cx="126" cy="195" r="7" fill="#fef08a" stroke="#ca8a04" stroke-width="0.8"/>
        </g>
      `;
    }
    if (currentBowl.toppings.includes('granola')) {
      bottleToppingsSvg += `
        <!-- Toasted Granola Crunch Layer near Top -->
        <g class="svg-pop-layer">
          <ellipse cx="140" cy="74" rx="36" ry="6" fill="#fbbf24" opacity="0.6"/>
          <circle cx="125" cy="74" r="2" fill="#d97706"/>
          <circle cx="145" cy="73" r="2.5" fill="#f59e0b"/>
          <circle cx="155" cy="75" r="2" fill="#d97706"/>
        </g>
      `;
    }

    stage.innerHTML = `
      <svg viewBox="0 0 280 280" role="img" aria-label="Preview botol dingin Malibu Mango" class="svg-bowl-stage" style="width: 100%; height: 100%; filter: drop-shadow(0 16px 26px rgba(28,22,19,0.18));">
        <defs>
          <linearGradient id="juiceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="35%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#b45309"/>
          </linearGradient>
          <linearGradient id="bottleGlass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.45)"/>
            <stop offset="20%" stop-color="rgba(255,255,255,0.12)"/>
            <stop offset="80%" stop-color="rgba(255,255,255,0.05)"/>
            <stop offset="100%" stop-color="rgba(255,255,255,0.35)"/>
          </linearGradient>
          <filter id="dropShadowSoft" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity="0.35"/>
          </filter>
        </defs>

        <!-- Eco Straw Angled from Opening -->
        <line x1="152" y1="52" x2="182" y2="15" stroke="#d4af37" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="152" y1="52" x2="182" y2="15" stroke="#ffffff" stroke-width="1" stroke-linecap="round" opacity="0.6"/>

        <!-- Plastic Bottle Body -->
        <rect x="94" y="65" width="92" height="172" rx="22" fill="url(#juiceGrad)" stroke="#d4af37" stroke-width="2"/>
        <rect x="94" y="65" width="92" height="172" rx="22" fill="url(#bottleGlass)"/>

        <!-- Liquid Surface Top Wave -->
        <ellipse cx="140" cy="74" rx="42" ry="8" fill="#fef08a" opacity="0.85"/>

        <!-- Infusion Inclusions -->
        ${bottleToppingsSvg}

        <!-- Bottle Neck & Cap -->
        <rect x="118" y="55" width="44" height="12" fill="#d4af37" rx="2"/>
        <rect x="114" y="40" width="52" height="17" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
        <line x1="124" y1="42" x2="124" y2="55" stroke="#cbd5e1" stroke-width="1.2"/>
        <line x1="132" y1="42" x2="132" y2="55" stroke="#cbd5e1" stroke-width="1.2"/>
        <line x1="140" y1="42" x2="140" y2="55" stroke="#cbd5e1" stroke-width="1.2"/>
        <line x1="148" y1="42" x2="148" y2="55" stroke="#cbd5e1" stroke-width="1.2"/>
        <line x1="156" y1="42" x2="156" y2="55" stroke="#cbd5e1" stroke-width="1.2"/>

        <!-- Chilled Frost / Condensation Water Drops -->
        <circle cx="112" cy="108" r="4" fill="rgba(255,255,255,0.75)"/>
        <circle cx="166" cy="138" r="3.2" fill="rgba(255,255,255,0.75)"/>
        <circle cx="128" cy="178" r="4.5" fill="rgba(255,255,255,0.75)"/>
        <circle cx="158" cy="94" r="3" fill="rgba(255,255,255,0.65)"/>
        <circle cx="110" cy="192" r="3" fill="rgba(255,255,255,0.65)"/>

        <!-- Gold Atelier Label Badge -->
        <rect x="104" y="116" width="72" height="46" rx="6" fill="#141210" stroke="#d4af37" stroke-width="1.2"/>
        <text x="140" y="132" font-size="9" font-weight="bold" fill="#f59e0b" text-anchor="middle" letter-spacing="1">MALIBU</text>
        <text x="140" y="145" font-size="8" font-weight="600" fill="#ffffff" text-anchor="middle" letter-spacing="0.5">MANGO</text>
        <text x="140" y="154" font-size="5.5" fill="#94a3b8" text-anchor="middle" letter-spacing="0.8">SMOOTHIE THERAPY</text>
      </svg>
    `;
    return;
  }

  // Render Premium Eco Bowl Graphic with Tactile Depth
  stage.innerHTML = `
    <svg viewBox="0 0 280 280" role="img" aria-label="Preview ${base.name}" class="svg-bowl-stage" style="width: 100%; height: 100%; filter: drop-shadow(0 16px 26px rgba(28,22,19,0.18));">
      <defs>
        <!-- Gelato Smoothie Radial Gradient -->
        <radialGradient id="bowlInnerGrad" cx="45%" cy="40%" r="65%">
          <stop offset="0%" stop-color="${base.swirlColor}"/>
          <stop offset="55%" stop-color="${base.color}"/>
          <stop offset="100%" stop-color="${base.bowlFill}"/>
        </radialGradient>
        <!-- Bowl Rim Gradient (Warm Ceramic Porcelain) -->
        <linearGradient id="bowlRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#ede6dc"/>
        </linearGradient>
        <!-- Soft Drop Shadow Filter -->
        <filter id="dropShadowSoft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity="0.2"/>
        </filter>
      </defs>

      <!-- Artisanal White Ceramic Paper Bowl Outer -->
      <ellipse cx="140" cy="145" rx="122" ry="105" fill="#f7f2eb" stroke="#dfd4c6" stroke-width="2.5"/>
      <ellipse cx="140" cy="140" rx="114" ry="96" fill="url(#bowlRimGrad)" opacity="0.98"/>

      <!-- Thick Gelato Smoothie Base -->
      <ellipse cx="140" cy="140" rx="108" ry="90" fill="url(#bowlInnerGrad)"/>

      <!-- Sub-Zero Cream Swirl Lines -->
      <path d="M 60 140 Q 110 75 140 135 T 220 140" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="5" stroke-linecap="round"/>
      <path d="M 80 160 Q 130 185 165 145 T 205 160" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="4" stroke-linecap="round"/>

      <!-- Active Superfood Booster Swirl Ribbon -->
      ${boosterSvg}

      <!-- Dynamic Selected Toppings Scatter -->
      ${toppingsSvg}
    </svg>
  `;
}

// 3. Nutrition, Chips, Allergens & Price Calculations
function updateNutrition() {
  const m = computeBowlMetrics(currentBowl);

  // Selected Ingredient Chips
  const chipsRow = document.getElementById('selectedChipsRow');
  if (chipsRow) {
    const chips = [
      currentBowl.base === 'malibu-mango' ? `🥭 ${m.base.shortName}` : `🍓 ${m.base.shortName}`
    ];
    if (m.booster) chips.push(`✨ ${m.booster.shortName}`);
    m.toppings.forEach(tKey => {
      const t = smoothieData.toppings[tKey];
      if (t) chips.push(`🥣 ${t.shortName}`);
    });
    chipsRow.innerHTML = chips.map(c => `<span class="preview-chip">${c}</span>`).join('');
  }

  // Dynamic Active Allergen Warnings
  const allergensRow = document.getElementById('activeAllergensRow');
  if (allergensRow) {
    const pills = m.allergens.map(a => `<span class="allergen-pill ${a.tone}">${a.label}</span>`);
    if (!m.allergens.some(a => a.id === 'dairy')) {
      pills.push('<span class="allergen-pill safe">✅ Bebas Susu (Dairy-Free)</span>');
    }
    allergensRow.innerHTML = pills.join('');
  }

  const calsEl = document.getElementById('hudCals');
  const protEl = document.getElementById('hudProtein');
  const fiberEl = document.getElementById('hudFiber');
  const priceEl = document.getElementById('hudPrice');

  if (window.SmoothieMotion && window.SmoothieMotion.animateNumber) {
    window.SmoothieMotion.animateNumber(calsEl, m.cals, (v) => `${Math.round(v)} kcal`, 380);
    window.SmoothieMotion.animateNumber(protEl, m.prot, (v) => `${Math.round(v * 10) / 10}g`, 380);
    window.SmoothieMotion.animateNumber(fiberEl, m.fiber, (v) => `${Math.round(v * 10) / 10}g`, 380);
    window.SmoothieMotion.animateNumber(priceEl, m.price, (v) => formatRupiah(Math.round(v / 100) * 100), 420);
  } else {
    if (calsEl) calsEl.textContent = `${m.cals} kcal`;
    if (protEl) protEl.textContent = `${m.prot}g`;
    if (fiberEl) fiberEl.textContent = `${m.fiber}g`;
    if (priceEl) priceEl.textContent = formatRupiah(m.price);
  }

  // Animated Nutrient Gauges
  const calsBar = document.getElementById('hudCalsBar');
  const protBar = document.getElementById('hudProteinBar');
  const fiberBar = document.getElementById('hudFiberBar');

  if (calsBar) {
    const calsPct = Math.min(100, Math.max(12, Math.round((m.cals / 450) * 100)));
    calsBar.style.width = `${calsPct}%`;
  }
  if (protBar) {
    const protPct = Math.min(100, Math.max(12, Math.round((m.prot / 25) * 100)));
    protBar.style.width = `${protPct}%`;
  }
  if (fiberBar) {
    const fiberPct = Math.min(100, Math.max(12, Math.round((m.fiber / 14) * 100)));
    fiberBar.style.width = `${fiberPct}%`;
  }
}

// 4. Add Custom Bowl to Bag
function addCustomBowlToBag() {
  const base = smoothieData.bases[currentBowl.base] || smoothieData.bases['strawberry-smoothie-bowl'];
  const booster = smoothieData.boosters[currentBowl.booster];

  let price = base.price;
  if (booster) price += booster.price;

  const toppingsList = currentBowl.toppings.map(tKey => smoothieData.toppings[tKey]?.name).filter(Boolean);
  currentBowl.toppings.forEach(tKey => {
    price += smoothieData.toppings[tKey]?.price || 0;
  });

  const item = {
    id: 'bowl_' + Date.now(),
    title: base.name,
    desc: `${booster ? booster.name : 'Standar'} • ${toppingsList.length > 0 ? toppingsList.join(', ') : 'Tanpa topping tambahan'}`,
    category: currentBowl.base === 'malibu-mango' ? 'mango' : 'bowl',
    unitPrice: price,
    price: price,
    qty: 1
  };

  orderBag = SmoothieStore.addItem(item);
  updateBagBadge();
  if (window.SmoothieMotion) {
    window.SmoothieMotion.popBadge(document.getElementById('cartBadgeCount'));
  }
  const totals = SmoothieStore.calculateTotals(orderBag);
  if (totals.discount > 0) {
    notifyGuest(`🎉 Auto-Combo Aktif! Hemat ${formatRupiah(totals.discount)}`);
  } else {
    notifyGuest(`Ditambahkan ke Keranjang: ${base.name} (${formatRupiah(price)})`);
  }
  openCartDrawer();
}

function renderComboBannerHtml(totals) {
  return SmoothieStore.renderComboBannerHtml ? SmoothieStore.renderComboBannerHtml(totals) : '';
}

// ========================================================
// CART FOLIO, DRAWER & MOBILE STICKY CART BAR
// ========================================================
function updateBagBadge() {
  orderBag = SmoothieStore.getCart();
  const totals = SmoothieStore.calculateTotals(orderBag);
  const badge = document.getElementById('cartBadgeCount');
  if (badge) badge.textContent = totals.totalQty;
  updateMobileCartBar(totals);
}

function updateMobileCartBar(totals) {
  const bar = document.getElementById('mobileStickyCartBar');
  const countEl = document.getElementById('mobileCartCount');
  const totalEl = document.getElementById('mobileCartTotal');
  const savingsEl = document.getElementById('mobileCartSavings');
  if (!bar) return;

  const hasItems = totals.totalQty > 0;
  bar.classList.toggle('visible', hasItems);
  document.body.classList.toggle('has-mobile-cart-bar', hasItems);

  if (countEl) countEl.textContent = `${totals.totalQty} Porsi`;
  if (totalEl) totalEl.textContent = formatRupiah(totals.finalTotal);
  if (savingsEl) {
    if (totals.discount > 0) {
      savingsEl.textContent = `Hemat ${formatRupiah(totals.discount)}`;
      savingsEl.style.display = 'inline-flex';
    } else {
      savingsEl.style.display = 'none';
    }
  }
}

function openCartDrawer() {
  renderCartDrawer();
  document.getElementById('cartDrawerOverlay')?.classList.add('open');
  document.getElementById('cartDrawer')?.classList.add('open');
}

function closeCartDrawer() {
  document.getElementById('cartDrawerOverlay')?.classList.remove('open');
  document.getElementById('cartDrawer')?.classList.remove('open');
}

function changeBowlQty(id, delta) {
  orderBag = SmoothieStore.changeQty(id, delta);
  updateBagBadge();
  renderCartDrawer();
  if (document.getElementById('checkoutModal')?.classList.contains('open')) {
    renderCheckoutMiniList();
  }
}

function renderCartDrawer() {
  orderBag = SmoothieStore.getCart();
  const list = document.getElementById('cartDrawerItemsList');
  const subtotalEl = document.getElementById('drawerSubtotal');
  const totalEl = document.getElementById('drawerGrandTotal');
  const comboEl = document.getElementById('cartComboBanner');
  if (!list) return;

  const totals = SmoothieStore.calculateTotals(orderBag);
  if (comboEl) comboEl.innerHTML = renderComboBannerHtml(totals);

  if (orderBag.length === 0) {
    list.innerHTML = `
      <div style="text-align: center; padding: 40px 10px; color: var(--text-muted);">
        <i data-lucide="shopping-bag" style="width: 44px; height: 44px; color: var(--ruby); opacity: 0.65; margin-bottom: 12px;"></i>
        <h4>Keranjang Pesanan Kosong</h4>
        <p style="font-size: 0.85rem; margin-top: 6px;">Pilih Strawberry Smoothie Bowl atau Malibu Mango, atau gabungkan dengan Chicken Wrap — keranjang otomatis tersinkron!</p>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = 'Rp 0';
    if (totalEl) totalEl.textContent = 'Rp 0';
    if (window.lucide) lucide.createIcons();
    return;
  }

  list.innerHTML = orderBag.map((item, index) => `
    <div class="cart-item-card">
      <div class="cart-item-title">#${index + 1} ${item.title}</div>
      <div class="cart-item-desc">${item.desc || item.details || ''}</div>
      ${item.toppings ? `<div class="cart-item-desc" style="color: var(--ruby); font-weight: 600; font-size: 0.72rem;">${item.toppings}</div>` : ''}
      <div class="cart-item-footer" style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
        <span class="cart-item-price" style="color: var(--ink);">${formatRupiah(item.price)} <span style="font-size: 0.72rem; color: var(--text-muted); font-weight: normal;">(${formatRupiah(item.unitPrice)}/porsi)</span></span>
        <div style="display: flex; align-items: center; gap: 8px;">
          <div class="qty-stepper">
            <button class="qty-btn" onclick="changeBowlQty('${item.id}', -1)" title="Kurangi" aria-label="Kurangi jumlah">−</button>
            <span class="qty-val">${item.qty || 1}</span>
            <button class="qty-btn" onclick="changeBowlQty('${item.id}', 1)" title="Tambah" aria-label="Tambah jumlah">+</button>
          </div>
          <button class="btn-remove-item" onclick="removeFromBag('${item.id}')" title="Hapus menu" aria-label="Hapus menu">
            <i data-lucide="trash-2" style="width: 12px; height: 12px;" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  if (subtotalEl) subtotalEl.textContent = formatRupiah(totals.subtotal);
  if (totalEl) totalEl.textContent = formatRupiah(totals.finalTotal);
  if (window.lucide) lucide.createIcons();
}

function removeFromBag(id) {
  orderBag = SmoothieStore.removeItem(id);
  updateBagBadge();
  renderCartDrawer();
  if (document.getElementById('checkoutModal')?.classList.contains('open')) {
    renderCheckoutMiniList();
  }
}

// ========================================================
// CHECKOUT & PRE-ORDER MODAL
// ========================================================
function renderCheckoutMiniList() {
  orderBag = SmoothieStore.getCart();
  const totals = SmoothieStore.calculateTotals(orderBag);

  const countBadge = document.getElementById('checkoutBadgeCount');
  const totalBadge = document.getElementById('checkoutBadgeTotal');
  const miniList = document.getElementById('checkoutMiniList');
  const priceTag = document.getElementById('btnPriceTag');
  const comboBanner = document.getElementById('checkoutComboBanner');

  if (countBadge) countBadge.textContent = `${totals.totalQty} Porsi`;
  if (totalBadge) totalBadge.textContent = formatRupiah(totals.finalTotal);
  if (priceTag) priceTag.textContent = formatRupiah(totals.finalTotal);
  if (comboBanner) comboBanner.innerHTML = renderComboBannerHtml(totals);

  const payBox = document.getElementById('instantPayBox');
  if (payBox) {
    payBox.innerHTML = SmoothieStore.renderPaymentCardHtml('transfer', formatRupiah(totals.finalTotal));
  }

  if (miniList) {
    if (orderBag.length === 0) {
      closeCheckoutModal();
      return;
    }
    miniList.innerHTML = orderBag.map(it => `
      <div class="checkout-item-row">
        <div class="checkout-item-info">
          <div class="checkout-item-title">${it.title}</div>
          <div class="checkout-item-price">${formatRupiah(it.price)} <span style="font-size: 0.72rem; color: var(--text-muted); font-weight: normal;">(${formatRupiah(it.unitPrice)}/porsi)</span></div>
        </div>
        <div class="qty-stepper">
          <button type="button" class="qty-btn" onclick="changeBowlQty('${it.id}', -1)" title="Kurangi porsi" aria-label="Kurangi porsi">−</button>
          <span class="qty-val">${it.qty || 1}</span>
          <button type="button" class="qty-btn" onclick="changeBowlQty('${it.id}', 1)" title="Tambah porsi" aria-label="Tambah porsi">+</button>
        </div>
      </div>
    `).join('');
  }
}

function openCheckoutModal() {
  orderBag = SmoothieStore.getCart();
  if (orderBag.length === 0) {
    addCustomBowlToBag();
  }
  closeCartDrawer();
  renderCheckoutMiniList();
  document.getElementById('checkoutModal')?.classList.add('open');
}

function closeCheckoutModal() {
  document.getElementById('checkoutModal')?.classList.remove('open');
}

function updateCheckoutTotal() {
  const totals = SmoothieStore.calculateTotals(orderBag);
  const priceTag = document.getElementById('btnPriceTag');
  if (priceTag) priceTag.textContent = formatRupiah(totals.finalTotal);
  const totalBadge = document.getElementById('checkoutBadgeTotal');
  if (totalBadge) totalBadge.textContent = formatRupiah(totals.finalTotal);
}

function executeOrderPayment() {
  const customerName = document.getElementById('recipientNameInput')?.value?.trim();
  const deliveryAddress = document.getElementById('deliveryAddressInput')?.value?.trim();
  const notes = document.getElementById('orderNotesInput')?.value?.trim() || 'Jadwal & catatan dibahas di WhatsApp';

  if (!customerName) {
    alert('Silakan masukkan nama lengkap Anda.');
    document.getElementById('recipientNameInput')?.focus();
    return;
  }

  if (!deliveryAddress) {
    alert('Silakan masukkan Alamat / Lokasi Anda.');
    document.getElementById('deliveryAddressInput')?.focus();
    return;
  }

  orderBag = SmoothieStore.getCart();
  const totals = SmoothieStore.calculateTotals(orderBag);
  const orderCode = SmoothieStore.generateOrderCode ? SmoothieStore.generateOrderCode('ST-BOWL') : ('#ST-BOWL-' + Math.floor(1000 + Math.random() * 9000));
  const paymentLabel = 'Transfer (Detail & konfirmasi via WhatsApp)';

  const now = new Date();
  const datePart = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
  const timeStr = `${datePart}, ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  activeOrderRecord = {
    code: orderCode,
    time: timeStr,
    name: customerName,
    address: deliveryAddress,
    payment: paymentLabel,
    notes: notes,
    items: [...orderBag],
    total: totals.finalTotal,
    discount: totals.discount
  };

  const detailedItemsLines = activeOrderRecord.items.map((it, idx) => {
    const qty = it.qty || 1;
    const descLine = it.desc ? `\n   • Detail: ${it.desc}` : '';
    const extraLine = it.toppings ? `\n   • ${it.toppings}` : '';
    return `${idx + 1}. ${qty}x ${it.title} — ${formatRupiah(it.price)}${descLine}${extraLine}`;
  }).join('\n');
  const promoLine = totals.discount > 0 ? `\nPromo Combo: -${formatRupiah(totals.discount)} (${totals.promoBadges.join(', ')})` : '';

  const webhookPayload = {
    code: orderCode,
    time: timeStr,
    name: customerName,
    phone: '-',
    items: activeOrderRecord.items.map(it => `${it.qty || 1}x ${it.title}`).join(', '),
    qty: totals.totalQty,
    total: totals.finalTotal,
    payment: paymentLabel,
    pay: paymentLabel,
    address: deliveryAddress,
    notes: `${notes}${totals.discount > 0 ? ' [Auto-Combo -' + formatRupiah(totals.discount) + ']' : ''}`,
    status: 'MENUNGGU KONFIRMASI',
    stage: 'Antrean'
  };
  SmoothieStore.pushLiveOrder(webhookPayload);
  try {
    fetch('https://script.google.com/macros/s/AKfycbwAlKee1CwycT00s56ZWyvGts68_V2T0QVHfVCZmrzcr0iMGUEFneLuyBjKix6ZiYib0w/exec', {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(webhookPayload)
    });
  } catch (err) {
    console.warn('GSheet Auto-Input Warning:', err);
  }

  const plainWaText = [
    'Halo Tim Smoothie Therapy!',
    '',
    'Saya ingin memesan Smoothie / Bowl:',
    '----------------------------',
    `Kode Pesanan: ${orderCode}`,
    `Nama Pemesan: ${customerName}`,
    `Alamat / Lokasi: ${deliveryAddress}`,
    `Metode Bayar: ${paymentLabel}`,
    '',
    'Rincian Pesanan:',
    detailedItemsLines + promoLine,
    '',
    `Catatan / Jadwal: ${notes}`,
    `Total Bayar: ${formatRupiah(totals.finalTotal)}`,
    '----------------------------',
    'Mohon info detail transfer dan konfirmasi jadwal pesanan saya ya. Terima kasih!'
  ].join('\n');

  closeCheckoutModal();
  orderBag = SmoothieStore.clearCart();
  updateBagBadge();

  launchTrackerModal(activeOrderRecord);

  window.open(`https://wa.me/628118411410?text=${encodeURIComponent(plainWaText)}`, '_blank', 'noopener');
}

function launchTrackerModal(order) {
  const codeEl = document.getElementById('trackerOrderCode');
  const addressEl = document.getElementById('trackerAddressText');
  const studentEl = document.getElementById('trackerStudentText');
  const totalEl = document.getElementById('trackerTotalText');
  const payBox = document.getElementById('trackerPayBox');

  if (codeEl) codeEl.textContent = order.code;
  if (addressEl) addressEl.textContent = order.address;
  if (studentEl) studentEl.textContent = order.name;
  if (totalEl) totalEl.textContent = formatRupiah(order.total);
  if (payBox) payBox.innerHTML = SmoothieStore.renderPaymentCardHtml('transfer', formatRupiah(order.total));

  document.getElementById('trackerModal')?.classList.add('open');
}

function closeTrackerModal() {
  document.getElementById('trackerModal')?.classList.remove('open');
}

// ========================================================
// CONCIERGE CHATBOX WITH QUICK-REPLY FAQS
// ========================================================
const CONCIERGE_FAQS = {
  'tahan': {
    question: 'Berapa lama tahan dingin?',
    answer: 'Smoothie Bowl paling nikmat segera setelah sampai (2–3 jam di suhu ruang) agar tetap kental seperti gelato. Malibu Mango bisa disimpan di kulkas hingga 12 jam dan tetap segar!'
  },
  'bayar': {
    question: 'Cara bayar & pengiriman?',
    answer: 'Pembayaran via Transfer setelah kamu kirim pesanan ke WhatsApp. Pengiriman bisa pakai GoSend / GrabExpress instan, atau Self-Pickup sesuai jadwal yang kita atur bersama di WhatsApp!'
  },
  'alergen': {
    question: 'Ada pilihan bebas susu?',
    answer: 'Ada! Pilih basis Malibu Mango Tropical (pakai santan kelapa murni, tanpa susu/yogurt) dan jangan pilih booster Fresh Milk. Untuk bebas gluten, cukup lepas topping Granola di Langkah 03.'
  },
  'jadwal': {
    question: 'Bisa pesan hari ini?',
    answer: 'Bisa! Kami melayani pembuatan segar di hari yang sama (same-day made-to-order) maupun Pre-Order untuk jadwal hari berikutnya. Langsung tulis jam yang kamu inginkan di kolom catatan atau WhatsApp!'
  }
};

function toggleConcierge() {
  const win = document.getElementById('conciergeWindow');
  if (!win) return;
  win.classList.toggle('open');
}

function handleConciergeKey(e) {
  if (e.key === 'Enter') sendConciergeMessage();
}

function appendConciergeReply(userText, botHtml) {
  const body = document.getElementById('conciergeMessagesBody');
  if (!body) return;

  const userDiv = document.createElement('div');
  userDiv.className = 'chat-msg user';
  userDiv.textContent = userText;
  body.appendChild(userDiv);
  body.scrollTop = body.scrollHeight;

  setTimeout(() => {
    const botDiv = document.createElement('div');
    botDiv.className = 'chat-msg bot';
    botDiv.innerHTML = botHtml;
    body.appendChild(botDiv);
    body.scrollTop = body.scrollHeight;
  }, 300);
}

function askConciergeFaq(topicKey) {
  const faq = CONCIERGE_FAQS[topicKey];
  if (!faq) return;
  appendConciergeReply(faq.question, faq.answer);
}

function sendConciergeMessage() {
  const input = document.getElementById('conciergeChatInput');
  if (!input) return;

  const text = input.value.trim();
  if (!text) return;
  input.value = '';

  const lower = text.toLowerCase();
  let reply = '';
  if (lower.includes('tahan') || lower.includes('dingin') || lower.includes('kulkas') || lower.includes('cair')) {
    reply = CONCIERGE_FAQS['tahan'].answer;
  } else if (lower.includes('bayar') || lower.includes('transfer') || lower.includes('kirim') || lower.includes('gosend') || lower.includes('grab')) {
    reply = CONCIERGE_FAQS['bayar'].answer;
  } else if (lower.includes('susu') || lower.includes('dairy') || lower.includes('alerg') || lower.includes('gluten') || lower.includes('granola')) {
    reply = CONCIERGE_FAQS['alergen'].answer;
  } else if (lower.includes('hari ini') || lower.includes('jadwal') || lower.includes('waktu') || lower.includes('jam') || lower.includes('po')) {
    reply = CONCIERGE_FAQS['jadwal'].answer;
  } else if (lower.includes('harga') || lower.includes('price')) {
    reply = 'Strawberry Smoothie Bowl mulai Rp 22.000 dan Malibu Mango mulai Rp 18.000. Tambah 1 Malibu Mango bersama Bowl/Wrap untuk otomatis Hemat Rp 5.000!';
  } else if (lower.includes('mango') || lower.includes('malibu')) {
    reply = 'Malibu Mango adalah smoothie tropis dalam botol 350ml dari mangga beku, nanas, pisang, santan kelapa gurih, dan madu murni!';
  } else {
    reply = `Pertanyaanmu bisa langsung dibantu tim Smoothie Therapy lewat WhatsApp ya:<br><a href="https://wa.me/628118411410?text=${encodeURIComponent('Halo Smoothie Therapy, saya mau tanya: ' + text)}" target="_blank" rel="noopener" style="color: var(--ruby); font-weight: 700; text-decoration: underline;">💬 Lanjut ke WhatsApp →</a>`;
  }

  appendConciergeReply(text, reply);
}

function notifyGuest(msg) {
  const toast = document.createElement('div');
  toast.style.position = 'fixed';
  toast.style.bottom = document.body.classList.contains('has-mobile-cart-bar') ? '90px' : '24px';
  toast.style.left = '50%';
  toast.style.transform = 'translateX(-50%)';
  toast.style.background = '#1c1613';
  toast.style.color = '#ffffff';
  toast.style.padding = '11px 20px';
  toast.style.borderRadius = '9999px';
  toast.style.border = '1px solid rgba(255,255,255,0.12)';
  toast.style.boxShadow = '0 12px 30px rgba(28,22,19,0.24)';
  toast.style.zIndex = '9999';
  toast.style.fontSize = '0.84rem';
  toast.style.fontWeight = '600';
  toast.style.maxWidth = 'calc(100vw - 28px)';
  toast.style.textAlign = 'center';
  toast.textContent = msg;

  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}
