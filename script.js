// Cart Management System
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
}

// Update cart badge
function updateCartBadge() {
    const badge = document.querySelector('.cart-badge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
    }
}

// Add to cart
function addToCart(productId, productName, productPrice, productImage, variant = null, quantity = 1) {
    const existingItem = cart.find(item => 
        item.id === productId && 
        (item.variant === variant || (!item.variant && !variant))
    );
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            image: productImage,
            variant: variant,
            quantity: quantity
        });
    }
    
    saveCart();
    showNotification('Product added to cart!');
}

// Remove from cart
function removeFromCart(productId, variant = null) {
    cart = cart.filter(item => 
        !(item.id === productId && (item.variant === variant || (!item.variant && !variant)))
    );
    saveCart();
    renderCart();
}

// Update quantity
function updateQuantity(productId, variant, newQuantity) {
    const item = cart.find(item => 
        item.id === productId && 
        (item.variant === variant || (!item.variant && !variant))
    );
    
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId, variant);
        } else {
            item.quantity = newQuantity;
            saveCart();
            renderCart();
        }
    }
}

// Calculate total
function calculateTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Render cart
function renderCart() {
    const cartContainer = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="text-center py-5">
                <h3>Your cart is empty</h3>
                <p>Add some products to get started!</p>
                <a href="index.html" class="btn btn-primary mt-3">Continue Shopping</a>
            </div>
        `;
        if (cartSummary) {
            cartSummary.innerHTML = '';
        }
        return;
    }
    
    let html = '';
    cart.forEach(item => {
        html += `
            <div class="cart-item row align-items-center">
                <div class="col-md-2">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                </div>
                <div class="col-md-4">
                    <h5>${item.name}</h5>
                    ${item.variant ? `<p class="text-muted mb-0">Variant: ${item.variant}</p>` : ''}
                    <p class="text-primary font-weight-bold">$${item.price.toFixed(2)}</p>
                </div>
                <div class="col-md-3">
                    <div class="quantity-control">
                        <button class="quantity-btn" onclick="updateQuantity('${item.id}', '${item.variant || ''}', ${item.quantity - 1})">-</button>
                        <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="updateQuantity('${item.id}', '${item.variant || ''}', this.value)">
                        <button class="quantity-btn" onclick="updateQuantity('${item.id}', '${item.variant || ''}', ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <div class="col-md-2">
                    <h5>$${(item.price * item.quantity).toFixed(2)}</h5>
                </div>
                <div class="col-md-1">
                    <button class="btn-remove" onclick="removeFromCart('${item.id}', '${item.variant || ''}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });
    
    cartContainer.innerHTML = html;
    
    if (cartSummary) {
        const total = calculateTotal();
        cartSummary.innerHTML = `
            <h4>Order Summary</h4>
            <hr>
            <div class="d-flex justify-content-between mb-3">
                <span>Subtotal:</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            <div class="d-flex justify-content-between mb-3">
                <span>Shipping:</span>
                <span>Calculated at checkout</span>
            </div>
            <hr>
            <div class="d-flex justify-content-between mb-4">
                <strong>Total:</strong>
                <strong>$${total.toFixed(2)}</strong>
            </div>
            <button class="btn btn-primary btn-block" onclick="checkout()">Proceed to Checkout</button>
            <a href="index.html" class="btn btn-outline-secondary btn-block mt-2">Continue Shopping</a>
        `;
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'alert alert-success position-fixed';
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        <button type="button" class="close" onclick="this.parentElement.remove()">&times;</button>
        ${message}
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    alert('Checkout functionality would be implemented here. Total: $' + calculateTotal().toFixed(2));
}

// Product data
const products = [
    {
        id: 1,
        name: 'Funny Office T-Shirt #1',
        price: 29.99,
        salePrice: 24.99,
        images: [
            'Products/1/main-image-1.jpeg',
            'Products/1/main-image-2.jpeg',
            'Products/1/main-image-3.jpeg',
            'Products/1/main-image-4.jpeg',
            'Products/1/main-image-5.jpeg',
            'Products/1/main-image-6.jpeg',
            'Products/1/main-image-7.jpeg',
            'Products/1/main-image-8.jpeg',
            'Products/1/main-image-9.jpeg'
        ],
        variants: ['Small', 'Medium', 'Large', 'XL', 'XXL']
    },
    {
        id: 2,
        name: 'Funny Office T-Shirt #2',
        price: 32.99,
        salePrice: 27.99,
        images: [
            'Products/2/main-image-1.jpeg',
            'Products/2/main-image-2.jpeg',
            'Products/2/main-image-3.jpeg',
            'Products/2/main-image-4.jpeg',
            'Products/2/main-image-5.jpeg',
            'Products/2/main-image-6.jpeg',
            'Products/2/main-image-7.jpeg',
            'Products/2/main-image-8.jpeg'
        ],
        variants: ['Small', 'Medium', 'Large', 'XL', 'XXL']
    },
    {
        id: 3,
        name: 'Funny Office T-Shirt #3',
        price: 34.99,
        salePrice: 29.99,
        images: [
            'Products/3/main-image-1.jpeg',
            'Products/3/main-image-2.jpeg',
            'Products/3/main-image-3.jpeg',
            'Products/3/main-image-4.jpeg',
            'Products/3/main-image-5.jpeg',
            'Products/3/main-image-6.jpeg',
            'Products/3/main-image-7.jpeg',
            'Products/3/main-image-8.jpeg'
        ],
        variants: ['Small', 'Medium', 'Large', 'XL', 'XXL']
    },
    {
        id: 4,
        name: 'Funny Office T-Shirt #4',
        price: 27.99,
        salePrice: 22.99,
        images: [
            'Products/4/main-image-1.jpeg',
            'Products/4/main-image-2.jpeg',
            'Products/4/main-image-3.jpeg',
            'Products/4/main-image-4.jpeg',
            'Products/4/main-image-5.jpeg',
            'Products/4/main-image-6.jpeg',
            'Products/4/main-image-7.jpeg',
            'Products/4/main-image-8.jpeg'
        ],
        variants: ['Small', 'Medium', 'Large', 'XL', 'XXL']
    },
    {
        id: 5,
        name: 'Funny Office T-Shirt #5',
        price: 31.99,
        salePrice: 26.99,
        images: [
            'Products/5/main-image-1.jpeg',
            'Products/5/main-image-2.jpeg',
            'Products/5/main-image-3.jpeg',
            'Products/5/main-image-4.jpeg',
            'Products/5/main-image-5.jpeg',
            'Products/5/main-image-6.jpeg',
            'Products/5/main-image-7.jpeg',
            'Products/5/main-image-8.jpeg'
        ],
        variants: ['Small', 'Medium', 'Large', 'XL', 'XXL']
    },
    {
        id: 6,
        name: 'Funny Office T-Shirt #6',
        price: 33.99,
        salePrice: 28.99,
        images: [
            'Products/6/main-image-1.jpeg',
            'Products/6/main-image-2.jpeg',
            'Products/6/main-image-3.jpeg',
            'Products/6/main-image-4.jpeg',
            'Products/6/main-image-5.jpeg',
            'Products/6/main-image-6.jpeg',
            'Products/6/main-image-7.jpeg',
            'Products/6/main-image-8.jpeg',
            'Products/6/main-image-9.jpeg'
        ],
        variants: ['Small', 'Medium', 'Large', 'XL', 'XXL']
    }
];

// Get product by ID
function getProductById(id) {
    return products.find(p => p.id === parseInt(id));
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartBadge();
    
    // Render cart if on cart page
    if (document.getElementById('cart-items')) {
        renderCart();
    }
    
    // Render products if on products page
    if (document.getElementById('products-grid')) {
        renderProducts();
    }
    
    // Render product detail if on product detail page
    if (document.getElementById('product-detail')) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
        if (productId) {
            renderProductDetail(productId);
        }
    }
});

// Render products grid
function renderProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    
    let html = '';
    products.forEach(product => {
        html += `
            <div class="col-md-4 col-sm-6">
                <div class="product-card">
                    <a href="product-detail.html?id=${product.id}">
                        <img src="${product.images[0]}" alt="${product.name}" class="product-image">
                    </a>
                    <div class="product-card-body">
                        <h5 class="product-title">${product.name}</h5>
                        <p class="product-sale-price">$${product.salePrice.toFixed(2)} <span class="original-price">$${product.price.toFixed(2)}</span></p>
                        <button class="btn-add-cart" onclick="addToCart(${product.id}, '${product.name}', ${product.salePrice}, '${product.images[0]}')">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    grid.innerHTML = html;
}

// Render product detail
function renderProductDetail(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    const container = document.getElementById('product-detail');
    if (!container) return;
    
    let thumbnailsHtml = '';
    product.images.forEach((img, index) => {
        thumbnailsHtml += `
            <img src="${img}" alt="Thumbnail ${index + 1}" class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeMainImage('${img}', this)">
        `;
    });
    
    let variantsHtml = '';
    product.variants.forEach(variant => {
        variantsHtml += `
            <button class="variant-btn ${variant === 'Medium' ? 'active' : ''}" onclick="selectVariant(this)">${variant}</button>
        `;
    });
    
    container.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <img src="${product.images[0]}" alt="${product.name}" class="main-product-image" id="main-image">
                <div class="thumbnail-container">
                    ${thumbnailsHtml}
                </div>
            </div>
            <div class="col-md-6">
                <h2>${product.name}</h2>
                <p class="product-sale-price" style="font-size: 1.5rem;">$${product.salePrice.toFixed(2)} <span class="original-price">$${product.price.toFixed(2)}</span></p>
                <p class="text-muted">Save $${(product.price - product.salePrice).toFixed(2)}!</p>
                
                <div class="variant-selector">
                    <h5>Select Size:</h5>
                    ${variantsHtml}
                </div>
                
                <div class="mt-4">
                    <button class="btn btn-primary btn-lg" onclick="addToCartFromDetail(${product.id}, '${product.name}', ${product.salePrice}, '${product.images[0]}')">
                        Add to Cart
                    </button>
                </div>
                
                <div class="mt-4">
                    <p><strong>Free shipping on orders over $50</strong></p>
                    <p><strong>30-day return policy</strong></p>
                </div>
            </div>
        </div>
    `;
}

// Change main image
function changeMainImage(src, thumbnail) {
    const mainImage = document.getElementById('main-image');
    if (mainImage) {
        mainImage.src = src;
    }
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
    thumbnail.classList.add('active');
}

// Select variant
function selectVariant(btn) {
    document.querySelectorAll('.variant-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// Add to cart from detail page
function addToCartFromDetail(productId, productName, productPrice, productImage) {
    const selectedVariant = document.querySelector('.variant-btn.active');
    const variant = selectedVariant ? selectedVariant.textContent : null;
    addToCart(productId, productName, productPrice, productImage, variant);
}
