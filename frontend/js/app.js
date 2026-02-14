// Configuration
const API_BASE_URL = 'http://localhost:5000/api';
let currentUser = null;
let currentCart = [];
let allProducts = [];
let filteredProducts = [];

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadCart();
    checkAuth();

    // Search functionality
    document.getElementById('searchInput').addEventListener('input', (e) => {
        searchProducts(e.target.value);
    });
});

// ===== AUTHENTICATION =====
function toggleAuth() {
    const modal = document.getElementById('authModal');
    modal.style.display = modal.style.display === 'none' ? 'flex' : 'none';
}

function switchToRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.getElementById('authTitle').textContent = 'Register';
}

function switchToLogin() {
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('authTitle').textContent = 'Login';
}

async function register() {
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    if (!name || !email || !password) {
        alert('Please fill all fields');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem('token', data.token);
            currentUser = data.user;
            toggleAuth();
            updateAuthUI();
            alert('Registration successful!');
        } else {
            alert(data.error || 'Registration failed');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred');
    }
}

async function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
        alert('Please fill all fields');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem('token', data.token);
            currentUser = data.user;
            toggleAuth();
            updateAuthUI();
            loadUserProfile();
            alert('Login successful!');
        } else {
            alert(data.error || 'Login failed');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred');
    }
}

function logout() {
    localStorage.removeItem('token');
    currentUser = null;
    updateAuthUI();
    document.getElementById('profileSection').style.display = 'none';
    document.getElementById('productsContainer').parentElement.style.display = 'block';
    alert('Logged out successfully');
}

function checkAuth() {
    const token = localStorage.getItem('token');
    if (token) {
        // In a real app, verify token with backend
        updateAuthUI();
    }
}

function updateAuthUI() {
    const authBtn = document.getElementById('authBtn');
    const profileNav = document.getElementById('profileNav');

    if (currentUser) {
        authBtn.textContent = 'Logout';
        authBtn.onclick = logout;
        profileNav.style.display = 'block';
    } else {
        authBtn.textContent = 'Login';
        authBtn.onclick = toggleAuth;
        profileNav.style.display = 'none';
    }
}

// ===== PRODUCTS =====
async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        const data = await response.json();
        
        // Mock data if API is not available
        if (!Array.isArray(data) || data.length === 0) {
            allProducts = getMockProducts();
        } else {
            allProducts = data;
        }
        
        filteredProducts = allProducts;
        displayProducts(filteredProducts);
    } catch (error) {
        console.error('Error loading products:', error);
        allProducts = getMockProducts();
        displayProducts(allProducts);
    }
}

function getMockProducts() {
    return [
        {
            _id: '1',
            name: 'Wireless Headphones',
            description: 'High-quality wireless headphones with noise cancellation',
            price: 4999,
            category: 'Electronics',
            stock: 15,
            image: '🎧',
            rating: 4.5
        },
        {
            _id: '2',
            name: 'Smart Watch',
            description: 'Feature-rich smartwatch with health tracking',
            price: 9999,
            category: 'Electronics',
            stock: 10,
            image: '⌚',
            rating: 4.2
        },
        {
            _id: '3',
            name: 'T-Shirt',
            description: 'Comfortable cotton t-shirt in multiple colors',
            price: 599,
            category: 'Fashion',
            stock: 50,
            image: '👕',
            rating: 4.0
        },
        {
            _id: '4',
            name: 'Jeans',
            description: 'Classic blue denim jeans for casual wear',
            price: 1299,
            category: 'Fashion',
            stock: 30,
            image: '👖',
            rating: 4.3
        },
        {
            _id: '5',
            name: 'Coffee Maker',
            description: 'Automatic coffee maker with brew control',
            price: 3499,
            category: 'Home',
            stock: 12,
            image: '☕',
            rating: 4.6
        },
        {
            _id: '6',
            name: 'Desk Lamp',
            description: 'LED desk lamp with adjustable brightness',
            price: 1599,
            category: 'Home',
            stock: 25,
            image: '💡',
            rating: 4.1
        },
        {
            _id: '7',
            name: 'Phone Case',
            description: 'Protective phone case with shock absorption',
            price: 499,
            category: 'Electronics',
            stock: 100,
            image: '📱',
            rating: 4.4
        },
        {
            _id: '8',
            name: 'Running Shoes',
            description: 'Comfortable running shoes with cushioning',
            price: 3999,
            category: 'Fashion',
            stock: 20,
            image: '👟',
            rating: 4.5
        }
    ];
}

function displayProducts(products) {
    const container = document.getElementById('productsContainer');
    container.innerHTML = '';

    if (products.length === 0) {
        container.innerHTML = '<div class="col-12"><p class="text-center">No products found</p></div>';
        return;
    }

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'col-md-3 col-sm-6';
        productCard.innerHTML = `
            <div class="product-card">
                <div class="product-image">${product.image || '📦'}</div>
                <div class="product-body">
                    <div class="product-name">${product.name}</div>
                    <div class="product-description">${product.description || 'Product description'}</div>
                    <div class="product-price">Rs. ${product.price}</div>
                    <div class="product-rating">⭐ ${product.rating || 4.0}</div>
                    <div class="product-stock">Stock: ${product.stock || 0}</div>
                    ${product.stock > 0 ? `
                        <button class="btn-add-cart" onclick="addToCart('${product._id}', '${product.name}', ${product.price}, '${product.image}')">
                            Add to Cart
                        </button>
                    ` : `
                        <button class="btn-add-cart" disabled style="background-color: #ccc; cursor: not-allowed;">
                            Out of Stock
                        </button>
                    `}
                </div>
            </div>
        `;
        container.appendChild(productCard);
    });
}

function filterByCategory(category) {
    if (category === '') {
        filteredProducts = allProducts;
    } else {
        filteredProducts = allProducts.filter(p => p.category === category);
    }
    displayProducts(filteredProducts);
}

function searchProducts(query) {
    if (query.trim() === '') {
        filteredProducts = allProducts;
    } else {
        filteredProducts = allProducts.filter(p =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.description.toLowerCase().includes(query.toLowerCase())
        );
    }
    displayProducts(filteredProducts);
}

// ===== CART =====
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.style.display = cartSidebar.style.display === 'none' ? 'flex' : 'none';
    updateCartDisplay();
}

async function loadCart() {
    if (!localStorage.getItem('token')) {
        currentCart = JSON.parse(localStorage.getItem('localCart') || '[]');
    } else {
        try {
            const response = await fetch(`${API_BASE_URL}/cart`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            const data = await response.json();
            currentCart = data.items || [];
        } catch (error) {
            console.error('Error loading cart:', error);
            currentCart = JSON.parse(localStorage.getItem('localCart') || '[]');
        }
    }
    updateCartCount();
}

async function addToCart(productId, name, price, image) {
    const item = {
        productId,
        name,
        price,
        quantity: 1,
        image
    };

    // Check if item already in cart
    const existingItem = currentCart.find(i => i.productId === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        currentCart.push(item);
    }

    if (localStorage.getItem('token')) {
        try {
            await fetch(`${API_BASE_URL}/cart/add`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ productId, quantity: 1 })
            });
        } catch (error) {
            console.error('Error adding to cart:', error);
        }
    } else {
        localStorage.setItem('localCart', JSON.stringify(currentCart));
    }

    updateCartCount();
    alert('Added to cart!');
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (currentCart.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
        cartTotal.textContent = '0';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    currentCart.forEach(item => {
        total += item.price * item.quantity;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">${item.image}</div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">Rs. ${item.price}</div>
                <div class="cart-item-controls">
                    <button onclick="updateQuantity('${item.productId}', ${item.quantity - 1})">-</button>
                    <input type="number" value="${item.quantity}" readonly>
                    <button onclick="updateQuantity('${item.productId}', ${item.quantity + 1})">+</button>
                    <button class="btn-remove-item" onclick="removeFromCart('${item.productId}')">Remove</button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = total;
}

function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const item = currentCart.find(i => i.productId === productId);
    if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('localCart', JSON.stringify(currentCart));
        updateCartDisplay();
    }
}

function removeFromCart(productId) {
    currentCart = currentCart.filter(i => i.productId !== productId);
    localStorage.setItem('localCart', JSON.stringify(currentCart));
    updateCartDisplay();
    updateCartCount();
}

function updateCartCount() {
    const count = currentCart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = count > 0 ? count : '0';
}

// ===== CHECKOUT =====
function checkout() {
    if (!currentUser) {
        alert('Please login first');
        toggleAuth();
        return;
    }

    if (currentCart.length === 0) {
        alert('Cart is empty');
        return;
    }

    showCheckoutModal();
}

function showCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    const summary = document.getElementById('orderSummary');

    let total = 0;
    let summaryHTML = '<h6 class="mb-3">Order Summary:</h6>';

    currentCart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        summaryHTML += `
            <div class="d-flex justify-content-between mb-2">
                <span>${item.name} x${item.quantity}</span>
                <span>Rs. ${itemTotal}</span>
            </div>
        `;
    });

    summaryHTML += `
        <hr>
        <div class="d-flex justify-content-between mb-3">
            <strong>Total:</strong>
            <strong>Rs. ${total}</strong>
        </div>
    `;

    summary.innerHTML = summaryHTML;
    modal.style.display = 'flex';
}

function closeCheckout() {
    document.getElementById('checkoutModal').style.display = 'none';
}

async function placeOrder() {
    const shippingAddress = document.getElementById('shippingAddress').value;
    const paymentMethod = document.getElementById('paymentMethod').value;

    if (!shippingAddress) {
        alert('Please enter shipping address');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({
                shippingAddress,
                paymentMethod
            })
        });

        const data = await response.json();

        if (response.ok) {
            currentCart = [];
            updateCartCount();
            updateCartDisplay();
            closeCheckout();
            toggleCart();
            alert('Order placed successfully!');
            loadUserProfile();
        } else {
            alert(data.error || 'Failed to place order');
        }
    } catch (error) {
        console.error('Error placing order:', error);
        // Mock order for demo
        currentCart = [];
        updateCartCount();
        updateCartDisplay();
        closeCheckout();
        toggleCart();
        alert('Order placed successfully! (Demo Mode)');
    }
}

// ===== PROFILE =====
function showProfile() {
    if (!currentUser) {
        alert('Please login first');
        toggleAuth();
        return;
    }

    const profileSection = document.getElementById('profileSection');
    profileSection.style.display = 'block';
    document.getElementById('productsContainer').parentElement.style.display = 'none';

    loadUserProfile();
}

async function loadUserProfile() {
    if (!currentUser) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/auth/profile`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });

        if (response.ok) {
            const user = await response.json();
            document.getElementById('profileName').textContent = user.name;
            document.getElementById('profileEmail').textContent = user.email;
            document.getElementById('profilePhone').textContent = user.phone || '-';
            document.getElementById('profileAddress').textContent = user.address || '-';
        }
    } catch (error) {
        console.error('Error loading profile:', error);
    }

    loadUserOrders();
}

async function loadUserOrders() {
    try {
        const response = await fetch(`${API_BASE_URL}/orders`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });

        const orders = await response.json();
        const ordersContainer = document.getElementById('ordersContainer');

        if (!Array.isArray(orders) || orders.length === 0) {
            ordersContainer.innerHTML = '<p>No orders yet</p>';
            return;
        }

        ordersContainer.innerHTML = '';

        orders.forEach(order => {
            const statusClass = order.status || 'pending';
            const orderCard = document.createElement('div');
            orderCard.className = 'order-card';
            orderCard.innerHTML = `
                <div class="d-flex justify-content-between align-items-start mb-3">
                    <div>
                        <h6>#${order._id?.substr(-8) || 'N/A'}</h6>
                        <small class="text-muted">${new Date(order.createdAt).toLocaleDateString()}</small>
                    </div>
                    <span class="order-status ${statusClass}">${statusClass.toUpperCase()}</span>
                </div>
                <p class="mb-2"><strong>Amount:</strong> Rs. ${order.totalAmount}</p>
                <p class="mb-2"><strong>Address:</strong> ${order.shippingAddress}</p>
                <p class="mb-0"><strong>Payment:</strong> ${order.paymentMethod}</p>
            `;
            ordersContainer.appendChild(orderCard);
        });
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

function editProfile() {
    alert('Edit profile feature coming soon!');
}
