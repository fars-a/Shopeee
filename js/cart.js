// Add to Cart
function addToCart(productId) {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!user) {
        showSnackbar('Please login to add items to cart');
        setTimeout(() => window.location.href = 'login.html', 1000);
        return;
    }

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Check if item exists in cart for this user
    // Storing as { userId, items: [{ productId, quantity }] } or flat list with userId?
    // Let's use flat list: { userId, productId, quantity }

    const existingItemIndex = cart.findIndex(item => item.userId === user.email && item.productId === productId);

    if (existingItemIndex !== -1) {
        cart[existingItemIndex].quantity += 1;
    } else {
        cart.push({
            userId: user.email,
            productId: productId,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    showSnackbar('Item added to cart!');
}

// Load Cart
function loadCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;

    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const products = JSON.parse(localStorage.getItem('products')) || [];

    const userCart = cart.filter(item => item.userId === user.email);

    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (userCart.length === 0) {
        cartItemsContainer.innerHTML = '<tr><td colspan="5" class="text-center">Your cart is empty.</td></tr>';
        document.getElementById('cart-total').innerText = '$0.00';
        return;
    }

    userCart.forEach(item => {
        const product = products.find(p => p.id === item.productId);
        if (product) {
            const itemTotal = product.price * item.quantity;
            total += itemTotal;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>
                    <div class="d-flex align-items-center">
                        <img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover; margin-right: 10px;">
                        <span>${product.name}</span>
                    </div>
                </td>
                <td>$${parseFloat(product.price).toFixed(2)}</td>
                <td>
                    <input type="number" class="form-control" value="${item.quantity}" min="1" style="width: 80px" onchange="updateQuantity(${item.productId}, this.value)">
                </td>
                <td>$${itemTotal.toFixed(2)}</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.productId})">
                        <span class="material-icons" style="font-size: 18px;">delete</span>
                    </button>
                </td>
            `;
            cartItemsContainer.appendChild(tr);
        }
    });

    document.getElementById('cart-total').innerText = '$' + total.toFixed(2);
}

// Update Quantity
function updateQuantity(productId, newQty) {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const index = cart.findIndex(item => item.userId === user.email && item.productId === productId);
    if (index !== -1) {
        if (newQty < 1) {
            removeFromCart(productId);
        } else {
            cart[index].quantity = parseInt(newQty);
            localStorage.setItem('cart', JSON.stringify(cart));
            loadCart();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    cart = cart.filter(item => !(item.userId === user.email && item.productId === productId));

    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    showSnackbar('Item removed from cart');
}

// Checkout
function checkout() {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Remove user's items
    cart = cart.filter(item => item.userId !== user.email);

    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    showSnackbar('Checkout successful! Thank you for your purchase.');
}

// Initialize Cart Page
if (document.getElementById('cart-items')) {
    loadCart();
}
