const cartNumber = document.getElementById("cartCount");
const addButtons = document.querySelectorAll(".quick-add");
const toast = document.getElementById("toast");

function getCart() {
    return JSON.parse(localStorage.getItem("loopClubCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("loopClubCart", JSON.stringify(cart));
}

function updateCartCount() {
    const totalItems = getCart().reduce((sum, item) => sum + item.quantity, 0);
    cartNumber.textContent = totalItems;
}

addButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const cart = getCart();
        const name = button.dataset.product;
        const price = Number(button.dataset.price);
        const image = button.dataset.image;

        const existingItem = cart.find((item) => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ name, price, image, quantity: 1 });
        }

        saveCart(cart);
        updateCartCount();

        toast.textContent = `${name} added ✦`;
        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 1800);
    });
});

const filterButtons = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".product-card");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        document.querySelector(".filter.active").classList.remove("active");
        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        products.forEach((product) => {
            const category = product.dataset.category;

            if (selectedCategory === "all" || selectedCategory === category) {
                product.classList.remove("hidden");
            } else {
                product.classList.add("hidden");
            }
        });
    });
});

const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("emailInput");
const formMessage = document.getElementById("formMessage");

newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = `Welcome to the club, ${emailInput.value}! 🍒`;
    newsletterForm.reset();
});

updateCartCount();
