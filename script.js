// Products data (10 products with images and details)
const products = [
  {
    id: 1,
    name: "Wireless Earbuds",
    price: 1200,
    image: "https://images.unsplash.com/photo-1585238342029-435dc900ad28?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 3500,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 1800,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 4,
    name: "DSLR Camera",
    price: 25000,
    image: "https://images.unsplash.com/photo-1519183071298-a2962cc5b7a9?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 5,
    name: "Laptop Backpack",
    price: 2800,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 6,
    name: "Gaming Mouse",
    price: 1500,
    image: "https://images.unsplash.com/photo-1587825140708-3fda3b01f93c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 7,
    name: "Mechanical Keyboard",
    price: 4000,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 8,
    name: "Fitness Tracker",
    price: 2200,
    image: "https://images.unsplash.com/photo-1519408469773-cdff87519428?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 9,
    name: "LED Desk Lamp",
    price: 900,
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 10,
    name: "Portable Charger",
    price: 1300,
    image: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=400&q=80",
  },
];

// DOM references
const productGrid = document.querySelector(".product-grid");
const cartCount = document.getElementById("cart-count");
const cartBtn = document.getElementById("cart-btn");
const feedbackForm = document.getElementById("feedback-form");
const feedbackMsg = document.getElementById("feedback-msg");

let cart = [];

// Load products into page
function displayProducts() {
  products.forEach((product) => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>Price: ৳${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productGrid.appendChild(div);
  });
}

// Add product to cart
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  cart.push(product);
  cartCount.textContent = cart.length;
  alert(`${product.name} added to cart!`);
}

// Handle feedback submission
feedbackForm.addEventListener("submit", (e) => {
  e.preventDefault();
  feedbackMsg.textContent = "Thank you for your feedback!";
  feedbackForm.reset();
});

// Show products on page load
displayProducts();
