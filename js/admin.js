// ==================== Papa's Admin Dashboard ====================

// رابط الـ API
const API_URL = "https://68f258ddb36f9750deec5384.mockapi.io/papasmenu";

// العناصر من الصفحة
const itemForm = document.getElementById("itemForm");
const itemsTable = document.getElementById("itemsTable");

// تحميل البيانات عند فتح الصفحة
document.addEventListener("DOMContentLoaded", getItems);

// ============= GET - عرض جميع الأصناف =============
async function getItems() {
  try {
    const response = await axios.get(API_URL);
    const items = response.data;

    itemsTable.innerHTML = ""; // تفريغ الجدول قبل العرض

    items.forEach(item => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td><img src="${item.image}" width="80" height="80" style="border-radius:10px"></td>
        <td>${item.name}</td>
        <td>$${item.price}</td>
        <td>${item.category}</td>
        <td>${item.description}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editItem('${item.id}')">تعديل</button>
          <button class="btn btn-danger btn-sm" onclick="deleteItem('${item.id}')">حذف</button>
        </td>
      `;
      itemsTable.appendChild(row);
    });
  } catch (error) {
    console.error("خطأ أثناء تحميل البيانات:", error);
  }
}

// ============= POST - إضافة صنف جديد =============
itemForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const newItem = {
    name: document.getElementById("name").value,
    price: document.getElementById("price").value,
    image: document.getElementById("image").value,
    category: document.getElementById("category").value,
    description: document.getElementById("description").value
  };

  try {
    await axios.post(API_URL, newItem);
    alert("✅ تم إضافة الصنف بنجاح!");
    itemForm.reset();
    getItems(); // تحديث الجدول
  } catch (error) {
    console.error("خطأ أثناء الإضافة:", error);
  }
});

// ============= DELETE - حذف صنف =============
async function deleteItem(id) {
  if (confirm("هل أنت متأكد من حذف هذا الصنف؟")) {
    try {
      await axios.delete(`${API_URL}/${id}`);
      alert("🗑 تم حذف الصنف بنجاح!");
      getItems();
    } catch (error) {
      console.error("خطأ أثناء الحذف:", error);
    }
  }
}

// ============= PUT - تعديل صنف =============
async function editItem(id) {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    const item = response.data;

    // تعبئة البيانات في الفورم
    document.getElementById("name").value = item.name;
    document.getElementById("price").value = item.price;
    document.getElementById("image").value = item.image;
    document.getElementById("category").value = item.category;
    document.getElementById("description").value = item.description;

    // تغيير الزر إلى "تحديث"
    const submitBtn = itemForm.querySelector("button[type='submit']");
    submitBtn.textContent = "تحديث الصنف";
    submitBtn.classList.replace("btn-success", "btn-primary");

    // عند الضغط على "تحديث"
    itemForm.onsubmit = async (e) => {
      e.preventDefault();
      const updatedItem = {
        name: document.getElementById("name").value,
        price: document.getElementById("price").value,
        image: document.getElementById("image").value,
        category: document.getElementById("category").value,
        description: document.getElementById("description").value
      };

      try {
        await axios.put(`${API_URL}/${id}`, updatedItem);
        alert("✏ تم تعديل الصنف بنجاح!");
        itemForm.reset();
        submitBtn.textContent = "إضافة صنف جديد";
        submitBtn.classList.replace("btn-primary", "btn-success");
        itemForm.onsubmit = null;
        itemForm.addEventListener("submit", addItem);
        getItems();
      } catch (error) {
        console.error("خطأ أثناء التعديل:", error);
      }
    };
  } catch (error) {
    console.error("خطأ أثناء جلب بيانات الصنف:", error);
  }
}
// =============bars==========
