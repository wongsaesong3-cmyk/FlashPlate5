const menuData = [
  { id: 1, name: "ข้าวกะเพราหมูกรอบ", category: "food", price: 65, emoji: "🍛" },
  { id: 2, name: "ข้าวผัดกุ้ง", category: "food", price: 70, emoji: "🍤" },
  { id: 3, name: "ก๋วยเตี๋ยวต้มยำ", category: "food", price: 55, emoji: "🍜" },
  { id: 4, name: "เบอร์เกอร์เนื้อชีส", category: "food", price: 89, emoji: "🍔" },
  { id: 5, name: "ชานมไข่มุก", category: "drink", price: 45, emoji: "🧋" },
  { id: 6, name: "อเมริกาโน่เย็น", category: "drink", price: 50, emoji: "☕" },
  { id: 7, name: "น้ำส้มคั้นสด", category: "drink", price: 40, emoji: "🍊" },
  { id: 8, name: "มัทฉะลาเต้", category: "drink", price: 60, emoji: "🍵" }
];

let cart = {};
let currentFilter = 'all';

function renderMenu() {
  const list = document.getElementById('menu-list');
  const filtered = currentFilter === 'all'
    ? menuData
    : menuData.filter(item => item.category === currentFilter);

  list.innerHTML = filtered.map(item => `
    <div class="card">
      <div class="card-emoji">${item.emoji}</div>
      <div class="card-body">
        <div class="card-title">${item.name}</div>
        <div class="card-price">฿${item.price}</div>
        <button class="add-btn" onclick="addToCart(${item.id})">+ เพิ่มลงตะกร้า</button>
      </div>
    </div>
  `).join('');
}

function filterMenu(category, btn) {
  currentFilter = category;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu();
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  updateCartUI();
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id] += delta;
  if (cart[id] <= 0) delete cart[id];
  updateCartUI();
  renderCartItems();
}

function updateCartUI() {
  let count = 0;
  let total = 0;

  for (const [id, qty] of Object.entries(cart)) {
    const item = menuData.find(m => m.id == id);
    count += qty;
    total += item.price * qty;
  }

  const bar = document.getElementById('cart-bar');
  if (count > 0) {
    bar.classList.remove('hidden');
    document.getElementById('cart-count').textContent = `${count} รายการ`;
    document.getElementById('cart-total').textContent = `฿${total}`;
    document.getElementById('modal-total').textContent = `฿${total}`;
  } else {
    bar.classList.add('hidden');
    closeCartModal();
  }
}

function renderCartItems() {
  const container = document.getElementById('cart-items');
  const entries = Object.entries(cart);

  if (entries.length === 0) {
    container.innerHTML = '<p style="text-align:center;color:#888;padding:20px;">ไม่มีสินค้าในตะกร้า</p>';
    return;
  }

  container.innerHTML = entries.map(([id, qty]) => {
    const item = menuData.find(m => m.id == id);
    return `
      <div class="cart-item">
        <div>
          <strong>${item.emoji} ${item.name}</strong>
          <div style="font-size:13px;color:#666;">฿${item.price} x ${qty} = ฿${item.price * qty}</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `;
  }).join('');
}

function openCartModal() {
  renderCartItems();
  document.getElementById('cart-modal').classList.remove('hidden');
}

function closeCartModal() {
  document.getElementById('cart-modal').classList.add('hidden');
}

function checkout() {
  alert('สั่งซื้อสำเร็จ! FlashPlate5 กำลังจัดเตรียมอาหารและเครื่องดื่มให้คุณ');
  cart = {};
  updateCartUI();
  closeCartModal();
}

renderMenu();
