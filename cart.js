const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const summaryItems = document.getElementById("summaryItems");
const shippingText = document.getElementById("shippingText");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");
const toast = document.getElementById("toast");

function getCart() {
    return JSON.parse(localStorage.getItem("loopClubCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("loopClubCart", JSON.stringify(cart));
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 1500);
}

function formatPrice(value) {
    return `₹${value.toLocaleString("en-IN")}`;
}

function changeQuantity(index, amount) {
    const cart = getCart();
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart(cart);
    renderCart();
    showToast("Cart updated ✦");
}

function removeItem(index) {
    const cart = getCart();
    const removedItem = cart[index].name;

    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
    showToast(`${removedItem} removed`);
}

function renderCart() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 99;
    const total = subtotal + shipping;

    cartCount.textContent = totalItems;
    summaryItems.textContent = totalItems;
    shippingText.textContent = shipping === 0 ? "FREE" : formatPrice(shipping);
    cartTotal.textContent = formatPrice(total);

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-face">☺</div>
                <p class="eyebrow">Nothing here yet</p>
                <h2>YOUR CART IS<br>FEELING LONELY.</h2>
                <p>Add a few loud fits and give it some company.</p>
                <a href="index.html#shop" class="primary-button">Shop the drop ↗</a>
            </div>
        `;

        checkoutButton.disabled = true;
        return;
    }

    checkoutButton.disabled = false;

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <article class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>

            <div class="cart-item-details">
                <span class="cart-item-tag">LOOP PICK ✦</span>
                <h3>${item.name}</h3>
                <p>${formatPrice(item.price)} each</p>

                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button onclick="changeQuantity(${index}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${index}, 1)">+</button>
                    </div>

                    <button class="remove-button" onclick="removeItem(${index})">
                        Remove
                    </button>
                </div>
            </div>

            <strong class="item-total">
                ${formatPrice(item.price * item.quantity)}
            </strong>
        </article>
    `).join("");
}

checkoutButton.addEventListener("click", () => {
    showToast("Checkout coming soon ✦");
});

renderCart();
