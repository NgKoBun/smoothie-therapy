/**
 * SMOOTHIE THERAPY — Chicken Salad Wrap Studio Engine
 */

// Helper: Format to Indonesian Rupiah (Rp)
function formatRupiah(amount) {
  return 'Rp ' + Number(amount).toLocaleString('id-ID');
}

// 1. Ingredients Master Dataset (USDA FoodData Central & Official Label Reference)
const wrapIngredients = {
  bases: {
    'tortilla': {
      id: 'tortilla',
      name: 'Original Tortilla',
      shortName: 'Original Tortilla',
      desc: 'Tortilla gandum 8-inci dipanggang hangat • 130 kcal, 1.8g serat.',
      color: '#d4af37',
      dark: '#854d0e',
      price: 0,
      cals: 130,
      protein: 3.5,
      fiber: 1.8,
      carbs: 24.0,
      fat: 2.5,
      allergens: [{ id: 'gluten', label: '🌾 Gluten (Tortilla)', tone: 'gluten' }]
    },
    'whole-wheat': {
      id: 'whole-wheat',
      name: 'Whole Wheat Tortilla',
      shortName: 'Whole Wheat',
      desc: 'Tortilla gandum utuh tinggi serat & lebih ringan • 110 kcal, 5g serat.',
      color: '#b4743a',
      dark: '#6e3f19',
      price: 2000,
      cals: 110,
      protein: 4.0,
      fiber: 5.0,
      carbs: 22.0,
      fat: 2.0,
      allergens: [{ id: 'gluten', label: '🌾 Gluten (Tortilla)', tone: 'gluten' }]
    }
  },

  greens: {
    'romaine': {
      id: 'romaine',
      name: 'Romaine Lettuce Segar',
      shortName: 'Romaine Lettuce',
      desc: '50g selada romaine renyah, kaya Vitamin A & K.',
      color: '#4ade80',
      price: 0,
      cals: 9,
      protein: 0.6,
      fiber: 1.1,
      carbs: 1.7,
      fat: 0.2,
      allergens: []
    },
    'lettuce': {
      id: 'lettuce',
      name: 'Fresh Crisp Lettuce',
      shortName: 'Crisp Lettuce',
      desc: '50g daun selada segar ringan & renyah.',
      color: '#22c55e',
      price: 0,
      cals: 7,
      protein: 0.5,
      fiber: 0.7,
      carbs: 1.4,
      fat: 0.1,
      allergens: []
    },
    'duo-lettuce': {
      id: 'duo-lettuce',
      name: 'Duo Romaine & Lettuce',
      shortName: 'Duo Romaine & Lettuce',
      desc: '70g perpaduan romaine & lettuce untuk tekstur ekstra renyah.',
      color: '#16a34a',
      price: 1000,
      cals: 12,
      protein: 0.8,
      fiber: 1.4,
      carbs: 2.2,
      fat: 0.2,
      allergens: []
    }
  },

  proteins: {
    'boneless-chicken': {
      id: 'boneless-chicken',
      name: 'Dada Ayam Fillet Panggang',
      shortName: '100g Dada Ayam',
      desc: '100g dada ayam fillet panggang rendah minyak.',
      color: '#f59e0b',
      price: 0,
      cals: 165,
      protein: 31.0,
      fiber: 0,
      carbs: 0,
      fat: 3.6,
      allergens: []
    }
  },

  dressings: {
    'thousand-island': {
      id: 'thousand-island',
      name: 'Thousand Island',
      shortName: 'Thousand Island',
      desc: 'Saus creamy asam-manis klasik • 15ml (59 kcal).',
      color: '#fca5a5',
      price: 0,
      cals: 59,
      protein: 0.2,
      fiber: 0,
      carbs: 2.8,
      fat: 5.2,
      allergens: [{ id: 'dairy', label: '🥚🥛 Telur & Susu (Thousand Island)', tone: 'dairy' }]
    },
    'roasted-sesame': {
      id: 'roasted-sesame',
      name: 'Roasted Sesame',
      shortName: 'Roasted Sesame',
      desc: 'Saus wijen sangrai gurih ala Jepang • 15ml (62 kcal).',
      color: '#fed7aa',
      price: 1000,
      cals: 62,
      protein: 0.4,
      fiber: 0.3,
      carbs: 2.8,
      fat: 5.5,
      allergens: [{ id: 'sesame', label: '🌰 Wijen (Roasted Sesame)', tone: 'sesame' }]
    },
    'no-sauce': {
      id: 'no-sauce',
      name: 'Tanpa Saus',
      shortName: 'Tanpa Saus',
      desc: 'Lebih ringan, 0 kcal tambahan & bebas alergen saus.',
      color: 'transparent',
      price: 0,
      cals: 0,
      protein: 0,
      fiber: 0,
      carbs: 0,
      fat: 0,
      allergens: []
    }
  },

  toppings: {
    'extra-chicken': {
      id: 'extra-chicken',
      name: 'Ekstra Ayam (+50g)',
      shortName: '+50g Ayam',
      desc: 'Tambahan dada ayam panggang • +82 kcal, +15.5g protein.',
      price: 5000,
      cals: 82,
      protein: 15.5,
      fiber: 0,
      carbs: 0,
      fat: 1.8
    },
    'extra-greens': {
      id: 'extra-greens',
      name: 'Ekstra Romaine (+30g)',
      shortName: '+30g Romaine',
      desc: 'Tambahan daun selada romaine segar • +5 kcal, +0.7g serat.',
      price: 1000,
      cals: 5,
      protein: 0.4,
      fiber: 0.7,
      carbs: 1.0,
      fat: 0.1
    },
    'extra-dressing': {
      id: 'extra-dressing',
      name: 'Ekstra Saus (+15ml)',
      shortName: '+15ml Saus',
      desc: 'Tambahan 1 sdm saus pilihan (dipisah / dilumuri).',
      price: 1000,
      cals: 59,
      protein: 0.2,
      fiber: 0,
      carbs: 2.8,
      fat: 5.2
    }
  }
};

// 2. Three One-Click Signature Presets
const SIGNATURE_PRESETS = [
  {
    id: 'classic-sesame',
    badge: '🔥 Favorit',
    title: 'Classic Sesame',
    summary: 'Original Tortilla • Romaine • 100g Ayam • Roasted Sesame',
    config: {
      base: 'tortilla',
      greens: 'romaine',
      protein: 'boneless-chicken',
      dressing: 'roasted-sesame',
      toppings: []
    }
  },
  {
    id: 'creamy-thousand-island',
    badge: '🥗 Creamy Crunch',
    title: 'Creamy Thousand Island',
    summary: 'Original Tortilla • Duo Selada • 100g Ayam • Thousand Island',
    config: {
      base: 'tortilla',
      greens: 'duo-lettuce',
      protein: 'boneless-chicken',
      dressing: 'thousand-island',
      toppings: []
    }
  },
  {
    id: 'high-protein-extra',
    badge: '💪 Tinggi Protein',
    title: 'High-Protein Extra Chicken',
    summary: 'Whole Wheat • Romaine • 150g Ayam • Roasted Sesame',
    config: {
      base: 'whole-wheat',
      greens: 'romaine',
      protein: 'boneless-chicken',
      dressing: 'roasted-sesame',
      toppings: ['extra-chicken']
    }
  }
];

// Current State
let customWrap = {
  base: 'tortilla',
  greens: 'romaine',
  protein: 'boneless-chicken',
  dressing: 'thousand-island',
  toppings: []
};

let activePresetId = null;
let orderBag = window.SmoothieStore ? SmoothieStore.getCart() : [];
let activeOrderRecord = null;

window.addEventListener('storage', (e) => {
  if (window.SmoothieStore && e.key === SmoothieStore.CART_KEY) {
    orderBag = SmoothieStore.getCart();
    updateBagBadge();
    renderCartDrawer();
  }
});

// ========================================================
// CALCULATION HELPER
// ========================================================
function computeWrapMetrics(config) {
  const base = wrapIngredients.bases[config.base] || wrapIngredients.bases['tortilla'];
  const greens = wrapIngredients.greens[config.greens] || wrapIngredients.greens['romaine'];
  const protein = wrapIngredients.proteins[config.protein] || wrapIngredients.proteins['boneless-chicken'];
  const dressing = wrapIngredients.dressings[config.dressing] || wrapIngredients.dressings['thousand-island'];

  let cals = base.cals + greens.cals + protein.cals + dressing.cals;
  let prot = base.protein + greens.protein + protein.protein + dressing.protein;
  let fiber = base.fiber + greens.fiber + protein.fiber + dressing.fiber;
  let price = 20000 + base.price + greens.price + protein.price + dressing.price;

  const toppings = Array.isArray(config.toppings) ? config.toppings : [];
  toppings.forEach(tId => {
    const t = wrapIngredients.toppings[tId];
    if (t) {
      if (tId === 'extra-dressing') {
        const extraCals = dressing.id === 'roasted-sesame' ? 62 : 59;
        const extraProt = dressing.id === 'roasted-sesame' ? 0.4 : 0.2;
        const extraFib = dressing.id === 'roasted-sesame' ? 0.3 : 0;
        cals += extraCals;
        prot += extraProt;
        fiber += extraFib;
      } else {
        cals += t.cals;
        prot += t.protein;
        fiber += t.fiber;
      }
      price += t.price;
    }
  });

  // Collect unique active allergens
  const allergenMap = new Map();
  [...(base.allergens || []), ...(greens.allergens || []), ...(protein.allergens || []), ...(dressing.allergens || [])].forEach(a => {
    allergenMap.set(a.id, a);
  });

  return {
    base,
    greens,
    protein,
    dressing,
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
  renderSignaturePresets();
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

// Render 3 One-Click Signature Presets
function renderSignaturePresets() {
  const grid = document.getElementById('signaturePresetsGrid');
  if (!grid) return;

  grid.innerHTML = SIGNATURE_PRESETS.map(preset => {
    const m = computeWrapMetrics(preset.config);
    const isActive = activePresetId === preset.id;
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
          <button type="button" class="preset-btn-fill" onclick="applyPreset('${preset.id}')">Isi ke Builder</button>
          <button type="button" class="preset-btn-add" onclick="addPresetToBag('${preset.id}')">+ Keranjang</button>
        </div>
      </article>
    `;
  }).join('');
}

function applyPreset(presetId) {
  const preset = SIGNATURE_PRESETS.find(p => p.id === presetId);
  if (!preset) return;

  activePresetId = preset.id;
  customWrap = {
    base: preset.config.base,
    greens: preset.config.greens,
    protein: preset.config.protein,
    dressing: preset.config.dressing,
    toppings: [...preset.config.toppings]
  };
  refreshWrapStudio();
  if (window.SmoothieMotion && window.SmoothieMotion.pulseStage) {
    window.SmoothieMotion.pulseStage(document.getElementById('wrap3DStage'));
  }
  notifyGuest(`Paket "${preset.title}" diterapkan ke builder!`);
}

function addPresetToBag(presetId) {
  const preset = SIGNATURE_PRESETS.find(p => p.id === presetId);
  if (!preset) return;

  const m = computeWrapMetrics(preset.config);
  const toppingsList = m.toppings.map(tId => wrapIngredients.toppings[tId]?.name).filter(Boolean);

  const item = {
    id: 'wrap_' + preset.id + '_' + Date.now(),
    title: `Chicken Salad Wrap — ${preset.title}`,
    desc: `${m.base.name} • ${m.greens.name} • ${m.protein.name} • ${m.dressing.name}`,
    toppings: toppingsList.length > 0 ? `Ekstra: ${toppingsList.join(', ')}` : 'Porsi Standar',
    category: 'wrap',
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

// Render Builder Controls
function renderControls() {
  renderRadioGroup('baseOptionsContainer', wrapIngredients.bases, customWrap.base, 'setWrapBase');
  renderRadioGroup('greensOptionsContainer', wrapIngredients.greens, customWrap.greens, 'setWrapGreens');
  renderRadioGroup('dressingOptionsContainer', wrapIngredients.dressings, customWrap.dressing, 'setWrapDressing');
  renderToppingsCheckboxes();
}

function renderRadioGroup(containerId, dataset, selectedKey, callbackFnName) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = Object.keys(dataset).map(key => {
    const item = dataset[key];
    const isSelected = key === selectedKey;
    const priceTag = item.price > 0 ? `+${formatRupiah(item.price)}` : 'Termasuk (Rp 0)';

    return `
      <div class="ingredient-card ${isSelected ? 'selected' : ''}" role="radio" tabindex="0" aria-checked="${isSelected}" onclick="${callbackFnName}('${key}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();${callbackFnName}('${key}');}">
        <div class="ingredient-info">
          <span class="ingredient-name">${item.name}</span>
          <span class="ingredient-desc">${item.desc}</span>
        </div>
        <span class="ingredient-price">${priceTag}</span>
      </div>
    `;
  }).join('');
}

function renderToppingsCheckboxes() {
  const container = document.getElementById('toppingsOptionsContainer');
  if (!container) return;

  container.innerHTML = Object.keys(wrapIngredients.toppings).map(key => {
    const item = wrapIngredients.toppings[key];
    const isChecked = customWrap.toppings.includes(key);

    return `
      <div class="ingredient-card ${isChecked ? 'selected' : ''}" role="checkbox" tabindex="0" aria-checked="${isChecked}" onclick="toggleWrapTopping('${key}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleWrapTopping('${key}');}">
        <div class="ingredient-info">
          <span class="ingredient-name">${item.name}</span>
          <span class="ingredient-desc">${item.desc}</span>
        </div>
        <span class="ingredient-price">+${formatRupiah(item.price)}</span>
      </div>
    `;
  }).join('');
}

// Handlers for Custom Wrap Updates
function pickRandom(obj) {
  const keys = Object.keys(obj);
  return keys[Math.floor(Math.random() * keys.length)];
}

function refreshWrapStudio() {
  renderSignaturePresets();
  renderControls();
  renderStage();
  updateNutrition();
}

function surpriseMeWrap() {
  activePresetId = null;
  customWrap.base = pickRandom(wrapIngredients.bases);
  customWrap.greens = pickRandom(wrapIngredients.greens);
  customWrap.dressing = pickRandom(wrapIngredients.dressings);
  customWrap.toppings = Object.keys(wrapIngredients.toppings).filter(k => {
    if (k === 'extra-dressing' && customWrap.dressing === 'no-sauce') return false;
    return Math.random() < 0.4;
  });
  refreshWrapStudio();
}

function healthiestWrap() {
  activePresetId = 'high-protein-extra';
  customWrap.base = 'whole-wheat';
  customWrap.greens = 'duo-lettuce';
  customWrap.dressing = 'no-sauce';
  customWrap.toppings = ['extra-chicken', 'extra-greens'];
  refreshWrapStudio();
  notifyGuest('Racikan tinggi protein & tinggi serat diterapkan!');
}

function setWrapBase(key) {
  activePresetId = null;
  customWrap.base = key;
  refreshWrapStudio();
}

function setWrapGreens(key) {
  activePresetId = null;
  customWrap.greens = key;
  refreshWrapStudio();
}

function setWrapDressing(key) {
  activePresetId = null;
  customWrap.dressing = key;
  if (key === 'no-sauce') {
    customWrap.toppings = customWrap.toppings.filter(t => t !== 'extra-dressing');
  }
  refreshWrapStudio();
}

function toggleWrapTopping(key) {
  activePresetId = null;
  const idx = customWrap.toppings.indexOf(key);
  if (idx > -1) {
    customWrap.toppings.splice(idx, 1);
  } else {
    if (key === 'extra-dressing' && customWrap.dressing === 'no-sauce') {
      customWrap.dressing = 'thousand-island';
      notifyGuest('Saus otomatis diubah ke Thousand Island untuk ekstra saus.');
    }
    customWrap.toppings.push(key);
  }
  refreshWrapStudio();
}

// 2. Render Graphic SVG Simulation Stage
function renderStage() {
  const stage = document.getElementById('wrap3DStage');
  if (!stage) return;

  const base = wrapIngredients.bases[customWrap.base] || wrapIngredients.bases['tortilla'];
  const greens = wrapIngredients.greens[customWrap.greens] || wrapIngredients.greens['romaine'];
  const dressing = wrapIngredients.dressings[customWrap.dressing] || wrapIngredients.dressings['thousand-island'];

  // Standard Savory Boneless Grilled Chicken (Included)
  const proteinSvg = `
    <g class="svg-pop-layer" id="proteinLayer">
      <g transform="rotate(-6, 140, 118)">
        <ellipse cx="140" cy="118" rx="42" ry="22" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>
        <path d="M 118 116 Q 140 106 162 116" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" fill="none"/>
        <line x1="126" y1="110" x2="134" y2="126" stroke="#5c2409" stroke-width="2" stroke-linecap="round"/>
        <line x1="140" y1="108" x2="148" y2="124" stroke="#5c2409" stroke-width="2" stroke-linecap="round"/>
        <line x1="154" y1="110" x2="161" y2="124" stroke="#5c2409" stroke-width="2" stroke-linecap="round"/>
      </g>
      <g transform="rotate(12, 118, 146)">
        <ellipse cx="118" cy="146" rx="38" ry="19" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>
        <line x1="106" y1="140" x2="114" y2="153" stroke="#5c2409" stroke-width="2" stroke-linecap="round"/>
        <line x1="120" y1="138" x2="128" y2="151" stroke="#5c2409" stroke-width="2" stroke-linecap="round"/>
      </g>
      <g transform="rotate(-15, 162, 150)">
        <ellipse cx="162" cy="150" rx="36" ry="18" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>
        <line x1="150" y1="143" x2="158" y2="156" stroke="#5c2409" stroke-width="2" stroke-linecap="round"/>
        <line x1="165" y1="142" x2="172" y2="155" stroke="#5c2409" stroke-width="2" stroke-linecap="round"/>
      </g>
    </g>
  `;

  // Whole-wheat grain speckles if whole-wheat base is selected
  const wheatSpecksSvg = customWrap.base === 'whole-wheat' ? `
    <g opacity="0.45" fill="#451a03">
      <circle cx="52" cy="112" r="1.4"/>
      <circle cx="72" cy="82" r="1.2"/>
      <circle cx="218" cy="96" r="1.4"/>
      <circle cx="228" cy="164" r="1.3"/>
      <circle cx="66" cy="182" r="1.5"/>
      <circle cx="192" cy="212" r="1.3"/>
      <circle cx="102" cy="216" r="1.2"/>
    </g>
  ` : '';

  // Dressing SVG Builder
  let dressingSvg = '';
  if (customWrap.dressing === 'roasted-sesame') {
    dressingSvg = `
      <g class="svg-pop-layer" id="dressingLayer">
        <path d="M 72 130 Q 108 92 140 126 T 208 144" fill="none" stroke="${dressing.color}" stroke-width="8.5" stroke-linecap="round" opacity="0.95" filter="url(#dropShadowSoft)"/>
        <path d="M 94 156 Q 130 176 166 138 T 198 164" fill="none" stroke="${dressing.color}" stroke-width="6.5" stroke-linecap="round" opacity="0.92"/>
        <ellipse cx="102" cy="115" rx="2" ry="1" fill="#78350f" transform="rotate(25, 102, 115)"/>
        <ellipse cx="132" cy="116" rx="2" ry="1" fill="#fffbeb" transform="rotate(-30, 132, 116)"/>
        <ellipse cx="156" cy="133" rx="2" ry="1" fill="#78350f" transform="rotate(15, 156, 133)"/>
        <ellipse cx="184" cy="146" rx="2" ry="1" fill="#fffbeb" transform="rotate(-40, 184, 146)"/>
        <ellipse cx="125" cy="162" rx="2" ry="1" fill="#78350f" transform="rotate(35, 125, 162)"/>
      </g>
    `;
  } else if (customWrap.dressing === 'thousand-island') {
    dressingSvg = `
      <g class="svg-pop-layer" id="dressingLayer">
        <path d="M 72 130 Q 108 92 140 126 T 208 144" fill="none" stroke="${dressing.color}" stroke-width="8.5" stroke-linecap="round" opacity="0.95" filter="url(#dropShadowSoft)"/>
        <path d="M 94 156 Q 130 176 166 138 T 198 164" fill="none" stroke="${dressing.color}" stroke-width="6.5" stroke-linecap="round" opacity="0.92"/>
        <path d="M 78 128 Q 108 96 138 124" fill="none" stroke="#ffedd5" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
        <circle cx="96" cy="117" r="1.3" fill="#dc2626"/>
        <circle cx="122" cy="112" r="1.3" fill="#15803d"/>
        <circle cx="154" cy="133" r="1.3" fill="#dc2626"/>
        <circle cx="182" cy="143" r="1.3" fill="#15803d"/>
        <circle cx="130" cy="160" r="1.3" fill="#dc2626"/>
      </g>
    `;
  }

  // Dynamic Extra Portion SVG Builder
  let toppingsSvg = '';
  if (customWrap.toppings && customWrap.toppings.length > 0) {
    customWrap.toppings.forEach(tId => {
      if (tId === 'extra-chicken') {
        toppingsSvg += `
          <g class="svg-pop-layer" id="extra-chicken-layer">
            <g transform="rotate(6, 140, 136)">
              <ellipse cx="140" cy="136" rx="36" ry="18" fill="#f59e0b" stroke="#78350f" stroke-width="1.5" filter="url(#dropShadowSoft)"/>
              <line x1="128" y1="128" x2="136" y2="142" stroke="#5c2409" stroke-width="2.2" stroke-linecap="round"/>
              <line x1="142" y1="126" x2="150" y2="140" stroke="#5c2409" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M 124 132 Q 140 125 156 132" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" fill="none"/>
            </g>
          </g>
        `;
      } else if (tId === 'extra-greens') {
        toppingsSvg += `
          <g class="svg-pop-layer" id="extra-greens-layer">
            <path d="M 60 115 Q 40 85 68 75 Q 95 90 85 125 Z" fill="#22c55e" stroke="#15803d" stroke-width="1.2" opacity="0.95"/>
            <path d="M 220 115 Q 240 85 212 75 Q 185 90 195 125 Z" fill="#22c55e" stroke="#15803d" stroke-width="1.2" opacity="0.95"/>
            <path d="M 68 75 Q 75 100 80 120" stroke="#86efac" stroke-width="1.5" stroke-linecap="round" fill="none"/>
            <path d="M 212 75 Q 205 100 200 120" stroke="#86efac" stroke-width="1.5" stroke-linecap="round" fill="none"/>
          </g>
        `;
      } else if (tId === 'extra-dressing' && dressing.color !== 'transparent') {
        toppingsSvg += `
          <g class="svg-pop-layer" id="extra-dressing-layer">
            <path d="M 85 142 Q 115 165 140 145 T 195 152" fill="none" stroke="${dressing.color}" stroke-width="7" stroke-linecap="round" opacity="0.95" filter="url(#dropShadowSoft)"/>
            <path d="M 88 140 Q 115 162 140 143" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.5"/>
          </g>
        `;
      }
    });
  }

  const stageLabel = `Pratinjau wrap: ${base.name}, ${greens.name}, Dada Ayam Panggang, ${dressing.name}`;
  stage.innerHTML = `
    <svg viewBox="0 0 280 280" role="img" aria-label="${stageLabel}" class="wrap-svg-graphic" style="width: 100%; height: 100%; filter: drop-shadow(0 16px 26px rgba(28,22,19,0.18));">
      <defs>
        <radialGradient id="wrapSkinGrad" cx="45%" cy="40%" r="65%">
          <stop offset="0%" stop-color="#fffbeb"/>
          <stop offset="45%" stop-color="${base.color}"/>
          <stop offset="100%" stop-color="${base.dark}"/>
        </radialGradient>
        <linearGradient id="greensGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#a7f3d0"/>
          <stop offset="40%" stop-color="${greens.color}"/>
          <stop offset="100%" stop-color="#064e3b"/>
        </linearGradient>
        <linearGradient id="ribsGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#6ee7b7"/>
          <stop offset="100%" stop-color="${greens.color}"/>
        </linearGradient>
        <filter id="dropShadowSoft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity="0.35"/>
        </filter>
      </defs>

      <!-- Wrap Tortilla Envelope -->
      <ellipse cx="140" cy="140" rx="122" ry="105" fill="url(#wrapSkinGrad)" stroke="${base.dark}" stroke-width="2"/>
      <ellipse cx="140" cy="140" rx="114" ry="98" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" stroke-dasharray="4 4"/>
      <path d="M 40 120 Q 60 145 90 148" fill="none" stroke="rgba(0,0,0,0.08)" stroke-width="1.5"/>
      <path d="M 240 125 Q 220 145 190 146" fill="none" stroke="rgba(0,0,0,0.08)" stroke-width="1.5"/>
      ${wheatSpecksSvg}

      <!-- Fresh Greens -->
      <g filter="url(#dropShadowSoft)">
        <path d="M 46 140 Q 88 54 140 54 Q 192 54 234 140 Q 192 218 140 218 Q 88 218 46 140 Z" fill="url(#greensGrad)" opacity="0.96"/>
        <path d="M 140 58 Q 140 138 140 214" stroke="url(#ribsGrad)" stroke-width="3" stroke-linecap="round" opacity="0.75" fill="none"/>
        <path d="M 140 95 Q 110 85 85 92" stroke="url(#ribsGrad)" stroke-width="2" stroke-linecap="round" opacity="0.6" fill="none"/>
        <path d="M 140 105 Q 170 95 195 102" stroke="url(#ribsGrad)" stroke-width="2" stroke-linecap="round" opacity="0.6" fill="none"/>
        <path d="M 140 160 Q 105 168 80 160" stroke="url(#ribsGrad)" stroke-width="2" stroke-linecap="round" opacity="0.6" fill="none"/>
        <path d="M 140 170 Q 175 178 200 170" stroke="url(#ribsGrad)" stroke-width="2" stroke-linecap="round" opacity="0.6" fill="none"/>
      </g>

      ${proteinSvg}
      ${dressingSvg}
      ${toppingsSvg}
    </svg>
  `;
}

// 3. Nutrition, Chips, Allergens & Price Updates
function updateNutrition() {
  const m = computeWrapMetrics(customWrap);

  // Render Selected Ingredient Chips
  const chipsRow = document.getElementById('selectedChipsRow');
  if (chipsRow) {
    const chips = [
      `🌯 ${m.base.shortName}`,
      `🥬 ${m.greens.shortName}`,
      `🍗 ${m.protein.shortName}`,
      `🥣 ${m.dressing.shortName}`
    ];
    m.toppings.forEach(tId => {
      const t = wrapIngredients.toppings[tId];
      if (t) chips.push(`✨ ${t.shortName}`);
    });
    chipsRow.innerHTML = chips.map(c => `<span class="preview-chip">${c}</span>`).join('');
  }

  // Render Dynamic Active Allergen Warnings
  const allergensRow = document.getElementById('activeAllergensRow');
  if (allergensRow) {
    const pills = m.allergens.map(a => `<span class="allergen-pill ${a.tone}">${a.label}</span>`);
    if (customWrap.dressing === 'no-sauce') {
      pills.push('<span class="allergen-pill safe">✅ Bebas Alergen Saus</span>');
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
    const calsPct = Math.min(100, Math.max(12, Math.round((m.cals / 600) * 100)));
    calsBar.style.width = `${calsPct}%`;
  }
  if (protBar) {
    const protPct = Math.min(100, Math.max(12, Math.round((m.prot / 55) * 100)));
    protBar.style.width = `${protPct}%`;
  }
  if (fiberBar) {
    const fiberPct = Math.min(100, Math.max(12, Math.round((m.fiber / 10) * 100)));
    fiberBar.style.width = `${fiberPct}%`;
  }
}

// 4. Add Custom Wrap to Bag
function addCustomWrapToBag() {
  const m = computeWrapMetrics(customWrap);
  const toppingsList = m.toppings.map(tId => wrapIngredients.toppings[tId]?.name).filter(Boolean);

  const presetMatch = activePresetId ? SIGNATURE_PRESETS.find(p => p.id === activePresetId) : null;
  const title = presetMatch ? `Chicken Salad Wrap — ${presetMatch.title}` : 'Custom Chicken Salad Wrap';

  const item = {
    id: 'wrap_' + Date.now(),
    title: title,
    desc: `${m.base.name} • ${m.greens.name} • ${m.protein.name} • ${m.dressing.name}`,
    toppings: toppingsList.length > 0 ? `Ekstra: ${toppingsList.join(', ')}` : 'Porsi Standar',
    category: 'wrap',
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
    notifyGuest(`Ditambahkan ke Keranjang: ${title} (${formatRupiah(m.price)})`);
  }
  openCartDrawer();
}

function renderComboBannerHtml(totals) {
  if (totals.discount > 0) {
    return `
      <div class="combo-savings-banner">
        <strong>🎉 Auto-Combo Aktif: Hemat ${formatRupiah(totals.discount)}!</strong>
        <span>${totals.promoBadges.join(' • ')}</span>
      </div>
    `;
  }
  if (totals.upsellHint) {
    return `<div class="combo-upsell-hint">${totals.upsellHint}</div>`;
  }
  return '';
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

function changeWrapQty(id, delta) {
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
        <i data-lucide="shopping-bag" style="width: 44px; height: 44px; color: var(--gold); opacity: 0.5; margin-bottom: 12px;"></i>
        <h4>Keranjang Pesanan Kosong</h4>
        <p style="font-size: 0.85rem; margin-top: 6px;">Rakit Chicken Salad Wrap atau gabungkan dengan menu Smoothie Bowl — keranjang otomatis tersinkron!</p>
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
      ${item.toppings ? `<div class="cart-item-desc" style="color: var(--gold); font-size: 0.72rem;">${item.toppings}</div>` : ''}
      <div class="cart-item-footer" style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
        <span class="cart-item-price">${formatRupiah(item.price)} <span style="font-size: 0.72rem; color: var(--text-muted); font-weight: normal;">(${formatRupiah(item.unitPrice)}/porsi)</span></span>
        <div style="display: flex; align-items: center; gap: 8px;">
          <div class="qty-stepper">
            <button type="button" class="qty-btn" onclick="changeWrapQty('${item.id}', -1)" title="Kurangi" aria-label="Kurangi jumlah">−</button>
            <span class="qty-val">${item.qty || 1}</span>
            <button type="button" class="qty-btn" onclick="changeWrapQty('${item.id}', 1)" title="Tambah" aria-label="Tambah jumlah">+</button>
          </div>
          <button type="button" class="btn-remove-item" onclick="removeFromBag('${item.id}')" title="Hapus menu" aria-label="Hapus menu">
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
// CHECKOUT, UNIQUE ORDER CODE & WHATSAPP INTEGRATION
// ========================================================
function generateUniqueOrderCode() {
  if (window.SmoothieStore && SmoothieStore.generateOrderCode) {
    return SmoothieStore.generateOrderCode('ST-WRAP');
  }
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const timePart = Date.now().toString(36).toUpperCase().slice(-2);
  let randPart = '';
  for (let i = 0; i < 2; i++) {
    randPart += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `#ST-WRAP-${timePart}${randPart}`;
}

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
          <button type="button" class="qty-btn" onclick="changeWrapQty('${it.id}', -1)" title="Kurangi porsi" aria-label="Kurangi porsi">−</button>
          <span class="qty-val">${it.qty || 1}</span>
          <button type="button" class="qty-btn" onclick="changeWrapQty('${it.id}', 1)" title="Tambah porsi" aria-label="Tambah porsi">+</button>
        </div>
      </div>
    `).join('');
  }
}

function openCheckoutModal() {
  orderBag = SmoothieStore.getCart();
  if (orderBag.length === 0) {
    addCustomWrapToBag();
  }
  closeCartDrawer();
  renderCheckoutMiniList();
  document.getElementById('checkoutModal')?.classList.add('open');
}

function closeCheckoutModal() {
  document.getElementById('checkoutModal')?.classList.remove('open');
}

function executeOrderPayment() {
  const customerName = document.getElementById('recipientNameInput')?.value?.trim();
  const deliveryLocation = document.getElementById('deliveryAddressInput')?.value?.trim();
  const notes = document.getElementById('orderNotesInput')?.value?.trim() || 'Jadwal & catatan dibahas di WhatsApp';

  if (!customerName) {
    alert('Silakan isi Nama Pemesan terlebih dahulu.');
    document.getElementById('recipientNameInput')?.focus();
    return;
  }

  if (!deliveryLocation) {
    alert('Silakan isi Alamat / Lokasi terlebih dahulu.');
    document.getElementById('deliveryAddressInput')?.focus();
    return;
  }

  orderBag = SmoothieStore.getCart();
  if (orderBag.length === 0) {
    alert('Keranjang pesanan masih kosong.');
    return;
  }

  const totals = SmoothieStore.calculateTotals(orderBag);
  const orderCode = generateUniqueOrderCode();
  const paymentLabel = 'Transfer (Detail & konfirmasi via WhatsApp)';

  const now = new Date();
  const datePart = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
  const timeStr = `${datePart}, ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  activeOrderRecord = {
    code: orderCode,
    time: timeStr,
    name: customerName,
    address: deliveryLocation,
    payment: paymentLabel,
    notes: notes,
    items: [...orderBag],
    total: totals.finalTotal,
    discount: totals.discount
  };

  // Build detailed itemized list with every selected tortilla, veggie, sauce & extra
  const detailedItemsLines = activeOrderRecord.items.map((it, idx) => {
    const qty = it.qty || 1;
    const descLine = it.desc ? `\n   • Isian: ${it.desc}` : '';
    const extraLine = it.toppings ? `\n   • ${it.toppings}` : '';
    return `${idx + 1}. ${qty}x ${it.title} — ${formatRupiah(it.price)}${descLine}${extraLine}`;
  }).join('\n');

  const promoLine = totals.discount > 0
    ? `\nPromo Combo: -${formatRupiah(totals.discount)} (${totals.promoBadges.join(', ')})`
    : '';

  const webhookItemsSummary = activeOrderRecord.items.map(it => {
    const details = [it.desc, it.toppings].filter(Boolean).join(' | ');
    return `${it.qty || 1}x ${it.title}${details ? ` (${details})` : ''}`;
  }).join('; ');

  // Auto-send order directly to Google Sheets Webhook & Local Order Manager
  const webhookPayload = {
    code: orderCode,
    time: timeStr,
    name: customerName,
    phone: '-',
    items: webhookItemsSummary,
    qty: totals.totalQty,
    total: totals.finalTotal,
    payment: paymentLabel,
    pay: paymentLabel,
    address: deliveryLocation,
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
    'Saya ingin memesan Chicken Salad Wrap:',
    '----------------------------',
    `Kode Pesanan: ${orderCode}`,
    `Nama Pemesan: ${customerName}`,
    `Alamat / Lokasi: ${deliveryLocation}`,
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

  // Open WhatsApp in new tab
  window.open(`https://wa.me/628118411410?text=${encodeURIComponent(plainWaText)}`, '_blank', 'noopener');
}

// 7. Order Confirmation Modal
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
    question: 'Berapa lama tahan?',
    answer: 'Chicken Salad Wrap paling nikmat disantap dalam 3–4 jam di suhu ruang. Kalau belum langsung dimakan, simpan di kulkas agar tetap segar hingga 12 jam.'
  },
  'bayar': {
    question: 'Cara bayar & atur waktu?',
    answer: 'Pembayaran dilakukan via Transfer setelah pesananmu dikirim ke WhatsApp. Waktu pengiriman atau pengambilan juga bebas kamu tentukan dan langsung kita atur bersama di WhatsApp!'
  },
  'porsi': {
    question: 'Porsinya seberapa besar?',
    answer: '1 porsi beratnya ±265g (tortilla 8 inci penuh dengan 100g dada ayam panggang dan 50g selada segar, dipotong dua). Pas dan mengenyangkan untuk makan siang atau camilan sehat!'
  },
  'tanpa-saus': {
    question: 'Bisa tanpa saus?',
    answer: 'Bisa! Di Langkah 03 (Pilihan Saus), pilih kartu "Tanpa Saus". Cocok buat kamu yang ingin lebih ringan atau menghindari alergen wijen, telur, dan susu. Bisa juga tulis "saus dipisah" di kolom catatan.'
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

  if (lower.includes('tahan') || lower.includes('basi') || lower.includes('simpan') || lower.includes('kulkas')) {
    reply = CONCIERGE_FAQS['tahan'].answer;
  } else if (lower.includes('bayar') || lower.includes('transfer') || lower.includes('rekening') || lower.includes('waktu') || lower.includes('jam') || lower.includes('jadwal') || lower.includes('kirim')) {
    reply = CONCIERGE_FAQS['bayar'].answer;
  } else if (lower.includes('porsi') || lower.includes('besar') || lower.includes('ukuran') || lower.includes('berat')) {
    reply = CONCIERGE_FAQS['porsi'].answer;
  } else if (lower.includes('tanpa saus') || lower.includes('no sauce') || lower.includes('pisah') || lower.includes('alerg')) {
    reply = CONCIERGE_FAQS['tanpa-saus'].answer;
  } else if (lower.includes('harga') || lower.includes('price') || lower.includes('berapa')) {
    reply = 'Chicken Salad Wrap mulai Rp 20.000 (Original Tortilla + Romaine + 100g dada ayam + Thousand Island). Whole Wheat +Rp 2.000, Roasted Sesame +Rp 1.000, Ekstra Ayam +50g +Rp 5.000.';
  } else {
    reply = `Pertanyaanmu bisa langsung dibantu tim Smoothie Therapy lewat WhatsApp ya: <br><a href="https://wa.me/628118411410?text=${encodeURIComponent('Halo Smoothie Therapy, saya mau tanya: ' + text)}" target="_blank" rel="noopener" style="color: var(--emerald); font-weight: 700; text-decoration: underline;">💬 Lanjut ke WhatsApp →</a>`;
  }

  appendConciergeReply(text, reply);
}

// Guest Notification Toast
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
