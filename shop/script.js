const products = [
    {
        id: 1,
        name: "Minimalist Watch",
        price: 149.00,
        image: "https://placehold.co/300x300/1a1a20/FFF?text=Watch"
    },
    {
        id: 2,
        name: "Wireless Headphones",
        price: 299.00,
        image: "https://placehold.co/300x300/1a1a20/FFF?text=Headphones"
    },
    {
        id: 3,
        name: "Premium Sunglasses",
        price: 129.00,
        image: "https://placehold.co/300x300/1a1a20/FFF?text=Sunglasses"
    },
    {
        id: 4,
        name: "Leather Backpack",
        price: 189.00,
        image: "https://placehold.co/300x300/1a1a20/FFF?text=Backpack"
    }
];

let cart = [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');

// Initialize
function init() {
    renderProducts();
    updateCartUI();
}

// Render Products
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Add to Cart
window.addToCart = function (productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartUI();
        openCart();
    }
}

// Remove from Cart
window.removeFromCart = function (index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Update Cart UI
function updateCartUI() {
    // Update Count
    cartCount.textContent = cart.length;

    // Update Total
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotalPrice.textContent = `$${total.toFixed(2)}`;

    // Render Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <span class="cart-item-price">$${item.price.toFixed(2)}</span>
                    <button class="remove-item-btn" onclick="removeFromCart(${index})">Remove</button>
                </div>
            </div>
        `).join('');
    }
}

// Modal Controls
function openCart() {
    cartModal.classList.add('open');
}

function closeCart() {
    cartModal.classList.remove('open');
}

// Event Listeners
cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) closeCart();
});

// Start
init();
