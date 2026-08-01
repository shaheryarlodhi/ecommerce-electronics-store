// ===================== NAVBAR CART COUNT =====================
function updateNavCartCount() {
  const cartCount = document.querySelector(".cart-count");
  if (cartCount) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  }
}
updateNavCartCount();

// ===================== LOAD PRODUCT FROM localStorage =====================
const product = JSON.parse(localStorage.getItem("viewProduct"));

const pName = document.getElementById("pName");
const pImg = document.getElementById("pImg");
const pPrice = document.getElementById("pPrice");
const addToCartBtn = document.getElementById("addToCartBtn");

if (product) {
  pName.textContent = product.name;
  pPrice.textContent = product.price;
  pImg.src = product.img;
  pImg.alt = product.name;
} else {
  pName.textContent = "Product not found!";
  pPrice.textContent = "-";
  pImg.alt = "No Image Available";
  addToCartBtn.disabled = true;
}

// ===================== ADD TO CART FROM DETAIL PAGE =====================
addToCartBtn.addEventListener("click", () => {
  if (!product) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const index = cart.findIndex(item => item.id === product.id);
  if (index > -1) {
    cart[index].qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateNavCartCount();
  alert(`${product.name} added to cart!`);
});
