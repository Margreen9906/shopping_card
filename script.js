// Sample products
const products = [
    { id: 1, name: "Laptop", price: 800 },
    { id: 2, name: "Phone", price: 400 },
    { id: 3, name: "Headphones", price: 50 }
  ];
  
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  
  // Render product list
  const productList = document.getElementById("product-list");
  productList.innerHTML = products.map(product => `
    <div class="product">
      <h3>${product.name}</h3>
      <p>Price: $${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `).join("");
  
  // Add to cart
  const addToCart = (id) => {
    const product = products.find(p => p.id === id);
    const item = cart.find(p => p.id === id);
  
    if (item) {
      item.quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
  
    saveCart();
    renderCart();
  };
  
  // Render cart
  const renderCart = () => {
    const cartContainer = document.getElementById("cart");
  
    if (cart.length === 0) {
      cartContainer.innerHTML = "<p>Your cart is empty</p>";
      document.getElementById("total").innerText = "0";
      return;
    }
  
    cartContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <span>${item.name} ($${item.price})</span>
        <div>
          <button onclick="changeQuantity(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity(${item.id}, 1)">+</button>
          <button onclick="removeFromCart(${item.id})">Remove</button>
        </div>
        <span>$${item.price * item.quantity}</span>
      </div>
    `).join("");
  
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById("total").innerText = total;
  };
  
  // Change quantity
  const changeQuantity = (id, amount) => {
    const item = cart.find(p => p.id === id);
    if (item) {
      item.quantity += amount;
      if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
      }
    }
    saveCart();
    renderCart();
  };
  
  // Remove from cart
  const removeFromCart = (id) => {
    cart = cart.filter(p => p.id !== id);
    saveCart();
    renderCart();
  };
  
  // Save to localStorage
  const saveCart = () => {
    localStorage.setItem("cart", JSON.stringify(cart));
  };
  
  // Initial render
  renderCart();