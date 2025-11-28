// Check if user is logged in
function checkAuth() {
    const user = localStorage.getItem('loggedInUser');
    return user ? JSON.parse(user) : null;
}

// Update Navbar based on Auth status
function updateNavbar() {
    const user = checkAuth();
    const navLinks = document.getElementById('nav-links');
    
    if (!navLinks) return;

    let html = `
        <li class="nav-item">
            <a class="nav-link" href="index.html">Home</a>
        </li>
    `;

    if (user) {
        html += `
            <li class="nav-item">
                <a class="nav-link" href="shop.html">Shop</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="cart.html">Cart</a>
            </li>
        `;
        
        if (user.email === 'admin@gmail.com') {
            html += `
                <li class="nav-item">
                    <a class="nav-link" href="add-product.html">Add Product</a>
                </li>
            `;
        }

        html += `
            <li class="nav-item">
                <a class="nav-link" href="#" onclick="logout()">Logout</a>
            </li>
        `;
    } else {
        html += `
            <li class="nav-item">
                <a class="nav-link" href="login.html">Login</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="register.html">Register</a>
            </li>
        `;
    }

    navLinks.innerHTML = html;
}

// Logout function
function logout() {
    localStorage.removeItem('loggedInUser');
    showSnackbar('Logged out successfully');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
}

// Snackbar function
function showSnackbar(message) {
    let x = document.getElementById("snackbar");
    if (!x) {
        // Create snackbar element if it doesn't exist
        x = document.createElement("div");
        x.id = "snackbar";
        document.body.appendChild(x);
    }
    x.className = "show";
    x.innerText = message;
    setTimeout(function(){ x.className = x.className.replace("show", ""); }, 3000);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateNavbar();
});
