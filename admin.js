const ADMIN_PASSWORD = 'Nikhil321';
const STORAGE_KEY = 'swadeshi-admin-state';
const CART_STORAGE_KEY = 'swadeshi-cart';
const FAVORITES_STORAGE_KEY = 'swadeshi-favorites';

const defaultMenuItems = [
  { id: 'mirchi-bajji', name: 'Hyderabadi mirchi bajji', desc: 'Green chillies, tangy tamarind stuffing, gram-flour batter', price: 149, veg: true, cat: 'starters', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80', rating: 4.8, calories: '320 kcal', prepTime: '15 min', badge: 'Crispy' },
  { id: 'chicken-65', name: 'Chicken 65', desc: 'Curry-leaf tempered, fiery red chilli marinade', price: 289, veg: false, cat: 'starters', image: 'https://images.unsplash.com/photo-1547592166-23ac8885c5d3?auto=format&fit=crop&w=900&q=80', rating: 4.7, calories: '410 kcal', prepTime: '20 min', badge: 'Spicy' },
  { id: 'dahi-kebab', name: 'Dahi ke kebab', desc: 'Hung curd, saffron, slow-fried till golden', price: 239, veg: true, cat: 'starters', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80', rating: 4.6, calories: '300 kcal', prepTime: '18 min', badge: 'House favourite' },
  { id: 'boti-kebab', name: 'Boti kebab', desc: 'Charcoal-smoked mutton, raw-papaya tenderised', price: 349, veg: false, cat: 'starters', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80', rating: 4.9, calories: '470 kcal', prepTime: '25 min', badge: 'Signature' },
  { id: 'kachumber', name: 'Kachumber', desc: 'Cucumber, tomato, onion, lime, roasted cumin', price: 99, veg: true, cat: 'salads', image: 'https://images.unsplash.com/photo-1547592166-23ac8885c5d3?auto=format&fit=crop&w=900&q=80', rating: 4.3, calories: '160 kcal', prepTime: '10 min', badge: 'Fresh' },
  { id: 'anar-chaat', name: 'Anar chaat', desc: 'Pomegranate, mint, chaat masala, crisp sev', price: 129, veg: true, cat: 'salads', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80', rating: 4.4, calories: '180 kcal', prepTime: '12 min', badge: 'Crunchy' },
  { id: 'bagara-baingan', name: 'Bagara baingan', desc: 'Brinjal simmered in peanut-sesame gravy', price: 279, veg: true, cat: 'veg-main', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80', rating: 4.8, calories: '390 kcal', prepTime: '30 min', badge: 'Chef’s pick' },
  { id: 'dal-mehfil', name: 'Dal Mehfil', desc: 'Slow-simmered lentils, tempered in ghee', price: 219, veg: true, cat: 'veg-main', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80', rating: 4.5, calories: '340 kcal', prepTime: '26 min', badge: 'Comforting' },
  { id: 'paneer-lababdar', name: 'Paneer lababdar', desc: 'Cottage cheese in a velvety tomato-cashew gravy', price: 299, veg: true, cat: 'veg-main', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80', rating: 4.7, calories: '430 kcal', prepTime: '28 min', badge: 'Creamy' },
  { id: 'nihari', name: 'Nihari', desc: 'Overnight slow-cooked mutton shank, bone marrow', price: 449, veg: false, cat: 'nonveg-main', image: 'https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?auto=format&fit=crop&w=900&q=80', rating: 4.9, calories: '550 kcal', prepTime: '35 min', badge: 'Slow braised' },
  { id: 'chicken-chettinad', name: 'Chicken Chettinad', desc: 'Cracked pepper, curry leaf, fresh coconut', price: 329, veg: false, cat: 'nonveg-main', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80', rating: 4.8, calories: '470 kcal', prepTime: '24 min', badge: 'Peppery' },
  { id: 'mutton-rogan-josh', name: 'Mutton rogan josh', desc: 'Kashmiri chilli, yoghurt, slow braise', price: 389, veg: false, cat: 'nonveg-main', image: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80', rating: 4.9, calories: '520 kcal', prepTime: '32 min', badge: 'Royal' },
  { id: 'mutton-biryani', name: 'Hyderabadi dum biryani, mutton', desc: 'Sealed dough dum, saffron rice, fried onion', price: 399, veg: false, cat: 'biryani', image: 'https://images.unsplash.com/photo-1589302168068-964664d93fc0?auto=format&fit=crop&w=900&q=80', rating: 5, calories: '620 kcal', prepTime: '40 min', badge: 'Legendary' },
  { id: 'veg-biryani', name: 'Vegetable dum biryani', desc: 'Seasonal vegetables, kewra, slow dum', price: 279, veg: true, cat: 'biryani', image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=900&q=80', rating: 4.7, calories: '480 kcal', prepTime: '28 min', badge: 'Aroma' },
  { id: 'kacchi-chicken-biryani', name: 'Kacchi chicken biryani', desc: 'Marinated raw chicken layered and dum-sealed', price: 349, veg: false, cat: 'biryani', image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=900&q=80', rating: 4.8, calories: '590 kcal', prepTime: '38 min', badge: 'Festive' },
  { id: 'gobi-manchurian', name: 'Gobi Manchurian', desc: 'Crisp cauliflower, soy-chilli glaze', price: 229, veg: true, cat: 'chinese', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80', rating: 4.5, calories: '360 kcal', prepTime: '20 min', badge: 'Crunchy' },
  { id: 'chilli-chicken', name: 'Chilli chicken', desc: 'Wok-tossed, capsicum, dark soy', price: 279, veg: false, cat: 'chinese', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80', rating: 4.7, calories: '420 kcal', prepTime: '22 min', badge: 'Fiery' },
  { id: 'veg-fried-rice', name: 'Veg fried rice', desc: 'Wok-hei rice, spring onion, garlic', price: 199, veg: true, cat: 'chinese', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80', rating: 4.4, calories: '340 kcal', prepTime: '18 min', badge: 'Quick' },
  { id: 'tandoori-paneer-pizza', name: 'Tandoori paneer pizza', desc: 'Smoky paneer tikka, onion, mint drizzle', price: 329, veg: true, cat: 'fastfood', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80', rating: 4.6, calories: '460 kcal', prepTime: '16 min', badge: 'Street style' },
  { id: 'seekh-burger', name: 'Mehfil seekh burger', desc: 'Spiced mutton seekh patty, mint mayo', price: 259, veg: false, cat: 'fastfood', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80', rating: 4.8, calories: '500 kcal', prepTime: '14 min', badge: 'Bold' },
  { id: 'grilled-sandwich', name: 'Bombay grilled sandwich', desc: 'Chutney, potato, cheese, buttered and pressed', price: 179, veg: true, cat: 'fastfood', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80', rating: 4.3, calories: '340 kcal', prepTime: '12 min', badge: 'Classic' },
  { id: 'peri-peri-fries', name: 'Peri peri fries', desc: 'Hand-cut, tossed in peri peri spice', price: 149, veg: true, cat: 'fastfood', image: 'https://images.unsplash.com/photo-1576107232684-2f9a2f2d6f0d?auto=format&fit=crop&w=900&q=80', rating: 4.4, calories: '290 kcal', prepTime: '10 min', badge: 'Crisp' },
  { id: 'sugarcane-juice', name: 'Fresh sugarcane juice', desc: 'Pressed to order, hint of ginger', price: 89, veg: true, cat: 'drinks', image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80', rating: 4.5, calories: '120 kcal', prepTime: '5 min', badge: 'Refreshing' },
  { id: 'masala-soda', name: 'Masala soda', desc: 'Lime, black salt, roasted cumin, soda', price: 79, veg: true, cat: 'drinks', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80', rating: 4.2, calories: '110 kcal', prepTime: '5 min', badge: 'Chilled' },
  { id: 'rooh-afza', name: 'Rooh Afza cooler', desc: 'Rose syrup, milk, crushed ice', price: 149, veg: true, cat: 'drinks', image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=900&q=80', rating: 4.6, calories: '190 kcal', prepTime: '8 min', badge: 'Rosey' },
  { id: 'irani-chai', name: 'Irani chai', desc: 'Slow-brewed, condensed milk, Osmania biscuit on the side', price: 69, veg: true, cat: 'drinks', image: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=900&q=80', rating: 4.8, calories: '140 kcal', prepTime: '6 min', badge: 'House tea' },
  { id: 'kulfi-falooda', name: 'Kulfi falooda', desc: 'Saffron kulfi, vermicelli, rose syrup, nuts', price: 169, veg: true, cat: 'desserts', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80', rating: 4.8, calories: '280 kcal', prepTime: '10 min', badge: 'Sweet' },
  { id: 'brownie', name: 'Warm chocolate brownie', desc: 'Dense, fudgy, served with vanilla scoop', price: 199, veg: true, cat: 'desserts', image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=900&q=80', rating: 4.7, calories: '330 kcal', prepTime: '12 min', badge: 'Warm' },
  { id: 'fruit-cake', name: 'Fruit cake slice', desc: 'Old-city bakery style, candied fruit', price: 149, veg: true, cat: 'desserts', image: 'https://images.unsplash.com/photo-1615735485684-5642d0f4d3f1?auto=format&fit=crop&w=900&q=80', rating: 4.4, calories: '260 kcal', prepTime: '9 min', badge: 'Bakery' },
  { id: 'gulab-jamun', name: 'Gulab jamun', desc: 'Double-fried, cardamom syrup, served warm', price: 129, veg: true, cat: 'desserts', image: 'https://images.unsplash.com/photo-1621303837174-89787a7d7f1a?auto=format&fit=crop&w=900&q=80', rating: 4.9, calories: '240 kcal', prepTime: '8 min', badge: 'Classic' }
];

function slugify(value) {
  return String(value).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function readJson(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    return fallback;
  }
}

const defaultState = {
  brandName: 'Swadeshi',
  heroEyebrow: 'Dum kitchen · Hyderabad',
  heroTitle: 'Swadeshi',
  heroSubtitle: 'Sealed in spice, broken in ceremony',
  menuEyebrow: 'The menu',
  menuTitle: "What's cooking tonight",
  reviewsHeading: 'Around the table',
  sealHint: 'Tap the seal · view the menu',
  footerNote: '© 2026 Swadeshi Dum Kitchen · Hyderabad · Privacy policy',
  aboutTitle: 'A gathering, not just a meal',
  aboutTextOne: 'Swadeshi began as a single dum handi shared between two families on a Ramzan evening in the old city. The seal is broken at the table, on purpose — a small ceremony that turns a plate of biryani into an occasion.',
  aboutTextTwo: 'Today we cook the same way: slow fires, hand-ground spice, and a kitchen that never rushes the dum.',
  contactPhone: '+91 98765 43210',
  contactEmail: 'hello@mehfilhyderabad.in',
  contactWhatsApp: 'https://wa.me/919876543210',
  contactAddress: 'Road No. 5, Banjara Hills, Hyderabad, Telangana 500034',
  review1Text: '"The biryani seal cracked open at our table and the whole room turned to look. Worth the theatre alone — the meat was falling off the bone."',
  review1Author: '— Ayesha, Banjara Hills',
  review2Text: '"Nihari here reminds me of my grandmother\'s kitchen. Rich, unhurried, exactly as it should be."',
  review2Author: '— Rohit, Secunderabad',
  review3Text: '"Took the family for Sunday lunch, stayed for three hours. The Irani chai at the end sealed it."',
  review3Author: '— Fatima, Tolichowki',
  heroImages: [
    'https://images.unsplash.com/photo-1547592166-23ac8885c5d3?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80'
  ],
  colors: { maroonDeep: '#2B0A0F', maroonMid: '#3D0F16', gold: '#C9962C', goldSoft: '#E7C77E', ivory: '#F4ECDA' },
  fonts: { bodyFont: "'Poppins', sans-serif", displayFont: "'Marcellus', serif" },
  ctaLabel: 'Tap the seal · view the menu',
  waLabel: 'Order on WhatsApp',
  themeMode: 'dark',
  showCart: true,
  showReserve: true,
  showFavorites: true,
  categories: ['starters', 'salads', 'veg-main', 'nonveg-main', 'biryani', 'chinese', 'fastfood', 'drinks', 'desserts'],
  sections: [
    { id: 'home', label: 'Home', enabled: true },
    { id: 'menu', label: 'Menu', enabled: true },
    { id: 'reviews', label: 'Reviews', enabled: true },
    { id: 'about', label: 'About', enabled: true },
    { id: 'contact', label: 'Contact', enabled: true }
  ],
  features: [
    { label: 'Chef’s signatures', description: 'Slow-cooked classics with house spice.' },
    { label: 'Live tasting', description: 'Freshly plated for every evening seat.' }
  ],
  menuItems: defaultMenuItems
};

function normalizeItem(item, index) {
  return {
    id: item.id || slugify(item.name || `dish-${index + 1}`),
    name: item.name || 'New dish',
    desc: item.desc || 'Add a delicious description',
    price: Number(item.price || 0),
    veg: item.veg !== undefined ? item.veg : true,
    cat: item.cat || 'starters',
    image: item.image || defaultState.heroImages[0],
    rating: Number(item.rating || 4.5),
    calories: item.calories || '320 kcal',
    prepTime: item.prepTime || '20 min',
    badge: item.badge || (item.veg ? 'Vegetarian' : 'Signature'),
    featured: Boolean(item.featured)
  };
}

function normalizeState(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  return {
    ...defaultState,
    ...source,
    colors: { ...defaultState.colors, ...(source.colors || {}) },
    fonts: { ...defaultState.fonts, ...(source.fonts || {}) },
    sections: Array.isArray(source.sections) && source.sections.length ? source.sections : defaultState.sections,
    features: Array.isArray(source.features) && source.features.length ? source.features : defaultState.features,
    categories: Array.isArray(source.categories) && source.categories.length ? source.categories : defaultState.categories,
    heroImages: Array.isArray(source.heroImages) && source.heroImages.length ? source.heroImages : defaultState.heroImages,
    menuItems: Array.isArray(source.menuItems) && source.menuItems.length ? source.menuItems.map(normalizeItem) : defaultState.menuItems.map(normalizeItem)
  };
}

let state = normalizeState(readJson(STORAGE_KEY, defaultState));
let favorites = readJson(FAVORITES_STORAGE_KEY, []);
let cart = readJson(CART_STORAGE_KEY, []);
let isAdmin = false;
let activeCat = 'all';
let currentFilter = 'all';
let query = '';

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  window.swadeshiAdminState = state;
  applyStateToPage();
}

function saveFavorites() {
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
}

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function applyStateToPage() {
  const root = document.documentElement;
  document.body.classList.toggle('light-theme', state.themeMode === 'light');
  document.body.classList.toggle('dark-theme', state.themeMode !== 'light');
  document.getElementById('siteBrandName').textContent = state.brandName;
  document.getElementById('heroEyebrow').textContent = state.heroEyebrow;
  document.getElementById('heroTitle').textContent = state.heroTitle;
  document.getElementById('heroSubtitle').textContent = state.heroSubtitle;
  document.getElementById('menuEyebrow').textContent = state.menuEyebrow;
  document.getElementById('menuTitle').textContent = state.menuTitle;
  document.getElementById('reviewsHeading').textContent = state.reviewsHeading;
  document.getElementById('sealHint').textContent = state.sealHint;
  document.getElementById('aboutTitle').textContent = state.aboutTitle;
  document.getElementById('aboutTextOne').textContent = state.aboutTextOne;
  document.getElementById('aboutTextTwo').textContent = state.aboutTextTwo;
  document.getElementById('contactPhone').textContent = state.contactPhone;
  document.getElementById('contactPhone').href = `tel:${state.contactPhone}`;
  document.getElementById('contactEmail').textContent = state.contactEmail;
  document.getElementById('contactEmail').href = `mailto:${state.contactEmail}`;
  document.getElementById('contactWhatsApp').textContent = state.contactWhatsApp.includes('wa.me') ? 'Order on WhatsApp' : state.contactWhatsApp;
  document.getElementById('contactWhatsApp').href = state.contactWhatsApp;
  document.getElementById('contactAddress').textContent = state.contactAddress;
  document.getElementById('footerBrand').textContent = state.brandName;
  document.getElementById('footerNote').textContent = `© 2026 ${state.brandName} · Hyderabad · Privacy policy`;
  document.getElementById('waButtonLink').href = state.contactWhatsApp;
  document.getElementById('waButtonLink').setAttribute('aria-label', state.waLabel || 'Order on WhatsApp');
  document.getElementById('review1Text').textContent = state.review1Text;
  document.getElementById('review1Author').textContent = state.review1Author;
  document.getElementById('review2Text').textContent = state.review2Text;
  document.getElementById('review2Author').textContent = state.review2Author;
  document.getElementById('review3Text').textContent = state.review3Text;
  document.getElementById('review3Author').textContent = state.review3Author;
  if (document.getElementById('heroImage1')) document.getElementById('heroImage1').src = state.heroImages[0];
  if (document.getElementById('heroImage2')) document.getElementById('heroImage2').src = state.heroImages[1];
  if (document.getElementById('heroImage3')) document.getElementById('heroImage3').src = state.heroImages[2];
  if (document.getElementById('sealBtn')) document.getElementById('sealBtn').querySelector('svg').querySelector('text').textContent = state.brandName.slice(0, 1);
  root.style.setProperty('--maroon-deep', state.colors.maroonDeep);
  root.style.setProperty('--maroon-mid', state.colors.maroonMid);
  root.style.setProperty('--gold', state.colors.gold);
  root.style.setProperty('--gold-soft', state.colors.goldSoft);
  root.style.setProperty('--ivory', state.colors.ivory);
  root.style.setProperty('--body-font', state.fonts.bodyFont);
  root.style.setProperty('--display-font', state.fonts.displayFont);
  document.getElementById('siteBrandName').style.color = state.colors.gold;
  document.getElementById('heroTitle').style.color = state.colors.ivory;
  document.getElementById('heroSubtitle').style.color = state.colors.goldSoft;
  document.getElementById('menuTitle').style.color = state.colors.goldSoft;
  const themeBtn = document.getElementById('themeToggleBtn');
  const mobileThemeBtn = document.getElementById('mobileThemeToggleBtn');
  if (themeBtn) {
    themeBtn.textContent = state.themeMode === 'light' ? '🌙' : '☀️';
    themeBtn.setAttribute('title', state.themeMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
  }
  if (mobileThemeBtn) {
    mobileThemeBtn.textContent = state.themeMode === 'light' ? '🌙' : '☀️';
    mobileThemeBtn.setAttribute('title', state.themeMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
  }
  const favoritesBtn = document.getElementById('favoritesToggleBtn');
  const mobileFavoritesBtn = document.getElementById('mobileFavoritesToggleBtn');
  if (favoritesBtn) favoritesBtn.classList.toggle('active', currentFilter === 'favorites');
  if (mobileFavoritesBtn) mobileFavoritesBtn.classList.toggle('active', currentFilter === 'favorites');
  const cartBtn = document.getElementById('cartToggleBtn');
  const mobileCartBtn = document.getElementById('mobileCartToggleBtn');
  const reserveBtn = document.getElementById('reserveBtn');
  const mobileReserveBtn = document.getElementById('mobileReserveBtn');
  if (cartBtn) cartBtn.classList.toggle('hidden', !state.showCart);
  if (mobileCartBtn) mobileCartBtn.classList.toggle('hidden', !state.showCart);
  if (reserveBtn) reserveBtn.classList.toggle('hidden', !state.showReserve);
  if (mobileReserveBtn) mobileReserveBtn.classList.toggle('hidden', !state.showReserve);
  if (favoritesBtn) favoritesBtn.classList.toggle('hidden', !state.showFavorites);
  if (mobileFavoritesBtn) mobileFavoritesBtn.classList.toggle('hidden', !state.showFavorites);
  const featureStrip = document.getElementById('featureStrip');
  if (featureStrip) {
    featureStrip.innerHTML = (state.features || []).map(item => `
      <div class="feature-pill">
        <strong>${escapeHtml(item.label)}</strong>
        <span>${escapeHtml(item.description)}</span>
      </div>
    `).join('');
  }
  renderSectionOrder();
  renderMenu();
  renderCart();
  renderCartCount();
}

function renderTabs() {
  const categories = state.categories || [];
  const buttons = ['all', ...categories];
  const tabRow = document.getElementById('tabRow');
  if (!tabRow) return;
  tabRow.innerHTML = '';
  buttons.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `tab-btn${activeCat === cat ? ' active' : ''}`;
    btn.dataset.cat = cat;
    btn.textContent = cat === 'all' ? 'All' : cat.replace(/-/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase());
    btn.addEventListener('click', () => {
      activeCat = cat;
      renderTabs();
      renderMenu();
    });
    tabRow.appendChild(btn);
  });
}

function renderMenu() {
  const grid = document.getElementById('menuGrid');
  const noResults = document.getElementById('noResults');
  if (!grid || !noResults) return;
  const filtered = (state.menuItems || []).filter(item => {
    const categoryMatch = activeCat === 'all' || item.cat === activeCat;
    const filterMatch = currentFilter === 'all' || (currentFilter === 'veg' && item.veg) || (currentFilter === 'nonveg' && !item.veg) || (currentFilter === 'favorites' && favorites.includes(item.id));
    const searchMatch = item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
    return categoryMatch && filterMatch && searchMatch;
  });
  grid.innerHTML = filtered.map(item => `
    <article class="menu-card fade-up">
      <img src="${item.image}" alt="${escapeHtml(item.name)}" class="menu-card-image" />
      <div class="menu-card-body">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-2">
            <span class="${item.veg ? 'veg-badge' : 'nonveg-badge'} mt-1"><span></span></span>
            <span class="menu-badge">${escapeHtml(item.badge || 'Signature')}</span>
          </div>
          <button class="favorite-btn ${favorites.includes(item.id) ? 'active' : ''}" data-action="toggle-favorite" data-id="${item.id}" type="button" aria-label="Toggle favorite">${favorites.includes(item.id) ? '♥' : '♡'}</button>
        </div>
        <h3 class="font-medium text-sm mt-3">${escapeHtml(item.name)}</h3>
        <p class="text-xs mt-1" style="color:rgba(36,21,18,0.65)">${escapeHtml(item.desc)}</p>
        <div class="menu-meta">
          <span>⭐ ${Number(item.rating || 0).toFixed(1)}</span>
          <span>${escapeHtml(item.calories || '320 kcal')}</span>
          <span>${escapeHtml(item.prepTime || '20 min')}</span>
        </div>
        <div class="menu-card-footer">
          <div class="text-sm font-semibold">₹${Number(item.price || 0)}</div>
          <button class="menu-action-btn" data-action="add-cart" data-id="${item.id}" type="button">Add to cart</button>
        </div>
      </div>
    </article>
  `).join('');
  noResults.classList.toggle('hidden', filtered.length !== 0);
  observeFades();
}

function toggleFavorite(itemId) {
  if (favorites.includes(itemId)) {
    favorites = favorites.filter(id => id !== itemId);
  } else {
    favorites.push(itemId);
  }
  saveFavorites();
  renderMenu();
  renderCartCount();
}

function addToCart(itemId) {
  const existing = cart.find(entry => entry.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: itemId, qty: 1 });
  }
  saveCart();
  renderCart();
  renderCartCount();
}

function updateCart(itemId, delta) {
  const existing = cart.find(entry => entry.id === itemId);
  if (!existing) return;
  existing.qty += delta;
  if (existing.qty <= 0) {
    cart = cart.filter(entry => entry.id !== itemId);
  }
  saveCart();
  renderCart();
  renderCartCount();
}

function renderCartCount() {
  const cartCount = cart.reduce((total, entry) => total + entry.qty, 0);
  const badge = document.getElementById('cartCount');
  if (badge) badge.textContent = String(cartCount);
}

function renderCart() {
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  if (!cartItems || !cartTotal) return;
  const items = cart.map(entry => {
    const dish = (state.menuItems || []).find(item => item.id === entry.id);
    return dish ? { ...dish, qty: entry.qty } : null;
  }).filter(Boolean);
  if (!items.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is waiting for a favourite dish.</p>';
    cartTotal.textContent = '₹0';
    return;
  }
  cartItems.innerHTML = items.map(item => `
    <div class="cart-item">
      <div>
        <strong>${escapeHtml(item.name)}</strong>
        <p>${escapeHtml(item.desc)}</p>
      </div>
      <div class="cart-item-actions">
        <button data-action="decrease" data-id="${item.id}" type="button">−</button>
        <span>${item.qty}</span>
        <button data-action="increase" data-id="${item.id}" type="button">+</button>
      </div>
    </div>
  `).join('');
  cartTotal.textContent = `₹${items.reduce((total, item) => total + item.price * item.qty, 0)}`;
}

function openCart() {
  const panel = document.getElementById('cartPanel');
  const overlay = document.getElementById('cartOverlay');
  if (!panel || !overlay) return;
  panel.classList.add('open');
  overlay.classList.remove('hidden');
  panel.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  const panel = document.getElementById('cartPanel');
  const overlay = document.getElementById('cartOverlay');
  if (!panel || !overlay) return;
  panel.classList.remove('open');
  overlay.classList.add('hidden');
  panel.setAttribute('aria-hidden', 'true');
}

function renderSectionOrder() {
  const pageContent = document.getElementById('pageContent');
  if (!pageContent) return;
  const currentSections = Array.from(pageContent.children).filter(child => child.tagName === 'SECTION');
  const orderedSections = (state.sections || []).filter(section => section.enabled).map(section => document.getElementById(section.id)).filter(Boolean);
  const remainingSections = currentSections.filter(section => !orderedSections.includes(section));
  pageContent.innerHTML = '';
  orderedSections.forEach(section => pageContent.appendChild(section));
  remainingSections.forEach(section => pageContent.appendChild(section));
}

function observeFades() {
  const els = document.querySelectorAll('.fade-up:not(.in)');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => io.observe(el));
}

function openReservationModal() {
  const modal = document.getElementById('reservationModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  document.getElementById('reservationName')?.focus();
}

function closeReservationModal() {
  const modal = document.getElementById('reservationModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  document.getElementById('reservationForm')?.reset();
  document.getElementById('reservationMessage').textContent = '';
}

function addFeatureFromPrompt(prompt) {
  const normalized = prompt.toLowerCase();
  const label = normalized.includes('brunch') ? 'Brunch service' : normalized.includes('festival') ? 'Festival menu' : normalized.includes('event') ? 'Event catering' : 'New experience';
  const description = normalized.includes('family') ? 'Warm family-friendly service with quick seating.' : normalized.includes('night') ? 'Evening service with late-night specials.' : 'Freshly shaped around your audience and season.';
  state.features.unshift({ label, description });
  saveState();
}

function generateFromPrompt() {
  const prompt = document.getElementById('aiPromptInput').value.trim();
  if (!prompt) return;
  const keywords = prompt.toLowerCase();
  if (keywords.includes('content')) {
    state.heroSubtitle = `AI-crafted • ${prompt}`;
    state.aboutTextOne = `This update was generated from your request: ${prompt}`;
  }
  if (keywords.includes('image')) {
    state.heroImages = [
      `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80&sig=${Math.round(Math.random() * 1000)}`,
      `https://images.unsplash.com/photo-1547592166-23ac8885c5d3?auto=format&fit=crop&w=900&q=80&sig=${Math.round(Math.random() * 1000)}`,
      `https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80&sig=${Math.round(Math.random() * 1000)}`
    ];
  }
  if (keywords.includes('menu') || keywords.includes('dish')) {
    const title = prompt.split(/\s+/).slice(0, 3).join(' ');
    state.menuItems.unshift({
      id: slugify(`ai ${title}`),
      name: `${title.charAt(0).toUpperCase()}${title.slice(1)}`,
      desc: 'A freshly generated dish inspired by your prompt.',
      price: 189,
      veg: !keywords.includes('non-veg') && !keywords.includes('chicken') && !keywords.includes('meat'),
      cat: 'starters',
      image: state.heroImages[0],
      rating: 4.8,
      calories: '360 kcal',
      prepTime: '18 min',
      badge: 'AI pick'
    });
  }
  if (keywords.includes('feature') || keywords.includes('experience')) {
    addFeatureFromPrompt(prompt);
  }
  saveState();
  initializeForm();
  document.getElementById('aiPromptInput').value = '';
  alert('AI admin prompt applied.');
}

function initializeForm() {
  const setFieldValue = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.value = value;
  };

  const brandInput = document.getElementById('adminBrandInput');
  if (!brandInput) return;

  setFieldValue('adminBrandInput', state.brandName);
  setFieldValue('adminHeroEyebrowInput', state.heroEyebrow);
  setFieldValue('adminHeroTitleInput', state.heroTitle);
  setFieldValue('adminHeroSubtitleInput', state.heroSubtitle);
  setFieldValue('adminMenuTitleInput', state.menuTitle);
  setFieldValue('adminReviewsHeadingInput', state.reviewsHeading);
  setFieldValue('adminSealHintInput', state.sealHint);
  setFieldValue('adminFooterNoteInput', state.footerNote);
  setFieldValue('adminAboutTitleInput', state.aboutTitle);
  setFieldValue('adminAboutTextOneInput', state.aboutTextOne);
  setFieldValue('adminAboutTextTwoInput', state.aboutTextTwo);
  setFieldValue('adminPhoneInput', state.contactPhone);
  setFieldValue('adminEmailInput', state.contactEmail);
  setFieldValue('adminWhatsAppInput', state.contactWhatsApp);
  setFieldValue('adminAddressInput', state.contactAddress);
  setFieldValue('adminReview1TextInput', state.review1Text);
  setFieldValue('adminReview1AuthorInput', state.review1Author);
  setFieldValue('adminReview2TextInput', state.review2Text);
  setFieldValue('adminReview2AuthorInput', state.review2Author);
  setFieldValue('adminReview3TextInput', state.review3Text);
  setFieldValue('adminReview3AuthorInput', state.review3Author);
  setFieldValue('colorMaroonDeep', state.colors.maroonDeep);
  setFieldValue('colorMaroonMid', state.colors.maroonMid);
  setFieldValue('colorGold', state.colors.gold);
  setFieldValue('colorGoldSoft', state.colors.goldSoft);
  setFieldValue('colorIvory', state.colors.ivory);
  setFieldValue('bodyFontSelect', state.fonts.bodyFont);
  setFieldValue('displayFontSelect', state.fonts.displayFont);
  setFieldValue('adminCtaLabelInput', state.ctaLabel);
  setFieldValue('adminWaLabelInput', state.waLabel);
  setFieldValue('categoriesInput', state.categories.join(', '));
  setFieldValue('sectionsInput', (state.sections || []).map(section => `${section.id}:${section.label}:${section.enabled}`).join('\n'));
  setFieldValue('featuresInput', (state.features || []).map(feature => `${feature.label}|${feature.description}`).join('\n'));
  renderMenuEditors();
}

function renderMenuEditors() {
  const container = document.getElementById('menuItemsEditor');
  if (!container) return;
  container.innerHTML = '';
  state.menuItems.forEach((item, index) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'menu-item-editor';
    wrapper.innerHTML = `
      <div class="menu-item-editor-header">
        <strong>Item ${index + 1}</strong>
        <div class="editor-actions">
          <button data-action="up" data-index="${index}" class="admin-secondary-btn" type="button">↑</button>
          <button data-action="down" data-index="${index}" class="admin-secondary-btn" type="button">↓</button>
          <button data-action="remove" data-index="${index}" class="admin-secondary-btn" type="button">Delete</button>
        </div>
      </div>
      <div class="menu-item-editor-row">
        <label>Name<input data-field="name" data-index="${index}" value="${item.name}" /></label>
        <label>Category<select data-field="cat" data-index="${index}"><option value="starters" ${item.cat === 'starters' ? 'selected' : ''}>Starters</option><option value="salads" ${item.cat === 'salads' ? 'selected' : ''}>Salads</option><option value="veg-main" ${item.cat === 'veg-main' ? 'selected' : ''}>Veg Main</option><option value="nonveg-main" ${item.cat === 'nonveg-main' ? 'selected' : ''}>Nonveg Main</option><option value="biryani" ${item.cat === 'biryani' ? 'selected' : ''}>Biryani</option><option value="chinese" ${item.cat === 'chinese' ? 'selected' : ''}>Chinese</option><option value="fastfood" ${item.cat === 'fastfood' ? 'selected' : ''}>Fast Food</option><option value="drinks" ${item.cat === 'drinks' ? 'selected' : ''}>Drinks</option><option value="desserts" ${item.cat === 'desserts' ? 'selected' : ''}>Desserts</option></select></label>
        <label>Price<input data-field="price" data-index="${index}" type="number" value="${item.price}" /></label>
        <label>Veg<input data-field="veg" data-index="${index}" type="checkbox" ${item.veg ? 'checked' : ''} /></label>
      </div>
      <div class="menu-item-editor-row">
        <label>Image URL<input data-field="image" data-index="${index}" value="${item.image || ''}" /></label>
        <label>Badge<input data-field="badge" data-index="${index}" value="${item.badge || ''}" /></label>
        <label>Calories<input data-field="calories" data-index="${index}" value="${item.calories || ''}" /></label>
        <label>Prep<input data-field="prepTime" data-index="${index}" value="${item.prepTime || ''}" /></label>
      </div>
      <label>Description<textarea data-field="desc" data-index="${index}">${item.desc}</textarea></label>
    `;
    container.appendChild(wrapper);
  });
}

function bindFormEvents() {
  document.querySelectorAll('.admin-input, .admin-panel input, .admin-panel textarea, .admin-panel select').forEach(input => {
    input.addEventListener('input', handleFieldChange);
    input.addEventListener('change', handleFieldChange);
  });

  const menuItemsEditor = document.getElementById('menuItemsEditor');
  if (menuItemsEditor) {
    menuItemsEditor.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-action]');
      if (!button) return;
      const index = Number(button.dataset.index);
      if (button.dataset.action === 'remove') {
        state.menuItems.splice(index, 1);
        saveState();
        renderMenuEditors();
      } else if (button.dataset.action === 'up' && index > 0) {
        [state.menuItems[index - 1], state.menuItems[index]] = [state.menuItems[index], state.menuItems[index - 1]];
        saveState();
        renderMenuEditors();
      } else if (button.dataset.action === 'down' && index < state.menuItems.length - 1) {
        [state.menuItems[index], state.menuItems[index + 1]] = [state.menuItems[index + 1], state.menuItems[index]];
        saveState();
        renderMenuEditors();
      }
    });

    menuItemsEditor.addEventListener('input', (event) => {
      const target = event.target;
      const index = Number(target.dataset.index);
      const field = target.dataset.field;
      if (!Number.isInteger(index) || !field) return;
      const item = state.menuItems[index];
      if (!item) return;
      if (field === 'price') item[field] = Number(target.value || 0);
      else if (field === 'veg') item[field] = target.checked;
      else item[field] = target.value;
      saveState();
    });
  }

  const addItemBtn = document.getElementById('addMenuItemBtn');
  if (addItemBtn) {
    addItemBtn.addEventListener('click', () => {
      state.menuItems.push({ id: slugify(`new dish ${state.menuItems.length + 1}`), name: 'New dish', desc: 'Add description', price: 0, veg: true, cat: 'starters', image: state.heroImages[0], rating: 4.5, calories: '320 kcal', prepTime: '20 min', badge: 'New' });
      saveState();
      renderMenuEditors();
    });
  }

  const exportBtn = document.getElementById('exportJsonBtn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'swadeshi-admin.json';
      link.click();
      URL.revokeObjectURL(url);
    });
  }

  const importBtn = document.getElementById('importJsonBtn');
  const importInput = document.getElementById('importJsonInput');
  if (importBtn && importInput) {
    importBtn.addEventListener('click', () => importInput.click());
    importInput.addEventListener('change', (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          state = normalizeState(imported);
          saveState();
          initializeForm();
        } catch (error) {
          alert('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    });
  }

  document.getElementById('lockAdminBtn')?.addEventListener('click', openAuthModal);
  document.getElementById('closeAuthModal')?.addEventListener('click', closeAuthModal);
  document.getElementById('cancelAuthBtn')?.addEventListener('click', closeAuthModal);
  document.getElementById('submitAuthBtn')?.addEventListener('click', verifyPassword);
  document.getElementById('adminPasswordInput')?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') verifyPassword();
  });
  document.getElementById('logoutAdminBtn')?.addEventListener('click', logoutAdmin);

  document.getElementById('heroImage1Input')?.addEventListener('change', (event) => handleImageUpload(event, 0));
  document.getElementById('heroImage2Input')?.addEventListener('change', (event) => handleImageUpload(event, 1));
  document.getElementById('heroImage3Input')?.addEventListener('change', (event) => handleImageUpload(event, 2));
  document.getElementById('aiGenerateBtn')?.addEventListener('click', generateFromPrompt);
  document.getElementById('aiGenerateImageBtn')?.addEventListener('click', () => {
    document.getElementById('aiPromptInput').value = 'image hero fresh festival';
    generateFromPrompt();
  });
  document.getElementById('aiGenerateFeatureBtn')?.addEventListener('click', () => {
    document.getElementById('aiPromptInput').value = 'feature rooftop tasting';
    generateFromPrompt();
  });
}

function handleFieldChange(event) {
  const input = event.target;
  if (!input.id) return;
  if (input.id === 'adminBrandInput') state.brandName = input.value;
  else if (input.id === 'adminHeroEyebrowInput') state.heroEyebrow = input.value;
  else if (input.id === 'adminHeroTitleInput') state.heroTitle = input.value;
  else if (input.id === 'adminHeroSubtitleInput') state.heroSubtitle = input.value;
  else if (input.id === 'adminMenuTitleInput') state.menuTitle = input.value;
  else if (input.id === 'adminReviewsHeadingInput') state.reviewsHeading = input.value;
  else if (input.id === 'adminSealHintInput') state.sealHint = input.value;
  else if (input.id === 'adminFooterNoteInput') state.footerNote = input.value;
  else if (input.id === 'adminAboutTitleInput') state.aboutTitle = input.value;
  else if (input.id === 'adminAboutTextOneInput') state.aboutTextOne = input.value;
  else if (input.id === 'adminAboutTextTwoInput') state.aboutTextTwo = input.value;
  else if (input.id === 'adminPhoneInput') state.contactPhone = input.value;
  else if (input.id === 'adminEmailInput') state.contactEmail = input.value;
  else if (input.id === 'adminWhatsAppInput') state.contactWhatsApp = input.value;
  else if (input.id === 'adminAddressInput') state.contactAddress = input.value;
  else if (input.id === 'adminReview1TextInput') state.review1Text = input.value;
  else if (input.id === 'adminReview1AuthorInput') state.review1Author = input.value;
  else if (input.id === 'adminReview2TextInput') state.review2Text = input.value;
  else if (input.id === 'adminReview2AuthorInput') state.review2Author = input.value;
  else if (input.id === 'adminReview3TextInput') state.review3Text = input.value;
  else if (input.id === 'adminReview3AuthorInput') state.review3Author = input.value;
  else if (input.id === 'colorMaroonDeep') state.colors.maroonDeep = input.value;
  else if (input.id === 'colorMaroonMid') state.colors.maroonMid = input.value;
  else if (input.id === 'colorGold') state.colors.gold = input.value;
  else if (input.id === 'colorGoldSoft') state.colors.goldSoft = input.value;
  else if (input.id === 'colorIvory') state.colors.ivory = input.value;
  else if (input.id === 'bodyFontSelect') state.fonts.bodyFont = input.value;
  else if (input.id === 'displayFontSelect') state.fonts.displayFont = input.value;
  else if (input.id === 'adminCtaLabelInput') state.ctaLabel = input.value;
  else if (input.id === 'adminWaLabelInput') state.waLabel = input.value;
  else if (input.id === 'categoriesInput') state.categories = input.value.split(',').map(item => item.trim()).filter(Boolean);
  else if (input.id === 'sectionsInput') {
    state.sections = input.value.split(/\n+/).filter(Boolean).map(line => {
      const [id, label, enabled] = line.split(':');
      return { id, label: label || id, enabled: enabled !== 'false' };
    });
  } else if (input.id === 'featuresInput') {
    state.features = input.value.split(/\n+/).filter(Boolean).map(line => {
      const [label, description = ''] = line.split('|');
      return { label: label || 'Feature', description };
    });
  }
  saveState();
}

function handleImageUpload(event, index) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    state.heroImages[index] = reader.result;
    saveState();
  };
  reader.readAsDataURL(file);
}

function openAuthModal() {
  document.getElementById('adminAuthModal').classList.remove('hidden');
  document.getElementById('adminPasswordInput').focus();
}

function closeAuthModal() {
  document.getElementById('adminAuthModal').classList.add('hidden');
  document.getElementById('authError').textContent = '';
  document.getElementById('adminPasswordInput').value = '';
}

function verifyPassword() {
  const password = document.getElementById('adminPasswordInput').value;
  if (password === ADMIN_PASSWORD) {
    isAdmin = true;
    closeAuthModal();
    document.getElementById('adminPanel').classList.remove('hidden');
    document.getElementById('adminPanel').setAttribute('aria-hidden', 'false');
    initializeForm();
  } else {
    document.getElementById('authError').textContent = 'Incorrect Password';
  }
}

function logoutAdmin() {
  isAdmin = false;
  document.getElementById('adminPanel').classList.add('hidden');
  document.getElementById('adminPanel').setAttribute('aria-hidden', 'true');
}

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle?.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('flex');
  mobileMenu.classList.toggle('hidden');
  menuToggle.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => {
  mobileMenu.classList.add('hidden');
  mobileMenu.classList.remove('flex');
}));

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { threshold: 0.4 });
sections.forEach(section => sectionObserver.observe(section));

const sealBtn = document.getElementById('sealBtn');
sealBtn?.addEventListener('click', () => {
  sealBtn.classList.add('cracked');
  setTimeout(() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' }), 500);
});

document.getElementById('menuGrid')?.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  const itemId = button.dataset.id;
  if (action === 'toggle-favorite') toggleFavorite(itemId);
  if (action === 'add-cart') addToCart(itemId);
});

document.getElementById('cartItems')?.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const itemId = button.dataset.id;
  if (button.dataset.action === 'decrease') updateCart(itemId, -1);
  if (button.dataset.action === 'increase') updateCart(itemId, 1);
});

document.getElementById('cartToggleBtn')?.addEventListener('click', openCart);
document.getElementById('mobileCartToggleBtn')?.addEventListener('click', openCart);
document.getElementById('closeCartBtn')?.addEventListener('click', closeCart);
document.getElementById('cartOverlay')?.addEventListener('click', closeCart);

document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
  state.themeMode = state.themeMode === 'light' ? 'dark' : 'light';
  saveState();
});
document.getElementById('mobileThemeToggleBtn')?.addEventListener('click', () => {
  state.themeMode = state.themeMode === 'light' ? 'dark' : 'light';
  saveState();
});

document.getElementById('reserveBtn')?.addEventListener('click', openReservationModal);
document.getElementById('mobileReserveBtn')?.addEventListener('click', openReservationModal);
document.getElementById('closeReservationModal')?.addEventListener('click', closeReservationModal);
document.getElementById('cancelReservationBtn')?.addEventListener('click', closeReservationModal);
document.getElementById('reservationForm')?.addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('reservationMessage').textContent = 'Reservation request received. We will contact you shortly.';
  setTimeout(closeReservationModal, 1400);
});

document.getElementById('favoritesToggleBtn')?.addEventListener('click', () => {
  currentFilter = currentFilter === 'favorites' ? 'all' : 'favorites';
  renderMenu();
  applyStateToPage();
});
document.getElementById('mobileFavoritesToggleBtn')?.addEventListener('click', () => {
  currentFilter = currentFilter === 'favorites' ? 'all' : 'favorites';
  renderMenu();
  applyStateToPage();
});

document.getElementById('filterButtons')?.querySelectorAll('.filter-pill').forEach(button => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    document.querySelectorAll('#filterButtons .filter-pill').forEach(btn => btn.classList.toggle('active', btn === button));
    renderMenu();
  });
});

document.getElementById('searchInput')?.addEventListener('input', event => {
  query = event.target.value.toLowerCase();
  renderMenu();
});

window.renderMenu = renderMenu;
window.renderTabs = renderTabs;
window.swadeshiAdminState = state;

applyStateToPage();
renderTabs();
initializeForm();
bindFormEvents();
renderCart();
renderCartCount();
observeFades();
