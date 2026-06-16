const products = [
  { id: 1, name: '双人双层帐篷', category: '帐篷天幕', price: 599, icon: '⛺' },
  { id: 2, name: '自动充气睡垫', category: '睡眠装备', price: 259, icon: '🛏️' },
  { id: 3, name: '户外便携炉头', category: '户外烹饪', price: 129, icon: '🔥' },
  { id: 4, name: '羽绒睡袋 -5℃', category: '睡眠装备', price: 459, icon: '🛌' },
  { id: 5, name: '折叠桌椅套装', category: '户外家具', price: 389, icon: '🪑' },
  { id: 6, name: '户外头灯 LED', category: '照明工具', price: 89, icon: '🔦' },
  { id: 7, name: '天幕遮阳棚', category: '帐篷天幕', price: 329, icon: '🏕️' },
  { id: 8, name: '便携燃气罐 230g', category: '户外烹饪', price: 35, icon: '🥫' },
  { id: 9, name: '登山背包 60L', category: '背包配件', price: 299, icon: '🎒' },
  { id: 10, name: '便携煮锅套装', category: '户外烹饪', price: 169, icon: '🍳' },
  { id: 11, name: '野餐垫防水加厚', category: '户外家具', price: 79, icon: '🧺' },
  { id: 12, name: '露营灯可充电', category: '照明工具', price: 119, icon: '💡' },
  { id: 13, name: '单人超轻帐篷', category: '帐篷天幕', price: 799, icon: '🎪' },
  { id: 14, name: '防潮蛋槽垫', category: '睡眠装备', price: 69, icon: '🟫' },
  { id: 15, name: '户外餐具套装', category: '户外烹饪', price: 59, icon: '🥢' },
  { id: 16, name: '便携折叠水桶', category: '背包配件', price: 45, icon: '🪣' },
  { id: 17, name: '营地氛围灯串', category: '照明工具', price: 49, icon: '✨' },
  { id: 18, name: '吊椅秋千', category: '户外家具', price: 159, icon: '🎋' },
];

const categories = [
  { id: 'all', name: '全部分类' },
  { id: '帐篷天幕', name: '帐篷天幕' },
  { id: '睡眠装备', name: '睡眠装备' },
  { id: '户外烹饪', name: '户外烹饪' },
  { id: '户外家具', name: '户外家具' },
  { id: '照明工具', name: '照明工具' },
  { id: '背包配件', name: '背包配件' },
];

let currentCategory = 'all';
let minPrice = null;
let maxPrice = null;
let currentSort = 'default';
let cart = [];

const productsGrid = document.getElementById('productsGrid');
const categoryList = document.getElementById('categoryList');
const productsCount = document.getElementById('productsCount');
const sortSelect = document.getElementById('sortSelect');
const minPriceInput = document.getElementById('minPrice');
const maxPriceInput = document.getElementById('maxPrice');
const applyPriceBtn = document.getElementById('applyPriceBtn');
const cartToggleBtn = document.getElementById('cartToggleBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const toast = document.getElementById('toast');

function renderCategories() {
  categoryList.innerHTML = categories.map(cat => {
    const count = cat.id === 'all' 
      ? products.length 
      : products.filter(p => p.category === cat.id).length;
    const isActive = currentCategory === cat.id ? 'active' : '';
    return `
      <div class="category-item ${isActive}" data-category="${cat.id}">
        <span>${cat.name}</span>
        <span class="category-count">${count}</span>
      </div>
    `;
  }).join('');

  categoryList.querySelectorAll('.category-item').forEach(item => {
    item.addEventListener('click', () => {
      currentCategory = item.dataset.category;
      renderCategories();
      renderProducts();
    });
  });
}

function filterProducts() {
  let filtered = [...products];

  if (currentCategory !== 'all') {
    filtered = filtered.filter(p => p.category === currentCategory);
  }

  if (minPrice !== null) {
    filtered = filtered.filter(p => p.price >= minPrice);
  }

  if (maxPrice !== null) {
    filtered = filtered.filter(p => p.price <= maxPrice);
  }

  return filtered;
}

function sortProducts(productsList) {
  const sorted = [...productsList];
  switch (currentSort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
      break;
    default:
      sorted.sort((a, b) => a.id - b.id);
  }
  return sorted;
}

function renderProducts() {
  const filtered = filterProducts();
  const sorted = sortProducts(filtered);

  productsCount.textContent = `${sorted.length} 件商品`;

  if (sorted.length === 0) {
    productsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: #999;">
        <div style="font-size: 48px; margin-bottom: 12px;">🔍</div>
        <p>没有找到符合条件的商品</p>
        <p style="font-size: 13px; color: #bbb;">试试调整筛选条件吧</p>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = sorted.map(product => `
    <div class="product-card">
      <div class="product-image">${product.icon}</div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price">${product.price.toFixed(2)}</div>
        <button class="add-to-cart-btn" data-id="${product.id}">
          加入购物车
        </button>
      </div>
    </div>
  `).join('');

  productsGrid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const productId = parseInt(btn.dataset.id);
      addToCart(productId);
    });
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
  showToast('已加入购物车', 'success');

  const btn = document.querySelector(`.add-to-cart-btn[data-id="${productId}"]`);
  if (btn) {
    const originalText = btn.textContent;
    btn.textContent = '✓ 已添加';
    btn.style.background = '#43a047';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
    }, 800);
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  renderCart();
  showToast('已移除商品');
}

function updateQuantity(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  renderCart();
}

function calculateTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getTotalCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function renderCart() {
  const totalCount = getTotalCount();
  cartCount.textContent = totalCount;

  if (cart.length === 0) {
    cartEmpty.style.display = 'block';
    cartFooter.style.display = 'none';
    cartItems.innerHTML = `
      <div class="cart-empty" id="cartEmpty">
        <div class="cart-empty-icon">🛒</div>
        <p>购物车还是空的</p>
        <p class="cart-empty-hint">去挑选一些装备吧！</p>
      </div>
    `;
    return;
  }

  cartEmpty.style.display = 'none';
  cartFooter.style.display = 'block';

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">${item.icon}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">¥${item.price.toFixed(2)}</div>
        <div class="cart-item-controls">
          <button class="quantity-btn" data-action="decrease" data-id="${item.id}">−</button>
          <span class="quantity-value">${item.quantity}</span>
          <button class="quantity-btn" data-action="increase" data-id="${item.id}">+</button>
          <button class="remove-item-btn" data-id="${item.id}">删除</button>
        </div>
      </div>
    </div>
  `).join('');

  cartTotal.textContent = `¥${calculateTotal().toFixed(2)}`;

  cartItems.querySelectorAll('.quantity-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const productId = parseInt(btn.dataset.id);
      const action = btn.dataset.action;
      updateQuantity(productId, action === 'increase' ? 1 : -1);
    });
  });

  cartItems.querySelectorAll('.remove-item-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const productId = parseInt(btn.dataset.id);
      removeFromCart(productId);
    });
  });
}

function toggleCart(open) {
  if (open) {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  } else {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function showToast(message, type = '') {
  toast.textContent = message;
  toast.className = 'toast show ' + type;
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}

function init() {
  renderCategories();
  renderProducts();
  renderCart();

  sortSelect.addEventListener('change', () => {
    currentSort = sortSelect.value;
    renderProducts();
  });

  applyPriceBtn.addEventListener('click', () => {
    const minVal = minPriceInput.value.trim();
    const maxVal = maxPriceInput.value.trim();
    minPrice = minVal ? parseFloat(minVal) : null;
    maxPrice = maxVal ? parseFloat(maxVal) : null;
    renderProducts();
  });

  minPriceInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') applyPriceBtn.click();
  });
  maxPriceInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') applyPriceBtn.click();
  });

  cartToggleBtn.addEventListener('click', () => toggleCart(true));
  cartCloseBtn.addEventListener('click', () => toggleCart(false));
  cartOverlay.addEventListener('click', () => toggleCart(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggleCart(false);
  });
}

init();
