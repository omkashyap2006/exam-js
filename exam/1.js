let products = JSON.parse(localStorage.getItem("products")) || [];

const form = document.getElementById("formproduct");
  const productList = document.getElementById("productList");
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const sortPrice = document.getElementById("sortPrice");

 function addProduct(e) {
    e.preventDefault();

    const id = document.getElementById("productId").value;
    const title = document.getElementById("title").value.trim();
    const price = document.getElementById("price").value;
    const category = document.getElementById("category").value;

    if (!title || !price) {
      alert("Product title and price are required");
      return;
    }

    if (id) {
      const index = products.findIndex(p => p.id === id);
      products[index] = { id, title, price,  category };
    } else {
      products.push({
        id: Date.now().toString(),
        title,
        price,
        category
      });
    }


    saveProducts();
    form.reset();
    document.getElementById("productId").value = "";
    displayProducts();
  }

  function addProductToList(product) {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
    
      <h3>${product.title}</h3>
      <p class="price">${product.price}</p>
      <p class="category">${product.category || 'Uncategorized'}</p>
      <div class="actions">
        <button class="secondary" onclick="editProduct('${product.id}')">Edit</button>
        <button onclick="deleteProduct('${product.id}')"><i class="fa-solid fa-delete-left"></i></button>
      </div>
    `;

    productList.appendChild(div);
  }

  function displayProducts() {
    productList.innerHTML = "";

    let filtered = [...products];

    const searchValue = searchInput.value.toLowerCase();
    if (searchValue) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchValue)
      );
    }

    if (categoryFilter.value) {
      filtered = filtered.filter(p => p.category === categoryFilter.value);
    }

    if (sortPrice.value === "low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortPrice.value === "high") {
      filtered.sort((a, b) => b.price - a.price);
    }

    filtered.forEach(addProductToList);
    updateCategoryFilter();
  }


  function editProduct(id) {
    const product = products.find(p => p.id === id);
    document.getElementById("productId").value = product.id;
    document.getElementById("title").value = product.title;
    document.getElementById("price").value = product.price;
    document.getElementById("category").value = product.category;
  }

  function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    saveProducts();
    displayProducts();
  }

  function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
  }

  function updateCategoryFilter() {
    const categories = [...new Set(products.map(p => p.category).filter(Boolean))];
    categoryFilter.innerHTML = `<option value="">All Categories</option>`;
    categories.forEach(cat => {
      categoryFilter.innerHTML += `<option value="${cat}">${cat}</option>`;
    });
  }


  form.addEventListener("submit", addProduct);
  searchInput.addEventListener("input", displayProducts);
  categoryFilter.addEventListener("change", displayProducts);
  sortPrice.addEventListener("change", displayProducts);

  displayProducts();