// ====================== CART PAGE =======================

const orderSummary = document.getElementById('order-summary');
const totalDiv = document.getElementById('total');
const completeBtn = document.querySelector('.complete-btn');
const popup = document.getElementById('popup');
const okBtn = document.querySelector('.ok-btn');
const cartCount = document.querySelector('.cart-count');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// دالة تحديث السلة
function renderCart() {
  orderSummary.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    const line = document.createElement('div');
    line.classList.add('cart-item');
    line.innerHTML = `
      <div class="item-info">
        <img src="${item.image || 'images/default.jpg'}" alt="${item.name}">
        <h3>${item.name}</h3>
      </div>

      <div class="item-details">
        <span class="price">$${item.price}</span>
        <div class="quantity">
          <button class="decrease" data-index="${index}">-</button>
          <span>${item.quantity}</span>
          <button class="increase" data-index="${index}">+</button>
        </div>
        <button class="remove" data-index="${index}">🗑</button>
      </div>
    `;
    orderSummary.appendChild(line);
    total += item.price * item.quantity;
  });

  totalDiv.innerHTML = `<h3>Total: $${total.toFixed(2)}</h3>`;
  if (cartCount) cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}
orderSummary.addEventListener("click", (e) => {
  const index = e.target.dataset.index;
  if (index === undefined) return;

  if (e.target.classList.contains("increase")) {
    cart[index].quantity++;
  } else if (e.target.classList.contains("decrease")) {
    if (cart[index].quantity > 1) cart[index].quantity--;
  } else if (e.target.classList.contains("remove")) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
});

renderCart();
// ====================================================================
// زرار إتمام الطلب
completeBtn.addEventListener('click', () => {
  popup.style.display = 'flex';
  localStorage.removeItem('cart'); // نفضي السلة بعد الإتمام
});

// زرار "حسنًا" في البوب أب
okBtn.addEventListener('click', () => {
  popup.style.display = 'none';
  location.reload(); // نرجع الصفحة فاضية
});

renderCart();

const completeBtne = document.querySelector('.complete-btn');
const popupe = document.getElementById('popup');
const okBtne = document.querySelector('.ok-btn');

    completeBtne.addEventListener('click', () => {
      popupe.style.display = 'flex';
    });

    okBtne.addEventListener('click', () => {
      popupe.style.display = 'none';
    });
    
    // =============bars==========

