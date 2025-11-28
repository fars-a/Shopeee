// Load Products on Shop Page
function loadProducts() {
    const productList = document.getElementById('product-list');
    if (!productList) return;

    const products = JSON.parse(localStorage.getItem('products')) || [];
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    const isAdmin = user && user.email === 'admin@gmail.com';

    productList.innerHTML = '';

    if (products.length === 0) {
        productList.innerHTML = '<p class="text-center">No products available.</p>';
        return;
    }

    products.forEach(product => {
        const col = document.createElement('div');
        col.className = 'col-md-4 mb-4';

        let adminButtons = '';
        if (isAdmin) {
            adminButtons = `
                <div class="mt-2 d-flex justify-content-between">
                    <button class="btn btn-warning btn-sm" onclick="editProduct(${product.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteProduct(${product.id})">Delete</button>
                </div>
            `;
        }

        // Use a placeholder image if URL is invalid or empty (basic check)
        const imgSrc = product.image || 'https://via.placeholder.com/300';

        col.innerHTML = `
            <div class="card h-100">
                <img src="${imgSrc}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: cover;" onerror="this.onerror=null; this.src='https://via.placeholder.com/300?text=No+Image';">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-truncate">${product.description}</p>
                    <h6 class="card-subtitle mb-2 text-muted">$${parseFloat(product.price).toFixed(2)}</h6>
                    <div class="mt-auto">
                        <button class="btn btn-primary w-100" onclick="addToCart(${product.id})">Add to Cart</button>
                        ${adminButtons}
                    </div>
                </div>
            </div>
        `;
        productList.appendChild(col);
    });
}

// Add/Edit Product Logic
const productForm = document.getElementById('productForm');
if (productForm) {
    // Check if editing
    const urlParams = new URLSearchParams(window.location.search);
    const editId = urlParams.get('id');

    if (editId) {
        document.getElementById('form-title').innerText = 'Edit Product';
        document.getElementById('submitBtn').innerText = 'Update Product';

        const products = JSON.parse(localStorage.getItem('products')) || [];
        const product = products.find(p => p.id == editId);

        if (product) {
            document.getElementById('productId').value = product.id;
            document.getElementById('productName').value = product.name;
            document.getElementById('productDesc').value = product.description;
            document.getElementById('productPrice').value = product.price;
            document.getElementById('productImage').value = product.image;
            updatePreview();
        }
    }

    productForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const id = document.getElementById('productId').value || Date.now();
        const name = document.getElementById('productName').value;
        const description = document.getElementById('productDesc').value;
        const price = document.getElementById('productPrice').value;
        const image = document.getElementById('productImage').value;

        let products = JSON.parse(localStorage.getItem('products')) || [];

        if (editId) {
            // Update existing
            const index = products.findIndex(p => p.id == editId);
            if (index !== -1) {
                products[index] = { id: Number(editId), name, description, price, image };
            }
        } else {
            // Add new
            products.push({ id: Number(id), name, description, price, image });
        }

        localStorage.setItem('products', JSON.stringify(products));
        showSnackbar('Product saved successfully!');

        setTimeout(() => {
            window.location.href = 'shop.html';
        }, 1000);
    });
}

// Delete Product
function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        let products = JSON.parse(localStorage.getItem('products')) || [];
        products = products.filter(p => p.id !== id);
        localStorage.setItem('products', JSON.stringify(products));
        loadProducts(); // Refresh list
        showSnackbar('Product deleted.');
    }
}

// Edit Product Redirect
function editProduct(id) {
    window.location.href = `add-product.html?id=${id}`;
}

// Update Image Preview
function updatePreview() {
    const url = document.getElementById('productImage').value;
    const preview = document.getElementById('imagePreview');
    if (preview) {
        if (url) {
            preview.src = url;
            preview.style.display = 'inline-block';
            preview.onerror = function () {
                this.src = 'https://via.placeholder.com/300?text=Invalid+URL';
            };
        } else {
            preview.style.display = 'none';
        }
    }
}

// Initialize Shop Page
if (document.getElementById('product-list')) {
    loadProducts();
}
