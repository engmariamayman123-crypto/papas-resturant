// === Handle Add to Cart ===

// نجيب عناصر السلة
const addToCartBtns = document.querySelectorAll('.add-to-cart');
const cartCount = document.querySelector('.cart-count');

// نشوف لو في رقم محفوظ قبل كده في localStorage
let count = localStorage.getItem('cartCount') ? parseInt(localStorage.getItem('cartCount')) : 0;
cartCount.textContent = count;

// نضيف حدث لكل زرار
addToCartBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    count++;
    cartCount.textContent = count;
    localStorage.setItem('cartCount', count);

    // تأثير بسيط عند الضغط
    btn.classList.add('added');
    setTimeout(() => btn.classList.remove('added'), 400);
  });
});
// =============bars==========
