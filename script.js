let cart = [];
const cartCountElement = document.getElementById('cart-count');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const products = document.querySelectorAll('.product');

const productsData = [
    { id: 1, title: "Wireless Headphones", price: 8300, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop", rating: "★★★★☆ (4.5)", description: "High-quality wireless headphones with noise cancellation and long battery life." },
    { id: 2, title: "Smartphone", price: 58000, img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=200&fit=crop", rating: "★★★★★ (5.0)", description: "Latest smartphone with advanced camera and fast performance." },
    { id: 3, title: "Laptop", price: 107900, img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop", rating: "★★★★☆ (4.2)", description: "Powerful laptop for work and gaming with high-resolution display." },
    { id: 4, title: "The Great Gatsby", price: 1080, img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&h=200&fit=crop", rating: "★★★★★ (4.8)", description: "Classic novel by F. Scott Fitzgerald, a timeless masterpiece." },
    { id: 5, title: "Coffee Maker", price: 4150, img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&h=200&fit=crop", rating: "★★★★☆ (4.3)", description: "Automatic coffee maker for perfect brew every morning." },
    { id: 6, title: "Sneakers", price: 6640, img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=200&fit=crop", rating: "★★★★☆ (4.1)", description: "Comfortable and stylish sneakers for everyday wear." },
    { id: 7, title: "Smart Watch", price: 16600, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop", rating: "★★★★★ (4.7)", description: "Feature-packed smartwatch with health tracking." },
    { id: 8, title: "Digital Camera", price: 33200, img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=200&h=200&fit=crop", rating: "★★★★☆ (4.4)", description: "Professional digital camera for stunning photos." },
    { id: 9, title: "Tablet", price: 24900, img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200&h=200&fit=crop", rating: "★★★★☆ (4.6)", description: "Lightweight tablet for entertainment and productivity." },
    { id: 10, title: "Backpack", price: 3320, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200&fit=crop", rating: "★★★★★ (4.9)", description: "Durable backpack with multiple compartments." },
    { id: 11, title: "Over-Ear Headphones", price: 12450, img: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=200&h=200&fit=crop", rating: "★★★★☆ (4.5)", description: "Comfortable over-ear headphones with superior sound quality." },
    { id: 12, title: "Gaming Mouse", price: 2490, img: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=200&h=200&fit=crop", rating: "★★★★★ (4.8)", description: "Precision gaming mouse with customizable buttons." },
    { id: 13, title: "Smart TV", price: 45000, img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop", rating: "★★★★☆ (4.6)", description: "55-inch Smart TV with 4K resolution and streaming apps." },
    { id: 14, title: "Bluetooth Speaker", price: 3500, img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&h=200&fit=crop", rating: "★★★★★ (4.7)", description: "Portable Bluetooth speaker with waterproof design." },
    { id: 15, title: "1984", price: 950, img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200&h=200&fit=crop", rating: "★★★★★ (4.9)", description: "Dystopian novel by George Orwell, a must-read classic." },
    { id: 16, title: "Blender", price: 5200, img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop", rating: "★★★★☆ (4.4)", description: "High-speed blender for smoothies and food prep." },
    { id: 17, title: "Cotton T-Shirt", price: 1200, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop", rating: "★★★★☆ (4.3)", description: "Comfortable cotton t-shirt in various colors." },
    { id: 18, title: "Basketball", price: 1800, img: "https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=200&h=200&fit=crop", rating: "★★★★☆ (4.5)", description: "Official size basketball for indoor and outdoor play." },
    { id: 19, title: "Red Lipstick", price: 800, img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=200&h=200&fit=crop", rating: "★★★★★ (4.6)", description: "Long-lasting red lipstick with moisturizing formula." },
    { id: 20, title: "₹500 Amazon Gift Card", price: 500, img: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=200&h=200&fit=crop", rating: "★★★★★ (5.0)", description: "₹500 Amazon Gift Card - Perfect for gifting." },
    { id: 21, title: "₹1000 Amazon Gift Card", price: 1000, img: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=200&h=200&fit=crop", rating: "★★★★★ (5.0)", description: "₹1000 Amazon Gift Card - Great value for any occasion." },
    { id: 22, title: "₹2000 Amazon Gift Card", price: 2000, img: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=200&h=200&fit=crop", rating: "★★★★★ (5.0)", description: "₹2000 Amazon Gift Card - Premium gifting option." }
];

function updateCartCount() {
    cartCountElement.textContent = cart.length;
}

function showProductDetails(id) {
    const product = productsData.find(p => p.id == id);
    const productDetails = document.getElementById('product-details');
    productDetails.innerHTML = `
        <div class="product-detail">
            <img src="${product.img}" alt="${product.title}">
            <h2>${product.title}</h2>
            <div class="rating">${product.rating}</div>
            <p>₹${product.price.toLocaleString()}</p>
            <div class="description">${product.description}</div>
            <div class="product-buttons">
                <button class="add-to-cart" onclick="addToCartFromDetails(${id}); closeProductDetails()">Add to Cart</button>
                <button class="buy-now" onclick="buyNow(${id})">Buy this product</button>
            </div>
        </div>
    `;
    document.getElementById('product-modal').style.display = 'block';
}

function closeProductDetails() {
    document.getElementById('product-modal').style.display = 'none';
}

function addToCartFromDetails(id) {
    const product = productsData.find(p => p.id == id);
    cart.push({ id: product.id, title: product.title, price: product.price, img: product.img });
    updateCartCount();
    alert('Product added to cart!');
}

function buyNow(id) {
    const product = productsData.find(p => p.id == id);
    cart.push({ id: product.id, title: product.title, price: product.price, img: product.img });
    updateCartCount();
    closeProductDetails();
    alert('Product added to cart! Redirecting to checkout... (Demo only)');
}

function showCart() {
    const cartModal = document.getElementById('cart-modal');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.title}" style="width: 50px; height: 50px;">
                <span>${item.title}</span>
                <span>₹${item.price.toLocaleString()}</span>
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    });
    
    cartTotal.textContent = total.toLocaleString();
    cartModal.style.display = 'block';
}

function closeCart() {
    document.getElementById('cart-modal').style.display = 'none';
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    showCart(); // Refresh the cart display
}

function showTodaysDeals() {
    const products = document.querySelectorAll('.product');
    products.forEach(product => {
        if (product.getAttribute('data-deal') === 'true') {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
    alert('Today\'s Deals: Check out these amazing offers!');
}

function toggleDropdown(id) {
    const dropdown = document.getElementById(id);
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

function filterProducts(category) {
    const products = document.querySelectorAll('.product');
    products.forEach(product => {
        if (category === 'all' || product.getAttribute('data-category') === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

function showSignIn() {
    document.getElementById('signin-modal').style.display = 'block';
}

function closeSignIn() {
    document.getElementById('signin-modal').style.display = 'none';
}

// Handle sign in form
document.querySelector('#signin-modal form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    if (email && password) {
        alert('Sign in successful! Welcome back! (Demo only)');
        closeSignIn();
    } else {
        alert('Please fill in all fields');
    }
});

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.toLowerCase();
    products.forEach(product => {
        const title = product.querySelector('h3').textContent.toLowerCase();
        const category = product.getAttribute('data-category').toLowerCase();
        if (title.includes(query) || category.includes(query)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
});

searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});