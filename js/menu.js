// ====================== MENU PAGE =======================

// 🔹 عناصر الصفحة
const menuContainer = document.querySelector(".menu-page");
const cartCount = document.querySelector(".cart-count");
const searchInput = document.querySelector(".search-input");
const categorySelect = document.querySelector(".category-select");
const priceFilter = document.querySelector(".filter-price");
const searchBtn = document.querySelector(".search-btn");

// 🔹 السلة والبيانات
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let allItems = [];

// 🔹 تحديث عداد السلة
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartCount) cartCount.textContent = count;
}
updateCartCount();

// 🔹 تفعيل أزرار الإضافة للسلة
function initAddToCartButtons() {
  const addToCartBtns = document.querySelectorAll(".add-to-cart");
  addToCartBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".menu-card");
      const name = card.querySelector("h3").textContent;
      const price = parseFloat(card.querySelector(".price").textContent.replace("$", ""));
      const image = card.querySelector("img").getAttribute("src");

      const existingItem = cart.find((item) => item.name === name);
      if (existingItem) existingItem.quantity += 1;
      else cart.push({ name, price, image, quantity: 1 });

      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();

      btn.classList.add("added");
      setTimeout(() => btn.classList.remove("added"), 300);
    });
  });
}

// 🔹 عرض العناصر
function displayItems(items) {
  menuContainer.innerHTML = "";

  if (!items.length) {
    menuContainer.innerHTML = "<p>لا توجد عناصر مطابقة.</p>";
    return;
  }

  const categories = [...new Set(items.map((item) => item.category))];

  categories.forEach((cat) => {
    const filteredByCategory = items.filter((item) => item.category === cat);
    if (!filteredByCategory.length) return;

    const sectionTitle = document.createElement("h2");
    sectionTitle.className = "section-title";
    sectionTitle.textContent = cat;
    menuContainer.appendChild(sectionTitle);

    const grid = document.createElement("div");
    grid.className = "menu-grid";
    menuContainer.appendChild(grid);

    filteredByCategory.forEach((item) => {
      const card = document.createElement("div");
      card.className = "menu-card";
      card.dataset.price = item.price;

      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <span class="price">$${item.price}</span>
        <button class="add-to-cart"><i class="fas fa-cart-plus"></i> Order</button>
      `;

      grid.appendChild(card);
    });
  });

  initAddToCartButtons();
}

// 🔹 تحميل البيانات من الـ API
async function loadMenu() {
  try {
    const response = await axios.get("https://68f258ddb36f9750deec5384.mockapi.io/papasmenu");
    allItems = response.data;
    displayItems(allItems);
  } catch (error) {
    console.error("خطأ في جلب عناصر المنيو:", error);
    menuContainer.innerHTML = "<p>حدث خطأ أثناء تحميل المنيو.</p>";
  }
}

// 🔹 فلترة العناصر
function applyFilters() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedCategory = categorySelect.value.trim().toLowerCase();
  const selectedPrice = priceFilter.value;

  const filtered = allItems.filter((item) => {
    const name = (item.name || "").toLowerCase();
    const category = (item.category || "").toLowerCase();
    const price = parseFloat(item.price) || 0;

    const matchesSearch = name.includes(searchText);
    const matchesCategory = selectedCategory === "all" || category === selectedCategory;
    const matchesPrice =
      selectedPrice === "all" ||
      (selectedPrice === "under" && price < 50) ||
      (selectedPrice === "above" && price >= 50);

    return matchesSearch && matchesCategory && matchesPrice;
  });

  displayItems(filtered);
}

// 🔹 الأحداث
if (searchBtn) searchBtn.addEventListener("click", applyFilters);
if (searchInput) searchInput.addEventListener("input", applyFilters);
if (categorySelect) categorySelect.addEventListener("change", applyFilters);
if (priceFilter) priceFilter.addEventListener("change", applyFilters);

// 🔹 تحميل المنيو عند فتح الصفحة
loadMenu();

// ==============================
