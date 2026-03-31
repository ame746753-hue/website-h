const products = {
  Electronics: [
    { name: "Wireless Headphones", price: 149, oldPrice: 199, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80", desc: "High-quality sound with noise cancellation." },
    { name: "Smart Watch", price: 89, oldPrice: 120, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80", desc: "Track your fitness and daily activity easily." },
    { name: "Smartphone", price: 499, oldPrice: 599, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80", desc: "Fast performance with a modern camera system." },
    { name: "Bluetooth Speaker", price: 59, oldPrice: 85, image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=800&q=80", desc: "Portable speaker with deep bass." },
    { name: "Gaming Mouse", price: 35, oldPrice: 49, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80", desc: "Responsive gaming mouse with RGB lights." },
    { name: "Laptop Backpack", price: 44, oldPrice: 60, image: "https://images.unsplash.com/photo-1577733966973-d680bffd2e80?auto=format&fit=crop&w=800&q=80", desc: "Protective backpack for laptop and gear." },
    { name: "Webcam HD", price: 69, oldPrice: 90, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80", desc: "Clear video quality for meetings." },
    { name: "Mechanical Keyboard", price: 79, oldPrice: 99, image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=800&q=80", desc: "Comfortable typing and gaming experience." },
    { name: "Tablet 10-inch", price: 229, oldPrice: 279, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80", desc: "Lightweight tablet for work and fun." },
    { name: "Wireless Charger", price: 29, oldPrice: 39, image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80", desc: "Fast wireless charging pad." },
    { name: "USB-C Hub", price: 39, oldPrice: 55, image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=800&q=80", desc: "Expand your laptop connectivity easily." },
    { name: "Action Camera", price: 189, oldPrice: 240, image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80", desc: "Capture adventures in high quality." },
    { name: "Drone Mini", price: 319, oldPrice: 390, image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=800&q=80", desc: "Compact drone with smooth flight control." },
    { name: "Power Bank", price: 32, oldPrice: 45, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80", desc: "Reliable backup battery for travel." },
    { name: "Noise-Cancel Earbuds", price: 99, oldPrice: 129, image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=800&q=80", desc: "Compact earbuds with rich sound." }
  ],
  Fashion: [
    { name: "Leather Backpack", price: 79, oldPrice: 109, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80", desc: "Stylish and durable for work or travel." },
    { name: "Running Sneakers", price: 95, oldPrice: 130, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80", desc: "Comfortable shoes for sport and daily wear." },
    { name: "Classic T-Shirt", price: 19, oldPrice: 29, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80", desc: "Soft cotton t-shirt for everyday use." },
    { name: "Denim Jacket", price: 59, oldPrice: 79, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80", desc: "Timeless denim style with comfort." },
    { name: "Summer Dress", price: 49, oldPrice: 68, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80", desc: "Light and elegant outfit for warm days." },
    { name: "Men Hoodie", price: 42, oldPrice: 57, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80", desc: "Warm hoodie with modern fit." }
  ],
  Home: [
    { name: "Coffee Maker", price: 64, oldPrice: 89, image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=80", desc: "Modern design with fast brewing system." },
    { name: "Office Chair", price: 129, oldPrice: 170, image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80", desc: "Ergonomic chair for work and study setup." },
    { name: "Desk Lamp", price: 39, oldPrice: 55, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80", desc: "Minimal lamp for your workspace." },
    { name: "Wall Clock", price: 22, oldPrice: 30, image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80", desc: "Modern wall clock with clean style." },
    { name: "Air Fryer", price: 99, oldPrice: 129, image: "https://images.unsplash.com/photo-1585515656973-6d0f2f9ce0d9?auto=format&fit=crop&w=800&q=80", desc: "Cook crispy meals with less oil." }
  ],
  Beauty: [
    { name: "Beauty Care Set", price: 39, oldPrice: 55, image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80", desc: "Skincare essentials for your daily routine." },
    { name: "Face Cleanser", price: 14, oldPrice: 20, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80", desc: "Gentle cleanser for fresh skin." },
    { name: "Moisturizing Cream", price: 18, oldPrice: 26, image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80", desc: "Daily hydration with soft texture." },
    { name: "Perfume Floral", price: 47, oldPrice: 63, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80", desc: "Fresh floral fragrance for everyday use." }
  ],
  Books: [
    { name: "Business Strategy Book", price: 24, oldPrice: 33, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80", desc: "Learn better planning and decision-making." },
    { name: "English Learning Guide", price: 18, oldPrice: 25, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80", desc: "Helpful book for improving English." },
    { name: "Science Encyclopedia", price: 34, oldPrice: 45, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80", desc: "Explore science topics with simple explanations." },
    { name: "Programming Basics", price: 27, oldPrice: 36, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80", desc: "Start learning coding from scratch." }
  ],
  Sports: [
    { name: "Yoga Mat", price: 25, oldPrice: 34, image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80", desc: "Comfortable mat for yoga and stretching." },
    { name: "Dumbbell Set", price: 69, oldPrice: 89, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80", desc: "Useful weights for home workouts." },
    { name: "Football Ball", price: 23, oldPrice: 31, image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=800&q=80", desc: "Durable football for training and matches." },
    { name: "Tennis Racket", price: 58, oldPrice: 75, image: "https://images.unsplash.com/photo-1546519638-68e109acd27d?auto=format&fit=crop&w=800&q=80", desc: "Balanced racket for better control." }
  ]
};

let cart = [];

function renderProducts(filteredProducts = null) {
  const productsContainer = document.getElementById("productsContainer");
  productsContainer.innerHTML = "";

  const dataToRender = filteredProducts || products;
  let hasProducts = false;

  Object.keys(dataToRender).forEach(category => {
    if (!dataToRender[category] || dataToRender[category].length === 0) return;
    hasProducts = true;

    const section = document.createElement("div");
    section.style.marginBottom = "40px";

    let cards = "";
    dataToRender[category].forEach(product => {
      cards += `
        <div class="product-card">
          <img src="${product.image}" alt="${product.name}">
          <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.desc}</p>
            <div class="price">$${product.price} <span class="old-price">$${product.oldPrice}</span></div>
            <button onclick="addToCart('${product.name.replace(/'/g, "\\'")}', ${product.price})">Add to Cart</button>
          </div>
        </div>
      `;
    });

    section.innerHTML = `
      <h2 style="margin: 30px 0 20px;">${category}</h2>
      <div class="products">${cards}</div>
    `;

    productsContainer.appendChild(section);
  });

  if (!hasProducts) {
    productsContainer.innerHTML = `
      <div style="background:white;padding:25px;border-radius:16px;box-shadow:0 4px 14px rgba(0,0,0,0.08);font-size:18px;font-weight:bold;">
        No products found.
      </div>
    `;
  }
}

function showPage(page) {
  const heroSection = document.getElementById("heroSection");
  const homeCategories = document.getElementById("homeCategories");
  const pageTitle = document.getElementById("pageTitle");
  const sellerSection = document.getElementById("sellerSection");

  document.getElementById("searchInput").value = "";

  if (page === "home") {
    heroSection.style.display = "block";
    homeCategories.style.display = "block";
    sellerSection.style.display = "block";
    pageTitle.textContent = "Featured Products";
    renderProducts();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (page === "seller") {
    heroSection.style.display = "none";
    homeCategories.style.display = "none";
    pageTitle.textContent = "Seller Page";
    renderProducts({});
    sellerSection.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  heroSection.style.display = "none";
  homeCategories.style.display = "none";
  sellerSection.style.display = "none";
  pageTitle.textContent = page + " Products";

  const singleCategory = {};
  singleCategory[page] = products[page] || [];
  renderProducts(singleCategory);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function searchProducts() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();

  if (!query) {
    renderProducts();
    return;
  }

  const filteredProducts = {};

  Object.keys(products).forEach(category => {
    const matches = products[category].filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.desc.toLowerCase().includes(query) ||
      category.toLowerCase().includes(query)
    );

    if (matches.length > 0) {
      filteredProducts[category] = matches;
    }
  });

  document.getElementById("heroSection").style.display = "none";
  document.getElementById("homeCategories").style.display = "none";
  document.getElementById("sellerSection").style.display = "none";
  document.getElementById("pageTitle").textContent = "Search Results";

  renderProducts(filteredProducts);
}

function handleSearchKey(event) {
  if (event.key === "Enter") {
    searchProducts();
  }
}

function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  cartCount.textContent = `Cart (${cart.length})`;

  if (cart.length === 0) {
    cartItems.innerHTML = "No products added yet.";
    cartTotal.textContent = "Total: $0";
    return;
  }

  let total = 0;
  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    total += item.price;
    cartItems.innerHTML += `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #eee;gap:15px;">
        <div>
          <strong>${item.name}</strong><br>
          <span>$${item.price}</span>
        </div>
        <button onclick="removeFromCart(${index})" style="padding:8px 12px;border:none;background:#d90429;color:white;border-radius:6px;cursor:pointer;">Remove</button>
      </div>
    `;
  });

  cartTotal.textContent = `Total: $${total}`;
}

function scrollToCart() {
  const cartBox = document.getElementById("cartBox");
  if (cartBox) {
    cartBox.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function placeOrder() {
  const fullName = document.getElementById("fullName").value.trim();
  const address = document.getElementById("address").value.trim();
  const city = document.getElementById("city").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const paymentMethod = document.getElementById("paymentMethod").value;
  const orderMessage = document.getElementById("orderMessage");

  if (cart.length === 0) {
    orderMessage.style.color = "#d90429";
    orderMessage.textContent = "Add at least one product to the cart first.";
    return;
  }

  if (!fullName || !address || !city || !phone) {
    orderMessage.style.color = "#d90429";
    orderMessage.textContent = "Please fill in your name, address, city, and phone number.";
    return;
  }

  orderMessage.style.color = "green";
  orderMessage.textContent = `Order placed successfully with ${paymentMethod}. This is a demo checkout.`;

  document.getElementById("checkoutForm").reset();
  cart = [];
  updateCart();
}

renderProducts();