const buttonTexts = [
  "Savat qo'shish",
  "Sotib olish",
  "Buyurtma berish",
  "Tanlash",
  "Olib olish",
  "Qo'shish",
  "Sotib ol",
  "Xarid qil",
  "Tasdiqla",
  "O'rnatish"
];

const productNames = [
  "Mushuk yemasi - Premium",
  "Itlar yemasi - Nutri Plus",
  "Baliq yemasi - Ocean Mix",
  "Quya yemasi - Sunny Feed",
  "Tovuq yemasi - Chicken Gold",
  "O'rnaklar yemasi - Duck Fresh",
  "Mol yemasi - Beef Select",
  "Qo'y yemasi - Lamb Care",
  "Cho'chqa yemasi - Pork Mix",
  "Sobitalar yemasi - Growth Plus"
];

const priceColors = [
  "#2563eb",
  "#0891b2",
  "#7c3aed",
  "#059669",
  "#dc2626",
  "#f59e0b",
  "#06b6d4",
  "#8b5cf6",
  "#10b981",
  "#f97316"
];

const getProducts = () => {
  const saved = localStorage.getItem('products');
  return saved ? JSON.parse(saved) : [];
};

const saveProducts = (products) => {
  localStorage.setItem('products', JSON.stringify(products));
};

const toggleCreateForm = () => {
  const modal = document.getElementById('createFormModal');
  modal.classList.toggle('hidden');
};

const handleCreateProduct = (e) => {
  e.preventDefault();
  
  const productName = document.getElementById('productName').value;
  const productPrice = parseFloat(document.getElementById('productPrice').value);
  const productButton = document.getElementById('productButton').value;

  if (!productName || !productPrice || !productButton) {
    alert('Barcha maydonlarni to\'ldiring!');
    return;
  }

  const newProduct = {
    id: Date.now(),
    title: productName,
    price: productPrice,
    buttonText: productButton,
    timestamp: new Date().toLocaleString('uz-UZ')
  };

  const products = getProducts();
  products.push(newProduct);
  saveProducts(products);

  document.getElementById('productForm').reset();
  toggleCreateForm();
  
  renderAllProducts();
};

const deleteProduct = (productId) => {
  if (confirm('Haqiqatdan ham o\'chirmoqchisiz?')) {
    let products = getProducts();
    products = products.filter(p => p.id !== productId);
    saveProducts(products);
    renderAllProducts();
  }
};

const updateProduct = (productId, newName, newPrice) => {
  const products = getProducts();
  const product = products.find(p => p.id === productId);
  
  if (product) {
    product.title = newName || product.title;
    product.price = newPrice || product.price;
    saveProducts(products);
    renderAllProducts();
  }
};

const createProductCard = ({ id, title, price, buttonText }, index) => {
  const imageUrl = `https://picsum.photos/200/180?random=${id}`;
  const displayButtonText = buttonText || buttonTexts[index % buttonTexts.length];
  const priceColor = priceColors[index % priceColors.length];
  
  const html = `
    <div class="cards" data-product-id="${id}">
      <div class="imgWrapper">
        <img src="${imageUrl}" alt="${title}" loading="lazy">
      </div>
      <div class="title">
        <h4>${title}</h4>
      </div>
      <p class="price" style="color: ${priceColor}">$${price.toFixed(2)}</p>
      <div class="buttonWrapper">
        <button class="card-button">${displayButtonText}</button>
      </div>
      <div class="card-actions">
        <button class="action-btn edit-btn">taxrirlash</button>
        <button class="action-btn delete-btn">delete</button>
      </div>
    </div>
  `;
  return html;
};

const editProduct = (productId) => {
  const products = getProducts();
  const product = products.find(p => p.id === productId);
  
  if (product) {
    const newName = prompt('Yangi nomi:', product.title);
    const newPrice = prompt('Yangi narx:', product.price);
    
    if (newName || newPrice) {
      updateProduct(productId, newName, parseFloat(newPrice) || null);
    }
  }
};

const renderAllProducts = async () => {
  try {
    const allCardsElement = document.getElementById("all-cards");
    
    const response = await fetch("https://dummyjson.com/products");
    
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
    const { products: apiProducts } = await response.json();
    const selectedProducts = apiProducts.slice(10, 20);
    
    const customProducts = getProducts();
    
    const allProducts = [
      ...selectedProducts.map((p, i) => ({
        id: p.id,
        title: productNames[i % productNames.length],
        price: p.price,
        buttonText: buttonTexts[i % buttonTexts.length]
      })),
      ...customProducts
    ];
    
    const productsHTML = allProducts
      .map((product, index) => createProductCard(product, index))
      .join("");
    
    allCardsElement.innerHTML = productsHTML || '<p class="empty-message">Mahsulot topilmadi</p>';
  } catch (error) {
    console.error("Mahsulotlarni yuklashda xato:", error);
    document.getElementById("all-cards").innerHTML = 
      '<p class="error-message">Mahsulotlarni yuklash muvaffaq bo\'lmadi</p>';
  }
};

renderAllProducts();

document.getElementById('createBtn').addEventListener('click', () => {
  const modal = document.getElementById('createFormModal');
  modal.classList.toggle('hidden');
});

document.getElementById('closeModalBtn').addEventListener('click', () => {
  const modal = document.getElementById('createFormModal');
  modal.classList.toggle('hidden');
});

document.getElementById('cancelBtn').addEventListener('click', () => {
  const modal = document.getElementById('createFormModal');
  modal.classList.toggle('hidden');
});

document.getElementById('productForm').addEventListener('submit', (e) => {
  e.preventDefault();
  
  const productName = document.getElementById('productName').value;
  const productPrice = parseFloat(document.getElementById('productPrice').value);
  const productButton = document.getElementById('productButton').value;

  if (!productName || !productPrice || !productButton) {
    alert('Barcha maydonlarni to\'ldiring!');
    return;
  }

  const newProduct = {
    id: Date.now(),
    title: productName,
    price: productPrice,
    buttonText: productButton,
    timestamp: new Date().toLocaleString('uz-UZ')
  };

  const products = getProducts();
  products.push(newProduct);
  saveProducts(products);

  document.getElementById('productForm').reset();
  document.getElementById('createFormModal').classList.toggle('hidden');
  renderAllProducts();
});

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('card-button')) {
    const card = e.target.closest('.cards');
    const title = card.querySelector('.title h4').textContent;
    alert(`"${title}" mahsulotini sotib olish uchun uni savatingizga qo'shish kerak!`);
  }

  if (e.target.classList.contains('edit-btn')) {
    const card = e.target.closest('.cards');
    const productId = parseInt(card.dataset.productId);
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    
    if (product) {
      const newName = prompt('Yangi nomi:', product.title);
      
      if (newName === null) return;
      
      const newPriceInput = prompt('Yangi narx ($):', product.price);
      
      if (newPriceInput === null) return;
      
      const newPrice = parseFloat(newPriceInput);
      
      if (isNaN(newPrice) || newPrice <= 0) {
        alert('Noto\'g\'ri narx kiritildi!');
        return;
      }
      
      const updatedProducts = products.map(p => 
        p.id === productId 
          ? { ...p, title: newName || p.title, price: newPrice }
          : p
      );
      saveProducts(updatedProducts);
      alert('Mahsulot muvaffaqiyatli yangilandi!');
      renderAllProducts();
    } else {
      alert('Mahsulot topilmadi!');
    }
  }

  if (e.target.classList.contains('delete-btn')) {
    const card = e.target.closest('.cards');
    const productId = parseInt(card.dataset.productId);
    const title = card.querySelector('.title h4').textContent;
    
    if (confirm(`"${title}" mahsulotni haqiqatdan ham o'chirmoqchisiz?`)) {
      let products = getProducts();
      products = products.filter(p => p.id !== productId);
      saveProducts(products);
      alert('Mahsulot o\'chirildi!');
      renderAllProducts();
    }
  }
});
