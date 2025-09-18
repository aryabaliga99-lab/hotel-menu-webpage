const menuData = [
  { name: "Chicken Biryani", price: 110, img: "images/chicken-biryani.jpg" },
  { name: "Egg Biryani", price: 100, img: "images/egg-biryani.jpg" },
  { name: "Paneer Biryani", price: 90, img: "images/paneer-biryani.jpg" },
  { name: "Chicken Fried Rice", price: 120, img: "images/chicken-fried-rice.jpg" },
  { name: "Paneer Fried Rice", price: 100, img: "images/paneer-fried-rice.jpg" },
  { name: "Kebab", price: 25, img: "images/kebab.jpg" },
  { name: "One Full Plate Kebab", price: 100, img: "images/full-kebab.jpg" },
  { name: "Chicken Ghee Roast", price: 100, img: "images/chicken-ghee-roast.jpg" },
  { name: "Chicken Manchurian", price: 100, img: "images/chicken-manchurian.jpg" },
  { name: "Chicken Chilli", price: 90, img: "images/chicken-chilli.jpg" },
  { name: "Paneer Manchurian", price: 100, img: "images/paneer-manchurian.jpg" },
  { name: "Paneer Chilli", price: 90, img: "images/paneer-chilli.jpg" },
  { name: "Babycorn Manchurian", price: 90, img: "images/babycorn-manchurian.jpg" },
  { name: "Babycorn Chilli", price: 90, img: "images/babycorn-chilli.jpg" },
];

const menuContainer = document.getElementById("menu-items");
const cartList = document.getElementById("cart-list");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
const paymentSection = document.getElementById("payment-section");

let cart = [];

// Render menu items
menuData.forEach((item, index) => {
  const div = document.createElement("div");
  div.classList.add("menu-item");
  div.innerHTML = `
    <img src="${item.img}" alt="${item.name}">
    <h3>${item.name}</h3>
    <p>₹${item.price}</p>
    <button onclick="addToCart(${index})">Add to Order</button>
  `;
  menuContainer.appendChild(div);
});

// Add to cart
function addToCart(index) {
  const item = menuData[index];
  const existing = cart.find(cartItem => cartItem.name === item.name);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  renderCart();
}

// Remove from cart completely
function removeFromCart(i) {
  cart.splice(i, 1);
  renderCart();
}

// Increase quantity
function increaseQty(i) {
  cart[i].qty++;
  renderCart();
}

// Decrease quantity
function decreaseQty(i) {
  if (cart[i].qty > 1) {
    cart[i].qty--;
  } else {
    cart.splice(i, 1); // remove item if qty goes to 0
  }
  renderCart();
}

// Render cart
function renderCart() {
  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item, i) => {
    total += item.price * item.qty;
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ₹${item.price} x ${item.qty} = ₹${item.price * item.qty}
      <button onclick="decreaseQty(${i})">➖</button>
      <button onclick="increaseQty(${i})">➕</button>
      <button onclick="removeFromCart(${i})">❌</button>
    `;
    cartList.appendChild(li);
  });

  cartTotal.textContent = total;
}

// Checkout button
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  paymentSection.classList.toggle("hidden");
});

// Payment buttons
const payButtons = document.querySelectorAll(".pay-btn");
payButtons.forEach(button => {
  button.addEventListener("click", () => {
    const method = button.textContent;
    const totalAmount = cartTotal.textContent;

    // Simulate payment success
    alert(`Payment successful!\nMethod: ${method}\nTotal: ₹${totalAmount}`);


    // Clear cart
    cart = [];
    renderCart();

    // Hide payment section
    paymentSection.classList.add("hidden");
  });
});