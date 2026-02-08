// let cart = JSON.parse(localStorage.getItem("cart")) || [];

// function addToCart(name, price) {
//   cart.push({ name, price });
//   localStorage.setItem("cart", JSON.stringify(cart));
//   alert(name + " added to cart!");
// }

// if (document.getElementById("cartItems")) {
//   let list = document.getElementById("cartItems");
//   let total = 0;

//   cart.forEach(item => {
//     let li = document.createElement("li");
//     li.textContent = item.name + " - $" + item.price;
//     list.appendChild(li);
//     total += item.price;
//   });

//   document.getElementById("total").textContent = "Total: $" + total;
// }
// const form = document.getElementById("feedbackForm");

// if (form) {
//   form.addEventListener("submit", async (e) => {
//     e.preventDefault();

//     const data = {
//       name: document.getElementById("name").value,
//       rating: document.getElementById("rating").value,
//       message: document.getElementById("message").value
//     };

//     const res = await fetch("http://localhost:3000/feedback", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(data)
//     });

//     const result = await res.json();
//     document.getElementById("responseMsg").textContent = result.message;
//     form.reset();
//   });
// }

// Example cart data structure (use localStorage in real app)
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Call this on page load
document.addEventListener('DOMContentLoaded', () => {
  renderCart();
});

function renderCart() {
  const cartItemsEl = document.getElementById('cartItems');
  const subtotalEl = document.getElementById('subtotal');
  const totalEl = document.getElementById('total');
  const emptyEl = document.getElementById('emptyCart');

  cartItemsEl.innerHTML = '';

  if (cart.length === 0) {
    emptyEl.style.display = 'block';
    subtotalEl.textContent = '$0.00';
    totalEl.textContent = '$0.00';
    return;
  }

  emptyEl.style.display = 'none';

  let subtotal = 0;

  cart.forEach((item, index) => {
    subtotal += item.price * item.quantity;

    const li = document.createElement('li');
    li.className = 'cart-item';
    li.innerHTML = `
      <img src="${item.image || 'placeholder.jpg'}" alt="${item.name}">
      <div class="item-details">
        <h4>${item.name}</h4>
        <p class="price">$${item.price.toFixed(2)}</p>
      </div>
      <div class="quantity-controls">
        <button class="quantity-btn" onclick="changeQuantity(${index}, -1)">−</button>
        <span class="quantity-display">${item.quantity}</span>
        <button class="quantity-btn" onclick="changeQuantity(${index}, 1)">+</button>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${index})">×</button>
    `;
    cartItemsEl.appendChild(li);
  });

  subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  totalEl.textContent = `$${subtotal.toFixed(2)}`; // Add tax/shipping logic later
}

function changeQuantity(index, delta) {
  cart[index].quantity += delta;
  if (cart[index].quantity < 1) cart[index].quantity = 1;
  saveCart();
  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Update your addToCart function (from previous pages) like this:
function addToCart(name, price, image = '') {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1, image });
  }
  saveCart();
  alert(`Added ${name} to cart!`);
}
// Mobile dropdown toggle
document.querySelectorAll('.dropbtn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    if (window.innerWidth <= 850) {
      e.preventDefault();
      const parent = this.parentElement;
      parent.classList.toggle('active');
    }
  });
});