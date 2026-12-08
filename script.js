// 1. Product Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        category: "Electronics",
        image: "https://placehold.co/300x200?text=Headphones"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        category: "Electronics",
        image: "https://placehold.co/300x200?text=Smart+Watch"
    },
    {
        id: 3,
        name: "Laptop Backpack",
        price: 899,
        category: "Accessories",
        image: "https://placehold.co/300x200?text=Backpack"
    },
    {
        id: 4,
        name: "Bluetooth Speaker",
        price: 1299,
        category: "Electronics",
        image: "https://placehold.co/300x200?text=Speaker"
    },
    {
        id: 5,
        name: "Running Shoes",
        price: 1799,
        category: "Fashion",
        image: "https://placehold.co/300x200?text=Shoes"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 599,
        category: "Fashion",
        image: "https://placehold.co/300x200?text=Sunglasses"
    },
    {
        id: 7,
        name: "Water Bottle",
        price: 399,
        category: "Lifestyle",
        image: "https://placehold.co/300x200?text=Bottle"
    },
    {
        id: 8,
        name: "Desk Lamp",
        price: 699,
        category: "Home",
        image: "https://placehold.co/300x200?text=Desk+Lamp"
    }
];

// 2. Cart Data
let cart = JSON.parse(localStorage.getItem("cart")) || {};

// 3. Get HTML Elements
const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const subtotalElement = document.getElementById("subtotal");
const deliveryElement = document.getElementById("delivery");
const totalElement = document.getElementById("total");

// 4. Format Price
function formatPrice(amount) {
    return amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    });
}

// 5. Display Products
function displayProducts() {
    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${formatPrice(product.price)}</p>
            <small>${product.category}</small>
            <br><br>
            <button data-id="${product.id}" class="add-btn">
                Add to Cart
            </button>
        </div>
    `).join("");
}

// 6. Add Product to Cart
function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
}

// 7. Change Product Quantity
function changeQuantity(id, delta) {
    cart[id] = (cart[id] || 0) + delta;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart();
}

// 8. Remove Product
function removeItem(id) {
    delete cart[id];
    saveCart();
}

// 9. Calculate Cart Total
function calculateTotals() {
    const subtotal = Object.keys(cart).reduce((sum, id) => {
        const product = products.find(p => p.id === Number(id));
        return sum + (product ? product.price * cart[id] : 0);
    }, 0);

    const delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;

    return {
        subtotal,
        delivery,
        total: subtotal + delivery
    };
}

// 10. Display Cart
function displayCart() {
    const ids = Object.keys(cart);

    const itemCount = Object.values(cart).reduce(
        (sum, quantity) => sum + quantity, 0
    );

    cartCount.textContent = itemCount;

    if (ids.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty. Start shopping!</p>";
    } else {
        cartItems.innerHTML = ids.map(id => {
            const product = products.find(p => p.id === Number(id));

            if (!product) return "";

            const quantity = cart[id];

            return `
                <div class="cart-item">
                    <div>
                        <strong>${product.name}</strong>
                        <p>${formatPrice(product.price)} each</p>
                    </div>

                    <div class="quantity-controls">
                        <button data-id="${id}" data-delta="-1"
                            class="quantity-btn">-</button>

                        <span>${quantity}</span>

                        <button data-id="${id}" data-delta="1"
                            class="quantity-btn">+</button>
                    </div>

                    <strong>
                        ${formatPrice(product.price * quantity)}
                    </strong>

                    <button data-id="${id}" class="remove-btn">
                        Remove
                    </button>
                </div>
            `;
        }).join("");
    }

    updateTotals();
}

// 11. Update Price Details
function updateTotals() {
    const totals = calculateTotals();

    subtotalElement.textContent = formatPrice(totals.subtotal);
    deliveryElement.textContent = formatPrice(totals.delivery);
    totalElement.textContent = formatPrice(totals.total);
}

// 12. Save Cart in LocalStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// 13. Add Button Events
productList.addEventListener("click", function(event) {
    const button = event.target.closest(".add-btn");

    if (button) {
        addToCart(Number(button.dataset.id));
    }
});

// 14. Cart Button Events
cartItems.addEventListener("click", function(event) {
    const quantityButton = event.target.closest(".quantity-btn");
    const removeButton = event.target.closest(".remove-btn");

    if (quantityButton) {
        changeQuantity(
            Number(quantityButton.dataset.id),
            Number(quantityButton.dataset.delta)
        );
    }

    if (removeButton) {
        removeItem(Number(removeButton.dataset.id));
    }
});

// 15. Checkout Preview
const checkoutDialog = document.getElementById("checkout-dialog");
const checkoutDetails = document.getElementById("checkout-details");

document.getElementById("checkout-btn").addEventListener("click", function() {
    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const totals = calculateTotals();

    checkoutDetails.innerHTML = `
        <p>Subtotal: ${formatPrice(totals.subtotal)}</p>
        <p>Delivery: ${formatPrice(totals.delivery)}</p>
        <h3>Total: ${formatPrice(totals.total)}</h3>
    `;

    checkoutDialog.showModal();
});

// 16. Close Checkout
document.getElementById("close-dialog").addEventListener("click", function() {
    checkoutDialog.close();
});

// 17. Initial Display
displayProducts();
displayCart();