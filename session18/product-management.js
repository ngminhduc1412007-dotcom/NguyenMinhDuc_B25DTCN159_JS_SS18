// ===== DATA =====
let products = [];
let id = 1;
let editingId = null;
const KEY = "products_data";

// ===== LOAD =====
function loadData() {
  let data = localStorage.getItem(KEY);
  if (data) {
    let obj = JSON.parse(data);
    products = obj.products || [];
    id = obj.id || 1;
  }
}

// ===== SAVE =====
function saveData() {
  localStorage.setItem(KEY, JSON.stringify({ products, id }));
}

// ===== ADD =====
function addProduct(product) {
  products.push(product);
  saveData();
  render(products);
}

// ===== UPDATE =====
function updateProduct(product) {
  let index = products.findIndex(p => p.id === product.id);

  if (index !== -1) {
    products[index] = product;
  }

  saveData();
  render(products);
}

// ===== DELETE =====
function deleteProduct(id) {
  if (!confirm("Bạn có chắc muốn xóa?")) return;

  products = products.filter(p => p.id !== id);

  saveData();
  render(products);
}

// ===== EDIT =====
function editProduct(id) {
  let product = products.find(p => p.id === id);
  if (!product) return;

  productName.value = product.name;
  productCategory.value = product.category;
  productPrice.value = product.price;
  productQuantity.value = product.quantity;
  productDescription.value = product.description;

  editingId = id;
}

// ===== RENDER =====
function render(list) {
  productTableBody.innerHTML = "";

  list.forEach(p => {
    productTableBody.innerHTML += `
      <tr>
        <td>${p.id}</td>
        <td>${p.name}</td>
        <td>${p.category}</td>
        <td>${p.price}</td>
        <td>${p.quantity}</td>
        <td>${p.description || ""}</td>
        <td>
          <button onclick="editProduct(${p.id})">Sửa</button>
          <button onclick="deleteProduct(${p.id})">Xóa</button>
        </td>
      </tr>
    `;
  });
}

// ===== SEARCH + FILTER =====
function searchAndFilter() {
  let keyword = searchInput.value.toLowerCase().trim();
  let category = filterCategory.value;

  let result = products.filter(p => {
    let matchName =
      p.name.toLowerCase().includes(keyword) ||
      (p.description && p.description.toLowerCase().includes(keyword));

    let matchCategory =
      category === "" || p.category === category;

    return matchName && matchCategory;
  });

  render(result);
}

// ===== SUBMIT =====
productForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let product = {
    id: editingId ? editingId : id++,
    name: productName.value.trim(),
    category: productCategory.value,
    price: Number(productPrice.value),
    quantity: Number(productQuantity.value),
    description: productDescription.value.trim()
  };

  if (!product.name || !product.category) {
    alert("Nhập thiếu thông tin!");
    return;
  }

  if (editingId) {
    updateProduct(product);
    editingId = null;
  } else {
    addProduct(product);
  }

  productForm.reset();
});

// ===== EVENT =====
searchInput.addEventListener("input", searchAndFilter);
filterCategory.addEventListener("change", searchAndFilter);

// ===== INIT =====
loadData();
render(products);