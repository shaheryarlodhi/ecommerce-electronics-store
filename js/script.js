// ===================== CART DATA =====================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ===================== CART COUNT (NAVBAR) =====================
function updateCartCount() {
  const cartCount = document.querySelector(".cart-count");
  if (cartCount) {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  }
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

updateCartCount();

// ===================== ADD TO CART =====================
document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();

    const item = {
      id: btn.dataset.id,
      name: btn.dataset.name,
      price: parseInt(btn.dataset.price),
      qty: 1
    };

    const existing = cart.find(c => c.id === item.id);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push(item);
    }

    saveCart();
    updateCartCount();
    alert(`${item.name} added to cart`);
  });
});

// ===================== VIEW DETAILS =====================
document.querySelectorAll(".view-details").forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();

    const product = {
      id: btn.dataset.id,
      name: btn.dataset.name,
      price: parseInt(btn.dataset.price),
      img: btn.dataset.img
    };

    localStorage.setItem("viewProduct", JSON.stringify(product));
    window.location.href = "Products.html";
  });
});

// ===================== CART PAGE LOGIC =====================
const cartItemsDiv = document.getElementById("cart-items");
const totalPriceSpan = document.getElementById("grand-total");

if (cartItemsDiv && totalPriceSpan) {
  renderCart();
}

function renderCart() {
  if (cart.length === 0) {
    cartItemsDiv.innerHTML = `
      <tr>
        <td colspan="5" class="text-center">Your cart is empty</td>
      </tr>
    `;
    totalPriceSpan.textContent = "0";
    return;
  }

  let total = 0;
  cartItemsDiv.innerHTML = "";

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;

    cartItemsDiv.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>Rs ${item.price}</td>
        <td>
          <button class="btn btn-warning btn-sm qty-btn" data-action="dec" data-index="${index}">-</button>
          <span class="qty-num">${item.qty}</span>
          <button class="btn btn-warning btn-sm qty-btn" data-action="inc" data-index="${index}">+</button>
        </td>
        <td>Rs ${itemTotal}</td>
        <td>
          <button class="btn btn-danger btn-sm qty-btn" data-action="remove" data-index="${index}">Remove</button>
        </td>
      </tr>
    `;
  });

  totalPriceSpan.textContent = total;
}

// ===================== CART ACTIONS (qty + / - / remove) =====================
document.addEventListener("click", e => {
  const btn = e.target.closest(".qty-btn");
  if (!btn) return;

  const index = parseInt(btn.dataset.index);
  const action = btn.dataset.action;

  if (action === "inc") {
    cart[index].qty += 1;
  } else if (action === "dec") {
    cart[index].qty -= 1;
    if (cart[index].qty <= 0) cart.splice(index, 1);
  } else if (action === "remove") {
    cart.splice(index, 1);
  }

  saveCart();
  renderCart();
  updateCartCount();
});

// ===================== CLEAR CART =====================
document.getElementById("clear-cart")?.addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
  updateCartCount();
});

// ===================== CHECKOUT =====================
document.getElementById("checkout-btn")?.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }
  alert("This is a demo store. Checkout will be available soon!");
});
